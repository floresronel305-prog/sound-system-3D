/* controls.js: walking collision (no more walking through gear), arrow-key look, gamepad support */
const GP={mx:0,my:0,run:0},PR=.35,gpPrev=[];
/* footprints (grown by the player radius) of everything tall enough to block the way */
function blockers(){const o=[];for(const it of items){if(it.loc!==cur||it===carry)continue;if(it.y+H(it)<.45||it.y>1.9)continue;const [w,d]=dim(it);o.push([it.x-w/2-PR,it.x+w/2+PR,it.z-d/2-PR,it.z+d/2+PR])}return o}
const inBox=(b,x,z)=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3];
/* slide along gear: each axis is tried alone, so you glide along a speaker wall instead of sticking to it */
function walk(x0,z0,x1,z1){const bs=blockers();if(bs.some(b=>inBox(b,x0,z0)))return[x1,z1];let x=x0,z=z0;if(!bs.some(b=>inBox(b,x1,z)))x=x1;if(!bs.some(b=>inBox(b,x,z1)))z=z1;return[x,z]}
/* if gear lands on you (or you arrive inside a rig), step out through the nearest edge */
function unstick(){const b=blockers().find(b=>inBox(b,P.x,P.z));if(!b)return;const d=[P.x-b[0],b[1]-P.x,P.z-b[2],b[3]-P.z],m=Math.min(...d),i=d.indexOf(m);if(i===0)P.x=b[0]-.01;else if(i===1)P.x=b[1]+.01;else if(i===2)P.z=b[2]-.01;else P.z=b[3]+.01}
/* arrow keys look around; they never scroll the page */
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||ui)return;if(e.code.startsWith('Arrow'))e.preventDefault()});
const dz=v=>Math.abs(v)<.18?0:(v-Math.sign(v)*.18)/.82;
function padPoll(dt){const ps=navigator.getGamepads?navigator.getGamepads():[];let p=null;for(const q of ps)if(q&&q.connected){p=q;break}
if(!p){GP.mx=GP.my=GP.run=0;return}
const b=i=>!!(p.buttons[i]&&p.buttons[i].pressed),edge=i=>{const n=b(i),o=gpPrev[i];gpPrev[i]=n;return n&&!o};
if(edge(9)||edge(1)&&ui){ui?back():openP('menu')}
if(ui){GP.mx=GP.my=GP.run=0;[0,2,3,5,8].forEach(edge);return}
GP.mx=dz(p.axes[0]||0);GP.my=dz(p.axes[1]||0);GP.run=b(10)||(p.buttons[7]&&p.buttons[7].value>.5)?1:0;
P.yaw-=dz(p.axes[2]||0)*2.8*dt;P.pitch=clamp(P.pitch-dz(p.axes[3]||0)*2*dt,-1.3,1.3);
if(edge(0))act();if(edge(2))rot();if(edge(3))P.tp=!P.tp;if(edge(1))togCable();if(edge(5))togPlay();if(edge(8))openP('mix')}
function ctlTick(dt){padPoll(dt);if(ui)return;const l=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0),u=(K.ArrowUp?1:0)-(K.ArrowDown?1:0);if(l)P.yaw-=l*2.2*dt;if(u)P.pitch=clamp(P.pitch+u*1.6*dt,-1.3,1.3);unstick()}
