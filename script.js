// ===== Animasi muncul & bar scroll =====
document.documentElement.classList.add('js');
const els=document.querySelectorAll('h2,.t li,.chips li,figure,.stats div');
els.forEach(e=>e.classList.add('r'));
const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{threshold:.15});
els.forEach(e=>io.observe(e));
addEventListener('scroll',()=>{const d=document.documentElement;document.querySelector('.bar').style.width=(d.scrollTop/(d.scrollHeight-innerHeight)*100)+'%'},{passive:true});

// ===== Kunci konten sampai game dimainkan =====
// nomor data: 0 profil, 1 Smart Jam, 2 lampu sensor, 3 prestasi, 4 dokumentasi (tanda "kontak" di game)
function aturKabur(){
  let semua=location.hash==='#terbuka', dapat=[];
  try{
    semua=semua || !!localStorage.getItem('terbuka2');
    const q=JSON.parse(localStorage.getItem('quest2'));
    if(q) dapat=q.buka.map(i=>q.isi[i]);
    if(location.hash==='#terbuka'){ localStorage.setItem('terbuka2',1); history.replaceState(null,'',location.pathname); }
  }catch(e){} // penyimpanan diblokir: tetap diblur, lewati game masih bisa lewat #terbuka
  const bagian=j=>[...document.querySelectorAll('main>section')].find(s=>s.querySelector('h2')?.textContent===j);
  const daftar=[[0,bagian('Tentang Saya')],[0,bagian('Pendidikan')],[0,bagian('Keahlian')],
    [1,document.querySelector('#proyek li:nth-child(1)')],[2,document.querySelector('#proyek li:nth-child(2)')],[2,document.querySelector('#proyek figure'),true],
    [3,document.querySelector('.stats')],[3,bagian('Prestasi')],[3,bagian('Sertifikasi')],[3,bagian('Pengalaman')],
    [5,document.getElementById('kampus')],[6,document.getElementById('galeri')]];
  for(const [n,el,tanpaPesan] of daftar){
    if(!el) continue;
    const kunci=!semua && !dapat.includes(n);
    el.classList.toggle('kabur',kunci);
    el.querySelector(':scope>.pesan')?.remove();
    if(kunci && !tanpaPesan) el.insertAdjacentHTML('beforeend','<div class="pesan">Kamu perlu memainkan mini game untuk melihat dan mengenal lebih jauh tentang Ihsan Nur Fawwaz.<br><a href="pcb.html">'+(dapat.length?'Lanjut main game':'Main mini game')+'</a></div>');
  }
}
aturKabur();
addEventListener('pageshow',aturKabur);

// ===== Layar penuh =====
(()=>{const t=document.getElementById('penuh'), d=document.documentElement;
if(!d.requestFullscreen || !document.fullscreenEnabled) return; // browser yang tidak mendukung: tombol disembunyikan
t.hidden=false;
t.onclick=()=>{(document.fullscreenElement?document.exitFullscreen():d.requestFullscreen({navigationUI:'hide'})).catch(()=>{});t.blur()};
document.addEventListener('fullscreenchange',()=>t.textContent=document.fullscreenElement?'✕ Keluar layar penuh':'⛶ Layar penuh')})();

// ===== Upgrade: jalur PCB di foto utama + lewati game =====
(()=>{
  const hero=document.querySelector('.hero');
  const jalur=['M0 90H50L90 130V300L125 335','M400 150H350L320 180V330','M0 420H70L110 460H200L230 490V600'];
  hero.insertAdjacentHTML('beforeend','<svg class="jalur" viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden="true">'+
    jalur.map(d=>`<path d="${d}"/><path class="arus" pathLength="100" d="${d}"/>`).join('')+'</svg>');
  const tambahLewati=()=>document.querySelectorAll('.pesan').forEach(p=>{
    if(!p.querySelector('.lewati')) p.insertAdjacentHTML('beforeend','<a class="lewati" href="#terbuka">Lewati game, tampilkan semua</a>');
  });
  tambahLewati();
  addEventListener('pageshow',tambahLewati);
  addEventListener('hashchange',()=>{ if(location.hash==='#terbuka'){ aturKabur(); } });
})();

// ===== Simulasi lampu sensor cahaya (histeresis dua ambang) =====
(()=>{
  const ul=document.querySelector('#proyek .t'); if(!ul) return;
  ul.insertAdjacentHTML('afterend',`<div class="lab"><h3>Coba lampu sensorku</h3>
  <p>Geser cahayanya. Buat ruangan gelap, lalu terangkan pelan-pelan.</p>
  <svg viewBox="0 0 100 120" aria-hidden="true"><circle cx="50" cy="48" r="34"/><path d="M36 76h28v16H36zM40 98h20M44 106h12"/></svg>
  <output aria-live="polite"></output>
  <label>Cahaya ruangan: <b></b><input type="range" min="0" max="100" value="80"></label>
  <small>Simulasi: menyala di bawah 35%, mati di atas 55%.</small></div>`);
  const lab=ul.nextElementSibling, geser=lab.querySelector('input');
  let nyala=false, audio;
  const klik=()=>{ try{
    audio=audio||new AudioContext();
    const o=audio.createOscillator(), g=audio.createGain();
    o.type='square'; o.frequency.value=nyala?1400:700; g.gain.value=.08;
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime+.035);
  }catch(e){} };
  const perbarui=()=>{
    const v=+geser.value, lama=nyala;
    if(v<35) nyala=true; else if(v>55) nyala=false;
    lab.classList.toggle('nyala',nyala);
    lab.style.setProperty('--terang',v/100);
    lab.querySelector('b').textContent=v+'%';
    lab.querySelector('output').textContent=nyala?'Relay ON, lampu menyala':'Relay OFF, lampu mati';
    if(lama!==nyala) klik();
  };
  geser.addEventListener('input',perbarui); perbarui();
})();

// ===== Simulasi Smart Jam: dot matrix 32x8 =====
(()=>{
  const ul=document.querySelector('#proyek .t'); if(!ul) return;
  const menu=['Jam','Tanggal','Sholat','Cuaca','Alarm','Stopwatch','Musik','Teks','Lampu','Pompa','Dispenser'];
  ul.insertAdjacentHTML('afterend',`<div class="jam"><h3>Coba Smart Jam-ku</h3>
  <canvas width="320" height="80" role="img" aria-label="Layar dot matrix Smart Jam"></canvas><output aria-live="polite"></output>
  <div class="menu">${menu.map(m=>`<button type="button">${m}</button>`).join('')}</div><div class="atur"></div></div>`);
  const box=ul.nextElementSibling, ctx=box.querySelector('canvas').getContext('2d'), atur=box.querySelector('.atur'), ket=box.querySelector('output');
  // font 5x7, satu byte per kolom
  const huruf='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const data=('3E5149453E 00427F4000 4261514946 2141454B31 1814127F10 2745454539 3C4A494930 0171090503 3649494936 064949291E '+
   '7E1111117E 7F49494936 3E41414122 7F4141221C 7F49494941 7F09090901 3E4149497A 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F020C027F 7F0408107F 3E4141413E '+
   '7F09090906 3E4151215E 7F09192946 4649494931 01017F0101 3F4040403F 1F2040201F 3F4038403F 6314081463 0708700807 6151494543').split(' ');
  const lain={'-':[8,8,8,0],'.':[0x60,0x60,0],'/':[0x20,0x10,8,4,2,0],':':[0x36,0x36,0],' ':[0,0,0]};
  const kolom=t=>[...t.toUpperCase()].flatMap(c=>{const i=huruf.indexOf(c);return i<0?(lain[c]||[0,0,0]):[...data[i].match(/../g).map(h=>parseInt(h,16)),0];});
  const dua=n=>String(n).padStart(2,'0'), jamKini=()=>{const d=new Date();return dua(d.getHours())+':'+dua(d.getMinutes())};
  let mode='Jam', t=0, alarm='', bunyi=false, swMulai=0, swTotal=0, gaya=0, teks='Halo', gerak='kiri', gelap=false, air=false, tuang=0, ac, lagu;
  const nada=(f,d=.12)=>{try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.value=.05;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}};
  const stopMusik=()=>{clearInterval(lagu);lagu=0};
  const tombol=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;atur.append(b)};
  const masuk=(jenis,nilai,label,fn)=>{const i=document.createElement('input');i.type=jenis;i.value=nilai;i.maxLength=30;i.setAttribute('aria-label',label);i.oninput=()=>fn(i.value);atur.append(i)};
  const panel={
    Sholat:()=>'Contoh jadwal. Di alat asli diambil dari internet dan memutar adzan.',
    Cuaca:()=>'Contoh data. Alat asli mengambil cuaca dari BMKG atau Open-Meteo.',
    Alarm:()=>{masuk('time',alarm,'Jam alarm',v=>alarm=v);tombol('Tes bunyi',()=>{bunyi=true});tombol('Matikan',()=>{bunyi=false;alarm=''});return 'Atur jam alarm (aktif selama halaman dibuka).'},
    Stopwatch:()=>{tombol('Mulai / Jeda',()=>{if(swMulai){swTotal+=Date.now()-swMulai;swMulai=0}else swMulai=Date.now()});tombol('Reset',()=>{swTotal=0;swMulai=0});return ''},
    Musik:()=>{tombol('Play / Stop',()=>{if(lagu)return stopMusik();let n=0;const not=[523,659,784,659,587,698,880,698];lagu=setInterval(()=>nada(not[n++%8]),250)});tombol('Ganti visualizer',()=>gaya=(gaya+1)%3);return 'Nada contoh. Alat asli memutar lagu lewat DFPlayer.'},
    Teks:()=>{masuk('text',teks,'Teks berjalan',v=>{teks=v;t=0});['kiri','kanan','diam'].forEach(g=>tombol(g,()=>{gerak=g;t=0}));return 'Tulis teksmu, lalu pilih gerakannya.'},
    Lampu:()=>{masuk('range',80,'Cahaya ruangan',v=>{if(v<35)gelap=true;else if(v>55)gelap=false});return 'Geser cahaya ruangan.'},
    Pompa:()=>{masuk('range',70,'Kelembapan tanah',v=>{if(v<35)air=true;else if(v>55)air=false});return 'Geser kelembapan tanah. Kering berarti pompa menyala.'},
    Dispenser:()=>{tombol('Sentuh sensor',()=>{tuang=Date.now()+2500;nada(900)});return 'Sentuh untuk menuang air.'}
  };
  box.querySelectorAll('.menu button').forEach(b=>b.onclick=()=>{
    mode=b.textContent;t=0;stopMusik();bunyi=false;atur.innerHTML='';
    box.querySelectorAll('.menu button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    ket.textContent=panel[mode]?panel[mode]():'';
  });
  const tengah=s=>{const k=kolom(s);k.pop();return [...Array(Math.max(0,(32-k.length)>>1)).fill(0),...k]};
  const jalan=(s,arah)=>{const k=[...Array(32).fill(0),...kolom(s),...Array(32).fill(0)],n=k.length-32,p=t%n;return k.slice(arah==='kanan'?n-p:p).slice(0,32)};
  const gambar=()=>{
    t++; const d=new Date();
    if(alarm&&alarm===jamKini()&&d.getSeconds()<1){bunyi=true;mode='Alarm'}
    let k;
    if(bunyi){if(t%6===0)nada(1200);k=t%8<4?tengah('ALARM'):[]}
    else if(mode==='Jam') k=tengah(d.getSeconds()%2?jamKini().replace(':',' '):jamKini());
    else if(mode==='Tanggal') k=jalan(d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).replace(',',''));
    else if(mode==='Sholat') k=jalan('Subuh 04:17 Dzuhur 11:55 Ashar 15:22 Maghrib 18:09 Isya 19:25');
    else if(mode==='Cuaca') k=jalan('Jakarta 30 C Berawan');
    else if(mode==='Alarm') k=tengah(alarm||'--:--');
    else if(mode==='Stopwatch'){const s=(swTotal+(swMulai?Date.now()-swMulai:0))/1000;k=tengah(s<100?s.toFixed(1):dua(s/60|0)+':'+dua(s%60|0))}
    else if(mode==='Musik') k=Array.from({length:32},(_,x)=>{const h=lagu?1+Math.abs(Math.sin(x*(gaya?.3:1.7)+t/2))*7|0:1;return gaya===1?(255<<((8-h)>>1))&(255>>((8-h)>>1)):gaya===2?1<<(8-h):255&(255<<(8-h))});
    else if(mode==='Teks') k=gerak==='diam'?tengah(teks.slice(0,5)):jalan(teks,gerak);
    else if(mode==='Lampu') k=tengah(gelap?'ON':'OFF');
    else if(mode==='Pompa') k=air?jalan('Pompa ON'):tengah('OFF');
    else k=Date.now()<tuang?jalan('Menuang air'):tengah('SIAP');
    ctx.fillStyle='#050505';ctx.fillRect(0,0,320,80);
    for(let c=0;c<32;c++)for(let r=0;r<8;r++){ctx.fillStyle=((k[c]||0)>>r)&1?'#ff3b30':'#2a0d0b';ctx.beginPath();ctx.arc(c*10+5,r*10+5,4,0,7);ctx.fill()}
  };
  box.querySelector('.menu button').click(); gambar(); setInterval(gambar,90);
})();
