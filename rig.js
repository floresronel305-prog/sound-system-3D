/* rig: every item has a proper place, so buying = installed and ready to play */
const ORDER=['truss','tn24','mcv','sub','speaker','mixer','amp','dsp','mic','gen','light','led','stage','tool','cable','conn','laptop','dmx'];
const SIDE=[-3.5,3.5,-4.8,4.8,-2.3,2.3,-6.1,6.1,-1.1,1.1,0],MID=[0,-1.1,1.1,-2.2,2.2,-3.3,3.3,-4.4,4.4,-5.5,5.5];
const PLAN={truss:[[-2.2,2.2,-4.6,4.6,0],4.6],tn24:[SIDE,0],mcv:[SIDE,0],sub:[SIDE,0],speaker:[SIDE,0],mixer:[MID,-1.6],amp:[MID,-1.6],dsp:[MID,-1.6],mic:[MID,-2.8],laptop:[MID,-2.2],dmx:[MID,-2.2],gen:[[-8.6,8.6,-10,10,-11.5,11.5],.5],light:[[-1,1,-2,2,-3,3,-4,4,-5,5,-6,6,0],3.9],led:[[-2,2,-4,4,-6,6,0],6],stage:[[-9.5,9.5,-12,12,-14.5,14.5],3.5],tool:[[-6.3,6.3,-5.4,5.4],3.8],cable:[[-6.3,6.3,-5.4,5.4],3.8],conn:[[-6.3,6.3,-5.4,5.4],3.8]};
function install(it,done){const venue=cur!=='wh',ry=venue?2:0,[xs,depth]=PLAN[it.e.t],Z=d=>venue?15+d:-3-d,t=it.e.t;it.ry=ry;it.vy=0;
const put=(x,z,y)=>{it.x=x;it.z=z;it.y=y};
const top=o=>o.y+H(o),busy=(o,x,z,y)=>{const [w,d]=dim(it),[ow,od]=dim(o);return Math.abs(x-o.x)<(w+ow)/2-.05&&Math.abs(z-o.z)<(d+od)/2-.05&&top(o)>y+.01&&o.y<y+H(it)-.01};
const clear=(x,z,y)=>!done.some(o=>busy(o,x,z,y));
if(t==='speaker')for(const s of done)if(isSub(s.e.t)&&clear(s.x,s.z,top(s))){put(s.x,s.z,top(s));return}
if(t==='light')for(const s of done)if(s.e.t==='truss')for(const dx of[-.6,.6])if(clear(s.x+dx,s.z,top(s))){put(s.x+dx,s.z,top(s));return}
if(isSub(t)){const Zf=Z(0);for(const x of xs){const y=base(x,Zf);if(clear(x,Zf,y)){put(x,Zf,y);return}}for(const x of xs)for(const s of done)if(isSub(s.e.t)&&s.x===x&&s.z===Zf&&s.y<=base(x,Zf)+.01&&clear(x,Zf,top(s))){put(x,Zf,top(s));return}}
for(let row=0;row<12;row++)for(const x of xs){const z=Z(depth+row*1.3),y=base(x,z);if(clear(x,z,y)){put(x,z,y);return}}
put(0,Z(8),base(0,Z(8)))}
function arrange(){const done=[];items.filter(i=>i.loc===cur&&i!==carry).sort((a,b)=>ORDER.indexOf(a.e.t)-ORDER.indexOf(b.e.t)||a.uid-b.uid).forEach(it=>{install(it,done);done.push(it)});dirty=true}
function rearrange(){carry=null;arrange();autoWire(true);save(true);closeP();msg('Rig arranged and wired')}
const price=e=>free()?0:e.p;
function deliver(e){const it=addItem(e.id,cur,0,0,0);it.paid=price(e);money-=it.paid;install(it,items.filter(i=>i.loc===cur&&i!==it&&i!==carry));return it}
function buy(id){const e=CAT[id];if(e.lv>level()&&!free()){msg('Requires company level '+e.lv);return}if(money<price(e)){msg('Not enough money');return}deliver(e);autoWire(true);dirty=true;save(true);msg('Installed '+e.n+(shortPower()?'. Generator too small: add a bigger one':''));shopRender()}
/* true when some gear has no power because the generators cannot carry it */
const shortPower=()=>items.some(i=>i.loc===cur&&i!==carry&&['mixer','dsp','amp','light','led'].includes(i.e.t)&&!links.some(l=>l.b===i&&l.t==='p'));
/* one tap: buys only what is missing from a working basic system */
function starterList(){const pick=(t,min)=>CAT.filter(e=>e.t===t&&e.w>=min&&(e.lv<=level()||free())).sort((a,b)=>a.p-b.p)[0];const have=t=>items.filter(i=>t==='sub'?isSub(i.e.t):i.e.t===t).length,out=[];
for(const [t,n,min] of[['gen',1,2000],['mixer',1,0],['amp',1,1000],['speaker',2,0],['sub',1,0],['light',2,0]])for(let i=have(t);i<n;i++)out.push(pick(t,min));return out.filter(Boolean)}
function starter(){const l=starterList(),cost=l.reduce((a,e)=>a+price(e),0);if(!l.length){msg('You already have a basic rig');return}if(money<cost){msg('Starter rig needs '+peso(cost));return}l.forEach(deliver);arrange();autoWire(true);save(true);closeP();msg('Starter rig installed. Open Mixer and press Play')}
function sell(){const it=carry;if(!it)return;const back=Math.round((it.paid===undefined?it.e.p:it.paid)*.7);carry=null;unlink(it);scene.remove(it.m);items.splice(items.indexOf(it),1);money+=back;autoWire(true);save(true);msg('Sold '+it.e.n+' for '+peso(back))}

/* complete setups: [type, how many, model tier 0-13]. Free, wired and ready: just press Play */
const SETUPS={pro:{n:'Pro setup',mode:'concert',at:'c',list:[['gen',3,13],['mixer',1,13],['dsp',1,13],['mic',2,10],['amp',4,4],['speaker',8,13],['sub',4,13],['truss',2,6],['light',8,10],['led',2,10],['cable',1,5],['conn',1,5],['tool',1,5]]},
battle:{n:'Battle setup',mode:'battle',at:'e',list:[['gen',4,13],['mixer',1,13],['dsp',1,13],['mic',1,10],['amp',7,4],['tn24',4,13],['mcv',8,13],['speaker',8,13],['truss',2,6],['light',8,12],['led',2,13]]}};
function setup(k){const s=SETUPS[k];if(items.length&&!confirm('Load the '+s.n+'? It replaces your current gear.'))return;reset();mode=s.mode;mix.master=.85;lightsOn=true;setScene(s.at);
let b=0;for(const [t,n,m] of s.list)for(let i=0;i<n;i++){const bs=t==='amp'?AB:BR,br=bs[b++%bs.length],e=CAT.find(c=>c.t===t&&c.b===br&&c.m===m)||CAT.find(c=>c.t===t&&c.m===m);if(e)addItem(e.id,cur,0,0,0).paid=0}
arrange();items.forEach(i=>i.m.visible=true);autoWire(true);startEvent();save(true);closeP();msg(s.n+' is ready. Tap PLAY')}
