'use strict'
const $=id=>document.getElementById(id)
const money=cents=>'₱'+(cents/100).toLocaleString('en-PH',{minimumFractionDigits:cents%100?2:0,maximumFractionDigits:2})
const mm=row=>row.width+' × '+row.height
const glass=row=>row.tint?'Tinted':'Clear'
const mark=i=>'W'+String(i+1).padStart(2,'0')
const area=row=>row.width*row.height/1e6
const examples=[$('brief').value,'4 sliding windows, 1500 x 1200 mm, clear glass, supply only.','2 sliding windows, 1.8 × 1.4 m, tinted glass, with installation.']
let rows=[{width:1200,height:1500,qty:3,tint:true}],active=0,example=0,parts
const inputIds=['width','height','qty','base','dark','fee']
const val=id=>$(id).valueAsNumber
const unit=row=>Math.round(area(row)*Math.round(val(row.tint?'dark':'base')*100))
const text=(id,value)=>{$(id).textContent=value}
const make=(tag,label)=>{const el=document.createElement(tag);el.textContent=label;return el}
const button=(name,action)=>{const b=make('button',name);b.onclick=action;return b}
const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on))
const warn=(message,bad=true)=>{text('feedback',message);$('feedback').classList.toggle('bad',bad)}
function selectRow(index,scroll=false){
 active=index
 const row=rows[index]
 for(const id of ['width','height','qty'])$(id).value=row[id]
 text('opening','Window '+mark(index))
 $('tabs').replaceChildren()
 if(rows.length>1)rows.forEach((_,i)=>{
  const b=button(mark(i),()=>selectRow(i))
  pressed(b,i===index)
  $('tabs').append(b)
 })
 render()
 if(scroll)$('opening').scrollIntoView({block:'center'})
}
function render(){
 const bad=inputIds.find(id=>!$(id).validity.valid)
 $('print').disabled=!!bad
 $('copy').disabled=!!bad||!parts
 $('csv').removeAttribute('href')
 text('copied','')
 $('manualCopy').hidden=true
 $('add').disabled=!!bad||rows.length>=12
 for(const b of document.querySelectorAll('#tabs button,#lines button'))b.disabled=!!bad
 text('error',bad?'Check '+$(bad).parentNode.textContent+'. '+$(bad).validationMessage:'')
 if(bad){
  for(const id of ['total','grand','sub','labor','linePrice','area','partsSummary'])text(id,'—')
  $('lines').hidden=true
  return
 }
 $('lines').hidden=false
 const row=rows[active]
 Object.assign(row,{width:val('width'),height:val('height'),qty:val('qty')})
 const model=$('model')
 const changed=+model.dataset.width!==row.width||+model.dataset.height!==row.height
 model.dataset.width=row.width
 model.dataset.height=row.height
 if(changed)window.dispatchEvent(new Event('resizewindow'))
 pressed($('tint'),row.tint)
 pressed($('clear'),!row.tint)
 window.dispatchEvent(new CustomEvent('glasschange',{detail:row.tint}))
 text('drawingTitle',mark(active)+' · '+glass(row)+' glass')
 text('dimensions',mm(row)+' mm · '+row.qty+(row.qty===1?' unit':' units'))
 text('linePrice',row.qty+' × '+money(unit(row))+' = '+money(row.qty*unit(row)))
 let subtotal=0,count=0,sqm=0
 $('lines').replaceChildren()
 rows.forEach((r,i)=>{
  const tr=document.createElement('tr'),price=unit(r)
  for(const entry of [mark(i),mm(r),glass(r),r.qty,money(price),money(price*r.qty)])tr.append(make('td',entry))
  const tools=make('td','')
  tools.append(button('Edit',()=>selectRow(i,true)))
  if(rows.length>1)tools.append(button('Remove',()=>{
   rows.splice(i,1)
   selectRow(i<active?active-1:Math.min(active,rows.length-1))
  }))
  tr.append(tools)
  $('lines').append(tr)
  subtotal+=price*r.qty
  count+=r.qty
  sqm+=area(r)*r.qty
 })
 const labor=$('install').checked?Math.round(val('fee')*100):0
 text('sub',money(subtotal))
 text('labor',$('install').checked?money(labor):'Excluded')
 text('total',money(subtotal+labor))
 text('grand',money(subtotal+labor))
 text('partsSummary',count+(count===1?' window · ':' windows · ')+(parts?parts.reduce((n,p)=>n+p[1],0)*count+' pieces':'reference assembly'))
 text('area',sqm.toFixed(3)+' m² total opening area')
 if(parts)prepareExport()
}
function parseInquiry(message){
 const dims=[...message.matchAll(/(\d+(?:\.\d+)?)\s*(mm|cm|m)?\s*[x×]\s*(\d+(?:\.\d+)?)\s*(mm|cm|m)\b/gi)]
 const counts=[...message.matchAll(/(?:^|\s)(\d+)\s*(?:ka\s+|pcs?\.?\s+|units?\s+)?(?:alumin(?:um|ium)\s+)?(?:sliding\s+)?windows?\b/gi)]
 const tint=/\btinted\b/i.test(message),clear=/\bclear\b/i.test(message)
 const supply=/\b(supply only|without installation|no installation|exclude installation)\b/i.test(message)
 const install=/\b(with|include|including|apil|plus) installation\b|\binstallation included\b/i.test(message)
 if(/\b(?:casement|awning|fixed|not|excluding|except)\b/i.test(message))return null
 if(dims.length!==1||counts.length!==1||tint===clear||supply===install||/[-−]\s*\d|\d,\d|\d\.\d+\s*(ka |sliding )?windows/i.test(message))return null
 const [,w,u,h,v]=dims[0],factor={mm:1,cm:10,m:1000}
 const row={width:Math.round(w*factor[(u||v).toLowerCase()]),height:Math.round(h*factor[v.toLowerCase()]),qty:+counts[0][1],tint}
 return row.width>=600&&row.width<=3000&&row.height>=600&&row.height<=2400&&row.qty>=1&&row.qty<=100?{row,install}:null
}
function apply(){
 const result=parseInquiry($('brief').value)
 if(!result)return warn('No changes applied. Use one size per message, e.g. “3 windows, 1200 x 1500 mm, clear glass, with installation”. Width 600–3000 mm, height 600–2400 mm, quantity 1–100.')
 rows[active]=result.row
 $('install').checked=result.install
 selectRow(active)
 warn('Applied to '+mark(active)+'. Check the size, glass and project installation before printing.',false)
}
$('apply').onclick=apply
$('example').onclick=()=>{example=(example+1)%examples.length;$('brief').value=examples[example];apply()}
$('brief').oninput=()=>warn('Choose Apply inquiry to update '+mark(active)+' and project installation.',false)
$('spec').onsubmit=e=>e.preventDefault()
$('spec').oninput=render
$('add').onclick=()=>{
 rows.push({...rows[active],qty:1})
 selectRow(rows.length-1,true)
 warn('New size copied from the previous window. Adjust its dimensions below.',false)
}
for(const id of ['clear','tint'])$(id).onclick=()=>{rows[active].tint=id==='tint';render()}
$('reset').onclick=()=>{if(confirm('Replace all sizes and rates with the original sample?')){history.replaceState(null,'',location.pathname);location.reload()}}
function printSheet(){
 if(!$('spec').checkValidity())return
 text('date',new Date().toLocaleDateString('en-PH',{dateStyle:'long'}))
 text('recipient',$('customer').value.trim())
 const table=$('schedule').querySelector('table').cloneNode(true)
 table.querySelector('tbody').removeAttribute('id')
 table.querySelectorAll('tr').forEach(tr=>tr.lastElementChild.remove())
 $('paperTable').replaceChildren(table)
 text('paperTotal','Windows   '+$('sub').textContent+'\nInstallation   '+$('labor').textContent+'\nTotal   '+$('grand').textContent)
}
window.addEventListener('beforeprint',()=>{
 if(!$('spec').checkValidity()){
  $('paperTable').replaceChildren()
  text('paperTotal','Incomplete estimate. Correct the highlighted values before printing.')
 }else printSheet()
})
$('print').onclick=()=>{printSheet();$('paper').showModal()}
$('closePaper').onclick=()=>$('paper').close()
$('save').onclick=()=>{ $('paper').close();window.print() }
function csvRows(){
 const data=[['Mark','Width mm','Height mm','Glass','Part','Per window','Windows','Total pieces']]
 rows.forEach((r,i)=>parts.forEach(([name,n])=>data.push([mark(i),r.width,r.height,glass(r),name==='Tinted glass'?glass(r)+' glass':name,n,r.qty,n*r.qty])))
 return data
}
function prepareExport(){
 const csv=csvRows().map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')
 $('csv').href='data:text/csv;charset=utf-8,'+encodeURIComponent('\uFEFF'+csv)
}
$('copy').onclick=async()=>{
 const data=csvRows().map(row=>row.join('\t')).join('\n')
 try{
  await navigator.clipboard.writeText(data)
  text('copied','Parts copied. Paste into Excel or Google Sheets.')
 }catch{
  const field=$('manualCopy')
  field.value=data
  field.hidden=false
  field.select()
  text('copied','Copy the selected rows and paste into your spreadsheet.')
 }
}
selectRow(0)
fetch('/products/forma/window.json').then(r=>r.json()).then(data=>{
 parts=data.map(([name,,,,instances])=>[name,instances.length])
 render()
}).catch(()=>text('exportNote','Parts list unavailable. Reload to retry.'))
