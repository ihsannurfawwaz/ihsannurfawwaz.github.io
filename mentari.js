// Menu Mentari: kata kunci benar -> Ihsan bergeser, Mentari muncul di layar jam
addEventListener('DOMContentLoaded',()=>{
  const tempat=document.querySelector('[data-layar]');if(!tempat)return;
  const data=document.createElement('script');data.src='mentari-data.js';document.head.append(data);
  const w=document.createElement('div');w.id='mentari';
  w.innerHTML='<style>#mentari{align-self:center;width:min(360px,100%)}#mentari button,#mentari input{font:800 1rem Archivo,system-ui,sans-serif;padding:12px;border:2px solid #ff8fb3;background:#21131d;color:#fff;box-sizing:border-box;width:100%;margin-top:8px;cursor:pointer}#mentari form button{background:#ff8fb3;color:#20000d}#mentari [hidden]{display:none}</style>'
   +'<button type="button" class="buka">Mentari</button><form hidden><input type="password" placeholder="Masukkan kata kunci" aria-label="Kata kunci" autocapitalize="off" autocomplete="off"><button>Buka</button></form><p role="status"></p>';
  tempat.after(w);
  const tombol=w.querySelector('.buka'),f=w.querySelector('form'),k=f.querySelector('input'),s=w.querySelector('p');
  let lapis=null,raf=0;
  const tutup=()=>{cancelAnimationFrame(raf);if(lapis)lapis.remove();lapis=null};
  const u=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
  const halus=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};

  function tampil(foto){
    const asal=tempat.querySelector('canvas');
    if(!asal){s.textContent='Layar jam belum ketemu.';return}
    tutup();
    lapis=document.createElement('canvas');
    lapis.setAttribute('aria-label','Ihsan dan Mentari');
    lapis.style.cssText='position:absolute;pointer-events:none;z-index:2';
    if(getComputedStyle(asal.parentNode).position==='static')asal.parentNode.style.position='relative';
    asal.after(lapis);
    const g=lapis.getContext('2d'),baca=asal.getContext('2d'),p=u(foto.p),titik=[];
    for(let y=0;y<foto.h;y++)for(let x=0;x<foto.w;x++){
      const i=(y*foto.w+x)*4;if(p[i+3]<128)continue;
      const a=Math.random()*6.283;
      titik.push({x,y,c:'rgb('+p[i]+','+p[i+1]+','+p[i+2]+')',ax:Math.cos(a),ay:Math.sin(a),tunda:(1-y/foto.h)*900+Math.random()*350});
    }
    const diam=matchMedia('(prefers-reduced-motion: reduce)').matches,mulai=performance.now()-(diam?9000:0);
    const ih=document.createElement('canvas'),q=ih.getContext('2d');
    let kotak=null,ubin=[];
    // gerak yang sama untuk dua orang: terbang berputar lalu menyusun dari bawah
    const terbang=(t,tunda,ax,ay,W)=>{const m=halus((t-200-tunda)/1100),sisa=1-m,c=Math.cos(sisa*4),n=Math.sin(sisa*4),r=sisa*W*.35;return{m,dx:(ax*c-ay*n)*r,dy:(ax*n+ay*c)*r}};
    const gambar=kini=>{
      const t=kini-mulai,W=asal.width,H=asal.height;
      if(lapis.width!==W||lapis.height!==H){lapis.width=W;lapis.height=H;kotak=null}
      Object.assign(lapis.style,{left:asal.offsetLeft+'px',top:asal.offsetTop+'px',width:asal.offsetWidth+'px',height:asal.offsetHeight+'px',borderRadius:getComputedStyle(asal).borderRadius});
      g.clearRect(0,0,W,H);
      // pisahkan Ihsan dari latar: piksel yang rona warnanya beda dari latar
      const x0=W*.055|0,y0=H*.04|0,lw=(W*.45|0)-x0,lh=H-y0;
      const latar=baca.getImageData(W*.02|0,H*.55|0,1,1).data,jl=latar[0]+latar[1]+latar[2]||1;
      const lubang=baca.getImageData(x0,y0,lw,lh),orang=new ImageData(lw,lh),A=lubang.data,B=orang.data;
      let kiriX=lw,kananX=0,atasY=lh;
      for(let i=0;i<A.length;i+=4){
        const r=A[i],gr=A[i+1],bl=A[i+2],j=r+gr+bl;
        if(Math.max(r,gr,bl)<14||Math.hypot(r/j-latar[0]/jl,gr/j-latar[1]/jl,bl/j-latar[2]/jl)<.14)continue;
        B[i]=r;B[i+1]=gr;B[i+2]=bl;B[i+3]=255;
        A[i]=latar[0];A[i+1]=latar[1];A[i+2]=latar[2];
        if(!kotak&&Math.max(r,gr,bl)>70){const x=(i/4)%lw,y=i/4/lw|0;kiriX=Math.min(kiriX,x);kananX=Math.max(kananX,x);atasY=Math.min(atasY,y)}
      }
      g.putImageData(lubang,x0,y0);
      if(ih.width!==lw||ih.height!==lh){ih.width=lw;ih.height=lh}
      q.putImageData(orang,0,0);
      if(!kotak){
        if(kananX<=kiriX){raf=requestAnimationFrame(gambar);return}
        kotak={x:kiriX,y:atasY,w:kananX-kiriX+1,h:lh-atasY};ubin=[];
        const z=Math.max(4,W/110);
        for(let y=0;y<kotak.h;y+=z)for(let x=0;x<kotak.w;x+=z){const a=Math.random()*6.283;ubin.push({x,y,z,ax:Math.cos(a),ay:Math.sin(a),tunda:(1-y/kotak.h)*900+Math.random()*350})}
      }
      // tinggi keduanya disamakan
      const tinggi=Math.min(H*.75,W*.23*kotak.h/kotak.w,W*.23*foto.h/foto.w);
      const k1=tinggi/kotak.h,sel=tinggi/foto.h,cx1=W*.125,cx2=W*.355,atas=H-tinggi;
      // 1) Ihsan
      for(const d of ubin){
        const v=terbang(t,d.tunda,d.ax,d.ay,W);if(!v.m)continue;
        g.globalAlpha=Math.min(1,v.m*3);
        g.drawImage(ih,kotak.x+d.x,kotak.y+d.y,d.z,d.z,cx1-kotak.w*k1/2+d.x*k1+v.dx,atas+d.y*k1+v.dy,d.z*k1+.5,d.z*k1+.5);
      }
      // 2) Mentari
      for(const d of titik){
        const v=terbang(t,d.tunda,d.ax,d.ay,W);if(!v.m)continue;
        g.globalAlpha=Math.min(1,v.m*3);g.fillStyle=d.c;
        g.fillRect(cx2-foto.w*sel/2+d.x*sel+v.dx,atas+d.y*sel+v.dy,sel*.82,sel*.82);
      }
      // 3) hati kecil naik di antara mereka
      if(t>2800&&!diam){
        g.fillStyle='#ff8fb3';
        for(let i=0;i<4;i++){
          const fase=((t-2800)/2600+i/4)%1,hx=W*.24+Math.sin(fase*7+i*2)*W*.018,hy=H*(.55-.5*fase),z=W*.004;
          g.globalAlpha=Math.sin(fase*3.14);
          ['01010','11111','11111','01110','00100'].forEach((b,y)=>[...b].forEach((v,x)=>{if(v==='1')g.fillRect(hx+x*z,hy+y*z,z*.85,z*.85)}));
        }
      }
      g.globalAlpha=1;raf=requestAnimationFrame(gambar);
    };
    raf=requestAnimationFrame(gambar);
    asal.scrollIntoView({block:'center',behavior:'smooth'});
  }

  // ditekan lagi = tutup dan terkunci kembali
  const tekan=()=>{const buka=f.hidden&&!lapis;tutup();f.hidden=!buka;k.value='';s.textContent='';if(buka)k.focus({preventScroll:false})};
  tombol.onclick=tekan;

  // Mentari jadi menu kelima; menu lain menutupnya
  const gabung=()=>{
    const contoh=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Gambar Sendiri'&&!b.closest('#tema,#mentari'));
    if(!contoh)return false;
    const menu=contoh.parentNode,m=contoh.cloneNode(true);
    [...m.attributes].forEach(x=>{if(x.name==='id'||x.name==='aria-pressed'||x.name.startsWith('data-'))m.removeAttribute(x.name)});
    m.classList.remove('on','aktif','active');
    const jalan=document.createTreeWalker(m,4);let n;while(n=jalan.nextNode())if(n.textContent.includes('Gambar'))n.textContent='Mentari';
    const ikon=m.querySelector('svg');
    if(ikon){ikon.setAttribute('viewBox','0 0 24 24');ikon.innerHTML='<path fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" d="M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20z"/>'}
    [...menu.children].forEach(b=>b.addEventListener('click',()=>{tutup();f.hidden=true;s.textContent=''}));
    m.addEventListener('click',e=>{
      e.stopPropagation();
      if(f.hidden&&!lapis){const potret=[...menu.children].find(b=>b.textContent.trim()==='Potret');if(potret)potret.click()}
      tekan();
    });
    menu.append(m);
    // saat Gambar Sendiri dipilih, geseran jari di layar dipakai menggambar, bukan scroll
    menu.addEventListener('click',e=>{const b=e.target.closest('button');if(b)tempat.style.touchAction=b.textContent.trim()==='Gambar Sendiri'?'none':''},true);
    if(contoh.matches('.on,.aktif,.active,[aria-pressed="true"]'))tempat.style.touchAction='none';
    if(getComputedStyle(menu).display==='grid')menu.style.gridTemplateColumns='repeat(5,minmax(0,1fr))';
    tombol.hidden=true;return true;
  };
  if(!gabung()){const amati=new MutationObserver(()=>{if(gabung())amati.disconnect()});amati.observe(document.body,{childList:true,subtree:true})}

  f.onsubmit=async e=>{e.preventDefault();
    const D=window.MENTARI_D;
    if(!D){s.textContent='File mentari-data.js belum diunggah.';return}
    if(!window.crypto||!crypto.subtle){s.textContent='Buka lewat Chrome atau alamat https.';return}
    s.textContent='Membuka...';
    try{
      const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(k.value.trim().toLowerCase()),'PBKDF2',false,['deriveKey']);
      const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:u(D.s),iterations:600000},m,{name:'AES-GCM',length:256},false,['decrypt']);
      const foto=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u(D.v)},key,u(D.x))));
      f.hidden=true;k.value='';s.textContent='';tampil(foto);
    }catch(err){s.textContent='Kata kuncinya belum tepat.'}
  };
});
