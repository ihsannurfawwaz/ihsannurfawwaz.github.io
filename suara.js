const Suara=(()=>{let ac,utama,derau,kini,jalur,nama='';let keras=.7;
function mulai(){if(!ac){ac=new AudioContext();const k=ac.createDynamicsCompressor();utama=ac.createGain();utama.gain.value=keras;utama.connect(k).connect(ac.destination);
 derau=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=derau.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}ac.resume()}
function amplop(t,d,v,a,ke){const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(ke);return g}
// nada: not MIDI, waktu, lama, volume, {j:jenis, a:serang, f:saringan Hz, g:geser nada}
function n(m,t,d,v,o={},ke=jalur){const s=ac.createOscillator();s.type=o.j||'sine';const f=440*2**((m-69)/12);s.frequency.setValueAtTime(f,t);if(o.g)s.frequency.exponentialRampToValueAtTime(f*o.g,t+d);
 let x=s;if(o.f){const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=o.f;s.connect(l);x=l}x.connect(amplop(t,d,v,o.a||.01,ke));s.start(t);s.stop(t+d+.05)}
function desis(t,d,v,hz,jenis='highpass',ke=jalur){const s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=derau;f.type=jenis;f.frequency.value=hz;s.connect(f).connect(amplop(t,d,v,.005,ke));s.start(t);s.stop(t+d)}
const taiko=(t,v=.5)=>{n(43,t,.35,v,{g:.45});desis(t,.12,v*.3,300,'lowpass')},snare=(t,v=.12)=>desis(t,.13,v,1800);
const brass=(m,t,d,v)=>{n(m,t,d,v,{j:'sawtooth',a:.04,f:1700});n(m+.08,t,d,v*.7,{j:'sawtooth',a:.05,f:1300})};
const senar=(ak,t,d,v)=>ak.forEach(m=>n(m,t,d,v,{j:'sawtooth',a:d*.3,f:900}));
// tiap lagu: [tempo, fungsi(langkah 1/16, waktu, lama 1 langkah)]
const LAGU={
// mode rahasia potret: kotak musik lembut (F mayor)
cintaPotret:[72,(i,t,l)=>{const b=(i>>4)%8,ak=[[53,60,65,69],[50,57,62,65],[46,53,58,62],[48,55,60,64]][b%4],
 mel=[81,79,77,72, 77,76,74,0, 74,77,82,81, 79,0,76,79, 81,84,81,77, 82,81,77,74, 77,0,74,77, 76,79,77,0][b*4+((i>>2)&3)];
 if(i%4===0&&mel){n(mel,t,1.4,.085);n(mel+12,t,.5,.018)}
 if(i%2===0)n(ak[[0,1,2,3,2,1,2,1][(i>>1)%8]],t,.9,.04,{j:'triangle'});
 if(i%16===0){n(ak[0]-12,t,l*14,.07);senar(ak.slice(1),t,l*17,.012)}}],
// mode rahasia drone show: lebih megah dan melayang (D mayor)
cintaDrone:[84,(i,t,l)=>{const b=(i>>4)%8,ak=[[50,57,62,66],[45,57,61,64],[47,54,59,62],[43,55,59,62]][b%4];
 if(i%16===0){senar(ak.slice(1),t,l*17,.03);n(ak[0]-12,t,l*15,.1,{j:'triangle'})}
 if(i%2===0)n(ak[1+((i>>1)%3)]+12,t,.5,.028,{j:'triangle'});
 const mel=[78,81, 76,73, 74,78, 79,81, 86,85, 81,76, 78,74, 71,73][b*2+((i>>3)&1)];
 if(i%8===0){n(mel,t,l*9,.075,{a:.08});n(mel,t,l*9,.025,{j:'sawtooth',a:.15,f:1500})}}],
fungi:[75,(i,t,l)=>{const m=[79,0,76,79,84,0,83,79,81,0,77,81,86,0,84,81][i%16],a=[60,65,60,67][(i>>3)%4];if(m){n(m,t,.9,.08);n(m+12,t,.4,.02)}if(i%4===0)n(a-12,t,.5,.11)}],
warna:[100,(i,t,l)=>{const b=(i>>4)%4,ak=[[50,57,62,66],[55,59,62,67],[50,57,62,66],[45,57,61,64]][b],
 mel=[69,0,66,69, 71,0,74,71, 69,66,69,74, 73,0,69,0][b*4+((i>>2)&3)];
 if(i%4===0&&mel){n(mel,t,.9,.11,{j:'triangle'});n(mel+12,t,.35,.025)}
 if(i%8===0)n(ak[0],t,.8,.09,{j:'triangle'});
 if(i%4===2)n(ak[1+((i>>2)%3)],t,.5,.05,{j:'triangle'})}],
porto:[72,(i,t,l)=>{const ak=[[50,57,61,66],[47,54,57,62],[43,50,54,59],[45,52,55,61]][(i>>4)%4];
 if(i%2===0){const m=ak[[0,1,2,3,2,1,2,3][(i>>1)%8]]+12;n(m,t,1.6,.07,{j:'triangle'});n(m+12,t,.8,.015)}if(i%16===0){senar(ak.slice(1),t,l*17,.018);n(ak[0]-12,t,l*14,.12)}
 const mel={8:78,24:74,40:71,52:73,56:76}[i%64];if(mel)n(mel,t,2.2,.055,{a:.05})}],
jelajah:[96,(i,t,l)=>{const r=[38,34,41,36][(i>>4)%4],ak=[r+12,r+(r===38?15:16),r+19];
 if(i%16===0){senar(ak,t,l*17,.035);n(r,t,l*15,.14,{j:'triangle'});taiko(t,.4)}if(i%16===10)taiko(t,.22);
 if(i%2===0)n(ak[(i>>1)%3]+12,t,.18,.035,{j:'sawtooth',f:1200});const mel={0:62,6:69,12:67,16:65,28:62,32:69,38:72,44:74,48:72,56:67}[i%64];if(mel)brass(mel,t,l*6,.07)}],
tempur:[140,(i,t,l)=>{const r=[38,38,34,36][(i>>4)%4];
 if([0,3,6,8,11,14].includes(i%16))taiko(t,i%8===0?.55:.3);if(i%8===4)snare(t,.18);desis(t,.03,i%2?.02:.04,7000);
 n(r+(i%4===2?12:0),t,l*.9,.11,{j:'sawtooth',f:700});const mel={0:62,3:65,6:69,8:74,16:72,22:69,24:70,32:70,35:69,38:65,40:62,48:64,54:67,56:72}[i%64];if(mel)brass(mel,t,l*4,.085)}],
vader:[100,(i,t,l)=>{const r=[43,43,39,42][(i>>4)%4];
 if(i%4===0){n(r,t,l*3,.13,{j:'sawtooth',f:500});taiko(t,i%16===0?.5:.25)}if([6,7,14].includes(i%16))snare(t,.1);if(i%16===0)senar([r+12,r+15,r+19],t,l*16,.028);
 const mel={0:55,6:58,8:62,12:61,16:55,20:62,24:63,32:63,38:62,40:58,44:55,48:54,56:57,60:54}[i%64];if(mel){brass(mel,t,l*5,.11);brass(mel-12,t,l*5,.06)}}],
vaderSerang:[132,(i,t,l)=>{const r=[43,44,43,41][(i>>4)%4];
 n(r-(i%8<4?0:-1),t,l*.8,.1,{j:'sawtooth',f:600});if(i%4===0)taiko(t,.5);if([2,3,10,11,14,15].includes(i%16))snare(t,.12);
 if([0,3,6].includes(i%16)){brass(r+12,t,l*2.5,.1);brass(r+18,t,l*2.5,.07)}const mel={8:67,10:70,12:74,24:75,28:74,40:67,42:70,44:73,56:66}[i%64];if(mel)brass(mel,t,l*4,.09)}]};
// pengali volume untuk suara yang perlu lebih keras (yang tidak ditulis = 1)
const KUAT={kembali:2.2,main:1.8,rahasia:1.8,pilihWarna:2,geser:5,ketuk:5,coret:4.5,warna:1.8,porto:1.8,
 manisPotret:1.8,manisDrone:1.8,cintaPotret:1.8,cintaDrone:1.6,sulut:4,luncur:4,ledak:2.8,lompat:2.4,muncul:2};
function berhenti(){if(!kini)return;clearInterval(kini);kini=0;nama='';const j=jalur;j.gain.setTargetAtTime(0,ac.currentTime,.12);setTimeout(()=>j.disconnect(),900)}
function musik(k){mulai();if(k===nama)return;berhenti();nama=k;jalur=ac.createGain();jalur.gain.value=KUAT[k]||1;jalur.connect(utama);const[bpm,f]=LAGU[k],l=15/bpm;let i=0,t=ac.currentTime+.08;
 const isi=()=>{if(t<ac.currentTime)t=ac.currentTime;while(t<ac.currentTime+.25){f(i++,t,l);t+=l}};isi();kini=setInterval(isi,60)}
function efek(k,p=0){mulai();const bus=ac.createGain();bus.gain.value=KUAT[k]||1;bus.connect(utama);const t=ac.currentTime+.01,x=(m,d,dur,v,o)=>n(m,t+d,dur,v,o,bus);
 // musik mengalah sebentar saat kembang api berbunyi
 if(kini&&/^(sulut|luncur|ledak)$/.test(k)){const g=jalur.gain,asli=KUAT[nama]||1;g.cancelScheduledValues(t);g.setTargetAtTime(asli*.4,t,.05);g.setTargetAtTime(asli,t+1.4,.35)}
 ({tombol:()=>{x(101,0,.05,.22);desis(t,.025,.18,2770,'bandpass',bus);n(33,t,.05,.2,{},bus)},
 kembali:()=>{x(79,0,.1,.16,{j:'triangle'});x(72,.08,.16,.16,{j:'triangle'})},
 main:()=>[60,67,72,76,84].forEach((m,i)=>x(m,i*.07,i===4?.5:.14,.09,{j:'square',f:2500})),
 rahasia:()=>[76,80,83,87,92,95].forEach((m,i)=>x(m,i*.09,1,.09)),
 lompat:()=>x([72,79,67][p]||72,0,.16,.12,{j:'triangle',g:1.9}),
 muncul:()=>[0,4,7,12].forEach((m,i)=>x([76,83,72][p]+m,i*.06,.2,.08)),
 pilihWarna:()=>{x(72,0,.12,.2,{g:2});x(91,.1,.4,.1)},
 geser:()=>desis(t,.16,.09,1400,'bandpass',bus),
 ketuk:()=>x(84,0,.07,.07,{j:'triangle',g:.7}),
 coret:()=>x([72,74,76,79,81,84,86,88][Math.min(7,Math.max(0,p*8|0))],0,.12,.07,{j:'triangle'}),
 manisPotret:()=>[[84,0],[88,.11],[91,.22],[96,.36]].forEach(([m,d])=>{x(m,d,.35,.1);x(m+12,d,.15,.02)}),
 manisDrone:()=>{x(79,0,.16,.11,{j:'triangle',g:1.5});x(86,.17,.16,.11,{j:'triangle',g:1.33});[93,98,102].forEach((m,i)=>x(m,.36+i*.08,.45,.06))},
 sulut:()=>{for(let i=0;i<22;i++)desis(t+i*.045+Math.random()*.02,.05,.05+Math.random()*.08,3500+Math.random()*3000,'highpass',bus)},
 luncur:()=>{n(72,t,1.15,.06,{g:2.8,a:.15},bus);desis(t,1.1,.06,2500,'bandpass',bus)},
 ledak:()=>{n(50,t,.6,.4,{g:.35},bus);desis(t,.7,.35,900,'lowpass',bus);desis(t,.25,.18,1800,'bandpass',bus);
  for(let i=0;i<28;i++)desis(t+.15+Math.random()*1.1,.03,.03+Math.random()*.08,3000+Math.random()*3000,'highpass',bus)},
 tebas:()=>{desis(t,.2,.35,2500,'bandpass',bus);x(62,0,.15,.12,{j:'sawtooth',g:.3,f:1500})}})[k]()}
return{bangun:mulai,get hidup(){return !!ac&&ac.state==='running'},musik,berhenti,efek,get nama(){return nama},volume(v){keras=v;if(utama)utama.gain.value=v}}})();
window.Suara=Suara;
// pemasangan di halaman portofolio (game mengatur musiknya sendiri di pcb.html)
if(!/pcb\.html/.test(location.pathname))addEventListener('DOMContentLoaded',()=>{
 let mati=false,disentuh=false;try{mati=localStorage.getItem('musik')==='mati'}catch(e){}
 const utama=!!document.getElementById('penuh'),tb=document.createElement('button');tb.type='button';
 const tulis=()=>tb.textContent=mati?'♪ Suara mati':'♪ Suara nyala';tulis();
 tb.style.cssText='position:fixed;right:12px;bottom:calc(68px + env(safe-area-inset-bottom,0px));z-index:100000;padding:8px 12px;border:0;border-radius:8px;background:#17150de6;color:#ffc805;font:800 12px system-ui';
 document.body.append(tb);
 tb.onclick=()=>{mati=!mati;try{localStorage.setItem('musik',mati?'mati':'nyala')}catch(e){}tulis();atur()};
 function atur(){if(!disentuh)return;if(mati||document.hidden){Suara.berhenti();return}
  if(window.cinta){Suara.musik(window.cinta);return}
  const tema=document.getElementById('tema');
  if(tema&&tema.getClientRects().length)Suara.musik('warna');else if(Date.now()-(window.fungiAktif||0)<600)Suara.musik('fungi');else if(utama)Suara.musik('porto');else Suara.berhenti()}
 // gerbang masuk halaman utama: satu ketukan membuka web sekaligus mengizinkan suara
 // hanya sekali per tab: sessionStorage hilang saat tab ditutup
 let sudah=false;try{sudah=sessionStorage.getItem('masuk')==='1'}catch(e){}
 const pasangGerbang=()=>{const gerbang=document.createElement('button');gerbang.type='button';gerbang.textContent='♪ Ketuk untuk mulai';
  gerbang.style.cssText='position:fixed;inset:0;width:100%;z-index:100001;border:0;background:#07070c;color:#ffc805;font:800 22px system-ui;cursor:pointer';
  gerbang.onclick=()=>{try{sessionStorage.setItem('masuk','1')}catch(e){}disentuh=true;Suara.bangun();atur();gerbang.remove()};
  document.body.append(gerbang)};
 if(utama&&!sudah)pasangGerbang();
 else if(!mati){Suara.bangun();setTimeout(()=>{if(Suara.hidup){disentuh=true;atur();return}
  // saat refresh: minta ketukan hanya kalau layar pilih warna tampil
  const segar=performance.getEntriesByType('navigation')[0]?.type==='reload';
  if(utama&&segar&&!disentuh&&document.getElementById('tema')?.getClientRects().length)pasangGerbang()},300)}
 setInterval(atur,400);document.addEventListener('visibilitychange',atur);
 addEventListener('pointerdown',e=>{disentuh=true;Suara.bangun();atur();},true);
 // suara geser, coret, dan ketuk di area selain tombol
 let gx=0,gy=0,jeda=0;
 const bunyi=(k,p,sela)=>{const n=Date.now();if(mati||!disentuh||n-jeda<sela)return;jeda=n;Suara.efek(k,p)};
 const coretan=el=>el.tagName==='CANVAS'&&el.style.touchAction==='none';
 addEventListener('pointerdown',e=>{gx=e.clientX;gy=e.clientY},true);
 addEventListener('pointermove',e=>{if(e.buttons&&coretan(e.target)){const r=e.target.getBoundingClientRect();bunyi('coret',1-(e.clientY-r.top)/r.height,70)}},true);
 addEventListener('touchmove',e=>{const s=e.touches[0];if(coretan(e.target)||Math.hypot(s.clientX-gx,s.clientY-gy)<50)return;gx=s.clientX;gy=s.clientY;bunyi('geser',0,160)},{capture:true,passive:true});
 addEventListener('click',e=>{if(!e.target.closest('a,button,[role=button],input,select,textarea'))bunyi('ketuk',0,60)},true);
 addEventListener('click',e=>{const a=e.target.closest('a,button,[role=button]');if(!a||a===tb||mati)return;
  const h=a.getAttribute('href')||'',game=h.includes('pcb.html');
  Suara.efek(game?'main':/kembali|tutup|keluar|✕|←/i.test(a.textContent)?'kembali':a.closest('#tema')?'pilihWarna':'tombol');
  if(game&&!a.classList.contains('lewati')&&!e.ctrlKey&&!a.target){e.preventDefault();setTimeout(()=>location.href=a.href,450)}},true);
});
