// Mesin piksel: gerbang berlogo, sambutan, foto tersusun, brankas gembok, dan rakit portofolio
(()=>{
const diam=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=(a,b)=>a+Math.random()*(b-a),pilihAcak=a=>a[Math.random()*a.length|0];
const aksen=()=>getComputedStyle(document.documentElement).getPropertyValue('--aksen').trim()||'#ffc805';
const bisu=()=>{try{return localStorage.getItem('musik')==='mati'}catch(e){return false}};
const sela={};
const bunyi=(k,jeda=350)=>{const n=Date.now();if(bisu()||!window.Suara||!Suara.hidup||n-(sela[k]||0)<jeda)return;sela[k]=n;Suara.efek(k)};
const kanvas=z=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:'+z;return c};
const ukur=c=>{const d=Math.min(2,devicePixelRatio||1),w=innerWidth,h=innerHeight;if(c.width!==w*d|0||c.height!==h*d|0){c.width=w*d;c.height=h*d}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);return g};
const halus=t=>t<=0?0:t>=1?1:1-Math.pow(1-t,3);

// ---- gambar apa pun -> butiran piksel (grid rapat, warna rata-rata tiap kotak) ----
function butiran(cv,maks){
  const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data;
  for(let s=2;;s++){const a=[];
    for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s){let r=0,g=0,b=0,al=0;
      for(let v=y;v<y+s&&v<h;v++)for(let u=x;u<x+s&&u<w;u++){const i=(v*w+u)*4,k=d[i+3];if(k){r+=d[i]*k;g+=d[i+1]*k;b+=d[i+2]*k;al+=k}}
      const tutup=al/(s*s);if(tutup>28)a.push({x,y,s,R:r/al|0,G:g/al|0,B:b/al|0,A:Math.min(255,tutup*1.5)|0})}
    if(a.length<=maks||s>9){a.w=w;a.h=h;return a}}
}
// ---- sembilan efek, sama dengan menu Potret Rahasia ----
const GAYA={drone:p=>p.r,susun:p=>(1-p.ny)*.9+p.nx*.1,geser:p=>p.ny,hujan:p=>p.r,plasma:p=>p.r,ledakan:p=>p.r*.25,gelombang:p=>p.nx,glitch:p=>p.r,pindai:p=>p.ny,pusar:p=>p.r,tirai:p=>p.nx,zoom:p=>p.r,meteor:p=>p.nx*.6+p.ny*.4,domino:p=>(p.nx+p.ny)/2,bubble:p=>1-p.ny};
let kocok=[];const ambilGaya=alatAda=>{if(!kocok.length)kocok=[...Object.keys(GAYA),...Object.keys(BANGUN)].sort(()=>Math.random()-.5);const i=alatAda?kocok.findIndex(n=>!BANGUN[n]):0;return i<0?'susun':kocok.splice(i,1)[0]};
const D=.2,PAD=70; // D = lama tiap piksel terbang dari alat ke tempatnya
const BANGUN={
  mobil:{bunyi:'mesin',lajur:h=>Math.max(1,Math.min(4,Math.round(h/150)))},
  pena:{bunyi:'gores',lajur:h=>Math.max(1,Math.min(6,Math.round(h/75))),goyang:.42},
  solder:{bunyi:'las',lajur:h=>Math.max(1,Math.min(7,Math.round(h/65)))},
  printer:{bunyi:'cetak',lajur:h=>Math.max(2,Math.min(9,Math.round(h/42))),naik:true}
};
const SEMUA=[...Object.keys(BANGUN),...Object.keys(BANGUN),...Object.keys(GAYA)];
// posisi ujung alat pada kemajuan u (0..1): menyapu bolak-balik per lajur
function alat(nama,u,w,h){const a=BANGUN[nama],L=a.lajur(h),q=Math.max(0,u)*L,i=Math.min(L-1,q|0),f=q-i,arah=i%2?-1:1,baris=a.naik?L-1-i:i;
  return{x:arah>0?-PAD+f*(w+2*PAD):w+PAD-f*(w+2*PAD),y:(baris+.5)*h/L+(a.goyang?Math.sin(f*30)*h/L*a.goyang:0),arah,L}}
const terakhir={};
const pilihGaya=(kunci,daftar)=>{let g;do g=pilihAcak(daftar);while(daftar.length>1&&g===terakhir[kunci]);return terakhir[kunci]=g};
const siapkan=(butir,gaya,w,h)=>{butir.gaya=gaya;butir.ikon=ALAT[gaya]&&pilihAcak(ALAT[gaya]);const al=BANGUN[gaya],L=al&&al.lajur(h);
  for(const p of butir){const a=R(0,6.283);p.r=Math.random();p.nx=p.x/w;p.ny=p.y/h;
    if(!al){p.ax=Math.cos(a);p.ay=Math.sin(a);p.t=GAYA[gaya](p);continue}
    const baris=Math.min(L-1,p.y/h*L|0),i=al.naik?L-1-baris:baris,f=(p.x+PAD)/(w+2*PAD);
    p.t=(i+(i%2?1-f:f))/L;const e=alat(gaya,p.t,w,h);p.ax=e.x+R(-5,5);p.ay=e.y+R(-5,5)}};
const warnaRGB=(()=>{const c=document.createElement('canvas');c.width=c.height=1;const g=c.getContext('2d',{willReadFrequently:true}),ingat={};
  return w=>ingat[w]||(g.fillStyle=w,g.fillRect(0,0,1,1),ingat[w]=g.getImageData(0,0,1,1).data.slice(0,3))})();
// papan piksel: ribuan kotak ditulis langsung ke memori gambar, jadi tetap ringan
const papan=document.createElement('canvas'),pg=papan.getContext('2d');let mutu=Math.min(2,devicePixelRatio||1),img,buf;
// gambar butiran pada kemajuan n (0..1), digeser ke (ox,oy)
function lukis(g,butir,n,ox,oy,alfa=1,getar=0,rapat=0,lewati){
  if(alfa<=0)return;
  const mulai=performance.now(),W=innerWidth,H=innerHeight,d=mutu,pw=W*d|0,ph=H*d|0;
  if(!img||papan.width!==pw||papan.height!==ph){papan.width=pw;papan.height=ph;img=pg.createImageData(pw,ph);buf=new Uint32Array(img.data.buffer)}else buf.fill(0);
  const ef=butir.gaya,t=mulai,cx=ox+butir.w/2,al=BANGUN[ef],maju=n*(al?1+D:1.34),panas=al?warnaRGB(aksen()):0;
  for(const p of butir){
    if(lewati&&lewati(p))continue;
    let m=al?(maju-p.t)/D:(maju-p.t*.55)/.45;if(m<=0)continue;if(m>1)m=1;m=m*m*(3-2*m);
    const q=1-m;let x=ox+p.x,y=oy+p.y,u=p.s*(.86+.2*rapat),r=p.R,gr=p.G,b=p.B;
    if(q>0){
      if(al){x=ox+p.ax+(p.x-p.ax)*m;y=oy+p.ay+(p.y-p.ay)*m-Math.sin(m*3.1416)*(10+p.r*34);u=p.s*(.86+q*1.5);const k=Math.min(1,q*1.8);r+=(panas[0]-r)*k;gr+=(panas[1]-gr)*k;b+=(panas[2]-b)*k;if(q>.85){r=gr=b=255}}
      else if(ef==='drone'){const c=Math.cos(q*4),z=Math.sin(q*4),j=q*W*.42;x+=(p.ax*c-p.ay*z)*j;y+=(p.ax*z+p.ay*c)*j}
      else if(ef==='susun'){x+=(cx-x)*q;y+=(H-y)*q;u*=1+q*2}
      else if(ef==='geser')x+=((p.y/p.s|0)%2?1:-1)*q*W*(((p.y/p.s|0)%6)<3?1:.6);
      else if(ef==='hujan')y-=q*H*(.6+p.r);
      else if(ef==='plasma'){const v=Math.sin(p.nx*5+t/500)*2+Math.sin(p.ny*6-t/700)*2+t/900,k=Math.min(1,q*2.5);
        r+=(128+127*Math.sin(v)-r)*k;gr+=(128+127*Math.sin(v+2.1)-gr)*k;b+=(128+127*Math.sin(v+4.2)-b)*k;u*=.25+.75*m;x+=p.ax*q*26;y+=p.ay*q*26}
      else if(ef==='ledakan'){x+=(p.nx-.5)*q*W*1.1+p.ax*q*W*.14;y+=(p.ny-.5)*q*H*.9+p.ay*q*H*.12}
      else if(ef==='gelombang'){x+=Math.sin(p.ny*14+t/220)*q*70;y+=q*120*Math.sin(p.nx*9)}
      else if(ef==='glitch'){const k=Math.sin((p.y>>3)*91.7+(t/110|0)*13.1);x+=q*k*W*.35;if(Math.abs(k)>.8){x+=k*q*40;r=k>0?0:255;gr=k>0?255:0;b=255}}
      else if(ef==='pusar'){const s=q*7,j=q*90*(.5+p.r);x+=Math.cos(s+p.r*6.3)*j;y+=Math.sin(s+p.r*6.3)*j}
      else if(ef==='tirai')y+=((p.x/p.s>>2)%2?1:-1)*q*H*.5;
      else if(ef==='zoom'){x+=(p.x-butir.w/2)*q*2.5;y+=(p.y-butir.h/2)*q*2.5;u*=1+q*3}
      else if(ef==='meteor'){x+=q*W*.8;y-=q*W*.8}
      else if(ef==='domino'){y-=Math.abs(Math.sin(q*9))*q*90;x-=q*60}
      else if(ef==='bubble'){y+=q*220;x+=Math.sin(q*12+p.r*6)*q*30;u*=m}
      else if(ef==='pindai'){r+=(255-r)*q;gr+=(255-gr)*q;b+=(255-b)*q;x+=q*p.s*14}
    }
    if(getar){x+=Math.sin(p.r*40+t/18)*getar*p.r*14;y+=Math.cos(p.r*70+t/21)*getar*p.r*14}
    const k=Math.max(1,u*d+.5|0),X=x*d|0,Y=y*d|0;
    if(X>=pw||Y>=ph||X+k<=0||Y+k<=0)continue;
    const warna=((p.A*(m<.4?m*2.5:1))<<24|b<<16|gr<<8|r)>>>0,x1=Math.min(pw,X+k),y1=Math.min(ph,Y+k),x0=Math.max(0,X);
    for(let v=Math.max(0,Y);v<y1;v++){const a=v*pw;for(let i=a+x0;i<a+x1;i++)buf[i]=warna}
  }
  pg.putImageData(img,0,0);g.globalAlpha=alfa;g.drawImage(papan,0,0,W,H);g.globalAlpha=1;
  if(performance.now()-mulai>30&&mutu>1)mutu=Math.max(1,mutu-.25); // HP lambat: turunkan resolusi sedikit
}
// ====== ikon pixel art 16x16 buatan sendiri: bentuk dulu, garis tepi otomatis ======
const BENTUK={
pedangx:['tebas','11,1,4,2,a 9,3,4,2,a 7,5,4,2,a 5,7,4,2,a 12,1,2,1,w 10,3,1,2,w 3,7,2,3,c 5,10,3,2,c 3,11,2,2,b 1,13,3,2,c'],
kapakx:['tebas','3,12,2,3,b 5,10,2,2,b 7,8,2,2,b 9,6,2,2,b 7,1,4,3,a 10,2,5,6,a 12,8,3,2,c 13,3,1,4,w'],
tongkat:['sihir','2,13,2,2,b 4,11,2,2,b 6,9,2,2,b 8,7,2,2,b 9,2,6,5,c 10,1,4,7,a 11,2,2,2,w'],
botol:['tuang','6,1,4,2,b 6,3,4,3,w 4,6,8,2,w 3,8,10,6,a 4,14,8,1,c 5,9,2,3,w'],
perisai:['hantam','2,2,12,7,b 3,9,10,3,b 5,12,6,2,b 3,3,10,6,a 4,9,8,2,a 6,11,4,2,c 7,3,2,9,w'],
helm:['hantam','4,3,8,3,a 3,6,10,7,a 5,8,6,2,c 7,8,2,6,c 1,2,2,5,w 13,2,2,5,w 7,1,2,3,b'],
zirah:['hantam','2,3,4,4,b 10,3,4,4,b 5,3,6,2,c 4,5,8,8,a 5,13,6,2,c 7,6,2,7,w'],
buku:['sihir','3,2,11,12,a 3,2,2,12,c 5,13,9,1,w 7,5,5,5,b 9,6,1,3,w'],
gulungan:['sihir','2,2,12,3,b 4,5,8,8,w 2,12,12,3,b 5,7,6,1,a 5,9,4,1,a'],
jimat:['sihir','4,1,8,1,b 3,2,2,5,b 11,2,2,5,b 5,7,2,2,b 9,7,2,2,b 5,9,6,6,c 6,10,4,4,a 7,11,1,1,w'],
kristal:['sihir','6,1,3,14,a 3,6,3,8,c 10,4,3,10,a 2,14,12,1,c 7,3,1,8,w'],
obor:['bakar','7,9,2,6,b 6,8,4,1,c 5,4,6,4,a 7,1,2,3,a 7,5,2,3,w']};
const PALET=[['#4be39a','#8a4b26','#16806a'],['#35d7ff','#7a4a22','#1668b8'],['#ff5a36','#5c2f17','#9c1d14'],['#c86bff','#8a6a3a','#6a22a9'],['#ffc805','#7b5b2a','#b97f00']];
const VAR=[],JENIS={};
for(const n in BENTUK)PALET.forEach((p,i)=>{VAR.push(n+i);JENIS[n+i]=BENTUK[n][0]});
Object.assign(JENIS,{ramuan:'tuang',tnt:'ledak',kunci:'putar',petir:'petir',api:'bakar'});
let kantong=[];const ikonAcak=()=>{if(!kantong.length)kantong=[...VAR,...Object.keys(JENIS).slice(VAR.length)].sort(()=>Math.random()-.5);return kantong.pop()};
const ALAT={mobil:['mobil','kapakx1','kapakx4'],pena:['pena','pedangx1','pedangx2','pedangx3','tongkat0'],solder:['solder','obor2','tongkat3'],printer:['printer','kapakx0','kapakx2']};
const PX={};
function sprite(nama){
  if(PX[nama])return PX[nama];
  const N=18,m=Array.from({length:N},()=>Array(N).fill(0));
  const t=(x,y,f)=>{if(x>=0&&y>=0&&x<16&&y<16)m[y+1][x+1]=f},k=(x,y,w,h,f)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)t(x+i,y+j,f)};
  const bv=/^(\D+)(\d)$/.exec(nama);
  const gagang=()=>{for(let i=0;i<11;i++){t(2+i,13-i,'#c98a4b');t(3+i,13-i,'#7a4a22')}};
  if(bv){const p=PALET[bv[2]],W={a:p[0],b:p[1],c:p[2],w:'#f4f6ff'};for(const q of BENTUK[bv[1]][1].split(' ')){const[x,y,w,h,f]=q.split(',');k(+x,+y,+w,+h,W[f])}}
  else if(nama==='mobil'){gagang(); // beliung
    [[3,2,4],[5,1,6],[10,2,3],[12,3,2],[13,5,2],[14,7,1]].forEach(([x,y,w])=>{k(x,y,w,1,'#9ff7ee');k(x,y+1,w,1,'#1fb8b0')});k(13,9,1,2,'#1fb8b0')}
  else if(nama==='printer'){gagang(); // kapak
    [[8,1,3],[7,2,6],[7,3,8],[8,4,7],[10,5,5],[11,6,4],[12,7,3],[13,8,1]].forEach(([x,y,w])=>{k(x,y,w,1,'#c9d2dc');t(x+w-1,y,'#ffffff');t(x,y,'#7b8794')})}
  else if(nama==='pena'){ // pedang
    for(let i=0;i<9;i++){t(5+i,9-i,'#eafff4');t(6+i,9-i,'#4be39a');t(5+i,8-i,'#a8ffd2')}
    for(let i=0;i<6;i++)t(3+i,7+i,'#ffd447');for(let i=0;i<3;i++){t(2+i,13-i,'#8a4b26');t(3+i,13-i,'#5c2f17')}k(1,14,2,2,'#ffd447')}
  else if(nama==='solder'){
    for(let i=0;i<4;i++){t(14-i,1+i,'#ffffff');t(13-i,1+i,'#9aa4b2')}
    for(let i=0;i<6;i++){k(8-i,5+i,2,1,'#ff5a36');t(10-i,5+i,'#a8220f')}k(1,11,3,3,'#30333d');t(1,11,'#6b7080');t(0,14,'#30333d');t(0,15,'#30333d')}
  else if(nama==='ramuan'){k(6,0,4,2,'#a8743c');k(6,2,4,3,'#cfefff');k(4,5,8,1,'#cfefff');k(3,6,10,8,'#b04cff');k(4,14,8,1,'#7a22c9');k(3,6,10,2,'#d79bff');k(4,8,2,4,'#ffffff')}
  else if(nama==='tnt'){k(2,5,12,10,'#e23b2e');k(2,8,12,4,'#f4efe6');for(const x of[4,7,10])k(x,9,2,2,'#222222');k(5,5,1,3,'#9c1d14');k(10,12,1,3,'#9c1d14');k(8,2,1,3,'#c9a46a');k(9,1,2,2,'#ffd447')}
  else if(nama==='kunci'){k(1,4,6,8,'#ffd447');k(3,6,2,4,0);k(7,7,8,2,'#ffd447');k(10,9,2,3,'#c98f00');k(13,9,2,2,'#c98f00');k(1,4,6,1,'#fff3b0')}
  else if(nama==='petir'){[[8,0,5],[7,2,5],[6,4,5],[5,6,8],[8,8,4],[7,10,4],[6,12,3],[6,14,2]].forEach(([x,y,w])=>{k(x,y,w,2,'#ffe14d');k(x,y,2,2,'#ffffff')})}
  else if(nama==='api'){k(4,6,8,8,'#ff5a1f');k(3,8,10,4,'#ff5a1f');k(6,2,3,5,'#ff5a1f');k(9,4,2,3,'#ff5a1f');k(5,9,6,5,'#ffb020');k(6,11,4,3,'#fff3a0')}
  else if(nama==='permata'){k(4,3,8,2,'#b8fff4');k(2,5,12,3,'#35d7c9');k(4,8,8,2,'#1fa8b8');k(6,10,4,2,'#16809a');k(7,12,2,2,'#16809a');k(5,5,2,3,'#ffffff')}
  else if(nama==='hati'){k(2,3,5,3,'#ff4466');k(9,3,5,3,'#ff4466');k(1,5,14,4,'#ff4466');k(3,9,10,2,'#d81e47');k(5,11,6,2,'#d81e47');k(7,13,2,1,'#d81e47');k(3,4,2,2,'#ffb3c1')}
  else if(nama==='penghapus'){for(let i=0;i<7;i++){k(2+i,9-i,6,1,i<3?'#ff7d9c':'#3a6ee8');t(2+i,9-i,'#ffffff')}k(3,10,6,1,'#ff7d9c');k(4,11,5,1,'#d94f73');k(5,12,3,1,'#d94f73')}
  else{ // gembok
    k(5,1,6,2,'#e8edf3');k(3,3,2,5,'#c9d2dc');k(11,3,2,5,'#7b8794');t(4,2,'#c9d2dc');t(11,2,'#7b8794');
    k(2,7,12,8,'#ffc805');k(2,7,12,1,'#fff3b0');k(2,7,1,8,'#ffe368');k(13,8,1,7,'#b97f00');k(2,14,12,1,'#b97f00');k(7,9,2,2,'#241a00');k(7,11,2,2,'#241a00')}
  const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let f=m[y][x];
    if(!f&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>m[y+b]&&m[y+b][x+a]))f='#14101c';
    if(f){g.fillStyle=f;g.fillRect(x,y,1,1)}}
  return PX[nama]=c;
}
function tukang(g,butir,n,ox,oy){
  const nama=butir.gaya;if(!BANGUN[nama])return;const u=n*(1+D);if(u<=0||u>=1.18)return;
  const e=alat(nama,Math.min(1,u),butir.w,butir.h),t=performance.now(),i=(t/90|0)%4;
  const x=Math.round(ox+e.x),y=Math.round(oy+e.y),sudut=nama==='solder'?0:[-.7,-.35,.15,.55][i];
  g.save();g.globalAlpha=u>1?Math.max(0,1-(u-1)/.18):1;g.imageSmoothingEnabled=false;
  for(let j=0;j<7;j++){const f=(t/320+j/7)%1,a=j*2.4;g.fillStyle=j%2?aksen():'#fff6d5';g.fillRect(x+Math.round(Math.cos(a)*f*8)*4,y+Math.round((Math.sin(a)*f*7+f*f*5))*4,4,4)}
  g.translate(x,y);g.scale(e.arah,1); // ujung alat menempel di titik kerja, ayunan berpusat di gagang
  g.translate(-22,14);g.rotate(sudut);g.drawImage(sprite(butir.ikon||nama),-9,-45,54,54);g.restore();
}
const teksPiksel=(baris,lebar,warna)=>{const c=document.createElement('canvas');c.width=lebar;c.height=baris.length*lebar*.17|0;const g=c.getContext('2d');
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=warna;
  baris.forEach((t,i)=>{let u=lebar*.14;g.font='900 '+u+'px Anton,Impact,sans-serif';const l=g.measureText(t).width;if(l>lebar*.96){u*=lebar*.96/l;g.font='900 '+u+'px Anton,Impact,sans-serif'}g.fillText(t,lebar/2,(i+.5)*c.height/baris.length)});return c};
const muat=src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});

// ====== 1. Gerbang: perjalanan sekolah dari piksel ======
const SEKOLAH=[['sd','SDN Kranji XIII'],['smp252','SMP Negeri 252 Jakarta'],['smk5','SMK Negeri 5 Jakarta'],['unj','Universitas Negeri Jakarta']];
const LOGO=window.LOGO_DATA||Object.fromEntries(SEKOLAH.map(([k])=>[k,'img/logo-'+k+'.png']));
window.Gerbang=mulai=>{
  const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Ketuk untuk mulai');
  b.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:100001;border:0;padding:0;background:radial-gradient(circle at 50% 40%,#15120a,#050506 70%);cursor:pointer;overflow:hidden';
  const c=document.createElement('canvas');c.style.cssText='width:100%;height:100%;display:block';b.append(c);document.body.append(b);
  let daftar=[],raf,awal=performance.now(),dibuat='';
  const bangun=gambar=>{ // tiap logo jadi butiran; tahap ke-5 = keempatnya berjajar
    const w=innerWidth,h=innerHeight,u=Math.min(w*.72,h*.44,340);
    daftar=gambar.map(im=>{const k=document.createElement('canvas'),s=u/Math.max(im.width,im.height);k.width=im.width*s;k.height=im.height*s;k.getContext('2d').drawImage(im,0,0,k.width,k.height);
      return{w:k.width,h:k.height,b:butiran(k,20000)}});
    const kecil=Math.min(w/4.6,110),s=document.createElement('canvas');s.width=Math.min(w-16,480);s.height=kecil;const g=s.getContext('2d');
    gambar.forEach((im,i)=>{const r=Math.min(kecil/im.width,kecil/im.height)*.96;g.drawImage(im,s.width/4*(i+.5)-im.width*r/2,(kecil-im.height*r)/2,im.width*r,im.height*r)});
    daftar.push({w:s.width,h:s.height,b:butiran(s,16000)});
  };
  Promise.all(SEKOLAH.map(([k])=>muat(LOGO[k]))).then(g=>{if(g.every(Boolean))try{bangun(g)}catch(e){}});
  const gambar=kini=>{
    raf=requestAnimationFrame(gambar);const g=ukur(c),w=innerWidth,h=innerHeight,t=(kini-awal)/1000,A=aksen();
    for(let i=0;i<46;i++){const x=(i*97%101)/101*w,y=(((i*53%89)/89*h)-t*(8+i%5*5))%h;g.fillStyle=A;g.globalAlpha=.12+.1*Math.sin(t*2+i);g.fillRect(x,(y+h)%h,3,3)}g.globalAlpha=1;
    const lama=3.6,n=daftar.length;
    if(n){const urut=t/lama|0,k=urut%n,f=(t%lama)/lama,d=daftar[k],ox=(w-d.w)/2,oy=h*.4-d.h/2,kunci=urut+':'+k;
      if(dibuat!==kunci){dibuat=kunci;siapkan(d.b,pilihGaya('gerbang',SEMUA),d.w,d.h)}
      // tersusun, diam sebentar, lalu buyar
      const maju=diam?1:f<.55?f/.55:f<.86?1:1-(f-.86)/.14;
      lukis(g,d.b,maju,ox,oy);if(!diam&&f<.55)tukang(g,d.b,maju,ox,oy);
      g.textAlign='center';g.fillStyle='#fff';g.font='800 '+Math.min(19,w*.046)+'px Archivo,system-ui,sans-serif';
      g.globalAlpha=Math.max(0,Math.min(1,maju*1.6-.3));g.fillText(k<4?SEKOLAH[k][1]:'Perjalanan belajarku',w/2,h*.4+Math.min(w*.72,h*.44,340)/2+34);g.globalAlpha=1;
      for(let i=0;i<4;i++){g.fillStyle=k===4||i===k?A:'#444';g.fillRect(w/2-46+i*26,h*.4+Math.min(w*.72,h*.44,340)/2+52,14,5)}
    }
    g.textAlign='center';g.fillStyle=A;g.globalAlpha=.65+.35*Math.sin(t*3.5);g.font='900 '+Math.min(30,w*.07)+'px Anton,Impact,sans-serif';g.fillText('KETUK UNTUK MULAI',w/2,h*.87);g.globalAlpha=1;
    g.strokeStyle=A;g.lineWidth=2;const p=(t%1.4)/1.4;g.globalAlpha=1-p;g.strokeRect(w/2-110-p*30,h*.87-34-p*12,220+p*60,48+p*24);g.globalAlpha=1;
  };
  raf=requestAnimationFrame(gambar);
  b.onclick=()=>{mulai();cancelAnimationFrame(raf);b.remove();sambut()};
};
// ====== 2. Sambutan ======
function sambut(){
  if(diam)return;const c=kanvas(100002);c.id='sambutan';c.style.background='#050506';document.body.append(c);
  const lebar=Math.min(innerWidth-24,560),jam=new Date().getHours();
  const t=teksPiksel([jam<11?'SELAMAT PAGI':jam<15?'SELAMAT SIANG':jam<18?'SELAMAT SORE':'SELAMAT MALAM','SELAMAT DATANG','DI DUNIA IHSAN'],lebar,aksen());
  const b=butiran(t,18000);siapkan(b,pilihGaya('sambut',['mobil','pena','solder','printer']),t.width,t.height);
  const awal=performance.now();setTimeout(()=>bunyi('sambut'),60);
  (function gerak(k){const s=(k-awal)/1000,g=ukur(c);c.style.opacity=s>2.9?Math.max(0,1-(s-2.9)/.5):1;
    lukis(g,b,Math.min(1,s/2.1),(innerWidth-t.width)/2,(innerHeight-t.height)/2);tukang(g,b,s/2.1,(innerWidth-t.width)/2,(innerHeight-t.height)/2);
    if(s<3.4)requestAnimationFrame(gerak);else c.remove()})(awal);
}

addEventListener('DOMContentLoaded',()=>{
if(!document.querySelector('.hero'))return;
const gaya=document.createElement('style');gaya.textContent=`
.tunggu,.rakit{opacity:0!important;transition:none!important}
.tanyaGame{margin:auto;width:calc(100% - 32px);max-width:440px;background:#17150d;border:0;border-top:6px solid #ffc805;padding:24px;text-align:center;font:500 16px/1.6 Archivo,system-ui,sans-serif;color:#fff6d5}
.tanyaGame::backdrop{background:#000c}
.tanyaGame h2{margin:0 0 10px;font:400 30px/1.25 Anton,Impact,sans-serif;text-transform:uppercase;color:#ffc805}
.tanyaGame a,.tanyaGame button{display:block;width:100%;margin-top:10px;padding:13px;cursor:pointer;font:800 16px Archivo,system-ui,sans-serif;border:2px solid #ffc805;background:none;color:#ffc805;text-decoration:none}
.tanyaGame a{background:#ffc805;color:#0b0b0b}
#tema>*{transition:opacity .3s}
@media(prefers-reduced-motion:no-preference){#tema:not(.siap)>*{opacity:0!important;pointer-events:none}}
.pxlogo{width:46px;height:46px;object-fit:contain;display:block;margin-bottom:6px}
#layarAjak{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:#000c;padding:20px}
#layarAjak div{max-width:330px;text-align:center;background:#0d0b06;border:3px solid var(--aksen,#ffc805);padding:22px;color:#fff6d5;font:600 .95rem/1.5 Archivo,system-ui,sans-serif;animation:pxMasuk .45s steps(8) both}
#layarAjak svg{width:74px;height:74px;fill:var(--aksen,#ffc805)}#layarAjak svg rect{animation:pxSudut 1s ease-in-out infinite alternate}
@keyframes pxSudut{to{transform:translate(var(--x),var(--y))}}
#layarAjak button{display:block;width:100%;margin-top:12px;padding:12px;border:0;font:800 1rem Archivo,system-ui,sans-serif;cursor:pointer;background:var(--aksen,#ffc805);color:#0b0b0b}
#layarAjak button+button{background:none;color:#fff6d5;text-decoration:underline;font-weight:500}
@media(prefers-reduced-motion:reduce){#tema *,#layarAjak *{animation:none!important}}`;
document.head.append(gaya);
// logo kecil di daftar pendidikan
document.querySelectorAll('main .t h3').forEach(h=>{const k=h.textContent==='Universitas Negeri Jakarta'?'unj':h.textContent==='SMK Negeri 5 Jakarta'?'smk5':'';
  if(k)h.insertAdjacentHTML('beforebegin','<img class="pxlogo" alt="Logo '+h.textContent+'" src="'+LOGO[k]+'">')});

const layar=kanvas(4);layar.style.position='absolute';layar.style.width=layar.style.height='0';document.body.append(layar);
const tempel=()=>{const s=layar.style,m=Math.max(0,document.body.offsetHeight-innerHeight);s.width=innerWidth+'px';s.height=innerHeight+'px';s.top=Math.max(0,Math.min(scrollY,m))+'px'};
const tugas=[];
// ====== 3. Potret: salinan isi elemen ke kanvas, per kata dan per gambar ======
function salin(el){
  const r=el.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(Math.min(r.height,innerHeight*1.3));if(w<4||h<4)return null;
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  for(const e of[el,...el.querySelectorAll('*')]){
    if(e.closest('.pesan'))continue;const s=getComputedStyle(e),q=e.getBoundingClientRect(),x=q.left-r.left,y=q.top-r.top;
    if(s.backgroundColor!=='rgba(0, 0, 0, 0)'){g.fillStyle=s.backgroundColor;g.fillRect(x,y,q.width,q.height)}
    if(e.tagName==='IMG'){if(e.complete&&e.naturalWidth)gambarPersis(g,e,s,x+parseFloat(s.paddingLeft),y+parseFloat(s.paddingTop),q.width-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight),q.height-parseFloat(s.paddingTop)-parseFloat(s.paddingBottom));continue}
    if(parseFloat(s.borderTopWidth)>0&&s.borderTopStyle!=='none'){g.strokeStyle=s.borderTopColor;const l=g.lineWidth=parseFloat(s.borderTopWidth);g.strokeRect(x+l/2,y+l/2,q.width-l,q.height-l)}
    for(const n of e.childNodes){if(n.nodeType!==3||!n.textContent.trim())continue;
      g.font=s.fontStyle+' '+s.fontWeight+' '+s.fontSize+' '+s.fontFamily;if('letterSpacing' in g)g.letterSpacing=s.letterSpacing==='normal'?'0px':s.letterSpacing;
      g.textBaseline='alphabetic';g.fillStyle=s.color.endsWith(', 0)')?aksen():s.color;
      const naik=g.measureText('Hg').fontBoundingBoxAscent;
      for(const m of n.textContent.matchAll(/\S+/g)){const j=document.createRange();j.setStart(n,m.index);j.setEnd(n,m.index+m[0].length);const k=j.getBoundingClientRect();
        g.fillText(s.textTransform==='uppercase'?m[0].toUpperCase():m[0],k.left-r.left,k.top-r.top+naik)}}
  }
  return c;
}
// gambar dipotong persis seperti object-fit dan object-position di layar
function gambarPersis(g,im,s,x,y,w,h){
  const nw=im.naturalWidth,nh=im.naturalHeight,fit=s.objectFit;let kx=w/nw,ky=h/nh;
  if(fit==='cover')kx=ky=Math.max(kx,ky);else if(fit==='contain')kx=ky=Math.min(kx,ky);
  const[px,py]=s.objectPosition.split(' '),pos=(v,sisa)=>v.endsWith('%')?sisa*parseFloat(v)/100:parseFloat(v);
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.drawImage(im,x+pos(px,w-nw*kx),y+pos(py,h-nh*ky),nw*kx,nh*ky);g.restore();
}
// ====== 4. Rakit: tiap bagian punya kumpulan gaya sendiri ======
const POLA={'Tentang Saya':['pena','mobil','plasma'],'Pendidikan':['pena','mobil','drone'],'Prestasi':['solder','mobil','ledakan'],'Sertifikasi':['printer','pena','pindai'],
  'Pengalaman':['mobil','pena','geser'],'Proyek':['solder','printer','drone'],'Kehidupan Kampus':['mobil','pena','plasma'],'Dokumentasi':['mobil','pena','solder','printer','glitch'],'Keahlian':['solder','printer','ledakan'],'Smart Jam INUAZ':['printer','solder','pindai'],angka:['solder','pena','susun']};
const polaDari=el=>{const s=el.closest('section');return el.closest('.stats')?'angka':s&&s.querySelector('h2')?s.querySelector('h2').textContent:'Proyek'};
function rakit(el){
  if(diam||pernahRakit.has(el)||tugas.length>3||el.closest('[data-antre]')||el.closest('.kabur')||tugas.some(t=>t.el===el))return false;
  el.classList.add('on');el.style.transition='none';const tampil=()=>{pernahRakit.add(el);el.classList.remove('tunggu')};
  const foto=el.querySelector('img:not(.pxlogo)');
  if(foto&&!foto.complete){foto.loading='eager';foto.addEventListener('load',()=>{status.delete(el);amati.unobserve(el);amati.observe(el)},{once:true});return false}
  const miring=el.style.rotate;el.style.rotate='0deg'; // diluruskan dulu supaya pikselnya pas
  let b,nama;try{const c=salin(el);if(!c)throw 0;const aktif=tugas.reduce((n,k)=>n+(k.b?k.b.length:0),0);b=butiran(c,Math.max(6000,26000-aktif));if(!b.length)throw 0;
    nama=ambilGaya(tugas.some(t=>t.b&&BANGUN[t.b.gaya]));siapkan(b,nama,c.width,c.height)}catch(e){el.style.rotate=miring;tampil();return false}
  const ulang=pernahRakit.has(el);pernahRakit.add(el);el.classList.add('rakit');el.classList.remove('tunggu');const lama=ulang?550:foto?2900:2000,mode=pilihGaya('sapu',['sinar','hapus','lingkar']);
  tugas.push({el,b,mode,awal:performance.now(),lama,buka:()=>el.classList.remove('rakit'),
    selesai:()=>{el.classList.remove('rakit');el.style.clipPath='';el.style.transition='rotate .3s ease-out';el.style.rotate=miring}});
  bunyi(ulang?'rakit':BANGUN[nama]?BANGUN[nama].bunyi:'rakit',420);return true;
}
const UNIT='main h2,main>section>p,main .t li,main .chips li,main figure,.stats>div,main .lab';
const status=new WeakMap(),pernahRakit=new WeakSet();
const amati=new IntersectionObserver(a=>a.forEach(x=>{
  const s=status.get(x.target)||{};status.set(x.target,s);
  if(x.isIntersecting&&x.intersectionRatio>.25){ if(!s.dalam&&!(s.keluar&&Date.now()-s.keluar<600)){if(siapMain())s.dalam=rakit(x.target)} }
  else if(!x.isIntersecting&&s.dalam){s.dalam=false;s.keluar=Date.now()}
}),{threshold:[0,.3]});
const siapMain=()=>{const t=document.getElementById('tema');return!(t&&!t.hidden)&&!document.getElementById('layarAjak')};
const amatiSemua=()=>document.querySelectorAll(UNIT).forEach(e=>{if(e.closest('#rencana li'))return;if(!diam&&!pernahRakit.has(e)&&!e.closest('.kabur,[data-antre]'))e.classList.add('tunggu');amati.unobserve(e);amati.observe(e)});
// yang masih menunggu giliran dicoba lagi saat sudah masuk layar
setInterval(()=>{if(!siapMain())return;document.querySelectorAll('.tunggu').forEach(e=>{const q=e.getBoundingClientRect();if(q.height&&q.top<innerHeight*.92&&q.bottom>40)rakit(e)})},150);

// ====== 5. Brankas: bagian yang masih digembok ======
const ikon={};
function gembok(A){
  if(ikon[A])return ikon[A];const c=document.createElement('canvas');c.width=72;c.height=90;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  g.drawImage(sprite('gembok'),0,9,72,72);const b=butiran(c,2600);siapkan(b,'susun',72,90);return ikon[A]=b;
}
const colek=new WeakMap();
addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('.kabur');if(el&&!e.target.closest('a')){colek.set(el,performance.now());bunyi('gembok',500)}},true);
function brankas(g,el,kini){
  const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.height<100)return;
  const p=el.querySelector(':scope>.pesan'),A=aksen(),t=kini/1000,goyang=Math.max(0,1-(kini-(colek.get(el)||-9999))/600),no=[...document.querySelectorAll('.kabur')].indexOf(el);
  g.save();g.beginPath();g.rect(r.left,r.top,r.width,r.height);g.clip();
  // aliran data terkunci: tiga corak bergantian antar bagian
  const corak=(no+(t/9|0))%3;
  for(let i=0;i<190;i++){let x,y;
    if(corak===0){x=r.left+(i*61%97)/97*r.width;y=r.top+((i*131+t*(40+i%7*18))%r.height)}
    else if(corak===1){x=r.left+((i*89+t*(50+i%5*20)*(i%2?1:-1))%r.width+r.width)%r.width;y=r.top+(i%14+.5)/14*r.height}
    else{const a=i*.62+t*(i%2?.5:-.5),d=40+(i*7%90);x=r.left+r.width/2+Math.cos(a)*d*1.6;y=r.top+r.height/2+Math.sin(a)*d*1.3}
    g.fillStyle=A;g.globalAlpha=.16+.22*Math.max(0,Math.sin(t*3+i));const u=1.5+i%3;g.fillRect(x,y,u,u)}
  g.globalAlpha=.35;g.fillRect(r.left,r.top+((t*90+no*70)%r.height),r.width,2);g.globalAlpha=1;
  if(p){const q=p.getBoundingClientRect(),cx=q.left+q.width/2+Math.sin(t*55)*goyang*9,cy=q.top-48+Math.sin(t*2+no)*3;
    // butirannya bergetar seperti berusaha lepas, lalu mengunci lagi
    const lepas=Math.max(goyang,Math.max(0,Math.sin(t*1.3+no)-.93)*9);
    for(let i=0;i<72;i++){const a=t*1.2+i/72*6.283,j=52+(i%2)*5;g.fillStyle=A;g.globalAlpha=(i%12)/16+.1;g.fillRect(cx+Math.cos(a)*j,cy+Math.sin(a)*j,2.5,2.5)}g.globalAlpha=1;
    g.restore();g.save();gbr(g,'gembok',cx+Math.sin(t*55)*lepas*4,cy-goyang*6,72)}
  g.restore();
}
// buka gembok: pecahan gembok meledak, lalu isinya dirakit
const dulu=new WeakMap(),antre=new Set();
let pernahBuka=[];try{pernahBuka=JSON.parse(localStorage.getItem('gembokBuka2'))||[]}catch(e){}
const nomor=e=>[...document.querySelectorAll('main>section,#proyek li,#proyek figure,.stats,#kampus,#galeri')].indexOf(e),catat=e=>{pernahBuka.push(nomor(e));try{localStorage.setItem('gembokBuka2',JSON.stringify(pernahBuka))}catch(x){}};
let ke=Math.random()*8|0;
const CARA=['ramuan','beliung','tnt','kunci','petir','kapak','api','pedang'],ALIAS={beliung:'mobil',kapak:'printer',pedang:'pena'};
document.head.insertAdjacentHTML('beforeend','<style>[data-antre]>*,[data-antre] *{visibility:hidden!important;transition:none!important}</style>');
const gbr=(g,n,x,y,u,s=0)=>{g.save();g.imageSmoothingEnabled=false;g.translate(x|0,y|0);g.rotate(s);g.drawImage(sprite(ALIAS[n]||n),-u/2,-u/2,u,u);g.restore()};
const beres=e=>{catat(e);delete e.dataset.antre;antre.delete(e);e.querySelectorAll(UNIT).forEach(u=>status.delete(u));status.delete(e);amatiSemua()};
const lihat=new IntersectionObserver(a=>a.forEach(x=>{const e=x.target;if(!x.isIntersecting)return;if(!siapMain()||document.querySelector('dialog[open]')){setTimeout(()=>{lihat.unobserve(e);lihat.observe(e)},400);return}lihat.unobserve(e);
  tugas.push({cara:ikonAcak(),el:e,awal:performance.now(),lama:1900})}),{rootMargin:'-4% 0px'});
function bukaGembok(g,k,n,kini){
  const r=k.el.getBoundingClientRect(),x=r.left+r.width/2,y=Math.max(r.top+70,Math.min(r.bottom-70,innerHeight/2)),c=k.cara,j=JENIS[c],p=Math.min(1,n/.6),q=1-p;
  const warna=(PALET[c.slice(-1)]||['#ffc805'])[0];
  const titik=(X,Y,u,f)=>{g.fillStyle=f;g.fillRect(X|0,Y|0,u,u)};
  if(n<.6){gbr(g,'gembok',x+(p>.5?Math.sin(kini/18)*5:0),y,90);
    if(j==='tebas'){const s=-2.2+p*p*3.4;gbr(g,c,x+Math.cos(s)*80,y+Math.sin(s)*80,64,s+1.2);for(let i=0;i<14;i++){const a=s-i*.08;if(p>.4)titik(x+Math.cos(a)*62,y+Math.sin(a)*62,6,i<5?'#fff':warna)}}
    else if(j==='tuang'||j==='ledak'){const X=x-160*q,Y=y-20-Math.sin(p*3.14)*150;gbr(g,c,X,Y,60,p*9);for(let i=1;i<9;i++)titik(X-i*9*q,Y+i*i,5,warna)}
    else if(j==='sihir'){gbr(g,c,x,y-105+p*20,64,Math.sin(kini/150)*.15);for(let i=0;i<40;i++){const a=i*.5+kini/200,d=(1-(p+i/40)%1)*90;titik(x+Math.cos(a)*d,y+Math.sin(a)*d,5,i%3?warna:'#fff')}}
    else if(j==='hantam'){gbr(g,c,x,y-70-220*(1-p*p*p),76);if(p>.85)for(let i=-6;i<7;i++)titik(x+i*16,y+44-Math.abs(i)*2,7,warna)}
    else if(j==='bakar'){gbr(g,c,x+120*q+20,y-80*q,64);for(let i=0;i<24;i++){const f=(kini/500+i/24)%1;titik(x+Math.sin(i*7)*36*(1-f),y+40-f*110*p,6,i%2?'#ff5a1f':'#ffd447')}}
    else if(j==='petir'){if(p>.35&&(kini/70|0)%2)for(let i=1;i<5;i++)gbr(g,c,x,y-i*55,70)}
    else gbr(g,c,x-140*q*q-18,y+8,60,p>.75?(p-.75)*6:0);return}
  const s=(n-.6)/.4;g.globalAlpha=1-s;
  for(let i=0;i<60;i++){const a=i*2.4,d=s*(60+i*37%150);titik(x+Math.cos(a)*d,y+Math.sin(a)*d+s*s*90,8,i%2?warna:'#fff6d5')}
  for(let i=0;i<8;i++){const a=i*.785,d=s*170;gbr(g,i%2?c:'permata',x+Math.cos(a)*d,y+Math.sin(a)*d+s*s*120,30,s*5)}
  g.globalAlpha=1;
}
new MutationObserver(a=>a.forEach(m=>{const e=m.target,ada=e.classList.contains('kabur');
  if((m.oldValue||'').split(' ').includes('kabur')&&!ada&&!e.dataset.antre&&!diam&&!pernahBuka.includes(nomor(e))){e.dataset.antre='1';antre.add(e);lihat.observe(e);bunyi('buka',900)}
})).observe(document.body,{subtree:true,attributes:true,attributeOldValue:true,attributeFilter:['class']});
document.querySelectorAll('.kabur').forEach(e=>dulu.set(e,true));
let kunciLama=[];try{kunciLama=JSON.parse(localStorage.getItem('terkunci'))||[]}catch(e){}
const semuaNomor=document.querySelectorAll('main>section,#proyek li,#proyek figure,.stats');
if(!diam)semuaNomor.forEach(e=>{const n=nomor(e);if(kunciLama.includes(n)&&!e.classList.contains('kabur')&&!pernahBuka.includes(n)&&!e.dataset.antre){e.dataset.antre='1';antre.add(e);lihat.observe(e)}});
try{localStorage.setItem('terkunci',JSON.stringify([...new Set([...kunciLama,...[...document.querySelectorAll('.kabur')].map(nomor)])]))}catch(e){}
// bila sudah terbuka sebelum diamati
new MutationObserver(()=>document.querySelectorAll('.kabur').forEach(e=>dulu.set(e,true))).observe(document.querySelector('main'),{subtree:true,childList:true});

// menu warna: kosong dulu, lalu semua pilihannya disusun dari piksel
// potret menu apa adanya: warna, gradasi, gambar, dan bayangan teks dibaca dari tampilan asli
const gambarSimpan={};
function potretMenu(t){
  const W=innerWidth,H=innerHeight,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  for(const e of t.querySelectorAll('*')){
    const tutup=e.closest('details:not([open])');if(tutup&&e!==tutup&&!e.closest('summary'))continue;
    const q=e.getBoundingClientRect(),s=getComputedStyle(e);if(!q.width||q.bottom<0||q.top>H||s.display==='none'||s.visibility==='hidden')continue;
    const x=q.left,y=q.top,w=q.width,h=q.height,p=e.tagName==='BUTTON'||e.tagName==='SUMMARY'?Math.min(14,h/3):0;
    g.save();g.beginPath();g.moveTo(x+p,y);g.lineTo(x+w,y);g.lineTo(x+w,y+h-p);g.lineTo(x+w-p,y+h);g.lineTo(x,y+h);g.lineTo(x,y+p);g.closePath();g.clip();
    const warna=e.type==='color'?e.value:s.backgroundColor;
    if(warna!=='rgba(0, 0, 0, 0)'){g.fillStyle=warna;g.fillRect(x,y,w,h)}
    const url=s.backgroundImage.match(/url\("(data:image\/svg[^"]+)"\)/);
    if(url){const im=gambarSimpan[url[1]]||(gambarSimpan[url[1]]=Object.assign(new Image(),{src:url[1]}));if(im.complete&&im.naturalWidth)g.drawImage(im,x,y,w,h)}
    else if(s.backgroundImage.startsWith('linear-gradient')){
      const m=s.backgroundImage.match(/^linear-gradient\((-?[\d.]+)deg/),sudut=(m?+m[1]:180)*Math.PI/180,dx=Math.sin(sudut),dy=-Math.cos(sudut),l=(Math.abs(w*dx)+Math.abs(h*dy))/2;
      const gr=g.createLinearGradient(x+w/2-dx*l,y+h/2-dy*l,x+w/2+dx*l,y+h/2+dy*l);
      const henti=[...s.backgroundImage.matchAll(/(rgba?\([^)]*\))(?:\s+([\d.]+)%)?/g)];
      henti.forEach((k,i)=>gr.addColorStop(Math.min(1,k[2]!==undefined?k[2]/100:i/Math.max(1,henti.length-1)),k[1]));
      g.fillStyle=gr;g.fillRect(x,y,w,h)}
    g.restore();
    const bayang=s.textShadow==='none'?[]:[...s.textShadow.matchAll(/(rgba?\([^)]*\)) (-?[\d.]+)px (-?[\d.]+)px/g)].reverse();
    for(const n of e.childNodes){if(n.nodeType!==3||!n.textContent.trim())continue;
      g.font=s.fontStyle+' '+s.fontWeight+' '+s.fontSize+' '+s.fontFamily;if('letterSpacing' in g)g.letterSpacing=s.letterSpacing==='normal'?'0px':s.letterSpacing;
      const naik=g.measureText('Hg').fontBoundingBoxAscent;
      for(const m of n.textContent.matchAll(/\S+/g)){const j=document.createRange();j.setStart(n,m.index);j.setEnd(n,m.index+m[0].length);const k=j.getBoundingClientRect();
        const kata=s.textTransform==='uppercase'?m[0].toUpperCase():m[0];
        for(const b of bayang)if(+b[2]||+b[3]){g.fillStyle=b[1];g.fillText(kata,k.left+ +b[2],k.top+naik+ +b[3])}
        g.fillStyle=s.color;g.fillText(kata,k.left,k.top+naik)}}
  }
  return c;
}
let menuSibuk=false;
function rakitMenu(t){
  let b,k;try{k=potretMenu(t);b=butiran(k,45000);siapkan(b,pilihGaya('menu',['susun','drone','pusar','meteor','ledakan','mobil','pena','solder','printer']),k.width,k.height)}catch(e){t.classList.add('siap');return}
  menuSibuk=true;const c=kanvas(100003);document.body.append(c);const awal=performance.now();bunyi('mewah');
  (function gerak(kini){const ms=kini-awal,g=ukur(c),n=Math.max(0,Math.min(1,ms/2200));if(ms>2300)t.classList.add('siap');
    lukis(g,b,n,0,0,ms>2300?Math.max(0,1-(ms-2300)/350):1);tukang(g,b,n,0,0);
    if(ms<2650&&!t.hidden)requestAnimationFrame(gerak);else{c.remove();menuSibuk=false}})(awal);
}
if(!diam)setInterval(()=>{const t=document.getElementById('tema');if(!t)return;
  if(t.hidden){t.classList.remove('siap');return}
  if(!menuSibuk&&!t.classList.contains('siap')&&!document.getElementById('sambutan')&&t.contains(document.elementFromPoint(innerWidth/2,innerHeight/2)))rakitMenu(t)},60);// ====== lewati satu bagian atau semua, dua-duanya minta konfirmasi ======
const simpan=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let satuan=[];try{satuan=JSON.parse(localStorage.getItem('lewatiSatu'))||[]}catch(e){}
const bukaSatu=e=>{e.classList.remove('kabur');e.querySelector(':scope>.pesan')?.remove()};
const pakaiSatuan=()=>document.querySelectorAll('.kabur').forEach(e=>{if(satuan.includes(nomor(e)))bukaSatu(e)});
const lupakan=daftar=>{pernahBuka=pernahBuka.filter(n=>!daftar.includes(n));simpan('gembokBuka2',pernahBuka)};
const tombol=()=>document.querySelectorAll('.kabur>.pesan').forEach(p=>{if(p.querySelector('.satu'))return;
  p.querySelectorAll('.lewati').forEach(a=>a.remove());
  p.insertAdjacentHTML('beforeend','<a class="lewati satu" href="#">Lewati bagian ini saja</a><a class="lewati semua" href="#">Lewati semua</a>')});
new MutationObserver(()=>{pakaiSatuan();tombol()}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
setTimeout(()=>{pakaiSatuan();tombol()},0);
function tanya(teks,ya){const d=document.createElement('dialog');d.className='tanyaGame';
  d.innerHTML='<h2>Yakin mau lewati gamenya?</h2><p></p><a href="pcb.html">Oke, aku main dulu</a><button type="button">Ya, lewati</button>';
  d.querySelector('p').textContent=teks;d.querySelector('button').onclick=()=>{d.close();ya()};d.onclose=()=>d.remove();document.body.append(d);d.showModal();bunyi('gembok')}
addEventListener('click',ev=>{
  if(ev.target.closest('button,a')?.textContent.includes('Ulang')){try{localStorage.removeItem('lewatiSatu');localStorage.removeItem('gembokBuka2');localStorage.removeItem('terkunci')}catch(e){}}
  const a=ev.target.closest('.lewati');if(!a)return;ev.preventDefault();ev.stopImmediatePropagation();
  const el=a.closest('.kabur');
  if(a.classList.contains('semua'))tanya('Game ini sengaja dibuat biar kamu kenal Ihsan dengan cara yang lebih seru. Kalau dilewati, semua info langsung kebuka.',()=>{lupakan([...document.querySelectorAll('.kabur')].map(nomor));location.hash='terbuka'});
  else tanya('Game ini sengaja dibuat biar kamu kenal Ihsan dengan cara yang lebih seru. Kalau dilewati, bagian ini langsung kebuka.',()=>{const ikut=[el];if(el.matches('#proyek li:nth-child(2)')){const f=document.querySelector('#proyek figure');f&&ikut.push(f)}
    const n=ikut.map(nomor);lupakan(n);satuan.push(...n);simpan('lewatiSatu',satuan);ikut.forEach(bukaSatu)});
},true);

// ====== satu putaran gambar untuk semuanya ======
(function putar(kini){
  requestAnimationFrame(putar);tempel();const g=ukur(layar),tema=document.getElementById('tema');if(tema&&!tema.hidden)return;
  if(!diam)document.querySelectorAll('.kabur').forEach(e=>brankas(g,e,kini));
  antre.forEach(e=>{if(!tugas.some(k=>k.cara&&k.el===e)){const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)gbr(g,'gembok',r.left+r.width/2,Math.max(r.top+70,Math.min(r.bottom-70,innerHeight/2)),90)}});
  for(let i=tugas.length-1;i>=0;i--){const k=tugas[i],n=(kini-k.awal)/k.lama;
    if(k.cara){if(n>=1){tugas.splice(i,1);beres(k.el)}else bukaGembok(g,k,n,kini);continue}
    if(k.pecah){if(n>=1){tugas.splice(i,1);continue}const s=(kini-k.awal)/1000;for(const p of k.pecah){g.globalAlpha=Math.max(0,1-n);g.fillStyle=(p.s|0)%2?aksen():'#fff6d5';g.fillRect(p.x+p.vx*s,p.y+p.vy*s+420*s*s,p.s,p.s)}g.globalAlpha=1}
    else{const r=(k.tetap||k.el).getBoundingClientRect(),ms=kini-k.awal,TAHAN=300,SAPU=800;
      if(ms<k.lama){lukis(g,k.b,Math.min(1,ms/k.lama),r.left,r.top,1,0,Math.max(0,Math.min(1,(ms-k.lama)/TAHAN)));tukang(g,k.b,ms/k.lama,r.left,r.top)}
      else{const v=Math.min(1,(ms-k.lama)/450);
        if(!k.disapu){k.disapu=true;k.buka();bunyi('sinar',500)}
        if(v<1)lukis(g,k.b,1,r.left,r.top,1-v);else{k.selesai();tugas.splice(i,1)}}}
  }
})(performance.now());

// ====== 6. Setelah pilih warna: ledakan warna, foto tersusun, ajakan layar penuh ======
const hero=document.querySelector('.hero');
function fotoSusun(){
  const im=hero.querySelector('.slides img');if(diam||!im.complete||scrollY>innerHeight*.4){lanjut();return}
  const semua=[...hero.querySelectorAll('.slides img')];semua.forEach((x,i)=>{x.style.animation='none';x.style.opacity=i?0:1});
  const kotak=hero.getBoundingClientRect(),c=document.createElement('canvas');c.width=Math.round(kotak.width);c.height=Math.round(kotak.height);
  const pulih=()=>semua.forEach((x,i)=>{x.style.animation='';x.style.opacity='';x.style.animationDelay=(i*4-.96)+'s'});
  let b;try{gambarPersis(c.getContext('2d'),im,getComputedStyle(im),0,0,c.width,c.height);b=butiran(c,32000)}catch(e){pulih();lanjut();return}
  const nama=pilihGaya('foto',SEMUA);siapkan(b,nama,c.width,c.height);
  const gelap=document.createElement('div');gelap.style.cssText='position:absolute;inset:0;background:#07070c;z-index:1';hero.querySelector('.slides').append(gelap);
  const mode=pilihGaya('sapufoto',['sinar','hapus']);
  tugas.push({tetap:hero,b,mode,awal:performance.now(),lama:3400,
    buka:()=>{gelap.style.display='none'},selesai:()=>{gelap.remove();pulih();setTimeout(lanjut,500)}});
  bunyi(BANGUN[nama]?BANGUN[nama].bunyi:'rakit');
}
function lanjut(){
  let pernah=false;try{pernah=sessionStorage.getItem('ajakPenuh')==='1'}catch(e){}
  if(pernah||!document.fullscreenEnabled||document.fullscreenElement){amatiSemua();return}
  const d=document.createElement('div');d.id='layarAjak';
  d.innerHTML='<div role="dialog" aria-label="Layar penuh"><svg viewBox="0 0 24 24"><rect style="--x:-2px;--y:-2px" x="3" y="3" width="7" height="3"/><rect style="--x:-2px;--y:-2px" x="3" y="6" width="3" height="4"/><rect style="--x:2px;--y:-2px" x="14" y="3" width="7" height="3"/><rect style="--x:2px;--y:-2px" x="18" y="6" width="3" height="4"/><rect style="--x:-2px;--y:2px" x="3" y="18" width="7" height="3"/><rect style="--x:-2px;--y:2px" x="3" y="14" width="3" height="4"/><rect style="--x:2px;--y:2px" x="14" y="18" width="7" height="3"/><rect style="--x:2px;--y:2px" x="18" y="14" width="3" height="4"/></svg><p>Biar pengalamannya lebih seru, buka dalam layar penuh ya.</p><button type="button">Masuk layar penuh</button><button type="button">Nanti saja</button></div>';
  document.body.append(d);bunyi('layar');
  d.querySelectorAll('button').forEach((t,i)=>t.onclick=()=>{if(!i)document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});try{sessionStorage.setItem('ajakPenuh','1')}catch(e){}d.remove();setTimeout(amatiSemua,300)});
}
const tema=document.getElementById('tema');
const pecahWarna=()=>{if(diam)return;const W=innerWidth,H=innerHeight,b=Array.from({length:1600},()=>{const s=R(0,6.28),v=R(40,720);return{x:W/2,y:H/2,vx:Math.cos(s)*v,vy:Math.sin(s)*v-150,s:R(2,7)}});tugas.push({pecah:b,awal:performance.now(),lama:1200})};
if(tema){let tutup=tema.hidden;new MutationObserver(()=>{if(tema.hidden===tutup)return;tutup=tema.hidden;if(tutup){pecahWarna();setTimeout(fotoSusun,250)}}).observe(tema,{attributes:true,attributeFilter:['hidden']});
  if(tutup)setTimeout(amatiSemua,400)}else setTimeout(amatiSemua,400);
});
})();
