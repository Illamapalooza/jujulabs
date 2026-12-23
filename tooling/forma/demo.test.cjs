// Run with node --test tooling/forma/demo.test.cjs
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const js = fs.readFileSync(__dirname+'/../../public/products/forma/demo.js','utf8')
const elements = { brief:{value:'3 ka sliding windows, 120 × 150 cm, tinted glass, apil installation.'}, base:{valueAsNumber:2611.11}, dark:{valueAsNumber:3000} }
const ctx = vm.createContext({document:{getElementById:id=>elements[id]},data:require('../../public/products/forma/window.json')})
const run = script=>vm.runInContext(script,ctx)
run(js.slice(0,js.indexOf("$('apply').onclick"))+js.slice(js.indexOf('function csvRows'),js.indexOf("$('copy').onclick")))
test('sample inquiries and installation scope',()=>{
 assert.equal(run('examples.map(x=>parseInquiry(x).install).join()'),'true,false,true')
 assert.equal(run('examples.map(x=>unit(parseInquiry(x).row)).join()'),'540000,470000,756000')
 assert.equal(run('parseInquiry(examples[2]).row.width'),1800)
})
test('reject incomplete, ambiguous or out-of-range requests',()=>{
 for(const brief of ['3 windows','2 windows 120x150 tinted with installation','3 windows 120 x 150 cm clear or tinted with installation','2 windows 120x150 cm and 3 windows 160x150 cm clear supply only','0 windows 120x150 cm clear supply only','-3 windows 120x150 cm clear supply only','2 windows 4000x1400 mm tinted supply only']){
  assert.equal(ctx.parseInquiry(brief),null)
 }
})
test('parts list separates glass and multiplies reference hardware by quantity',()=>{
 run('parts=data.map(([name,,,,instances])=>[name,instances.length]);rows=[parseInquiry(examples[0]).row,parseInquiry(examples[1]).row]')
 elements.csv={}
 ctx.prepareExport()
 const file=decodeURIComponent(elements.csv.href.split(',')[1])
 assert.equal(file.split('\r\n').length,67)
 assert.ok(file.includes('"Clear glass","2","4","8"'))
 const csv=ctx.csvRows().slice(1)
 assert.equal(csv.length,66)
 assert.equal(csv.reduce((sum,r)=>sum+r[7],0),784)
 assert.equal(csv.find(r=>r[4]==='Clear glass')[7],8)
 assert.equal(csv.find(r=>r[4]==='Tinted glass')[7],6)
 assert.equal(csv.filter(r=>r[4]==='Nylon wheel').reduce((n,r)=>n+r[7],0),56)
})
