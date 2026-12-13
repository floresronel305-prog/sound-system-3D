/* main loop */
let maxPR=Math.min(devicePixelRatio,COARSE?1.5:2),pr=maxPR;
function resize(){rd.setPixelRatio(pr);rd.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();if(comp){if(comp.setPixelRatio)comp.setPixelRatio(pr);comp.setSize(innerWidth,innerHeight)}}
addEventListener('resize',resize);
/* dynamic resolution: trade sharpness for a steady frame rate on slower devices */
let fc=0,ft=0;function adapt(dt){fc++;ft+=dt;if(ft<2)return;const fps=fc/ft;fc=ft=0;const n=fps<45?Math.max(.7,pr-.15):fps>57?Math.min(maxPR,pr+.1):pr;if(Math.abs(n-pr)>.01){pr=n;resize()}}
let last=performance.now(),ht=0,et=1,st=0;const C=new THREE.Color(),HD=new THREE.Vector3(),LK=new THREE.Vector3(),HF=new THREE.Vector3(),DWN=new THREE.Vector3(0,-.2,0);
const col=(h,l)=>C.setHSL(h%1,1,l).convertSRGBToLinear();
const isOn=it=>{const t=it.e.t;if(t==='gen')return links.some(k=>k.a===it);if(t==='mic')return S.sig.has(it)||links.some(k=>k.a===it&&S.pw&&S.pw(k.b));return!!(S.pw&&S.ok&&S.pw(it))};
const CTX={t:0,dt:0,on:false,play:false,lvl:0};
function frame(t){requestAnimationFrame(frame);const raw=Math.max(0,(t-last)/1000),dt=Math.min(.05,raw);last=t;if(document.hidden)return;if(raw<.5)adapt(raw);ctlTick(dt);
if(!ui){let fx=(K.KeyW?1:0)-(K.KeyS?1:0)-JY-GP.my,rx=(K.KeyD?1:0)-(K.KeyA?1:0)+JX+GP.mx;const l=Math.hypot(fx,rx);if(l>1){fx/=l;rx/=l}const sp=(K.ShiftLeft||K.ShiftRight||runT||GP.run?8:4)*dt,f=[-Math.sin(P.yaw),-Math.cos(P.yaw)],r=[Math.cos(P.yaw),-Math.sin(P.yaw)];let nx=clamp(P.x+(f[0]*fx+r[0]*rx)*sp,-B.x,B.x),nz=clamp(P.z+(f[1]*fx+r[1]*rx)*sp,-B.z,B.z);const q=walk(P.x,P.z,nx,nz);P.x=q[0];P.z=q[1]}
et+=dt;if(dirty||et>.1){et=0;evalSys();dirty=false}
let moved=!!carry;
for(const it of items){if(it.loc!==cur||!it.m.visible)continue;if(it===carry){it.x=Math.round((P.x-Math.sin(P.yaw)*2.4)*2)/2;it.z=Math.round((P.z-Math.cos(P.yaw)*2.4)*2)/2;it.y=topAt(it,it.x,it.z)+.15;it.vy=0}else{const tg=topAt(it,it.x,it.z);if(it.y>tg+.001){moved=true;it.vy-=20*dt;it.y+=it.vy*dt;if(it.y<=tg){it.y=tg;it.vy=0}}else{it.y=tg;it.vy=0}}
 it.m.position.set(it.x,it.y,it.z);it.m.rotation.y=it.ry*PI/2;const live=it.cones.length&&S.live.some(l=>l.s===it);it.cones.forEach(c=>c.position.z=c.userData.z+(live&&playing?beat*.06:0));
 const a=(it.leds.length||it.glow||it.anim)&&isOn(it);
 if(it.anim){CTX.t=t;CTX.dt=dt;CTX.on=a;CTX.play=playing;CTX.lvl=playing&&S.sig.has(it)?clamp((.2+beat*.8)*(.35+mix.master*.65)*(mix.master>0),0,1):0;it.anim(CTX)}it.leds.forEach(m=>{if(a)m.emissive.set(m.userData.c).convertSRGBToLinear();else m.emissive.copy(BLACK);m.emissiveIntensity=a?1.6+beat*.8:0});
 if(it.glow){const lit=it.e.t==='led'?(S.ok&&links.some(k=>k.b===it)):a,show=lit&&lightsOn&&(playing||it.e.t==='led'),c=it.e.t==='light'?lcol(it,t):col(t/3000+Math.abs(it.x)*.1,.5);it.glow.emissive.copy(show?c:BLACK);it.glow.emissiveIntensity=show?1.4+beat*2.2:0;
  if(it.beam){it.beam.visible=lit&&lightsOn;if(it.beam.visible){it.beam.material.color.copy(c);it.beam.material.opacity=playing?.2+beat*.28:.1}}}}
let k=0;if(lightsOn&&S.pw&&S.ok)for(const i of items){if(k>=4)break;if(i.loc===cur&&i.e.t==='light'&&i!==carry&&S.pw(i)){const p=pool[k];p.position.set(i.x,i.y+2,i.z);p.color.copy(lcol(i,t));p.intensity=playing?1.5+beat*3.5:.7;k++}}for(;k<4;k++)pool[k].intensity=0;
envUpdate(t,playing&&S.live.length>0,beat);
for(const l of links){l.ln.visible=l.a.loc===cur;if(l.ln.visible)wireUpd(l)}
if(ev&&!ev.done){const ok=playing&&S.live.length&&S.spl>=ev.spl&&S.spl<=118&&S.spk>=ev.spk&&S.sub>=ev.sub&&S.lt>=ev.lt&&(!ev.lt||lightsOn);ev.t=clamp(ev.t+(ok?dt:-dt*.3),0,ev.hold);if(ev.t>=ev.hold){ev.done=true;const pay=Math.round(ev.pay*(1+S.bonus)*(1+(S.spl-ev.spl)/60));money+=pay;events++;save(true);openP('info');panel('info','Event complete!','',`<p>${ev.n} at ${curLoc.n}<br>Earned <b>${peso(pay)}</b> (accessory bonus ${Math.round(S.bonus*100)}%). Company level ${level()}.</p><div class="g3"><button class="primary" onclick="home()">Return to warehouse</button><button onclick="closeP()">Keep playing</button></div>`)}}
audioTick();
pl.position.set(P.x,0,P.z);pl.rotation.y=P.yaw;pl.visible=P.tp&&!playing;HD.set(P.x,1.6,P.z);const d=dirv();if(P.tp){cam.position.copy(HD).addScaledVector(HF.set(-Math.sin(P.yaw),0,-Math.cos(P.yaw)),-4.2);cam.position.y=2.4;cam.lookAt(LK.copy(cam.position).add(d).add(DWN))}else{cam.position.copy(HD);cam.lookAt(LK.copy(HD).add(d))}
/* shadows are the costliest pass: refresh them ~15x a second, or right away when gear moves */
st+=dt;if(moved||st>.066){st=0;rd.shadowMap.needsUpdate=true}
if(comp)comp.render();else rd.render(scene,cam);ht+=dt;if(ht>.12){ht=0;hud();actions();if(ui==='mix')mixStat()}}
setScene('wh');let g0=COARSE?'low':'high';try{g0=localStorage.getItem('ussim3d_gfx')||g0}catch(e){}setGfx(g0);resize();load(true);openP('menu');requestAnimationFrame(frame);
