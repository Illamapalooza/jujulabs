// Interactions for the three exported assemblies. Travel is illustrative, in mm.
import * as T from 'three'
const pivot=new T.Vector3(24.1,0,19)
const axis=new T.Vector3(1,0,0)
const turn=new T.Quaternion()
export function bindMotion(mesh,product,id,center){
 const d=mesh.userData
 d.id=id
 d.rest=mesh.quaternion.clone()
 if(product===0){
  // Sash screws and the roller/guide fasteners travel with the sash.
  if((id>=7&&id<=19)||(id===33&&Math.abs(center.y)<696))
    d.key=center.z>0?'left':'right'
  if(id>=22&&id<=30)d.key=(id===23||id===27)?'right':'left'
  if(id===26||id===25||id===28)d.handle='lock'
  else if([7,8,9,10,11,12,13,22,23].includes(id))d.handle=d.key
 }
 if(product===1&&((id>=11&&id<=23)||id===25||id===28||id>=30)){
  d.key=center.y>248?'top':center.y> -35?'middle':'bottom'
  d.scale=(id===25||id===28)?.5:1
  if([16,17,34].includes(id))d.handle=d.key
 }
 if(product===2&&id>=8&&id<=13)d.handle='light'
}
export function transform(mesh,product,state){
 const d=mesh.userData
 mesh.quaternion.copy(d.rest)
 if(product===0){
  const dx=d.key==='left'?state.left*516:d.key==='right'?-state.right*516:0
  if(d.id===26){
   turn.setFromAxisAngle(axis,Math.PI*.86*state.lock)
   mesh.position.sub(pivot).applyQuaternion(turn).add(pivot)
   mesh.quaternion.premultiply(turn)
  }
  if(d.id===16)mesh.quaternion.premultiply(turn.setFromAxisAngle(new T.Vector3(0,0,1),-dx/14))
  mesh.position.x+=dx
 }else if(product===1&&d.key){
  mesh.position.z+=state[d.key]*405*d.scale
 }else if(product===2&&[6,8,11,12,13].includes(d.id)){
  mesh.material.emissive.setHex(d.id===6||d.id===8?0xffd786:0x184fff).multiplyScalar(state.light*.86)
 }
}
