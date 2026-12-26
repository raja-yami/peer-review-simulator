import {fail} from './blocks.mjs'
import {quote} from './verbatim.mjs'
import {decimal,tolerance} from './math.mjs'

const units=new Map()
for(const [dimension,group] of Object.entries({
  length:{mm:.001,cm:.01,m:1,km:1000},mass:{g:.001,kg:1},time:{s:1,min:60,h:3600},
  volume:{mL:.001,L:1},ratio:{fraction:1,fraksi:1,'%':.01},points:{pp:1,'poin persentase':1},
  count:{count:1,citra:1},acceleration:{'m/s²':1}
})) for(const [unit,factor] of Object.entries(group)) units.set(unit,{dimension,factor})
export const fields=['variable','entity','time','scenario','basis','role']
export const precision=value=>0.5*10**-(value.split('.')[1]?.length??0)
export function convert(value,from,to){
  const a=units.get(from),b=units.get(to)
  if(!a || a.dimension!==b?.dimension) return null
  const result=value*a.factor/b.factor
  return Number.isFinite(result)?result:null
}

function canonical(token,id){
  const signed=token.replace('−','-').replace(/^\+/,'')
  // Indonesian grouping takes precedence, but 0.125 is a decimal.
  if(/^-?[1-9]\d{0,2}(?:\.\d{3})+(?:,\d+)?$/.test(signed))
    return signed.replaceAll('.','').replace(',','.')
  if(!/^-?\d+(?:[.,]\d+)?$/.test(signed)||/^-?[1-9]\d{0,2},\d{3}$/.test(signed))
    fail('FACT_VALUE',id,1,'Gunakan angka sumber yang tidak ambigu dan value tanpa pemisah ribuan.')
  return signed.replace(',','.').replace(/^(-?)0+(?=\d)/,'$1')
}

// The unit may follow the uncertainty even when the anchor ends at the mean.
// Preserve the denominator and SI prefixes. Only spacing and litre notation vary.
function concentration(text){
  const m=/^[ \t]*(?:±[ \t]*\d+(?:[.,]\d+)?[ \t]*)?((?:µ|μ|m|k)?g)[ \t]*\/[ \t]*(\d+(?:[.,]\d+)?)?[ \t]*([mµμ]?)[lL](?=$|[\s.,;:|)])/u.exec(text)
  return m && m[1]+'/'+(m[2]?m[2]+' ':'')+m[3]+'L'
}

function checkUnit(id,unit,suffix,after){
  if(unit!=null && (typeof unit!=='string'||/[\r\n]/.test(unit))) fail('FACT_UNIT',id)
  const declared=unit?.trim()??''
  const measured=concentration(suffix+after)
  if(measured){
    if(declared.replace(/\s+/g,'').replace(/l$/,'L')!==measured.replaceAll(' ','') ||
       (suffix && concentration(suffix)!==measured))
      fail('FACT_UNIT',id,1,'Pertahankan unit '+measured+' dari sumber, termasuk bila satuan mengikuti ±.')
    return
  }
  if(suffix.startsWith('%') && declared!=='%')
    fail('FACT_UNIT',id,1,'Gunakan unit %. Simpan keterangan setelah persen sebagai konteks.')
  if(!suffix){
    const following=/^[ \t]*(%|[\p{L}²³/·]+)(?=$|[.,;:\s|)])/u.exec(after)?.[1]
    if(units.has(following) && following!==declared) fail('FACT_UNIT',id)
    return
  }
  if(!declared || !(suffix===declared || suffix.startsWith(declared+' '))) fail('FACT_UNIT',id)
  const qualifier=suffix.slice(declared.length).trim()
  if(qualifier.split(/\s+/).some(word=>units.has(word)) || /^\d/.test(qualifier))
    fail('FACT_UNIT',id)
}

export function readFact(doc,f){
  const {id,value,unit,compare_key:key}=f
  const [bytes]=quote(doc,f)
  // An exact substring can still start inside a different number.
  const offset=bytes.byteOffset-doc.buffer.byteOffset
  const before=doc.buffer.toString('utf8',Math.max(0,offset-6),offset)
  const after=doc.buffer.toString('utf8',offset+bytes.length,
    Math.min(doc.byId.get(f.location).end,offset+bytes.length+64))
  if(/^[0-9]/.test(bytes.toString()) && /(?:\d[.,]?|[−+-])$/.test(before) ||
     /\d$/.test(bytes.toString()) && /^[.,]?\d/.test(after)) fail('FACT_BOUNDARY',id)
  const raw=bytes.toString().trim()
  const m=/^(Rp)?\s*([−+-]?\d+(?:[.,]\d+)*)(.*)$/su.exec(raw)
  if(!m) fail('FACT_VALUE',id,1,'Pilih anchor angka dan tulis value sebagai string desimal kanonik.')
  const expected=canonical(m[2],id)
  if(!Number.isFinite(+expected)) fail('FACT_VALUE',id,1,'Nilai sumber di luar rentang angka finite.')
  if(typeof value!=='string'||!decimal.test(value)||value!==expected)
    fail('FACT_VALUE',id,1,'Gunakan "value": "'+expected+'" sesuai angka sumber.')
  const suffix=(m[1]??'')+m[3].trim().replace(/[.,;:]$/,'').trim().replace(/\s+/gu,' ')
  checkUnit(id,unit,suffix,after)
  if(key!=null && (typeof key!=='object'||Array.isArray(key)||
      Object.keys(key).some(k=>!fields.includes(k)||key[k]!=null&&typeof key[k]!=='string')))
    fail('COMPARE_KEY',id)
  return {...f,bytes,radius:precision(value),section:doc.byId.get(f.location).section??f.section??null}
}

export function compare(facts){
  const conflicts=[],needs_review=[],groups=new Map()
  for(const f of facts){
    const tuple=fields.map(k=>f.compare_key?.[k]?.trim())
    const u=units.get(f.unit)
    if(!u || tuple.some(x=>!x)||!f.section || !Number.isFinite(+f.value*u.factor)){
      needs_review.push(f)
      continue
    }
    const key=JSON.stringify(tuple)
    if(!groups.has(key)) groups.set(key,[])
    for(const other of groups.get(key)){
      if(other.section===f.section || other.id===f.id) continue
      const a=convert(+other.value,other.unit,f.unit),b=+f.value
      if(a===null){ needs_review.push(f); continue }
      const delta=convert(precision(other.value),other.unit,f.unit)+precision(f.value)
      if(Math.abs(a-b)>delta+tolerance(a,b)) conflicts.push([other,f])
    }
    groups.get(key).push(f)
  }
  return {conflicts,needs_review}
}
