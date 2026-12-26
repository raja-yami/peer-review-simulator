import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkReview } from './check-review.mjs';
import { verify, evaluate, extract } from '../scripts/verify-and-render.mjs';

const read = name => readFileSync(new URL('fixtures/' + name, import.meta.url));
const original = read('hybrid/manuscript.md');
function fixture(...blocks) {
  const audit = JSON.parse(read('hybrid/preflight-audit.json'));
  const draft = JSON.parse(read('review-draft.json'));
  let text = original.toString();
  if (blocks.length) {
    text = '';
    draft.fact_ledger = [];
    draft.calculations = [];
    draft.findings[0].anchor = '';
    blocks.forEach((block, i) => {
      if (i) text += '\n';
      const id = 'P' + String(i+1).padStart(3, '0');
      audit.locations[id] = Buffer.byteLength(text);
      text += '[' + id + ']\n' + block + '\n';
    });
  }
  return { manuscript: Buffer.from(text), audit, draft, packets: [], f:draft.findings[0] };
}

function valid({manuscript, audit, draft, packets}) {
  const review = verify(manuscript, audit, packets, draft);
  const names = draft.appendices?.map(a => a.name).join(',');
  assert.deepEqual(checkReview(review, manuscript.toString(), names).errors, []);
  assert.ok(!review.includes('\r') && review.endsWith('\n'));
  return review;
}

function cli(x, status, id, code) {
  const dir = mkdtempSync(join(tmpdir(), 'verify-'));
  const out = join(dir, 'review.md');
  try {
    const handoff = join(dir, 'hybrid');
    mkdirSync(handoff);
    writeFileSync(join(handoff,'manuscript.md'), x.manuscript);
    writeFileSync(join(handoff,'preflight-audit.json'), JSON.stringify(x.audit));
    writeFileSync(join(handoff,'claim-packets.jsonl'), x.packets.map(p=>JSON.stringify(p)+'\n').join(''));
    const draft = join(dir, 'draft.json');
    writeFileSync(draft, JSON.stringify(x.draft));
    const result = spawnSync(process.execPath, ['scripts/verify-and-render.mjs',
      '--handoff',handoff,'--draft',draft,'--out',out], {encoding:'utf8'});
    assert.equal(result.status, status, result.stderr);
    assert.equal(existsSync(out), !status);
    if (!status) return assert.deepEqual(readFileSync(out), Buffer.from(valid(x)));
    const error = JSON.parse(result.stderr);
    assert.equal(error.id, id);
    assert.ok(error.code);
    if (code) assert.equal(error.code, code);
  } finally {
    rmSync(dir, {recursive:true, force:true});
  }
}

test('3A handoff, referensi, versi, offset dan LF', () => {
  assert.deepEqual(original, Buffer.from('[P001]\nL = 50 cm.\nT = 1,42 s.\n'));
  assert.equal(read('hybrid/claim-packets.jsonl').length, 0);
  cli(fixture(), 0);
  for (const mutate of [
    x => x.audit.schema_version = 2, x => x.audit.locations.P001++,
    x => x.audit.coverage.selected++, x => x.audit.issues = [{}],
    x => x.manuscript = Buffer.concat([Buffer.from([255]),original]),
    x => x.draft.fact_ledger.push(x.draft.fact_ledger[0]),
    x => x.f.linked_major_ids = ['M2'], x => x.f.location = 'P002',
    x => x.draft.fact_ledger[0].value = '51'
  ]) {
    const x = fixture();
    mutate(x);
    assert.throws(() => valid(x), e => !!e.code);
  }
});

test('E1 prioritas, byte UTF-8 dan occurrence', () => {
  const buf = Buffer.from('🌙 漢字 Torsi −2 N·m -2');
  assert.equal(extract(buf,{anchor:'-2'}).toString(), '-2');
  assert.throws(() => extract(buf,{anchor:'-2',occurrence:2}));
  const x = fixture(buf.toString());
  x.f.anchor = 'Torsi -2 N·m';
  const quote = buf.subarray(Buffer.byteLength('🌙 漢字 '), -3);
  assert.deepEqual(extract(buf,x.f),quote);
  assert.ok(quote.includes(Buffer.from([0xe2,0x88,0x92])));
  assert.ok(Buffer.from(valid(x)).includes(quote));
});

function add(x,id,fields={}) {
  x.draft.epistemic_status[id] = 'REPORTED';
  x.draft.findings.push({...x.f,missing:[],id,...fields});
}

test('E1 E19 pipa GFM, elipsis literal, kutip dan whitespace', () => {
  const span = '“a”\t‘b’   | \\| [...]';
  const x = fixture(span + ' lalu ' + span);
  Object.assign(x.f,{anchor:'"a" \'b\' | \\| [...]', occurrence:2});
  add(x,'O1');
  const review = valid(x);
  assert.ok(review.includes(span));
  const row = review.split('\n').find(l => l.startsWith('| O1'));
  assert.ok(row.replace(/(\\*)\|/g,(_,s)=>'\\'.repeat(s.length>>1)+'|').includes(span));
  const variant = fixture('“a”  b dan “a”\tb');
  Object.assign(variant.f,{anchor:'"a" b',occurrence:2});
  assert.ok(valid(variant).includes('“a”\tb'));
  x.f.occurrence = 3;
  assert.throws(() => valid(x));
  const y = fixture('awal isi akhir');
  y.f.anchor = 'awal [...] akhir';
  assert.match(valid(y), /awal \[\.\.\.\] akhir/);
  y.f.anchor = 'akhir [...] awal';
  assert.throws(() => valid(y));
});

test('E1 gagal tanpa output', () => {
  for (const [anchor, occurrence] of [['hilang'],['='],[' = ',3],['50 cm',0],['']]) {
    const x = fixture();
    x.draft.epistemic_status.M1 = 'REPORTED';
    Object.assign(x.f,{anchor,occurrence,missing:[]});
    cli(x,1,'M1');
  }
  for (const [text,anchor] of [['−2 −2','-2'],['awal','akhir'],['a '.repeat(41),'a '.repeat(41).trim()]]) {
    const x = fixture(text.trim(),'akhir');
    x.f.anchor = anchor;
    cli(x,1,'M1');
  }
});

test('A2 valid', () => {
  for (const [expr,value] of Object.entries({'sqrt(9)':3,'abs(-2)':2,'ln(1)':0,
    'log10(100)':2,'exp(0)':1,'round(2.5)':3,'round(-2.5)':-2,'x^0.5':3,
    '2^3^2':512,'-2^2':-4,'2^-12':1/4096,'2^12':4096})) {
    assert.equal(evaluate(expr,new Map([['x',9]])),value);
  }
});

test('A2 ilegal', () => {
  for (const expr of ['sin(0)','Math.sqrt(4)','sqrt()','round(2,1)','sqrt(-1)','ln(0)',
    'log10(-1)','(-1)^0.5','2^12.1','2^(-12.1)','0^-1','0^0','exp(1000)','1/0',
    'NaN','Infinity','process.exit(0)','constructor(2)','1 2','Y','('.repeat(17)+'1'+')'.repeat(17),
    '1+'.repeat(64)+'1',' '.repeat(513)+'1']) {
    const x = fixture();
    x.draft.calculations[0].expr = expr;
    cli(x,1,'A1','EXPRESSION');
  }
});

test('PR-01 K3 hasil dan langkah antara', () => {
  const x = fixture();
  x.draft.calculations.unshift({id:'K3',expr:'4*3.14^2*50/1.42^2',reported:'977.9409',decimals:4,unit:'cm/s²'});
  cli(x,0);
  for (const c of x.draft.calculations) {
    const old = c.reported;
    c.reported = '123.4567';
    cli(x,1,c.id,'CALC_MISMATCH');
    c.reported = old;
  }
});

function pair(a,u,b,v,change={}) {
  const x = fixture(a+' '+u,b+' '+v);
  const key = {variable:'hasil',entity:'A',time:'t',scenario:'s',denominator:'total',role:'mean'};
  x.draft.fact_ledger = [a,b].map((n,i)=>({id:i?'B':'A',location:i?'P002':'P001',
    anchor:n+' '+(i?v:u),value:n.replace(',','.'),unit:i?v:u,compare_key:i?{...key,...change}:key}));
  return x;
}

test('D1 konflik perlu kedua ID', () => {
  const x = pair('35','%','53','%');
  cli(x,1,'A:B','UNRESOLVED_DRIFT');
  add(x,'M2',{fact_ids:['A','B']});
  x.draft.epistemic_status.M2 = 'CONTRADICTED';
  assert.match(valid(x),/P001.*P002/);
});
test('D2 dan D3 konversi, interval dan konteks', () => {
  for (const args of [['50','cm','0,50','m'],['35','%','0,35','fraksi'],['9,7794','m','9,78','m'],
    ['35','%','53','%',{entity:'B'}],['35','%','53','%',{time:'besok'}],['5','%','5','poin persentase']])
    valid(pair(...args));
  assert.match(valid(pair('35','%','53','%',{denominator:null})),/needs_review/);
});

test('E2 K8 E18 guard dan lampiran', () => {
  const x = fixture();
  for (const text of ['Belum diuji.','Evaluasi tidak dilakukan.','It was never measured.']) {
    x.draft.appendices = [{name:'Hasil',text}];
    assert.throws(()=>valid(x),{code:'EPISTEMIC'});
  }
  x.draft.appendices[0].text = 'Resolusi tidak dilaporkan.';
  valid(x);
  x.draft.epistemic_status.M1 = 'UNKNOWN';
  x.f.missing = [];
  x.f.problem = 'Kedua kelompok berbeda.';
  assert.throws(()=>valid(x),{code:'EPISTEMIC'});
});

test('G1 K1 E10 E21 label dan tautan unik', () => {
  const x = fixture();
  x.f.missing.push('resolusi alat');
  x.f.label = 'rusak';
  for (const id of ['M2','M3','M4','O1','O2','m1']) add(x,id);
  add(x,'O3',{linked_major_ids:['M4','M1']});
  const review = valid(x);
  assert.equal(review.match(/- \[ \] \*\*M1 \(O3\)/g).length,1);
  assert.match(review,/\[Absen di Draf\] — resolusi alat/);
  assert.doesNotMatch(review,/rusak/);
});

test('3A PDF: halaman, bukti unik dan ID putus', () => {
  const x = fixture();
  const e = {id:'E001',text:'Original source.',page_start:2,page_end:3};
  const source = {key:'A',source_id:'S001',status:'ok',evidence:[e]};
  x.packets.push({claim_id:'C001',location_id:'P001',text:'L = 50 cm.',sources:[source]});
  Object.assign(x.audit.coverage,{selected:1,extracted:1,packets:1,with_evidence:1});
  x.f.evidence_ids = ['E001'];
  assert.match(valid(x), /PDF E001 \(2–3\)/);
  e.page_end = 1;
  cli(x,2,'C001','INVALID_INPUT');
  e.page_end = 3;
  source.evidence.push(e);
  assert.throws(()=>valid(x),{exit:2});
  source.evidence.pop();
  x.f.evidence_ids = ['E002'];
  assert.throws(()=>valid(x),{exit:1});
});

test('PR-01 angka naskah salah dikutip, angka parsial dan satuan palsu ditolak', () => {
  const x = fixture();
  const c = x.draft.calculations[0];
  Object.assign(c,{expr:'5*11',unit:'cm',reported:'55',source_fact_id:'L'});
  assert.throws(()=>valid(x),{code:'UNRESOLVED_CALC'});
  x.f.fact_ids = ['L'];
  assert.match(valid(x), /Selisih A1 ↔ P001 "50 cm"/);
  const y = fixture();
  Object.assign(y.draft.fact_ledger[0],{anchor:'5',value:'5'});
  y.draft.calculations = [];
  assert.throws(()=>valid(y),{code:'FACT_VALUE'});
  const z = fixture();
  z.draft.fact_ledger[0].unit = 'm';
  assert.throws(()=>valid(z),{code:'FACT_UNIT'});
});

test('E2 status eksplisit, rekomendasi, ringkasan dan usulan', () => {
  const x = fixture('Pengujian tidak dilakukan.');
  x.f.anchor = 'Pengujian tidak dilakukan.';
  x.f.missing = [];
  x.draft.epistemic_status.M1 = 'EXPLICITLY_NOT_DONE';
  valid(x);
  x.f.anchor = 'Pengujian';
  assert.throws(()=>valid(x),{code:'EPISTEMIC'});
  for (const mutate of [
    y=>y.draft.summary[2]='Panjang belum diuji.',
    y=>y.f.action='Uji panjang karena belum diuji.',
    y=>add(y,'O1',{problem:'Panjang tidak dilakukan.'}),
    y=>y.f.action='Pengukuran belum   dilakukan.'
  ]) {
    const y=fixture();
    mutate(y);
    assert.throws(()=>valid(y),{code:'EPISTEMIC'});
  }
});

test('G1 placeholder tiap metrik dan kontrol Inggris tanpa temuan', () => {
  const x=fixture();
  x.draft.invalid_metrics=['akurasi','F1'];
  x.draft.appendices=[{name:'Hasil',text:'[akurasi setelah uji ulang] dan 90%.'}];
  assert.throws(()=>valid(x),{code:'PLACEHOLDER'});
  x.draft.appendices[0].text='[akurasi setelah uji ulang] dan [F1 setelah uji ulang].';
  valid(x);
  x.draft.appendices[0].text='[akurasi dan F1 setelah uji ulang].';
  assert.throws(()=>valid(x),{code:'PLACEHOLDER'});
  const y=fixture('A historical account.');
  Object.assign(y.draft,{language:'en',verdict:'Accept',findings:[],epistemic_status:{},
    summary:['The scope is limited.','The evidence supports the claim.','No changes are required.']});
  assert.match(valid(y), /No revision actions\./);
});

test('3A CLI keluar 2 untuk target dalam paket atau konfigurasi rusak', () => {
  const dir=mkdtempSync(join(tmpdir(),'handoff-'));
  try {
    for (const name of ['manuscript.md','preflight-audit.json','claim-packets.jsonl'])
      writeFileSync(join(dir,name),read('hybrid/'+name));
    const out=join(dir,'review.md');
    const run=(...args)=>spawnSync(process.execPath,['scripts/verify-and-render.mjs',
      '--handoff',dir,'--draft','evals/fixtures/review-draft.json','--out',out,...args],{encoding:'utf8'});
    const r=run();
    assert.equal(r.status,2);
    assert.equal(JSON.parse(r.stderr).id,'out');
    assert.equal(existsSync(out),false);
    assert.equal(run('--unknown').status,2);
  } finally {
    rmSync(dir,{recursive:true,force:true});
  }
});
