export function fail(code,id,exit=1,hint){
  throw Object.assign(new Error(code),{code,id,exit,hint})
}

function cells(line){
  const parts=line.trim().split(/(?<!\\)(?:\\\\)*\|/)
  if(parts.length<2) return []
  if(!parts[0]) parts.shift()
  if(!parts.at(-1)) parts.pop()
  return parts.map(s=>s.trim())
}

export function buildBlocks(buffer,format){
  const fmt=format.toLowerCase().replace(/^\./,'')
  if(!['md','txt'].includes(fmt)) fail('FORMAT','manuscript',2)
  try { new TextDecoder('utf-8',{fatal:true}).decode(buffer) }
  catch { fail('UTF8','manuscript',2) }
  const lines=[], blocks=[], byId=new Map(), count={P:0,T:0}
  let start=buffer.subarray(0,3).equals(Buffer.from('\ufeff'))?3:0
  while(start<buffer.length){
    const lf=buffer.indexOf(10,start)
    const end=lf<0?buffer.length:lf-Number(lf>start && buffer[lf-1]===13)
    lines.push({start,end,text:buffer.toString('utf8',start,end)})
    start=lf<0?buffer.length:lf+1
  }
  const md=fmt==='md'
  const line=i=>lines[i]?.text??''
  const heading=i=>md && /^ {0,3}#{1,6}(?:[ \t]|$)/.test(line(i))
  const fence=i=>md && /^ {0,3}(~{3,}|\x60{3,})(.*)$/.exec(line(i))
  function table(i){
    if(!md) return false
    const header=cells(line(i)), divider=cells(line(i+1))
    if(header.length===1 && /^:?-+:?$/.test(line(i+1).trim())) return true
    return header.length>0 && header.length===divider.length &&
      divider.every(c=>/^:?-+:?$/.test(c))
  }
  let section=null
  for(let i=0;i<lines.length;){
    if(!line(i).trim()){ i++; continue }
    const first=i, marker=fence(i)
    let kind='P'
    if(heading(i)) section=line(i++).trim()
    else if(marker){
      const close=new RegExp('^ {0,3}'+marker[1][0]+'{'+marker[1].length+',}[ \\t]*$')
      i++
      while(i<lines.length && !close.test(line(i))) i++
      if(i<lines.length) i++
    } else if(table(i)){
      kind='T'
      i+=2
      while(cells(line(i)).length && !heading(i) && !fence(i) && !table(i)) i++
    } else {
      i++
      while(line(i).trim() && !heading(i) && !fence(i) && !table(i)) i++
    }
    const id=kind+String(++count[kind]).padStart(3,'0')
    const block={id,kind,section,start:lines[first].start,end:lines[i-1].end}
    blocks.push(block)
    byId.set(id,block)
  }
  if(!blocks.length) fail('EMPTY','manuscript',2)
  return {buffer,blocks,byId}
}
