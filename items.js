/* items & physics */
const dim=it=>{const [w,,d]=TY[it.e.t].s;return it.ry%2?[d,w]:[w,d]},H=it=>TY[it.e.t].s[1];
function base(x,z){return cur==='v'&&Math.abs(x)<7&&z>14&&z<22?.6:0}
function topAt(it,x,z){const held=it===carry;let y=base(x,z);const [w,d]=dim(it);for(const o of items){if(o===it||o.loc!==it.loc||o===carry)continue;if(!held&&!(o.y<it.y-.001||(o.y<=it.y+.001&&o.uid<it.uid)))continue;const [ow,od]=dim(o);if(Math.abs(x-o.x)<(w+ow)/2-.05&&Math.abs(z-o.z)<(d+od)/2-.05)y=Math.max(y,o.y+H(o))}return y}
function addItem(cid,loc,x,z,ry){const e=CAT[cid],it={e,loc,x,z,ry:ry||0,y:2,vy:0,uid:++uid};it.m=model(it);it.m.visible=loc===cur;scene.add(it.m);items.push(it);return it}
