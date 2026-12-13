/* save / load (progress is saved automatically after every change) */
function save(q){try{localStorage.setItem('ussim3d',JSON.stringify({v:3,money,events,mode,u:unlockAll,at:curLoc.id,items:items.map(i=>[i.e.id,i.loc,i.x,i.z,i.ry,i.y,i.paid])}));if(!q)msg('Game saved')}catch(e){if(!q)msg('Saving unavailable here')}}
/* v1 saves had 16 brands (224 entries per type); map them onto the 7 current brands */
const oldId=id=>Math.floor(id/224)*98+(Math.floor(id%224/14)%7)*14+id%14;
/* v2 saves had 14 models x 7 brands of amplifiers; map them onto the 4 brands x 5 models */
const oldId2=id=>{const ks=Object.keys(TY),ti=Math.floor(id/98),r=id%98,bi=Math.floor(r/14),m=r%14,k=ks[ti],bn=BR[bi];if(!k)return -1;if(k==='amp'){let ab=AB.indexOf(bn);if(ab<0)ab=bi%AB.length;const e=CAT.find(c=>c.t==='amp'&&c.b===AB[ab]&&c.m===Math.floor(m*5/14));return e?e.id:-1}const e=CAT.find(c=>c.t===k&&c.b===bn&&c.m===m);return e?e.id:-1};
function reset(){items.forEach(i=>scene.remove(i.m));items=[];links.forEach(k=>scene.remove(k.ln));links=[];carry=null;sel=null;cable=false;$('cb').classList.remove('on');ev=null;playing=false;if(el)el.pause();dirty=true}
function load(q){let d;try{d=JSON.parse(localStorage.getItem('ussim3d'))}catch(e){}if(!d||!Array.isArray(d.items)){if(!q)msg('No saved game found');return false}reset();money=d.money;events=d.events;mode=d.mode;unlockAll=d.u!==false;const at=LOC.some(l=>l.id===d.at)?d.at:'wh';setScene(at);
d.items.forEach(a=>{const id=d.v===3?a[0]:oldId2(d.v===2?a[0]:oldId(a[0]));if(!CAT[id])return;const it=addItem(id,cur,a[2],a[3],a[4]);if(a[5]!==undefined)it.y=a[5];if(a[6]!==null&&a[6]!==undefined)it.paid=a[6]});
if(d.v!==3||d.items.some(a=>a[1]!==cur))arrange();autoWire(true);startEvent();closeP();if(!q)msg('Game loaded');return true}
function newGame(){if(!confirm('Start a new game? Your saved progress will be replaced.'))return;reset();money=150000;events=0;setScene('wh');save(true);closeP();msg('New game. Open the Shop and tap Starter rig')}
