/* actions */
function dirv(){return new THREE.Vector3(-Math.sin(P.yaw)*Math.cos(P.pitch),Math.sin(P.pitch),-Math.cos(P.yaw)*Math.cos(P.pitch))}
const RC=new THREE.Ray(),BX3=new THREE.Box3(),HIT=new THREE.Vector3();
function ray(far){RC.origin.set(P.x,1.6,P.z);RC.direction.copy(dirv()).normalize();let best=null,bd=far;for(const it of items){if(it.loc!==cur||it===carry)continue;const [w,d]=dim(it),hw=Math.max(w,.45)/2,hd=Math.max(d,.45)/2;BX3.min.set(it.x-hw,it.y,it.z-hd);BX3.max.set(it.x+hw,it.y+Math.max(H(it),.35),it.z+hd);if(RC.intersectBox(BX3,HIT)){const k=HIT.distanceTo(RC.origin);if(k<bd){bd=k;best=it}}}return best}
const inZone=it=>cur==='wh'&&Math.abs(it.x)<4&&it.z>-8&&it.z<-5,cargo=()=>items.filter(i=>i.loc==='truck').length;
function act(){if(ui)return;dirty=true;if(cable&&!carry){const it=ray(8);if(!it){sel=null;msg('Cable selection cleared');return}if(!sel){sel=it;msg('Selected '+it.e.n+'. Aim at the target device and press E');return}if(sel!==it)link(sel,it);sel=null;return}
if(carry){place();return}const it=ray(6);if(!it){msg('Nothing there. Aim at equipment and press E');return}unlink(it);carry=it;it.vy=0;msg('Carrying '+it.e.n+'. E to place, R to rotate')}
function toTruck(it){it.loc='truck';it.m.visible=false;unlink(it)}
function place(){const it=carry;if(inZone(it)){if(cargo()>=40){msg('Truck is full');return}toTruck(it);carry=null;msg('Loaded into truck ('+cargo()+'/40). Open Truck to travel');return}carry=null;msg('Installed '+it.e.n)}
function loadAll(){let n=0;for(const it of items)if(it.loc==='wh'&&cargo()<40){toTruck(it);n++}carry=null;msg(n?'Loaded '+n+' item(s)':'Nothing to load');travRender()}
function unloadAll(){for(const it of items)if(it.loc==='truck'){const[x,z]=spot();Object.assign(it,{loc:'wh',x,z,y:2,vy:0});it.m.visible=true}dirty=true;travRender()}
function rot(){if(carry)carry.ry=(carry.ry+1)%4}
function togCable(){if(ui)return;cable=!cable;sel=null;$('cb').classList.toggle('on',cable);msg(cable?'Cable mode: E on source, then E on target. Gen to devices = power; mixer to amp to speaker = signal':'Cable mode off')}
function go(id){const l=LOC.find(x=>x.id===id),n=items.filter(i=>i.loc==='truck').length;if(!n&&mode!=='freeroam'){msg('Load equipment into the truck first');return}const fuel=mode==='freeroam'?0:l.km*80;if(money<fuel){msg('Not enough money for fuel');return}money-=fuel;closeP();carry=null;setScene(id);
const tr=items.filter(i=>i.loc==='truck');let px=-9,pz=-6;tr.forEach(it=>{const [w,d]=dim(it);if(px+w>9){px=-9;pz+=2}Object.assign(it,{loc:'v',x:Math.round((px+w/2)*2)/2,z:pz,y:0,vy:0});px+=Math.max(1,Math.ceil(w*2)/2)+.5;it.m.visible=true});dirty=true;
let m=mode;if(m==='career')m=['fiesta','disco','dj','concert','battle'][events%5];ev=REQ[m]&&mode!=='freebuild'&&mode!=='freeroam'?Object.assign({hold:0,done:false,t:0},REQ[m]):null;if(ev)ev.pay=Math.round(ev.pay*(1+(level()-1)*.25));msg('Arrived at '+l.n+(ev?'. Event: '+ev.n:'. Free mode'))}
function home(){closeP();playing=false;carry=null;links.forEach(k=>scene.remove(k.ln));links=[];ev=null;setScene('wh');items.forEach(i=>{if(i.loc==='v'){i.loc='wh';const[x,z]=spot();i.x=x;i.z=z;i.y=2;i.vy=0;i.m.visible=true}});save(true);msg('Back at the warehouse. Progress saved')}
