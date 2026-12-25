import * as THREE from 'three';import{makeChar,REST}from'./chars.js';
import{RoundedBoxGeometry}from'three/examples/jsm/geometries/RoundedBoxGeometry.js';import{RoomEnvironment}from'three/examples/jsm/environments/RoomEnvironment.js';import{GLTFExporter}from'three/examples/jsm/exporters/GLTFExporter.js';
const W=1080,H=1920,PI=Math.PI,out=document.getElementById('c'),g=out.getContext('2d');out.width=W;out.height=H;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.2;
const S=new THREE.Scene();S.background=new THREE.Color('#20242c');S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
const cam=new THREE.PerspectiveCamera(36,W/H,.1,60);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},lerp=(a,b,k)=>a+(b-a)*k,back=x=>{x=clamp(x);return 1+2.9*(x-1)**3+1.9*(x-1)**2},v=(x,y,z)=>new THREE.Vector3(x,y,z),sin=Math.sin;
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.7,...o});
const grp=()=>{const o=new THREE.Group();S.add(o);return o};
function box(p,w,h,d,m,x,y,z,r=.03,cs=true){const o=new THREE.Mesh(r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.01,h/2.01,d/2.01)):new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cs;o.receiveShadow=true;p.add(o);return o}
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const rnd=(i=>()=>{i=(i*16807)%2147483647;return i/2147483647})(5);
// ---------- cabin: x ±2.1, z -1.7..1.6, y 0..4.7
const cab=grp(),front=grp(),hall=grp(),inFront=grp();
const metal=mat('#b9a98c',{metalness:.35,roughness:.42}),dark=mat('#5e5546',{metalness:.4,roughness:.4}),steel=mat('#c9ced6',{metalness:.55,roughness:.3});
box(cab,4.4,.2,3.4,new THREE.MeshStandardMaterial({roughness:.35,map:tex(512,512,(x)=>{x.fillStyle='#75685a';x.fillRect(0,0,512,512);for(let i=0;i<2600;i++){x.fillStyle=['#85786a','#665a4d','#998b7a'][i%3];x.fillRect(rnd()*512,rnd()*512,3,3)}x.strokeStyle='#d6b36a';x.lineWidth=9;x.strokeRect(34,34,444,444)})}),0,-.1,-.05,0,false);
const wallM=new THREE.MeshStandardMaterial({color:'#8f8068',roughness:.5,metalness:.15});box(cab,4.4,4.9,.1,wallM,0,2.4,-1.75,0,false);
for(let i=0;i<3;i++)for(const[y,h]of[[.72,1.2],[3.05,2.9]])box(cab,1.36,h,.07,metal,-1.41+i*1.41,y,-1.68,.03,false);
for(const s of[-1,1]){box(cab,.1,4.9,3.4,wallM,s*2.15,2.4,-.05,0,false);for(let i=0;i<2;i++)for(const[y,h]of[[.72,1.2],[3.05,2.9]])box(cab,.07,h,1.5,metal,s*2.09,y,-.87+i*1.58,.03,false);const c=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,2.9,14),steel);c.rotation.x=PI/2;c.position.set(s*1.96,1.46,-.05);cab.add(c)}
{const c=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,3.8,14),steel);c.rotation.z=PI/2;c.position.set(0,1.46,-1.56);cab.add(c)}
box(cab,4.4,.1,3.4,mat('#e9e2d2'),0,4.85,-.05,0,false);const lampM=new THREE.MeshBasicMaterial({color:'#fff6dc'});box(cab,2.6,.05,.5,lampM,0,4.78,-.9,.02,false);box(cab,2.6,.05,.5,lampM,0,4.78,.5,.02,false);
const poster=(p,w,h,x,y,z,ry,f)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex(600,Math.round(600*h/w),f),roughness:.6}));m.position.set(x,y,z);m.rotation.y=ry;p.add(m)};
poster(cab,.98,1.25,1.41,3.05,-1.63,0,(x,w,h)=>{x.fillStyle='#fdf6df';x.fillRect(0,0,w,h);x.fillStyle='#2b7a4b';x.fillRect(0,0,w,150);x.textAlign='center';x.fillStyle='#fff';x.font='92px BH';x.fillText('매너 엘리베이터',w/2,108);x.fillStyle='#8dbb4a';x.beginPath();x.arc(290,360,80,0,7);x.arc(370,330,66,0,7);x.arc(230,320,58,0,7);x.fill();x.strokeStyle='#d62828';x.lineWidth=26;x.beginPath();x.arc(300,350,150,0,7);x.moveTo(194,244);x.lineTo(406,456);x.stroke();x.fillStyle='#222';x.font='70px BH';x.fillText('냄새 금지',w/2,610);x.font='800 34px NS';x.fillText('NO SMELLS PLEASE',w/2,675)});
// button panel on right wall
{box(cab,.05,1.5,.55,dark,2.03,2.2,.95,.03,false);for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.03,16),i==0?new THREE.MeshBasicMaterial({color:'#ffb347'}):steel);b.rotation.z=PI/2;b.position.set(1.99,1.65+(i>>1)*.18,.84+(i%2)*.22);cab.add(b)}}
// front wall + doors (z 1.7)
const fm=mat('#a99a80',{roughness:.5,metalness:.2});box(front,1.1,8,.22,fm,-1.95,3.2,1.78,.02,false);box(front,1.1,8,.22,fm,1.95,3.2,1.78,.02,false);box(front,3,3.6,.22,fm,0,5.7,1.78,.02,false);
for(const s of[-1,1])box(front,.1,3.95,.3,dark,s*1.42,1.95,1.8,.02,false);box(front,2.94,.1,.3,dark,0,3.92,1.8,.02,false);
const doorM=mat('#c3c9d2',{metalness:.6,roughness:.32});const dL=box(front,1.4,3.88,.09,doorM,-.7,1.94,1.76,.03),dR=box(front,1.4,3.88,.09,doorM,.7,1.94,1.76,.03);
for(const d of[dL,dR])for(let i=0;i<3;i++)box(d,1.1,1.1,.03,mat('#b0b7c2',{metalness:.6,roughness:.4}),0,-1.25+i*1.25,.045,.02,false);
// header board framing the cabin for shots through the doorway
box(inFront,9,4,.2,fm,0,6.85,1.8,0,false);for(const s of[-1,1])box(inFront,3,9,.2,fm,s*3.62,3,1.8,0,false);
box(hall,14,.2,8,mat('#cfc8ba',{roughness:.45}),0,-.1,5.75,0,false);
const hw=grp();box(hw,14,7,.2,mat('#7fa6b8'),0,3.4,7.2,0,false);box(hw,14,.9,.24,mat('#5b8296'),0,.45,7.15,0,false);
poster(hw,1.5,1.9,-1.9,3,7.08,PI,(x,w,h)=>{x.fillStyle='#ffd34d';x.fillRect(0,0,w,h);x.textAlign='center';x.fillStyle='#d13b2b';x.font='150px BH';x.fillText('야근',w/2,280);x.fillStyle='#222';x.font='84px BH';x.fillText('우리의 자랑',w/2,420);x.font='800 36px NS';x.fillText('OVERTIME: OUR PRIDE',w/2,520)});
{const p=new THREE.Group();p.position.set(2.1,0,6.5);hw.add(p);box(p,.6,.65,.6,mat('#c76f4b'),0,.33,0,.08);for(let i=0;i<9;i++){const l=box(p,.16,1.3,.05,mat('#4d8f4a'),sin(i*2.4)*.2,1.15,Math.cos(i*2.4)*.2,.02);l.rotation.set(Math.cos(i*2.4)*.35,0,-sin(i*2.4)*.35)}}
// up/down call lamp outside
box(front,.22,.5,.05,dark,1.95,2.1,1.92,.03,false);const cl1=new THREE.Mesh(new THREE.CircleGeometry(.06,20),new THREE.MeshBasicMaterial({color:'#ff9f43'}));cl1.position.set(1.95,2.1,1.95);front.add(cl1);
// ---------- cast
const A=makeChar('khoai'),B=makeChar('boss'),C=makeChar('mina');for(const c of[A,B,C])S.add(c.K);
// ---------- gas
const puffT=tex(256,256,(x)=>{const q=x.createRadialGradient(128,128,8,128,128,126);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.55,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,256,256)});
const puffs=Array.from({length:46},(_,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puffT,color:['#9fc53b','#b9d653','#86ad33'][i%3],transparent:true,depthWrite:false,opacity:0}));s.userData=[rnd(),rnd(),rnd(),rnd()];S.add(s);return s});
// burst: t since start; haze: ambient 0..1
function gas(t,o,burst,haze,dir=[-1,0]){puffs.forEach((s,i)=>{const[a,b,c,d]=s.userData;let op=0;if(burst&&i<30){const q=t-a*burst;if(q>0){const e=1-Math.exp(-q*1.6);s.position.set(o.x+dir[0]*e*(.5+1.1*b)+(c-.5)*1.3*e,o.y+e*(d*1.9-.35)+q*.05,o.z+dir[1]*e*(.4+b)+(b-.5)*1.1*e);const z=.35+1.25*e;s.scale.set(z,z,1);op=.62*Math.min(1,q*8)*Math.exp(-q*.28)}}
 else if(haze&&(i>=30||!burst)){s.position.set((a-.5)*3.6+.2*sin(t*.5+i),.4+b*3.2+.15*sin(t*.7+i*2),-1.2+c*2.2);const z=1.3+d*1.2;s.scale.set(z,z,1);op=.17*haze}s.material.opacity=op;s.visible=op>.004})}
// ---------- lights
const hemi=new THREE.HemisphereLight('#fff3dc','#7b6a58',1);S.add(hemi);const key=new THREE.DirectionalLight('#fff0d6',1.7);key.position.set(-2.2,7.5,7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:5,bottom:-3,far:20});key.shadow.normalBias=.025;key.shadow.bias=-.0004;S.add(key);
const rear=new THREE.DirectionalLight('#dbe8ff',0);rear.position.set(1.5,5,-6);S.add(rear);
// ---------- 2D
function rr(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function led(txt,arrow,t,red){rr(350,150,380,150,26,'#0d0f12');g.lineWidth=7;g.strokeStyle='#4a4f59';g.stroke();const c=red?'#ff3b30':'#ff9d2e';g.fillStyle=c;g.shadowColor=c;g.shadowBlur=26;g.textAlign='center';g.font=(txt.length>2?88:112)+'px BH';g.fillText(txt,arrow?600:540,txt.length>2?257:266);if(arrow){const o=(t*1.6%1)*20-8;g.beginPath();g.moveTo(415,205+o);g.lineTo(495,205+o);g.lineTo(455,257+o);g.fill()}g.shadowBlur=0}
function cap(t,a,b,ko,en,o={}){if(t<a||t>=b)return;const s=a==0?1:back((t-a)/.2),y=o.y??1465,z=o.size??104;g.save();g.translate(530,y);g.scale(s,s);if(o.jit)g.translate(sin(t*90)*o.jit,Math.cos(t*77)*o.jit);g.textAlign='center';g.lineJoin='round';g.font=z+'px BH';g.lineWidth=z*.22;g.strokeStyle='#15121c';const L=ko.split('\n');L.forEach((l,i)=>{const Y=i*z*1.08;g.strokeText(l,0,Y);g.fillStyle=o.col??(i%2?'#ffe14d':'#fff');g.fillText(l,0,Y)});if(en){const Y=(L.length-1)*z*1.08+68;g.font='800 44px NS';g.lineWidth=13;g.strokeText(en,0,Y);g.fillStyle='#dfe6f2';g.fillText(en,0,Y)}g.restore()}
function say(t,a,b,ko,en,x,y,tx,ty,o={}){if(t<a||t>=b)return;const s=back((t-a)/.22);g.save();g.translate(tx,ty);g.scale(s,s);g.translate(-tx,-ty);g.font=(o.size||74)+'px BH';const w1=g.measureText(ko).width;g.font='800 38px NS';const w=Math.max(w1,g.measureText(en).width)+84,h=190;const X=clamp(x-w/2,36,W-36-w);g.fillStyle='#fff';g.strokeStyle='#15121c';g.lineWidth=9;g.beginPath();g.roundRect(X,y,w,h,56);g.stroke();g.beginPath();g.moveTo(tx-6,ty);g.lineTo(x-36,y+h-10);g.lineTo(x+36,y+h-10);g.closePath();g.stroke();g.fill();g.beginPath();g.roundRect(X,y,w,h,56);g.fill();g.textAlign='center';g.fillStyle=o.col||'#15121c';g.font=(o.size||74)+'px BH';g.fillText(ko,X+w/2,y+98);g.fillStyle='#667';g.font='800 38px NS';g.fillText(en,X+w/2,y+153);g.restore()}
function sfx(t,a,b,txt,x,y,z,rot,col,wob=1){if(t<a||t>=b)return;g.save();g.translate(x,y);g.rotate(rot+sin(t*31)*.02*wob);const s=back((t-a)/.18)*(1+.04*sin(t*40)*wob);g.scale(s,s);g.textAlign='center';g.lineJoin='round';g.font=z+'px BH';g.lineWidth=z*.24;g.strokeStyle='#15121c';g.strokeText(txt,0,0);g.fillStyle=col;g.fillText(txt,0,0);g.restore()}
function lines(t){g.strokeStyle='rgba(255,255,255,.8)';for(let i=0;i<44;i++){const a=i/44*PI*2+Math.floor(t*14)*.07,r=700+((i*37)%7)*45;g.lineWidth=6+(i%4)*4;g.beginPath();g.moveTo(540+Math.cos(a)*r,960+sin(a)*r*1.25);g.lineTo(540+Math.cos(a)*1500,960+sin(a)*1875);g.stroke()}}
const DUR=60;
const walk=(c,p)=>{const s=sin(p);c.J.leg_L.rotation.x=s*.5;c.J.leg_R.rotation.x=-s*.5;c.J.shin_L.rotation.x=Math.max(0,-s)*.6;c.J.shin_R.rotation.x=Math.max(0,s)*.6;c.J.arm_L.rotation.x=-s*.35;c.J.arm_R.rotation.x=s*.35;c.K.position.y+=Math.abs(Math.cos(p))*.05};
function draw(t){
 for(const c of[A,B,C]){c.J.reset();c.J.grey(0);c.K.rotation.set(0,0,0);c.K.scale.set(1,1,1);c.K.visible=false;c.f={...REST[c.J.kind]}}
 for(const o of cab.children)if(o.position.z<-1.5)o.visible=!(t>=19&&t<23.4);
 // idle breathing, blinks
 A.K.position.set(0,0,0);B.K.position.set(-1.12,0,.1);C.K.position.set(1.12,0,.1);A.K.visible=true;
 for(const[c,o]of[[A,0],[B,1.3],[C,2.1]])c.J.body.scale.y=1+.008*sin(t*2.6+o);
 cab.visible=true;front.visible=false;hall.visible=true;hw.visible=false;inFront.visible=true;let door=0,cp=v(0,2.3,9.6),ct=v(0,2.1,0),roll=0,shake=0,dy=60,red=0,dim=0,floor='20',arrow=true,ledRed=false,hud=true,view=1;let gs=null;rear.intensity=0;S.environmentIntensity=.32;
 const a=A.J,af=A.f,bk=sin(t*1.7)>.985;
 const others=()=>{B.K.visible=C.K.visible=true};
 const cu=(x,y,z,d,o=.25)=>{cp=v(x+o,y+.05,z+d);ct=v(x,y,z)};
 const holdBelly=()=>{a.arm_L.rotation.set(-.55,0,.12);a.arm_R.rotation.set(-.55,0,-.12);a.forearm_L.rotation.set(-1.0,0,.75);a.forearm_R.rotation.set(-1.0,0,-.75)};
 const N=(x,b,c)=>ss(b,c,x);
 if(t<3.6){ // hook
  holdBelly();const r=sin(t*34)*.02*(t%1.3<.7);a.body.rotation.set(.12,0,r);a.head.rotation.z=-r*2;A.f={oL:1.1,oR:1.05,px:sin(t*2.4)*.35,py:.05,ps:.7,mouth:'wavy',mo:t,brow:30,ang:14,sweat:t*.7,big:1.05,derp:0,red:.6};
  const z=t/3.6;cp=v(.35,2.25,lerp(6.2,5.2,z));ct=v(0,2.0,0);dy=20;floor=t<1.8?'20':'19';
 }else if(t<6.6){const q=t-3.6;holdBelly();const l=q<1?ss(0,.25,q):q<2?1-2*ss(1,1.25,q):-1+ss(2.2,2.45,q);a.head.rotation.y=l*.95;A.f={oL:1,oR:1,px:l*.6,py:0,ps:.85,mouth:'flat',brow:12,sweat:t*.7,derp:0,red:.5};cp=v(0,2.2,9.4);ct=v(0,2.0,0);floor=q<1.5?'19':'18';
 }else if(t<8.2){const q=t-6.6;A.f={oL:.6,oR:.55,px:0,py:0,ps:1,mouth:'smirk',brow:-6+22*Math.abs(sin(q*7)),ang:10,derp:.1};a.head.rotation.z=-.1;a.head.rotation.y=.12;cu(0,2.42,0,lerp(4.6,3.9,q/1.6));dy=60;floor='18';hud=true;
 }else if(t<12.4){const q=t-8.2,k=back(q/.35),p=q>.6&&q<3.4;const e=p?1:0;A.K.rotation.y=-.75;a.leg_L.rotation.z=-.0;a.leg_R.rotation.set(-.55*k,0,.5*k);a.shin_R.rotation.x=.75*k;a.body.rotation.set(.26*k,0,-.3*k);a.hips.rotation.z=.12*k;a.arm_L.rotation.set(.3,0,-.75*k);a.arm_R.rotation.set(-.3,0,.95*k);a.forearm_L.rotation.x=-.8*k;a.forearm_R.rotation.x=-.9*k;
  if(e){A.K.position.x=sin(t*95)*.02;A.K.position.y=Math.abs(sin(t*61))*.05}
  A.f=q<.6?{oL:.04,oR:.04,px:0,py:0,ps:1,mouth:'wavy',mo:0,brow:-15,ang:-16,red:.9}:p?{oL:.04,oR:1.15,px:0,py:-.3,ps:.6,mouth:'scream',mo:.4+.5*sin(t*40),brow:30,ang:-6,red:1,derp:0}:{oL:.03,oR:.03,px:0,py:0,ps:1,mouth:'bliss',brow:35};
  cp=v(-.5,2.0,lerp(8.8,8.0,q/4.2));ct=v(-.15,1.85,0);shake=e*.055;gs=[q-.6,v(-.1,1.25,-.35),2.7,0,[-.75,-.25]];floor=q<2?'17':'16';
 }else if(t<14.6){const q=t-12.4;A.K.position.y=.18+.09*sin(q*3);a.head.rotation.x=-.22;a.head.rotation.z=sin(q*2.2)*.1;a.arm_L.rotation.z=-1.0-.12*sin(q*3);a.arm_R.rotation.z=1.0+.12*sin(q*3);a.leg_L.rotation.z=-.08;a.leg_R.rotation.z=.08;A.f={oL:.03,oR:.03,px:0,py:0,ps:1,mouth:'bliss',brow:38,red:.65};cp=v(.2,1.9,7.6);ct=v(0,2.2,0);gs=[t,v(0,0,0),0,1.5];floor='16';
 }else if(t<16.4){const q=t-14.6,p=back((q-.35)/.2)*(q>.35);A.f={oL:p?1.25:.03,oR:p?1.25:.03,px:0,py:q>.8?-.6:0,ps:lerp(1,.32,p),mouth:q>.35?'o':'bliss',mo:0,brow:q>.35?80:38,big:1+.15*p,derp:0};cu(0,2.42,0,lerp(4.3,3.7,ss(.35,.6,q)),.1);gs=[t,v(0,0,0),0,1];floor='15';arrow=false;dy=60;shake=q<.12?.07:0;
 }else if(t<19){const q=t-16.4,s=sin(t*44);A.K.rotation.y=sin(q*5)*.75;a.arm_L.rotation.set(-1.15+s*.6,0,.1);a.arm_R.rotation.set(-1.15-s*.6,0,-.1);a.forearm_L.rotation.x=-.5-s*.4;a.forearm_R.rotation.x=-.5+s*.4;walk({J:{leg_L:a.leg_L,leg_R:a.leg_R,shin_L:a.shin_L,shin_R:a.shin_R,arm_L:{rotation:{}},arm_R:{rotation:{}}},K:A.K},t*22);A.f={oL:1.2,oR:1.2,px:sin(t*11)*.5,py:0,ps:.45,mouth:'o',mo:1+sin(t*30),brow:60,ang:20,sweat:t*1.5,big:1.1,derp:0,red:1};cp=v(0,2.2,8.8);ct=v(0,2,0);gs=[t*4,v(0,0,0),0,1.7];floor='15';arrow=false;shake=.02;
 }else if(t<23.4){const q=t-19;view=2;others(); // from behind, doors open
  front.visible=true;hw.visible=true;inFront.visible=false;door=ss(.25,1.1,q);A.K.position.set(.0,0,-.15);A.K.rotation.y=PI;const st=ss(0,.2,q);
  A.K.rotation.y=0;a.arm_L.rotation.z=-.06;a.arm_R.rotation.z=.06;const wk=clamp((q-2.9)/1.5);
  B.K.position.set(lerp(-1.2,-1.0,wk),0,lerp(4.3,2.2,wk));C.K.position.set(lerp(1.2,1.0,wk),0,lerp(4.5,2.4,wk));B.K.rotation.y=C.K.rotation.y=PI;if(q>2.9){walk(B,q*9);walk(C,q*9+1)}
  if(q>1.2&&q<2.9)B.J.head.rotation.x=.08*sin(q*13);
  A.J.head.rotation.z=sin(t*40)*.008;cp=v(0,3.0,-7);ct=v(0,2.05,2);cab.visible=true;view=2;gs=[t,v(0,0,0),0,.6];floor='15';arrow=false;dy=80;rear.intensity=1.3;
 }else if(t<28){const q=t-23.4;others();const w=ss(0,.5,q);floor=q<1.2?'15':q<3.4?'14':'13';arrow=q>=1.2;
  A.f={oL:1.05,oR:1.05,px:q>1?sin(q*3)*.7:0,py:0,ps:.6,mouth:'flat',brow:28,ang:10,sweat:t*.6,derp:0,red:.7};a.arm_L.rotation.z=-.05;a.arm_R.rotation.z=.05;B.K.rotation.y=C.K.rotation.y=PI*(1-w);cp=v(0,2.25,lerp(10.2,9.7,q/4.6));ct=v(0,2.05,0);gs=[t,v(0,0,0),0,.75+.25*q/4];dy=60;
  if(q>3){const d=ss(3.6,4.0,q);}
 }else if(t<31.6){const q=t-28;others();const s=q<2&&sin(q*17)>0?1:0;B.J.nose.scale.setScalar(1.08*(1+.16*s));B.J.head.rotation.x=-.1*s;const w=ss(2,2.2,q);B.f={oL:lerp(.55,1.15,w),oR:lerp(.55,1.15,w),px:q>2.5?.75*ss(2.5,2.9,q):0,py:0,ps:lerp(1,.45,w),mouth:'frown',brow:w*35,derp:0,red:lerp(.3,.7,w)};B.K.position.x=-1.12;A.f={...A.f,oL:1.1,oR:1.1,ps:.5,px:-.6,mouth:'wavy',mo:t,sweat:t,derp:0,brow:30};cu(-1.12,2.42,.1,lerp(4.6,3.8,ss(0,2.2,q)),.0);dy=60;gs=[t,v(0,0,0),0,1.3];floor='12';
 }else if(t<35){const q=t-31.6;others();const f=ss(.5,2,q);for(const l of C.J.lens)l.material.opacity=.93*f;C.f={oL:.6,oR:.6,px:0,py:0,ps:1,mouth:'flat',derp:0,brow:q>2.4?22*ss(2.4,2.6,q):0};if(q>2.4)C.J.head.rotation.y=-.5*ss(2.5,3.1,q);cu(1.12,2.36,.1,4.1,0);gs=[t,v(0,0,0),0,1.4];floor='11';dy=60;
 }else if(t<41.2){const q=t-35;others();const lk=ss(.2,.9,q),bl=ss(2.6,3.4,q),cl=ss(3.7,4.3,q),sh=q>4.5; // everyone stares at Khoai, he blames the boss
  B.J.head.rotation.y=.95*lk;C.J.head.rotation.y=-.95*lk;B.J.body.rotation.y=.25*lk;C.J.body.rotation.y=-.25*lk;for(const l of C.J.lens)l.material.opacity=.93*(1-ss(.0,.4,q));
  A.f={oL:1.1,oR:1.1,px:-.7*bl+(q<2.4?sin(q*9)*.5:0),py:0,ps:.5,mouth:q<2.6?'wavy':'o',mo:t,brow:40,ang:q<2.6?16:0,sweat:t*1.1,big:1.05,derp:0,red:.9};a.head.rotation.y=-.95*bl;a.arm_R.rotation.z=.05;const pt=back((q-3.0)/.3)*(q>3);a.arm_L.rotation.set(-.35*pt,0,-.05-1.05*pt);a.forearm_L.rotation.z=.12-.35*pt;
  B.f={oL:sh?1.25:.55,oR:sh?1.25:.55,px:lerp(.4,0,cl),py:0,ps:sh?.4:1,mouth:sh?'o':'frown',brow:sh?55:0,derp:0,red:sh?.9:.3};if(sh)B.J.head.rotation.y=.95*(1-ss(4.5,4.8,q))-.0;
  C.f={oL:.6-.12*cl,oR:.6-.12*cl,px:-.5,py:0,ps:1,mouth:'frown',derp:0};cp=v(0,2.25,lerp(9.6,9.0,q/6));ct=v(0,2.1,0);gs=[t,v(0,0,0),0,1.3];floor=q<3?'10':'9';dy=60;
 }else if(t<44.2){const q=t-41.2;others();B.f={oL:1.2,oR:1.2,px:sin(t*13)*.3,py:0,ps:.5,mouth:'scream',mo:.5+.5*sin(t*26),brow:20,derp:0,red:1};B.J.arm_L.rotation.set(-.9,0,-.5+sin(t*28)*.4);B.J.arm_R.rotation.set(-.9,0,.5-sin(t*28)*.4);B.J.forearm_L.rotation.x=B.J.forearm_R.rotation.x=-1.1;B.J.head.rotation.y=sin(t*20)*.28;C.J.head.rotation.y=-.9;a.head.rotation.y=-.9;A.f={oL:.55,oR:.5,px:-.6,py:0,ps:1,mouth:'smirk',derp:0,brow:10};cu(-.95,2.2,.1,lerp(5.4,5,q/3),.1);shake=.03;dy=60;floor='8';gs=[t,v(0,0,0),0,1];
 }else if(t<48.4){const q=t-44.2;others();red=q>1.5?1:0;dim=q<1.5?(sin(q*47)*sin(q*31)>.05?1:0):0;shake=q<.7?.14*(1-q/.7):0;ledRed=true;floor=q<.35?'7':'고장';arrow=false;const j=q<.7?sin(q*28)*.16*(1-q/.7):0;for(const c of[A,B,C]){c.K.rotation.z=j;c.K.position.y=q<.5?Math.abs(sin(q*13))*.22:0;c.J.head.rotation.x=-.25*N(q,1.6,1.9);c.J.arm_L.rotation.z=-.2-1.1*Math.max(0,1-q*1.4);c.J.arm_R.rotation.z=.2+1.1*Math.max(0,1-q*1.4)}
  A.f={oL:1.15,oR:1.15,px:0,py:-.5,ps:.5,mouth:q<1.4?'scream':'flat',mo:.5,brow:40,derp:0};B.f={oL:1.1,oR:1.1,px:0,py:-.5,ps:.5,mouth:q<1.4?'scream':'frown',mo:.3,brow:30,derp:0};C.f={oL:1.1,oR:1.1,px:0,py:-.5,ps:.6,mouth:q<1.4?'o':'flat',brow:20,derp:0};cp=v(0,2.2,9.7);ct=v(0,2.1,0);gs=[t,v(0,0,0),0,.6];
 }else if(t<52.2){const q=t-48.4;others();red=1;ledRed=true;floor='고장';arrow=false;holdBelly();const r=q>.8?sin(t*36)*.028:0;a.body.rotation.z=r;a.head.rotation.z=-r*1.5;const e=ss(.8,1,q);A.f={oL:1+.2*e,oR:1+.2*e,px:q<2.2?0:sin((q-2.2)*4.5)*.7,py:q<2.2?.7*e:0,ps:lerp(1,.4,e),mouth:q<.8?'flat':'wavy',mo:t,brow:20+30*e,ang:18*e,sweat:t*1.3,big:1+.1*e,derp:0,red:.8};
  const lk=ss(2.2,2.9,q);B.J.head.rotation.y=.95*lk;C.J.head.rotation.y=-.95*lk;B.f={oL:.6+.6*lk,oR:.6+.6*lk,px:.4*lk,py:0,ps:1-.6*lk,mouth:lk>.5?'o':'frown',brow:40*lk,derp:0};C.f={oL:.6+.6*lk,oR:.6+.6*lk,px:-.4*lk,py:0,ps:1-.5*lk,mouth:lk>.5?'o':'flat',brow:25*lk,derp:0};
  const z=ss(1.9,2.4,q);cp=v(.1*(1-z),2.3,lerp(5.0,9.2,z));ct=v(0,lerp(2.2,2.1,z),0);gs=[t,v(0,0,0),0,.4];
 }else if(t<54.6){const q=t-52.2;others();red=1;ledRed=true;floor='고장';arrow=false;holdBelly();A.K.position.y=0;a.body.rotation.x=.25+.1*sin(q*4);a.head.rotation.x=.05;A.f={oL:1,oR:1,px:0,py:-.1,ps:1.3,mouth:'cry',mo:.5+.5*sin(t*24),brow:15,ang:26,tear:t,derp:0};
  for(const[c,s]of[[B,-1],[C,1]]){c.K.position.x=s*1.35;c.K.rotation.y=-s*.55;const h=c.J;h.arm_L.rotation.set(-1.4+.25*sin(t*31),0,-.25);h.arm_R.rotation.set(-1.4-.25*sin(t*31),0,.25);h.forearm_L.rotation.x=h.forearm_R.rotation.x=-.45;h.body.rotation.x=-.12;c.f={oL:1.25,oR:1.25,px:-s*.4,py:0,ps:.4,mouth:'scream',mo:.5+.5*sin(t*30+s),brow:55,derp:0,red:.7}}cp=v(0,2.2,9.2);ct=v(0,2.05,0);shake=.025;gs=[t,v(0,0,0),0,.4];
 }else{const q=t-54.6;view=3;others();A.K.visible=B.K.visible=C.K.visible=false;front.visible=true;inFront.visible=false;cab.visible=false;const p=q>.9&&q<3.6;door=p?.012+.01*sin(t*50):0;hud=false;shake=p?.05:0;cp=v(.3,2.3,lerp(11.2,10.4,q/5.4));ct=v(0,2.3,1.8);gs=[q-.95,v(0,.9,1.95),2.6,0,[0,1]];dy=60}
 dL.position.x=-.7-door*1.32;dR.position.x=.7+door*1.32;const bulge=view==3&&t>55.5&&t<58.2?.05+.04*sin(t*47):0;dL.rotation.y=bulge;dR.rotation.y=-bulge;
 for(const c of[A,B,C])if(c.K.visible){if(c.f.oL>.2&&c.f.oL<=1.05&&sin(t*1.9+(c==B?2:c==C?4:0))>.988)c.f.oL=c.f.oR=.03;c.J.pose(c.f)}
 if(gs)gas(...gs);else puffs.forEach(p=>p.visible=false);
 const RD=new THREE.Color('#ff3a2a');hemi.color.set('#fff3dc').lerp(RD,red*.75);key.color.set('#fff0d6').lerp(RD,red*.8);const pu=red?.72+.28*sin(t*5):1;hemi.intensity=.85*(1-.8*dim)*(red?.8*pu:1);key.intensity=(view==2?.9:1.65)*(1-.9*dim)*(red?.8*pu:1);S.environmentIntensity=.3*(1-.8*dim)*(red?.45:1);lampM.color.set(red?'#ff5a44':dim?'#444':'#fff6dc');
 cam.setViewOffset(W,H,0,-dy,W,H);cam.position.copy(cp);cam.position.x+=sin(t*71)*shake;cam.position.y+=Math.cos(t*83)*shake;cam.lookAt(ct);cam.rotateZ(roll);R.render(S,cam);g.drawImage(R.domElement,0,0);
 if(t>14.95&&t<15.6)lines(t);
 if(hud)led(floor,arrow,t,ledRed);
 // ---- text
 cap(t,0,3.6,'퇴근길 엘리베이터\n배가 심상치 않다','My stomach is NOT okay.',{size:100});
 sfx(t,.7,1.5,'꾸르륵',800,1180,120,.15,'#c7e65a');sfx(t,2.2,3.1,'꾸르르륵',270,1130,120,-.14,'#c7e65a');
 cap(t,4.0,6.6,'…아무도 없지?','…Nobody here, right?');cap(t,6.7,8.2,'지금이다','Now’s my chance.',{size:150,col:'#ffe14d'});
 sfx(t,8.8,11.6,'뿌우우웅',540,1540,225,-.06,'#c7e65a',3);
 cap(t,12.5,14.6,'하… 살았다','Ahh… I’m alive.');sfx(t,14.6,15.4,'띵!',800,560,170,.12,'#ff9d2e');cap(t,15.5,16.4,'어?','Huh?',{size:170});
 cap(t,16.4,19,'안 돼 안 돼 안 돼','No no no no no',{jit:5,size:120,col:'#ff6b57'});
 say(t,20.4,22.4,'오, 감자 대리!','Oh, Mr. Potato!',700,1340,850,1090);sfx(t,19.15,20.2,'스르륵',540,480,110,0,'#fff',0);cap(t,22.5,23.4,'(망했다)','(I’m doomed.)');
 cap(t,24.2,27.8,'(정적)','(Silence)',{size:120});
 sfx(t,28.1,28.9,'킁',800,900,170,.2,'#fff');sfx(t,29,29.9,'킁킁',250,1000,170,-.18,'#fff');cap(t,30.2,31.6,'!!!','',{size:210,col:'#ff6b57'});
 cap(t,32.2,35,'안경에 김 서림','Glasses: fogged.',{size:112});
 cap(t,35.5,37.6,'(들켰다)','(They know.)',{size:120});say(t,38.2,39.7,'부장님…?','Boss… was that you?',560,1500,545,1190);cap(t,39.8,41.2,'?!?!','',{size:190,col:'#ff6b57'});
 cap(t,41.3,44.2,'나 아니야!!!','IT WASN’T ME!!!',{size:160,jit:7,col:'#ff6b57'});
 sfx(t,44.2,45.5,'쿵!!',540,1500,280,-.08,'#fff',3);cap(t,45.9,48.4,'구조까지 40분','Rescue arrives in 40 minutes.',{size:122});
 sfx(t,49.2,50.6,'꾸르르르륵',540,1420,165,-.05,'#c7e65a',3);cap(t,50.9,52.2,'설마…','Don’t tell me…',{size:140});
 say(t,52.3,54.6,'죄송합니다…','I’m so sorry…',540,1490,540,1230);
 sfx(t,55.5,58.1,'뿌우우우웅',540,1500,205,-.05,'#c7e65a',4);cap(t,56.3,58.2,'살려줘!!!','HELP!!!',{y:560,size:150,jit:8,col:'#ff6b57'});cap(t,58.3,60,'감자 대리\n다음 화에 계속','To be continued…',{y:1380,size:118});
}
window.DUR=DUR;window.draw=draw;window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.93)};
window.glb=async k=>{const c=makeChar(k);c.J.pose(REST[k]);const b=new Uint8Array(await new GLTFExporter().parseAsync(c.K,{binary:true}));let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)};
window.ready=true;
