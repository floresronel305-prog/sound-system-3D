/* actions */
function dirv(){return new THREE.Vector3(-Math.sin(P.yaw)*Math.cos(P.pitch),Math.sin(P.pitch),-Math.cos(P.yaw)*Math.cos(P.pitch))}
const RC=new THREE.Ray(),BX3=new THREE.Box3(),HIT=new THREE.Vector3();
function ray(far){RC.origin.set(P.x,1.6,P.z);RC.direction.copy(dirv()).normalize();let best=null,bd=far;for(const it of items){if(it.loc!==cur||it===carry)continue;const [w,d]=dim(it),hw=Math.max(w,.45)/2,hd=Math.max(d,.45)/2;BX3.min.set(it.x-hw,it.y,it.z-hd);BX3.max.set(it.x+hw,it.y+Math.max(H(it),.35),it.z+hd);if(RC.intersectBox(BX3,HIT)){const k=HIT.distanceTo(RC.origin);if(k<bd){bd=k;best=it}}}return best}
function act(){if(ui)return;dirty=true;if(cable&&!carry){const it=ray(8);if(!it){sel=null;msg('Cable selection cleared');return}if(!sel){sel=it;msg('Selected '+it.e.n+'. Aim at the target and tap Connect');return}if(sel!==it)link(sel,it);sel=null;return}
if(carry){place();return}const it=ray(6);if(!it){msg('Nothing there. Aim at your gear');return}unlink(it);carry=it;it.vy=0;msg('Carrying '+it.e.n)}
function place(){const it=carry;carry=null;autoWire(true);save(true);msg('Installed '+it.e.n)}
function rot(){if(carry)carry.ry=(carry.ry+1)%4}
function togCable(){if(ui)return;cable=!cable;sel=null;$('cb').classList.toggle('on',cable);msg(cable?'Cable mode: tap the source, then the target':'Cable mode off')}
function startEvent(){const m=mode==='career'?['fiesta','disco','dj','concert','battle'][events%5]:mode;ev=cur!=='wh'&&REQ[m]?Object.assign({hold:0,done:false,t:0},REQ[m]):null;if(ev)ev.pay=Math.round(ev.pay*(1+(level()-1)*.25))}
/* move to a scene with all the gear: it arrives already set up and wired */
function moveTo(id){carry=null;sel=null;links.forEach(k=>scene.remove(k.ln));links=[];setScene(id);items.forEach(i=>i.loc=cur);arrange();items.forEach(i=>i.m.visible=true);autoWire(true)}
function go(id){const l=LOC.find(x=>x.id===id),fee=mode==='freeroam'||free()?0:l.km*80;if(money<fee){msg('Not enough money for the trip');return}money-=fee;closeP();moveTo(id);startEvent();save(true);msg('Arrived at '+l.n+(ev?'. Event: '+ev.n+'. Press Play':''))}
function home(){closeP();playing=false;if(el)el.pause();ev=null;moveTo('wh');save(true);msg('Back at the warehouse. Progress saved')}
