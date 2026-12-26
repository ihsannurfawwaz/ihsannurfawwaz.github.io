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
