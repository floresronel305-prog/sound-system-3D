/* items & physics */
const dim=it=>{const [w,,d]=TY[it.e.t].s;return it.ry%2?[d,w]:[w,d]},H=it=>TY[it.e.t].s[1];
function base(x,z){return cur==='v'&&Math.abs(x)<7&&z>14&&z<22?.6:0}
function topAt(it,x,z){const held=it===carry;let y=base(x,z);const [w,d]=dim(it);for(const o of items){if(o===it||o.loc!==it.loc||o===carry)continue;if(!held&&!(o.y<it.y-.001||(o.y<=it.y+.001&&o.uid<it.uid)))continue;const [ow,od]=dim(o);if(Math.abs(x-o.x)<(w+ow)/2-.05&&Math.abs(z-o.z)<(d+od)/2-.05)y=Math.max(y,o.y+H(o))}return y}
function addItem(cid,loc,x,z,ry){const e=CAT[cid],it={e,loc,x,z,ry:ry||0,y:2,vy:0,uid:++uid};it.m=model(it);it.m.visible=loc===cur;scene.add(it.m);items.push(it);return it}
function spot(){for(let r=0;r<12;r++)for(let c=0;c<9;c++){const x=-18+c*2.1,z=3+r*1.9;if(!items.some(i=>i.loc==='wh'&&Math.hypot(i.x-x,i.z-z)<1.4))return[x,z]}return[-18,3]}
function buy(id){const e=CAT[id];if(cur!=='wh'){msg('Shopping is only available in the warehouse');return}const p=mode==='freebuild'?0:e.p;if(e.lv>level()&&!free()){msg('Requires company level '+e.lv);return}if(money<p){msg('Not enough money');return}money-=p;const[x,z]=spot();addItem(id,'wh',x,z,0);dirty=true;msg('Purchased '+e.n+'. It is on the warehouse floor');shopRender()}
