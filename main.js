import * as T from './vendor/three.module.js';
import {shuttle,flightDeck} from './models.js';
import {world,plasma} from './world.js';
const $=id=>document.getElementById(id), v=(x,y,z)=>new T.Vector3(x,y,z), sm=T.MathUtils.smoothstep;
const D=96, nodes=[ // elapsed, scene height and forward position, illustrative altitude/speed, pitch, roll
 [0,2100,23000,142000,27500,.032,0], [10,2000,21200,126000,27000,.047,0], [17,1810,19500,113000,26300,.058,.02],
 [25,1560,17700,92500,24500,.083,.086],[33,1390,15800,76600,20500,.078,.115],[40,1240,13900,62100,15800,.045,.02],
 [48,1090,11800,44900,10400,.026,-.074],[54,995,9700,33200,7130,-.013,-.089],[62,830,7500,20500,4110,-.077,-.064],
 [69,570,5270,10400,2060,-.106,-.052],[75,300,3420,5300,940,-.102,-.019],[80,148,2120,1600,575,-.07,0],
 [84,67,1180,380,461,-.041,0],[87,20,400,47,384,-.009,0],[89,6.1,-40,4,347,.028,0],
 [90,3.54,-225,0,323,.079,0],[92,3.19,-567,0,225,.023,0],[94,3.00,-823,0,110,0,0],[96,3,-913,0,0,0,0]
];
function sample(t, col){let i=0;while(i<nodes.length-2&&nodes[i+1][0]<t)i++;const a=nodes[i],b=nodes[i+1],del=b[0]-a[0],x=(t-a[0])/del;if(col===3||col===4)return T.MathUtils.lerp(a[col],b[col],x);const prev=nodes[i-1]??a,next=nodes[i+2]??b,d=(b[col]-a[col])/del;function slope(s){return d===0||Math.sign(s)!==Math.sign(d)?0:Math.sign(d)*Math.min(Math.abs(s),2*Math.abs(d))}const x2=x*x,x3=x2*x;return (2*x3-3*x2+1)*a[col]+(x3-2*x2+x)*del*slope((b[col]-prev[col])/(b[0]-prev[0]))+(-2*x3+3*x2)*b[col]+(x3-x2)*del*slope((next[col]-a[col])/(next[0]-a[0]));}
const stages=[[0,'LÉGKÖR PEREME','ENTRY'],[17,'LÉGKÖRI BELÉPÉS','INTERFACE'],[25,'PLAZMASZAKASZ','PLASMA'],[50,'SÜLLYEDÉS','DESCENT'],[64,'MEGKÖZELÍTÉS','APPROACH'],[82,'VÉGSŐ EGYENES','FINAL'],[90,'FÖLDET ÉRÉS','TOUCHDOWN'],[96,'MEGÁLLÁS','WHEEL STOP']];
let renderer;try {renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});}catch(e){$('status').textContent='A böngésző nem tudja megnyitni a WebGL 2 jelenetet. Próbáld a friss Meta Quest Browserben vagy asztali Chrome-ban.';throw e;}
renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.35));renderer.setSize(innerWidth,innerHeight);renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local');renderer.xr.setFramebufferScaleFactor(.87);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;$('scene').append(renderer.domElement);
const scene=new T.Scene(), camera=new T.PerspectiveCamera(67,innerWidth/innerHeight,.055,145000);camera.rotation.order='YXZ';
const rig=new T.Group();scene.add(rig);rig.add(camera);
const pilot=new T.Group(),hull=new T.Group();pilot.rotation.order=hull.rotation.order='YXZ';scene.add(pilot,hull);
const gear=shuttle(hull), drawDisplays=flightDeck(pilot), updateWorld=world(scene), updatePlasma=plasma(pilot,hull);
const ambient=new T.HemisphereLight(0xdfeeff,0x596573,1.18), sun=new T.DirectionalLight(0xffeddb,2.4);sun.position.set(-5,7,-5);scene.add(ambient,sun);
const dashlight=new T.PointLight(0x87bfeb,4.2,5,2), glow=new T.PointLight(0xff5124,0,17,2);dashlight.position.set(-.4,2.14,-.27);glow.position.set(0,1.8,-2.14);pilot.add(dashlight,glow);
const pose=new T.Object3D(), eye=v(-.72,1.64,.35), ext=v(28,11,39), aim=v(0,.35,-6), tmp=v(0,0,0), up=v(0,1,0);
let elapsed=0,playing=false,external=false,started=false,xa=0,ya=0,previous,displayKey='',xrSupported=false,xrPending=false,cameFromIntro=false;
const number=new Intl.NumberFormat('hu-HU',{maximumFractionDigits:0}), decimal=new Intl.NumberFormat('hu-HU',{maximumFractionDigits:1});
function setView(externalView){external=externalView;xa=ya=0;$('view').textContent=external?'Pilótafülke':'Külső nézet';$('view').setAttribute('aria-pressed',String(external));}
function toggle(){if(!started)return;if(elapsed>=D)elapsed=0;playing=!playing;syncPlay()}
function syncPlay(){$('play').textContent=playing?'Szünet':elapsed===D?'Újrajátszás':'Folytatás'}
function begin(){started=true;playing=true;document.body.classList.remove('opening');$('intro').hidden=true;syncPlay()}
function restart(){elapsed=0;playing=true;displayKey='';syncPlay()}
function jump(t){elapsed=T.MathUtils.clamp(t,0,D);if(elapsed===D)playing=false;displayKey='';syncPlay()}
function vrProbe(){if(!isSecureContext){$('status').textContent='A VR módhoz HTTPS szükséges. A képernyős nézet továbbra is használható.';return;}if(!navigator.xr){$('status').textContent='Ez a böngésző nem kínál WebXR-t. A képernyős nézet elérhető.';return;}
 navigator.xr.isSessionSupported('immersive-vr').then(ok=>{xrSupported=ok;$('xr').disabled=!ok;$('xrDock').hidden=!ok;$('status').textContent=ok?'A VR mód elérhető ezen az eszközön.':'Nem észlelhető kompatibilis VR headset. A képernyős nézet elérhető.';}).catch(()=>{$('status').textContent='A böngésző nem tudta ellenőrizni a VR-támogatást.';});}
$('xr').onclick=$('xrDock').onclick=async()=>{if(!xrSupported||xrPending)return;xrPending=true;$('xr').disabled=true;try{cameFromIntro=!started;const session=await navigator.xr.requestSession('immersive-vr');try{await renderer.xr.setSession(session)}catch(e){await session.end();throw e}document.body.classList.add('xrActive');begin();}catch(e){$('status').textContent='Nem indult a VR: '+e.message;$('intro').hidden=false;}finally{xrPending=false;$('xr').disabled=!xrSupported;}};
renderer.xr.addEventListener('sessionend',()=>{document.body.classList.remove('xrActive');playing=false;if(cameFromIntro){document.body.classList.add('opening');$('intro').hidden=false;}xa=ya=0;syncPlay();});
for(let i=0;i<2;i++){const c=renderer.xr.getController(i);rig.add(c);c.addEventListener('select',()=>setView(!external));c.addEventListener('squeeze',()=>toggle());}
$('start').onclick=begin;$('play').onclick=toggle;$('view').onclick=()=>setView(!external);$('reset').onclick=restart;$('seek').oninput=e=>jump(Number(e.target.value)*D/100);
document.querySelectorAll('[data-jump]').forEach(x=>x.onclick=()=>jump(Number(x.dataset.jump)));
window.addEventListener('keydown',e=>{if(!started||e.repeat||['BUTTON','INPUT'].includes(e.target?.tagName)&&e.code==='Space')return;if(e.code==='KeyV')setView(!external);if(e.code==='KeyR')restart();if(e.code==='Space'){e.preventDefault();toggle()}});
let drag=null;const canvas=renderer.domElement;
canvas.onpointerdown=e=>{if(renderer.xr.isPresenting)return;drag=[e.pointerId,e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(!drag||drag[0]!==e.pointerId)return;ya-=(e.clientX-drag[1])*.0042;xa=T.MathUtils.clamp(xa-(e.clientY-drag[2])*.0042,-1.3,1.3);drag=[e.pointerId,e.clientX,e.clientY]};
canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null};
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
let audio=null,amp,filter,enabled=false;
$('sound').onclick=$('soundIntro').onclick=async()=>{try{if(!audio){audio=new AudioContext();const samples=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate),d=samples.getChannelData(0);let q=0;for(let i=0;i<d.length;i++){q=.96*q+Math.random()*.08-.04;d[i]=q*2.7;}const src=audio.createBufferSource();src.buffer=samples;src.loop=true;filter=audio.createBiquadFilter();filter.type='lowpass';amp=audio.createGain();amp.gain.value=0;src.connect(filter).connect(amp).connect(audio.destination);src.start();}await audio.resume();enabled=!enabled;for(const id of ['sound','soundIntro']){$(id).textContent='Hang: '+(enabled?'be':'ki');$(id).setAttribute('aria-pressed',String(enabled));}}catch(e){for(const id of ['sound','soundIntro'])$(id).textContent='Hang nem érhető el'}};
function frame(now){const dt=Math.min(.07,(now-(previous??now))*.001);previous=now;if(playing){elapsed=Math.min(D,elapsed+dt);if(elapsed>=D){playing=false;syncPlay()}}const t=elapsed, altitude=sample(t,3),velocity=sample(t,4),x=t<84?Math.sin(t*.09)*130*(1-sm(t,67,84)):0;
 hull.position.set(x,sample(t,1),sample(t,2));hull.rotation.set(sample(t,5),0,sample(t,6),'YXZ');pilot.position.copy(hull.position);pilot.position.y+=1.38;pilot.position.z-=9.7;pilot.rotation.copy(hull.rotation);pilot.rotation.z*=.68;pilot.rotation.x*=.8;
 pilot.visible=!external;hull.visible=external;gear.forEach((g,i)=>{const amount=sm(t,81+i*.16,85+i*.16);g.visible=amount>.01;g.scale.set(1,Math.max(.001,amount),1);});
 const energy=sm(t,18,31)*(1-sm(t,39,52));updatePlasma(t,energy);updateWorld(t,hull.position);glow.intensity=23*energy;ambient.intensity=.89+.5*sm(t,41,73);sun.intensity=2.1-.68*sm(t,39,70);
 if(external){rig.position.copy(hull.position).add(ext);tmp.copy(hull.position).add(aim);pose.position.copy(rig.position);pose.up.copy(up);pose.lookAt(tmp);rig.quaternion.copy(pose.quaternion);rig.rotateY(Math.PI);}
 else{pilot.updateMatrixWorld(true);rig.position.copy(eye).applyMatrix4(pilot.matrixWorld);rig.quaternion.copy(pilot.quaternion);rig.rotateX(-.115);}
 if(!renderer.xr.isPresenting){camera.position.set(0,0,0);camera.rotation.set(xa,ya,0,'YXZ');}
 if(audio&&amp){amp.gain.setTargetAtTime(enabled&&playing?.035+.1*energy+.065*sm(t,52,84):0,audio.currentTime,.12);filter.frequency.setTargetAtTime(190+energy*650+sm(t,51,78)*280,audio.currentTime,.18);}
 const key=Math.floor(t*5)+'/'+playing;if(key!==displayKey){displayKey=key;const stage=stages.findLast(x=>t>=x[0]);const a=altitude>=1000?decimal.format(altitude/1000)+' km':number.format(altitude)+' m',s=number.format(velocity)+' km/h';if($('phase').textContent!==stage[1])$('phase').textContent=stage[1];$('alt').textContent=a;$('speed').textContent=s;$('seek').value=String(t/D*100);$('time').textContent=('0'+Math.floor(t/60)).slice(-2)+':'+('0'+Math.floor(t%60)).slice(-2);drawDisplays(t,a,s,stage[2]);}
 renderer.render(scene,camera);
}
renderer.setAnimationLoop(frame);$('start').disabled=false;vrProbe();
