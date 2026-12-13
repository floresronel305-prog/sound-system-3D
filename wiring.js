/* wiring & system evaluation */
const OK={gen:['amp','mixer','light','dsp','led'],mixer:['amp','dsp'],dsp:['amp'],amp:['speaker','sub'],mic:['mixer']};
function link(a,b){const i=links.findIndex(l=>l.a===a&&l.b===b||l.a===b&&l.b===a);if(i>=0){scene.remove(links[i].ln);links.splice(i,1);msg('Cable removed');return}
if(!(OK[a.e.t]||[]).includes(b.e.t)){if((OK[b.e.t]||[]).includes(a.e.t)){const x=a;a=b;b=x}else{msg('Invalid connection: '+TY[a.e.t].n+' to '+TY[b.e.t].n);return}}
const t=a.e.t==='gen'?'p':'s',ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:t==='p'?0xff4444:0x44ddff}));scene.add(ln);links.push({a,b,t,ln});msg(t==='p'?'Power cable connected':'Signal cable connected')}
function unlink(it){links=links.filter(l=>{if(l.a===it||l.b===it){scene.remove(l.ln);return false}return true})}
function evalSys(){const its=items.filter(i=>i.loc===cur&&i!==carry),L=links.filter(l=>l.a.loc===cur),pw=new Set();let cap=0,draw=0;its.forEach(i=>{if(i.e.t==='gen')cap+=i.e.w});L.forEach(l=>{if(l.t==='p')pw.add(l.b)});
pw.forEach(i=>{const t=i.e.t;draw+=t==='amp'?i.e.w*.5:t==='light'||t==='led'?i.e.w*.4:t==='mixer'?80:t==='dsp'?60:20});
const ok=cap>0&&cap>=draw,on=i=>ok&&pw.has(i),live=[],seen=new Set();
its.filter(i=>i.e.t==='mixer'&&on(i)).forEach(m=>{const q=[m];while(q.length){const a=q.pop();L.forEach(l=>{if(l.t==='s'&&l.a===a&&!seen.has(l.b)){seen.add(l.b);const b=l.b;if(b.e.t==='dsp'&&on(b))q.push(b);if(b.e.t==='amp'&&on(b)){const sp=L.filter(x=>x.t==='s'&&x.a===b).map(x=>x.b);sp.forEach(s=>live.push({s,w:Math.min(s.e.w,b.e.w/sp.length)}))}}})}});
const sw=live.reduce((a,l)=>a+l.w,0),acc=its.filter(i=>['truss','stage','led','dsp','mic'].includes(i.e.t)).length;
S={live,ok,draw,cap,spl:sw>0?64+10*Math.log10(sw)+20*Math.log10(Math.max(.01,mix.master)):0,spk:live.filter(l=>l.s.e.t==='speaker').length,sub:live.filter(l=>l.s.e.t==='sub').length,lt:its.filter(i=>i.e.t==='light'&&on(i)).length,bonus:Math.min(.25,acc*.02),pw:on}}
