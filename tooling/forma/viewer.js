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
function rim(g,x,y,z,w,h,d,t,c){
 for(const side of [-1,1]){
 box(g,x+side*(w-t)/2,y,z,t,h,d,c)
 box(g,x,y+side*(h-t)/2,z,w-2*t,t,d,c)
 }}
function windowModel(){
 const frame=part('Outer frame',0,0,-510)
 rim(frame,0,0,0,1200,1500,128,48,ink)
 for(const side of [-1,1]){
 const label=side===-1?'Left':'Right',x=side*269,z=side*29
 const sash=part(label+' sash',side*190,0,side*100)
 rim(sash,x,0,z,566,1388,49,37,metal)
 box(part(label+' glass',side*300,0,side*120+380),x,0,z,492,1314,9,glass,.64)
 }
 const rail=part('Track rails',0,-185,0)
 for(let z of [-29,29])box(rail,0,-698,z,1104,8,14,metal)
 const lock=part('Pull handle',390,0,660)
 for(let y of [-90,90])box(lock,532,y,74,24,20,44,ink)
 box(lock,532,0,96,24,200,21,ink)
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
 const size=isolated ? root.userData.radius : [1840,1260,1500][active]*(1+amount*.18)/2
 camera.top=size*Math.max(1,h/w);camera.bottom=-camera.top;camera.right=size*Math.max(1,w/h);camera.left=-camera.right
 camera.updateProjectionMatrix();render()
}
function pose(){
 root.children.forEach((g,j)=>{
 g.position.copy(g.userData.shift).multiplyScalar(amount)
 g.visible=!isolated||j===selected
 g.children.forEach(m=>m.material.emissive.setHex(j===selected?0x634207:0))
 })
 root.position.set(0,0,0)
 if(isolated){
  root.updateMatrixWorld(true)
  const bounds=new T.Box3().setFromObject(root.children[selected])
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
 $('selected').textContent=j<0?'Select a part to inspect it':root.children[j].name
 pose()
}
function reset(){
 cancelAnimationFrame(frame);amount=0;isolated=false
 camera.position.set(4100,2350,7200);camera.zoom=1;controls.target.set(0,0,0);controls.update();select(-1)
}
function load(index){
 active=index
 root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});root.clear();models[index]()
 $('parts').replaceChildren(...root.children.map((g,j)=>{
 const b=document.createElement('button');b.textContent=g.name;b.onclick=()=>select(j===selected?-1:j);return b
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
$('solo').onclick=()=>{isolated=!isolated;select(selected)}
for(const [id,f] of [['closer',1.22],['farther',1/1.22]])$(id).onclick=()=>{
 camera.zoom=T.MathUtils.clamp(camera.zoom*f,.55,4);camera.updateProjectionMatrix();render()
}
const ray=new T.Raycaster()
let down
canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]})
canvas.addEventListener('pointerup',e=>{
 if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return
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
