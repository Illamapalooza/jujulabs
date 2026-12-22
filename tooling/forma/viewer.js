// Bundle with three@0.180.0 and esbuild. Distances in mm.
import * as T from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { SVGRenderer } from 'three/examples/jsm/renderers/SVGRenderer.js'
const $=id=>document.getElementById(id)
const stage=$('model'),scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,30000)
let renderer
try {renderer=new T.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2))}
catch {renderer=new SVGRenderer();renderer.setClearColor(0xfaf9f3,1)}
const canvas=renderer.domElement
stage.prepend(canvas)
const controls=new OrbitControls(camera,canvas)
controls.enablePan=false;controls.minZoom=.55;controls.maxZoom=4
controls.mouseButtons.RIGHT=null
const sky=new T.HemisphereLight(0xfffef4,0xe0d9c8,1.75),key=new T.DirectionalLight(0xfffcf4,2.1)
key.position.set(4,6,5);scene.add(sky,key)
const root=new T.Group()
scene.add(root)
let active=0,selected=-1,isolated=false,amount=0,frame=0
const ink=0x364037,metal=0xb2b6ae,white=0xfff9e8,wood=0xd4aa77,glass=0x8db5ae
function part(name,x,y,z){
 const g=new T.Group();g.name=name;g.userData.shift=new T.Vector3(x,y,z)
 root.add(g);return g
}
function shape(group,geometry,x,y,z,color,alpha=1){
 const mat=new T.MeshLambertMaterial({color,transparent:alpha<1,opacity:alpha,depthWrite:alpha===1})
 const mesh=new T.Mesh(geometry,mat)
 mesh.position.set(x,y,z);group.add(mesh)
 const edges=new T.LineSegments(new T.EdgesGeometry(geometry,25),new T.LineBasicMaterial({color:0x34372c,transparent:true,opacity:.45}))
 mesh.add(edges);return mesh
}
function box(g,x,y,z,w,h,d,c,a){return shape(g,new T.BoxGeometry(w,h,d),x,y,z,c,a)}
function disc(g,x,y,z,r,d,c){let m=shape(g,new T.CylinderGeometry(r,r,d,48),x,y,z,c);m.rotation.x=Math.PI/2;return m}
import definitions from './window.json'
function windowModel(){
 definitions.forEach(([name,color,vertices,indices,instances],index)=>{
  const id=index+1, group=part(name,0,0,0)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  instances.forEach(t=>{
   const mesh=shape(group,geo,0,0,0,color,id===13?.48:1)
   mesh.material.flatShading=true
   mesh.material.side=T.DoubleSide
   const m=new T.Matrix4().set(t[0],t[3],t[6],t[9],t[2],t[5],t[8],t[11]-750,-t[1],-t[4],-t[7],-t[10],0,0,0,1)
   mesh.applyMatrix4(m)
   const bounds=new T.Box3().setFromObject(mesh),c=bounds.getCenter(new T.Vector3())
   const x=Math.sign(c.x),y=Math.sign(c.y),z=Math.sign(c.z)
   const shift=[
    [0,-270,-570],[0,270,-570],[x*310,0,-570],[x*230,y*180,-440],
    [0,-160,-320+z*85],[0,160,-320+z*85],
    [-185,0,230],[185,0,-150],[-90,0,230],[90,0,-150],
    [x*135,-90,z*220],[x*135,90,z*220],[x*160,0,z*245+550],[x*155,0,z*220+200],
    [x*135,-235,z*250],[x*160,-320,z*250+85],[x*160,-365,z*250+135],
    [x*140,210,z*240],[x*305,y*115,z*220],[x*170,0,z*235+90],
    [0,y*190,-390],[ -290,0,510],[295,0,-85],[-345,y*35,600],
    [40,0,300],[70,0,460],[125,0,30],[105,0,600],[-225,0,345],[0,0,240],
    [x*80,275,-220+z*110],[x*80,350,-220+z*110],[x*40,y*360,-500+z*85]
   ][index]
   mesh.userData.home=mesh.position.clone()
   mesh.userData.offset=new T.Vector3(...shift)
   group.userData.size=bounds.getSize(new T.Vector3()).toArray().map(n=>+n.toFixed(1)).join(' × ')+' mm'
  })
 })
}
function cabinet(){
 const shell=part('Carcass',0,0,-250)
 for(let s of [-1,1]){
 box(shell,s*440,0,-10,20,850,580,wood)
 box(shell,0,s*415,-10,860,20,580,wood)}
 box(shell,0,0,-290,860,810,20,wood)
 const slides=part('Runners',0,0,30)
 ;['Top drawer','Middle drawer','Bottom drawer'].forEach((name,j)=>{
 const y=270-j*270,g=part(name,0,(1-j)*70,485-j*205)
 for(let s of [-1,1]){
 box(slides,s*420,y,0,18,36,490,metal)
 box(g,s*398,y,0,20,206,540,wood)}
 box(g,0,y-96,0,776,14,540,wood)
 box(g,0,y,-260,776,180,20,wood)
 box(g,0,y,290,890,263,20,white)
 box(g,0,y+56,316,240,16,32,ink)
 })
}
function sign(){
 disc(part('Back plate',0,0,-430),0,0,-64,600,22,ink)
 const ring=part('Housing',0,0,-140)
 const shell=shape(ring,new T.CylinderGeometry(600,600,112,64,1,true),0,0,0,ink)
 shell.rotation.x=Math.PI/2;shell.material.side=T.DoubleSide
 const led=part('Light strips',0,0,75)
 for(let n=-3;n<=3;n++)box(led,n*148,0,-34,32,2*Math.sqrt(530**2-(n*148)**2),15,0xf4d478)
 disc(part('Acrylic face',0,0,300),0,0,65,599,16,white)
 const logo=part('Cup motif',0,0,430)
 const cup=shape(logo,new T.CylinderGeometry(208,148,225,36),0,-21,85,ink);cup.scale.z=.05
 shape(logo,new T.TorusGeometry(80,18,8,32),189,-7,84,ink)
 box(logo,0,-177,87,482,22,10,ink)
 for(let x of [-60,60])box(logo,x,190,87,21,114,10,ink)
}
const models=[windowModel,cabinet,sign]
function render(){renderer.render(scene,camera)}
function layout(){
 const w=stage.clientWidth,h=stage.clientHeight
 if(!w||!h)return
 if(canvas.clientWidth!==w||canvas.clientHeight!==h)renderer.setSize(w,h)
 const size=isolated ? root.userData.radius : [1840,1260,1500][active]*(1+amount*(active===0?.47:.18))/2
 camera.top=size*Math.max(1,h/w);camera.bottom=-camera.top;camera.right=size*Math.max(1,w/h);camera.left=-camera.right
 camera.updateProjectionMatrix();render()
}
function pose(){
 root.children.forEach((g,j)=>{
 g.position.copy(g.userData.shift).multiplyScalar(amount)
 g.visible=!isolated||j===selected
 g.children.forEach((m,n)=>{
   m.visible=active!==0||!isolated||n===0
   if(m.userData.home)m.position.copy(m.userData.home).addScaledVector(m.userData.offset,amount)
   m.material.emissive.setHex(j===selected?0x965000:0)
  })
 })
 root.position.set(0,0,0)
 if(isolated){
  root.updateMatrixWorld(true)
  const bounds=new T.Box3().setFromObject(active===0?root.children[selected].children[0]:root.children[selected])
  root.position.copy(bounds.getCenter(new T.Vector3())).negate()
  root.userData.radius=bounds.getBoundingSphere(new T.Sphere()).radius*1.12
 }
 $('explode').disabled=isolated
 $('explode').value=Math.round(amount*100)
 $('explode').style.setProperty('--fill',Math.round(amount*100)+'%')
 $('explode').setAttribute('aria-valuetext',Math.round(amount*100)+'% separated')
 $('whole').setAttribute('aria-pressed',String(amount===0))
 $('apart').setAttribute('aria-pressed',String(amount===1))
 layout()
}
function move(target){
 cancelAnimationFrame(frame)
 const start=amount,t0=performance.now()
 function slide(t){
 const f=Math.min(1,Math.max(0,(t-t0)/600))
 amount=f===1?target:start+(target-start)*(.5-.5*Math.cos(Math.PI*f))
 pose()
 if(f<1)frame=requestAnimationFrame(slide)
 }
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){amount=target;pose()}else frame=requestAnimationFrame(slide)
}
function select(j){
 selected=j;if(j<0)isolated=false
 Array.from($('parts').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)))
 $('solo').disabled=j<0
 $('solo').textContent=isolated?'Show assembly':'Isolate part'
 $('selected').textContent=j<0?'Select a part to inspect it':root.children[j].name+(active===0?' · '+root.children[j].userData.size:'')
 if(j>=0){
 const btn=$('parts').children[j]
 if(btn.offsetTop<$('parts').scrollTop||btn.offsetTop+btn.offsetHeight>$('parts').scrollTop+$('parts').clientHeight)$('parts').scrollTop=btn.offsetTop
 }
 pose()
}
function reset(){
 cancelAnimationFrame(frame);amount=0;isolated=false
 camera.position.set(4100,2350,7200);camera.zoom=1;controls.target.set(0,0,0);controls.update();select(-1)
}
function load(index){
 active=index
 root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});root.clear();models[index]()
 $('inventory').textContent=index===0?'112 pieces in 33 part types':'Parts'
 $('parts').scrollTop=0
 $('parts').replaceChildren(...root.children.map((g,j)=>{
 const b=document.createElement('button');b.textContent=g.name+(index===0?' × '+g.children.length:'');b.onclick=()=>select(j===selected?-1:j);return b
 }))
 Array.from($('models').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===index)))
 reset()
}
controls.addEventListener('change',render)
new ResizeObserver(layout).observe(stage)
$('explode').oninput=e=>{cancelAnimationFrame(frame);amount=+e.target.value/100;pose()}
$('whole').onclick=()=>{isolated=false;select(-1);move(0)}
$('apart').onclick=()=>{isolated=false;select(-1);move(1)}
$('homeView').onclick=reset
$('solo').onclick=()=>{isolated=!isolated;camera.zoom=1;select(selected)}
for(const [id,f] of [['closer',1.22],['farther',1/1.22]])$(id).onclick=()=>{
 camera.zoom=T.MathUtils.clamp(camera.zoom*f,.55,4);camera.updateProjectionMatrix();render()
}
const ray=new T.Raycaster()
let down
canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]})
canvas.addEventListener('pointerup',e=>{
 if(isolated||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return
 const b=canvas.getBoundingClientRect()
 ray.setFromCamera(new T.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height),camera)
 const hit=ray.intersectObjects(root.children.filter(g=>g.visible),true).find(h=>h.object.isMesh)
 const j=hit?root.children.indexOf(hit.object.parent):-1
 select(selected===j?-1:j)
})
stage.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
 e.preventDefault()
 const p=new T.Spherical().setFromVector3(camera.position)
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')p.theta+=e.key==='ArrowLeft'?-.18:.18
 else p.phi=T.MathUtils.clamp(p.phi+(e.key==='ArrowUp'?-.18:.18),.05,Math.PI-.05)
 camera.position.setFromSpherical(p);controls.update()
}
Array.from($('models').children).forEach((b,i)=>b.onclick=()=>load(i))
document.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>load(+b.dataset.preview))
load(0)
