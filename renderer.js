/* renderer: PBR pipeline, procedural textures, environment reflections, bloom + tone mapping */
const COARSE=matchMedia('(pointer:coarse)').matches,cv=$('c'),rd=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
rd.shadowMap.enabled=true;rd.shadowMap.autoUpdate=false;rd.shadowMap.needsUpdate=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.setPixelRatio(Math.min(devicePixelRatio,COARSE?1.5:2));
const lin=c=>new THREE.Color(c).convertSRGBToLinear(),hsl=(h,s,l)=>new THREE.Color().setHSL(h,s,l).convertSRGBToLinear(),BLACK=new THREE.Color(0,0,0);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(65,1,.1,400),hemi=new THREE.HemisphereLight(0xffffff,0x555566,.3),sun=new THREE.DirectionalLight(0xfff1dd,1.4);
scene.add(hemi);sun.position.set(20,35,15);sun.castShadow=true;{const m=COARSE?1024:2048;sun.shadow.mapSize.set(m,m)}sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;{const c=sun.shadow.camera;c.left=c.bottom=-32;c.right=c.top=32;c.far=100}scene.add(sun);
const pool=[0,1,2,3].map(()=>{const l=new THREE.PointLight(0xff00ff,0,16);scene.add(l);return l}),lamps=[-8,0,8].map(z=>{const l=new THREE.PointLight(0xfff2dd,0,40,1.5);l.position.set(0,7.5,z);scene.add(l);return l});
/* materials (colors are authored in sRGB and converted to linear) */
function Mt(c,o){o=o||{};const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.6,metalness:.1},o));m.color.copy(lin(c));if(o.emissive!==undefined)m.emissive.copy(lin(o.emissive));return m}
/* procedural textures */
function fl(x,c){x.fillStyle=c;x.fillRect(0,0,256,256)}
function dts(x,n,cols,sz,al){for(let i=0;i<n;i++){x.globalAlpha=al;x.fillStyle=cols[i%cols.length];x.fillRect(R()*256,R()*256,1+R()*sz,1+R()*sz)}x.globalAlpha=1}
function blt(x,n,col,a){for(let i=0;i<n;i++){const px=R()*256,py=R()*256,r=20+R()*50,g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A',0));x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}}
const DR={
concrete:x=>{fl(x,'#797c82');blt(x,25,'rgba(40,40,45,A)',.18);blt(x,18,'rgba(190,190,195,A)',.14);dts(x,4000,['#555','#999','#666'],3,.25);x.fillStyle='rgba(20,20,20,.55)';x.fillRect(0,0,256,2);x.fillRect(0,0,2,256)},
wood:x=>{for(let i=0;i<4;i++){const y=i*64;x.fillStyle='hsl(28,'+(45+R()*15)+'%,'+(32+R()*10)+'%)';x.fillRect(0,y,256,64);for(let k=0;k<40;k++){x.strokeStyle='rgba(60,30,10,'+(.1+R()*.2)+')';x.beginPath();const yy=y+R()*64;x.moveTo(0,yy);x.bezierCurveTo(80,yy+R()*6-3,170,yy+R()*6-3,256,yy);x.stroke()}x.fillStyle='rgba(15,8,2,.8)';x.fillRect(0,y,256,2);x.fillRect(R()*256,y,2,64)}},
grass:x=>{fl(x,'#3a6a2a');blt(x,30,'rgba(20,50,10,A)',.3);blt(x,20,'rgba(120,150,50,A)',.2);for(let i=0;i<5000;i++){x.strokeStyle='hsl('+(85+R()*30)+','+(40+R()*30)+'%,'+(18+R()*25)+'%)';const a=R()*256,b=R()*256;x.beginPath();x.moveTo(a,b);x.lineTo(a+R()*4-2,b-3-R()*6);x.stroke()}},
dirt:x=>{fl(x,'#7a5b3a');blt(x,30,'rgba(50,30,15,A)',.3);blt(x,20,'rgba(170,130,90,A)',.2);dts(x,5000,['#4a3320','#9a7a55','#5a4028'],3,.5)},
rib:x=>{for(let i=0;i<256;i+=16){const g=x.createLinearGradient(i,0,i+16,0);g.addColorStop(0,'#555a60');g.addColorStop(.5,'#c8cdd2');g.addColorStop(1,'#555a60');x.fillStyle=g;x.fillRect(i,0,16,256)}blt(x,12,'rgba(90,50,20,A)',.15)},
tolex:x=>{fl(x,'#151515');dts(x,6000,['#2a2a2a','#0a0a0a','#333'],2,.8)},
grille:x=>{fl(x,'#000');x.fillStyle='#fff';for(let j=0;j<16;j++)for(let i=0;i<16;i++){x.beginPath();x.arc(i*16+(j%2?8:0)+4,j*16+8,4.2,0,6.3);x.fill()}},
metal:x=>{fl(x,'#9aa0a8');for(let i=0;i<256;i+=2){x.fillStyle='rgba('+(R()<.5?'255,255,255':'0,0,0')+','+R()*.12+')';x.fillRect(0,i,256,2)}},
hazard:x=>{fl(x,'#f2c200');x.fillStyle='#111';for(let i=-256;i<512;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i+32,0);x.lineTo(i+288,256);x.lineTo(i+256,256);x.fill()}},
led:x=>{fl(x,'#000');x.fillStyle='#fff';for(let j=0;j<32;j++)for(let i=0;i<32;i++){x.beginPath();x.arc(i*8+4,j*8+4,2.6,0,6.3);x.fill()}}};
const SC={};function TS(k,rx,ry){const id=k+rx+'_'+ry;if(SC[id])return SC[id];const c=document.createElement('canvas');c.width=c.height=256;DR[k](c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry||rx);t.anisotropy=Math.min(8,rd.capabilities.getMaxAnisotropy());if(k!=='grille')t.encoding=THREE.sRGBEncoding;return SC[id]=t}
function SM(k,rx,ry,c,o){const t=TS(k,rx,ry);return Mt(c,Object.assign({map:t,bumpMap:t,bumpScale:1},o))}
/* image based lighting: procedural sky/room environment baked with PMREM */
const pmrem=new THREE.PMREMGenerator(rd),envC={};
function envMap(key,top,hor,gnd,pan){if(envC[key])return envC[key];const s=new THREE.Scene(),c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,top);g.addColorStop(.5,hor);g.addColorStop(.52,gnd);g.addColorStop(1,gnd);x.fillStyle=g;x.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;s.add(new THREE.Mesh(new THREE.SphereGeometry(50,32,16),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide})));
for(let i=0;i<6;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(14,5),new THREE.MeshBasicMaterial({color:new THREE.Color(pan,pan,pan),side:THREE.DoubleSide})),a=i/6*6.28;p.position.set(Math.cos(a)*30,22,Math.sin(a)*30);p.lookAt(0,0,0);s.add(p)}return envC[key]=pmrem.fromScene(s,.02).texture}
/* player */
const pl=new THREE.Group();{const sk=Mt(0xd9a77f,{roughness:.8}),sh=Mt(0xff3d81,{roughness:.7}),jn=Mt(0x2a3b66,{roughness:.9}),a=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;pl.add(o)};
a(new THREE.BoxGeometry(.16,.8,.2),jn,-.1,.4,0);a(new THREE.BoxGeometry(.16,.8,.2),jn,.1,.4,0);a(new THREE.BoxGeometry(.42,.6,.24),sh,0,1.1,0);a(new THREE.BoxGeometry(.1,.55,.12),sh,-.27,1.12,0);a(new THREE.BoxGeometry(.1,.55,.12),sh,.27,1.12,0);a(new THREE.SphereGeometry(.12,16,12),sk,0,1.58,0);a(new THREE.CylinderGeometry(.13,.13,.06,12),Mt(0x111111),0,1.7,0);scene.add(pl)}
const P={x:0,z:4,yaw:0,pitch:0,tp:false};
function box(g,w,h,d,m,x,y,z,cast){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast!==false;o.receiveShadow=true;g.add(o);return o}
/* post-processing: MSAA HDR buffer, bloom, ACES filmic tone mapping, vignette, grain */
let comp=null,bloom=null,gfx='low';
const FIN={uniforms:{tDiffuse:{value:null},ex:{value:1.05}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D tDiffuse;uniform float ex;varying vec2 vUv;vec3 aces(vec3 x){x*=ex;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 c=aces(texture2D(tDiffuse,vUv).rgb);c=pow(c,vec3(1./2.2));c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,1.08);float v=smoothstep(1.15,.35,length(vUv-.5)*1.25);c*=mix(.78,1.,v);c+=(h(vUv*977.)-.5)*.02;gl_FragColor=vec4(c,1.);}'};
function matRefresh(){scene.traverse(o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x.needsUpdate=true)})}
function setGfx(m){if(comp){comp.renderTarget1.dispose();comp.renderTarget2.dispose();if(bloom&&bloom.dispose)bloom.dispose()}comp=null;if(m==='high'&&THREE.EffectComposer&&THREE.UnrealBloomPass){try{const w=innerWidth,h=innerHeight,pr=rd.getPixelRatio(),g2=rd.capabilities.isWebGL2,hf=g2&&rd.extensions.get('EXT_color_buffer_float'),o={type:hf?THREE.HalfFloatType:THREE.UnsignedByteType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter},rt=g2?new THREE.WebGLMultisampleRenderTarget(w*pr,h*pr,o):new THREE.WebGLRenderTarget(w*pr,h*pr,o);if(g2)rt.samples=4;
comp=new THREE.EffectComposer(rd,rt);if(comp.setPixelRatio)comp.setPixelRatio(pr);comp.addPass(new THREE.RenderPass(scene,cam));bloom=new THREE.UnrealBloomPass(new THREE.Vector2(w,h),.55,.7,.9);comp.addPass(bloom);comp.addPass(new THREE.ShaderPass(FIN));comp.setSize(w,h);rd.toneMapping=THREE.NoToneMapping;rd.outputEncoding=THREE.LinearEncoding}catch(e){comp=null}}
if(!comp){m='low';rd.toneMapping=THREE.ACESFilmicToneMapping;rd.toneMappingExposure=1.05;rd.outputEncoding=THREE.sRGBEncoding}gfx=m;try{localStorage.setItem('ussim3d_gfx',m)}catch(e){}matRefresh()}
