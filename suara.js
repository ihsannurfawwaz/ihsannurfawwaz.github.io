const Suara=(()=>{let ac,utama,derau,gema,kini,jalur,nama='';let keras=.7;
function mulai(){if(!ac){ac=new AudioContext();const k=ac.createDynamicsCompressor();utama=ac.createGain();utama.gain.value=keras;utama.connect(k).connect(ac.destination);
 derau=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=derau.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;ruang()}ac.resume()}
function ruang(){const b=ac.createBuffer(2,ac.sampleRate*2.2,ac.sampleRate);for(let c=0;c<2;c++){const x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**3}
 gema=ac.createConvolver();gema.buffer=b;const w=ac.createGain();w.gain.value=.28;gema.connect(w).connect(utama)}
function amplop(t,d,v,a,ke){const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(ke);return g}
// nada: not MIDI, waktu, lama, volume, {j:jenis, a:serang, f:saringan Hz, g:geser nada}
function n(m,t,d,v,o={},ke=jalur){const s=ac.createOscillator();s.type=o.j||'sine';const f=440*2**((m-69)/12);s.frequency.setValueAtTime(f,t);if(o.g)s.frequency.exponentialRampToValueAtTime(f*o.g,t+d);
 let x=s;if(o.f){const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=o.f;s.connect(l);x=l}x.connect(amplop(t,d,v,o.a||.01,ke));s.start(t);s.stop(t+d+.05)}
function desis(t,d,v,hz,jenis='highpass',ke=jalur){const s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=derau;f.type=jenis;f.frequency.value=hz;s.connect(f).connect(amplop(t,d,v,.005,ke));s.start(t);s.stop(t+d)}
const taiko=(t,v=.5)=>{n(43,t,.35,v,{g:.45});desis(t,.12,v*.3,300,'lowpass')},snare=(t,v=.12)=>desis(t,.13,v,1800);
const brass=(m,t,d,v)=>{n(m,t,d,v,{j:'sawtooth',a:.04,f:1700});n(m+.08,t,d,v*.7,{j:'sawtooth',a:.05,f:1300})};
const senar=(ak,t,d,v)=>ak.forEach(m=>n(m,t,d,v,{j:'sawtooth',a:d*.3,f:900}));
function nyanyi(m,t,d,v,ke=jalur){const s=ac.createOscillator(),l=ac.createBiquadFilter(),g=ac.createOscillator(),gd=ac.createGain(),f=440*2**((m-69)/12);
 s.type='sawtooth';s.frequency.value=f;l.type='lowpass';l.frequency.value=2600;g.frequency.value=5.4;gd.gain.setValueAtTime(0,t);gd.gain.linearRampToValueAtTime(f*.008,t+Math.min(d,.45));g.connect(gd).connect(s.frequency);
 s.connect(l).connect(amplop(t,d,v*.55,.05,ke));s.start(t);g.start(t);s.stop(t+d+.05);g.stop(t+d+.05);n(m,t,d,v*.8,{a:.03},ke)}
// ===== LAGU: Intro, Verse, Pre-Chorus, Chorus (Reff), Bridge, Chorus, Outro =====
// akord = angka tangga nada (M = paksa mayor). melodi: 1 birama = 8 huruf (ketukan 1/8)
// 1-7 nada dasar, a-g satu oktaf di atas, x y z = 5 6 7 di bawah, - tahan, . diam
const DATA={
cintaPotret:{bpm:72,akar:65,gaya:'lembut',
 verse:['1 6 4 5 1 6 2 5','3-5-a-5- 6---3-1- 4-6-a-6- 5---2-.. 3-5-a-b- c-b-a-6- 4-6-b-a- 7-6-5---'],
 pre:['4 5 3 6','4-4-4-6- 5-5-5-7- 5-5-5-a- 6-a-b-c-'],
 chorus:['1 5 6 4 1 5 4 5','e---d-c- b---a-7- c---b-a- a-6---a- e---d-c- b---c-d- f-e-d-c- d-----..'],
 bridge:['6 3 4 5M','c-a-6--- 7-5-3--- a-6-4-6- 7---b-d-']},
cintaDrone:{bpm:80,akar:62,gaya:'lembut',
 verse:['1 5 6 4 1 3 4 5','1-3-5--- 2-5-7--- 3-6-a--- 6-5-4--- 3-5-a--- 7-a-5--- 6-a-c--- b---7-5-'],
 pre:['2 3 4 5','4-6-b--- 5-7-c--- 6-a-d--- 7-b-d-e-'],
 chorus:['4 5 3 6 4 5 1 1','f---e-d- e---d-b- e-d-c-b- c-----a- f---e-d- e---f-g- e---c-a- a-----..'],
 bridge:['6 4 1 5','a-7-6--- 6-5-4--- 5-6-a-c- b-------']},
fungi:{bpm:75,akar:60,gaya:'ceria',
 // nada asli versi sebelumnya (per 1/16), dipakai di semua bagian
 asli:[79,0,76,79,84,0,83,79,81,0,77,81,86,0,84,81],
 verse:['1 4 1 5 6 4 2 5','3.5.a.5. 6.a.6.4. 3.5.a.c. b.7.5... a.c.a.6. 6.4.6.a. b.6.4.6. 5.7.b.d.'],
 pre:['6 3 4 5','6.6.a.a. 5.5.7.7. 6.a.c.f. e.d.b.d.'],
 chorus:['1 5 6 4 1 5 4 1','e-e-c-a- d-d-b-7- c-c-a-6- a-6-4-6- e-e-c-e- g-f-d-b- f-e-d-b- c---a-..'],
 bridge:['4 1 2 5','6-a-c--- 5-a-c--- 4-6-b--- 5-7-b-d-']},
warna:{bpm:100,akar:62,gaya:'ceria',
 verse:['1 4 1 5 1 4 2 5','5.3.5.a. 6.4.6.a. 5.3.1.3. 2...5... 5.a.b.c. b.a.6.4. 4.6.b.6. 7.5.7.b.'],
 pre:['3 6 2 5','3-5-7--- 6-a-c--- 4-6-b--- 7-a-b-d-'],
 chorus:['1 6 4 5 1 3 4 5','c-.ce-c- a-.ac-a- f-e-d-a- b---d-.. c-.ce-g- e-d-b-7- f-e-d-c- d---b-..'],
 bridge:['6 5 4 5','c-b-a--- b-a-7--- a-6-4--- 5-6-7-b-']},
porto:{bpm:74,akar:62,gaya:'lembut',
 verse:['1 6 4 5 3 6 2 5','5---3-2- 3---1-.. 4---6-a- 7-----5- 7---5-3- a---6-.. 6-4-2-4- 5-------'],
 pre:['4 1 2 5','6-6-a-6- 5-5-a-c- b-b-d-b- b---d---'],
 chorus:['1 5 6 4 1 5 4 1','c-----ed d---b-.. c---a-6- a-----.. c-----eg f---d-b- d-c-a-6- a-------'],
 bridge:['6 3 4 5M','a---c-b- 7---b-a- 6---a-c- b---7-b-']},
jelajah:{bpm:96,akar:62,minor:1,gaya:'petualang',
 verse:['1 6 3 7 1 6 4 5','1--5a-75 6--5431- 3--57-a7 7--642.. 1--5a-bc c--ba-6- 4-6-b-a6 5---7-b-'],
 pre:['4 6 7 5M','4-4-6-b- 6-6-a-c- 7-7-b-d- b-b-d-e-'],
 chorus:['1 7 6 7 3 7 4 1','e---d-c- d---b-7- c---a-c- d-----b- g---e-c- d---f-g- f-e-d-b- a-------'],
 bridge:['6 4 1 5M','6---a--- 4---6-a- 5---a-c- b---e-d-']},
tempur:{bpm:140,akar:62,minor:1,gaya:'tempur',
 verse:['1 1 7 6 1 1 7 5M','1.1.53.1 5.5.a753 7.7.42.7 6.6.31.6 1.1.53.5 a.a.cbaa b.b.d7b7 5.7.b.d.'],
 pre:['4 6 7 5M','4444b6b4 6666c6a6 7777d7b7 bbbbddee'],
 chorus:['1 6 3 7 1 6 4 5M','e-.ee-d- c-.cc-a- g-.gg-e- d---f-.. e-.ee-f- g-e-c-a- f-d-b-d- e-------'],
 bridge:['4 1 4 5M','6---4--- 5---a--- 6---b--- 7---b-d-']},
vader:{bpm:92,akar:67,minor:1,gaya:'gelap',
 verse:['1 1 6 5M 1 4 6 5M','1--1x-1- 3--2z-1- z--yx-z- 2--3x-.. 1--35-43 4--31-.. 3--5a-76 5---2-z-'],
 pre:['4 4 6 5M','4--46--- 4--6b--- 6--6a-c- 5--7b-d-'],
 chorus:['1 6 4 5M 1 6 2 5M','5--3a--- 6--5c--- 6--4b-a6 7-----5- a--5c--- c--ae--- d-c-b-6- 7-----..'],
 bridge:['6 3 4 5M','1-------  3---a--- 4-6-b--- 5-------']},
vaderSerang:{bpm:132,akar:67,minor:1,gaya:'tempur',
 verse:['1 1 2 1 1 1 6 5M','1.1.1.32 1.1.5.43 2.2.64.2 1.z.x.z. 1.1.1.35 a.a.754. 3.6.a.65 5.5.7.2.'],
 pre:['4 6 2 5M','46b64664 6ac66a66 2462b4b4 57b57bdb'],
 chorus:['1 6 4 5M 1 6 4 5M','a-.ac-a- c-.ce-c- d-c-b-6- 7---b-.. a-.ae-c- f-e-c-a- b-d-f-d- e---7-..'],
 bridge:['6 7 6 5M','1---3--- 2---4--- 3---a--- 5---7---']}
};
const TEKS={x:-3,y:-2,z:-1};
function rangkai(d){
 const skala=d.minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11];
 const nadaKe=k=>d.akar+skala[((k%7)+7)%7]+12*Math.floor(k/7);
 const derajat=c=>c>='1'&&c<='7'?+c-1:c>='a'&&c<='g'?c.charCodeAt(0)-90:TEKS[c];
 const akor=s=>s.trim().split(/\s+/).map(a=>{const k=+a[0]-1,r=nadaKe(k)-12;return a[1]==='M'?[r,r+4,r+7]:[r,nadaKe(k+2)-12,nadaKe(k+4)-12]});
 const melodi=s=>{const x=s.trim().split(/\s+/).join(''),m=[];for(let i=0;i<x.length;i++){if(x[i]==='-'||x[i]==='.')continue;
   let p=1;while(x[i+p]==='-')p++;m[i]=[nadaKe(derajat(x[i])),p]}return m};
 const bag=(nama,e,ak,m)=>({nama,e,ak:akor(ak),m:melodi(m)});
 const [va,vm]=d.verse,[pa,pm]=d.pre,[ca,cm]=d.chorus,[ba,bm]=d.bridge;
 const awal=ca.split(' ').slice(0,4).join(' '),motif=cm.trim().split(/\s+/).slice(0,4).join(' ');
 return [bag('Intro',.35,awal,motif),bag('Verse',.55,va,vm),bag('Pre-Chorus',.75,pa,pm),bag('Chorus',1,ca,cm),
  bag('Bridge',.45,ba,bm),bag('Chorus',1,ca,cm),bag('Outro',.3,awal,motif)];
}
function aransemen(d){
 const bagian=rangkai(d),total=bagian.reduce((s,b)=>s+b.ak.length*16,0),introLen=bagian[0].ak.length*16;
 const halus=d.gaya==='lembut',perang=d.gaya==='tempur',berat=d.gaya==='gelap'||d.gaya==='petualang';
 const f=(i,t,l)=>{
  // putaran berikutnya langsung dari Verse, Intro hanya sekali
  let x=i<total?i:introLen+(i-total)%(total-introLen),b=0;
  while(x>=bagian[b].ak.length*16)x-=bagian[b++].ak.length*16;
  const S=bagian[b],bar=x>>4,s=x%16,e=S.e,lama=!!d.asli,c=[60,65,60,67][(x>>3)%4],ak=lama?[c-12,c-8,c-5]:S.ak[bar],reff=S.nama==='Chorus',akhir=bar===S.ak.length-1;
  // pad: makin lebar di reff
  if(s===0||(lama&&s===8)){senar(ak,t,l*(lama?9:17),.012+.012*e);if(reff)senar([ak[1]+12,ak[2]+12],t,l*17,.011)}
  // bass
  const bass=reff?s%(perang?2:4)===0:e>.5?s%8===0||(perang&&s%4===0):s===0;
  if(lama){if(s%4===0)n(c-12,t,.5,.11)}else if(bass)n(ak[0]-12,t,l*(reff?(perang?1.8:3.6):e>.5?7:15),.07+.05*e,{j:'triangle'});
  // iringan petik / ostinato
  if(lama){}else if(perang&&e>.4){if(s%2===0)n(ak[0]+(s%8===6?12:0),t,l*1.6,.04+.02*e,{j:'sawtooth',f:750})}
  else if(s%2===0||(reff&&halus)){const p=[0,1,2,1][(s>>(reff&&halus?0:1))%4];n(ak[p]+12,t,halus?.9:.35,reff?.026:.032,{j:'triangle'})}
  // melodi utama
  const m=!lama&&S.m[bar*8+(s>>1)];
  if(lama&&d.asli[s]){const q=d.asli[s];n(q,t,.9,.05+.05*e);n(q+12,t,.4,reff?.03:.02);if(reff)n(q-12,t,.9,.04,{j:'triangle'})}
  if(m&&s%2===0){const[not,p]=m,pj=l*2*p+.08;
   if(reff){nyanyi(not,t,pj,.085);nyanyi(not-12,t,pj,.035);if(berat||perang)brass(not-12,t,pj,.05);else n(not+12,t,Math.min(pj,.6),.014)}
   else if(berat&&e>.5)brass(not,t,pj,.055);
   else{n(not,t,Math.max(pj,halus?.9:.3),.075,{j:'triangle'});n(not+12,t,.4,.012)}}
  // drum
  if(reff&&x===0)desis(t,1.6,.09,5000);
  const kick=perang?(e>.6?[0,3,6,8,11,14]:e>.4?[0,8]:[0]):reff?[0,8,10]:e>.5?[0,8]:[];
  if(kick.includes(s))taiko(t,(halus?.14:perang?.34:.26)*(.5+e/2));
  if(e>.5&&(reff||perang)&&s%8===4)snare(t,halus?.06:.13);
  if(e>.4&&s%(reff?2:4)===2)desis(t,.04,halus?.012:.024,7500);
  // Pre-Chorus naik menuju reff: gulungan snare di birama terakhir
  if(S.nama==='Pre-Chorus'&&akhir&&(s>=8||s%2===0))snare(t,.025+.006*s);
 };
 f.total=total;f.bagian=bagian.map(b=>({nama:b.nama,birama:b.ak.length}));return f;
}
const LAGU={};for(const k in DATA)LAGU[k]=[DATA[k].bpm,aransemen(DATA[k])];
// pengali volume untuk suara yang perlu lebih keras (yang tidak ditulis = 1)
const KUAT={mesin:1.6,gores:2.6,las:2.2,cetak:1.8,hapus:2.2,sinar:1.6,kembali:2.2,main:1.8,rahasia:1.8,pilihWarna:2,geser:5,ketuk:5,coret:4.5,warna:1.8,porto:1.8,
 manisPotret:1.8,manisDrone:1.8,cintaPotret:1.8,cintaDrone:1.6,sulut:4,luncur:4,ledak:2.8,lompat:2.4,muncul:2};
function berhenti(){if(!kini)return;clearInterval(kini);kini=0;nama='';const j=jalur;j.gain.cancelScheduledValues(ac.currentTime);j.gain.setTargetAtTime(0,ac.currentTime,.12);setTimeout(()=>j.disconnect(),900)}
function musik(k){mulai();if(k===nama)return;berhenti();nama=k;jalur=ac.createGain();jalur.gain.value=KUAT[k]||1;jalur.connect(utama);jalur.connect(gema);const[bpm,f]=LAGU[k],l=15/bpm;let i=0,t=ac.currentTime+.08;
 const isi=()=>{if(t<ac.currentTime)t=ac.currentTime;while(t<ac.currentTime+.25){f(i++,t,l);t+=l}};isi();kini=setInterval(isi,60)}
function efek(k,p=0){mulai();const bus=ac.createGain();bus.gain.value=KUAT[k]||1;bus.connect(utama);const t=ac.currentTime+.01,x=(m,d,dur,v,o)=>n(m,t+d,dur,v,o,bus);
 // musik mengalah sebentar saat kembang api berbunyi
 if(kini&&/^(sulut|luncur|ledak|sambut|buka|rakit)$/.test(k)){const g=jalur.gain,asli=KUAT[nama]||1;g.cancelScheduledValues(t);g.setTargetAtTime(asli*.4,t,.05);g.setTargetAtTime(asli,t+1.4,.35)}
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
 // suara mesin piksel: nada rakit diacak supaya tidak monoton
 sambut:()=>{[62,66,69,74,78,81].forEach((m,i)=>{x(m,i*.1,.9,.07,{j:'triangle'});x(m+12,i*.1,.3,.02)});desis(t,.9,.05,4000,'highpass',bus);x(38,0,.7,.18,{g:.7})},
 rakit:()=>{const s=[74,76,78,81,83,86,88,90],a=Math.random()*4|0,d=Math.random()<.5?1:-1;for(let i=0;i<5;i++)x(s[(a+(d>0?i:4-i))%8],i*.055,.12,.035,{j:Math.random()<.5?'square':'triangle',f:3200});desis(t,.28,.025,2500+Math.random()*3000,'bandpass',bus)},
 mesin:()=>{n(34,t,1.5,.13,{j:'sawtooth',g:2.6,a:.08,f:700},bus);n(34.2,t,1.5,.09,{j:'square',g:2.6,a:.08,f:500},bus);desis(t+.9,.7,.06,1200,'bandpass',bus)},
gores:()=>{for(let i=0;i<14;i++)desis(t+i*.11+Math.random()*.03,.07,.05+Math.random()*.05,3000+Math.random()*2500,'bandpass',bus)},
las:()=>{for(let i=0;i<26;i++)desis(t+i*.06+Math.random()*.04,.025,.04+Math.random()*.08,4500+Math.random()*3500,'highpass',bus);desis(t,1.5,.02,5000,'highpass',bus)},
cetak:()=>{for(let i=0;i<14;i++)x([64,71,67,74,69][i%5],i*.11,.09,.035,{j:'square',f:1800,g:i%2?1.25:.8})},
hapus:()=>{for(let i=0;i<4;i++)desis(t+i*.19,.16,.09,i%2?1400:2200,'bandpass',bus)},
sinar:()=>{x(74,0,.75,.06,{g:2,a:.08});x(86,.08,.6,.035,{g:1.5});desis(t,.7,.03,5000,'highpass',bus)},
gembok:()=>{x(45,0,.12,.22,{j:'square',f:900});x(88,.02,.09,.06,{j:'square'});x(83,.11,.12,.05,{j:'square'});desis(t,.07,.12,3000,'bandpass',bus)},
 buka:()=>{desis(t,.06,.18,2500,'bandpass',bus);x(50,0,.2,.16,{g:.6});[74,78,81,86,90].forEach((m,i)=>x(m,.1+i*.075,.7,.07,{j:'triangle'}))},
 mewah:()=>{[50,57,62,66,69,74,78].forEach((m,i)=>x(m,i*.07,1.4,.05,{j:'triangle'}));desis(t,1.1,.035,6000,'highpass',bus)},
 layar:()=>[81,88].forEach((m,i)=>x(m,i*.12,.35,.08)),
 tebas:()=>{desis(t,.2,.35,2500,'bandpass',bus);x(62,0,.15,.12,{j:'sawtooth',g:.3,f:1500})}})[k]()}
// rekam satu lagu penuh (dipakai untuk membuat pratinjau)
async function rekam(k){const[bpm,f]=LAGU[k],l=15/bpm;ac=new OfflineAudioContext(2,Math.ceil((f.total*l+3)*44100),44100);
 const komp=ac.createDynamicsCompressor();utama=ac.createGain();utama.gain.value=.7;utama.connect(komp).connect(ac.destination);
 derau=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=derau.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;ruang();
 jalur=ac.createGain();jalur.gain.value=KUAT[k]||1;jalur.connect(utama);jalur.connect(gema);for(let i=0;i<f.total;i++)f(i,.05+i*l,l);return ac.startRendering()}
return{rekam,LAGU,bangun:mulai,get hidup(){return !!ac&&ac.state==='running'},musik,berhenti,efek,get nama(){return nama},volume(v){keras=v;if(utama)utama.gain.value=v}}})();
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
 const buka=()=>{try{sessionStorage.setItem('masuk','1')}catch(e){}disentuh=true;Suara.bangun();atur()};
 const gerbangUtama=()=>window.Gerbang?window.Gerbang(buka):pasangGerbang();
 if(utama&&!sudah)gerbangUtama();
 else if(!mati){Suara.bangun();setTimeout(()=>{if(Suara.hidup){disentuh=true;atur();return}
  // saat refresh: minta ketukan hanya kalau layar pilih warna tampil
  const segar=performance.getEntriesByType('navigation')[0]?.type==='reload';
  if(utama&&segar&&!disentuh&&document.getElementById('tema')?.getClientRects().length)gerbangUtama()},300)}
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
