import {fail} from './blocks.mjs'

function view(source){
  let text='',offset=0
  const spans=[]
  for(const ch of source){
    const end=offset+Buffer.byteLength(ch)
    const unit=ch.replace(/−/g,'-').replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\p{White_Space}/u,' ')
    if(unit===' ' && text.endsWith(' ')) spans.at(-1).end=end
    else {
      text+=unit
      for(let i=0;i<unit.length;i++) spans.push({start:offset,end})
    }
    offset=end
  }
  return {text,spans}
}

function matches(bytes,anchor){
  const ranges=[]
  for(let i=bytes.indexOf(anchor);i>=0;i=bytes.indexOf(anchor,i+1))
    ranges.push([i,i+Buffer.byteLength(anchor)])
  if(ranges.length) return ranges
  const {text,spans}=view(bytes.toString()), needle=view(anchor).text
  for(let i=text.indexOf(needle);i>=0;i=text.indexOf(needle,i+1)){
    const start=spans[i].start,end=spans[i+needle.length-1].end
    if(start!==ranges.at(-1)?.[0] || end!==ranges.at(-1)?.[1]) ranges.push([start,end])
  }
  return ranges
}

export function quote(doc,{id,location,anchor,occurrence,fragments}){
  const block=doc.byId.get(location)
  if(!block) fail('LOCATION',id)
  const bytes=doc.buffer.subarray(block.start,block.end)
  if(fragments!==undefined && (anchor!==undefined || occurrence!==undefined ||
      !Array.isArray(fragments) || fragments.length<2)) fail('FRAGMENTS',id)
  let cursor=0,words=0
  return (fragments??[{anchor,occurrence}]).map(part=>{
    const a=typeof part==='string'?part:part?.anchor,n=part?.occurrence
    if(typeof a!=='string'||!a.trim()||!a.isWellFormed()) fail('ANCHOR_EMPTY',id)
    const ranges=matches(bytes,a)
    if(!ranges.length) fail('ANCHOR_MISSING',id)
    const hint=ranges.length+' kecocokan di '+location+'. Isi occurrence dari 1 sampai '+ranges.length+'.'+
      (fragments?' Gunakan objek {anchor, occurrence} untuk setiap fragmen berulang.':'')
    if(n===undefined && ranges.length>1) fail('ANCHOR_AMBIGUOUS',id,1,hint)
    if(n!==undefined && (!Number.isInteger(n)||n<1||n>ranges.length)) fail('OCCURRENCE',id,1,hint)
    const [start,end]=ranges[(n??1)-1]
    if(start<cursor) fail('FRAGMENT_ORDER',id)
    cursor=end
    const result=bytes.subarray(start,end)
    words+=result.toString().trim().split(/\s+/u).length
    if(words>40) fail('QUOTE_LENGTH',id)
    return result
  })
}

export function escapeCell(s){
  const escaped=s.replace(/(\\*)\|/g,(_,slashes)=>slashes+slashes+'\\|')
  const original=escaped.replace(/(\\*)\|/g,(_,slashes)=>'\\'.repeat(Math.floor(slashes.length/2))+'|')
  if(original!==s) fail('ESCAPE','table')
  return escaped
}
