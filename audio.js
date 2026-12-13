/* audio */
let AC,mst,bas,tre,nb,step=0,nextT=0,kicks=[],lastK=-9;const NOTES=[55,55,82.4,55,65.4,65.4,98,65.4],GEN=[['House 124',124],['Battle Bass 140',140],['Disco 118',118]];let gi=0;
function aInit(){if(AC){AC.resume();return}AC=new(window.AudioContext||window.webkitAudioContext)();mst=AC.createGain();mst.gain.value=0;bas=AC.createBiquadFilter();bas.type='lowshelf';bas.frequency.value=120;tre=AC.createBiquadFilter();tre.type='highshelf';tre.frequency.value=4000;const cp=AC.createDynamicsCompressor();bas.connect(tre);tre.connect(cp);cp.connect(mst);mst.connect(AC.destination);nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;tre.connect(an=AC.createAnalyser());an.fftSize=256;ad=new Uint8Array(an.frequencyBinCount);el=new Audio();el.onended=nextTrack;el.onerror=()=>msg("Cannot play this file");AC.createMediaElementSource(el).connect(bas);applyEQ()}
function applyEQ(){if(AC){bas.gain.value=mix.bass;tre.gain.value=mix.treb}}
function osc(ty,f,t,d,g,f2){const o=AC.createOscillator(),v=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v);v.connect(bas);o.start(t);o.stop(t+d+.02)}
function noise(t,d,g,hp){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),v=AC.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=hp;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(v);v.connect(bas);s.start(t,R()*.5);s.stop(t+d)}
function sched(t,s){if(s%4===0){osc('sine',160,t,.25,1,42);kicks.push(t)}if(s%8===4)noise(t,.16,.5,1500);if(s%2===1)noise(t,.05,.18,7000);if(s%2===0||s%8===7)osc('sawtooth',NOTES[(s>>1)%8]*(s&16?1.19:1),t,.2,.35);if(s%16===6||s%16===11||s%16===14)osc('square',440*Math.pow(2,[0,3,7,10][(s>>2)%4]/12),t,.12,.08)}
let beat=0,micT=0;function audioTick(){if(!AC)return;if(playing&&tIdx<0){if(nextT<AC.currentTime-.05)nextT=AC.currentTime+.05;while(nextT<AC.currentTime+.12){sched(nextT,step);step=(step+1)%32;nextT+=60/bpm/4}}
while(kicks.length&&kicks[0]<=AC.currentTime)lastK=kicks.shift();beat=!playing?0:tIdx>=0?userBeat():Math.exp(-(AC.currentTime-lastK)*7);
let g=0;if(playing&&S.live.length){let dm=1e9;S.live.forEach(l=>dm=Math.min(dm,Math.hypot(l.s.x-P.x,l.s.z-P.z)));g=mix.master*clamp((S.spl-60)/50,.05,1)*clamp(1-dm/70,.2,1)}if(AC.currentTime<micT)g=mix.master;mst.gain.setTargetAtTime(g,AC.currentTime,.08)}
function togPlay(){aInit();playing=!playing;if(playing)startSrc();else el.pause();mixRender()}

/* User music: upload MP3/WAV/OGG/M4A files (kept for this session) */
let tracks=[],tIdx=-1,el,an,ad,pb=0;
function userBeat(){an.getByteFrequencyData(ad);let s=0;for(let i=1;i<8;i++)s+=ad[i];s/=7*255;pb=Math.max(s*s*1.6,pb*.85);return clamp(pb,0,1)}
function startSrc(){if(tIdx>=0){const u=tracks[tIdx].url;if(el.dataset.i!==String(tIdx)){el.src=u;el.dataset.i=String(tIdx)}el.play().catch(()=>msg('Tap Play again to start the audio'))}else{el.pause();nextT=AC.currentTime+.05;step=0}}
function selTrack(i){aInit();tIdx=i;el.dataset.i='';playing=true;startSrc();mixRender()}
function nextTrack(){if(tIdx<0||!tracks.length)return;tIdx=(tIdx+1)%tracks.length;el.dataset.i='';if(playing)startSrc();if(ui==='mix')mixRender()}
function addTracks(fl){const first=tracks.length;for(const f of fl){if(/^audio\//.test(f.type)||/\.(mp3|wav|ogg|m4a|aac|flac|webm)$/i.test(f.name))tracks.push({n:f.name.replace(/\.[^.]+$/,''),url:URL.createObjectURL(f)})}
if(tracks.length===first){msg('No audio files found');return}aInit();tIdx=first;el.dataset.i='';if(playing)startSrc();msg('Added '+(tracks.length-first)+' track(s). Press Play music');if(ui==='mix')mixRender()}
$('mf').onchange=e=>{addTracks(e.target.files);e.target.value=''};
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden){AC.suspend();if(tIdx>=0)el.pause()}else{AC.resume();if(playing&&tIdx>=0)el.play().catch(()=>{})}});
