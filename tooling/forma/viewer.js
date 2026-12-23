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
const estimator=stage.hasAttribute('data-estimator')
const root=new T.Group()
scene.add(root)
let active=0,selected=-1,isolated=false,amount=0,frame=0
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
import { room } from './scenes.js'
const rooms=[0,1,2].map(room)
rooms.forEach(r=>{r.visible=false;scene.add(r)})
let context=true,request=0
const data=new Map()
function assemble(definitions){
 definitions.forEach(([name,color,vertices,indices,instances],index)=>{
  const id=index+1, group=part(name,0,0,0)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  instances.forEach(t=>{
   const mesh=shape(group,geo,0,0,0,color,active===0&&id===13?.46:1)
   mesh.material.flatShading=true
   mesh.material.side=T.DoubleSide
   const m=new T.Matrix4().set(t[0],t[3],t[6],t[9],t[2],t[5],t[8],t[11]-[750,425,0][active],-t[1],-t[4],-t[7],-t[10],0,0,0,1)
   mesh.applyMatrix4(m)
   const bounds=new T.Box3().setFromObject(mesh),c=bounds.getCenter(new T.Vector3())
   const x=Math.sign(c.x),y=Math.sign(c.y),z=Math.sign(c.z)
   let shift=[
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
   if(active===1){
    const drawer=(id>=11&&id<=23)||id>=30
    shift=drawer?[x*(Math.abs(c.x)>380?110:12),c.y*.38,300+c.y*.29+(id===16||id===34?115:id===17?200:0)]:[c.x*.55,c.y*.45,c.z*.76-120]
   }
   if(active===2){
    // The sign was exported as a layered diagram. Estimate installed depths
    // from its frame and face, retaining the supplied exploded transforms.
    const depth=[65,23,42,60,39,45,54,121,126,126,126,126,130,117,112,-6,6,-18,-18,-38][index]
    const inset=id===15?-.037:0
    const delta=new T.Vector3(c.x*inset,c.y*inset,depth-c.z-60)
    mesh.position.add(delta)
    shift=[-delta.x,-delta.y,-delta.z-460]
   }
   bindMotion(mesh,active,id,c)
   mesh.userData.home=mesh.position.clone()
   mesh.userData.offset=new T.Vector3(...shift)
   group.userData.size=bounds.getSize(new T.Vector3()).toArray().map(n=>+n.toFixed(1)).join(' × ')+' mm'
  })
 })
}
function contextual(){
 const on=context&&!isolated&&amount===0
 rooms.forEach((r,i)=>r.visible=on&&active===i)
 controls.minAzimuthAngle=on?-.65:-Infinity
 controls.maxAzimuthAngle=on?.65:Infinity
 controls.minPolarAngle=on?1.19:0
 controls.maxPolarAngle=on?1.72:Math.PI
 $('setting').setAttribute('aria-pressed',String(on))
 $('setting').textContent=on?'Hide background':'Show background'
 $('setting').hidden=isolated
}
function render(){renderer.render(scene,camera)}
function layout(){
 const w=stage.clientWidth,h=stage.clientHeight
 if(!w||!h)return
 if(canvas.clientWidth!==w||canvas.clientHeight!==h)renderer.setSize(w,h)
 const size=estimator&&!isolated ? Math.max(1200*root.scale.x,1500*root.scale.y)*.72*(1+amount*.7) : isolated ? root.userData.radius : (rooms[active].visible?[2230,1650,1980][active]:[1840,1370,1500][active]*(1+amount*[.47,.57,.66][active]))/2
 camera.top=size*Math.max(1,h/w);camera.bottom=-camera.top;camera.right=size*Math.max(1,w/h);camera.left=-camera.right
 camera.updateProjectionMatrix();render()
}
function pose(){
 contextual()
 root.children.forEach((g,j)=>{
 g.position.copy(g.userData.shift).multiplyScalar(amount)
 g.visible=!isolated||j===selected
 g.children.forEach((m,n)=>{
   m.visible=!isolated||n===0

  })
 })
 motionPose()
 if(estimator){
  root.scale.set(isolated?1:Number(stage.dataset.width)/1200,isolated?1:Number(stage.dataset.height)/1500,1)
 }
 root.position.set(0,0,0)
 if(isolated){
  root.updateMatrixWorld(true)
  const bounds=new T.Box3().setFromObject(root.children[selected].children[0])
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
 finishMotion();release()
 if(target===1 && context){
 context=false;contextual();camera.position.set(4600,2100,7200);camera.zoom=1;controls.update()
 }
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
 selected=j;if(j<0&&isolated){isolated=false;contextual();controls.update()}
 Array.from($('parts').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)))
 $('solo').disabled=j<0
 $('solo').textContent=isolated?'Show assembly':'Isolate part'
 $('selected').textContent=j<0?'Select a part to inspect it':root.children[j].name+(estimator?' · reference part':' · '+root.children[j].userData.size)
 if(j>=0){
 const btn=$('parts').children[j]
 if(btn.offsetTop<$('parts').scrollTop||btn.offsetTop+btn.offsetHeight>$('parts').scrollTop+$('parts').clientHeight)$('parts').scrollTop=btn.offsetTop
 }
 pose()
}
function reset(){
 cancelAnimationFrame(frame);amount=0;isolated=false
 contextual();camera.position.set(...(context?[active===1?2500:1200,active===1?3090:450,8300]:[4100,2350,7200]));camera.zoom=1;controls.target.set(0,0,0);controls.update();select(-1)
}
async function load(index){
 const nonce=++request
 const key=['window','cabinet','sign'][index]
 $('loading').textContent='Loading model…'
 try{
 if(!data.has(key)){
 const res=await fetch('/products/forma/'+key+'.json')
 if(!res.ok)throw Error()
 data.set(key,await res.json())
 }
 if(nonce!==request)return
 $('loading').textContent=''
 const defs=data.get(key)
 context=!estimator

 release();active=index;prepare()
 root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});root.clear();assemble(defs)
 $('inventory').textContent=defs.reduce((sum,d)=>sum+d[4].length,0)+' pieces in '+defs.length+' part types'
 $('parts').scrollTop=0
 $('parts').replaceChildren(...root.children.map((g,j)=>{
 const b=document.createElement('button');b.textContent=g.name+' × '+g.children.length;b.onclick=()=>select(j===selected?-1:j);return b
 }))
 Array.from($('models').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===index)))
 $('sceneNote').textContent=['Living room · 1,200 × 1,500 mm','Kitchen · 900 × 850 mm','Café · Approximate assembly from exploded design'][index]
 reset(); window.dispatchEvent(new CustomEvent('glasschange',{detail:$('tint').getAttribute('aria-pressed')==='true'}))
 }catch{if(nonce===request)$('loading').textContent='Could not load the design. Choose it again to retry.'}
}
$('setting').onclick=()=>{context=!rooms[active].visible;reset()}

controls.addEventListener('change',render)
new ResizeObserver(layout).observe(stage)
$('explode').oninput=e=>{cancelAnimationFrame(frame);if(context&&+e.target.value>0){context=false;contextual();camera.position.set(4600,2100,7200);controls.update()}
 amount=+e.target.value/100;pose()}
$('whole').onclick=()=>{isolated=false;select(-1);move(0)}
$('apart').onclick=()=>{isolated=false;select(-1);move(1)}
$('homeView').onclick=()=>{prepare();reset()}
$('solo').onclick=()=>{isolated=!isolated;camera.zoom=1;contextual();controls.update();select(selected)}
for(const [id,f] of [['closer',1.22],['farther',1/1.22]])$(id).onclick=()=>{
 camera.zoom=T.MathUtils.clamp(camera.zoom*f,.55,4);camera.updateProjectionMatrix();render()
}
const ray=new T.Raycaster()
let down
import {bindMotion,transform} from './motion.js'
const initial=()=>({left:0,right:0,lock:1,top:0,middle:0,bottom:0,light:0})
let state=initial(),anim=0,gesture=null,pending=null
const actions=[
 {lock:'lock',left:'left',right:'right'},
 {top:'top',middle:'middle',bottom:'bottom'},
 {light:'light'}
]
const words={
 lock:['Unlock','Lock'],left:['Open left','Close left'],right:['Open right','Close right'],
 top:['Open top','Close top'],middle:['Open middle','Close middle'],bottom:['Open bottom','Close bottom'],
 light:['Lights on','Lights off']
}
let rotate=false
function setRotate(value){
 release();down=null;rotate=value;sync()
}
$('operate').onclick=()=>setRotate(false)
$('orbit').onclick=()=>setRotate(true)
function sync(){
 const busy=amount>0||isolated
 const viewOnly=busy||active===2
 controls.enableRotate=viewOnly||rotate
 $('dragMode').hidden=viewOnly
 $('rotateHint').hidden=!viewOnly
 $('operate').setAttribute('aria-pressed',String(!rotate))
 $('orbit').setAttribute('aria-pressed',String(rotate))
 stage.toggleAttribute('data-drag',!controls.enableRotate)
 stage.style.setProperty('--drag-cursor',active===1?'ns-resize':state.lock===1?'ew-resize':'default')
 $('actions').hidden=busy
 const hint=busy?'Select a part to inspect it.':rotate&&active!==2?'Choose Move parts to drag the product.':[
  state.lock<1?'Unlock to slide a pane.':state.left+state.right>0?'Close both panes to lock.':'Drag either pane to slide it.',
  'Tap a drawer or drag its front down to open.',
  'Tap the sign to switch the light.'
 ][active]
 if($('helpMove').textContent!==hint)$('helpMove').textContent=hint
 for(const button of $('actions').children){
  const key=button.dataset.key
  const text=words[key][Number(state[key]>0)]
  if(button.textContent!==text)button.textContent=text
  button.disabled=active===0&&(key==='lock'?state.left+state.right>0:state.lock<1)
 }
}
function prepare(){
 finishMotion();release();rotate=false;state=initial()
 $('actions').replaceChildren(...Object.keys(actions[active]).map(key=>{
  const button=document.createElement('button')
  button.dataset.key=key
  button.onclick=()=>act(key)
  return button
 }))
 sync()
}
function motionPose(){
 const values=amount>0||isolated?initial():state
 root.children.forEach((g,j)=>g.children.forEach(m=>{
  m.position.copy(m.userData.home).addScaledVector(m.userData.offset,amount)
  m.material.emissive.setHex(j===selected?0x965000:0)
  transform(m,active,values)
 }))
 if(active===2){
  const intensity=values.light
  sky.intensity=1.75-intensity*1.46
  key.intensity=2.1-intensity*1.73
 }else{sky.intensity=1.75;key.intensity=2.1}
 sync()
}
function finishMotion(){
 if(!pending)return
 cancelAnimationFrame(anim)
 Object.assign(state,pending)
 pending=null
}
function tween(to,duration=530){
 pending=to
 const from={...state},start=performance.now()
 const tick=t=>{
  const p=Math.max(0,Math.min(1,(t-start)/duration)),ease=1-(1-p)**3
  for(const k in to)state[k]=p===1?to[k]:from[k]+(to[k]-from[k])*ease
  motionPose();render()
  if(p<1)anim=requestAnimationFrame(tick)
  else pending=null
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)tick(start+duration)
 else anim=requestAnimationFrame(tick)
}
function act(k){
 if(isolated||amount||!k)return
 if(pending){finishMotion();motionPose();render()}
 if(k==='lock'&&state.left+state.right)return
 if((k==='left'||k==='right')&&state.lock<1){
  $('helpMove').textContent='The window is locked. Choose Unlock first.'
  $('actions').firstElementChild.focus({preventScroll:true})
  return
 }
 const to={[k]:state[k]>0?0:1}
 if(k==='left'||k==='right')to[k==='left'?'right':'left']=0
 if(k==='lock')select(25)
 else if(selected!==-1)select(-1)
 tween(to)
}
function pick(e){
 const b=canvas.getBoundingClientRect()
 ray.setFromCamera(new T.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height),camera)
 const hits=ray.intersectObjects(root.children.filter(g=>g.visible),true)
 const front=hits.find(h=>h.object.isMesh)?.object
 if(active===0&&front?.userData.handle!=='lock'){
  // When panes overlap, let the visitor pull the open one back into place.
  const open=state.left>0?'left':state.right>0?'right':null
  if(open){
   const sash=hits.find(h=>h.object.isMesh&&h.object.userData.key===open)
   if(sash)return sash.object
  }
 }
 return front
}
function release(){
 gesture=null;controls.enabled=true
}
canvas.addEventListener('pointerdown',e=>{
 if(gesture){release();down=null;return}
 if(isolated||amount||e.button!==0||rotate)return
 const m=pick(e)
 // Keep narrow trim, seals and fasteners draggable with the moving panel.
 let k=m?.userData.handle||m?.userData.key
 if(active===0&&m&&!k){
  const point=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,0,1),0),new T.Vector3())
  if(point&&Math.abs(point.x)<580&&Math.abs(point.y)<710){
   if(Math.abs(point.x+277.5-516*state.left)<290)k='left'
   else if(Math.abs(point.x-277.5+516*state.right)<290)k='right'
  }
 }
 if(!k)return
 if(pending){finishMotion();motionPose();render()}
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,k,start:state[k],drag:false}
 e.stopImmediatePropagation()
 down=null
 controls.enabled=false
 canvas.setPointerCapture(e.pointerId)
},true)
canvas.addEventListener('pointermove',e=>{
 const d=gesture
 if(!d||d.id!==e.pointerId)return
 const dx=e.clientX-d.x,dy=e.clientY-d.y
 if(!d.drag&&Math.hypot(dx,dy)<5)return
 d.drag=true
 if(d.k==='lock'||d.k==='light')return
 if(active===0&&state.lock!==1){$('helpMove').textContent='Choose Unlock before sliding a pane.';return}
 if(selected>=0)select(-1)
 const rect=canvas.getBoundingClientRect()
 let change
 if(active===0){
  const opposite=d.k==='left'?'right':'left'
  const facing=camera.position.z<0?-1:1
  change=dx*facing*(d.k==='left'?1:-1)*(camera.right-camera.left)/(rect.width*camera.zoom*516*root.scale.x)
  state[d.k]=T.MathUtils.clamp(d.start+change,0,1-state[opposite])
 }else{
  change=dy/Math.max(95,rect.height*.32)
  state[d.k]=T.MathUtils.clamp(d.start+change,0,1)
 }
 motionPose();render()
})
canvas.addEventListener('pointercancel',()=>{release();down=null})
canvas.addEventListener('lostpointercapture',e=>{
 if(gesture?.id===e.pointerId)release()
})
canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]})
canvas.addEventListener('pointerup',e=>{
 if(gesture&&gesture.id===e.pointerId){
  const d=gesture;release();down=null
  if(!d.drag)act(d.k)
  return
 }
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
window.addEventListener('glasschange',e=>{
 if(estimator&&root.children.length){
  const glass=root.children[12]
  glass.name=e.detail?'Tinted glass':'Clear glass'
  $('parts').children[12].textContent=glass.name+' × '+glass.children.length
  if(selected===12)select(12)
 }
 if(active===0&&root.children.length)root.children[12].children.forEach(m=>{m.material.color.set(e.detail?'#5aa9dc':'#dae9ee');m.material.opacity=e.detail?.46:.13})
 render()
})
if(estimator)window.addEventListener('resizewindow',()=>{
 if(root.children.length)reset()
})
load(0)
