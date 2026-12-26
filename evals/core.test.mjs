import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {buildBlocks} from '../scripts/lib/blocks.mjs'
import {quote, escapeCell} from '../scripts/lib/verbatim.mjs'
import {evaluate, calculate} from '../scripts/lib/math.mjs'
import {compare, readFact} from '../scripts/lib/drift.mjs'

const fixture = name => readFileSync(new URL('fixtures/standalone/'+name,import.meta.url))
const doc = (s,fmt='txt') => buildBlocks(Buffer.from(s),fmt)
const get = (d,anchor,occurrence,location='P001') => quote(d,{id:'M1',location,anchor,occurrence})[0]
const expr = s => evaluate(s,new Map([['x',9]]),'A1')
test('K4 concentration after uncertainty stays attached to the mean',()=>{
  for(const [source,value] of [['48,6 ± 1,2 mg/100 mL','48.6'],['23,2 ± 1,3 mg/100ml','23.2']]){
    for(const anchor of [source,source.split(' ')[0]]){
      const f={id:'C0',location:'P001',anchor,value,unit:'mg/100 mL'}
      const result=readFact(doc(source+'.'),f)
      assert.equal(result.unit,'mg/100 mL')
      assert.equal(result.bytes.toString(),anchor)
      assert.equal(result.radius,0.05)
      for(const unit of [null,'','mg/L','mg/10 mL','g/100 mL','mg/100 mL kg']){
        assert.throws(()=>readFact(doc(source),{...f,unit}),{code:'FACT_UNIT',id:'C0'})
      }
    }
  }
})
test('A03/A04 grouped counts reject the archived decimal interpretations',()=>{
  for(const [anchor,wrong,expected] of [['5.000 citra','5','5000'],['4.200 citra','4.2','4200'],
    ['4.200 citra','4.200','4200'],['12.600 citra','12.600','12600']]){
    const fact={id:'F1',location:'P001',anchor,unit:'citra',value:wrong}
    assert.throws(()=>readFact(doc(anchor),fact),e=>e.code==='FACT_VALUE'&&e.hint.includes(expected))
    assert.equal(readFact(doc(anchor),{...fact,value:expected}).radius,0.5)
  }
})
test('K1 F5 qualifies a percentage without redefining the unit',()=>{
  const anchor='80% data latih',f={id:'F5',location:'P001',anchor,value:'80'}
  assert.equal(readFact(doc(anchor),{...f,unit:'%'}).unit,'%')
  for(const unit of ['% data latih',null,'kg']){
    assert.throws(()=>readFact(doc(anchor),{...f,unit}),{code:'FACT_UNIT'})
  }
})
test('v13 Indonesian grouping, decimals and source precision',()=>{
  for(const [anchor,value,unit] of [['5.000 citra','5000','citra'],['4.200','4200',null],
    ['12.600 citra','12600','citra'],['Rp1.500/kWh','1500','Rp/kWh'],
    ['1.234.567,80 g','1234567.80','g'],['0.125','0.125',''],['−4,20','-4.20',null]]){
    const f={id:'F',location:'P001',anchor,value,unit}
    const result=readFact(doc(anchor),f)
    assert.equal(result.value,value)
    assert.equal(result.radius,0.5*10**-(value.split('.')[1]?.length??0))
    assert.throws(()=>readFact(doc(anchor),{...f,value:'5'}),{code:'FACT_VALUE'})
  }
})
test('v13 domain units and qualifiers preserve the core unit',()=>{
  for(const [anchor,value,unit] of [['80% data latih','80','%'],['0.99','0.99','skor'],
    ['12 per citra','12','per citra'],['12','12',null],['12','12','']]){
    const f=readFact(doc(anchor),{id:'F',location:'P001',anchor,value,unit})
    assert.equal(f.bytes.toString(),anchor)
  }
  for(const [anchor,unit] of [['80% data latih','cm'],['80% kg','%'],['80 cm',null],['80 cm','m'],['80 cm kg','cm']]){
    assert.throws(()=>readFact(doc(anchor),{id:'F',location:'P001',anchor,value:'80',unit}),{code:'FACT_UNIT'})
  }
})
test('PR-01 final and intermediate',()=>{
  const step={id:'A1',expr:'4*3.14^2*50/1.42^2',reported:'977.9409',decimals:4}
  calculate(step,new Map())
  for(const mutation of [{reported:'123.4567'},{expr:'4*3.14^2'}])
    assert.throws(()=>calculate({...step,...mutation},new Map()),{id:'A1'})
})
test('A2 valid',()=>{
  assert.deepEqual(['sqrt(9)','abs(-2)','ln(1)','log10(100)','exp(0)','round(2.5)','x^0.5','2^3^2','-2^2','2^-12','2^12'].map(expr),[3,2,0,2,1,3,3,512,-4,2**-12,4096])
})
test('A2 ilegal',()=>{
  for(const e of ['sin(0)','Math.sqrt(4)','sqrt()','round(2,1)','sqrt(-1)','ln(0)','log10(-1)','(-1)^0.5','2^12.1','2^(-12.1)','0^-1','0^0','exp(1000)','1/0','NaN','Infinity','process.exit()','x x','constructor','('.repeat(17)+'1'+')'.repeat(17),'1+'.repeat(64)+'1',' '.repeat(513)+'1'])
    assert.throws(()=>expr(e),{id:'A1'},e)
})
const key={variable:'v',entity:'a',time:'t',scenario:'s',basis:'mass',role:'mean'}
function pair(a,u,b,v,k=key){
  return compare([{value:a,unit:u,compare_key:key,section:'A',location:'P002',id:'X'},
    {value:b,unit:v,compare_key:k,section:'B',location:'P004',id:'Y'}])
}
test('D1 conflict',()=>assert.deepEqual(pair('35','%','53','%',{role:'mean',...key}).conflicts[0].map(f=>f.location),['P002','P004']))
test('D2 rounding',()=>{
  for(const args of [['50','cm','0.50','m'],['35','%','0.35','fraction'],['9.7794','s','9.78','s']])
    assert.deepEqual(pair(...args),{conflicts:[],needs_review:[]})
})
test('D3 context',()=>{
  for(const k of [{entity:'b'},{time:'x'},{basis:null}]) assert.equal(pair('35','%','53','%',{...key,...k}).conflicts.length,0)
  assert.ok(pair('5','%','5','pp').needs_review.length)
  assert.throws(()=>readFact(doc('1,234 g'),{id:'X',location:'P001',anchor:'1,234 g',value:'1.234',unit:'g'}),{id:'X'})
})
test('E1 prioritas',()=>{
  assert.equal(get(doc('−2 -2'),'-2').toString(),'-2')
  assert.throws(()=>get(doc('−2 -2'),'-2',2),{id:'M1'})
})
const bytes=fixture('unicode.txt'), unicode=doc(bytes)
test('E1 byte',()=>{
  const b=get(unicode,'Torsi -2 N·m')
  assert.deepEqual(b,bytes.subarray(bytes.indexOf('Torsi'),bytes.indexOf(' |')))
  assert.ok(b.includes(Buffer.from('e28892','hex')))
})
test('E1 variasi',()=>{
  const b=get(unicode,'"uji" \'uji\' [...] | [...]')
  assert.equal(b.toString(),'“uji”\n‘uji’\t\u00a0  [...] | [...]')
  assert.equal(escapeCell(b.toString()).replaceAll('\\|','|'),b.toString())
  assert.equal(get(unicode,'[...]',2).byteOffset,bytes.lastIndexOf('[...]')+unicode.buffer.byteOffset)
  assert.throws(()=>quote(unicode,{id:'M1',location:'P001',fragments:['漢字','🔬']}),{id:'M1'})
})
test('E1 gagal',()=>{
  for(const [s,a,n] of [['x',''],['x','y'],['x\n\ny','y'],['xx','x'],['−−','-'],['x','x',2],['x '.repeat(41),'x '.repeat(41)]])
    assert.throws(()=>get(doc(s),a,n),{id:'M1'})
})
test('B1 byte offsets',()=>{
  for(const fmt of ['txt','md']) for(const nl of ['\n','\r\n']) for(const bom of ['','\ufeff']){
    const s=bom+fixture('lab.md').toString().replaceAll('\n',nl)
    const d=doc(s,fmt)
    assert.deepEqual([...d.byId.keys()],['P001','P002','P003',fmt==='md'?'T001':'P004'])
    assert.equal(d.blocks[0].start,bom?3:0)
    assert.equal(d.blocks[1].start,d.buffer.indexOf('L ='))
    assert.equal(d.blocks[1].end,d.buffer.indexOf('s.')+2)
    assert.equal(get(doc(bom+'🔬'+nl+'  漢字',fmt),'🔬 漢字').toString(),'🔬'+nl+'  漢字')
  }
  assert.deepEqual([...doc('~~~\n# h\nx|y\n---|---\n~~~\nx\\|y\n---|---','md').byId.keys()],['P001','P002'])
})
test('B2 input',()=>{
  for(const args of [[Buffer.from([255])],[''],['a','pdf']])assert.throws(()=>doc(...args),{exit:2})
  assert.equal(doc('[P009]').blocks[0].id,'P001')
})
test('A3 manuscript discrepancy',()=>{
  const d=doc(fixture('lab.md'),'md'), draft=JSON.parse(fixture('review-draft.json'))
  const facts=new Map(draft.fact_ledger.map(f=>[f.id,readFact(d,f)]))
  assert.equal(calculate(draft.calculations[0],facts).discrepancy,true)
  assert.deepEqual(d.buffer,fixture('lab.md'))
})

test('E1 escape original backslashes before a table pipe',()=>{
  for(const value of ['x|y','x\\|y','x\\\\|y']){
    const encoded=escapeCell(value)
    const decoded=encoded.replace(/(\\*)\|/g,(_,slashes)=>'\\'.repeat(Math.floor(slashes.length/2))+'|')
    assert.equal(decoded,value)
    assert.equal(encoded.match(/\\+(?=\|)/)[0].length%2,1)
  }
})
test('D3 partial source tokens cannot become facts',()=>{
  for(const [s,a] of [['350 cm','50 cm'],['35.5','35'],['−35','35'],['1,234','234'],['35 cm','35']]){
    assert.throws(()=>readFact(doc(s),{id:'Z',location:'P001',anchor:a,value:a.split(' ')[0],unit:a.endsWith('cm')?'cm':'kg'}),{id:'Z'})
  }
})
test('B1 table followed by fence, escaped final pipe and single-column delimiter',()=>{
  const d=doc('A | B\\|\n--- | ---\nx | y\n~~~\nx|y\n~~~\n| A |\n---\n| B |','md')
  assert.deepEqual([...d.byId.keys()],['T001','P001','T002'])
})
