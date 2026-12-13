/* input */
const K={};let JX=0,JY=0,runT=false;
addEventListener('keydown',e=>{K[e.code]=1;if(e.repeat)return;const c=e.code;if(c==='Escape'||c==='KeyP'){ui?closeP():openP('menu');return}if(ui&&c!=='KeyB'&&c!=='KeyM'&&c!=='KeyT')return;if(c==='KeyE')act();if(c==='KeyR')rot();if(c==='KeyV')P.tp=!P.tp;if(c==='KeyC')togCable();if(c==='KeyB')ui==='shop'?closeP():openP('shop');if(c==='KeyM')ui==='mix'?closeP():openP('mix');if(c==='KeyT')ui==='trav'?closeP():openP('trav')});
addEventListener('keyup',e=>K[e.code]=0);
cv.addEventListener('mousedown',()=>{if(ui)return;if(document.pointerLockElement!==cv)cv.requestPointerLock();else act()});
addEventListener('mousemove',e=>{if(document.pointerLockElement===cv){P.yaw-=e.movementX*.0025;P.pitch=clamp(P.pitch-e.movementY*.0025,-1.3,1.3)}});
if('ontouchstart'in window||navigator.maxTouchPoints>0){$('joy').style.display='block';$('tb').style.display='grid';const j=$('joy'),kn=$('knob');let jt=null;
j.addEventListener('touchstart',e=>{jt=e.changedTouches[0].identifier;e.preventDefault()},{passive:false});
j.addEventListener('touchmove',e=>{for(const t of e.changedTouches)if(t.identifier===jt){const r=j.getBoundingClientRect();let x=(t.clientX-r.left-r.width/2)/(r.width/2),y=(t.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}JX=x;JY=y;kn.style.transform=`translate(${x*30}px,${y*30}px)`}e.preventDefault()},{passive:false});
j.addEventListener('touchend',()=>{jt=null;JX=JY=0;kn.style.transform=''});const ls={};
cv.addEventListener('touchstart',e=>{for(const t of e.changedTouches)ls[t.identifier]=[t.clientX,t.clientY]});
cv.addEventListener('touchmove',e=>{for(const t of e.changedTouches){const l=ls[t.identifier];if(l){P.yaw-=(t.clientX-l[0])*.006;P.pitch=clamp(P.pitch-(t.clientY-l[1])*.006,-1.3,1.3);ls[t.identifier]=[t.clientX,t.clientY]}}});
document.querySelectorAll('#tb button').forEach(b=>b.addEventListener('touchstart',e=>{e.preventDefault();const k=b.dataset.k;if(k==='e')act();if(k==='r')rot();if(k==='v')P.tp=!P.tp;if(k==='s')runT=!runT},{passive:false}))}

/* Landscape + fullscreen (Android locks orientation in fullscreen; iPhone: rotate manually) */
function goLandscape(){try{const r=document.documentElement,p=r.requestFullscreen?r.requestFullscreen():Promise.resolve();p.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
let _fs=0;addEventListener('touchend',()=>{if(!_fs){_fs=1;goLandscape()}});
