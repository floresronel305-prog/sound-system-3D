/* input */
const K={};let JX=0,JY=0,runT=false;
const clearKeys=()=>{for(const k in K)K[k]=0;JX=JY=0};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'){if(e.code==='Escape')e.target.blur();return}K[e.code]=1;if(e.repeat)return;const c=e.code;if(c==='Escape'||c==='KeyP'){ui?back():openP('menu');return}if(c==='Backspace'&&ui){back();return}
const P2={KeyB:'shop',KeyM:'mix',KeyT:'trav'}[c];if(P2){ui===P2?back():openP(P2);return}if(ui)return;if(c==='KeyE')act();if(c==='KeyR')rot();if(c==='KeyV')P.tp=!P.tp;if(c==='KeyC')togCable()});
addEventListener('keyup',e=>K[e.code]=0);addEventListener('blur',clearKeys);
cv.addEventListener('mousedown',()=>{if(ui||COARSE)return;if(document.pointerLockElement!==cv)cv.requestPointerLock();else act()});
addEventListener('mousemove',e=>{if(document.pointerLockElement===cv&&Math.abs(e.movementX)<180&&Math.abs(e.movementY)<180){P.yaw-=e.movementX*.0025;P.pitch=clamp(P.pitch-e.movementY*.0025,-1.3,1.3)}});
if('ontouchstart'in window||navigator.maxTouchPoints>0){document.body.classList.add('touch');const j=$('joy'),kn=$('knob');let jt=null;
const move=t=>{const r=j.getBoundingClientRect();let x=(t.clientX-r.left-r.width/2)/(r.width/2),y=(t.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}JX=x;JY=y;kn.style.transform=`translate(${x*30}px,${y*30}px)`};
const end=e=>{for(const t of e.changedTouches)if(t.identifier===jt){jt=null;JX=JY=0;kn.style.transform=''}};
j.addEventListener('touchstart',e=>{e.preventDefault();jt=e.changedTouches[0].identifier;move(e.changedTouches[0])},{passive:false});
j.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===jt)move(t)},{passive:false});
j.addEventListener('touchend',end);j.addEventListener('touchcancel',end);const ls={};
cv.addEventListener('touchstart',e=>{for(const t of e.changedTouches)ls[t.identifier]=[t.clientX,t.clientY]},{passive:true});
cv.addEventListener('touchmove',e=>{for(const t of e.changedTouches){const l=ls[t.identifier];if(l){P.yaw-=(t.clientX-l[0])*.006;P.pitch=clamp(P.pitch-(t.clientY-l[1])*.006,-1.3,1.3);ls[t.identifier]=[t.clientX,t.clientY]}}},{passive:true});
document.querySelectorAll('#tb button').forEach(b=>b.addEventListener('touchstart',e=>{e.preventDefault();if(ui)return;const k=b.dataset.k;if(k==='r')rot();if(k==='v')P.tp=!P.tp;if(k==='s'){runT=!runT;b.classList.toggle('on',runT)}},{passive:false}))}

/* phone's Back button: close the current panel instead of leaving the game */
let guard=false;const arm=()=>{if(!guard){history.pushState({g:1},'');guard=true}};
addEventListener('pointerup',arm);
addEventListener('popstate',()=>{guard=false;if(ui==='menu'&&!navStack.length)return;ui?back():openP('menu');arm()});

/* Landscape + fullscreen (Android locks orientation in fullscreen; iPhone: rotate manually) */
function goLandscape(){try{const r=document.documentElement,p=r.requestFullscreen?r.requestFullscreen():Promise.resolve();p.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
let _fs=0;addEventListener('touchend',()=>{if(!_fs){_fs=1;goLandscape()}});
