import {fail} from './blocks.mjs'
import {quote} from './verbatim.mjs'
import {calculate} from './math.mjs'
import {compare,readFact} from './drift.mjs'
import {warnings} from './bounds.mjs'

const line=s=>typeof s==='string' && s.trim() && s.isWellFormed() &&
  !/[\r\n]|^ {0,3}##(?:\s|$)/.test(s)
const object=x=>x && typeof x==='object' && !Array.isArray(x)
const list=a=>Array.isArray(a)&&a.every(line)&&new Set(a).size===a.length
const negative=/\b(?:(?:belum|tidak)(?: pernah)? (?:di(?:uji|evaluasi|ukur|lakukan|buat|kerjakan|kumpulkan)|melakukan|menguji|mengukur)|(?:never|not) (?:been )?(?:measured|tested|performed|conducted|evaluated|done|collected))\b/i
const different=/\b(?:berbeda|tidak (?:sama|setara)|different|differ(?:s|ed)?|unequal|not equivalent)\b/i
const statuses=['REPORTED','NOT_REPORTED','EXPLICITLY_NOT_DONE','CONTRADICTED','UNKNOWN']

// JSON.parse validates syntax but silently drops earlier duplicate properties.
// Scan only object delimiters and complete string tokens in the validated text.
export function checkDuplicateKeys(text){
  const stack=[]
  for(const [token] of text.matchAll(/"(?:\\.|[^"\\])*"\s*:?|[{}]/g)){
    if(token==='{') stack.push(new Set())
    else if(token==='}') stack.pop()
    else if(token.endsWith(':')){
      const key=JSON.parse(token.slice(0,-1))
      const keys=stack.at(-1)
      if(keys.has(key)) fail('DUPLICATE_KEY',key||'draft',1,'Gunakan satu kunci per objek JSON. M1 dan m1 berbeda.')
      keys.add(key)
    }
  }
}

const noComparator=/\b(?:tanpa (?:menggunakan )?(?:kelompok )?(?:pembanding|kontrol)|without (?:a |an |any )?(?:comparator|control group|baseline)|no (?:comparator|control group|baseline) was (?:used|included))\b/i
const noProcedure=/\b(?:tidak (?:pernah )?menggunakan (?:kelompok )?(?:kontrol|pembanding)|tidak ada (?:uji|pengujian|pengukuran|evaluasi) yang dilakukan|(?:did not|didn['’]t|never) (?:measure|test|evaluate|conduct|perform|collect|use)|no (?:test(?:ing|s)?|measurements?|evaluation) (?:was|were) (?:performed|conducted|done|taken))\b/i
const omitted=/\b(?:tanpa (?:pengujian|pengukuran|evaluasi|validasi)|without (?:testing|measurement|evaluation|validation)|tidak ada (?:kelompok kontrol|pembanding)(?! (?:yang )?(?:dilaporkan|disebutkan|dijelaskan)))\b/i
const negativeClaim=s=>negative.test(s)||noComparator.test(s)||noProcedure.test(s)||omitted.test(s)

function explicitProof(s){
  if(/\b(?:jika|bila|apabila|seandainya|apakah|if|whether|unless)\b|\?/i.test(s)) return false
  return negativeClaim(s)
}

// A conditional request for a missing artifact makes no factual assertion.
function assertions(s){
  return s.replace(/\b(?:bila|jika|apabila) belum dibuat\b/gi,'')
    .replace(/\b(?:jika|bila|apabila) belum (?:dilakukan|diukur|diuji|dievaluasi)(?=,)/gi,'')
    .replace(/\bif not (?:yet )?(?:performed|measured|tested|evaluated|done|created)(?=,)/gi,'')
    .replace(/\b(?:bila|jika|apabila) (?:cakupan|objek|periode|basis|protokol)(?:nya)? berbeda(?=,)/gi,'')
    .replace(/\b(?:belum diketahui apakah|it is unknown whether) [^.,;!?\n]{0,70}?\b(?:berbeda|different|differ)\b/gi,'')
}

const absenceHint='Isi missing dengan daftar unsur yang tidak dilaporkan dan expected_section dengan lokasi yang diharapkan.'

export function verify(doc,d,options={},rules=[]){
  if(!object(d)||!['journal','thesis','coursework'].includes(d.mode)||
    !(d.mode==='thesis'?[null,'proposal','final'].includes(d.stage):d.stage===null)||
    (options.mode && options.mode!==d.mode)||(options.stage && options.stage!==d.stage)||
    !['id','en'].includes(d.language)||!line(d.domain)||
    !['stem-experimental','computational-ml','empirical-quantitative','qualitative-humanities'].includes(d.archetype)||
    !['Accept','Minor Revision','Major Revision','Reject'].includes(d.verdict)||
    !Array.isArray(d.summary)||d.summary.length!==3||!d.summary.every(line)||
    !['fact_ledger','calculations','findings'].every(k=>Array.isArray(d[k])))
    fail('DRAFT','draft')
  if(!object(d.epistemic_status)) fail('STATUS_MAP','epistemic_status',1,'Petakan setiap ID temuan ke satu status.')
  const {external_evidence=[],appendices=[]}=d
  if(!Array.isArray(external_evidence)||!Array.isArray(appendices)) fail('ARRAY','draft')
  const ids=new Set(),facts=new Map(),calculations=new Map()
  function register(entry,path){
    if(!object(entry)||!line(entry.id)) fail('ID_MISSING',path,1,'Isi id unik pada entri ini.')
    if(!/^[_a-zA-Z]\w*$/.test(entry.id)) fail('ID',entry.id)
    if(ids.has(entry.id)) fail('DUPLICATE_ID',entry.id,1,'Ganti ID ganda dan perbarui referensinya di '+path+'.')
    ids.add(entry.id)
  }
  for(const [i,e] of external_evidence.entries()){
    register(e,'external_evidence['+i+']')
    if(!line(e.description)||Object.keys(e).length!==2) fail('EXTERNAL',e.id)
  }
  for(const [i,f] of d.fact_ledger.entries()){
    register(f,'fact_ledger['+i+']')
    if(!line(f.anchor)||f.section!==undefined&&!line(f.section)||
       Object.keys(f).some(k=>!['id','section','location','anchor','occurrence','value','unit','compare_key'].includes(k)))
      fail('FACT',f.id)
    facts.set(f.id,readFact(doc,f))
  }
  for(const [i,c] of d.calculations.entries()){
    register(c,'calculations['+i+']')
    if(!line(c.unit)) fail('CALCULATION',c.id,1,'Isi unit hasil. Untuk rasio lipat gunakan "kali" dan samakan dengan unit fakta hasil yang dirujuk.')
    if(!line(c.expr)||Object.keys(c).some(k=>!['id','expr','reported','decimals','unit','source_fact_id'].includes(k)))
      fail('CALCULATION',c.id)
    calculations.set(c.id,calculate(c,facts))
  }
  for(const a of appendices){
    if(!line(a?.name)||typeof a.text!=='string'||!a.text.trim()||/^ {0,3}##(?:\s|$)/m.test(a.text))
      fail('APPENDIX','draft')
  }
  const counts={M:0,O:0,m:0},findings=[]
  const shared=[...d.summary,...appendices.map(a=>a.text)]
  for(const [i,f] of d.findings.entries()){
    register(f,'findings['+i+']')
    const {id,section,problem,impact,action,fact_ids,calculation_ids,linked_major_ids,
      missing=[],expected_section,invalid_metrics=[]}=f
    const kind=id[0],status=d.epistemic_status[id]
    if(!/^[MOm][1-9]\d*$/.test(id)) fail('ID',id,1,'Gunakan M1, O1 atau m1 dan nomor berurutan.')
    const expected=kind+(++counts[kind])
    if(id!==expected) fail('ID_SEQUENCE',id,1,'ID berikutnya harus '+expected+'. Perbarui status dan tautan.')
    if(!Object.hasOwn(d.epistemic_status,id)) fail('STATUS_MISSING',id,1,'Tambahkan ID ini di epistemic_status dengan kapitalisasi yang sama.')
    if(!statuses.includes(status)) fail('STATUS_INVALID',id,1,statuses.join(' | '))
    if(Object.keys(f).some(k=>!['id','section','problem','impact','action','fact_ids',
      'calculation_ids','linked_major_ids','missing','expected_section','invalid_metrics',
      'location','anchor','occurrence','fragments'].includes(k))) fail('FIELD',id)
    if(counts[kind]>(kind==='M'?7:10)||
       ![section,problem,impact,action].every(line)||
       ![fact_ids,calculation_ids,linked_major_ids,missing,invalid_metrics].every(list)||
       fact_ids.some(k=>!facts.has(k))||calculation_ids.some(k=>!calculations.has(k))||
       (kind!=='O'&&linked_major_ids.length)||/\b(?:lihat|see) [Mm]\d+\b/i.test(problem))
      fail('FINDING',id)
    const present=f.anchor!==undefined||f.fragments!==undefined
    if(status==='NOT_REPORTED' && !missing.length &&
       (kind!=='O'||f.missing!==undefined||expected_section!==undefined))
      fail('EVIDENCE',id,1,absenceHint)
    if(expected_section!==undefined&&!line(expected_section)) fail('SECTION',id)
    if(!present && (!missing.length||f.location!==undefined||f.occurrence!==undefined) ||
      missing.length && (!line(expected_section)||[...missing,expected_section].some(s=>/[;"“”\x60]| · /.test(s))))
      fail('EVIDENCE',id,1,absenceHint)
    const parts=present?quote(doc,f):[]
    const evidence=parts.map(b=>b.toString()).join(' [...] ')
    if(/[\r\n]/.test(evidence)||evidence.trim().split(/\s+/).length>40) fail('QUOTE_FORMAT',id)
    if(status==='EXPLICITLY_NOT_DONE'&&!parts.some(b=>explicitProof(b.toString())))
      fail('EXPLICIT_PROOF',id,1,'Kutip pernyataan eksplisit dari sumber. Bila hanya tidak dilaporkan, gunakan NOT_REPORTED dan missing.')
    const prose=[section,problem,impact,action,...missing].map(assertions)
    if((status==='NOT_REPORTED'||missing.length)&&prose.some(negativeClaim)||
        status==='UNKNOWN'&&prose.some(s=>different.test(s))) fail('EPISTEMIC',id)
    for(const metric of invalid_metrics){
      if(![action,...appendices.map(a=>a.text)].some(s=>[...s.matchAll(/\[([^\]\n]+)\]/g)]
        .some(m=>m[1].includes(metric)&&m[1].trim()!==metric&&
          !invalid_metrics.some(other=>other!==metric&&m[1].includes(other))))) fail('PLACEHOLDER',id)
    }
    findings.push({...f,kind,status,missing,parts,steps:calculation_ids.map(k=>calculations.get(k))})
  }
  const byId=new Map(findings.map(f=>[f.id,f]))
  // Only a verified quotation can support repeating a comparator omission
  // in an appendix that also discusses unrelated missing information.
  const explicit=findings.filter(f=>f.status==='EXPLICITLY_NOT_DONE')
    .flatMap(f=>f.parts.map(b=>b.toString().toLowerCase()).filter(explicitProof))
  const comparatorPhrase=new RegExp(String.raw`\b[\p{L}-]+\s+(?:${noComparator.source})`,'giu')
  function removeSupported(s,spans){
    return assertions(s).replace(comparatorPhrase,phrase=>
      spans.some(span=>span.includes(phrase.toLowerCase()))?'':phrase)
  }
  const sharedClaims=shared.map(s=>removeSupported(s,explicit))
  for(const id of Object.keys(d.epistemic_status)){
    if(!byId.has(id)) fail('STATUS_ORPHAN',id,1,'Tidak ada finding dengan ID ini. Periksa kapitalisasi.')
  }
  for(const f of findings){
    if((f.status==='NOT_REPORTED'||f.missing.length)&&sharedClaims.some(negativeClaim)||
        f.status==='UNKNOWN'&&sharedClaims.some(s=>different.test(s))) fail('EPISTEMIC',f.id)
    const linked=f.linked_major_ids.map(k=>byId.get(k))
    if(linked.some(m=>m?.kind!=='M')) fail('LINK',f.id)
    if(f.status==='NOT_REPORTED'&&!f.missing.length){
      // Legacy O rows may cite one validated major. Never guess between parents.
      const sources=linked.filter(m=>m.missing.length && line(m.expected_section))
      if(sources.length!==1) fail('EVIDENCE',f.id,1,absenceHint)
      const parent=sources[0]
      f.missing=[...parent.missing]
      f.expected_section=parent.expected_section
      f.absenceSource=parent.id
    }
    const prose=[f.problem,f.action,f.impact]
    for(const s of prose) for(const [,target] of s.matchAll(/\b(?:lihat|see) ([MOm]\d+)\b/gi)){
      if(!byId.has(target)) fail('LINK',f.id)
    }
    const linkedProof=linked.filter(m=>m.status==='EXPLICITLY_NOT_DONE')
      .flatMap(m=>m.parts.map(b=>b.toString().toLowerCase()).filter(explicitProof))
    if(linked.some(m=>m.missing.length) && prose.some(s=>negativeClaim(removeSupported(s,linkedProof))))
      fail('EPISTEMIC',f.id)
  }
  for(const c of calculations.values()){
    if(c.discrepancy&&!findings.some(f=>f.calculation_ids.includes(c.id)&&f.fact_ids.includes(c.source.id)))
      fail('UNRESOLVED_CALC',c.id)
  }
  const drift=compare([...facts.values()])
  for(const pair of drift.conflicts){
    if(!findings.some(f=>pair.every(x=>f.fact_ids.includes(x.id)))) fail('UNRESOLVED_DRIFT',pair.map(x=>x.id).join(','))
  }
  const alerts=warnings(facts.values(),rules)
  if(alerts.length && counts.m===10) fail('MINOR_LIMIT','bounds')
  return {...d,appendices,findings,drift,alerts}
}
