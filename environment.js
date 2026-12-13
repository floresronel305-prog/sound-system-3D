/* environment */
let env=null,truckG=null,crowd=[],ledMat=null,B={x:20,z:16};
function mkTruck(){const g=new THREE.Group(),w=Mt(0xf2f2f2);box(g,3.2,3,8,w,0,2,0);box(g,3,2,2,Mt(0xcc2233),0,1.5,5.2);box(g,3.22,.3,8.02,Mt(0x2244aa),0,.9,0);for(const z of[-2.8,-1.5,4.8])for(const x of[-1.6,1.6]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.4,16),Mt(0x111111));t.rotation.z=PI/2;t.position.set(x,.55,z);t.castShadow=true;g.add(t)}return g}
function build(l){if(env)scene.remove(env);env=new THREE.Group();scene.add(env);crowd=[];ledMat=null;const ind=l.k==='wh'||l.k==='hall',night=!!l.night;
scene.background=new THREE.Color(ind?0x14161c:night?0x070a18:0x86b6e8);scene.fog=new THREE.Fog(scene.background,25,ind?90:130);hemi.intensity=ind?.85:night?.35:.7;sun.intensity=ind?.5:night?.2:1;
const gm=new THREE.Mesh(new THREE.PlaneGeometry(240,240),new THREE.MeshStandardMaterial({map:l.k==='wh'?tex('#6b6e75','#222',60,1):l.k==='hall'?tex('#8a6034','#3a2410',60,1):l.k==='arena'?tex('#7a5b3a','#3a2a18',40):tex('#3f7a3a','#1d4a1a',40),roughness:.95}));gm.rotation.x=-PI/2;gm.receiveShadow=true;env.add(gm);
B=ind?{x:19.5,z:16.5}:{x:48,z:48};
if(ind){const wm=Mt(l.k==='wh'?0x8d929c:0xd8c9a8);box(env,42,9,.5,wm,0,4.5,-18);box(env,42,9,.5,wm,0,4.5,18);box(env,.5,9,36,wm,-21,4.5,0);box(env,.5,9,36,wm,21,4.5,0);const c=box(env,42,.3,36,Mt(0x444955),0,9,0,false);for(let i=-3;i<=3;i++)box(env,.6,.1,34,Mt(0xffffff,{emissive:0xdddddd}),i*6,8.8,0,false)}
if(l.k==='wh'){for(let i=0;i<5;i++){const x=-20.2,z=-12+i*2.4;box(env,.8,3.5,2,Mt(0x2a4d8f),x,1.75,z);box(env,.9,.1,2.1,Mt(0xdd7722),x,1.2,z);box(env,.9,.1,2.1,Mt(0xdd7722),x,2.4,z)}
 const mk=box(env,8,.02,3,Mt(0xffd400,{emissive:0x554400}),0,.02,-6.5,false);mk.receiveShadow=false}
else{const t=Mt(0x6a4a2a,{});if(!ind)for(let i=0;i<24;i++){const a=R()*6.28,r=30+R()*14,x=Math.cos(a)*r,z=Math.sin(a)*r;box(env,.5,3,.5,t,x,1.5,z);const c=new THREE.Mesh(new THREE.ConeGeometry(2,4,8),Mt(0x226b2a));c.position.set(x,4.5,z);c.castShadow=true;env.add(c)}
 box(env,14,.6,8,Mt(0x3a2a1a),0,.3,18);ledMat=Mt(0xffffff,{emissive:0x000000});box(env,12,5,.3,ledMat,0,3.6,22.2,false);box(env,.3,6,.3,Mt(0xbbbbc4),-6.5,3,21.5);box(env,.3,6,.3,Mt(0xbbbbc4),6.5,3,21.5);box(env,14,.3,.3,Mt(0xbbbbc4),0,6.2,21.5);
 if(l.k==='arena')for(let i=0;i<30;i++)box(env,.1,1,.1,Mt(0xcccccc),-15+i,.5,3,false);
 const cg=new THREE.CylinderGeometry(.28,.28,1.6,8),cm=[Mt(0xcc4455),Mt(0x4477cc),Mt(0xddaa33),Mt(0x55aa55)];for(let i=0;i<70;i++){const m=new THREE.Mesh(cg,cm[i%4]);m.position.set(-12+R()*24,.8,5+R()*9);m.castShadow=true;m.visible=false;m.userData.b=m.position.y;env.add(m);crowd.push(m)}}
truckG=mkTruck();truckG.position.set(0,0,-13);env.add(truckG)}
function setScene(id){const l=LOC.find(x=>x.id===id);curLoc=l;cur=id==='wh'?'wh':'v';build(l);items.forEach(i=>i.m.visible=i.loc===cur);links.forEach(k=>k.ln.visible=k.a.loc===cur);P.x=0;P.z=cur==='wh'?4:-4;P.yaw=0;P.pitch=0}
