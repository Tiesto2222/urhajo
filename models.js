import * as T from './vendor/three.module.js';
const v=(x,y,z)=>new T.Vector3(x,y,z), M=(c,r=.68)=>new T.MeshStandardMaterial({color:c,roughness:r});
export const mesh=(g,m,p,x=0,y=0,z=0)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);p.add(a);return a};
const unit=new T.BoxGeometry(1,1,1);
export function box(p,m,x,y,z,w,h,d){const a=mesh(unit,m,p,x,y,z);a.scale.set(w,h,d);return a}
function bar(p,m,a,b,w,d=w){const c=a.clone().add(b).multiplyScalar(.5),o=box(p,m,c.x,c.y,c.z,w,a.distanceTo(b),d);o.quaternion.setFromUnitVectors(v(0,1,0),b.clone().sub(a).normalize());return o}
function surface(points,indices,uv){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2));g.setIndex(indices);g.computeVertexNormals();return g}
export function texture(url,repeat=1){const a=new T.TextureLoader().load(url);a.colorSpace=T.SRGBColorSpace;a.wrapS=a.wrapT=T.RepeatWrapping;a.repeat.setScalar(repeat);a.anisotropy=4;return a}
function label(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const a=new T.CanvasTexture(c);a.colorSpace=T.SRGBColorSpace;a.anisotropy=4;return a}
export function shuttle(parent){
 const whiteMap=texture('./assets/blanket.webp',2.4),tileMap=texture('./assets/tiles.webp',3.3);
 const white=new T.MeshStandardMaterial({map:whiteMap,roughness:.88});
 const tiles=new T.MeshStandardMaterial({map:tileMap,roughness:.89});
 const black=M(0x161b22,.66), carbon=M(0x383c43,.75), windows=M(0x172b38,.22), exhaust=M(0x36393f,.73), inside=M(0x151011);
 const n=48,A=[],UV=[],inds=[];
 const rows=[[-17,.13,.13,-.37],[-16.7,.77,.53,-.35],[-15.7,1.52,1.01,-.19],[-14,2.0,1.33,-.04],[-11.9,2.24,2.01,.54],[-9.8,2.34,2.37,.68],[-7.6,2.43,2.21,.47],[-5,2.58,1.87,.14],[1,2.65,1.83,.08],[8.5,2.72,1.83,.08],[12,2.75,1.95,.09],[14.5,2.64,1.73,.18],[15.4,2.34,1.41,.2],[15.6,.1,.1,.2]];
 rows.forEach(([z,rx,ry,cy])=>{for(let k=0;k<=n;k++){let a=k/n*2*Math.PI;A.push([rx*Math.cos(a),cy+ry*Math.sin(a),z]);UV.push([k/n,z/34+.5]);}});
 const N=(r,k)=>r*(n+1)+k;
 for(let side=0;side<2;side++)for(let r=0;r<rows.length-1;r++)for(let k=side*n/2;k<(side+1)*n/2;k++){const a=N(r,k),b=N(r+1,k);inds.push(a,a+1,b,a+1,b+1,b)}
 const g=surface(A,inds,UV);g.addGroup(0,inds.length/2,0);g.addGroup(inds.length/2,inds.length/2,1);mesh(g,[white,tiles],parent);
 function slab(points,thick,vert=false){const count=points.length, low=points.map(([x,y,z])=>vert?[x-thick,y,z]:[x,y-thick,z]);const pos=points.concat(low),uv=pos.map(([x,y,z])=>[(vert?y:x)/14,z/22]);const ids=T.ShapeUtils.triangulateShape(points.map(([x,y,z])=>new T.Vector2(vert?y:x,z)),[]).flat();const lower=ids.map(i=>i+count).reverse();const edge=[];for(let i=0;i<count;i++){const j=(i+1)%count;edge.push(i,i+count,j,j,i+count,j+count)}const geo=surface(pos,ids.concat(lower,edge),uv);geo.addGroup(0,ids.length,0);geo.addGroup(ids.length,lower.length,1);geo.addGroup(ids.length+lower.length,edge.length,2);const mats=[white,tiles,carbon].map(m=>{const c=m.clone();c.side=T.DoubleSide;return c});geo.deleteAttribute('normal');geo.computeVertexNormals();mesh(geo,mats,parent)}
 for(const s of [-1,1]){
  const wing=[[2.05,-.36,-10.9],[4.3,-.48,-4.4],[11.52,-.72,7.6],[11.68,-.72,10.45],[7.83,-.51,13.6],[2.25,-.34,13.9]].map(([x,y,z])=>[x*s,y,z]);slab(wing,.35);
  const o=mesh(new T.SphereGeometry(1,18,12),white,parent,s*2.08,.97,12.1);o.scale.set(1.13,1.08,3.8);
  bar(parent,carbon,v(s*2.03,-.52,-10.85),v(s*4.29,-.63,-4.4),.20,.32);bar(parent,carbon,v(s*4.29,-.63,-4.4),v(s*11.52,-.82,7.6),.21,.33);
  const mark=label(512,96,c=>{c.font='bold 56px Arial';c.fillStyle='#242934';c.fillText(s>0?'Endeavour':'UNITED STATES',14,66)});
  const a=mesh(new T.PlaneGeometry(5.3,1),new T.MeshBasicMaterial({map:mark,transparent:true,depthWrite:false}),parent,s*6,-.46,8.5);a.rotation.x=-Math.PI/2;
 }
 slab([[.22,1.22,7.4],[.18,7.9,12.55],[.13,7.65,15.78],[.21,2.08,15.35],[.27,1.0,15.2]],.44,true);
 const tailstripe=box(parent,carbon,0,4.35,10.86,.42,6.83,.18);tailstripe.rotation.x=.64;
 for(const [x,y,z,r] of [[-1.42,-.49,15.4,1.07],[1.42,-.49,15.4,1.07],[0,.91,15.72,.97],[-2.15,1.05,15.46,.38],[2.15,1.05,15.46,.38]]){
  const geo=new T.LatheGeometry([new T.Vector2(.47*r,-1.23*r),new T.Vector2(.56*r,-.6*r),new T.Vector2(.81*r,.22*r),new T.Vector2(r,1*r),new T.Vector2(.89*r,1.01*r),new T.Vector2(.47*r,-.65*r)],28);const bell=mesh(geo,exhaust,parent,x,y,z);bell.rotation.x=Math.PI/2;
  const disk=mesh(new T.CircleGeometry(.52*r,24),inside,parent,x,y,z-.35*r);
  for(const d of [0,.28,.59,.9])mesh(new T.TorusGeometry((.74+d*.26)*r,.042*r,6,24),black,parent,x,y,z+d*r);
 }
 // Flights deck windows follow the curved nose. Extra black outline gives the ceramic window surround.
 const interp=(z)=>{let j=0;while(rows[j+1][0]<z)j++;const a=rows[j],b=rows[j+1],f=(z-a[0])/(b[0]-a[0]);return a.map((n,k)=>T.MathUtils.lerp(n,b[k],f))};
 const patch=(a0,a1,z0,z1,offset,mat)=>{let p=[],idx=[],uv=[];const m=7;for(let k=0;k<=m;k++)for(let j=0;j<=m;j++){const h=k/m,u=j/m,a=T.MathUtils.lerp(a0+(h-.5)*.11,a1+(h-.5)*.11,u);const z=T.MathUtils.lerp(z0,z1,h)+.23*Math.abs(Math.PI/2-a);const [,xr,yr,yc]=interp(z);p.push([(xr+offset)*Math.cos(a),yc+(yr+offset)*Math.sin(a),z]);uv.push([u,h]);if(k&&j){const i=k*(m+1)+j;idx.push(i-m-2,i-m-1,i-1,i-m-1,i,i-1)}}mesh(surface(p,idx,uv),mat,parent)};
 for(const [a,b,z0,z1] of [[.26,.59,-12.7,-10.34],[.65,.98,-13.7,-11.89],[1.04,1.53,-14.05,-12.25],[1.61,2.10,-14.05,-12.25],[2.16,2.49,-13.7,-11.89],[2.55,2.88,-12.7,-10.34]]){patch(a,b,z0,z1,.077,black);patch(a+.035,b-.035,z0+.14,z1-.13,.094,windows)}
 const wheel=M(0x151719), strut=M(0xa6a7a4,.4), gear=[];
 for(const [x,z,r] of [[-3.66,6.1,.69],[3.66,6.1,.69],[0,-11.85,.48]]){const h=new T.Group();h.position.set(x,-.85,z);parent.add(h);gear.push(h);bar(h,strut,v(0,0,0),v(0,-1.48+r*.24,.27),.21,.26);box(h,tiles,x===0?.52:Math.sign(x)*.68,-.28,0,.79,.09,1.6).rotation.z=x<0?-1.12:1.12;for(const dx of [-.24,.24]){const tire=mesh(new T.CylinderGeometry(r,r,.31,19),wheel,h,dx,-1.45,.29);tire.rotation.z=Math.PI/2;const hub=mesh(new T.CylinderGeometry(r*.55,r*.55,.326,16),strut,h,dx,-1.45,.29);hub.rotation.z=Math.PI/2;}}
 return gear;
}
export function flightDeck(parent){
 const powder=texture('./assets/cockpit.webp',2);const casing=new T.MeshStandardMaterial({map:powder,roughness:.85,color:0xb8c3ce});
 const frame=M(0x2a3036), steel=M(0x7d8790), dash=M(0x242b2c), floor=M(0x3b4149), fabric=M(0x5e635c), straps=M(0x9b8064), handle=M(0x171b23);
 box(parent,floor,0,.03,.32,3.7,.12,3.6);box(parent,casing,0,1.33,2.0,3.7,2.65,.15);
 box(parent,casing,0,2.49,.38,3.75,.15,3.35);box(parent,casing,0,.55,-1.53,3.55,1.10,.64);
 box(parent,dash,0,1.12,-1.365,3.56,.19,.53);box(parent,steel,0,1.21,-1.58,3.55,.064,.13);
 for(const s of [-1,1]){
  box(parent,casing,s*1.86,.83,.33,.15,1.7,3.46);box(parent,casing,s*1.86,2.3,.32,.15,.44,3.48);
  box(parent,casing,s*1.86,1.7,1.25,.16,1.27,1.68);box(parent,casing,s*1.48,.89,.34,.64,.34,2.8);
  box(parent,dash,s*1.46,1.075,.25,.58,.067,2.75);box(parent,casing,s*.70,.56,1.04,.63,.24,.63);box(parent,fabric,s*.70,.70,1.08,.6,.16,.59);
  box(parent,frame,s*.70,1.19,1.43,.68,1.03,.15).rotation.x=.12;box(parent,fabric,s*.70,1.19,1.327,.61,.94,.13).rotation.x=.12;
  for(const a of [-.19,.19])box(parent,straps,s*.70+a,1.2,1.24,.056,.76,.019).rotation.x=.12;
  box(parent,frame,s*.70,1.75,1.41,.48,.28,.18);bar(parent,handle,v(s*.68,.87,-.57),v(s*.68,1.13,-.63),.055);box(parent,handle,s*.68,1.155,-.63,.19,.057,.058);
  bar(parent,frame,v(s*1.83,1.15,-1.62),v(s*1.86,2.47,-1.38),.085,.10);bar(parent,frame,v(s*1.86,1.11,-.04),v(s*1.86,2.15,-.04),.067,.095);
 }
 const lower=[[-1.81,1.22,-1.62],[-1.23,1.22,-1.75],[-.57,1.22,-1.86],[0,1.22,-1.89],[.57,1.22,-1.86],[1.23,1.22,-1.75],[1.81,1.22,-1.62]];
 const upper=[[-1.81,2.46,-1.32],[-1.18,2.40,-1.42],[-.55,2.35,-1.53],[0,2.34,-1.56],[.55,2.35,-1.53],[1.18,2.40,-1.42],[1.81,2.46,-1.32]];
 const glass=new T.MeshBasicMaterial({color:0x9ed3ff,opacity:.028,transparent:true,depthWrite:false,side:T.DoubleSide});
 for(let j=0;j<7;j++){bar(parent,frame,v(...lower[j]),v(...upper[j]),j===3?.092:.062,.1);if(j===6)break;bar(parent,frame,v(...upper[j]),v(...upper[j+1]),.11,.16);bar(parent,frame,v(...lower[j]),v(...lower[j+1]),.078,.14);mesh(surface([lower[j],lower[j+1],upper[j+1],upper[j]],[0,1,2,0,2,3],[[0,0],[1,0],[1,1],[0,1]]),glass,parent)}
 box(parent,casing,0,2.40,-.62,2.46,.18,1.42);
 const consoleFront=new T.Group();consoleFront.position.set(0,.955,-1.10);consoleFront.rotation.x=-.26;parent.add(consoleFront);box(consoleFront,casing,0,0,0,3.43,.69,.14);
 const screenDark=M(0x0b1417), C=document.createElement('canvas');C.width=1024;C.height=512;const cx=C.getContext('2d');const ct=new T.CanvasTexture(C);ct.colorSpace=T.SRGBColorSpace;
 for(const x of [-1.34,-.92,-.50,.50,.92,1.34]){box(consoleFront,screenDark,x,.104,.083,.392,.257,.033);mesh(new T.PlaneGeometry(.325,.167),new T.MeshBasicMaterial({map:ct}),consoleFront,x,.11,.102)}
 const inst=new T.Object3D();
 const keys=new T.InstancedMesh(unit,frame,500);parent.add(keys);let id=0;
 function put(x,y,z,sx,sy,sz,a=0){inst.position.set(x,y,z);inst.scale.set(sx,sy,sz);inst.rotation.set(a,0,0);inst.updateMatrix();keys.setMatrixAt(id,inst.matrix);if(id%8===0)keys.setColorAt(id,new T.Color(0xd0b38a));else if(id%5===0)keys.setColorAt(id,new T.Color(0x8bc4e9));id++}
 consoleFront.updateMatrix();for(let x=0;x<43;x++)for(let y=0;y<3;y++){const p=v((x-21)*.077,-.09-y*.062,.095).applyMatrix4(consoleFront.matrix);put(p.x,p.y,p.z,.038,.027,.02,-.26)}
 for(let s of [-1,1])for(let x=0;x<7;x++)for(let j=0;j<15;j++)put(s*(1.22+x*.075),1.119,-.91+j*.112,.039,.025,.048);
 for(let x=0;x<13;x++)for(let y=0;y<8;y++)put((x-6)*.115,2.291,-1.22+y*.12,.063,.029,.056);
 keys.count=id;keys.instanceMatrix.needsUpdate=true;
 const labelMap=label(1024,128,c=>{c.fillStyle='#a5b2b8';c.font='700 47px monospace';c.fillText('OV-105   ENDEAVOUR',18,55);c.font='25px monospace';c.fillStyle='#e7d4a0';c.fillText('FLIGHT DECK  /  ENTRY DISPLAY',21,100)});
 mesh(new T.PlaneGeometry(.74,.092),new T.MeshBasicMaterial({map:labelMap,transparent:true}),consoleFront,0,.245,.092);
 return (time,alt,velocity,stage)=>{
  cx.fillStyle='#061314';cx.fillRect(0,0,1024,512);cx.strokeStyle='#4ac6a0';cx.lineWidth=2;for(let j=0;j<6;j++){cx.beginPath();cx.moveTo(20,120+57*j);cx.lineTo(1004,120+57*j);cx.stroke()}
  cx.fillStyle='#7ae6ba';cx.font='bold 37px monospace';cx.fillText('OV-105   '+stage,31,58);cx.font='39px monospace';cx.fillText('ALT '+alt+'     SPD '+velocity,34,472);
  cx.strokeStyle='#caf4ba';cx.lineWidth=5;cx.beginPath();for(let j=0;j<41;j++){const x=27+j*23,y=160+j*4+28*Math.sin(j/6+time*.16);j?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke();ct.needsUpdate=true;
 };
}
