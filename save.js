/* save / load (progress is saved automatically after every change) */
function save(q){try{localStorage.setItem('ussim3d',JSON.stringify({v:2,money,events,mode,u:unlockAll,at:curLoc.id,items:items.map(i=>[i.e.id,i.loc,i.x,i.z,i.ry,i.y,i.paid])}));if(!q)msg('Game saved')}catch(e){if(!q)msg('Saving unavailable here')}}
/* v1 saves had 16 brands (224 entries per type); map them onto the 7 current brands */
const oldId=id=>Math.floor(id/224)*98+(Math.floor(id%224/14)%7)*14+id%14;
function reset(){items.forEach(i=>scene.remove(i.m));items=[];links.forEach(k=>scene.remove(k.ln));links=[];carry=null;sel=null;cable=false;$('cb').classList.remove('on');ev=null;playing=false;if(el)el.pause();dirty=true}
function load(q){let d;try{d=JSON.parse(localStorage.getItem('ussim3d'))}catch(e){}if(!d||!Array.isArray(d.items)){if(!q)msg('No saved game found');return false}reset();money=d.money;events=d.events;mode=d.mode;unlockAll=d.u!==false;const at=LOC.some(l=>l.id===d.at)?d.at:'wh';setScene(at);
d.items.forEach(a=>{const id=d.v===2?a[0]:oldId(a[0]);if(!CAT[id])return;const it=addItem(id,cur,a[2],a[3],a[4]);if(a[5]!==undefined)it.y=a[5];if(a[6]!==null&&a[6]!==undefined)it.paid=a[6]});
if(d.v!==2||d.items.some(a=>a[1]!==cur))arrange();autoWire(true);startEvent();closeP();if(!q)msg('Game loaded');return true}
function newGame(){if(!confirm('Start a new game? Your saved progress will be replaced.'))return;reset();money=150000;events=0;setScene('wh');save(true);closeP();msg('New game. Open the Shop and tap Starter rig')}
