/* state */
let unlockAll=true,dirty=true,uid=0,items=[],links=[],cur='wh',curLoc=LOC[0],carry=null,sel=null,cable=false,money=150000,events=0,mode='career',ev=null,ui='menu',playing=false,lightsOn=true,bpm=124,S={sig:new Set(),live:[],spl:0,ok:false,draw:0,cap:0,spk:0,sub:0,lt:0,bonus:0};
const mix={master:.7,bass:3,treb:2},level=()=>1+Math.floor(events/2),free=()=>unlockAll||mode==='freebuild'||mode==='freeroam';
