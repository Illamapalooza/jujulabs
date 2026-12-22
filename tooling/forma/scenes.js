// Context only. The scenery never enters the parts list or selection ray.
import * as T from 'three'
export function room(type){
 const g=new T.Group()
 function put(geo,x,y,z,color){
  const m=new T.Mesh(geo,new T.MeshLambertMaterial({color}))
  m.position.set(x,y,z);g.add(m);return m
 }
 const box=(x,y,z,w,h,d,col)=>put(new T.BoxGeometry(w,h,d),x,y,z,col)
 const tube=(x,y,z,r,b,h,col)=>put(new T.CylinderGeometry(r,b,h,24),x,y,z,col)
 const oak=0xb98757,green=0x375849,ivory=0xf4ead4
 function plant(x,y,z,s){
   tube(x,y+67*s,z,80*s,62*s,134*s,0xb46545)
   tube(x,y+127*s,z,86*s,86*s,20*s,0xdc925e)
   for(let j=0;j<15;j++){
    const a=j*2.4,r=36+j*4
    const leaf=put(new T.SphereGeometry(s,10,8),x+Math.sin(a)*r*s,y+(255-j*6)*s,z+Math.cos(a)*r*s,[green,0x798d4a,0x507446][j%3])
    leaf.scale.set(26,118,16);leaf.rotation.order='YXZ';leaf.rotation.y=a;leaf.rotation.x=.24+j*.079
   }
 }
 if(type===0){
  for(const s of [-1,1]){
   box(s*1600,0,-94,2000,6000,164,0xe2d6c0)
   box(0,s*1750,-94,1200,2000,164,0xe2d6c0)
   box(s*619,0,9,38,1570,48,ivory)
   box(0,s*770,9,1200,40,48,ivory)
  }
  box(0,-787,52,1530,62,315,oak)
  box(0,0,-1750,9000,9000,30,0xb5d7ea)
  for(let j=0;j<33;j++){
    const tree=put(new T.SphereGeometry(1,16,12),-3000+j*185,-1000+Math.sin(j*13)*210,-1220+j%3*190,[0x6b9366,0xa1b780,0x8cae76][j%3])
    tree.scale.set(460,940,340)
  }
  plant(-534,-756,116,1.23)
  for(let j=0;j<5;j++)box(446,-743+j*26,104,245-j*8,25,124,[green,ivory,oak][j%3])
  for(let j=0;j<7;j++)tube(770+j*59,130,122+(j%2)*12,44,55,2470,j%2?0xc8b896:0xe3d6b5)
 }else if(type===1){
  box(0,0,-344,5000,4000,70,0xd6cbb9)
  for(let j=-6;j<=6;j++)for(let n=0;n<7;n++)box(j*285+n%2*143,527+n*132,-303,281,128,10,0xf2ebd9)
  box(0,449,8,4500,48,642,0xc6ae8b)
  for(let j=-9;j<=9;j++)box(j*226,-440,0,223,30,4200,j%2?0xc19669:0xb5875e)
  for(let s of [-1,1]){
   box(1150*s,0,-10,1400,845,530,0x273a34)
   for(let j=0;j<3;j++){
    let x=(680+j*458)*s
    box(x,36,276,453,768,48,green)
    box(x,36,302,360,678,8,0x304f42)
    tube(x-s*166,314,326,9,9,120,0xe3b86e)
   }
  }
  plant(564,474,-20,.92)
  for(let j=0;j<3;j++){
   tube(-582+j*129,549,-115,57,57,150,ivory)
   tube(-582+j*129,635,-115,59,59,22,oak)
  }
 }else{
  box(0,0,-135,5200,5400,120,0x263d35)
  for(let j=-20;j<=20;j++)box(j*90,0,-69,84,3000,18,green)
  for(let s of [-1,1]){
   box(s*1240,0,0,970,3000,90,0x182e2c)
   for(let j=0;j<3;j++){
    box(s*(932+j*340),0,48,312,2700,4,0x496265)
    tube(s*(932+j*340),576,54,3,3,558,ink())
    tube(s*(932+j*340),240,56,33,106,116,0xd5a15a)
    tube(s*(932+j*340),166,56,39,39,34,0xffe7a5)
   }
   box(s*749,0,39,50,3000,113,oak)
   plant(s*886,-807,155,1.86)
  }
  box(0,-835,98,4200,58,340,oak)
  for(let j=-14;j<=14;j++){
   const col=j%2?ivory:0xb85c3a
   box(j*164,975,286,164,45,726,col).rotation.x=.27
   box(j*164,814,636,164,138,26,col)
  }
 }
 return g
}
function ink(){return 0x192323}
