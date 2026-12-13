/* studio.js: realistic cables, DMX lighting, laptop + Virtual DJ, processors, setup templates, music library access */
/* ---- cables: dark speakon/XLR runs and orange power cords laid on the floor, rear to rear ---- */
function mkWire(t){const m=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshStandardMaterial({color:t==='p'?0xd2691e:0x0d0d0f,roughness:.65}));m.userData.r=t==='p'?.02:.011;m.frustumCulled=false;m.castShadow=true;return m}
function rear(it){const z=-TY[it.e.t].s[2]/2-.03,a=it.ry*PI/2;return new THREE.Vector3(it.x+z*Math.sin(a),it.y+H(it)*.3,it.z+z*Math.cos(a))}
function wireUpd(l){const a=rear(l.a),b=rear(l.b),k=[a.x,a.y,a.z,b.x,b.y,b.z].map(v=>v.toFixed(2)).join();if(l.k===k)return;l.k=k;
const f=Math.max(.03,Math.min(a.y,b.y)+.02),o=((links.indexOf(l)%5)-2)*.05,m=a.clone().lerp(b,.5);
const c=new THREE.CatmullRomCurve3([a,new THREE.Vector3(a.x,f,a.z),new THREE.Vector3(m.x+o,f,m.z+o),new THREE.Vector3(b.x,f,b.z),b],false,'catmullrom',.3);
l.ln.geometry.dispose();l.ln.geometry=new THREE.TubeGeometry(c,40,l.ln.userData.r,6)}
/* ---- DMX: lights follow the DMX controller program when they are cabled to a powered one ---- */
const LC=new THREE.Color(),DMX={prog:'auto',dim:1,hue:.6,pan:0,tilt:0,spd:1};
const dmxLive=it=>links.some(k=>k.a.e.t==='dmx'&&k.b===it&&S.pw&&S.pw(k.a));
function lcol(it,t){const u=it.uid,sp=dmxLive(it)?DMX.spd:1;let h=t/3000+Math.abs(it.x)*.1,dm=1,pan=.45*Math.sin(t*.0012+u*2),tl=.35*Math.sin(t*.0017+u);
if(sp!==1||dmxLive(it)){const p=DMX.prog,ph=(u%8)/8,s=t*.001*sp;
if(p==='auto'){h=t*.0003*sp+ph;pan=.5*Math.sin(s+ph*6.28);tl=.35*Math.sin(s*1.3+ph*6.28)}
else if(p==='chase'){h=ph+Math.floor(t*.002*sp)*.17;dm=Math.floor(t*.005*sp)%4===u%4?1:.07;pan=.3*Math.sin(s);tl=.2}
else if(p==='sweep'){h=DMX.hue;pan=.7*Math.sin(s*1.5);tl=.5*Math.sin(s*.8)}
else if(p==='strobe'){h=DMX.hue;dm=Math.floor(t/(60/sp))%2?1:0;pan=0;tl=.1}
else if(p==='sound'){h=t*.0002+ph;dm=.2+beat*.8;pan=.4*Math.sin(s+ph*6.28)*(.3+beat);tl=.3*beat}
else{h=DMX.hue;pan=DMX.pan;tl=DMX.tilt}dm*=DMX.dim}
it.fx={pan,tilt:tl};return LC.setHSL(((h%1)+1)%1,1,.5).convertSRGBToLinear().multiplyScalar(dm)}
/* ---- models: laptop, DMX desk, DMX-driven moving heads ---- */
const cvTex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t};
const _model=model;
model=function(it){const g=_model(it),t=it.e.t,B=THREE.BoxGeometry;
const P=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
if(t==='light'){const hd=g.children.find(c=>c.children.includes(it.beam));it.anim=c=>{const m=c.on&&c.play&&lightsOn,f=it.fx||{pan:0,tilt:0};hd.rotation.x=m?.6+f.tilt:.6;hd.rotation.z=m?f.pan:0}}
else if(t==='laptop'){g.clear();const al=new THREE.MeshStandardMaterial({color:0x9aa0a8,metalness:.9,roughness:.35}),sm=new THREE.MeshBasicMaterial({map:cvTex(256,160,x=>{x.fillStyle='#0a0d13';x.fillRect(0,0,256,160);x.fillStyle='#1a2233';x.fillRect(0,0,256,14);x.fillStyle='#fff';x.font='bold 10px Arial';x.fillText('VIRTUAL DJ',6,11);for(const[cx,k]of[[64,'#3b82f6'],[192,'#ef4444']]){x.strokeStyle=k;x.lineWidth=4;x.beginPath();x.arc(cx,60,32,0,6.3);x.stroke();for(let i=0;i<48;i++){x.fillStyle=k;const h=6+Math.abs(Math.sin(i*.7+cx))*22;x.fillRect(cx-60+i*2.5,138-h/2,1.6,h)}}x.fillStyle='#222';x.fillRect(108,30,40,60)})});
P(new B(.38,.018,.26),al,0,.009,0);P(new THREE.PlaneGeometry(.32,.12),new THREE.MeshBasicMaterial({color:0x101114}),0,.0195,.04).rotation.x=-PI/2;
const pv=new THREE.Group(),tl=new THREE.Group();pv.position.set(0,.018,.13);pv.rotation.y=PI;tl.rotation.x=-.28;pv.add(tl);g.add(pv);
const lid=new THREE.Mesh(new B(.38,.25,.01),al);lid.position.y=.125;tl.add(lid);const sc=new THREE.Mesh(new THREE.PlaneGeometry(.35,.22),sm);sc.position.set(0,.125,.0055);tl.add(sc);it.anim=c=>sm.color.setScalar(c.on?1:.04)}
else if(t==='dmx'){g.clear();const bd=new THREE.MeshStandardMaterial({color:0x15171b,metalness:.5,roughness:.5});P(new B(.9,.1,.5),bd,0,.05,0);
const tp=new THREE.Mesh(new THREE.PlaneGeometry(.86,.46),new THREE.MeshBasicMaterial({map:cvTex(512,276,x=>{x.fillStyle='#1b1e24';x.fillRect(0,0,512,276);for(let i=0;i<16;i++){const cx=24+i*29;x.fillStyle='#050505';x.fillRect(cx-2,40,4,150);x.fillStyle='#ddd';x.fillRect(cx-9,60+(i*37%100),18,12);x.fillStyle=['#e33','#3b3','#38e','#ea3'][i%4];x.fillRect(cx-8,205,16,10);x.fillStyle='#777';x.fillRect(cx-8,225,16,22)}x.fillStyle='#052';x.fillRect(10,6,120,24);x.fillStyle='#3f6';x.font='bold 16px monospace';x.fillText('DMX 512  U1',16,24)})}));tp.rotation.x=-PI/2;tp.position.y=.101;g.add(tp)}
return g};
/* ---- placement: slots (templates), laptop sits on the mixer ---- */
const _inst=install;
install=function(it,done){if(it.sl){const v=cur!=='wh',[x,dz,lv]=it.sl;it.ry=v?2:0;it.vy=0;it.x=x;it.z=v?15+dz:-3-dz;it.y=base(it.x,it.z)+lv*H(it);return}
if(it.e.t==='laptop'){const m=done.find(o=>o.e.t==='mixer'&&!done.some(p=>p.e.t==='laptop'&&p.x===o.x&&p.y>=o.y+H(o)-.01));if(m){it.ry=m.ry;it.x=m.x;it.z=m.z;it.y=m.y+H(m);it.vy=0;return}}_inst(it,done)};
const _ul=unlink;unlink=function(it){it.sl=null;_ul(it)};
function beltify(it){if(it.belted)return;it.belted=1;const [w,h,d]=TY[it.e.t].s,m=new THREE.MeshStandardMaterial({color:0xf2b705,roughness:.8});for(const y of[.14,.86]){const b=new THREE.Mesh(new THREE.BoxGeometry(w*1.004,.05,d*1.012),m);b.position.set(0,h*y,0);it.m.add(b)}}
const _save=save;save=function(q){_save(q);try{const d=JSON.parse(localStorage.getItem('ussim3d'));d.items.forEach((a,i)=>{if(items[i]&&items[i].sl)a[7]=items[i].sl});localStorage.setItem('ussim3d',JSON.stringify(d))}catch(e){}};
const _load=load;load=function(q){const ok=_load(q);if(ok)try{JSON.parse(localStorage.getItem('ussim3d')).items.forEach((a,i)=>{if(a[7]&&items[i]){items[i].sl=a[7];if(isSub(items[i].e.t))beltify(items[i])}})}catch(e){}return ok};
/* ---- audio: processors (mid EQ, sub, compressor, limiter, echo) and a second deck ---- */
const FX={mid:0,sub:0,thr:-18,rat:4,lim:-1,dly:0,xf:.5,vA:1,vB:1},dB={on:false,i:-1};let md,sb,cp2,lm,dl,fb,dg,elB;
const dBon=()=>dB.on;
function fxInit(){if(!AC||fxInit.d)return;fxInit.d=1;md=AC.createBiquadFilter();md.type='peaking';md.frequency.value=1000;sb=AC.createBiquadFilter();sb.type='peaking';sb.frequency.value=60;cp2=AC.createDynamicsCompressor();lm=AC.createDynamicsCompressor();lm.ratio.value=20;lm.attack.value=.001;lm.knee.value=0;dl=AC.createDelay(1);dl.delayTime.value=.375;fb=AC.createGain();fb.gain.value=.35;dg=AC.createGain();dg.gain.value=0;
tre.disconnect();tre.connect(md);tre.connect(an);md.connect(sb);sb.connect(cp2);cp2.connect(lm);lm.connect(mst);md.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(dg);dg.connect(cp2);
elB=new Audio();AC.createMediaElementSource(elB).connect(bas);elB.onended=()=>{dB.on=false;dB.i=-1;if(ui==='dj')djRender()};fxApply()}
function fxApply(){if(!md)return;md.gain.value=FX.mid;sb.gain.value=FX.sub;cp2.threshold.value=FX.thr;cp2.ratio.value=FX.rat;lm.threshold.value=FX.lim;dg.gain.value=FX.dly;const a=Math.cos(FX.xf*PI/2),b=Math.sin(FX.xf*PI/2);el.volume=clamp(FX.vA*a*1.414,0,1);elB.volume=clamp(FX.vB*b*1.414,0,1)}
const _ai=aInit;aInit=function(){_ai();fxInit();fxApply()};
const _tp=togPlay;togPlay=function(){_tp();if(!playing&&elB){elB.pause();dB.on=false}};
function dbPlay(i){aInit();if(!tracks[i])return;elB.src=tracks[i].url;fxApply();elB.play().catch(()=>msg('Tap again to start'));dB.on=true;dB.i=i;playing=true;djRender()}
function dbStop(){if(elB)elB.pause();dB.on=false;dB.i=-1;djRender()}
/* ---- music library: allow one folder (e.g. Music) and every song in it appears as a track ---- */
const AUD=/\.(mp3|wav|ogg|m4a|aac|flac|opus|webm)$/i,hOpen=()=>new Promise(r=>{const q=indexedDB.open('ussim3d_dir',1);q.onupgradeneeded=()=>q.result.createObjectStore('h');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)});
async function hGet(){const d=await hOpen();return d?new Promise(r=>{const q=d.transaction('h').objectStore('h').get('m');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}):null}
async function hPut(h){const d=await hOpen();if(d)d.transaction('h','readwrite').objectStore('h').put(h,'m')}
async function scanDir(h,o){for await(const [n,e] of h.entries()){if(o.n>=1500)return;if(e.kind==='directory')await scanDir(e,o);else if(AUD.test(n)){const f=await e.getFile(),nm=n.replace(/\.[^.]+$/,'');if(!tracks.some(t=>t.n===nm&&t.lib)){tracks.push({n:nm,url:URL.createObjectURL(f),lib:1});o.n++}}}}
async function allowMusic(){if(!window.showDirectoryPicker){msg('Hindi suportado ang folder access dito. Pumili ng maraming files.');$('mf').click();return}
try{let h=await hGet();if(!(h&&await h.requestPermission({mode:'read'})==='granted'))h=await showDirectoryPicker({id:'music',mode:'read',startIn:'music'});await hPut(h);const o={n:0};await scanDir(h,o);msg(o.n+' kanta ang nadagdag mula sa folder');if(ui==='dj')djRender();if(ui==='mix')mixRender()}catch(e){msg('Hindi na-allow ang music access')}}
/* ---- panels ---- */
const sl=(l,a,b,v,fx,s)=>`<label>${l}<input type="range" min="${a}" max="${b}" step="${s||1}" value="${v}" oninput="${fx}"></label>`;
const lap=()=>items.find(i=>i.e.t==='laptop'&&i.loc===cur&&S.pw&&S.pw(i));
function djRender(){const L=lap();if(!L){panel('dj','Virtual DJ','No laptop',`<p>Walang naka-power na DJ Laptop sa rig. Mag-spawn ng setup o bumili ng <b>DJ Laptop</b> sa Shop (naka-wire na agad).</p><div class="g2"><button class="primary" onclick="openP('spawn')">🧰 Setups</button><button onclick="openP('shop')">🛒 Shop</button></div>`);return}
const row=(t,i)=>`<div class="row"><span>${i===tIdx?'A▶ ':''}${i===dB.i?'B▶ ':''}${esc(t.n)}</span><span><button onclick="selTrack(${i});fxApply();djRender()">A</button> <button onclick="dbPlay(${i})">B</button></span></div>`;
const pb=['auto','chase','sweep','strobe','sound','manual'];
panel('dj','Virtual DJ · '+L.e.n,playing?'● Live':'Stopped',`<div class="g3"><button class="primary" onclick="togPlay();djRender()">${playing?'■ Stop all':'▶ Play'}</button><button onclick="dbStop()">Stop deck B</button><button onclick="allowMusic()">🎵 Allow music access</button></div>
<h3>Mixer</h3>${sl('Crossfader A ⟷ B',0,100,FX.xf*100,'FX.xf=this.value/100;fxApply()')}${sl('Channel 1 (A)',0,100,FX.vA*100,'FX.vA=this.value/100;fxApply()')}${sl('Channel 2 (B)',0,100,FX.vB*100,'FX.vB=this.value/100;fxApply()')}${sl('Master',0,100,mix.master*100,'mix.master=this.value/100')}${sl('EQ Low',-12,12,mix.bass,'mix.bass=+this.value;applyEQ()')}${sl('EQ Mid',-12,12,FX.mid,'FX.mid=+this.value;fxApply()')}${sl('EQ High',-12,12,mix.treb,'mix.treb=+this.value;applyEQ()')}
<h3>Processor</h3>${sl('Sub boost (60 Hz)',-12,12,FX.sub,'FX.sub=+this.value;fxApply()')}${sl('Compressor threshold dB',-50,0,FX.thr,'FX.thr=+this.value;fxApply()')}${sl('Compressor ratio',1,20,FX.rat,'FX.rat=+this.value;fxApply()')}${sl('Limiter dB',-20,0,FX.lim,'FX.lim=+this.value;fxApply()')}${sl('Echo',0,80,FX.dly*100,'FX.dly=this.value/100;fxApply()')}
<h3>DMX lights ${links.some(k=>k.a.e.t==='dmx')?'':'(walang DMX controller, auto lang)'}</h3><div class="g3">${pb.map(p=>`<button class="${DMX.prog===p?'on':''}" onclick="DMX.prog='${p}';djRender()">${p}</button>`).join('')}</div>${sl('Dimmer',0,100,DMX.dim*100,'DMX.dim=this.value/100')}${sl('Color',0,100,DMX.hue*100,'DMX.hue=this.value/100')}${sl('Pan',-100,100,DMX.pan*100,'DMX.pan=this.value/100')}${sl('Tilt',-60,60,DMX.tilt*100,'DMX.tilt=this.value/100')}${sl('Speed',1,30,DMX.spd*10,'DMX.spd=this.value/10')}
<h3>Library (${tracks.length})</h3><button onclick="$('mf').click()">+ Add files</button>${tracks.slice(0,200).map(row).join('')||'<p>Walang kanta. Pindutin ang Allow music access.</p>'}`)}
function spawnRender(){panel('spawn','Sound System Setups','Template',`<p>Naka-wire na agad ang lahat (power, signal, DMX).</p><div class="cards">
<div class="card"><div><b>🔥 Big Battle Rig</b><small>MCV 18 (6×3) · TN24 16 (8×2) · 20 Broadway amps · belts · laptop · mixer · DMX · DSP · 4 gens</small></div><button class="battle" onclick="spawnBig()">Spawn</button></div>
<div class="card"><div><b>🎤 Pro Concert</b><small>8 tops · 4 subs · 4 amps · trusses · lights · LED</small></div><button class="primary" onclick="setup('pro')">Spawn</button></div>
<div class="card"><div><b>⚡ Battle (classic)</b><small>TN24 + MCV mix</small></div><button class="primary" onclick="setup('battle')">Spawn</button></div>
<div class="card"><div><b>🎧 Mobile Disco</b><small>4 tops · 2 subs · 1 amp · 4 lights · laptop · DMX</small></div><button class="primary" onclick="setup('disco')">Spawn</button></div>
<div class="card"><div><b>🎉 Fiesta Basic</b><small>2 tops · 1 sub · 1 amp · laptop</small></div><button class="primary" onclick="setup('fiesta')">Spawn</button></div></div>`)}
function spawnBig(){if(items.length&&!confirm('Palitan ang kasalukuyang gear ng Big Battle Rig?'))return;reset();mode='battle';mix.master=.85;lightsOn=true;setScene('e');
const add=(t,n,m,lay,b)=>{const e=CAT.find(c=>c.t===t&&c.m===m&&(!b||c.b===b));for(let i=0;i<n;i++){const it=addItem(e.id,cur,0,0,0);it.paid=0;if(lay){it.sl=lay(i);if(isSub(t))beltify(it)}}};
add('gen',4,13);add('mixer',1,13);add('dsp',1,13);add('dmx',1,13);add('laptop',1,12);add('cable',1,5);add('conn',1,5);
add('truss',2,6,i=>[i?6.5:-6.5,1,0]);add('light',12,12,i=>[-5.5+i,-3.2,0]);add('led',2,13,i=>[i?7:-7,4.3,0]);
add('mcv',16,13,i=>[-3.325+i%8*.95,0,i/8|0],'Broadway');add('mcv',18,13,i=>[-2.375+i%6*.95,1.5,i/6|0],'Broadway');add('speaker',8,13,i=>[-2.1+i*.6,1.5,3*TY.mcv.s[1]/TY.speaker.s[1]],'Broadway');add('amp',20,2,i=>[-3.6+i%10*.8,4.4,i/10|0],'Broadway');
arrange();items.forEach(i=>i.m.visible=true);autoWire(true);startEvent();save(true);closeP();msg('Big Battle Rig ready. Buksan ang DJ at pindutin ang Play')}
Object.assign(SETUPS,{disco:{n:'Mobile Disco',mode:'disco',at:'g',list:[['gen',1,12],['mixer',1,8],['laptop',1,8],['dmx',1,8],['amp',1,2],['speaker',4,9],['mcv',2,9],['light',4,8]]},fiesta:{n:'Fiesta Basic',mode:'fiesta',at:'b',list:[['gen',1,11],['mixer',1,6],['laptop',1,6],['amp',1,1],['speaker',2,7],['mcv',1,7]]}});
SETUPS.pro.list.push(['laptop',1,10],['dmx',1,10]);SETUPS.battle.list.push(['laptop',1,10],['dmx',1,10]);
RENDER.spawn=spawnRender;RENDER.dj=djRender;
const _mr=mixRender;mixRender=function(){_mr();const b=$('mix').querySelector('.body');if(b)b.insertAdjacentHTML('beforeend','<button class="primary wide" onclick="openP(\'dj\')">💻 Virtual DJ + Processors + DMX</button><button class="wide" onclick="allowMusic()">🎵 Allow music access (buong folder)</button>')};

/* ---- reference look: deep black rack amps (vents, VU meters, breakers, 220 readouts), studded folded-horn bass bins, horn tops ---- */
const stud=()=>cvTex(256,256,x=>{x.fillStyle='#17181b';x.fillRect(0,0,256,256);x.fillStyle='#3a3c42';for(let i=8;i<256;i+=22)for(let j=8;j<256;j+=22){x.beginPath();x.arc(i,j,2.2,0,6.3);x.fill()}});
const _m2=model;
model=function(it){const e=it.e,t=e.t;if(!['amp','mcv','tn24','speaker'].includes(t))return _m2(it);const g=_m2(it);g.clear();it.anim=null;it.cones=[];it.leds=[];
const [w,h,d]=TY[t].s,z=d/2,M=(geo,m,x,y,zz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,zz);o.castShadow=true;o.receiveShadow=true;g.add(o);return o},Bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),Pl=(a,b)=>new THREE.PlaneGeometry(a,b);
const blk=shared(0x0c0c0e,{roughness:.7,metalness:.3}),wht=shared(0xeeeeee,{roughness:.5}),blu=shared(0x1d6fff,{emissive:0x0a3a99,roughness:.4});
if(t==='amp'){M(Bx(w,h,d),blk,0,h/2,0);M(Bx(w*1.14,h*1.02,.03),shared(0x101114,{metalness:.6,roughness:.4}),0,h/2,z);const F=z+.02,an=[];
if(e.b==='Turbulence'){const hd=shared(0x050506,{roughness:.6}),kb=shared(0x141416,{metalness:.4});
for(const s of[-1,1]){M(Pl(w*.3,h*.34),vent(),s*w*.3,h*.8,F);M(Pl(w*.3,h*.3),vent(),s*w*.3,h*.2,F);M(Bx(.025,h*.6,.045),hd,s*w*.52,h*.5,F+.02);
const kn=M(new THREE.CylinderGeometry(.032,.036,.03,18),kb,s*w*.12,h*.66,F+.015);kn.rotation.x=PI/2;an.push(c=>kn.rotation.y=2.3-mix.master*4.6);
const ls=[];for(let i=0;i<6;i++)ls.push(M(Bx(.014,.012,.006),LM.off,s*.03,h*.5+i*.02,F+.004));an.push(c=>{const n=c.on?Math.max(1,Math.round(c.lvl*6)):0;ls.forEach((m,i)=>m.material=i<n?(i<3?LM.g:i<5?LM.y:LM.r):LM.off)})}
M(Pl(w*.5,h*.1),label('Turbulence'),0,h*.84,F);M(Pl(w*.6,h*.09),label('B-2 SPIRIT BOMBER'),0,h*.34,F);
M(Bx(.07,.11,.03),wht,0,h*.18,F+.012);const rl=M(Bx(.045,.045,.03),shared(0xd01818),0,h*.18+.022,F+.03);an.push(c=>rl.position.y=h*.18+(c.on?.022:-.022))}
else{
for(const s of[-1,1]){M(Pl(w*.3,h*.3),vent(),s*w*.3,h*.78,F);M(Bx(.025,h*.6,.045),shared(0x050506,{roughness:.6}),s*w*.52,h*.5,F+.02);
const kn=M(new THREE.CylinderGeometry(.022,.025,.025,16),shared(0x141416,{metalness:.4}),s*.05,h*.9,F+.012);kn.rotation.x=PI/2;an.push(c=>kn.rotation.y=2.3-mix.master*4.6);
const ls=[];for(let i=0;i<6;i++)ls.push(M(Bx(.012,.01,.006),LM.off,s*.012,h*.74+i*.016,F+.004));an.push(c=>{const n=c.on?Math.max(1,Math.round(c.lvl*6)):0;ls.forEach((m,i)=>m.material=i<n?(i<3?LM.g:i<5?LM.y:LM.r):LM.off)});
M(Pl(.12,.05),volts(),s*.085,h*.55,F);M(Bx(.045,.085,.03),wht,s*.075,h*.3,F+.012);const lv=M(Bx(.03,.035,.03),shared(0x1f4fd1),s*.075,h*.3+.02,F+.03);an.push(c=>lv.position.y=h*.3+(c.on?.02:-.02));
M(Pl(w*.27,h*.34),dial(),s*w*.34,h*.22,F);const nd=M(Bx(.004,.07,.003).translate(0,.035,0),shared(0xcc1111),s*w*.34,h*.12,F+.004);let v=.85;an.push(c=>{v+=((c.on?.6-c.lvl*1.35:.85)-v)*Math.min(1,c.dt*12);nd.rotation.z=v})}
M(Pl(w*.26,h*.12),label(e.b||'AMP'),-w*.3,h*.55,F);M(Pl(w*.26,h*.12),label(e.w/1000+'K'),w*.3,h*.55,F);
}it.anim=c=>{for(const f of an)f(c)}}
else if(t==='speaker'){M(Bx(w,h,d),blk,0,h/2,0);const F=z+.003,cw=w*.44,ch=h*.44;for(const cx of[-1,1])for(const cy of[0,1]){const x=cx*w*.24,y=h*(.28+cy*.44);M(Pl(cw,ch),shared(0x050506),x,y,F);const hn=M(new THREE.CylinderGeometry(cw*.45,cw*.2,.14,4),shared(0x111114,{roughness:.5}),x,y,z-.06);hn.rotation.x=PI/2;hn.rotation.y=PI/4}
for(const s of[-1,1])M(Bx(.012,h*.9,.012),blu,s*(w/2-.01),h/2,z);const c=new THREE.Group();c.position.z=c.userData.z=z-.1;g.add(c);c.add(M(new THREE.CircleGeometry(.04,12),shared(0x222226),0,h*.5,0));it.cones.push(c)}
else{M(Bx(w,h,d),blk,0,h/2,0);const F=z+.002;M(Pl(w*.96,h*.46),new THREE.MeshStandardMaterial({map:stud(),roughness:.8}),0,h*.76,F);M(Pl(w*.96,h*.5),shared(0x030304),0,h*.25,F);
for(const x of[-.23,.23])M(Bx(.03,h*.5,.3),blk,w*x,h*.25,z-.15);M(Bx(w*.96,.03,.3),blk,0,h*.25,z-.15);
const c=new THREE.Group();c.position.z=c.userData.z=z-.35;g.add(c);const cn=M(new THREE.CylinderGeometry(w*.28,w*.1,.12,20,1,true),shared(0x1b1b20,{side:THREE.DoubleSide}),0,h*.25,0);g.remove(cn);cn.position.set(0,h*.25,0);cn.rotation.x=PI/2;c.add(cn);it.cones.push(c);
for(const x of[-1,1])for(const y of[0,1])M(Bx(.07,.07,.07),shared(0xc9ced6,{metalness:.85,roughness:.3}),x*w/2,y*h,z)}
g.userData.it=it;return g};
