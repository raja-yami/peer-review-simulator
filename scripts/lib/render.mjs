import {escapeCell} from './verbatim.mjs'

const dictionaries={
  id:{
    headings:['Vonis Editorial','Masalah Mayor (Blocker)','Tabel Overclaiming & Pernyataan Tanpa Bukti','Masalah Minor','Checklist Revisi'],
    empty:['Tidak ada blocker.','Tidak ada klaim yang melampaui bukti.','Tidak ada masalah minor.','Tidak ada tindakan revisi.'],
    columns:['ID','Kutipan dari Draf','Masalah','Usulan Pelunakan / Bukti yang Dibutuhkan'],
    fields:['Kutipan','Masalah','Mengapa Penting','Perbaikan Konkret'],
    verdict:'Vonis',link:'lihat',verify:'Mohon verifikasi',source:'Naskah',
    absence:(x,y)=>'[Absen di Draf] — '+x+'; seharusnya di '+y,
    report:(x,y)=>x+' tidak dilaporkan dalam bagian '+y+'.',
    condition:'Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.',
    appendix:name=>'Lampiran: '+name+' Hasil Tulis Ulang'
  },
  en:{
    headings:['Editorial Verdict','Major Issues (Blockers)','Overclaiming & Unsupported Statements Table','Minor Issues','Revision Checklist'],
    empty:['No blockers.','No claims exceeding evidence.','No minor issues.','No revision actions.'],
    columns:['ID','Quote from Draft','Issue','Suggested Softening / Needed Evidence'],
    fields:['Quote','Issue','Why It Matters','Concrete Fix'],
    verdict:'Verdict',link:'see',verify:'Please verify',source:'Manuscript',
    absence:(x,y)=>'[Absent in Draft] — '+x+'; expected in '+y,
    report:(x,y)=>x+' was not reported in section '+y+'.',
    condition:'Attach evidence if available or add it if missing.',
    appendix:name=>'Appendix: Rewritten '+name
  }
}

export function render(d){
  const t=dictionaries[d.language]
  const headings=t.headings.map((h,i)=>'## '+(i+1)+'. '+h)
  const mode=d.mode+(d.stage?' ('+d.stage+')':'')
  const lines=[headings[0],'**'+t.verdict+'**: '+d.verdict+' · **Mode**: '+mode+' · **Domain**: '+d.domain,
    '',d.summary.join(' ')]
  const major=[],over=[],minor=[],checklist=[]
  const row=cells=>'| '+cells.map(escapeCell).join(' | ')+' |'
  const owners=new Map()
  for(const f of d.findings){
    if(f.linked_major_ids.length) owners.set(f.id,[...f.linked_major_ids].sort()[0])
  }
  for(const kind of ['M','O','m']) for(const f of d.findings.filter(x=>x.kind===kind)){
    // A linked absence is already printed under its major, cited in this row.
    const localMissing=f.absenceSource?[]:f.missing
    const proof=localMissing.map(x=>t.absence(x,f.expected_section))
    if(f.parts.length) proof.unshift('"'+f.parts.map(b=>b.toString()).join(' [...] ')+'"')
    for(const pair of d.drift.conflicts){
      if(pair.every(x=>f.fact_ids.includes(x.id))) for(const x of pair)
        if(!proof.includes('"'+x.bytes+'"')) proof.push('"'+x.bytes+'"')
    }
    const details=[f.problem,...localMissing.map(x=>t.report(x,f.expected_section))]
    for(const c of f.steps){
      if(c.source) details.push(t.source+' ('+c.source.location+') '+c.source.bytes+'.')
      details.push(c.expr+' = '+c.result+' '+c.unit+'.')
    }
    const problem=details.join(' '),evidence=proof.join(' · ')
    const action=f.action+(f.missing.length?' '+t.condition:'')
    const title='**'+f.id+'. '+f.section+'**'
    if(kind==='M'){
      const fields=[evidence,problem,f.impact,action]
      major.push([title,...t.fields.map((label,i)=>'- **'+label+'**: '+fields[i])].join('\n'))
    } else if(kind==='O'){
      const links=f.linked_major_ids.map(k=>' '+t.link+' '+k).join('')
      over.push(row([f.id,evidence,problem+' '+f.impact+links,action]))
    } else minor.push('- '+title+' — '+evidence+' → '+problem+' '+f.impact+' '+action)
    if(!owners.has(f.id)){
      const children=[...owners].filter(([,m])=>m===f.id).map(([o])=>o)
      const label=f.id+(children.length?' ('+children.join(', ')+')':'')
      checklist.push('- [ ] **'+label+'** — '+action)
    }
  }
  if(over.length) over.unshift(row(t.columns),row(t.columns.map(()=>'---')))
  if(d.alerts.length){
    const id='m'+(minor.length+1)
    const evidence=d.alerts.map(({fact})=>'"'+fact.bytes+'"').join(' · ')
    const action=t.verify+' '+d.alerts.map(({fact,rule})=>fact.location+' ('+rule.source+')').join(', ')+'.'
    minor.push('- **'+id+'. '+t.verify+'** — '+evidence+' → '+action)
    checklist.push('- [ ] **'+id+'** — '+action)
  }
  for(const [i,items] of [major,over,minor,checklist].entries()){
    lines.push('',headings[i+1],'',items.join(i===0?'\n\n':'\n')||t.empty[i])
  }
  for(const a of d.appendices) lines.push('','## '+t.appendix(a.name),'',a.text)
  return lines.join('\n')+'\n'
}
