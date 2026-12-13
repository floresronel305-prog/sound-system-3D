/* main loop */
function resize(){rd.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();if(comp)comp.setSize(innerWidth,innerHeight)}
addEventListener('resize',resize);
let last=performance.now(),ht=0;
const isOn=it=>it.e.t==='gen'?links.some(k=>k.a===it):!!(S.pw&&S.ok&&S.pw(it));
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000);last=t;
if(!ui){let fx=(K.KeyW?1:0)-(K.KeyS?1:0)-JY,rx=(K.KeyD?1:0)-(K.KeyA?1:0)+JX;const l=Math.hypot(fx,rx);if(l>1){fx/=l;rx/=l}const sp=(K.ShiftLeft||runT?8:4)*dt,f=[-Math.sin(P.yaw),-Math.cos(P.yaw)],r=[Math.cos(P.yaw),-Math.sin(P.yaw)];let nx=P.x+(f[0]*fx+r[0]*rx)*sp,nz=P.z+(f[1]*fx+r[1]*rx)*sp;nx=clamp(nx,-B.x,B.x);nz=clamp(nz,-B.z,B.z);if(Math.abs(nx)<2.2&&nz<-8.6)nz=P.z;P.x=nx;P.z=nz}
evalSys();
for(const it of items){if(it.loc!==cur||!it.m.visible)continue;if(it===carry){it.x=Math.round((P.x-Math.sin(P.yaw)*2.4)*2)/2;it.z=Math.round((P.z-Math.cos(P.yaw)*2.4)*2)/2;it.y=topAt(it,it.x,it.z)+.15;it.vy=0}else{const tg=topAt(it,it.x,it.z);if(it.y>tg+.001){it.vy-=20*dt;it.y+=it.vy*dt;if(it.y<=tg){it.y=tg;it.vy=0}}else{it.y=tg;it.vy=0}}
 it.m.position.set(it.x,it.y,it.z);it.m.rotation.y=it.ry*PI/2;const live=S.live.some(l=>l.s===it);it.cones.forEach(c=>c.position.z=c.userData.z+(live?beat*.035:0));
 const a=isOn(it);it.leds.forEach(m=>{m.emissive.copy(a?lin(m.userData.c):BLACK);m.emissiveIntensity=a?1.6+beat*.8:0});
 if(it.glow){const lit=it.e.t==='led'?(S.ok&&links.some(k=>k.b===it)):a,show=lit&&lightsOn&&(playing||it.e.t==='led'),c=hsl((t/3000+it.x*.1)%1,1,.5);it.glow.emissive.copy(show?c:BLACK);it.glow.emissiveIntensity=show?1.4+beat*2.2:0;
  if(it.beam){it.beam.visible=lit&&lightsOn;if(it.beam.visible){it.beam.material.color.copy(c);it.beam.material.opacity=playing?.1+beat*.14:.06}}}}
const lp=items.filter(i=>i.loc===cur&&i.e.t==='light'&&i!==carry&&S.pw&&S.ok&&S.pw(i)&&lightsOn);pool.forEach((p,k)=>{const i=lp[k];if(i){p.position.set(i.x,i.y+2,i.z);p.color.copy(hsl((t/2500+k*.25)%1,1,.5));p.intensity=playing?1.5+beat*3.5:.7}else p.intensity=0});
envUpdate(t,playing&&S.live.length>0,beat);
for(const l of links){l.ln.visible=l.a.loc===cur;const p=l.ln.geometry.attributes.position.array;p[0]=l.a.x;p[1]=l.a.y+H(l.a)*.6;p[2]=l.a.z;p[3]=l.b.x;p[4]=l.b.y+H(l.b)*.6;p[5]=l.b.z;l.ln.geometry.attributes.position.needsUpdate=true}
if(ev&&!ev.done){const ok=playing&&S.live.length&&S.spl>=ev.spl&&S.spl<=118&&S.spk>=ev.spk&&S.sub>=ev.sub&&S.lt>=ev.lt&&(!ev.lt||lightsOn);ev.t=clamp(ev.t+(ok?dt:-dt*.3),0,ev.hold);if(ev.t>=ev.hold){ev.done=true;const pay=Math.round(ev.pay*(1+S.bonus)*(1+(S.spl-ev.spl)/60));money+=pay;events++;$('info').innerHTML=`<h2>Event complete!</h2><p>${ev.n} at ${curLoc.n}<br>Earned <b>${peso(pay)}</b> (accessory bonus ${Math.round(S.bonus*100)}%). Company level ${level()}.</p><div class="g"><button onclick="home()">Return to warehouse</button><button onclick="closeP()">Keep playing</button></div>`;openP('info')}}
audioTick();
pl.position.set(P.x,0,P.z);pl.rotation.y=P.yaw;pl.visible=P.tp;const hd=new THREE.Vector3(P.x,1.6,P.z),d=dirv();if(P.tp){cam.position.copy(hd).addScaledVector(d,-4.2);cam.position.y=Math.max(.4,cam.position.y);cam.lookAt(hd)}else{cam.position.copy(hd);cam.lookAt(hd.clone().add(d))}
if(comp)comp.render();else rd.render(scene,cam);ht+=dt;if(ht>.15){ht=0;hud();if(ui==='mix')mixStat()}}
setScene('wh');let g0=COARSE?'low':'high';try{g0=localStorage.getItem('ussim3d_gfx')||g0}catch(e){}setGfx(g0);resize();openP('menu');requestAnimationFrame(frame);
