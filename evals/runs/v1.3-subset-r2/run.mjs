import {spawn,spawnSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {buildBlocks} from '../../../scripts/lib/blocks.mjs'
import {checkReview} from '../../check-review.mjs'

const base=fileURLToPath(new URL('.',import.meta.url))
const target=process.argv[2]
const cloud=process.argv.includes('--cloud')
const cases={K4:'full',A04:'fallback'}
if(!Object.hasOwn(cases,target))throw Error('Pilih K4 atau A04.')
const out=cloud?mkdtempSync(join(base,target+'-')):null
const temp=mkdtempSync(join(tmpdir(),'prs-subset-'))
const inputs=join(temp,'inputs')
const read=f=>readFileSync(f,'utf8')
const prep=spawnSync(process.execPath,[fileURLToPath(new URL('../../prepare-inputs.mjs',import.meta.url)),inputs,'--standalone'],{encoding:'utf8'})
if(prep.status!==0)throw prep.error??Error(prep.stderr)
async function run({id,profile}){
  const full=profile==='full'

  const dir=id.startsWith('A')?join(inputs,'all-majors',id,profile):join(inputs,profile,id)
  const file=readdirSync(dir).find(f=>f.startsWith('draft.'))
  const src=join(dir,file),source=read(src)
  const doc=buildBlocks(Buffer.from(source),file.slice(6))
  const blocks=doc.blocks.map(b=>[b.id,doc.buffer.toString('utf8',b.start,b.end)])
  const refs=full?readdirSync(join(dir,'references')).map(f=>read(join(dir,'references',f))).join('\n'):''
  let prompt=['Single synthetic evaluation. Do not use tools or access files. Return only the requested response without wrapper.',
    full?'You are Pass 1. Return only valid JSON review-draft for the Node verifier. The host will run Pass 2 and handle retries. Use only given block IDs. All findings need problem impact action section and three reference arrays. Do not put lihat M links in free prose.':'Node execution unavailable. Follow SKILL.md for this request.',
    read(join(dir,'SKILL.md')),refs,'User request: '+read(join(dir,'input.txt')),
    full?'Block map: '+JSON.stringify(blocks):'Manuscript: '+source].join('\n')
  if(/mock_draft|FIXTURE EVALUASI|"expected"\s*:/.test(prompt))throw Error('Metadata in prompt')
  if(!cloud){
    console.log(id,profile,'Input ready. Use --cloud to run.')
    return
  }
  const dest=join(out,profile,id),result=join(dest,'result.json')
  mkdirSync(dest,{recursive:true})
  console.log(dest)
  const log=[]
  for(let n=1;n<=3;n++){
    const raw=join(dest,'response-'+n+'.txt')
    if(!existsSync(raw)){
      const cwd=mkdtempSync(join(temp,'session-'))
      const response=join(cwd,'answer.txt')
      const child=spawn('codex',['exec','--ephemeral','--skip-git-repo-check','-s','read-only','-C',cwd,'-o',response,'-'],{windowsHide:true})
      let stderr=''
      child.stdout.resume()
      child.stderr.setEncoding('utf8').on('data',s=>stderr+=s)
      child.stdin.on('error',()=>{})
      child.stdin.end(prompt)
      const exit=await new Promise((resolve,reject)=>{child.on('error',reject);child.on('close',resolve)})
      if(exit!==0||!existsSync(response)||!read(response).trim()){
        process.exitCode=2
        console.error(id,profile,stderr.slice(-420))
        return
      }
      const meta={model:stderr.match(/^model: (.+)$/m)?.[1],session:stderr.match(/^session id: (.+)$/m)?.[1],utc:new Date().toISOString()}
      writeFileSync(join(dest,'session-'+n+'.json'),JSON.stringify(meta,null,2)+'\n')
      writeFileSync(raw,read(response),{flag:'wx'})
    }
    let review=read(raw)
    if(full){
      const draft=join(dest,'review-draft.json'),md=join(dest,'review.md')
      writeFileSync(draft,review)
      const r=spawnSync(process.execPath,[join(dir,'scripts','verify-and-render.mjs'),'--manuscript',src,'--draft',draft,'--out',md],{shell:false,encoding:'utf8'})
      if(r.error)throw r.error
      log.push({exit:r.status,error:r.stderr.trim()})
      if(r.status===1){
        prompt+='\nPrevious JSON: '+review+'\nVerifier diagnostic: '+r.stderr+' Correct only draft JSON. Return full corrected JSON.'
        continue
      }
      if(r.status!==0)break
      review=read(md)
    }
    log.push(checkReview(review,source,undefined,{requireLedger:!full}))
    break
  }
  writeFileSync(result,JSON.stringify(log,null,2)+'\n',{flag:'wx'})
  console.log(id,profile,log.map(r=>r.exit??('errors='+r.errors.length)))
  if(log.at(-1).errors?.length!==0) process.exitCode=1
}
await run({id:target,profile:cases[target]})
