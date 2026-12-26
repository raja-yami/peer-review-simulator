import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,readFileSync,writeFileSync,existsSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {fileURLToPath} from 'node:url'
import {checkReview} from './check-review.mjs'
import {buildBlocks} from '../scripts/lib/blocks.mjs'
import {verify} from '../scripts/lib/epistemic.mjs'

const path=name=>fileURLToPath(new URL(name,import.meta.url))
const lab=readFileSync(path('fixtures/standalone/lab.md'),'utf8')
const draft=()=>JSON.parse(readFileSync(path('fixtures/standalone/review-draft.json')))
const bounds=()=>JSON.parse(readFileSync(path('fixtures/custom-bounds.json')))
function run(d,status=0,{source=lab,fmt='md',rules,same=false,args=[],id,code,hint}={}){
  const dir=mkdtempSync(join(tmpdir(),'uji 漢 '))
  try {
    const src=join(dir,'draft.'+fmt), json=join(dir,'draft.json'),out=same?src:join(dir,'review.md')
    writeFileSync(src,source)
    writeFileSync(json,typeof d==='string'?d:JSON.stringify(d))
    if(rules){
      const config=join(dir,'bounds.json')
      writeFileSync(config,JSON.stringify(rules))
      args.push('--bounds',config)
    }
    const r=spawnSync(process.execPath,[path('../scripts/verify-and-render.mjs'),'--manuscript',src,'--draft',json,'--out',out,...args],{shell:false,encoding:'utf8'})
    assert.equal(r.status,status,r.stderr)
    assert.deepEqual(readFileSync(src),Buffer.from(source))
    if(status){
      const e=JSON.parse(r.stderr)
      assert.ok(e.id && e.code)
      if(id) assert.equal(e.id,id)
      if(code) assert.equal(e.code,code)
      if(hint) assert.match(e.hint,hint)
      if(!same) assert.ok(!existsSync(out))
      return r.status
    }
    const review=readFileSync(out,'utf8')
    assert.deepEqual(checkReview(review,source,d.appendices?.map(a=>a.name).join(',')).errors,[])
    return review
  } finally {rmSync(dir,{recursive:true,force:true})}
}

test('v13 CLI canonical feedback, domain and empty units',()=>{
  const d=absent()
  d.fact_ledger=[['5.000 citra','5000','citra'],['4.200 citra','4200','citra'],['12.600 citra','12600','citra'],
    ['80% data latih','80','%'],['0.99','0.99','skor'],['12 per citra','12','per citra'],['23','23',null],['71','71','']]
    .map(([anchor,value,unit],i)=>({id:'F'+i,location:'P001',anchor,value,unit}))
  const source=d.fact_ledger.map(f=>f.anchor).join('; ')
  run(d,0,{source})
  d.fact_ledger[0].value='5'
  run(d,1,{source,id:'F0',code:'FACT_VALUE',hint:/5000/})
})
test('v13 explicit absence requires an assertion in the source',()=>{
  const d=absent(),f=d.findings[0]
  delete f.missing
  delete f.expected_section
  d.epistemic_status.M1='EXPLICITLY_NOT_DONE'
  f.location='P001'
  for(const source of ['Proyeksi tanpa pembanding.','Kami tidak menggunakan kelompok kontrol.',
    'Tidak ada pengujian yang dilakukan.','No testing was performed.',
    'Prosedur dilakukan tanpa pengujian.','Tidak ada kelompok kontrol.',
    'The model was deployed without testing.','No control group was used.',
    'We did not measure latency.','The projection was made without a comparator.']){
    f.anchor=source
    run(d,0,{source})
  }
  for(const source of ['Uji tidak dilaporkan.','No testing was reported.','Jika tidak diuji, jelaskan.',
    'It is unknown whether testing was performed.','Data without a reported comparator.',
    'Tanpa laporan pengujian.','Tidak ada kelompok kontrol yang dilaporkan.',
    'Tidak ada informasi apakah pengukuran dilakukan.']){
    f.anchor=source
    run(d,1,{source,code:'EXPLICIT_PROOF',id:'M1'})
  }
  for(const claim of ['Proyeksi tanpa pembanding.','We did not measure latency.']){
    const a=absent()
    a.summary[0]=claim
    run(a,1,{id:'M1',code:'EPISTEMIC'})
  }
})
test('v13 E10 explicit comparator and unknown scope stay distinct',()=>{
  const d=absent(),source='Proyeksi tanpa pembanding.'
  d.epistemic_status.M1='UNKNOWN'
  d.findings[0].action='Jika cakupannya berbeda, pertahankan dua catatan.'
  d.findings.push({...draft().findings[0],id:'M2',location:'P001',anchor:source,fact_ids:[],calculation_ids:[]})
  d.epistemic_status.M2='EXPLICITLY_NOT_DONE'
  d.appendices=[{name:'Kesimpulan',text:'Angka merupakan proyeksi tanpa pembanding.'}]
  run(d,0,{source})
  d.appendices[0].text='Uji tidak dilakukan.'
  run(d,1,{source,id:'M1',code:'EPISTEMIC'})
})
test('v13 linked O uses reported absence from M only',()=>{
  const d=absent()
  d.findings.push({...draft().findings[0],id:'O1',linked_major_ids:['M1'],fact_ids:[],calculation_ids:[]})
  d.epistemic_status.O1='NOT_REPORTED'
  run(d)
  d.findings[1].linked_major_ids=[]
  run(d,1,{id:'O1',code:'EVIDENCE'})
})
test('v13 case-sensitive status, missing and duplicate IDs',()=>{
  const d=draft()
  const gap=draft()
  gap.findings[0].id='M2'
  gap.epistemic_status={M2:'REPORTED'}
  run(gap,1,{id:'M2',code:'ID_SEQUENCE',hint:/M1/})
  const orphan=draft()
  orphan.epistemic_status.m1='REPORTED'
  run(orphan,1,{id:'m1',code:'STATUS_ORPHAN'})
  d.findings.push({...d.findings[0],id:'m1'})
  d.epistemic_status.m1='REPORTED'
  run(d)
  run(JSON.stringify(d).replace('"M1":"CONTRADICTED"','"M1":"REPORTED","M1":"CONTRADICTED"'),1,{code:'DUPLICATE_KEY',id:'M1'})
  delete d.epistemic_status.m1
  run(d,1,{id:'m1',code:'STATUS_MISSING'})
  d.findings[1].id='M1'
  run(d,1,{id:'M1',code:'DUPLICATE_ID'})
  delete d.findings[1].id
  run(d,1,{id:'findings[1]',code:'ID_MISSING'})
})
test('K8 NOT_REPORTED cannot supply just half an absence alongside a link',()=>{
  const d=absent()
  const o={...draft().findings[0],id:'O1',linked_major_ids:['M1'],fact_ids:[],calculation_ids:[]}
  d.epistemic_status.O1='NOT_REPORTED'
  d.findings[1]=o
  const resolved=verify(buildBlocks(Buffer.from(lab),'md'),d).findings[1]
  assert.deepEqual(resolved.missing,d.findings[0].missing)
  assert.equal(resolved.expected_section,'Metode')
  assert.equal(resolved.absenceSource,'M1')
  assert.equal(o.missing,undefined)
  for(const partial of [{missing:[]},{expected_section:'Metode'},{missing:['validasi']}]){
    d.findings[1]={...o,...partial}
    run(d,1,{id:'O1',code:'EVIDENCE',hint:/missing.*expected_section/})
  }
  d.findings[1]={...o,missing:['validasi'],expected_section:'Metode'}
  assert.match(run(d),/\| O1 .*Absen di Draf.*validasi; seharusnya di Metode/)
  d.findings[1]={...o,linked_major_ids:['M1','M2']}
  d.findings.push({...d.findings[0],id:'M2',expected_section:'Hasil'})
  d.epistemic_status.M2='NOT_REPORTED'
  run(d,1,{id:'O1',code:'EVIDENCE'})
})
test('E20 K3 K6 conditional requests do not assert absence',()=>{
  for(const [id,action] of [['M1','Lampirkan Tabel 2 dan Gambar 1 atau tambahkan bila belum dibuat.'],
    ['M2','Jika belum dilakukan, lakukan pengujian.'],['m1','If not measured, measure latency.']]){
    const d=absent()
    const f={...d.findings[0],id,action}
    if(id==='M1') d.findings[0]=f
    else d.findings.push(f)
    d.epistemic_status[id]='NOT_REPORTED'
    run(d)
    f.action+=' Evaluasi tidak dilakukan.'
    run(d,1,{id,code:'EPISTEMIC'})
  }
})
test('E18 repeated fragments identify match count and require individual occurrences',()=>{
  const source='Model terbaik. Model terbaik.',d=absent()
  const f=d.findings[0]
  Object.assign(f,{location:'P001',fragments:['Model terbaik.','Model terbaik.']})
  run(d,1,{source,id:'M1',code:'ANCHOR_AMBIGUOUS',hint:/2 kecocokan.*occurrence/})
  f.fragments=f.fragments.map((anchor,i)=>({anchor,occurrence:i+1}))
  assert.match(run(d,0,{source}),/Model terbaik\. \[\.\.\.\] Model terbaik\./)
})
test('v13 E18 ambiguity tells reviewer which occurrence to supply',()=>{
  const d=absent()
  Object.assign(d.findings[0],{location:'P001',anchor:'Model'})
  run(d,1,{source:'Model Model',id:'M1',code:'ANCHOR_AMBIGUOUS',hint:/occurrence.*1.*2/})
})

test('K4 retry retains concentration and minor unit and figure corrections',()=>{
  const source='Kadar awal 48,6 ± 1,2 mg/100 mL. Kadar akhir 23,2 ± 1,3 mg/100ml (Gambar 2).'
  const d=draft()
  d.mode='journal'
  d.verdict='Minor Revision'
  d.domain='Kimia pangan'
  d.summary=['Hasil dibatasi pada kondisi penelitian.','Satuan dan nomor gambar belum konsisten.','Periksa rujukan dan seragamkan satuan.']
  d.fact_ledger=[{id:'C0',location:'P001',anchor:'48,6',value:'48.6',unit:null,compare_key:null}]
  d.calculations=[]
  d.epistemic_status={m1:'NOT_REPORTED',m2:'REPORTED'}
  const minor={section:'Hasil',location:'P001',impact:'Pembaca sulit menelusuri data.',fact_ids:[],calculation_ids:[],linked_major_ids:[]}
  d.findings=[{...minor,id:'m1',anchor:'Gambar 2',missing:['Gambar 2'],expected_section:'Hasil',problem:'Rujukan belum dapat diverifikasi.',action:'Periksa nomor gambar.'},
    {...minor,id:'m2',anchor:'mg/100ml',problem:'Notasi satuan tidak konsisten.',action:'Seragamkan menjadi mg/100 mL.'}]
  run(d,1,{source,id:'C0',code:'FACT_UNIT',hint:/mg\/100 mL/})
  Object.assign(d.fact_ledger[0],{unit:'mg/100 mL',anchor:'48,6 ± 1,2 mg/100 mL'})
  assert.match(run(d,0,{source}),/Minor Revision[\s\S]*Tidak ada blocker\.[\s\S]*Gambar 2[\s\S]*mg\/100ml/)
})

test('CLI1 arithmetic, anchor, references and JSON',()=>{
  run('{',1,{id:'draft'})
  for(const expr of ['sin(0)','Math.sqrt(4)','sqrt()','round(2,1)','sqrt(-1)','ln(0)','log10(-1)','(-1)^0.5','2^12.1','2^(-12.1)','0^-1','exp(1000)','1/0','NaN','Infinity','process.exit()','('.repeat(17)+'1'+')'.repeat(17)]){
    const d=draft()
    d.calculations[0].expr=expr
    run(d,1,{id:'A1',code:'EXPRESSION'})
  }
  for(const mutation of [{anchor:'absent'},{fact_ids:['bad']},{calculation_ids:['bad']},{action:''}]){
    const d=draft()
    Object.assign(d.findings[0],mutation)
    run(d,1,{id:'M1'})
  }
  const d=draft()
  d.calculations.unshift({id:'step',expr:'4*3.14^2*50/1.42^2',reported:'123.4567',decimals:4,unit:'cm/s²'})
  run(d,1,{id:'step',code:'CALC_MISMATCH'})
  run(draft(),1,{args:['--mode','journal']})
})
test('CLI2 deterministic, Unicode',()=>{
  const d=draft(),text=run(d)
  assert.equal(text,run(d))
  assert.match(text,/9,95.*9[.,]7794/s)
  d.fact_ledger=[]; d.calculations=[]
  Object.assign(d.findings[0],{location:'P001',anchor:'Torsi -2 N·m | "uji"',fact_ids:[],calculation_ids:[]})
  assert.match(run(d,0,{fmt:'txt',source:'🔬 漢字 Torsi −2 N·m | “uji”'}),/−2 N·m \| “uji”/)
})
test('CLI3 input protection',()=>{
  run(draft(),2,{source:Buffer.from([255])})
  run(draft(),2,{same:true})
  run(draft(),2,{rules:{}})
})
function absent(){
  const d=draft()
  d.calculations=[]; d.fact_ledger=[]
  d.epistemic_status.M1='NOT_REPORTED'
  d.findings=[{id:'M1',section:'Metode',missing:['uji','prediksi'],expected_section:'Metode',problem:'Informasi terbatas.',impact:'Hasil sulit diverifikasi.',action:'Lampirkan bila tersedia.',fact_ids:[],calculation_ids:[],linked_major_ids:[]}]
  return d
}
test('E2 absence guard and unknown',()=>{
  const d=absent()
  d.findings[0].action='Lampirkan bila tersedia atau tambahkan bila belum dibuat.'
  assert.match(run(d),/uji.*tidak dilaporkan dalam bagian Metode/)
  d.appendices=[{name:'Abstract',text:'The test was never measured.'}]
  d.language='en'
  run(d,1)
  delete d.appendices
  d.summary[0]='Uji tidak dilakukan.'
  run(d,1)
  d.summary[0]='Kesetaraan belum diuji.'
  run(d,1)
  const k=draft()
  k.epistemic_status.M1='UNKNOWN'
  k.findings[0].problem='Belum diketahui apakah protokol berbeda.'
  run(k)
  k.findings[0].problem='Protokol berbeda.'
  run(k,1)
})
test('G1 links, multiple absences, generated labels',()=>{
  const d=absent()
  for(const id of ['M2','M3','M4','O1','O2','O3']){
    d.findings.push({...d.findings[0],id,linked_major_ids:id==='O3'?['M4','M1']:[]})
    d.epistemic_status[id]='NOT_REPORTED'
  }
  const text=run(d)
  assert.match(text,/M1 \(O3\)/)
  assert.match(text,/Absen di Draf.*uji.*Absen di Draf.*prediksi/)
})
test('BOUNDS context and schema',()=>{
  const d=absent(),rules=bounds(), source='90%'
  d.fact_ledger=[{id:'Y',location:'P001',anchor:'90%',value:'90',unit:'%',compare_key:{variable:'yield',scenario:'fixture-A',basis:'mass'}}]
  assert.match(run(d,0,{source,rules}),/Protokol sintetis/)
  const clean={...d,verdict:'Accept',findings:[],epistemic_status:{}}
  assert.match(run(clean,0,{source,rules}),/Protokol sintetis/)
  assert.doesNotMatch(run(d,0,{source}),/Protokol sintetis/)
  d.fact_ledger[0].compare_key.scenario='B'
  assert.doesNotMatch(run(d,0,{source,rules}),/Protokol sintetis/)
  for(const patch of [{min:100},{source:''},{extra:1}])run(d,2,{source,rules:{...rules,rules:[{...rules.rules[0],...patch}]}})
})
test('RETRY simulated agent stops',()=>{
  for(const statuses of [[0],[1,0],[1,1,0],[1,1,1],[2],[1,2]]){
    const seen=[]
    for(let i=0;i<3;i++){
      const status=statuses[i]
      const r=run(status===1?'{':draft(),status,{same:status===2})
      seen.push(typeof r==='string'?0:r)
      if(r!==1) break
    }
    assert.deepEqual(seen,statuses)
  }
})

test('CLI1 reject malformed optional data and hidden calculations',()=>{
  for(const patch of [{action:'Fix',calculation:'1+1=3'},{missing:['   '],expected_section:'X'},{section:'x\n## Hidden'},{occurrence:0}]){
    const d=draft()
    Object.assign(d.findings[0],patch)
    run(d,1,{id:'M1'})
  }
  const d=draft()
  d.calculations[0].id='A1'
  d.findings[0].anchor='9,95 m/s²'
  d.findings[0].invalid_metrics=['akurasi','latensi']
  d.findings[0].action='Laporkan [akurasi dan latensi setelah uji].'
  run(d,1,{id:'M1'})
})
test('CLI1 consistent explicit evidence and English guard',()=>{
  const d=draft()
  d.epistemic_status.M1='EXPLICITLY_NOT_DONE'
  run(d,1,{id:'M1',code:'EXPLICIT_PROOF'})
  const e=absent()
  e.language='en'
  e.findings[0].action='The test has never been conducted.'
  run(e,1,{id:'M1'})
})
test('D1 CLI conflict and typed links',()=>{
  const d=absent()
  const key={variable:'ratio',entity:'area',time:'now',scenario:'A',basis:'all',role:'mean'}
  const source='# Hasil\n\n35%\n\n# Simpulan\n\n53%'
  d.fact_ledger=['35','53'].map((v,i)=>({id:'F'+i,location:i?'P004':'P002',anchor:v+'%',unit:'%',value:v,compare_key:key}))
  run(d,1,{source,code:'UNRESOLVED_DRIFT'})
  d.findings[0].fact_ids=['F0','F1']
  d.epistemic_status.M1='CONTRADICTED'
  assert.match(run(d,0,{source}),/"35%".*"53%"/)
})

test('E2 linked O cannot assert an unreported procedure was never performed',()=>{
  const d=absent()
  d.epistemic_status.O1='REPORTED'
  d.findings.push({...draft().findings[0],id:'O1',fact_ids:[],calculation_ids:[],
    linked_major_ids:['M1'],action:'Uji tidak dilakukan.'})
  run(d,1,{id:'O1',code:'EPISTEMIC'})
})
test('E2 conditional language alone is not explicit evidence',()=>{
  const d=draft()
  d.fact_ledger=[]
  d.calculations=[]
  Object.assign(d.findings[0],{location:'P001',anchor:'Jika belum dibuat',fact_ids:[],calculation_ids:[]})
  d.epistemic_status.M1='EXPLICITLY_NOT_DONE'
  run(d,1,{source:'Jika belum dibuat, siapkan tabel.',id:'M1'})
})
test('CLI1 malformed references, hidden verdict and proposal injection',()=>{
  for(const mutation of [
    d=>d.summary[0]='## 6. Hidden',
    d=>d.findings[0].expected_section={},
    d=>d.fact_ledger[0].unit='cm\n## Inject',
    d=>d.fact_ledger[0].extra='data',
    d=>d.findings[0].action='Lihat M8',
    d=>d.findings[0].occurrence=null,
    d=>d.epistemic_status.M1='UNVERIFIED',
    d=>d.fact_ledger[1].id='L'
  ]){
    const d=draft()
    mutation(d)
    run(d,1)
  }
})
