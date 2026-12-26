import {fail} from './blocks.mjs'
import {convert} from './drift.mjs'

export function parseBounds(config){
  const invalid=()=>fail('BOUNDS','bounds',2)
  if(config?.version!==1||!Array.isArray(config.rules)||Object.keys(config).length!==2) invalid()
  for(const rule of config.rules){
    if(!rule || Object.keys(rule).length!==7 ||
      !['quantity','unit','basis','context','source'].every(k=>typeof rule[k]==='string' &&
        rule[k].trim()&&!/[\r\n]/.test(rule[k])) ||
      !Number.isFinite(rule.min)||!Number.isFinite(rule.max)||rule.min>rule.max||
      convert(1,rule.unit,rule.unit)===null) invalid()
  }
  return config.rules
}

export function warnings(facts,rules){
  const alerts=[]
  for(const f of facts) for(const r of rules){
    const key=f.compare_key
    if(key?.variable!==r.quantity||key.basis!==r.basis||key.scenario!==r.context) continue
    const x=convert(+f.value,f.unit,r.unit)
    if(x!==null && (x<r.min||x>r.max)) alerts.push({fact:f,rule:r})
  }
  return alerts
}
