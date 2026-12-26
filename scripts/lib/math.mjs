import {fail} from './blocks.mjs'

const functions=new Map([['sqrt',Math.sqrt],['abs',Math.abs],['ln',Math.log],
  ['log10',Math.log10],['exp',Math.exp],['round',Math.round]])
export const decimal=/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/
export const tolerance=(a,b)=>Number.EPSILON*Math.max(Math.abs(a),Math.abs(b))*4

export function evaluate(expr,values,id){
  const invalid=()=>fail('EXPRESSION',id)
  if(typeof expr!=='string'||expr.length>512) invalid()
  const tokens=expr.match(/\d+(?:\.\d+)?|[a-zA-Z_]\w*|\S/g)??[]
  if(tokens.length>128) invalid()
  let pos=0
  const take=t=>tokens[pos]===t && ++pos
  const finite=x=>Number.isFinite(x)?x:invalid()
  function unary(depth){
    if(depth>16) invalid()
    if(take('-')) return -unary(depth+1)
    if(take('+')) return unary(depth+1)
    const token=tokens[pos++]
    let x
    if(token==='(' || functions.has(token)){
      if(token!=='(' && !take('(')) invalid()
      x=sum(depth+1)
      if(!take(')')) invalid()
      if(token!=='(') x=finite(functions.get(token)(x))
    } else if(/^\d/.test(token)) x=finite(Number(token))
    else if(/^[A-Za-z_]\w*$/.test(token??'') && !['NaN','Infinity'].includes(token))
      x=finite(values.get(token))
    else invalid()
    if(take('^')){
      const e=unary(depth+1)
      if(Math.abs(e)>12 || (x<0&&!Number.isInteger(e)) || (x===0&&e<=0)) invalid()
      x=finite(x**e)
    }
    return x
  }
  function product(depth){
    let x=unary(depth)
    while(true){
      if(take('*')) x=finite(x*unary(depth))
      else if(take('/')) x=finite(x/unary(depth))
      else return x
    }
  }
  function sum(depth){
    let x=product(depth)
    while(true){
      if(take('+')) x=finite(x+product(depth))
      else if(take('-')) x=finite(x-product(depth))
      else return x
    }
  }
  const result=sum(0)
  if(pos!==tokens.length) invalid()
  return result
}

export function calculate(step,facts){
  const {id,expr,reported,decimals,source_fact_id,unit}=step
  const values=new Map(Array.from(facts,([key,f])=>[key,Number(f.value)]))
  const result=evaluate(expr,values,id)
  if(!Number.isInteger(decimals)||decimals<0||decimals>8||
    typeof reported!=='string'||!decimal.test(reported)||!Number.isFinite(+reported)||
    Math.abs(result-reported)>0.5*10**-decimals+tolerance(result,+reported)) fail('CALC_MISMATCH',id)
  const source=facts.get(source_fact_id)
  if(source_fact_id!==undefined && (!source || source.unit!==unit)) fail('SOURCE_FACT',id)
  return {id,expr,unit,result:result.toFixed(decimals),source,
    discrepancy:!!source && Math.abs(result-source.value)>source.radius+tolerance(result,+source.value)}
}
