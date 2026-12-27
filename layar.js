// Layar TFT sentuh 800x480 (konsep): potret partikel, jam neon, analog, dan kanvas gambar
document.querySelectorAll('[data-layar]').forEach(wadah=>{
  const W=800,H=480,v=document.createElement('canvas'),c=v.getContext('2d');v.width=W;v.height=H;
  v.style.cssText='width:100%;max-width:800px;display:block;margin:auto;background:#04040f;border:12px solid #15151c;border-radius:22px;box-shadow:0 0 40px #05d9e877,0 0 0 2px #444';
  const menu=document.createElement('div');menu.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0';
  const kanvas=document.createElement('canvas');kanvas.width=W;kanvas.height=H;const k=kanvas.getContext('2d');k.lineCap='round';k.lineWidth=7;
  const WAJAH=['Potret Drone','Neon','Analog','Gambar Sendiri'];let pilih=0,sentuh=null,titik=[],mulai=Date.now();
  // foto diubah jadi ribuan titik cahaya
  const foto=new Image();
  foto.onload=()=>{try{
    const w=110,h=160,s=document.createElement('canvas');s.width=w;s.height=h;const x=s.getContext('2d');
    x.drawImage(foto,foto.width*.29,foto.height*.07,foto.width*.38,foto.height*.43,0,0,w,h);
    const p=x.getImageData(0,0,w,h).data,at=(i,j)=>(Math.min(h-1,Math.max(0,j))*w+Math.min(w-1,Math.max(0,i)))*4,L=(i,j)=>{const o=at(i,j);return(p[o]*3+p[o+1]*6+p[o+2])/10};
    for(let j=1;j<h-1;j++){const bg=[0,1,2].map(n=>[0,1,2,107,108,109].reduce((a,i)=>a+p[at(i,j)+n],0)/6),bl=(bg[0]*3+bg[1]*6+bg[2])/10;
      for(let i=1;i<w-1;i++){const o=at(i,j),rgb=[p[o],p[o+1],p[o+2]],l=L(i,j);
        if(rgb.reduce((a,u,n)=>a+Math.abs(u-bg[n]),0)<52||(Math.max(...rgb)-Math.min(...rgb)<18&&l>bl-45&&l<bl+25))continue;
        let m=0;for(const a of[-3,0,3])for(const b of[-3,0,3])m+=L(i+a,j+b);
        const e=Math.abs(L(i+1,j)-L(i-1,j))+Math.abs(L(i,j+1)-L(i,j-1)),n=l/255,a=Math.min(1,Math.max(.08,.08+n*.75+(n-m/9/255)*3.2+e/300)),t=j/h;
        titik.push({tx:30+i*3,ty:j*3,x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,w:`rgb(${(60+190*t)*a|0},${(240-170*t)*a|0},${255*a|0})`})}}
  }catch(e){}};
  foto.src='img/ihsan-nur-fawwaz-memakai-almamater-unj.jpg';
  const teks=(t,x,y,ukuran,warna,pendar=18)=>{c.font=`800 ${ukuran}px Archivo,system-ui,sans-serif`;c.textAlign='center';c.shadowColor=warna;c.shadowBlur=pendar;c.fillStyle=warna;c.fillText(t,x,y);c.shadowBlur=0};
  const info=()=>{const d=new Date(),dua=n=>String(n).padStart(2,'0');return{d,jam:dua(d.getHours())+':'+dua(d.getMinutes()),detik:dua(d.getSeconds()),tgl:d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}};
  const gambar=[
    ()=>{const{jam,detik,tgl}=info(),umur=(Date.now()-mulai)%14000;
      // tiap 14 detik titik-titik berhamburan lalu menyusun diri lagi
      for(const t of titik){const bubar=umur>13000;t.vx=(t.vx+(bubar?(Math.random()-.5)*5:(t.tx-t.x)*.035))*.82;t.vy=(t.vy+(bubar?(Math.random()-.5)*5:(t.ty-t.y)*.035))*.82;
        if(sentuh){const dx=t.x-sentuh.x,dy=t.y-sentuh.y,j=dx*dx+dy*dy;if(j<4900){const f=(4900-j)/4900*7/(Math.sqrt(j)||1);t.vx+=dx*f;t.vy+=dy*f}}
        t.x+=t.vx;t.y+=t.vy;c.fillStyle=t.w;c.fillRect(t.x,t.y,2.5,2.5)}
      teks(jam,590,215,120,'#05d9e8');teks(detik,590,285,56,'#ff2a6d');teks(tgl,590,335,21,'#fff',6);teks('IHSAN NUR FAWWAZ',590,400,28,'#f9f002',10)},
    ()=>{const{jam,detik,tgl}=info(),t=Date.now()/1000;
      c.strokeStyle='#7b1a8a';c.lineWidth=2;for(let i=0;i<10;i++){const y=290+((i*19+t*40)%190)**1.6/22;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
      for(let i=-9;i<=9;i++){c.beginPath();c.moveTo(400+i*24,290);c.lineTo(400+i*140,H);c.stroke()}
      const g=t%4<.12?7:0;teks(jam,400-g,235,210,'#ff2a6d',30);teks(jam,400+g,232,210,'#05d9e8cc',30);teks(detik,400,70,50,'#f9f002');teks(tgl,400,440,28,'#fff')},
    ()=>{const{d,tgl}=info(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60;
      for(let i=0;i<60;i++){const a=i/60*6.283;c.fillStyle=i<=s?'#05d9e8':'#223';c.beginPath();c.arc(400+Math.sin(a)*195,230-Math.cos(a)*195,i%5?3:7,0,7);c.fill()}
      [[(d.getHours()%12+m/60)/12,100,14,'#ff2a6d'],[m/60,150,9,'#b967ff'],[s/60,180,3,'#f9f002']].forEach(([f,r,l,w])=>{const a=f*6.283;c.strokeStyle=c.shadowColor=w;c.shadowBlur=16;c.lineWidth=l;c.lineCap='round';c.beginPath();c.moveTo(400,230);c.lineTo(400+Math.sin(a)*r,230-Math.cos(a)*r);c.stroke();c.shadowBlur=0});teks(tgl,400,468,22,'#fff',4)},
    ()=>{c.drawImage(kanvas,0,0);const{jam}=info();teks(jam,690,70,56,'#05d9e8');teks('Gambar dengan jarimu',400,460,20,'#888',0)}
  ];
  const posisi=e=>{const r=v.getBoundingClientRect();return{x:(e.clientX-r.left-12)*W/(r.width-24),y:(e.clientY-r.top-12)*H/(r.height-24)}};
  v.onpointerdown=e=>{v.setPointerCapture(e.pointerId);sentuh=posisi(e)};
  v.onpointermove=e=>{if(!sentuh)return;const p=posisi(e);if(pilih===3){k.strokeStyle=k.shadowColor=`hsl(${Date.now()/8%360},100%,62%)`;k.shadowBlur=14;k.beginPath();k.moveTo(sentuh.x,sentuh.y);k.lineTo(p.x,p.y);k.stroke()}sentuh=p};
  v.onpointerup=v.onpointercancel=()=>sentuh=null;
  const tandai=()=>{[...menu.children].forEach((b,i)=>{b.style.background=i===pilih?'#05d9e8':'#111';b.style.color=i===pilih?'#000':'#fff'});v.style.touchAction=pilih===1||pilih===2?'auto':'none'};
  WAJAH.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.style.cssText='font:700 13px system-ui;padding:9px 12px;border:2px solid #05d9e8;border-radius:8px;cursor:pointer';
    b.onclick=()=>{if(i===3&&pilih===3)k.clearRect(0,0,W,H);pilih=i;mulai=Date.now();tandai()};menu.append(b)});
  wadah.append(v,menu);tandai();
  let terlihat=true;new IntersectionObserver(e=>terlihat=e[0].isIntersecting).observe(v);
  const putar=()=>{if(terlihat){c.fillStyle='#04040f';c.fillRect(0,0,W,H);gambar[pilih]()}requestAnimationFrame(putar)};putar();
});
