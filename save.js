/* save / load */
function save(q){if(cur!=='wh'){msg('Return to the warehouse to save');return}try{localStorage.setItem('ussim3d',JSON.stringify({v:2,money,events,mode,items:items.map(i=>[i.e.id,i.loc,i.x,i.z,i.ry,i.y])}));if(!q)msg('Game saved')}catch(e){msg('Saving unavailable here')}}
/* v1 saves had 16 brands (224 entries per type); map them onto the 7 current brands */
const oldId=id=>Math.floor(id/224)*98+(Math.floor(id%224/14)%7)*14+id%14;
function reset(){items.forEach(i=>scene.remove(i.m));items=[];links.forEach(k=>scene.remove(k.ln));links=[];carry=null;sel=null;cable=false;$('cb').classList.remove('on');ev=null;playing=false;if(el)el.pause();dirty=true}
function load(){let d;try{d=JSON.parse(localStorage.getItem('ussim3d'))}catch(e){}if(!d||!Array.isArray(d.items)){msg('No saved game found');return false}reset();money=d.money;events=d.events;mode=d.mode;setScene('wh');d.items.forEach(a=>{const id=d.v===2?a[0]:oldId(a[0]);if(!CAT[id])return;const it=addItem(id,a[1],a[2],a[3],a[4]);if(a[5]!==undefined)it.y=a[5]});closeP();msg('Game loaded');return true}
function newGame(){if(!confirm('Start a new game? Unsaved progress will be lost.'))return;reset();money=150000;events=0;setScene('wh');closeP();msg('New game started. Open the Shop to buy equipment')}
