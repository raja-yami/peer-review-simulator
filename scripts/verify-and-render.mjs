import { isUtf8 } from 'node:buffer';
import { readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

function requireThat(ok, code, id, exit = 1) {
  if (!ok) throw Object.assign(new Error(code), {code, id, exit});
}
const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const line = x => typeof x === 'string' && x.trim() && x.isWellFormed() && !/[\r\n\0]/.test(x);
const count = n => Number.isSafeInteger(n) && n >= 0;
const modes = ['coursework','journal','thesis'];
const stages = ['proposal','final','unknown'];
const input = (ok,id) => requireThat(ok,'INVALID_INPUT',id,2);
const safeCode = s => line(s) && /^[\w.-]+$/.test(s);

function decode(bytes, id) {
  input(Buffer.isBuffer(bytes) && isUtf8(bytes) && !bytes.includes(13) &&
    !bytes.subarray(0,3).equals(Buffer.from('\uFEFF')), id);
  return bytes.toString();
}

function indexBlocks(bytes, locations) {
  decode(bytes,'manuscript.md');
  input(object(locations),'locations');
  const entries = Object.entries(locations).sort((a,b)=>a[1]-b[1]);
  input(entries[0]?.[1] === 0,'locations');
  const blocks = new Map(), serial = {P:0,T:0};
  for (const [i,[id,start]] of entries.entries()) {
    const kind = id[0];
    input(count(start) && /^[PT]\d+$/.test(id) &&
      id === kind + String(++serial[kind]).padStart(3,'0'),id);
    const tag = Buffer.from('['+id+']\n');
    const next = entries[i+1]?.[1];
    const end = (next ?? bytes.length) - (next == null ? 1 : 2);
    input(bytes.subarray(start,start+tag.length).equals(tag) &&
      bytes[end] === 10 && (next == null || bytes[end+1] === 10) &&
      end > start+tag.length && bytes[end-1] !== 10 && bytes[start+tag.length] !== 10,id);
    blocks.set(id,bytes.subarray(start+tag.length,end));
  }
  return blocks;
}

const statuses = ['ok','unmatched','ambiguous','missing_file','no_text','empty','error','index_error'];
function handoff(bytes,a,packets) {
  input(object(a) && a.schema_version === 1 && safeCode(a.profile) &&
    [...modes,'unknown'].includes(a.mode) && stages.includes(a.stage) &&
    Array.isArray(a.issues) && Array.isArray(a.privacy_warnings) &&
    object(a.metrics) && Object.entries(a.metrics).every(([k,v])=>safeCode(k) && Number.isFinite(v)) &&
    Array.isArray(packets),'preflight-audit.json');
  const blocks = indexBlocks(bytes,a.locations);
  const c = a.coverage;
  const fields = 'max_claims extracted filtered truncated selected source_unavailable packets with_evidence partial tables_exported'.split(' ');
  input(object(c) && fields.every(k=>count(c[k])) &&
    c.extracted === c.filtered+c.truncated+c.selected+c.source_unavailable &&
    c.packets === c.selected+c.source_unavailable && c.packets === packets.length &&
    (c.max_claims ? c.packets <= c.max_claims : !c.truncated) &&
    c.tables_exported === [...blocks.keys()].filter(k=>k.startsWith('T')).length &&
    Array.isArray(c.limitations) && c.limitations.every(safeCode),'coverage');
  for (const issue of a.issues) {
    input(object(issue) && [issue.rule_id,issue.category,issue.severity].every(safeCode) &&
      (issue.location_id === null || blocks.has(issue.location_id)) && line(issue.message) &&
      !/(?:[A-Za-z]:\\|\/\w+\/|\\\\)/.test(issue.message+' '+(issue.excerpt??'')),'issues');
  }
  const claims = new Set(), evidence = new Map();
  let withEvidence = 0, partial = 0;
  for (const p of packets) {
    input(object(p) && safeCode(p.claim_id) && !claims.has(p.claim_id) &&
      blocks.has(p.location_id) && line(p.text) && blocks.get(p.location_id).includes(p.text) &&
      Array.isArray(p.sources) && p.sources.length,'claim-packets.jsonl');
    claims.add(p.claim_id);
    let hits = 0;
    for (const s of p.sources) {
      input(object(s) && line(s.key) && statuses.includes(s.status) &&
        (safeCode(s.source_id) || (s.status !== 'ok' && s.source_id === null)) &&
        Array.isArray(s.evidence) && Boolean(s.evidence.length) === (s.status === 'ok'),p.claim_id);
      if (s.evidence.length) hits++;
      for (const e of s.evidence) {
        input(object(e) && safeCode(e.id) && !evidence.has(e.id) &&
          typeof e.text === 'string' && e.text.trim() &&
          ((e.page_start === null && e.page_end === null && c.limitations.includes('page_unavailable')) ||
           (count(e.page_start) && e.page_start > 0 && count(e.page_end) && e.page_end >= e.page_start)),p.claim_id);
        evidence.set(e.id,{...e,location:p.location_id});
      }
    }
    if (hits) withEvidence++;
    if (hits && hits < p.sources.length) partial++;
  }
  input(withEvidence === c.with_evidence && partial === c.partial,'coverage');
  const warned = new Set();
  for (const w of a.privacy_warnings) {
    input(object(w) && Object.keys(w).length === 3 && w.code === 'LOCAL_PATH_IN_TEXT' &&
      ((w.origin === 'manuscript' && blocks.has(w.location_id)) ||
       (w.origin === 'evidence' && evidence.has(w.location_id))) &&
      !warned.has(w.origin+w.location_id),'privacy_warnings');
    warned.add(w.origin+w.location_id);
  }
  return {blocks,evidence};
}

// Map each UTF-16 search unit back to a complete UTF-8 range.
function view(text) {
  let key = '', offset = 0;
  const ranges = [];
  for (const char of text) {
    const start = offset;
    offset += Buffer.byteLength(char);
    if (/\p{White_Space}/u.test(char) && key.endsWith(' ')) {
      ranges.at(-1).end = offset;
      continue;
    }
    const unit = char.replace(/\p{White_Space}/u,' ').replace(/−/g,'-')
      .replace(/[“”]/g,'"').replace(/[‘’]/g,"'");
    key += unit;
    for (let i=0; i<unit.length; i++) ranges.push({start,end:offset});
  }
  return {key,ranges};
}

function matches(buf, anchor) {
  const found = [], needle = Buffer.from(anchor);
  for (let i=buf.indexOf(needle); i>=0; i=buf.indexOf(needle,i+1))
    found.push({start:i,end:i+needle.length});
  if (found.length) return found;
  const {key,ranges} = view(buf.toString()), hint = view(anchor).key;
  for (let i=key.indexOf(hint); i>=0; i=key.indexOf(hint,i+1)) {
    const start = ranges[i].start, end = ranges[i+hint.length-1].end;
    if (found.at(-1)?.start !== start || found.at(-1)?.end !== end) found.push({start,end});
  }
  return found;
}

export function extract(buf,{anchor,occurrence,id}) {
  requireThat(buf && line(anchor),'ANCHOR_EMPTY',id);
  const whole = matches(buf,anchor);
  requireThat(whole.length || anchor.includes('[...]'),'ANCHOR_NOT_FOUND',id);
  const parts = whole.length ? [whole] : anchor.split('[...]').map(s=>{
    requireThat(line(s),'ANCHOR_EMPTY',id);
    return matches(buf,s.trim());
  });
  // Keep only candidates with a possible suffix, then count ordered paths
  // up to the requested occurrence, without enumerating combinations.
  const target = occurrence === undefined ? 1 : occurrence;
  requireThat(count(target) && target > 0,'OCCURRENCE',id);
  for (let i=parts.length-1;i>=0;i--) {
    const next = parts[i+1];
    let j = next?.length, ways = next ? 0 : 1;
    for (const r of parts[i].toReversed()) {
      while (j && next[j-1].start > r.end) ways = Math.min(target+1,ways+next[--j].ways);
      r.ways = ways;
    }
  }
  let rank = target, last = -1;
  const spans = [];
  for (const group of parts) {
    const range = group.find(r=>{
      if (r.start <= last) return false;
      if (rank <= r.ways) return true;
      rank -= r.ways;
      return false;
    });
    requireThat(range,'ANCHOR_NOT_FOUND',id);
    if (occurrence === undefined)
      requireThat(group.filter(r=>r.start>last && r.ways).length===1,'ANCHOR_AMBIGUOUS',id);
    last = range.end;
    spans.push(buf.subarray(range.start,range.end));
  }
  const quote = spans.length===1 ? spans[0] : Buffer.from(spans.join(' [...] '));
  requireThat(quote.toString().trim().split(/\s+/u).length<=40,'QUOTE_LIMIT',id);
  return quote;
}

const functions = new Map(Object.entries({
  sqrt:Math.sqrt, abs:Math.abs, ln:Math.log, log10:Math.log10, exp:Math.exp, round:Math.round
}));
export function evaluate(expr,facts=new Map(),id='expr') {
  const check = ok=>requireThat(ok,'EXPRESSION',id);
  check(line(expr) && expr.length<=512);
  const tokens = expr.match(/\d+(?:\.\d+)?|[A-Za-z_]\w*|\S/g);
  check(tokens.length<=128);
  let i=0;
  const take = t => tokens[i]===t && ++i;
  function finite(n) { check(Number.isFinite(n)); return n; }
  function unary(depth) {
    check(depth<=16);
    if (take('-')) return -unary(depth+1);
    if (take('+')) return unary(depth+1);
    let n;
    if (take('(')) {
      n = sum(depth+1);
      check(take(')'));
    } else {
      const t = tokens[i++];
      if (/^\d/.test(t)) n = Number(t);
      else if (functions.has(t)) {
        check(take('('));
        n = functions.get(t)(sum(depth+1));
        check(take(')'));
      } else {
        check(facts.has(t));
        n = facts.get(t);
      }
    }
    finite(n);
    if (take('^')) {
      const power = unary(depth+1);
      check(Math.abs(power)<=12 && (n>=0 || Number.isInteger(power)) && (n!==0 || power>0));
      n = finite(n**power);
    }
    return n;
  }
  function product(depth) {
    let n=unary(depth);
    while (tokens[i]==='*' || tokens[i]==='/') {
      const op=tokens[i++], b=unary(depth);
      n=finite(op==='*' ? n*b : n/b);
    }
    return n;
  }
  function sum(depth) {
    let n=product(depth);
    while (tokens[i]==='+' || tokens[i]==='-') {
      const op=tokens[i++], b=product(depth);
      n=finite(op==='+' ? n+b : n-b);
    }
    return n;
  }
  const value=sum(0);
  check(i===tokens.length);
  return value;
}

const units = new Map([
  ['mm',['length',.001]],['cm',['length',.01]],['m',['length',1]],['km',['length',1000]],
  ['g',['mass',.001]],['kg',['mass',1]],['s',['time',1]],['min',['time',60]],['h',['time',3600]],
  ['mL',['volume',.001]],['L',['volume',1]],['fraksi',['ratio',1]],['%',['ratio',.01]],
  ['poin persentase',['points',1]]
]);
const dimensions = ['variable','entity','time','scenario','denominator','role'];
const decimal = value => line(value) && /^-?\d+(?:\.\d+)?$/.test(value) && Number.isFinite(Number(value));
const tolerance = digits => .5*10**(-digits)+1e-12;
function readBounds(path) {
  input(path.endsWith('.json'),'bounds');
  const data=json(decode(readFileSync(path),'bounds'),'bounds');
  input(object(data) && Object.keys(data).length===2 && data.version===1 &&
    Array.isArray(data.rules),'bounds');
  for (const r of data.rules) {
    input(object(r) && Object.keys(r).length===7 &&
      [r.quantity,r.basis,r.context,r.source].every(line) && units.has(r.unit) &&
      Number.isFinite(r.min) && Number.isFinite(r.max) && r.min<=r.max,'bounds');
  }
  return data.rules;
}

function numeric(d,blocks,en,rules) {
  const facts = new Map(), values = new Map(), notes = [], ids = new Set();
  for (const f of d.fact_ledger) {
    const id = f?.id;
    requireThat(line(id) && /^[A-Za-z_]\w*$/.test(id) && !functions.has(id) && !facts.has(id) &&
      decimal(f.value) && line(f.unit) && (f.compare_key===null || object(f.compare_key)),'FACT',id);
    const block = blocks.get(f.location);
    const slice = extract(block,f);
    const quote = slice.toString();
    // Reject a substring of a longer number, including a dropped minus.
    const start = slice.byteOffset - block.byteOffset;
    const before = block.subarray(0,start).toString();
    const after = block.subarray(start+slice.length).toString();
    requireThat(!quote.includes('[...]') && !quote.includes('\n') &&
      !(/^\d/.test(quote) && /(?:[−+\d-]|\d[.,])$/.test(before)) &&
      !(/\d$/.test(quote) && /^[.,]?\d/.test(after)),'FACT_VALUE',id);
    const numbers = quote.match(/[+−-]?\d+(?:[.,]\d+)*/g) ?? [];
    const raw = numbers[0]?.replace('−','-').replace(',','.');
    requireThat(numbers.length===1 && !/^[+-]?[1-9]\d{0,2}\.\d{3}$/.test(raw) &&
      Number(raw)===Number(f.value),'FACT_VALUE',id);
    const suffix = (quote.slice(quote.indexOf(numbers[0])+numbers[0].length)+after).trimStart();
    const stated = suffix.match(/^(?:poin persentase|fraksi|mm|cm|km|kg|min|mL|m|g|s|h|L|%)(?![\p{L}\d²³/])/u);
    requireThat(!stated || stated[0]===f.unit,'FACT_UNIT',id);
    const value = Number(raw), digits = raw.split('.')[1]?.length ?? 0;
    values.set(id,value);
    const [dimension,factor] = units.get(f.unit) ?? [];
    for (const rule of rules) {
      const [target,scale]=units.get(rule.unit);
      if (target!==dimension || rule.quantity!==f.quantity ||
          rule.basis!==f.basis || rule.context!==f.context) continue;
      const converted=value*factor/scale;
      if (converted<rule.min || converted>rule.max) {
        notes.push((en?'Verify ':'Verifikasi ')+id+' ('+f.location+'), '+converted+' '+rule.unit+
          (en?' outside ':' di luar ')+rule.min+'–'+rule.max+' '+rule.unit+' — '+rule.source);
      }
    }
    const key = dimensions.map(k=>f.compare_key?.[k]);
    const comparable = dimension && key.every(line) && Number.isFinite(value*factor);
    if (!comparable) notes.push(id+' ('+f.location+'): needs_review');
    const current = {...f,quote,dimension,key:comparable ? JSON.stringify(key) : null,
      center:value*factor,radius:tolerance(digits)*factor};
    for (const prev of facts.values()) {
      if (!current.key || current.key!==prev.key || dimension!==prev.dimension || f.location===prev.location) continue;
      if (Math.abs(current.center-prev.center)<=current.radius+prev.radius) continue;
      requireThat(d.findings.some(g=>g?.fact_ids?.includes(prev.id) && g.fact_ids.includes(id)),
        'UNRESOLVED_DRIFT',prev.id+':'+id);
      notes.push(prev.id+' ('+prev.location+') ↔ '+id+' ('+f.location+')');
    }
    facts.set(id,current);
  }
  for (const c of d.calculations) {
    const id=c?.id;
    requireThat(line(id) && safeCode(id) && !ids.has(id) && !facts.has(id) &&
      Object.keys(c).every(k=>['id','expr','reported','decimals','unit','source_fact_id'].includes(k)) &&
      decimal(c.reported) && count(c.decimals) && c.decimals<=8 && line(c.unit),'CALCULATION',id);
    ids.add(id);
    const n=evaluate(c.expr,values,id);
    requireThat(Math.abs(n-Number(c.reported))<=tolerance(c.decimals),'CALC_MISMATCH',id);
    notes.push(id+': '+c.expr+' = '+n.toFixed(c.decimals)+' '+c.unit);
    if (c.source_fact_id!==undefined) {
      const fact=facts.get(c.source_fact_id);
      requireThat(fact && fact.unit===c.unit,'SOURCE_FACT',id);
      if (Math.abs(n-Number(fact.value))>tolerance(c.decimals)) {
        requireThat(d.findings.some(g=>g?.fact_ids?.includes(fact.id)),'UNRESOLVED_CALC',id);
        notes.push((en?'Discrepancy':'Selisih')+' '+id+' ↔ '+fact.location+' "'+fact.quote+'"');
      }
    }
  }
  return {facts,notes};
}

const labels = {
  id:{
    headings:['Vonis Editorial','Masalah Mayor (Blocker)','Tabel Overclaiming & Pernyataan Tanpa Bukti','Masalah Minor','Checklist Revisi'],
    verdict:'Vonis', fields:['Kutipan','Masalah','Mengapa Penting','Perbaikan Konkret'],
    empty:['Tidak ada blocker.','Tidak ada klaim yang melampaui bukti.','Tidak ada masalah minor.','Tidak ada tindakan revisi.'],
    columns:['ID','Kutipan dari Draf','Masalah','Usulan Pelunakan / Bukti yang Dibutuhkan'],
    missing:(x,y)=>'[Absen di Draf] — '+x+'; seharusnya di '+y,
    status:(x,y)=>x+' tidak dilaporkan dalam bagian '+y+'.',
    conditional:'Jika data tersedia, ',link:'lihat', appendix:n=>'## Lampiran: '+n+' Hasil Tulis Ulang'
  },
  en:{
    headings:['Editorial Verdict','Major Issues (Blockers)','Overclaiming & Unsupported Statements Table','Minor Issues','Revision Checklist'],
    verdict:'Verdict', fields:['Quote','Issue','Why It Matters','Concrete Fix'],
    empty:['No blockers.','No claims exceeding evidence.','No minor issues.','No revision actions.'],
    columns:['ID','Quote from Draft','Issue','Suggested Softening / Needed Evidence'],
    missing:(x,y)=>'[Absent in Draft] — '+x+'; expected in '+y,
    status:(x,y)=>x+' was not reported in '+y+'.',
    conditional:'If data are available, ',link:'see', appendix:n=>'## Appendix: Rewritten '+n
  }
};
const negative = /\b(?:(?:belum|tidak)(?: pernah)? (?:dilakukan|diuji|diukur|dievaluasi|dibuat|dikerjakan|dilaksanakan|menguji|melakukan|mengukur)|(?:never|not) (?:been )?(?:done|tested|performed|measured|evaluated|conducted))\b/i;
const difference = /\b(?:berbeda|tidak (?:sama|setara)|different|differ|not equivalent|unequal)\b/i;
const absence = t=>line(t) && !/[;"\x60“”]| · /.test(t);
function finding(f,d,ctx) {
  const {blocks,evidence,facts,l} = ctx;
  const {id,location,anchor,expected_section:section,missing=[],fact_ids:refs=[],evidence_ids:pdf=[]} = f;
  const status = d.epistemic_status[id];
  requireThat(['REPORTED','NOT_REPORTED','EXPLICITLY_NOT_DONE','CONTRADICTED','UNKNOWN'].includes(status),
    'EPISTEMIC',id);
  requireThat(blocks.has(location) && typeof anchor==='string' && [f.title,f.problem,f.action].every(line) &&
    (!id.startsWith('M') || line(f.impact)) && Array.isArray(missing) && missing.every(absence) &&
    (!missing.length || absence(section)) && Array.isArray(refs) && refs.every(r=>facts.has(r)) &&
    Array.isArray(pdf) && pdf.every(r=>evidence.get(r)?.location===location),'FINDING',id);
  const quotes = anchor ? [extract(blocks.get(location),f).toString()] : [];
  for (const ref of refs) quotes.push(facts.get(ref).quote);
  requireThat(quotes.length || missing.length,'ANCHOR_EMPTY',id);
  requireThat((status==='NOT_REPORTED')===Boolean(missing.length) &&
    (status!=='EXPLICITLY_NOT_DONE' || quotes.some(s=>negative.test(s) && !/belum/i.test(s))),
    'EPISTEMIC',id);
  requireThat(!quotes.some(s=>s.includes('\n') || (s.includes('"') && (quotes.length>1 || missing.length))),
    'QUOTE_FORMAT',id);
  const proof = [...quotes.map(s=>'"'+s+'"'), ...missing.map(x=>l.missing(x,section))].join(' · ');
  const sources = pdf.map(r=>{
    const e=evidence.get(r);
    return 'PDF '+r+(e.page_start===null?'':' ('+e.page_start+'–'+e.page_end+')');
  });
  const links=f.linked_major_ids;
  requireThat(Array.isArray(links) && (!links.length || id.startsWith('O')) &&
    new Set(links).size===links.length && links.every(r=>/^M\d+$/.test(r) && d.findings.some(g=>g.id===r)),
    'MAJOR_LINK',id);
  requireThat(!/\b(?:lihat|see)\s+[Mm]\d+\b/i.test(f.problem) &&
    (!id.startsWith('O') || !/["“”]/.test(f.action)),'PROPOSAL',id);
  const parent = links.toSorted((a,b)=>Number(a.slice(1))-Number(b.slice(1)))[0];
  const problem = [pdf.length ? location+' — '+f.problem : f.problem,...missing.map(x=>l.status(x[0].toUpperCase()+x.slice(1),section)),...sources,
    ...links.map(r=>l.link+' '+r)].join(' ');
  const action = missing.length && !/^(jika|bila|if) /i.test(f.action)
    ? l.conditional+f.action[0].toLowerCase()+f.action.slice(1) : f.action;
  return {...f,proof,problem,action,parent};
}

function row(cells) {
  return '| '+cells.map(cell=>cell.replace(/(\\*)\|/g,(_,s)=>s+s+'\\|')).join(' | ')+' |';
}
function render(d,l,groups,notes) {
  const {M,O,m}=groups;
  const heading=i=>'## '+(i+1)+'. '+l.headings[i];
  const lines=[heading(0),'**'+l.verdict+'**: '+d.verdict+' · **Mode**: '+d.mode+
    (d.stage==='unknown'?'':' ('+d.stage+')')+' · **Domain**: '+d.domain,'',d.summary.join(' '),''];
  if (notes.length) lines.push(...notes.map(t=>'- '+t),'');
  lines.push(heading(1));
  if (!M.length) lines.push(l.empty[0],'');
  for (const f of M) {
    lines.push('**'+f.id+'. '+f.title+'**');
    [f.proof,f.problem,f.impact,f.action].forEach((v,i)=>lines.push('- **'+l.fields[i]+'**: '+v));
    lines.push('');
  }
  lines.push(heading(2));
  if (!O.length) lines.push(l.empty[1]);
  else lines.push(row(l.columns),row(Array(4).fill('---')),...O.map(f=>row([f.id,f.proof,f.problem,f.action])));
  lines.push('',heading(3));
  if (!m.length) lines.push(l.empty[2]);
  for (const f of m) lines.push('- **'+f.id+'. '+f.title+'** — '+f.proof+' → '+f.problem+' '+f.action);
  lines.push('',heading(4));
  if (!d.findings.length) lines.push(l.empty[3]);
  for (const f of [...M,...O.filter(g=>!g.parent),...m]) {
    const children=O.filter(g=>g.parent===f.id);
    const suffix=children.length?' ('+children.map(g=>g.id).join(', ')+')':'';
    lines.push('- [ ] **'+f.id+suffix+'** — '+[f,...children].map(g=>g.action).join(' '));
  }
  for (const a of d.appendices??[]) lines.push('',l.appendix(a.name),a.text);
  return lines.join('\n')+'\n';
}

export function verify(bytes,audit,packets,d,rules=[]) {
  const {blocks,evidence}=handoff(bytes,audit,packets);
  requireThat(object(d) && d.schema_version===1 && modes.includes(d.mode) && stages.includes(d.stage) &&
    ['id','en'].includes(d.language) && line(d.domain) && line(d.archetype) &&
    ['Accept','Minor Revision','Major Revision','Reject'].includes(d.verdict) &&
    Array.isArray(d.summary) && d.summary.length===3 && d.summary.every(line) &&
    [d.fact_ledger,d.calculations,d.findings,d.appendices??[],d.invalid_metrics??[]].every(Array.isArray) &&
    object(d.epistemic_status) && Object.keys(d.epistemic_status).length===d.findings.length,'DRAFT','draft');
  const l=labels[d.language], groups={M:[],O:[],m:[]};
  const prose=[...d.summary];
  const metrics=d.invalid_metrics??[];
  requireThat(metrics.every(line) && new Set(metrics).size===metrics.length,'METRICS','draft');
  for (const a of d.appendices??[]) {
    requireThat(object(a) && line(a.name) && line(a.text),'APPENDIX','draft');
    prose.push(a.text);
    for (const metric of metrics) {
      requireThat(line(metric) && [...a.text.matchAll(/\[([^\]]+)\]/g)].some(([,s])=>
        s.includes(metric) && !metrics.some(other=>other!==metric && s.includes(other)) && /[a-zA-Z]{3}/.test(s.replace(metric,'')) && !/\d/.test(s.replace(metric,''))),
        'PLACEHOLDER',metric);
    }
  }
  for (const f of d.findings) {
    requireThat(object(f) && line(f.id) && /^[MOm][1-9]\d*$/.test(f.id),'FINDING_ID','draft');
    groups[f.id[0]].push(f);
    requireThat(f.fact_ids===undefined || Array.isArray(f.fact_ids),'FINDING',f.id);
    prose.push(f.title,f.problem,f.impact,f.action,f.expected_section);
    if (Array.isArray(f.missing)) prose.push(...f.missing);
  }
  const {facts,notes}=numeric(d,blocks,d.language==='en',rules);
  const c=audit.coverage;
  if (c.extracted) {
    const label=d.language==='en'?'Claim packets':'Paket klaim';
    notes.push(label+' '+c.packets+'/'+c.extracted+' (filtered='+c.filtered+
      ', truncated='+c.truncated+', source_unavailable='+c.source_unavailable+
      ', with_evidence='+c.with_evidence+', partial='+c.partial+')');
  }
  for (const w of audit.privacy_warnings) notes.push(w.code+' '+w.origin+' '+w.location_id);
  for (const [prefix,list] of Object.entries(groups)) {
    list.sort((a,b)=>Number(a.id.slice(1))-Number(b.id.slice(1)));
    requireThat(list.length<=(prefix==='M'?7:10),'LIMIT',prefix);
    groups[prefix]=list.map((f,i)=>{
      requireThat(f.id===prefix+(i+1),'FINDING_ID',f.id);
      const result=finding(f,d,{blocks,evidence,facts,l});
      const status=d.epistemic_status[f.id];
      const forbidden=status==='UNKNOWN'?difference:status==='NOT_REPORTED'?negative:null;
      requireThat(!forbidden || !prose.some(s=>forbidden.test(String(s).replace(/\s+/gu,' '))),'EPISTEMIC',f.id);
      return result;
    });
  }
  return render(d,l,groups,notes);
}

function json(text,id) {
  try { return JSON.parse(text); }
  catch { input(false,id); }
}
function main() {
  if (process.argv.length===3 && process.argv[2]==='--help') {
    console.log('node scripts/verify-and-render.mjs --handoff DIR --draft FILE --out FILE [--bounds custom-bounds.json]');
    console.log('JSON version 1, rules: quantity, unit, basis, context, min, max, source. Hanya untuk verifikasi.');
    return;
  }
  const options=Object.fromEntries(['handoff','draft','out','bounds'].map(k=>[k,{type:'string'}]));
  const {values:v}=parseArgs({options,allowPositionals:false});
  input(v.handoff && v.draft && v.out,'arguments');
  const dir=realpathSync(v.handoff);
  const files=['claim-packets.jsonl','manuscript.md','preflight-audit.json'];
  const entries=readdirSync(dir,{withFileTypes:true});
  input(entries.length===3 && entries.every(e=>e.isFile() && files.includes(e.name)),'handoff');
  input(realpathSync(dirname(resolve(v.out)))!==dir,'out');
  const read=name=>readFileSync(join(dir,name));
  const data=decode(read(files[0]),files[0]);
  const packets=data ? data.replace(/\n$/,'').split('\n').map((s,i)=>json(s,'packet-'+(i+1))) : [];
  const audit=json(decode(read(files[2]),files[2]),files[2]);
  const rules=v.bounds===undefined ? [] : readBounds(v.bounds);
  let draft;
  try { draft=JSON.parse(decode(readFileSync(v.draft),'draft')); }
  catch (e) {
    if (!(e instanceof SyntaxError)) throw e;
    requireThat(false,'DRAFT_JSON','draft');
  }
  const review=verify(read(files[1]),audit,packets,draft,rules);
  writeFileSync(v.out,review,{encoding:'utf8',flag:'wx'});
}
if (import.meta.main) {
  try { main(); }
  catch (e) {
    console.error(JSON.stringify({code:e.exit?e.code:'INPUT_OR_IO',id:e.id??'cli'}));
    process.exitCode=e.exit??2;
  }
}
