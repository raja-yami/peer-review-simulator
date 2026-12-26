import {parseArgs} from 'node:util'
import {readFileSync,statSync,lstatSync,writeFileSync} from 'node:fs'
import {extname} from 'node:path'
import {buildBlocks,fail} from './lib/blocks.mjs'
import {parseBounds} from './lib/bounds.mjs'
import {verify,checkDuplicateKeys} from './lib/epistemic.mjs'
import {render} from './lib/render.mjs'

const usage='node scripts/verify-and-render.mjs --manuscript FILE --draft FILE --out FILE [--mode coursework|thesis|journal] [--stage proposal|final] [--bounds custom-bounds.json]'
function main(){
  if(Number(process.versions.node.split('.')[0])<24) fail('NODE_VERSION','runtime',2)
  const names=['manuscript','draft','out','mode','stage','bounds']
  const options=Object.fromEntries(names.map(name=>[name,{type:'string'}]))
  const {values:v,tokens}=parseArgs({options:{...options,help:{type:'boolean'}},tokens:true})
  if(v.help) return console.log(usage)
  if(tokens.length!==Object.keys(v).length || names.slice(0,3).some(k=>!v[k])||
     v.mode!==undefined&&!['coursework','thesis','journal'].includes(v.mode)||
     v.stage!==undefined&&!['proposal','final'].includes(v.stage)) fail('CLI','args',2)
  const files=new Set()
  for(const name of ['manuscript','draft','bounds']){
    if(v[name]===undefined) continue
    const stat=statSync(v[name],{bigint:true,throwIfNoEntry:false})
    const key=stat?.dev+'-'+stat?.ino
    if(!stat?.isFile()||files.has(key)) fail('INPUT',name,2)
    files.add(key)
  }
  if(lstatSync(v.out,{throwIfNoEntry:false})) fail('EXISTS','out',2)
  function json(name){
    const data=readFileSync(v[name])
    let text,parsed
    try{
      text=new TextDecoder('utf-8',{fatal:true}).decode(data)
      parsed=JSON.parse(text)
    }
    catch{fail('JSON',name,name==='draft'?1:2)}
    if(name==='draft') checkDuplicateKeys(text)
    return parsed
  }
  if(v.bounds && extname(v.bounds).toLowerCase()!=='.json') fail('FORMAT','bounds',2)
  const rules=v.bounds?parseBounds(json('bounds')):[]
  const source=buildBlocks(readFileSync(v.manuscript),extname(v.manuscript))
  const review=verify(source,json('draft'),v,rules)
  writeFileSync(v.out,render(review),{flag:'wx'})
}
try { main() }
catch(e){
  console.error(JSON.stringify({code:e.code??'IO',id:e.id??'cli',hint:e.hint}))
  process.exitCode=e.exit??2
}
