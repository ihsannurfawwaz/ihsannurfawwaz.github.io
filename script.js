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

// ===== Tautan ke web Smart Jam =====
document.querySelector('#proyek .t')?.insertAdjacentHTML('afterend','<p style="margin-top:20px;text-align:center"><a class="btn" href="smartjam.html">Coba web Smart Jam-ku</a></p>');

// ===== Peringatan sebelum melewati game =====
addEventListener('click',e=>{
  const a=e.target.closest('.lewati'); if(!a) return;
  e.preventDefault();
  const game=a.closest('.pesan')?.querySelector('a:not(.lewati)')?.getAttribute('href')||'pcb.html';
  const d=document.createElement('dialog'); d.className='awas';
  d.innerHTML='<h3>⚠ PERINGATAN MISI</h3><p>Yakin mau lewati? Kamu akan melewatkan petualangan di Dunia PCB.</p><a class="btn" href="'+game+'">COBA DULU</a><button type="button" class="skip">Tetap lewati</button>';
  document.body.append(d);
  d.querySelector('.skip').onclick=()=>{d.close();location.hash='terbuka'};
  d.onclose=()=>d.remove();
  d.showModal();
});
