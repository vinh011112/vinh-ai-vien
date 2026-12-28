import * as THREE from 'three';
const PI=Math.PI;
const pm=(c,r=.5,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,...o});
// procedural surface detail: cloth weave with soft folds, skin pores, hair strands
const cvs=(w,h,f,rx,ry,srgb)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
const rn=(i=>()=>{i=(i*16807)%2147483647;return i/2147483647})(77);
const blobs=(x,w,h,n,r0,r1,c,a)=>{for(let i=0;i<n;i++){const r=r0+rn()*(r1-r0),X=rn()*w,Y=rn()*h;for(const dx of[-w,0,w]){const q=x.createRadialGradient(X+dx,Y,0,X+dx,Y,r);q.addColorStop(0,`rgba(${c},${a*rn()})`);q.addColorStop(1,`rgba(${c},0)`);x.fillStyle=q;x.fillRect(X+dx-r,Y-r,2*r,2*r)}}};
const WEAVE=cvs(256,256,(x,w,h)=>{x.fillStyle='#888';x.fillRect(0,0,w,h);for(let j=0;j<h;j+=4)for(let i=0;i<w;i+=4){x.fillStyle=(i/4+j/4)%2?'#a6a6a6':'#6c6c6c';x.fillRect(i,j,3,3)}},9,6);
const TWEED=cvs(256,256,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const k=150+rn()*105|0;x.fillStyle=`rgb(${k},${k},${k+6})`;x.fillRect(rn()*w,rn()*h,2,3)}for(let i=0;i<w;i+=32){x.fillStyle='rgba(225,230,250,.5)';x.fillRect(i,0,2,h)}},3,3,1);
const STRIPE=cvs(256,256,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=16){x.fillStyle='rgba(120,150,205,.38)';x.fillRect(i,0,3,h)}},3,1,1);
const PORE=cvs(512,512,(x,w,h)=>{x.fillStyle='#888';x.fillRect(0,0,w,h);for(let i=0;i<5200;i++){x.fillStyle=rn()<.5?'rgba(60,60,60,.30)':'rgba(205,205,205,.30)';x.beginPath();x.arc(rn()*w,rn()*h,.8+rn()*1.9,0,7);x.fill()}},3,2);
const TONE=cvs(512,512,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);blobs(x,w,h,46,30,95,'214,92,60',.28);blobs(x,w,h,30,30,80,'255,236,190',.32);for(let i=0;i<120;i++){x.fillStyle='rgba(150,78,42,.20)';x.beginPath();x.arc(rn()*w,rn()*h,1+rn()*1.6,0,7);x.fill()}},1,1,1);
export const STRAND=cvs(1024,64,(x,w,h)=>{x.fillStyle='#777';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){const k=rn()*255|0;x.fillStyle=`rgba(${k},${k},${k},.55)`;x.fillRect(rn()*w,0,1+rn()*2.5,h)}},3,1);
const skinM=c=>pm(c,.5,{map:TONE,bumpMap:PORE,bumpScale:.5,sheen:.55,sheenColor:new THREE.Color('#ff7a4a'),sheenRoughness:.45,clearcoat:.12,clearcoatRoughness:.55});
const sg=(v,p)=>Math.sign(v)*Math.abs(v)**p;
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function sample(S,f){const i=Math.min(S.length-2,Math.floor(f)),t=f-i,g=k=>S[Math.max(0,Math.min(S.length-1,k))];return S[0].map((_,j)=>cr(g(i-1)[j],g(i)[j],g(i+1)[j],g(i+2)[j],t))}
// rings: [y,w,d,n,xoff,zoff]
function surf(rings,U,closed=true,u0=0,u1=2*PI,yf){const P=[],I=[],UV=[],V=rings.length;
 rings.forEach(([y,w,d,n,ox=0,oz=0],k)=>{for(let i=0;i<=U;i++){const a=u0+(u1-u0)*i/U;P.push(ox+w*sg(Math.sin(a),2/n),yf?yf(a,y,k):y,oz+d*sg(Math.cos(a),2/n));UV.push(i/U,k/(V-1))}});
 for(let k=0;k<V-1;k++)for(let i=0;i<U;i++){const a=k*(U+1)+i,b=a+1,c=a+U+1,d=c+1;I.push(a,b,c,b,d,c)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);g.computeVertexNormals();
 if(closed){const N=g.attributes.normal;for(let k=0;k<V;k++){const a=k*(U+1),b=a+U,v=new THREE.Vector3().fromBufferAttribute(N,a).add(new THREE.Vector3().fromBufferAttribute(N,b)).normalize();N.setXYZ(a,v.x,v.y,v.z);N.setXYZ(b,v.x,v.y,v.z)}}
 return g}
function loft(S,V=22,U=44){S=S.map(s=>[s[0],s[1],s[2],s[3]??2.6,s[4]??0,s[5]??0]);const R=[];const a=S[0],b=S.at(-1),cap=(s,k)=>[s[0],s[1]*k,s[2]*k,s[3],s[4],s[5]];
 R.push(cap(a,.001),cap(a,.6));for(let i=0;i<=V;i++)R.push(sample(S,(S.length-1)*i/V*.99999));R.push(cap(b,.6),cap(b,.001));return surf(R,U)}
// head profile
const HS=[[0,.27,.25,2.5],[.035,.355,.315,2.7],[.13,.425,.375,3],[.27,.452,.4,3],[.48,.435,.4,3],[.7,.42,.395,2.9],[.88,.39,.37,2.7],[1,.28,.27,2.4],[1.045,.12,.12,2]].map(s=>[...s,.03*(s[0]-.4),0]);
function hz(x,y){let lo=0,hi=HS.length-1;for(let i=0;i<30;i++){const m=(lo+hi)/2;sample(HS,m)[0]<y?lo=m:hi=m}const s=sample(HS,Math.min(lo,HS.length-1.0001));const q=Math.min(1,Math.abs((x-s[4])/s[1]));return s[2]*(1-q**s[3])**(1/s[3])}
export const OPT={
 khoai:{name:'Khoai',hair:'bowl',top:'#f1efe9',topTrim:'#d8d5cd',pants:'#23252a',shoe:'#7a4526',sole:'#4b2917',tie:'#b3262c',lan:1,arm:'short',eyes:[.115,.092],zits:1,tooth:1,uni:1,brow:1,nose:1,ears:1,belly:0},
 boss:{name:'Boss',hair:'bald',top:'#4a4b4e',topTrim:'#38393c',pants:'#424346',shoe:'#151517',sole:'#0a0a0b',tie:'#1f2d5c',suit:1,arm:'long',cuff:'#f1efe9',eyes:[.098,.098],brow:1.25,nose:1.08,noseC:'#d8604a',ears:.95,belly:1,mous:1,bags:1},
 ceo:{name:'Ceo',hair:'bowl',hairC:'#c9c6c0',top:'#2c3a63',topTrim:'#223054',pants:'#27345a',shoe:'#5a2f1a',sole:'#2b160c',tie:'#c79a2c',suit:1,sc:'#3b4d86',sc2:'#2b3a6a',arm:'long',cuff:'#f7f3e8',eyes:[.085,.1],brow:1.5,nose:1.2,noseC:'#dd8a62',ears:1.05,belly:1,mous:1,bags:1},
 mina:{name:'Mina',hair:'bob',top:'#eab3bf',topTrim:'#d596a5',pants:'#2b3a6b',shoe:'#f2f1ee',sole:'#d9d7d2',lan:1,arm:'long',cuff:'#e2a3b1',eyes:[.092,.092],brow:.55,nose:.55,glasses:1,belly:0}};
const prof=S=>(x,y)=>{let lo=0,hi=S.length-1.0001;for(let i=0;i<26;i++){const m=(lo+hi)/2;sample(S,m)[0]<y?lo=m:hi=m}const s=sample(S,lo),q=Math.min(.999,Math.abs(x/s[1]));return(s[5]||0)+s[2]*(1-q**s[3])**(1/s[3])};
export function makeChar(kind){const O=OPT[kind];
 const K=new THREE.Group();K.name=O.name;const J={};
 const M={skin:skinM('#e3a074'),skin2:skinM('#d4855a'),hair:pm(O.hairC||'#231c1b',.46,{bumpMap:STRAND,bumpScale:3,sheen:.5,sheenColor:new THREE.Color('#7a5a4a'),sheenRoughness:.35}),shirt:pm(O.suit?O.sc||'#565a66':O.top,.82,{map:O.suit?TWEED:STRIPE,bumpMap:WEAVE,bumpScale:.8}),shirt2:pm(O.suit?O.sc2||'#444855':O.topTrim,.8,{bumpMap:WEAVE,bumpScale:.8}),short:pm(O.pants,.82,{bumpMap:WEAVE,bumpScale:.8}),short2:pm('#17181b',.5),shoe:pm(O.shoe,.4),sole:pm(O.sole,.6),nose:pm(O.noseC||'#d4855a',.42),cuff:pm(O.cuff||'#fff',.7),white:pm('#f7f3ea',.35),eye:pm('#fdfaf3',.12,{clearcoat:1,clearcoatRoughness:.05}),iris:pm('#5a3218',.2,{clearcoat:1}),black:pm('#0e0b0b',.15),zit:pm('#cf4433',.35),navel:pm('#9d5c3a',.8)};
 const G=(n,x,y,z,p)=>{const o=new THREE.Group();o.name=n;o.position.set(x,y,z);p.add(o);return J[n]=o};
 const A=(g,m,p,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const ball=(r,m,p,x,y,z,sx=1,sy=1,sz=1)=>{const o=A(new THREE.SphereGeometry(r,28,20),m,p,x,y,z);o.scale.set(sx,sy,sz);return o};
 const tube=(pts,r,m,p,cl=false)=>A(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)),cl),28,r,10,cl),m,p);
 const ring=(y,w,d,n,r,m,p,U=40,z=0)=>tube(Array.from({length:U},(_,i)=>{const a=i/U*2*PI;return[w*sg(Math.sin(a),2/n),y,z+d*sg(Math.cos(a),2/n)]}),r,m,p,true);
 const hips=G('hips',0,1,0,K),body=G('body',0,.08,0,hips);
 // pelvis
 A(loft([[-.2,.34,.2,3],[-.1,.395,.25,3.4],[.03,.4,.26,3.4],[.12,.395,.255,3.4]]),M.short,hips);
 // torso
 const bl=O.belly,TS=(O.suit?[[-.2,.455,.315,3,0,.03],[-.05,.46,.345,2.9,0,.045],[.15,.455,.36,2.8,0,.05],[.35,.435,.335,2.8,0,.035],[.55,.41,.29,2.8,0,.01],[.7,.375,.24,2.6,0,0],[.79,.25,.18,2.3,0,0],[.83,.15,.135,2,0,0]]:[[.03,.4,.255,3.3],[.12,.41,.27,3.2],[.25,.4,.265,3.2],[.45,.385,.257,3.1],[.62,.375,.245,3],[.74,.34,.215,2.7],[.815,.2,.16,2.3],[.83,.14,.13,2]]).map(q=>[q[0],q[1]*(kind=='mina'?.92:1),q[2]*(kind=='mina'?.94:1),q[3],0,q[5]??0]);
 A(loft(TS),M.shirt,body);const tz=prof(TS);
 const quad=(c,off,m,p=body,zf=tz)=>{const n=10,P=[],I=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/n,x=(c[0][0]*(1-u)+c[1][0]*u)*(1-v)+(c[3][0]*(1-u)+c[2][0]*u)*v,y=(c[0][1]*(1-u)+c[1][1]*u)*(1-v)+(c[3][1]*(1-u)+c[2][1]*u)*v;P.push(x,y,zf(x,y)+off);if(i<n&&j<n){const a=j*(n+1)+i;I.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();m.side=THREE.DoubleSide;return A(g,m,p)};
 const cw=pm('#f4f2ec',.7),tie=pm(O.tie||'#000',.55),lan=pm('#2b56a8',.6);
 if(!O.suit){A(loft([[.02,.418,.284,3.4],[.1,.424,.287,3.4]],4),M.short2,body).scale.x=kind=='mina'?.94:1;if(kind=='khoai')box(.12,.075,.03,pm('#9a9a9a',.25,{metalness:.8}),0,.06,.288)}
 function box(w,h,d,m,x,y,z,p=body){return A(new THREE.BoxGeometry(w,h,d),m,p,x,y,z)}
 if(O.suit){quad([[-.0,.24],[.0,.24],[.17,.79],[-.17,.79]],.006,cw);
  for(const q of[-1,1]){quad([[q*.0,.22],[q*.05,.2],[q*.27,.57],[q*.13,.79]],.02,M.shirt2);quad([[q*.27,.57],[q*.2,.6],[q*.17,.8],[q*.12,.79]],.024,M.shirt2);quad([[q*.17,.02],[q*.33,.02],[q*.33,.07],[q*.17,.07]],.012,M.shirt2)}
  ball(.018,M.short2,body,.0,.16,tz(0,.16)+.01,1,1,.5);quad([[-.004,-.17],[.004,-.17],[.004,.2],[-.004,.2]],.006,M.short2)}
 if(O.tie){const k=kind=='khoai'?.03:0,y0=O.suit?.27:.2;quad([[-.045+k,y0+.06],[.0+k,y0],[.0+k,y0],[.045+k,y0+.06]].reverse(),.022,tie);quad([[-.045+k,y0+.06],[.045+k,y0+.06],[.026,.71],[-.026,.71]],.022,tie);quad([[-.03,.7],[.03,.7],[.045,.79],[-.045,.79]],.036,tie)}
 for(const q of[-1,1])quad([[q*.02,.79],[q*.14,.69],[q*.2,.8],[q*.1,.83]],.03,O.suit?cw:M.shirt2.clone());
 if(!O.suit&&!O.tie)for(let i=0;i<4;i++)ball(.012,M.shirt2,body,0,.2+i*.14,tz(0,.2+i*.14)+.004,1,1,.5);
 if(O.lan){for(const q of[-1,1])quad([[q*.0,.36],[q*.02,.36],[q*.15,.79],[q*.125,.79]],.044,lan);box(.03,.05,.02,pm('#888',.3,{metalness:.7}),.0,.345,tz(0,.35)+.05);const c=box(.13,.17,.014,pm('#fbfaf6',.35),0,.235,tz(0,.24)+.05);J.card=c}
 A(loft([[.74,.135,.125,2.2],[1.0,.125,.12,2.2]],4),M.skin2,body);
 // arms
 for(const s of[-1,1]){const n=s<0?'L':'R',a=G('arm_'+n,s*.365,.665,0,body);
  const sl=A(loft([[-.36,O.arm=='long'?.138:.165,O.arm=='long'?.144:.172,2.5],[-.22,O.arm=='long'?.142:.16,O.arm=='long'?.15:.17,2.5],[-.06,.135,.158,2.4],[.03,.085,.12,2.2],[.055,.03,.05,2]]),M.shirt,a);if(O.arm=='short')ring(-.355,.157,.163,2.5,.015,M.shirt2,a);const lg=O.arm=='long',am=lg?M.shirt:M.skin;
  A(loft([[-.56,.09,.098,2.3],[-.5,.112,.12,2.4],[-.3,.118,.125,2.4],[-.1,.1,.1,2.2]].map(q=>lg?[q[0],q[1]*1.18,q[2]*1.14,q[3]]:q)),am,a);
  const f=G('forearm_'+n,0,-.49,0,a);A(loft([[-.42,.082,.088,2.4],[-.25,.1,.105,2.4],[-.05,.112,.12,2.4],[.05,.09,.1,2.2],[.09,.04,.05,2]].map(q=>lg?[q[0],q[1]*1.2,q[2]*1.16,q[3]]:q)),am,f);if(lg)A(loft([[-.45,.105,.11,2.4],[-.39,.11,.115,2.4]],3),M.cuff,f);
  const h=G('hand_'+n,0,-.42,0,f);A(loft([[-.2,.055,.105,2.5],[-.14,.07,.125,2.7],[-.03,.068,.105,2.5],[.03,.075,.08,2.3]]),M.skin,h);
  for(let i=0;i<4;i++){const c=A(new THREE.CapsuleGeometry(.035,.09,6,14),M.skin,h,-s*.012,-.225+(i==3?.02:i==0?.012:0),.09-i*.06);c.rotation.z=-s*.25}
  const th=A(new THREE.CapsuleGeometry(.037,.09,6,14),M.skin,h,-s*.05,-.1,.13);th.rotation.set(-.55,0,-s*.3)}
 // legs
 for(const s of[-1,1]){const n=s<0?'L':'R',l=G('leg_'+n,s*.215,-.04,0,hips);
  A(loft([[-.5,.155,.175,2.6],[-.36,.18,.205,2.8],[-.2,.193,.23,3],[-.02,.185,.235,3],[.08,.15,.2,2.6]]),M.short,l);
  const k=G('shin_'+n,0,-.44,0,l),fl=kind=='mina'?1.12:1;A(loft([[-.44,.155*fl,.17*fl,2.7],[-.3,.152*fl,.168*fl,2.7],[-.1,.155,.172,2.6],[.04,.15,.165,2.5],[.1,.08,.09,2]]),M.short,k);
  const f=G('foot_'+n,0,-.43,0,k);f.rotation.y=s*.12;A(loft([[-.045,.155,.25,2.4,0,.09],[.0,.15,.235,2.3,0,.085],[.05,.125,.18,2.2,0,.05],[.1,.1,.12,2.1,0,0]]),M.shoe,f);A(loft([[-.09,.158,.255,2.4,0,.09],[-.045,.162,.26,2.4,0,.09]],3),M.sole,f);
  for(let i=0;i<3;i++){const c=A(new THREE.CapsuleGeometry(.009,.09,4,8),kind=='mina'?M.white:M.sole,f,0,.05-i*.018,.17+i*.035);c.rotation.z=PI/2}}
 // ---- head
 const head=G('head',0,.885,0,body);A(loft(HS,40,72),M.skin,head);if(kind=='boss')head.scale.set(1.05,.99,1.04);if(kind=='mina')head.scale.setScalar(.95);
 if(O.ears)
 for(const s of[-1,1]){const e=G(s<0?'ear_L':'ear_R',s*.46,.42,-.03,head);e.rotation.set(0,-s*.5,-s*(s<0?.22:.1));const k=s<0?1.08:.95;ball(.15*k,M.skin,e,s*.05,0,0,.75,1.05,.36);ball(.095*k,M.skin2,e,s*.055,0,.035,.75,1.1,.3);ball(.035,M.skin,e,s*.0,-.02,.065,.8,1.4,.6)}
 // nose
 const nose=G('nose',.005,.41,hz(0,.41),head);A(loft([[-.105,.06,.05,2.2,0,.03],[-.07,.105,.1,2.2,0,.045],[-.0,.112,.12,2.2,0,.045],[.08,.075,.075,2.2,0,.02],[.18,.05,.03,2,0,0]]),M.nose,nose);ball(.05,M.skin2,nose,-.085,-.05,.03);ball(.05,M.skin2,nose,.085,-.05,.03);
 nose.scale.setScalar(O.nose);
 // eyes
 for(const[n,x,y,r]of[['L',-.195,.52,O.eyes[0]],['R',.19,.515,O.eyes[1]]]){const e=G('eye_'+n,x,y,hz(x,y)-.02,head);e.scale.z=.72;const inn=G('eyeIn_'+n,0,0,0,e);
  ball(r,M.eye,inn,0,0,0);const p=G('pupil_'+n,0,0,0,inn);ball(r*.60,M.iris,p,0,0,r*.70,1,1,.5);ball(r*.42,M.black,p,0,0,r*.84,1,1,.5);const gl=new THREE.MeshBasicMaterial({color:'#fff'});ball(r*.13,gl,p,-r*.17,r*.19,r*1.02,1,1,.5);ball(r*.06,gl,p,r*.17,-r*.13,r*1.02,1,1,.5);
  const lid=G('lid_'+n,0,0,0,e);const lm=(O.bags?M.skin2:M.skin).clone();lm.side=THREE.DoubleSide;(M.lids??=[]).push(lm);A(new THREE.SphereGeometry(r*1.09,32,16,0,2*PI,0,PI/2),lm,lid);
  const low=G('low_'+n,0,0,0,e);low.rotation.x=PI+.62;A(new THREE.SphereGeometry(r*1.07,32,16,0,2*PI,0,PI/2),lm,low)}
 // brows + fuzz
 for(const[n,x,w]of[['L',-.2,.15],['R',.2,.14]]){const b=G('brow_'+n,x,.655,hz(x,.655)+.0,head);const g=loft([[-w,.012,.012,2.2],[-w*.6,.03,.022,2.4],[w*.6,.033,.024,2.4],[w,.018,.016,2.2]],16,20);const m=A(g,M.hair,b);m.rotation.z=PI/2;b.scale.set(1,O.brow,O.brow>1?1.2:1);b.rotation.y=x*.9}
 if(O.uni)for(let i=0;i<7;i++){const c=A(new THREE.CapsuleGeometry(.006,.035,3,6),M.hair,head,-.05+i*.0167,.65,hz(0,.65)+.008);c.rotation.z=(i-3)*.18}
 if(O.zits)for(const[x,y,r]of[[.335,.42,.017],[.3,.17,.015],[.235,.12,.012],[.385,.3,.012],[-.31,.17,.013]])ball(r,M.zit,head,x,y,hz(x,y)+.002);
 // mouth/blush patch hugging the head
 const cv=document.createElement('canvas');cv.width=1024;cv.height=768;const X=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
 const pg=new THREE.PlaneGeometry(.8,.6,60,46);{const p=pg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i)+.33;p.setXYZ(i,x,y,hz(x,y)+.006)}pg.computeVertexNormals()}
 const face=A(pg,new THREE.MeshPhysicalMaterial({map:tx,transparent:true,roughness:.45,depthWrite:false}),head);face.name='face';face.castShadow=false;
 const tooth=G('tooth',.1,.17,hz(.1,.17)+.012,head);A(loft([[-.045,.034,.018,4],[-.02,.038,.022,4],[.04,.036,.022,4]],8,24),M.white,tooth).rotation.z=.07;tooth.visible=!!O.tooth;
 const notch=a=>{const k=a/(2*PI)*26+.5,f=k-Math.floor(k),i=Math.floor(k),v=Math.abs(Math.sin((i+3)*12.9898)*43758.5)%1;return(.035+.07*v)*(f<.16?1-f/.16:f>.84?(f-.84)/.16:0)*1.5-.045*v};
 if(O.hair!='bald') {const top=[[1.1,.001,.001,2.4],[1.098,.09,.085,2.4],[1.08,.2,.19,2.5],[1.04,.31,.295,2.6],[.98,.395,.375,2.7],[.9,.445,.425,2.8],[.82,.468,.45,2.9],[.74,.482,.468,2.9]].map(r=>[...r,.02,-.005]);const bt=[[.735,.476,.462,2.9,.02,-.005],[.735,.43,.42,2.9,.02,-.005],[.86,.4,.38,2.8,.02,-.005]];
  const R=[...top,...bt];const g=surf(R.reverse(),312,true,0,2*PI,(a,y,k)=>{const j=R.length-1-k;const back=Math.max(0,-Math.cos(a));return j==6?y+.015+notch(a)*.25:j>=7&&j<10?y+.03+notch(a)-.01*back:y});A(g,M.hair,head)}
 if(O.hair!='bob') {const R=[.2,.3,.45,.6,.78].map(y=>{let lo=0,hi=HS.length-1;for(let i=0;i<30;i++){const m=(lo+hi)/2;sample(HS,m)[0]<y?lo=m:hi=m}const s=sample(HS,lo);return[y,s[1]+(O.hair=='bald'?.04:.022),s[2]+.035,s[3],s[4],0]});
  const m=M.hair.clone();m.side=THREE.DoubleSide;A(surf(R,120,false,PI*.40,PI*1.60,(a,y,k)=>{const b=Math.max(0,-Math.cos(a)),lift=(1-Math.min(1,b*1.9))*.32;return Math.min(.78,y+lift*(1-(y-.2)/.58)+(k==0?notch(a)*.35:0))}),m,head)}
 const tuft=G('tuft',.02,1.08,0,head);if(O.hair=='bowl')[[-.17,.14],[.03,.2],[.14,.15]].forEach(([x,h])=>tube([[0,0,0],[x*.25,h*.55,0],[x,h,.01]],.013,M.hair,tuft));
 if(O.hair=='bob'){const m=M.hair.clone();m.side=THREE.DoubleSide;const R=[[.03,.47,.43],[.05,.535,.49],[.2,.525,.485],[.45,.5,.475],[.7,.485,.468],[.9,.45,.43]].map(q=>[q[0],q[1],q[2],2.7,.012,-.03]);A(surf(R,160,false,.80,2*PI-.80,(a,y,k)=>y+(k<2?.018*Math.sin(a*21):0)),m,head)}
 if(O.hair=='bald')for(let i=0;i<4;i++){const z=.2-i*.1;tube(Array.from({length:9},(_,k)=>{const u=k/8,a=-1.25+u*2.35;return[.02+Math.sin(a)*.4,.72+Math.cos(a)*.345+.012*Math.sin(i*3+k),z+.05*Math.sin(u*3+i)]}),.0085,M.hair,head)}
 if(O.glasses){const gm=pm('#4a2c20',.3);J.lens=[];for(const x of[-.195,.19]){const z=hz(x,.5)+.1,o=A(new THREE.TorusGeometry(.15,.016,10,40),gm,head,x,.505,z);const l=A(new THREE.CircleGeometry(.145,32),new THREE.MeshBasicMaterial({color:'#b7d98a',transparent:true,opacity:0,depthWrite:false}),head,x,.505,z+.004);l.castShadow=false;J.lens.push(l);const s=Math.sign(x);tube([[x+s*.15,.52,z],[s*.44,.53,z-.12],[s*.47,.5,-.02]],.012,gm,head)}tube([[-.05,.52,hz(0,.5)+.1],[0,.545,hz(0,.5)+.11],[.045,.52,hz(0,.5)+.1]],.013,gm,head)}
 if(O.mous)for(const q of[-1,1])tube([[0,.29,hz(0,.29)+.02],[q*.07,.295,hz(.07,.29)+.03],[q*.14,.265,hz(.14,.27)+.02],[q*.165,.235,hz(.16,.24)+.01]],.028,M.hair,head);
 // ---- expression
 J.pose=e=>{for(const n of['L','R']){const o=n=='L'?e.oL:e.oR,L=n=='L';const k=(e.big||1)*(o>1?1+(o-1)*.6:1);J['eye_'+n].scale.set(k,k,.72*k);J['lid_'+n].rotation.x=o<.06?1.75:THREE.MathUtils.lerp(1.2,L||kind!='khoai'?-.75:-.45,Math.min(1,o));J['low_'+n].rotation.x=PI+(o<.06?-.1:.62+(o>1?.3:0));
   J['pupil_'+n].rotation.set(-(e.py||0)*-.6,(e.px+(L?0:(e.derp??.15)))*.6,0);J['pupil_'+n].children.forEach((c,i)=>c.scale.set(e.ps,e.ps,.5));
   const b=J['brow_'+n];b.position.y=.65+(e.brow||0)*.0011;b.position.z=hz(.2,Math.min(.74,b.position.y))+.004+Math.max(0,(e.brow||0)-10)*.0009;b.rotation.z=(L?1:-1)*(e.ang||0)*.012+(kind=='boss'?(L?-1:1)*.24:L?-.06:.03)}
  const x=X;x.clearRect(0,0,1024,768);for(const[a,b,r]of[[140,400,125],[885,400,120]]){const q=x.createRadialGradient(a,b,5,a,b,r);q.addColorStop(0,'rgba(222,70,50,'+(e.red??(kind=='khoai'?.42:kind=='boss'?.3:.16))+')');q.addColorStop(1,'rgba(222,70,50,0)');x.fillStyle=q;x.fillRect(a-r,b-r,2*r,2*r)}
  x.lineCap=x.lineJoin='round';x.strokeStyle='#6e2b1c';x.lineWidth=13;const y=575,m=e.mouth,mo=e.mo||0;let ty=.17;const open=(f)=>{x.fillStyle='#4f1216';x.beginPath();f();x.fill();x.save();x.clip();x.fillStyle='#e2605f';x.beginPath();x.ellipse(530,y+150,130,85,0,0,7);x.fill();x.restore();x.beginPath();f();x.stroke()};
  if(m=='sleep'){open(()=>x.ellipse(560,y+5,70,30+mo*26,0,0,7));x.fillStyle='rgba(185,230,255,.9)';x.beginPath();x.ellipse(480,y+62,17,46,.15,0,7);x.fill()}
  else if(m=='scream'){open(()=>x.ellipse(530,y+15,195,92+mo*42,0,0,7));ty=.225}
  else if(m=='smirk'){x.beginPath();x.moveTo(360,y);x.quadraticCurveTo(570,y+45,745,y-65);x.stroke()}
  else if(m=='wavy'){x.beginPath();for(let i=0;i<=40;i++){const a=350+i*9.5,b=y+Math.sin(i*.75+mo*9)*13;i?x.lineTo(a,b):x.moveTo(a,b)}x.stroke()}
  else if(m=='frown'){x.beginPath();x.moveTo(430,y+22);x.quadraticCurveTo(530,y-22,630,y+22);x.stroke()}
  else if(m=='bliss'){x.beginPath();x.moveTo(350,y-30);x.quadraticCurveTo(530,y+80,720,y-40);x.stroke()}
  else if(m=='o'){open(()=>x.ellipse(530,y+5,48,40+mo*14,0,0,7))}
  else if(m=='grin'){x.fillStyle='#fbf8ee';x.beginPath();x.moveTo(345,y-40);x.quadraticCurveTo(530,y-5,715,y-45);x.quadraticCurveTo(690,y+90,530,y+92);x.quadraticCurveTo(370,y+90,345,y-40);x.fill();x.save();x.clip();x.lineWidth=5;x.strokeStyle='#cdbfa8';for(let i=0;i<7;i++){x.beginPath();x.moveTo(395+i*46,y-50);x.lineTo(395+i*46,y+100);x.stroke()}x.beginPath();x.moveTo(330,y+28);x.lineTo(730,y+28);x.stroke();if(e.spin){x.fillStyle='#2f7d32';x.beginPath();x.ellipse(490,y+18,52,34,.4,0,7);x.ellipse(545,y+40,34,20,-.5,0,7);x.fill();x.strokeStyle='#1b5e20';x.lineWidth=6;x.beginPath();x.moveTo(450,y);x.lineTo(530,y+38);x.stroke()}x.restore();x.lineWidth=13;x.strokeStyle='#6e2b1c';x.stroke()}
  else if(m=='cry'){open(()=>{x.moveTo(330,y+75);x.quadraticCurveTo(530,y-150-mo*35,730,y+75);x.quadraticCurveTo(530,y+20,330,y+75)});ty=.225}
  else{x.beginPath();x.moveTo(kind=='mina'?460:370,y);x.lineTo(kind=='mina'?600:700,y+4);x.stroke()}
  if(e.sweat!=null)for(const[a,c]of[[95,0],[930,.4],[880,.75]]){const q=(e.sweat+c)%1;x.fillStyle='rgba(150,220,255,.95)';x.beginPath();x.ellipse(a,40+q*380,17,30,0,0,7);x.fill()}
  if(e.tear){x.fillStyle='rgba(135,212,255,.88)';for(const[a,w]of[[262,62],[755,50]]){x.beginPath();x.roundRect(a-w/2+Math.sin(e.tear*20)*5,190,w,600,20);x.fill()}}
  tooth.position.y=ty;tx.needsUpdate=true};
 const cols=[M.skin,M.skin2,...M.lids].map(m=>[m,m.color.clone()]),GR=new THREE.Color('#8f999e');J.grey=k=>cols.forEach(([m,c])=>m.color.copy(c).lerp(GR,k));
 J.reset=()=>{for(const n of['hips','body','head','arm_L','arm_R','forearm_L','forearm_R','leg_L','leg_R','shin_L','shin_R','tuft','hand_L','hand_R'])J[n].rotation.set(0,0,0);J.arm_L.rotation.z=-.2;J.arm_R.rotation.z=.2;J.forearm_L.rotation.z=.12;J.forearm_R.rotation.z=-.12};
 J.reset();J.pose({oL:1,oR:.85,px:0,py:0,ps:1,mouth:'smirk'});J.kind=kind;return{K,J,M}}
export const REST={khoai:{oL:1,oR:.95,px:0,py:0,ps:1,mouth:'smirk'},boss:{oL:.62,oR:.62,px:0,py:0,ps:1,mouth:'frown',derp:0},ceo:{oL:.7,oR:.85,px:0,py:0,ps:1,mouth:'smirk',derp:.1},mina:{oL:.6,oR:.6,px:0,py:0,ps:1,mouth:'flat',derp:0}};
