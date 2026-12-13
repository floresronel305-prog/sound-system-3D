
/* environment: warehouse, event hall, outdoor plaza, arena, sky, stage, crowd */
const DUM=new THREE.Object3D();
let env=null,B={x:20,z:16},ledMat=null,crowd=null,sbeams=[];
function build(l){if(env){env.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;if(m){if(m.map&&m.map.userData&&m.map.userData.own)m.map.dispose();m.dispose()}});scene.remove(env)}env=new THREE.Group();scene.add(env);crowd=null;sbeams=[];ledMat=null;
const ind=l.k==='wh'||l.k==='hall',night=!!l.night,ZD=l.k==='wh'?18:28,E=(g,m,x,y,z,c)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=c!==false;o.receiveShadow=true;env.add(o);return o},bx=(w,h,d,m,x,y,z,c)=>E(new THREE.BoxGeometry(w,h,d),m,x,y,z,c);
const steel=Mt(0xc4c8d0,{metalness:1,roughness:.3}),blk=Mt(0x141416,{metalness:.4,roughness:.5});
scene.environment=ind?envMap('in','#3a3f4a','#6a7080','#3a3a3a',5):night?envMap('n','#05070f','#1a2038','#0a0a0a',1.5):envMap('d','#5b9bff','#dbeaff','#59713d',3);
scene.background=lin(ind?'#14161c':night?'#070a18':'#8cbcf0');scene.fog=new THREE.Fog(lin(ind?'#14161c':night?'#0a0e20':'#b9d3ee'),ind?30:40,ind?100:170);
hemi.intensity=ind?.25:night?.12:.35;sun.intensity=ind?.7:night?.18:1.5;sun.color.set(night?0x8fa0ff:0xfff1dd);lamps.forEach(p=>p.intensity=ind?.9:0);
const gk=l.k==='wh'?['concrete',50]:l.k==='hall'?['wood',120]:l.k==='arena'?['dirt',40]:['grass',60];
E(new THREE.PlaneGeometry(260,260),SM(gk[0],gk[1],gk[1],0xffffff,{roughness:.92,bumpScale:ind?1.2:2}),0,0,0,false).rotation.x=-PI/2;
B=ind?{x:19.5,z:ZD-1.5}:{x:48,z:48};
if(!ind){const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);if(night){gr.addColorStop(0,'#02030a');gr.addColorStop(.5,'#0b1230');gr.addColorStop(.52,'#121a38');gr.addColorStop(1,'#0a0e20')}else{gr.addColorStop(0,'#2f6fd0');gr.addColorStop(.5,'#b9d6f5');gr.addColorStop(.52,'#9ab87a');gr.addColorStop(1,'#6f8f55')}x.fillStyle=gr;x.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.userData={own:1};t.encoding=THREE.sRGBEncoding;env.add(new THREE.Mesh(new THREE.SphereGeometry(350,24,16),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,depthWrite:false})));
const rc=document.createElement('canvas');rc.width=rc.height=64;const rx=rc.getContext('2d'),rg=rx.createRadialGradient(32,32,0,32,32,32);rg.addColorStop(0,'rgba(255,255,255,1)');rg.addColorStop(.25,'rgba(255,255,255,.35)');rg.addColorStop(1,'rgba(255,255,255,0)');rx.fillStyle=rg;rx.fillRect(0,0,64,64);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(rc),blending:THREE.AdditiveBlending,fog:false,depthWrite:false,color:night?new THREE.Color(.5,.6,1):new THREE.Color(3,2.6,1.8)}));sp.position.set(150,170,100);sp.scale.set(night?40:90,night?40:90,1);env.add(sp);
if(night){const p=new Float32Array(1800);for(let i=0;i<600;i++){const a=R()*6.28,b=.15+R()*1.3;p[i*3]=Math.cos(a)*Math.cos(b)*300;p[i*3+1]=Math.sin(b)*300;p[i*3+2]=Math.sin(a)*Math.cos(b)*300}const gs=new THREE.BufferGeometry();gs.setAttribute('position',new THREE.BufferAttribute(p,3));env.add(new THREE.Points(gs,new THREE.PointsMaterial({size:1.6,sizeAttenuation:false,fog:false,color:0xffffff})))}}
if(ind){const wm=Mt(l.k==='wh'?0xa9b3c2:0xe4d8bd,{map:TS('rib',26,1),bumpMap:TS('rib',26,1),bumpScale:2.5,metalness:l.k==='wh'?.6:.1,roughness:.5});bx(42,9,.5,wm,0,4.5,-ZD);bx(42,9,.5,wm,0,4.5,ZD);bx(.5,9,2*ZD,wm,-21,4.5,0);bx(.5,9,2*ZD,wm,21,4.5,0);bx(42,.3,2*ZD,Mt(0x30343c,{metalness:.7,roughness:.5}),0,9.1,0,false);
for(let i=-3;i<=3;i++){bx(.35,.5,2*ZD,steel,i*6,8.7,0,false);bx(1,.05,2*ZD-6,Mt(0xffffff,{emissive:0xffffff,emissiveIntensity:2.2}),i*6+3,8.93,0,false)}for(let z=-ZD+6;z<ZD;z+=6)bx(42,.3,.3,steel,0,8.5,z,false);
for(let i=0;i<6;i++){const x=i%2?9:-9,z=-12+Math.floor(i/2)*12;E(new THREE.ConeGeometry(.5,.35,16,1,true),blk,x,7.8,z,false);E(new THREE.SphereGeometry(.13,10,8),Mt(0xffffff,{emissive:0xfff2dd,emissiveIntensity:3.5}),x,7.7,z,false)}}
if(l.k==='wh'){const org=Mt(0xe0661a,{metalness:.5,roughness:.5}),blu=Mt(0x2457b3,{metalness:.5,roughness:.5}),card=Mt(0xb58a52,{roughness:.9}),wd=SM('wood',1,1,0xffffff,{roughness:.8});
for(let i=0;i<5;i++){const z=-12+i*2.4;for(const s of[-1,1])bx(.08,4,.08,org,-20.3,2,z+s*1.15);for(let y=0;y<3;y++){bx(.9,.1,2.4,blu,-20.3,1.2+y*1.2,z);for(let k=0;k<2;k++)bx(.5+R()*.3,.5+R()*.3,.7,card,-20.2,1.65+y*1.2,z-.5+k)}}
for(let i=0;i<4;i++){const x=15+(i%2)*2,z=4+Math.floor(i/2)*3;for(let k=-1;k<=1;k++)bx(1.2,.12,.1,wd,x,.06,z+k*.4);bx(1.2,.04,1,wd,x,.14,z);bx(1,.8,.8,card,x,.56,z);if(i%2)bx(.9,.7,.7,card,x,1.31,z)}}
else{const wood=SM('wood',3,2,0xffffff,{roughness:.6,bumpScale:.5});bx(14,.6,8,wood,0,.3,18);ledMat=Mt(0xffffff,{emissive:0x000000,emissiveMap:TS('led',24,10),map:TS('led',24,10),roughness:.4});E(new THREE.PlaneGeometry(12,5),ledMat,0,3.6,22.1,false);bx(12.4,5.4,.3,blk,0,3.6,22.3);
for(const s of[-1,1])E(new THREE.CylinderGeometry(.12,.12,7),steel,s*6.8,3.5,21.5);E(new THREE.CylinderGeometry(.12,.12,14),steel,0,6.5,21.5).rotation.z=PI/2;E(new THREE.CylinderGeometry(.12,.12,14),steel,0,6.5,17).rotation.z=PI/2;
const bg=new THREE.CylinderGeometry(.05,1.6,11,20,1,true).translate(0,-5.5,0);for(let i=0;i<6;i++){const x=-5.5+i*2.2;E(new THREE.CylinderGeometry(.15,.18,.3,12),blk,x,6.3,17);const m=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));m.position.set(x,6.3,17);m.visible=false;env.add(m);sbeams.push({m,ph:i})}
const N=90,pp=[],mk=(g,rough)=>new THREE.InstancedMesh(g,Mt(0xffffff,{roughness:rough}),N),
 CG=(r1,r2,h,y)=>new THREE.CylinderGeometry(r1,r2,h,10).translate(0,y,0),
 parts={legL:mk(CG(.085,.07,.86,-.43),.85),legR:mk(CG(.085,.07,.86,-.43),.85),torso:mk(new THREE.CylinderGeometry(.2,.17,.62,12).translate(0,.31,0),.8),armL:mk(CG(.055,.045,.6,-.3),.8),armR:mk(CG(.055,.045,.6,-.3),.8),head:mk(new THREE.SphereGeometry(.115,14,12),.6),hair:mk(new THREE.SphereGeometry(.12,12,8,0,6.29,0,1.75).translate(0,.01,-.01),.9)};
for(let i=0;i<N;i++){const sk=hsl(.05+R()*.04,.35+R()*.2,.28+R()*.4),sh=hsl(R(),.45+R()*.3,.3+R()*.25),jn=hsl(.6+R()*.05,.4,.18+R()*.2),hr=hsl(.06+R()*.05,.4,.04+R()*.12);
 pp.push({x:-12+R()*24,z:4+R()*9.5,s:.92+R()*.14,ph:R()*6.3,yaw:(R()-.5)*.8,arm:R()<.55});
 parts.legL.setColorAt(i,jn);parts.legR.setColorAt(i,jn);parts.torso.setColorAt(i,sh);parts.armL.setColorAt(i,sh);parts.armR.setColorAt(i,sh);parts.head.setColorAt(i,sk);parts.hair.setColorAt(i,hr)}
crowd=new THREE.Group();for(const k in parts){parts[k].frustumCulled=false;parts[k].castShadow=false;crowd.add(parts[k])}crowd.userData.p=pp;crowd.userData.parts=parts;crowd.visible=false;env.add(crowd)}
if(!ind){const roof=Mt(0x8a3a2a,{map:TS('rib',8,1),bumpMap:TS('rib',8,1),bumpScale:2,metalness:.6,roughness:.5}),pst=['#e8d9b0','#c9e3d0','#f0c8c0','#c0d4ee'],fr=Mt(0x2f6b2a,{roughness:.7,side:THREE.DoubleSide}),trk=Mt(0x6a5238,{roughness:.9});
for(let i=0;i<8;i++){const a=i/8*6.28+.3,x=Math.cos(a)*44,z=Math.sin(a)*44;bx(5,3,5,SM('concrete',2,2,new THREE.Color(pst[i%4]).getHex(),{roughness:.9,bumpScale:.5}),x,1.5,z);bx(3.2,.12,5.6,roof,x-1.35,3.8,z).rotation.z=.45;bx(3.2,.12,5.6,roof,x+1.35,3.8,z).rotation.z=-.45}
for(let i=0;i<14;i++){const a=i/14*6.28,r=34+R()*10,x=Math.cos(a)*r,z=Math.sin(a)*r,t=E(new THREE.CylinderGeometry(.14,.22,8,8),trk,x,4,z);t.rotation.z=(R()-.5)*.2;for(let k=0;k<7;k++){const f=new THREE.Mesh(new THREE.BoxGeometry(3.2,.02,.5).translate(1.6,0,0),fr);f.position.set(x,8,z);f.rotation.set(0,k*.9,-.4);f.castShadow=true;env.add(f)}}
for(const [x,z] of[[-24,8],[24,8],[-24,-14],[24,-14]]){E(new THREE.CylinderGeometry(.1,.14,9),steel,x,4.5,z);bx(.8,.2,.5,Mt(0xffffff,{emissive:0xfff2cc,emissiveIntensity:night?4:1}),x,9,z,false)}
if(l.k==='out')for(let k=0;k<2;k++){const z=8+k*0,y0=8.5;for(let i=0;i<22;i++){const u=i/21,x=-24+u*48,y=y0-2.2*(1-Math.pow(2*u-1,2));const f=E(new THREE.CircleGeometry(.3,3),Mt(new THREE.Color().setHSL(R(),.8,.5).getHex(),{roughness:.8,side:THREE.DoubleSide}),x,y-.2,z,false);f.rotation.z=PI/2}}
if(l.k==='arena'){for(let t=0;t<4;t++){bx(3,.5+t*.6,34,Mt(0x777b82,{roughness:.8}),-28-t*3,(.5+t*.6)/2,0);bx(3,.5+t*.6,34,Mt(0x777b82,{roughness:.8}),28+t*3,(.5+t*.6)/2,0)}for(const [x,z] of[[-33,-26],[33,-26],[-33,26],[33,26]]){E(new THREE.CylinderGeometry(.2,.3,14),steel,x,7,z);bx(3,1.6,.2,Mt(0xffffff,{emissive:0xffffff,emissiveIntensity:3.5}),x,14,z,false)}}}
}

/* crowd: low-poly people with legs, torso, swinging arms, head and hair; they bounce to the beat and some raise their hands */
const CM=new THREE.Matrix4(),LO=new THREE.Object3D(),PO=new THREE.Object3D();
function crowdUpdate(t,b){const P2=crowd.userData.parts;crowd.userData.p.forEach((p,i)=>{const bounce=Math.abs(Math.sin(t*.007+p.ph))*(.05+b*.16),sway=Math.sin(t*.0035+p.ph)*.06;PO.position.set(p.x,bounce,p.z);PO.rotation.set(0,p.yaw+sway,0);PO.scale.set(1,p.s,1);PO.updateMatrix();
 const put=(m,x,y,z,rx,rz)=>{LO.position.set(x,y,z);LO.rotation.set(rx,0,rz);LO.updateMatrix();CM.multiplyMatrices(PO.matrix,LO.matrix);m.setMatrixAt(i,CM)},
 up=p.arm?Math.min(2.8,.3+Math.max(0,Math.sin(t*.006+p.ph))*(2.2+b)):(.12+b*.35),sw=Math.sin(t*.007+p.ph)*.25;
 put(P2.legL,-.1,.86,0,sw*.4,0);put(P2.legR,.1,.86,0,-sw*.4,0);put(P2.torso,0,.86,0,0,0);
 put(P2.armL,-.24,1.4,0,sw,-up);put(P2.armR,.24,1.4,0,-sw,up);
 put(P2.head,0,1.6+b*.01,0,Math.sin(t*.007+p.ph)*.12*b,0);put(P2.hair,0,1.6+b*.01,0,Math.sin(t*.007+p.ph)*.12*b,0)});
 for(const k in P2)P2[k].instanceMatrix.needsUpdate=true}
function envUpdate(t,on,b){if(ledMat){ledMat.emissive.copy(on?hsl((t/2500)%1,1,.5):BLACK);ledMat.emissiveIntensity=on?1.6+b*1.5:0}
if(crowd){crowd.visible=on;if(on)crowdUpdate(t,b)}
sbeams.forEach(s=>{const v=on&&lightsOn;s.m.visible=v;if(v){s.m.rotation.x=.45+.3*Math.sin(t*.0012+s.ph);s.m.rotation.z=.5*Math.sin(t*.0009+s.ph*2);s.m.material.color.copy(hsl((t/4000+s.ph/6)%1,1,.5));s.m.material.opacity=.1+b*.1}})}
function setScene(id){const l=LOC.find(x=>x.id===id);curLoc=l;cur=id==='wh'?'wh':'v';build(l);items.forEach(i=>i.m.visible=i.loc===cur);links.forEach(k=>k.ln.visible=k.a.loc===cur);dirty=true;P.x=0;P.z=cur==='wh'?3:9;P.yaw=cur==='wh'?0:PI;P.pitch=0}
