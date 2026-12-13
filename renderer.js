/* renderer */
const cv=$('c'),rd=new THREE.WebGLRenderer({canvas:cv,antialias:true});rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,1,.1,300),hemi=new THREE.HemisphereLight(0xffffff,0x444455,.7),sun=new THREE.DirectionalLight(0xffffff,1);
scene.add(hemi);sun.position.set(20,35,15);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);{const c=sun.shadow.camera;c.left=c.bottom=-35;c.right=c.top=35;c.far=100}scene.add(sun);
const pool=[0,1,2,3].map(()=>{const l=new THREE.PointLight(0xff00ff,0,16);scene.add(l);return l});
const pl=new THREE.Group();{const b=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,1.2,12),new THREE.MeshStandardMaterial({color:0xff3d81}));b.position.y=.8;b.castShadow=true;const h=new THREE.Mesh(new THREE.SphereGeometry(.22,12,12),new THREE.MeshStandardMaterial({color:0xf0c8a0}));h.position.y=1.65;pl.add(b,h);scene.add(pl)}
const P={x:0,z:4,yaw:0,pitch:0,tp:false};
function tex(a,b,rep,grid){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle=b;x.globalAlpha=.18;for(let i=0;i<2500;i++)x.fillRect(R()*256,R()*256,2+R()*3,2+R()*3);x.globalAlpha=.3;if(grid){x.fillRect(0,0,256,2);x.fillRect(0,0,2,256)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t}
const Mt=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:.2},o||{}));
function box(g,w,h,d,m,x,y,z,cast){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast!==false;o.receiveShadow=true;g.add(o);return o}
