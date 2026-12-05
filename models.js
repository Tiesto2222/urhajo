import {Geo,axisX,axisY,axisZ,identity,point,add,sub,norm} from './engine.js';
const W=[1,1,1],warm=[.72,.69,.60],tan=[.55,.50,.40],steel=[.57,.61,.62],dark=[.092,.106,.114],soft=[.052,.09,.13],blue=[.19,.47,.69],amber=[.99,.63,.24],cream=[.88,.85,.68];
const tile=(i)=>{const u=(i%3)/3,v=Math.floor(i/3)/2;return [u+.006,v+.009,u+1/3-.006,v+.5-.009]};
export function cabin(){const g=new Geo();const pane=(x,y,z,w,h,i,a=0)=>g.box(x,y,z,w,h,.043,'panels',W,axisX(a),tile(i));
 g.box(0,.01,.27,4.52,.13,5.55,'metal',[.58,.65,.71]);g.box(0,2.69,.2,4.39,.14,5.53,'plain',tan);g.box(0,1.34,3.01,4.37,2.64,.15,'plain',warm);
 g.box(0,1.39,2.91,.73,1.99,.10,'metal',W);g.bar([-.36,.4,2.8],[-.36,2.43,2.8],.07,.05,'plain',steel);
 for(const s of [-1,1]){
  g.box(s*2.18,.58,.24,.14,1.19,5.41,'plain',tan);g.box(s*2.18,2.53,.24,.17,.35,5.41,'plain',warm);g.box(s*2.18,1.73,1.26,.15,1.45,3.39,'plain',warm);g.box(s*2.14,1.76,-1.98,.14,1.50,.66,'plain',tan);
  for(let j=0;j<7;j++){const z=.06+j*.40;g.box(s*2.088,1.11,z,.016,.076,.124,'plain',blue);g.box(s*2.09,2.36,z,.018,.062,.123,'plain',blue);g.box(s*2.094,1.96,z,.020,.064,.11,'plain',blue)}
  g.box(s*1.89,.83,.09,.47,.53,4.40,'plain',tan);for(let j=0;j<6;j++)g.box(s*1.89,1.112,-1.75+j*.67,.43,.045,.58,'panels',W,identity(),tile(j));
  g.box(s*1.33,.46,-2.205,1.19,.91,.34,'metal',W);
  for(let i=0;i<5;i++){g.box(s*(.55+i*.31),2.33,-2.106,.266,.21,.091,'panels',W,identity(),tile(i));g.box(s*(.57+i*.30),2.48,.44,.28,.033,.145,'plain',cream)}
  const x=s*.975;
  g.box(x,.45,1.13,.77,.31,.74,'plain',dark);g.box(x,.67,1.04,.78,.18,.79,'seat',W);
  g.box(x,1.22,1.38,.79,.96,.16,'plain',dark,axisX(-.11));g.box(x,1.22,1.255,.71,.89,.16,'seat',W,axisX(-.11));g.box(x,1.88,1.45,.64,.34,.22,'seat',[.74,.81,.89],axisX(-.11));
  for(const k of [-1,1]){
   g.bar([x+k*.36,.21,1.56],[x+k*.36,2.00,1.52],.036,.05,'plain',[.45,.43,.34]);g.bar([x+k*.26,.70,.90],[x+k*.25,1.65,1.20],.05,.014,'plain',tan);
   g.bar([x+k*.31,.91,1.03],[x+k*.31,.91,.47],.09,.075,'metal',W);g.box(x+k*.24,1.28,1.477,.123,.14,.024,'plain',steel);g.box(x+k*.24,1.55,1.505,.12,.17,.019,'plain',[.64,.66,.59]);g.box(x+k*.21,1.87,1.561,.12,.14,.01,'plain',[.61,.64,.58]);
  }
  g.box(x,1.03,1.476,.44,.11,.015,'label',[1,.95,.76],identity(),[0,.66,1,1]);
  g.bar([x,.69,-1.40],[x,.98,-1.31],.084,.082,'plain',steel);g.box(x,.995,-1.30,.15,.062,.086,'plain',dark);for(let j=0;j<4;j++)g.box(x,.67+j*.027,-1.4+j*.007,.23-j*.019,.017,.19-j*.013,'plain',j%2?dark:tan);
  for(let i=0;i<4;i++){const z=-1.38+i*.63;g.box(s*1.73,2.46,z,.56,.052,.57,'panels',[.83,.91,1.04],axisZ(s*.39),tile(i+(s+1)));}
  g.box(s*1.09,2.52,-.88,.25,.081,.22,'plain',dark);g.box(s*1.09,2.472,-.88,.159,.035,.126,'lamp',[1,.84,.53]);
 }
 const lower=[[-2.08,1.40,-1.87],[-1.42,1.42,-2.16],[-.75,1.43,-2.30],[0,1.43,-2.34],[.75,1.43,-2.30],[1.42,1.42,-2.16],[2.08,1.40,-1.87]];
 const upper=[[-2.12,2.21,-1.67],[-1.42,2.25,-1.94],[-.73,2.24,-2.06],[0,2.23,-2.11],[.73,2.24,-2.06],[1.42,2.25,-1.94],[2.12,2.21,-1.67]];
 for(let j=0;j<7;j++){g.bar(lower[j],upper[j],j===3?.083:.063,.13,'plain',dark);if(j<6){g.bar(lower[j],lower[j+1],.11,.16,'plain',steel);g.bar(upper[j],upper[j+1],.105,.18,'plain',dark)}}
 g.box(0,.42,-2.28,4.14,.86,.27,'metal',[.87,.82,.71]);g.box(0,2.50,-2.06,4.06,.31,.23,'plain',warm);
 g.box(0,1.095,-2.03,3.58,.649,.23,'metal',[1.28,1.19,1.03],axisX(-.14));g.box(0,1.419,-2.116,3.72,.10,.43,'plain',[.43,.47,.46]);
 g.box(0,2.347,-2.112,3.30,.218,.153,'plain',tan);g.box(0,2.36,-2.018,.388,.133,.029,'label',W,identity(),[0,0,1,.33]);
 const screen=(x,y,z,w,h,id)=>{g.box(x,y,z,w+.077,h+.069,.058,'plain',dark);g.box(x,y,z+.035,w,h,.004,'display',W,identity(),tile(id));for(let j=0;j<7;j++)g.box(x-w*.46+j*w*.15,y-h*.55,z+.036,.018,.013,.012,'plain',cream)};
 [[-1.42,1.10,0],[-1.00,1.10,1],[-.56,1.22,2],[-.56,.95,3],[0,1.10,4],[.56,1.22,4],[.56,.95,5],[1.00,1.10,1],[1.42,1.10,3]].forEach(([x,y,i])=>screen(x,y,-1.875,.31,.209,i));
 for(let i=0;i<9;i++){g.box(-1.57+i*.392,.822,-1.88,.304,.104,.052,'panels',W,identity(),tile(i%6))}
 for(let i=0;i<8;i++){const z=-1.44+i*.43,x=i%2?.28:-.28;g.box(x,2.574,z,.515,.035,.396,'panels',[.98,.98,.92],identity(),tile(i%6));g.bar([x-.25,2.545,z-.19],[x+.25,2.545,z-.19],.021,.021,'plain',steel)}
 for(const s of [-1,1])for(let i=0;i<6;i++){
  const z=-1.60+i*.54;
  g.box(s*.84,2.574,z,.45,.070,.49,'panels',[.93,.89,.82],axisZ(s*.13),tile((i+2)%6));
  g.box(s*1.25,2.551,z,.34,.066,.49,'panels',W,axisZ(s*.20),tile((i+4)%6));
  g.bar([s*1.45,2.54,z-.245],[s*1.45,2.54,z+.245],.027,.023,'plain',steel);
  for(let j=0;j<3;j++){g.box(s*(.16+j*.075),2.529,z+.091,.029,.028,.044,'plain',j===0?[.68,.17,.073]:cream);}
 }
 for(let i=0;i<4;i++)g.box(0,2.563,-1.10+i*.65,1.16,.038,.057,'plain',steel);
 g.box(0,.46,.54,.73,.60,2.79,'plain',tan);g.box(0,.82,-.509,.68,.295,.82,'metal',[1.29,1.20,1.02],axisX(.20));
 for(let j=0;j<6;j++){const z=-.60+j*.402;g.box(0,.784-(j*.008),z,.644,.043,.363,'panels',W,identity(),tile(j));}
 for(const s of [-1,1])g.bar([s*.36,.832,-.77],[s*.36,.781,1.55],.040,.038,'plain',steel);
 for(let j=0;j<13;j++){const x=((j%5)-2)*.083;g.box(x,.827,.54+Math.floor(j/5)*.084,.038,.030,.049,'plain',j%4===0?[.68,.17,.073]:cream)}
 return g;
}
export function shuttle(){const g=new Geo(),gear=new Geo(),plasma=new Geo(),glass=[.09,.18,.25],black=[.062,.07,.08],white=[.93,.94,.96];
 const rings=[[-17,.12,.14,-.38],[-16.65,.83,.54,-.27],[-15.72,1.47,1.03,-.13],[-14,1.94,1.45,.10],[-12.25,2.26,1.75,.43],[-10,2.36,2.16,.64],[-7.6,2.50,2.05,.44],[-5,2.58,1.75,.13],[1,2.64,1.71,.12],[8.6,2.65,1.83,.12],[12.4,2.78,1.82,.16],[14.5,2.72,1.65,.13],[15.2,2.18,1.33,.16],[15.4,.01,.01,.16]];
 const K=40,ring=(r,a)=>[r[1]*Math.cos(a),r[3]+r[2]*Math.sin(a),r[0]];for(let j=0;j<rings.length-1;j++)for(let i=0;i<K;i++){const a=i/K*Math.PI*2,b=(i+1)/K*Math.PI*2,A=rings[j],B=rings[j+1],tx=i/K,ty=(A[0]+17)/14,TY=(B[0]+17)/14,TX=(i+1)/K;const m=i>=K/2||j<3?'tiles':'blanket';const c=m==='tiles'?[.81,.85,.88]:white;const z=[ring(A,a),ring(A,b),ring(B,b),ring(B,a)];let n=(a)=>[Math.cos(a),Math.sin(a),0];g.tri(z[0],z[1],z[2],m,c,[[tx*2,ty],[TX*2,ty],[TX*2,TY]],[n(a),n(b),n(b)]);g.tri(z[0],z[2],z[3],m,c,[[tx*2,ty],[TX*2,TY],[tx*2,TY]],[n(a),n(b),n(a)]);}
 function slab(a,n){const b=a.map(p=>sub(p,n));const uv=p=>[p[0]/7+p[1]/8,p[2]/12];for(let i=1;i<a.length-1;i++){g.tri(a[0],a[i],a[i+1],'blanket',white,[uv(a[0]),uv(a[i]),uv(a[i+1])]);g.tri(b[0],b[i+1],b[i],'tiles',W,[uv(b[0]),uv(b[i+1]),uv(b[i])]);}a.forEach((v,i)=>{const k=(i+1)%a.length;g.face(v,b[i],b[k],a[k],'tiles',W)});}
 for(const s of [-1,1]){
  slab([[2.04,-.33,-11],[4.12,-.45,-4.75],[11.54,-.75,7.53],[11.65,-.78,10.36],[7.38,-.50,13.43],[2.2,-.33,13.65]].map(([x,y,z])=>[x*s,y,z]),[0,.33,0]);
  g.bar([2.04*s,-.38,-11],[4.12*s,-.50,-4.75],.22,.28,'tiles',W);g.bar([4.12*s,-.50,-4.75],[11.54*s,-.81,7.53],.22,.27,'tiles',W);
  for(let j=0;j<12;j++)for(let i=0;i<24;i++){const pp=(i,j)=>{const a=i/24*Math.PI*2,b=j/12*Math.PI,r=Math.sin(b);return [s*2.0+1.05*r*Math.cos(a),1.0+.87*r*Math.sin(a),12.2-3.68*Math.cos(b)]};g.face(pp(i,j),pp(i+1,j),pp(i+1,j+1),pp(i,j+1),'blanket',white,[i/24,j/12,(i+1)/24,(j+1)/12]);}
  g.face([s*4.1,-.402,9.33],[s*9.3,-.531,9.33],[s*9.3,-.525,8.48],[s*4.1,-.395,8.48],'decal',W,s<0?[1,0,0,.49]:[0,.51,1,1]);
 }
 slab([[.22,1.18,7.48],[.22,8.0,12.58],[.22,7.85,15.92],[.22,1.43,15.83]],[.44,0,0]);
 for(const [x,y,z,r] of [[-1.46,-.48,15.15,1.1],[1.46,-.48,15.15,1.1],[0,.99,15.59,1.03],[-2.20,1.0,15.52,.37],[2.20,1.0,15.52,.37]])g.disk([x,y,z],r,2.08*r,2,'metal',[.70,.70,.69],black);
 const rs=(z)=>{let j=0;while(rings[j+1][0]<z)j++;const a=rings[j],b=rings[j+1],d=(z-a[0])/(b[0]-a[0]);return a.map((k,i)=>k+(b[i]-k)*d)};
 for(let i=0;i<6;i++)for(let layer=0;layer<2;layer++){const a=.33+i*.414+layer*.025,b=a+.33-layer*.05,z0=-13.92+.83*Math.abs(i-2.5)+layer*.135,z1=z0+1.50-layer*.27;const p=(z,a)=>{const A=rs(z);const d=.119+layer*.034;A[1]+=d;A[2]+=d;return ring(A,a)};g.face(p(z0,a),p(z0,b),p(z1,b+.05),p(z1,a+.05),'plain',layer?glass:black);}
 for(const [x,z,r] of [[-3.54,5.85,.64],[3.54,5.85,.64],[0,-11.65,.50]]){gear.bar([x,-.90,z],[x,-2.46,z],.19,.25,'plain',steel);gear.box(x,-1.31,z,.88,.12,1.46,'tiles',W,axisZ(x<0?-1:1));for(const a of [-.235,.235]){gear.disk([x+a,-2.43,z],r,.29,0,'plain',black);gear.disk([x+a+Math.sign(a)*.151,-2.43,z],r*.53,.018,0,'plain',steel);}}
 for(let j=0;j<18;j++)for(let i=0;i<30;i++){const p=(i,j)=>{const s=j/18,a=i/30*6.283,w=.51+Math.sqrt(s)*13;return [Math.cos(a)*w,-.15+Math.sin(a)*(.25+Math.pow(s,.68)*6.7),-20+s*54]};plasma.face(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),'plasma',W,[i/30,1-(j+1)/18,(i+1)/30,1-j/18]);}
 const wind=new Geo();wind.face([-7,-1,-5],[7,-1,-5],[7,6,-5],[-7,6,-5],'plasma',W,[0,0,1,1]);return {g,gear,plasma,wind};
}
export function airfield(){const g=new Geo(),shadow=new Geo(),a=[.28,.30,.325],b=[.38,.40,.42],w=[.88,.9,.91];
 g.box(0,-.045,-1550,103,.076,3100,'plain',b);g.box(0,-.008,-1535,91,.070,3070,'plain',a);g.box(-180,-.020,-1500,28,.045,2680,'plain',a);for(let i=0;i<6;i++){g.box(-110,-.02,-650-i*388,146,.044,17,'plain',a);}
 for(let i=0;i<8;i++){const x=-230-(i%3)*51,z=-1230-Math.floor(i/3)*290;g.box(x,5,z,35,10,42,'plain',[.50,.52,.52]);g.box(x,10.2,z,36,.42,43,'plain',b);g.box(x,4,z+21.05,26,8,.09,'plain',[.33,.36,.38]);}
 for(let z=-49;z>=-3010;z-=49)g.box(0,.035,z,1.0,.008,23,'plain',w);for(const s of [-1,1]){g.box(s*44.2,.036,-1535,.56,.009,3058,'plain',w);for(let z=-9;z>=-3040;z-=43)g.box(s*45.9,.065,z,.49,.10,.56,'lamp',[.69,.88,1]);for(let i=0;i<6;i++)g.box(s*(5+i*5.45),.038,-20,2.1,.015,25,'plain',w);g.box(s*14,.040,-303,4.1,.016,35,'plain',w);}
 for(let x=-42;x<=42;x+=5.25)g.box(x,.061,-1,.77,.082,.66,'lamp',[.31,1,.73]);for(let z=29;z<940;z+=26){g.box(0,.047,z,1.1,.083,1.0,'lamp',[.72,.86,1]);if(z<300)for(const x of [-7,7])g.box(x,.045,z,.95,.078,.9,'lamp',[.72,.86,1]);}
 const num=[[0,1,0,0,1,1,1],[0,0,0,0,1,0,0],[0,1,0,0,1,1,1],[0,0,0,0,0,0,1],[0,1,0,0,1,1,1]];num.forEach((row,j)=>row.forEach((val,i)=>{if(val)g.box((i-3)*2.35,.043,-55-j*3.1,2.37,.011,3.13,'plain',w)}));
 shadow.face([-22,.061,22],[22,.061,22],[22,.061,-22],[-22,.061,-22],'shadow',W);return {g,shadow};
}
