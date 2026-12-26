// Offline replay. Only --corrected applies the documented edits to temporary copies.
import {spawnSync} from 'node:child_process'
import {copyFileSync,existsSync,mkdtempSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {checkReview} from './check-review.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const archive=join(root,'evals/runs/v1.3/full')
const work=mkdtempSync(join(tmpdir(),'replay-v13-'))
const inputs=join(work,'inputs')
const read=file=>readFileSync(file,'utf8')
const corrected=process.argv.includes('--corrected')
function node(script,...args){
  const r=spawnSync(process.execPath,[join(root,script),...args],{encoding:'utf8',shell:false})
  if(r.error || r.status===null) throw r.error??new Error(r.signal)
  return r
}
function table(title,rows){
  const text=[title,'Case | Exit | Error',...rows.map(row=>row.join(' | '))].join('\n')
  console.log(text)
  writeFileSync(join(work,title+'.txt'),text+'\n')
}

const history=[]
let total=0
for(const id of readdirSync(archive).sort()){
  const log=JSON.parse(read(join(archive,id,'result.json')))
  const last=log.findLast(entry=>Number.isInteger(entry.exit))
  if(!last) continue // bypass and clarification
  total++
  if(last.exit===1) history.push([id,last.exit,last.error])
}
console.log(work, '·', history.length, '/', total)
table('archive',history)
const prep=node('evals/prepare-inputs.mjs',inputs,'--standalone')
if(prep.status) throw new Error(prep.stderr)

function correct(id,d){
  if(id==='A03'||id==='A04'){
    for(const f of d.fact_ledger) f.value=f.anchor.split(' ')[0].replaceAll('.','')
    if(id==='A03'){
      // Both inputs now count individual images. Keep both fact references.
      d.calculations.find(c=>c.id==='C1').expr='F1-F2'
      const m=d.findings.find(f=>f.id==='M2')
      Object.assign(m,m.evidence[0])
      delete m.evidence
    }
  }
  if(id==='E18'){
    const o=d.findings.find(f=>f.id==='O2')
    o.fragments=o.fragments.map((anchor,i)=>({anchor,occurrence:i+1}))
  }
  if(id==='K8'){
    const m=d.findings.find(f=>f.id==='M6')
    for(const o of d.findings.filter(f=>['O2','O3'].includes(f.id))){
      o.missing=o.id==='O2'?m.missing.slice(0,2):m.missing.slice(2)
      o.expected_section=m.expected_section
    }
  }
}

const rows=[]
for(const [id] of history){
  const dir=id.startsWith('A')?join(inputs,'all-majors',id,'full'):join(inputs,'full',id)
  const src=join(dir,existsSync(join(dir,'draft.md'))?'draft.md':'draft.txt')
  const original=join(archive,id,'review-draft.json')
  const draft=join(dir,'review-draft.json'),out=join(dir,'review.md')
  if(corrected){
    const d=JSON.parse(read(original))
    correct(id,d)
    writeFileSync(draft,JSON.stringify(d,null,2))
  }else copyFileSync(original,draft)
  const r=node('scripts/verify-and-render.mjs','--manuscript',src,'--draft',draft,'--out',out)
  rows.push([id,r.status,r.stderr.trim()||'-'])
  if(r.status===0){
    const app=JSON.parse(read(draft)).appendices?.map(a=>a.name).join(',')
    const {errors}=checkReview(read(out),read(src),app)
    if(errors.length) throw new Error(id+' '+JSON.stringify(errors))
  }else if(existsSync(out)) throw new Error('Unexpected output '+id)
  if(r.status>1 || (corrected && r.status)) process.exitCode=1
}
table(corrected?'corrected':'original',rows)
