/* equipment models */
function model(it){const e=it.e,t=TY[e.t],[w,h,d]=t.s,g=new THREE.Group();it.cones=[];it.glow=null;
const cone=(r,y)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.1,20),Mt(0x0e0e0e));m.rotation.x=PI/2;m.position.set(0,y,d/2);m.castShadow=true;m.userData.z=d/2;g.add(m);it.cones.push(m)};
box(g,w,h,d,Mt(t.c,{roughness:.8}),0,h/2,0);
if(e.t==='speaker'){cone(.27,h*.32);cone(.1,h*.78)}
else if(e.t==='sub'){cone(.38,h/2)}
else if(e.t==='amp'){box(g,w*.9,.06,.02,Mt(0x00ff66,{emissive:0x00aa44}),0,h*.65,d/2+.01,false);for(let i=0;i<5;i++)box(g,.06,.06,.04,Mt(0xdddddd),-.3+i*.15,h*.3,d/2+.02,false)}
else if(e.t==='mixer'){box(g,w*.8,.01,d*.4,Mt(0x66aaff,{emissive:0x2255aa}),0,h+.01,-.1,false);for(let i=0;i<10;i++)box(g,.04,.03,.1,Mt(0xeeeeee),-.35+i*.078,h+.02,.18,false)}
else if(e.t==='light'){const m=Mt(0xffffff,{emissive:0x000000});it.glow=m;const c=new THREE.Mesh(new THREE.CylinderGeometry(.16,.12,.2,16),m);c.position.set(0,h+.1,0);g.add(c)}
else if(e.t==='gen'){box(g,.15,.4,.15,Mt(0x333333),.3,h+.2,.2);box(g,w*.5,.3,.02,Mt(0xcc2222),0,h*.5,d/2+.01,false)}
else if(e.t==='led'){it.glow=Mt(0xffffff,{emissive:0x000000});box(g,w*.94,h*.9,.02,it.glow,0,h/2,d/2+.01,false)}
else box(g,w*.9,.04,d*.9,Mt(0xff3d81,{emissive:0x551133}),0,h+.01,0,false);
g.userData.it=it;return g}
