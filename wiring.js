
/* wiring & system evaluation */
const OK={gen:['amp','mixer','light','dsp','led','laptop','dmx'],mixer:['amp','dsp'],dsp:['amp'],amp:['speaker','sub','mcv','tn24'],mic:['mixer'],laptop:['mixer'],dmx:['light']};
function link(a,b,quiet){const i=links.findIndex(l=>l.a===a&&l.b===b||l.a===b&&l.b===a);if(i>=0){scene.remove(links[i].ln);links.splice(i,1);dirty=true;msg('Cable removed');return}
if(!(OK[a.e.t]||[]).includes(b.e.t)){if((OK[b.e.t]||[]).includes(a.e.t)){const x=a;a=b;b=x}else{msg('Invalid connection: '+TY[a.e.t].n+' to '+TY[b.e.t].n);return}}
const t=a.e.t==='gen'?'p':'s',ln=mkWire(t);ln.frustumCulled=false;scene.add(ln);links.push({a,b,t,ln});dirty=true;if(!quiet)msg(t==='p'?'Power cable connected':'Signal cable connected')}
const watts=i=>{const t=i.e.t;return t==='amp'?i.e.w*.5:t==='light'||t==='led'?i.e.w*.4:t==='mixer'?80:t==='dsp'?60:20};
function unlink(it){dirty=true;links=links.filter(l=>{if(l.a===it||l.b===it){scene.remove(l.ln);return false}return true})}
function evalSys(){const its=items.filter(i=>i.loc===cur&&i!==carry),L=links.filter(l=>l.a.loc===cur),pw=new Set();let cap=0,draw=0;its.forEach(i=>{if(i.e.t==='gen')cap+=i.e.w});L.forEach(l=>{if(l.t==='p')pw.add(l.b)});
pw.forEach(i=>{if(i!==carry)draw+=watts(i)});
const ok=cap>0&&cap>=draw,on=i=>ok&&pw.has(i),live=[],seen=new Set();
its.filter(i=>i.e.t==='mixer'&&on(i)).forEach(m=>{const q=[m];while(q.length){const a=q.pop();L.forEach(l=>{if(l.t==='s'&&l.a===a&&!seen.has(l.b)){seen.add(l.b);const b=l.b;if(b.e.t==='dsp'&&on(b))q.push(b);if(b.e.t==='amp'&&on(b)){const sp=L.filter(x=>x.t==='s'&&x.a===b).map(x=>x.b);sp.forEach(s=>{if(s!==carry&&!live.some(v=>v.s===s))live.push({s,w:Math.min(s.e.w,b.e.w/sp.length)})})}}})}});
const sw=live.reduce((a,l)=>a+l.w,0),acc=its.filter(i=>['truss','stage','led','dsp','mic','cable','conn','tool'].includes(i.e.t)).length;
/* everything currently carrying audio, so meters only move on gear that is really working */
const sig=new Set(live.map(l=>l.s));L.forEach(l=>{if(l.t==='s'&&sig.has(l.b))sig.add(l.a)});L.forEach(l=>{if(l.t==='s'&&sig.has(l.b)&&on(l.a))sig.add(l.a)});if(live.length)its.forEach(i=>{if(i.e.t==='mixer'&&on(i))sig.add(i)});L.forEach(l=>{if(l.a.e.t==='mic'&&sig.has(l.b))sig.add(l.a)});
S={live,sig,ok,draw,cap,spl:sw>0?64+10*Math.log10(sw)+20*Math.log10(Math.max(.01,mix.master)):0,spk:live.filter(l=>l.s.e.t==='speaker').length,sub:live.filter(l=>isSub(l.s.e.t)).length,lt:its.filter(i=>i.e.t==='light'&&on(i)).length,bonus:Math.min(.25,acc*.02),pw:on}}

/* wire everything in this scene: power first, then signal; speakers are shared out by amplifier power */
function autoWire(quiet){const its=items.filter(i=>i.loc===cur&&i!==carry),of=(...t)=>its.filter(i=>t.includes(i.e.t)),gens=of('gen'),before=links.length;
links=links.filter(l=>{if(l.a.loc!==cur)return true;scene.remove(l.ln);return false});
const join=(a,b)=>link(a,b,true),has=(i,t)=>links.some(l=>l.b===i&&l.t===t);
let left=gens.reduce((s,g)=>s+g.e.w,0),g=0;
/* mixer and dsp first, then amplifiers from small to big, then lights and LED walls */
const want=[...of('mixer'),...of('dsp'),...of('amp').sort((a,b)=>a.e.w-b.e.w),...of('laptop'),...of('dmx'),...of('light'),...of('led')];
for(const i of want)if(watts(i)<=left){left-=watts(i);join(gens[g++%gens.length],i)}
const mx=of('mixer').find(m=>has(m,'p')),dsp=of('dsp').find(d=>has(d,'p')),amps=of('amp').filter(a=>has(a,'p'));
if(mx){if(dsp)join(mx,dsp);amps.forEach(a=>join(dsp||mx,a));of('mic').forEach(m=>join(m,mx));of('laptop').filter(l=>has(l,'p')).forEach(l=>join(l,mx))}
const n=new Map(amps.map(a=>[a,0]));
if(amps.length)for(const s of of('speaker','sub','mcv','tn24').sort((a,b)=>b.e.w-a.e.w)){const a=amps.reduce((x,y)=>y.e.w/(n.get(y)+1)>x.e.w/(n.get(x)+1)?y:x);n.set(a,n.get(a)+1);join(a,s)}
of('dmx').filter(d=>has(d,'p')).forEach(d=>of('light').filter(l=>has(l,'p')).forEach(l=>join(d,l)));dirty=true;if(!quiet){const need=['gen','mixer','amp','speaker'].filter(t=>!of(t).length).map(t=>TY[t].n);msg(need.length?'Still missing: '+need.join(', '):shortPower()?'Generator too small: add a bigger one':'All cables installed ('+links.length+')')}}
