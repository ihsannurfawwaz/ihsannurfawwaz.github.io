// Panel LED RGB 128x64 dengan 6 tema jam. Pasang di elemen [data-layar]
document.querySelectorAll('[data-layar]').forEach(wadah=>{
  const L=128,T=64,S=6, k=document.createElement('canvas'), c=k.getContext('2d'), v=document.createElement('canvas'), x=v.getContext('2d');
  k.width=L;k.height=T;v.width=L*S;v.height=T*S;v.style.cssText='width:100%;max-width:768px;display:block;margin:auto;background:#000;border:8px solid #1b1b22;border-radius:14px;box-shadow:0 0 34px #05d9e866';
  // kisi titik digambar sekali saja supaya ringan di HP
  const kisi=document.createElement('canvas');kisi.width=v.width;kisi.height=v.height;const g=kisi.getContext('2d');
  g.fillStyle='#000';g.fillRect(0,0,v.width,v.height);g.globalCompositeOperation='destination-out';
  for(let i=0;i<L;i++)for(let j=0;j<T;j++){g.beginPath();g.arc(i*S+S/2,j*S+S/2,S*.42,0,7);g.fill()}
  const F={0:'3E5149453E',1:'00427F4000',2:'4261514946',3:'2141454B31',4:'1814127F10',5:'2745454539',6:'3C4A494930',7:'0171090503',8:'3649494936',9:'064949291E'};
  const angka=(teks,y,skala,warna)=>{const lebar=[...teks].reduce((a,h)=>a+(h===':'?3:6)*skala,-skala);let px=(L-lebar)/2|0;
    for(const h of teks){if(h===':'){if(new Date().getMilliseconds()<600){c.fillStyle=warna(px);c.fillRect(px,y+skala*2,skala,skala);c.fillRect(px,y+skala*4,skala,skala)}px+=3*skala;continue}
      F[h].match(/../g).forEach((b,i)=>{for(let r=0;r<7;r++)if(parseInt(b,16)>>r&1){c.fillStyle='#000';c.fillRect(px+i*skala+1,y+r*skala+1,skala,skala);c.fillStyle=warna(px+i*skala);c.fillRect(px+i*skala,y+r*skala,skala,skala)}});px+=6*skala}};
  const acak=n=>{const a=Math.sin(n*91.7)*4375.5;return a-Math.floor(a)};
  const kotak=(a,b,w,h,f)=>{c.fillStyle=f;c.fillRect(a|0,b|0,w,h)};
  const TEMA={
    Cyberpunk:(t,jam)=>{for(let i=0;i<9;i++){const y=40+((i*3+t*9)%24)**2/24;kotak(0,y,L,1,'#7b1a66')}for(let i=-8;i<=8;i++){c.strokeStyle='#4a1470';c.beginPath();c.moveTo(64+i*3,40);c.lineTo(64+i*18,64);c.stroke()}
      const gl=t%3<.15?2:0;angka(jam,9+gl,4,p=>p<64?'#ff2a6d':'#05d9e8');if(gl)kotak(0,acak(t|0)*40,L,1,'#f9f002')},
    Matrix:(t,jam)=>{for(let i=0;i<L;i+=3){const y=(t*(14+acak(i)*30)+acak(i+1)*90)%96;for(let j=0;j<12;j++)kotak(i,y-j*3,2,2,`rgb(0,${255-j*21},${70-j*5})`)}kotak(14,14,100,36,'#000c');angka(jam,18,4,()=>'#b6ffcb')},
    Antariksa:(t,jam)=>{for(let i=0;i<90;i++){const d=(acak(i)+t*.25)%1,s=acak(i+9)*6.28,r=d*d*80;kotak(64+Math.cos(s)*r,32+Math.sin(s)*r,d>.7?2:1,1,d>.5?'#fff':'#557')}angka(jam,18,4,()=>'#ffd166')},
    Samudra:(t,jam)=>{for(let i=0;i<L;i++){[['#023e8a',44,5,1],['#0077b6',50,4,1.6],['#48cae4',57,3,2.3]].forEach(([w,d,a,s])=>kotak(i,d+Math.sin(i/11+t*s)*a,1,30,w))}for(let i=0;i<10;i++)kotak(acak(i)*L,64-(t*8+acak(i+3)*40)%40,2,2,'#caf0f8');angka(jam,8,4,()=>'#e0fbfc')},
    Orbit:(t,jam,d)=>{[[30,d.getSeconds()+d.getMilliseconds()/1000,'#ff2a6d'],[26,d.getMinutes(),'#05d9e8'],[22,d.getHours()%12*5,'#f9f002']].forEach(([r,n,w])=>{for(let a=0;a<=n;a+=.5){const s=a/60*6.283-1.57;kotak(64+Math.cos(s)*r*1.9,32+Math.sin(s)*r,2,2,w)}});angka(jam,25,2,()=>'#fff')},
    Plasma:(t,jam)=>{for(let i=0;i<L;i+=2)for(let j=0;j<T;j+=2){const h=(Math.sin(i/17+t)+Math.sin(j/11-t*1.3)+Math.sin((i+j)/23+t*.6))*60+t*25;kotak(i,j,2,2,`hsl(${h},90%,32%)`)}angka(jam,18,4,()=>'#fff')}
  };
  const nama=Object.keys(TEMA);let pilih=0,otomatis=true,ganti=Date.now();
  const menu=document.createElement('div');menu.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0';
  const tandai=()=>[...menu.children].forEach((b,i)=>{b.style.background=i===pilih?'#05d9e8':'#111';b.style.color=i===pilih?'#000':'#fff'});
  nama.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.style.cssText='font:700 13px system-ui;padding:8px 12px;border:2px solid #05d9e8;border-radius:8px;cursor:pointer';b.onclick=()=>{pilih=i;otomatis=false;tandai()};menu.append(b)});
  wadah.append(v,menu);tandai();
  let terlihat=true;new IntersectionObserver(e=>terlihat=e[0].isIntersecting).observe(v);
  setInterval(()=>{
    if(!terlihat)return;const d=new Date();
    if(otomatis&&Date.now()-ganti>8000){ganti=Date.now();pilih=(pilih+1)%nama.length;tandai()}
    kotak(0,0,L,T,'#000');TEMA[nama[pilih]](Date.now()/1000%3600,String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),d);
    x.imageSmoothingEnabled=false;x.drawImage(k,0,0,v.width,v.height);x.drawImage(kisi,0,0);
  },66);
});
