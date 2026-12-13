/* gear.js: only MCV + Bullet Box speakers, real jack panels (IN / OUT / AC) with cables plugged into them,
   DSP rack (1U speaker-management layout) and digital console (16 faders + screen + master) faceplates */
(function(){
const SQ=Math.SQRT2,Bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),Pl=(a,b)=>new THREE.PlaneGeometry(a,b);
TY.speaker.n='Bullet Box';TY.speaker.s=[.6,.85,.55];TY.mcv.n='MCV Box';TY.dsp.s=[.6,.14,.4];
CAT.forEach(e=>{if(e.t==='speaker')e.n=e.n.replace('Speaker','Bullet Box');if(e.t==='sub'||e.t==='tn24')e.h=1});
const addE=(t,b,n,m,p,w)=>CAT.push({id:CAT.length,t,b,m,n,p,w,lv:1});
addE('dsp','dbx','dbx DriveRack PA2',8,38000,40);addE('dsp','Behringer','Behringer DCX2496 Crossover',8,32000,40);
addE('mixer','Behringer','Behringer X32 Compact',9,140000,40);addE('mixer','Behringer','Behringer X32',13,240000,64);
const BC=[0xe0301c,0xf2d80a,0x9b1fa8,0x1f6fe0,0xe08a14,0x1fae4b],metal=()=>shared(0xc9ced6,{metalness:.85,roughness:.3});
const mkr=g=>(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;g.add(o);return o};
const lad=m=>m<6?(m<3?LM.g:LM.y):LM.r;
/* ---- Bullet Box: black cabinet, square colored horn on top, open woofer mouth with the bullet ---- */
function bullet(it,g){const e=it.e,[w,h,d]=TY.speaker.s,z=d/2,M=mkr(g),col=BC[(e.m+(e.b?e.b.length:0))%BC.length];g.clear();it.cones=[];it.leds=[];it.anim=null;
const blk=shared(0x0c0c0e,{roughness:.75,metalness:.2}),cp=shared(col,{roughness:.35,metalness:.05,side:THREE.DoubleSide}),dk=shared(0x050506,{roughness:.9,side:THREE.DoubleSide}),mt=metal();
M(Bx(w,h,d),blk,0,h/2,0);const sq=w*.8,hy=h*.74;
M(Bx(sq*1.06,sq*1.06,.012),cp,0,hy,z+.004);
const hn=M(new THREE.CylinderGeometry(sq/SQ,.035,.16,4,1,true),cp,0,hy,z-.07);hn.rotation.x=PI/2;hn.rotation.y=PI/4;
for(const s of[-1,1])M(Pl(.035,.12),vent(),s*(w/2-.023),hy,z+.002);
M(Pl(w*.8,h*.4),dk,0,h*.25,z+.002);
const fn=M(new THREE.CylinderGeometry(w*.8/SQ,w*.36/SQ,.14,4,1,true),shared(0x08080a,{roughness:.3,metalness:.4,side:THREE.DoubleSide}),0,h*.25,z-.06);fn.rotation.x=PI/2;fn.rotation.y=PI/4;
const c=new THREE.Group();c.position.set(0,h*.25,z-.05);c.userData.z=z-.05;g.add(c);
const bl=new THREE.Mesh(new THREE.SphereGeometry(.07,16,12),cp);bl.scale.z=1.5;c.add(bl);
for(const r of[PI/4,-PI/4]){const sp=new THREE.Mesh(Bx(.22,.012,.012),cp);sp.rotation.z=r;c.add(sp)}it.cones.push(c);
for(const x of[-1,1])for(const y of[0,1])M(Bx(.045,.045,.045),mt,x*w/2,y*h,z)}
/* ---- digital console (X32-style): 16 channel faders, center screen, bus faders, main fader that follows Master ---- */
function consoleM(it,g){const [w,h,d]=TY.mixer.s,N=it.e.m>=9?16:8,M=mkr(g),W=1024,H=680;g.clear();it.leds=[];it.glow=null;it.cones=[];
M(Bx(w,h,d),shared(0x1b1d22,{metalness:.5,roughness:.45}),0,h/2,0);
const tx=canvasMat('con'+N+(it.e.b||''),W,H,x=>{x.fillStyle='#202329';x.fillRect(0,0,W,H);
const st=(x0,x1,n)=>{const sw=(x1-x0)*W/n;for(let i=0;i<n;i++){const l=x0*W+i*sw,m=l+sw/2;x.fillStyle='#262a31';x.fillRect(l+1,6,sw-2,H-12);
for(let r=0;r<3;r++){x.fillStyle='#0a0a0a';x.beginPath();x.arc(m,40+r*34,Math.min(10,sw*.3),0,6.3);x.fill();x.fillStyle=['#e33','#3b3','#38e'][r];x.fillRect(m-1,31+r*34,2,9)}
for(let r=0;r<3;r++){x.fillStyle=['#2d9','#ea3','#e44'][r];x.fillRect(m-Math.min(9,sw*.3),120+r*24,Math.min(18,sw*.6),14)}
x.fillStyle='#0b0b0d';x.fillRect(m-3,200,6,390);x.fillStyle='#cfd3da';x.fillRect(m-Math.min(9,sw*.3),500,Math.min(18,sw*.6),30)}};
st(.02,.48,N);x.fillStyle='#0b0e14';x.fillRect(.5*W,20,.22*W,300);x.fillStyle='#1b4f9c';x.fillRect(.5*W+8,28,.22*W-16,284);
for(let i=0;i<36;i++){x.fillStyle='#7fd6ff';const bh=20+(i*37)%120;x.fillRect(.5*W+16+i*6,300-bh,4,bh)}
x.fillStyle='#fff';x.font='bold 22px Arial';x.fillText((it.e.b||'')+' '+N+'ch',.5*W+16,56);
for(let i=0;i<6;i++){x.fillStyle='#0a0a0a';x.beginPath();x.arc(.5*W+24+i*34,350,11,0,6.3);x.fill();x.fillStyle='#ddd';x.fillRect(.5*W+23+i*34,340,2,9)}
st(.74,.89,6);x.fillStyle='#262a31';x.fillRect(.9*W,6,.09*W,H-12);x.fillStyle='#0b0b0d';x.fillRect(.93*W-4,200,8,390)});
M(Pl(w*.99,d*.99),tx,0,h+.001,0).rotation.x=-PI/2;
const zN=-d/2+.84*d,zF=-d/2+.31*d,cap=M(Bx(.03,.014,.02),shared(0xe6e8ec,{roughness:.4}),(.93-.5)*w,h+.009,zN),ls=[];
for(const cx of[.56,.62])for(let i=0;i<10;i++)ls.push(M(Bx(.014,.006,.012),LM.off,(cx-.5)*w,h+.004,-d/2+(.9-i*.03)*d));
it.anim=c=>{cap.position.z=zN+(zF-zN)*mix.master;const n=c.on?Math.max(1,Math.round(c.lvl*10)):0;ls.forEach((m,i)=>m.material=(i%10)<n?lad(i%10):LM.off)}}
/* ---- DSP rack: LCD, input / output meters, mute buttons, data wheel ---- */
function dspRack(it,g){const [w,h,d]=TY.dsp.s,z=d/2,M=mkr(g),nm=it.e.n;g.clear();it.leds=[];it.glow=null;it.cones=[];
M(Bx(w,h,d),shared(0x0e0f12,{metalness:.5,roughness:.5}),0,h/2,0);M(Bx(w*1.14,h,.012),shared(0x17181c,{metalness:.7,roughness:.35}),0,h/2,z+.006);
const tx=canvasMat('dsp'+nm,512,128,x=>{x.fillStyle='#101216';x.fillRect(0,0,512,128);x.fillStyle='#0d3a6b';x.fillRect(150,16,200,66);x.fillStyle='#bfe6ff';
let f=15;x.font='bold '+f+'px Arial';while(x.measureText(nm).width>184&&f>7){f--;x.font='bold '+f+'px Arial'}x.fillText(nm,158,36);x.font='12px monospace';x.fillText('XOVER 80Hz LR24',158,54);x.fillText('HPF 30Hz  LIM -1dB',158,70);
x.fillStyle='#9aa';x.font='bold 10px Arial';x.fillText('INPUT',44,118);x.fillText('OUTPUT',372,118);
for(let i=0;i<6;i++){x.fillStyle='#2a2d34';x.fillRect(150+i*34,92,28,16)}
for(const [cx,r] of[[96,16],[482,22]]){x.fillStyle='#050505';x.beginPath();x.arc(cx,60,r,0,6.3);x.fill();x.fillStyle='#ddd';x.fillRect(cx-1,60-r,2,r*.6)}},{});
M(Pl(w,h*.88),tx,0,h/2,z+.0135);const ins=[],outs=[],L=(arr,x,i)=>arr.push(M(Bx(.012,.007,.004),LM.off,x,.036+i*.012,z+.0145));
for(const x of[-.235,-.21])for(let i=0;i<6;i++)L(ins,x,i);for(const x of[.15,.175])for(let i=0;i<6;i++)L(outs,x,i);
it.anim=c=>{const a=c.on?Math.max(1,Math.round(c.lvl*6)):0,b=c.on?Math.max(1,Math.round(c.lvl*5.4)):0;ins.forEach((m,i)=>m.material=(i%6)<a?lad(i%6):LM.off);outs.forEach((m,i)=>m.material=(i%6)<b?lad(i%6):LM.off)}}
/* ---- jacks: every device has a labeled rear panel; cables plug OUT of the source and IN to the target ---- */
const JD={};
function JT(t){if(JD[t]!==undefined)return JD[t];const s=TY[t].s,w=s[0],h=s[1],row=(n,x0,dx,y)=>Array.from({length:n},(_,i)=>[x0+i*dx,y]);let j=null;
if(t==='amp')j={in:row(2,-w*.32,.07,h*.72),out:[...row(4,-w*.32,.085,h*.36),...row(4,-w*.32,.085,h*.2)],ac:[[w*.3,h*.5]]};
else if(t==='mixer')j={in:row(8,-w*.42,.065,h*.62),out:row(2,w*.3,.065,h*.62),ac:[[w*.42,h*.25]]};
else if(t==='dsp')j={in:row(2,-w*.4,.06,h*.5),out:row(6,-.1,.05,h*.5),ac:[[w*.43,h*.5]]};
else if(t==='speaker'||t==='sub'||t==='mcv'||t==='tn24')j={in:[[-.06,h*.22],[.06,h*.22]]};
else if(t==='gen')j={out:[...row(8,-.42,.12,.5),...row(8,-.42,.12,.3)]};
else if(t==='light')j={ac:[[-.07,.12]],in:[[.07,.12]]};
else if(t==='led')j={ac:[[.6,.2]],in:[[-.6,.2]]};
else if(t==='dmx')j={ac:[[.35,.06]],out:[[-.3,.06]]};
else if(t==='laptop')j={ac:[[.14,.014]],out:[[-.14,.014]]};
else if(t==='mic')j={out:[[0,.15]]};
return JD[t]=j}
function panel(it,g){const t=it.e.t,J=JT(t);if(!J)return;const [w,h,d]=TY[t].s,all=[...(J.in||[]),...(J.out||[]),...(J.ac||[])],xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),m=.04,
x0=Math.min(...xs)-m,x1=Math.max(...xs)+m,y0=Math.max(0,Math.min(...ys)-m),y1=Math.max(Math.max(...ys)+m,y0+.05),bw=x1-x0,bh=y1-y0,cx=(x0+x1)/2,cy=(y0+y1)/2,S=600,W=Math.ceil(bw*S),Hh=Math.ceil(bh*S);
const mat=canvasMat('jk'+t,W,Hh,x=>{x.fillStyle='#16181c';x.fillRect(0,0,W,Hh);x.strokeStyle='#3a3d45';x.lineWidth=2;x.strokeRect(1,1,W-2,Hh-2);const R=Math.min(.018,bh*.3)*S,fs=Math.max(9,R*.9);x.font='bold '+fs+'px Arial';x.textAlign='center';
const grp=(a,c,lab)=>(a||[]).forEach((p,i)=>{const px=W*(.5-(p[0]-cx)/bw),py=Hh*(.5-(p[1]-cy)/bh);x.fillStyle=c;x.beginPath();x.arc(px,py,R,0,6.3);x.fill();x.fillStyle='#050505';x.beginPath();x.arc(px,py,R*.62,0,6.3);x.fill();
if(i===0){x.fillStyle='#ddd';x.fillText(lab,px,py>R*2.8?py-R-3:py+R+fs)}});
grp(J.in,'#2ecc40',t==='light'||t==='led'?'DMX IN':'IN');grp(J.out,'#ff851b',t==='dmx'?'DMX OUT':'OUT');grp(J.ac,'#3b82f6','AC')});
const pm=new THREE.Mesh(Pl(bw,bh),mat);pm.position.set(cx,cy,-d/2-.003);pm.rotation.y=PI;g.add(pm)}
const _m5=model;
model=function(it){const g=_m5(it),t=it.e.t;try{if(t==='speaker')bullet(it,g);else if(t==='mixer')consoleM(it,g);else if(t==='dsp')dspRack(it,g);panel(it,g)}catch(err){console.error('gear model',t,err)}g.userData.it=it;return g};
/* where a plug sits in the world (pure math), and which way the rear faces */
function jp(it,p){const d=TY[it.e.t].s[2],a=it.ry*PI/2,c=Math.cos(a),s=Math.sin(a),lz=-d/2-.01;return[it.x+p[0]*c+lz*s,it.y+p[1],it.z-p[0]*s+lz*c]}
function pick(it,kinds,i){const J=JT(it.e.t)||{};for(const k of kinds){const a=J[k];if(a&&a.length)return{p:a[i%a.length],wrap:i>=a.length}}return{p:[0,H(it)*.3],wrap:false}}
function ends(l){if(l.n!==links.length){l.n=links.length;l.oi=links.filter(x=>x.a===l.a&&x.t===l.t).indexOf(l);l.ii=links.filter(x=>x.b===l.b&&x.t===l.t).indexOf(l)}
const A=pick(l.a,['out','ac'],l.oi),B=pick(l.b,l.t==='p'?['ac','in']:['in','ac'],l.t==='p'?0:l.ii);return{a:jp(l.a,A.p),b:jp(l.b,B.p),wrap:A.wrap||B.wrap}}
const PG=new THREE.BoxGeometry(.035,.035,.07),PM=new THREE.MeshStandardMaterial({color:0x0a0a0a,roughness:.5,metalness:.3}),PP=new THREE.MeshStandardMaterial({color:0x1a1a1c,roughness:.5});
wireUpd=function(l){const e=ends(l),k=e.a.concat(e.b).map(v=>v.toFixed(2)).join();if(l.k===k)return;l.k=k;
const A=new THREE.Vector3(...e.a),B=new THREE.Vector3(...e.b),nrm=it=>{const a=it.ry*PI/2;return new THREE.Vector3(-Math.sin(a),0,-Math.cos(a))},na=nrm(l.a),nb=nrm(l.b),
A1=A.clone().addScaledVector(na,.18),B1=B.clone().addScaledVector(nb,.18),f=.03+(l.oi%3)*.012,o=((links.indexOf(l)%5)-2)*.04,m=A1.clone().lerp(B1,.5);
const c=new THREE.CatmullRomCurve3([A,A1,new THREE.Vector3(A1.x,f,A1.z),new THREE.Vector3(m.x+o,f,m.z+o),new THREE.Vector3(B1.x,f,B1.z),B1,B],false,'catmullrom',.3);
l.ln.geometry.dispose();l.ln.geometry=new THREE.TubeGeometry(c,56,l.ln.userData.r,6);
if(!l.ln.userData.pl){l.ln.userData.pl=[new THREE.Mesh(PG,l.t==='p'?PP:PM),new THREE.Mesh(PG,l.t==='p'?PP:PM)];l.ln.userData.pl.forEach(p=>{p.castShadow=true;l.ln.add(p)})}
[[A,na],[B,nb]].forEach(([P0,n],i)=>{const p=l.ln.userData.pl[i];p.position.copy(P0).addScaledVector(n,.03);p.rotation.y=Math.atan2(n.x,n.z)})};
window.GEAR={JT,jp,pick,ends};
})();
