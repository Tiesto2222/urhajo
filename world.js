import * as T from './vendor/three.module.js';
import {box,mesh,texture} from './models.js';
const smooth=T.MathUtils.smoothstep;
const sd=(c)=>new T.MeshStandardMaterial({color:c,roughness:.92});
const basic=(c)=>new T.MeshBasicMaterial({color:c});
const noise=`float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);}float fbm(vec2 p){return .57*n(p)+.26*n(p*2.15+8.)+.115*n(p*4.38+31.)+.055*n(p*9.1);}`;
export function world(scene){
 const skyU={day:{value:0},heat:{value:0},veil:{value:0},sec:{value:0}};
 const skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:skyU,vertexShader:`varying vec3 ray;void main(){ray=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;uniform float day,heat,veil,sec;${noise}
 void main(){vec3 d=normalize(ray);float up=max(0.,d.y);vec3 high=mix(vec3(.002,.004,.013),vec3(.098,.315,.59),day);vec3 horiz=mix(vec3(.014,.028,.079),vec3(.55,.73,.87),day);vec3 col=mix(high,horiz,exp(-up*4.9)*(.28+.72*day));float sun=clamp(dot(d,normalize(vec3(-.57,.35,-.65))),0.,1.);col+=pow(sun,12.)*vec3(.19,.132,.075)+pow(sun,650.)*vec3(1.,.79,.54)*.6;vec2 p=d.xz/(max(.023,abs(d.y)+.075));float c=smoothstep(.55,.76,fbm(p*.78+vec2(sec*.012,4.7)));col=mix(col,vec3(.74,.82,.88),c*day*smoothstep(-.035,.13,d.y)*.65);col=mix(col,vec3(.74,.78,.8),veil*.86);gl_FragColor=vec4(col,1.); }
 `});
 const sky=mesh(new T.SphereGeometry(80500,42,26),skyMat,scene);sky.renderOrder=-10;sky.frustumCulled=false;
 let seed=10589;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
 const starPositions=[],starsG=new T.BufferGeometry();for(let i=0;i<3200;i++){const y=random()*2-1,b=random()*Math.PI*2,r=Math.sqrt(1-y*y)*73000;starPositions.push(r*Math.sin(b),y*73000,r*Math.cos(b))}starsG.setAttribute('position',new T.Float32BufferAttribute(starPositions,3));
 const stars=new T.Points(starsG,new T.PointsMaterial({color:0xc2d7f0,size:1.55,sizeAttenuation:false,transparent:true,opacity:.8,depthWrite:false}));scene.add(stars);stars.renderOrder=-8;
 const earthMap=texture('./assets/orbit.webp',3.3), r=5500;
 const earthMaterial=new T.ShaderMaterial({uniforms:{tex:{value:earthMap},fade:{value:1}},vertexShader:`varying vec2 V;varying vec3 N,P;void main(){V=uv;N=normalize(normalMatrix*normal);vec4 a=modelViewMatrix*vec4(position,1.);P=-a.xyz;gl_Position=projectionMatrix*a;}`,fragmentShader:`uniform sampler2D tex;uniform float fade;varying vec2 V;varying vec3 N,P;void main(){float rim=pow(1.-clamp(dot(normalize(N),normalize(P)),0.,1.),3.8);vec3 c=texture2D(tex,vec2(V.x*3.1,V.y*1.6)).rgb;vec3 d=mix(c*1.18,vec3(.18,.58,.97),rim*.89);gl_FragColor=vec4(d,fade); #include <colorspace_fragment>\n }`.replace('; #include',';\n #include'),transparent:true,depthWrite:false});
 const globe=mesh(new T.SphereGeometry(r,90,54),earthMaterial,scene);globe.renderOrder=-7;
 const rim=mesh(new T.SphereGeometry(r*1.022,70,44),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.BackSide,blending:T.AdditiveBlending,uniforms:{fade:earthMaterial.uniforms.fade},vertexShader:`varying vec3 N,P;void main(){N=normalize(normalMatrix*normal);vec4 a=modelViewMatrix*vec4(position,1.);P=-a.xyz;gl_Position=projectionMatrix*a;}`,fragmentShader:`varying vec3 N,P;uniform float fade;void main(){float a=pow(clamp(1.-abs(dot(normalize(N),normalize(P))),0.,1.),17.);gl_FragColor=vec4(.19,.55,.92,a*.61*fade);}`}),scene);rim.renderOrder=-6;
 const groundSet=new T.Group();scene.add(groundSet);
 const groundMat=new T.ShaderMaterial({uniforms:{visibility:{value:0},veil:skyU.veil},vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w;uniform float visibility,veil;${noise}
 void main(){vec2 x=w.xz;float field=fbm(x*.0021),detail=n(x*.42);float coast=w.x-2000.+480.*sin(w.z*.0007)+350.*sin(w.z*.00029);float wet=smoothstep(-80.,80.,coast);vec3 g=mix(vec3(.124,.20,.153),vec3(.37,.40,.22),field)+detail*.037;g=mix(g,vec3(.36,.34,.275),smoothstep(.65,.78,fbm(x*.00065))*.7);float wh=smoothstep(.46,.79,fbm(x*.007+7.));vec3 ocean=mix(vec3(.018,.19,.272),vec3(.094,.365,.43),exp(-max(0.,coast)*.002)*.65)+wh*.022;vec3 c=mix(g,ocean,wet);float dist=length(w-cameraPosition);float fog=1.-exp(-dist*.000092);c=mix(c,vec3(.56,.71,.80),max(fog*.91,veil*.88));gl_FragColor=vec4(c,visibility);}` ,transparent:true});
 const ground=mesh(new T.PlaneGeometry(68000,68000),groundMat,groundSet,0,-.10,3000);ground.rotation.x=-Math.PI/2;ground.renderOrder=-3;
 const concrete=sd(0x454a52), shoulder=sd(0x6a6e6f), white=basic(0xe4e5e0), yellow=basic(0xd0a847), whiteLight=basic(0xc0e6ff), green=basic(0x59d5af), town=sd(0x8c9496), tarmac=sd(0x646b70);
 box(groundSet,shoulder,0,-.047,-1500,103,.076,3015);box(groundSet,concrete,0,-.009,-1500,90,.065,3000);
 box(groundSet,tarmac,-175,-.039,-1460,30,.06,2840);for(let z=-700;z>=-2540;z-=460)box(groundSet,tarmac,-104,-.041,z,150,.063,22);
 box(groundSet,tarmac,-326,-.039,-2360,290,.06,390);
 for(let i=0;i<7;i++){const x=-385+(i%3)*53,z=-2260-Math.floor(i/3)*75;box(groundSet,town,x,7,z,43,14,55);box(groundSet,shoulder,x,14.4,z,45,1.2,57)}
 const stripes=[];function line(x,z,w,d,m=white){stripes.push({x,z,w,d,m})}
 for(let z=-36;z>-2970;z-=51)line(0,z,.92,25);
 for(const x of [-43.5,43.5])line(x,-1500,.52,2960);
 for(const zz of [-15,-2985])for(let i=0;i<6;i++)for(const s of [-1,1])line(s*(5+i*5.7),zz,2.1,24);
 for(const x of [-13.5,13.5])for(const z of [-320,-2680])line(x,z,3.8,43);
 for(const x of [-47,47])for(let z=-15;z>=-2990;z-=46)line(x,z,.49,.5,whiteLight);
 for(let x=-42;x<=42;x+=5.25)line(x,-1,1.03,.68,green);
 for(let z=50;z<940;z+=26){line(0,z,1.12,1.1,whiteLight);if(z<480){line(-7,z,1.1,.9,whiteLight);line(7,z,1.1,.9,whiteLight);}}
 for(let z=-120;z>=-2790;z-=105)line(-175,z,.46,71,yellow);
 for(const color of [white,whiteLight,yellow,green]){const rows=stripes.filter(r=>r.m===color);const a=new T.InstancedMesh(new T.BoxGeometry(1,1,1),color,rows.length),obj=new T.Object3D();rows.forEach((v,i)=>{obj.position.set(v.x,.035,v.z);obj.scale.set(v.w,.015,v.d);obj.updateMatrix();a.setMatrixAt(i,obj.matrix)});groundSet.add(a)}
 const number=document.createElement('canvas');number.width=256;number.height=256;const ctx=number.getContext('2d');ctx.fillStyle='#eee';ctx.font='900 148px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('15',128,128);const nt=new T.CanvasTexture(number);nt.colorSpace=T.SRGBColorSpace;
 const runwayNumber=mesh(new T.PlaneGeometry(22,22),new T.MeshBasicMaterial({map:nt,transparent:true,depthWrite:false}),groundSet,0,.048,-64);runwayNumber.rotation.x=-Math.PI/2;
 const shadow=mesh(new T.CircleGeometry(1,38),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{visibility:{value:0}},vertexShader:`varying vec2 V;void main(){V=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 V;uniform float visibility;void main(){float a=(1.-smoothstep(.08,.51,length(V-.5)))*visibility;gl_FragColor=vec4(.002,.006,.009,a);}`}),groundSet,0,.056,0);shadow.rotation.x=-Math.PI/2;shadow.scale.set(18,30,1);
 function update(t, pos){const day=smooth(t,32,63);const obsc=smooth(t,54,60)*(1-smooth(t,63,70));skyU.day.value=day;skyU.veil.value=obsc*.88;skyU.sec.value=t;sky.position.copy(pos);stars.position.copy(pos);stars.material.opacity=(1-day)*.86;stars.visible=day<.965;
   globe.visible=rim.visible=t<64;globe.position.set(pos.x+1450,pos.y-5690-smooth(t,48,66)*4350,pos.z-7780);rim.position.copy(globe.position);globe.rotation.set(.19,t*.014,-.28);earthMaterial.uniforms.fade.value=1-smooth(t,47,63);
   groundSet.visible=t>=51;groundMat.uniforms.visibility.value=smooth(t,51,59);shadow.position.x=pos.x;shadow.position.z=pos.z;shadow.material.uniforms.visibility.value=(1-smooth(pos.y,3,155))*.53;
 }
 return update;
}
export function plasma(pilot,hull){
 const U={power:{value:0},sec:{value:0}};
 const fragment=`varying vec2 V;uniform float power,sec;${noise}void main(){float u=V.x,v=V.y;float streak=pow(max(0.,sin(u*82.+sin(v*19.+sec*12.)*.6+sec*11.)),8.)*.50;float ripple=fbm(vec2(u*26.-v*11.,v*9.-sec*3.9));float a=(streak+ripple*.63)*smoothstep(0.,.14,v)*(1.-smoothstep(.53,1.,v))*power;vec3 c=mix(vec3(.89,.14,.024),vec3(1.,.65,.27),clamp(streak+ripple*.7,0.,1.));gl_FragColor=vec4(c,a*.61);}`;
 const vertex=`varying vec2 V;void main(){V=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
 const material=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:vertex,fragmentShader:fragment});
 const shell=new T.Group();hull.add(shell);const coords=[],uv=[],ix=[];for(let j=0;j<=32;j++)for(let i=0;i<=40;i++){const s=j/32,u=i/40,a=2*Math.PI*u;const w=.31+Math.pow(s,.58)*10.4;coords.push(Math.cos(a)*w,-.28+Math.sin(a)*(.18+Math.pow(s,.63)*5.8),-19+s*48);uv.push(u,s);if(i&&j){const k=j*41+i;ix.push(k-42,k-41,k-1,k-41,k,k-1)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);mesh(g,material,shell);
 const streakM=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:vertex,fragmentShader:`varying vec2 V;uniform float power,sec;${noise}void main(){vec2 u=V-.5;float v=u.y+.54*u.x;float w=pow(.5+.5*sin(v*92.+sec*12.+sin(u.x*17.+sec*3.)*.8),13.);float n1=fbm(vec2(u.x*4.+sec*3.,v*21.+5.));float edge=smoothstep(.03,.51,length(u*vec2(.90,1.22)));float g=(n1*.21+w*(.06+n1*.34))*edge*power;gl_FragColor=vec4(1.,.22+n1*.52,.06,g);}`});
 const pane=mesh(new T.PlaneGeometry(14,8),streakM,pilot,0,1.7,-5.7);
 return (t,p)=>{U.sec.value=t;U.power.value=p;shell.visible=p>.004;pane.visible=p>.004};
}
