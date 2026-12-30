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
    const gambar=kini=>{
      const t=kini-mulai,W=asal.width,H=asal.height;
      if(lapis.width!==W||lapis.height!==H){lapis.width=W;lapis.height=H}
      Object.assign(lapis.style,{left:asal.offsetLeft+'px',top:asal.offsetTop+'px',width:asal.offsetWidth+'px',height:asal.offsetHeight+'px',borderRadius:getComputedStyle(asal).borderRadius});
      g.clearRect(0,0,W,H);
      let latar='#160608';
      if(baca){const d=baca.getImageData(W*.02|0,H*.55|0,1,1).data;if(d[3])latar='rgb('+d[0]+','+d[1]+','+d[2]+')'}
      g.fillStyle=latar;g.fillRect(0,0,W*.473,H);
      // 1) Ihsan geser ke kiri dan mengecil sedikit, tetap bergerak seperti aslinya
      const n=halus(t/900),skala=1-.26*n,lebar=W*.37*skala,tinggi=H*.95*skala;
      g.drawImage(asal,W*.07,H*.05,W*.37,H*.95,W*(.07-.065*n),H-tinggi,lebar,tinggi);
      // 2) titik LED Mentari terbang berputar lalu menyusun diri dari bawah
      const sel=Math.min(W*.2/foto.w,H*.8/foto.h),kiri=W*.27,atas=H-foto.h*sel;
      for(const d of titik){
        const m=halus((t-600-d.tunda)/1100);if(!m)continue;
        const sisa=1-m,putar=sisa*4,c=Math.cos(putar),sn=Math.sin(putar),r=sisa*W*.35;
        g.globalAlpha=Math.min(1,m*3);g.fillStyle=d.c;
        g.fillRect(kiri+d.x*sel+(d.ax*c-d.ay*sn)*r,atas+d.y*sel+(d.ax*sn+d.ay*c)*r,sel*.82,sel*.82);
      }
      // 3) hati kecil naik di antara mereka
      if(t>2800&&!diam){
        g.fillStyle='#ff8fb3';
        for(let i=0;i<4;i++){
          const fase=((t-2800)/2600+i/4)%1,hx=W*.265+Math.sin(fase*7+i*2)*W*.018,hy=H*(.55-.5*fase),z=W*.004;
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
