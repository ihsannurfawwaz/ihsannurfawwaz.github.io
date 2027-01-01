// Simulasi pixel-art tiap rencana proyek. Warna ikut tema (termasuk RGB dan gradasi).
(()=>{
// label|satuan|min|maks|awal|arah aktif|teks aktif|teks diam|ikon   (urutan sama dengan daftar)
const D=`Ketinggian terbang|m|0|60|0|>10|Memotret lahan|Di darat|drone
Nilai warna barang||0|100|20|>50|Dipindah ke kotak B|Dipindah ke kotak A|lengan
Posisi garis|%|0|100|50|>30|Mengikuti garis|Mencari garis|mobil
Jarak halangan|cm|0|100|10|>25|Troli berjalan|Berhenti, ada halangan|mobil
Posisi di jalur|%|0|100|0|>20|Menyemprot|Menunggu jalur|drone
Jarak ke tujuan|m|0|500|0|>15|Terbang membawa paket|Paket dilepas|drone
Jarak perabot|cm|0|60|5|>15|Menyapu|Menghindar|mobil
Panas api|%|0|100|10|>45|Memadamkan api|Mencari api|kipas
Posisi sambungan|%|0|100|0|>25|Mengelas|Siaga|lengan
Jarak pengunjung|cm|0|300|250|<120|Menyapa|Menunggu|robot
Sampah terdeteksi|%|0|100|0|>30|Mengumpulkan|Berpatroli|kapal
Produk di sensor|%|0|100|0|>50|Menyortir|Konveyor kosong|sabuk
Tombol ditekan|%|0|100|0|>50|Kontaktor ON|Kontaktor OFF|layar
Beban mesin|%|0|100|30|>80|Alarm di layar|Mesin normal|layar
Tingkat cacat|%|0|100|10|>40|Produk ditolak|Produk lolos|kamera
Beban motor|%|0|100|0|>10|Motor berputar|Motor diam|gir
Isi botol|ml|0|600|0|<500|Mengisi|Botol penuh|tetes
Suhu pemanas|°C|20|200|30|>120|Menyegel|Memanaskan|sabuk
Barcode terbaca|%|0|100|0|>50|Mengambil barang|Menunggu|sabuk
Kedalaman ukir|mm|0|5|0|>0|Mengukir|Spindle diam|gir
Getaran mesin|mm/s|0|20|3|>8|Perlu perawatan|Mesin sehat|gelombang
Berat produk|g|0|500|100|>250|Jalur berat|Jalur ringan|sabuk
Suhu oven|°C|20|300|90|<180|Pemanas ON|Pemanas OFF|api
Suhu ruang|°C|15|50|27|>33|Terlalu panas|Suhu aman|termo
Kadar gas|ppm|0|1000|100|>400|Sirene berbunyi|Udara aman|sirene
Tinggi air tandon|%|0|100|20|<90|Pompa mengisi|Tandon penuh|tetes
Daya terpakai|W|0|2000|300|>900|Boros daya|Pemakaian wajar|petir
Curah hujan|mm|0|100|0|>20|Hujan lebat|Cerah|awan
Denyut nadi|bpm|40|180|75|>110|Denyut tinggi|Denyut normal|hati
Debu PM2.5|µg|0|300|20|>75|Udara buruk|Udara baik|awan
Kekeruhan air|NTU|0|100|10|>50|Air keruh|Air jernih|tetes
Tinggi sungai|cm|0|400|100|>250|Sirene banjir|Sungai aman|sirene
Guncangan|g|0|10|0|>3|Alarm gempa|Tenang|gelombang
Kecepatan motor|km/j|0|100|0|>1|Posisi bergerak|Parkir|pin
Wajah cocok|%|0|100|0|>80|Hadir tercatat|Belum dikenali|kamera
Kelembapan tanah|%|0|100|65|<40|Pompa menyiram|Tanah cukup basah|tetes
Selisih cahaya LDR|%|0|100|0|>15|Panel berputar|Sudah searah|surya
Kecocokan kartu|%|0|100|0|>99|Pintu terbuka|Pintu terkunci|kunci
Jarak mobil|cm|0|200|150|<50|Slot terisi|Slot kosong|mobil
Cahaya ruangan|%|0|100|80|<35|Lampu menyala|Lampu mati|lampu
Suhu greenhouse|°C|15|45|26|>31|Kipas menyala|Kipas mati|kipas
Jam pakan||0|24|3|>17|Menebar pakan|Belum waktunya|ikan
Suhu kandang|°C|15|45|31|<28|Pemanas ON|Pemanas OFF|lampu
Nutrisi air|ppm|0|1500|1000|<700|Menambah nutrisi|Nutrisi cukup|tetes
Sinar matahari|%|0|100|10|>40|Mengisi baterai|Memakai baterai|surya
Tetes hujan|%|0|100|0|>25|Jemuran ditarik|Jemuran di luar|awan
Cahaya luar|%|0|100|30|>65|Tirai menutup|Tirai terbuka|tirai
Antrean kendaraan||0|50|5|>20|Hijau diperpanjang|Durasi normal|lalin
Cahaya jalan|%|0|100|80|<30|Lampu jalan ON|Lampu jalan OFF|lampu
Jarak kereta|m|0|1000|900|<400|Palang turun|Palang naik|palang
Jarak tangan|cm|0|60|50|<15|Tutup terbuka|Tutup tertutup|sampah
Jarak halangan|cm|0|200|150|<60|Tongkat bergetar|Jalan aman|gelombang
Jarak tangan|cm|0|30|25|<8|Cairan keluar|Siaga|tetes
Dorongan joystick|%|0|100|0|>15|Kursi melaju|Berhenti|kursi
Jam obat||0|24|3|>18|Waktunya minum obat|Belum waktunya|sirene`.split('\n').map(b=>b.split('|'));
const ABU='#77777f',W='#f4f4f4',K='#3a3a44',B='#2a8fd8',H='#2fbf5a',M='#ff3b30',C='#a9744a',X='#0b0b12';
let x,on,n,t,grad=[];
// k=0 berarti warna tema (abu saat tidak aktif)
const R=(a,b,w,h,k=0)=>{if(k||!on){x.fillStyle=k||ABU;x.fillRect(a|0,b|0,w|0,h|0);return}
  for(let i=0;i<w;i+=4){x.fillStyle=grad.length?grad[Math.min(grad.length-1,((a+i)/80*grad.length)|0)]:'#ffc805';x.fillRect((a+i)|0,b|0,Math.min(4,w-i)|0,h|0)}};
const O=(a,b,r,k)=>{for(let y=-r;y<=r;y++){const s=Math.sqrt(r*r-y*y)|0;R(a-s,b+y,s*2+1,1,k)}};
const L=(a,b,c,d,k,s=2)=>{const m=Math.max(Math.abs(c-a),Math.abs(d-b))|0;for(let i=0;i<=m;i++)R(a+(c-a)*i/(m||1),b+(d-b)*i/(m||1),s,s,k)};
const g=(v=1)=>on?t*v:0, ay=(v=1,s=6)=>on?Math.sin(t/s)*v:0;
const roda=(a,b)=>{O(a,b,4,K);const q=g(.5);L(a,b,a+Math.cos(q)*3,b+Math.sin(q)*3,W,1)};
const mobil=(a,b)=>{R(a,b,22,7);R(a+5,b-6,11,6);R(a+7,b-4,7,3,X);roda(a+4,b+8);roda(a+17,b+8)};
const drone=(a,b)=>{R(a,b,14,5);L(a-7,b-3,a,b+1,K);L(a+14,b+1,a+21,b-3,K);const s=on&&t%2?4:11;R(a-7-s/2,b-5,s,1,W);R(a+21-s/2,b-5,s,1,W);R(a+5,b+5,4,3,W)};
const air=(y,k=B)=>{R(0,y,80,44-y,k);for(let i=0;i<80;i+=10)R((i+g(.6))%80,y,5,1,W)};
const orang=(a,k=W)=>{O(a,18,4,k);R(a-3,23,7,9,k);R(a-3,32,2,6,k);R(a+2,32,2,6,k)};
const robot=(a,y=10)=>{R(a,y+4,16,12);R(a+3,y+8,3,3,X);R(a+10,y+8,3,3,X);R(a+7,y,2,4,W);R(a+2,y+17,12,8,K);R(a+3,y+25,3,4,K);R(a+10,y+25,3,4,K);L(a+15,y+18,a+21,y+(on?10+ay(4,2):24))};
const lengan=(a)=>{const q=on?(Math.sin(t/7)+1)/2:0,ux=30+q*28,uy=14+Math.abs(q-.5)*8;R(8,34,16,5,K);L(16,34,24,12,0,3);L(24,12,ux,uy,0,3);R(ux-2,uy+2,6,2,W);return[ux,uy]};
const sabuk=(cacat)=>{R(4,30,72,4,K);for(let i=10;i<76;i+=13){O(i,36,2,K);R(i+ay(1,1),36,1,1,W)}for(let i=0;i<3;i++){const p=(i*26+g(1.2))%70+4;R(p,22,9,8,cacat&&i==1?M:C)}};
const termo=(a)=>{R(a,6,7,28,W);O(a+3,35,5,M);R(a+2,34-n*26,3,n*26,M)};
const api=(a,b,s=1)=>{for(let i=-3;i<=3;i++){const h=(12-Math.abs(i)*3+((t+i*5)%4))*s;R(a+i*2,b-h,2,h,M);R(a+i,b-h*.5,2,h*.5,'#ff9a1f')}};
const kipas=(a,b)=>{const q=g(.9);for(let i=0;i<4;i++){const u=q+i*1.57;L(a,b,a+Math.cos(u)*9,b+Math.sin(u)*9,0,3)}O(a,b,2,W);R(a,b+10,2,38-b-10,K)};
const sirene=(a,b)=>{R(a,b+7,14,3,K);R(a+3,b,8,7,on?M:ABU);if(on&&t%8<4){R(a-7,b+2,5,2,M);R(a+16,b+2,5,2,M);R(a+6,b-7,2,5,M)}};
const hujan=(k=B)=>{for(let i=0;i<14;i++)R((i*17)%76+2,16+(i*7+(on?t*2:0))%22,1,3,k)};
const awan=(a,b)=>{O(a,b,6,W);O(a+9,b-3,8,W);O(a+18,b,6,W);R(a,b,18,7,W)};
const bohlam=(a,b)=>{if(on){x.globalAlpha=.25;O(a,b,15+ay(1,3));x.globalAlpha=1}O(a,b,9);R(a-4,b+7,9,5);R(a-3,b+12,7,5,K);R(a-4,b-5,2,4,W)};
const rumah=(a)=>{R(a,20,26,18,K);for(let i=0;i<9;i++)R(a-3+i*2,19-i,32-i*4,1,M);R(a+4,25,7,7,on?0:X);R(a+16,27,6,11,C)};
const tanaman=(a,h=12)=>{R(a-4,33,9,6,C);R(a,33-h,2,h,H);R(a-5,33-h+3,5,3,H);R(a+2,33-h,5,3,H)};
const surya=(a,m)=>{L(a-14,22+m,a+14,22-m,B,7);L(a-14,22+m,a+14,22-m,0,1);R(a,26,3,12,K)};
const ekg=()=>{for(let i=0;i<76;i+=2){const p=(i+(on?t*3:t))%24,y=p==10?-12:p==12?9:0;L(i+2,26,i+3,26+y,0,1)}};
const tangki=(a,isi)=>{R(a-1,7,26,32,W);R(a,8,24,30,X);R(a,38-isi*30,24,isi*30,B)};
// urutan sama dengan daftar rencana
const S=[
()=>{drone(33,32-n*24);for(let i=4;i<80;i+=12)tanaman(i,4)},
()=>{const[u,v]=lengan();R(u-3,v+4,8,7,n>.5?M:B);R(36,32,12,7,B);R(62,32,12,7,M)},
()=>{L(0,39,80,39,W);mobil(8+(on?g()%50:20),24)},
()=>{R(72-(1-n)*30,16,5,22,M);mobil(8+ay(3,8),24);R(13,11,11,7,C)},
()=>{drone(8+g()%50,10);for(let i=4;i<80;i+=10)tanaman(i,4);hujan(H)},
()=>{drone(6+n*50,10+ay(2));R(13+n*50,on?19:20+g(0),9,8,C);R(66,36,10,3,M)},
()=>{R(60,24,14,14,C);const a=8+(on?Math.abs((g()%60)-30):10);R(a,31,18,6);O(a+3,37,2,K);O(a+14,37,2,K);R(a+18,37,4,1,W)},
()=>{if(!on||n<.95)api(62,38,.5+n);kipas(30,20);if(on)for(let i=0;i<4;i++)R(42+(g(2)+i*5)%16,14+i*4,4,1,W)},
()=>{const[u]=lengan();R(28,33,46,5,K);if(on)for(let i=0;i<8;i++)R(u+(i*13+t*5)%11-5,22+(i*7+t*3)%11,1,1,i%2?W:'#ff9a1f')},
()=>{robot(16);orang(44+n*30,B)},
()=>{air(32);R(20,25,28,7);R(26,17,10,8,W);for(let i=0;i<3;i++){const p=(70-g()+i*14)%50+46;R(p,30+i%2,4,3,H)}},
()=>sabuk(),
()=>{R(10,6,60,30,K);R(14,10,52,22,X);O(22,20,5,on?H:M);for(let i=0;i<4;i++)R(34+i*8,28-(on?6+(t+i*3)%10:3),5,(on?6+(t+i*3)%10:3));R(34,36,12,3,K)},
()=>{R(8,6,64,30,K);R(11,9,58,24,X);for(let i=0;i<52;i+=2)R(14+i,29-n*16-ay(1,1)*((i%6)/2),2,2);if(on&&t%6<3){R(62,11,3,8,M);R(62,21,3,3,M)}},
()=>{sabuk(on);R(32,4,16,9,K);O(40,13,3,W);if(on){L(40,15,34,28,M,1);L(40,15,48,28,M,1);L(34,6,46,11,M,1)}},
()=>{const q=g(n+.2)*.4;O(40,22,11);for(let i=0;i<8;i++){const u=q+i*.785;R(38+Math.cos(u)*14,20+Math.sin(u)*14,4,4)}O(40,22,4,X)},
()=>{R(36,2,8,6,K);if(on)R(39,8+g(3)%8,2,5,B);R(33,14,14,25,W);R(34,38-n*23,12,n*23,B);R(36,11,8,3)},
()=>{const p=on?Math.abs(Math.sin(t/5))*8:0;R(20,4+p,40,6);R(37,0,6,4+p,K);R(28,26,24,11,C);R(25,37,30,2,K);if(on){R(28,25,24,2,M)}termo(68)},
()=>{for(let y=8;y<40;y+=10){R(30,y,48,1,W);for(let i=32;i<76;i+=11)R(i,y-7,8,7,C)}const p=on?10+(t%40)/2:28;R(22,4,3,36,K);R(8,p,14,3);R(9,p-7,9,7,C)},
()=>{R(10,34,60,5,K);const p=20+(on?Math.abs(g()%60-30):0);R(p,4,10,10,K);R(p+4,14,2,14+n*6,W);R(16,29,46,5,H);R(20,31,p-16,1)},
()=>{R(18,18,32,20,K);kipas(34,16);for(let i=0;i<40;i+=2)R(36+i,8+(on?Math.sin(i+t)*6:Math.sin(i/3)),2,2,on?M:H);},
()=>{R(20,30-n*3,40,3,W);R(28,33,24,6,K);R(36,20-n*3,10,10,C);const k=on;L(40,2,k?14:66,12,0,3);R(8,14,16,3,B);R(58,14,16,3,H)},
()=>{R(14,8,52,30,K);R(20,14,34,18,X);R(58,16,4,4,W);R(28,22,18,8,C);if(on){for(let i=22;i<52;i+=8)R(i,33-(t%4),3,2,M);R(20,31,34,2,M)}termo(70)},
()=>{rumah(14);termo(62);if(on){O(52,9,4,'#ff9a1f')}},
()=>{for(let i=0;i<5;i++){const p=(t+i*9)%36;O(10+i*9,36-p*n,2+n*3,'#9aa0a6')}sirene(60,18)},
()=>{tangki(28,n);R(6,4,30,3,K);R(6,30,8,9);if(on)R(34,7,3,(38-n*30)-7,B)},
()=>{R(24,6,32,32,K);R(28,10,24,12,X);for(let i=0;i<4;i++)R(30+i*5,20-n*8,3,n*8+1);const q=g(n*2);O(40,30,5,W);L(40,30,40+Math.cos(q)*4,30+Math.sin(q)*4,M,1)},
()=>{awan(28,11);if(on)hujan();else O(66,9,6,'#ff9a1f')},
()=>{ekg();const s=on&&t%6<3?1:0;O(8,8,3+s,M);O(14,8,3+s,M);L(6,10,11,15+s,M,3)},
()=>{R(12,18,12,20,K);R(16,8,4,10,K);for(let i=0;i<40;i++)R((i*23+t)%78,4+(i*11+(t>>1))%34,1,1,i<n*40?'#b9a58a':X);R(52,16,18,22,W);O(61,24,5,on?M:H)},
()=>{tangki(28,.8);for(let i=0;i<30;i++)R(29+(i*13+(t>>2))%22,16+(i*7)%20,1,1,i<n*30?C:B);R(54,4,3,24,K);R(52,28,7,8)},
()=>{air(34-n*22);R(66,6,3,38,W);for(let y=8;y<38;y+=5)R(69,y,4,1,W);sirene(8,4)},
()=>{const s=on?(t%2?3:-3):0;rumah(27+s);L(0,39,20,39+s/3,W,1);L(20,39,40,37-s,W,1);L(40,37-s,80,39,W,1)},
()=>{for(let i=0;i<80;i+=16){R(i,0,1,44,K);R(0,i/2,80,1,K)}const a=on?8+g()%60:20;R(a,26,16,4);O(a+2,32,3,W);O(a+14,32,3,W);O(a+7,12+ay(2,3),5,M);R(a+6,17,3,5,M)},
()=>{R(24,4,32,36,K);O(40,20,11,C);R(35,17,3,3,X);R(43,17,3,3,X);R(36,26,9,2,X);const y=on?8+(t%24):8;R(22,y,36,1);if(on){L(60,32,63,36,H,3);L(63,36,73,24,H,3)}},
()=>{tanaman(40,on?18:10);R(0,38,80,6,n<.4?C:'#5a3d28');R(8,14,16,8);L(22,16,32,14,K);if(on)for(let i=0;i<5;i++)R(32+i*2,15+(t*2+i*5)%20,1,3,B)},
()=>{const m=on?ay(7,10):-6;surya(40,m);O(12+n*56,8,5,'#ff9a1f')},
()=>{R(40,6,26,33,C);R(44,10,18,29,on?X:C);R(on?60:58,24,3,3,W);R(14,18,14,18,K);R(17,21,8,3,on?H:M);R((on?24:6),30,10,7,W)},
()=>{R(16,30,3,9,K);const a=on?0:1;L(18,30,a?58:24,a?30:6,M,3);mobil(44+n*14,24);R(4,6,8,8,on?M:H)},
()=>{rumah(10);bohlam(58,16);},
()=>{R(8,8,64,31,'#1f5b46');for(let i=8;i<=72;i+=16)R(i,8,1,31,W);tanaman(22,14);tanaman(40,10);kipas(60,18)},
()=>{air(14,'#17527f');const a=10+g()%56;O(a,28,6);R(a-11,25,5,7);R(a+3,26,2,2,X);if(on)for(let i=0;i<6;i++)R(30+i*5,4+(t+i*3)%16,2,2,C)},
()=>{O(30,28,10,W);O(38,18,6,W);R(43,18,4,3,'#ff9a1f');R(39,16,2,2,X);R(28,37,2,3,C);bohlam(64,10)},
()=>{tanaman(20,14);tanaman(36,18);R(8,37,44,3,B);R(58,16,14,22,W);R(60,36-n*18,10,n*18,H);if(on)R(52,18+t%18,2,4,H);R(52,14,8,2,K)},
()=>{O(68,8,3+n*4,'#ff9a1f');surya(22,5);R(50,20,24,18,K);R(53,35-n*14,18,n*14+1,on?H:ABU);R(58,17,8,3,K);if(on)R(36+g()%14,30,3,2)},
()=>{L(8,10,72,10,W,1);const a=on?44:8;R(a+4,11,10,14,B);R(a+18,11,9,11,M);rumah(52);if(on)hujan()},
()=>{R(14,4,52,34,on?'#14143a':'#7ecbff');O(48,14,5,on?W:'#ff9a1f');R(12,3,56,2,K);const w=on?26:7;R(14,5,w,32);R(66-w,5,w,32)},
()=>{R(36,4,10,26,K);O(41,9,3,on?X:M);O(41,17,3,X);O(41,25,3,on?H:X);R(40,30,3,9,K);for(let i=0;i<=n*4;i++){const a=(i*18+g())%90-10;R(a,34,12,4,B)}},
()=>{R(56,6,3,33,K);R(46,6,13,3,K);R(44,9,8,3,on?0:ABU);if(on){x.globalAlpha=.3;for(let y=0;y<26;y++)R(48-y/2,12+y,y+1,1);x.globalAlpha=1}orang(20+ay(6,12),B)},
()=>{L(0,40,80,40,W);const a=n*80-10;R(a,26,26,11,B);R(a+3,29,5,4,W);R(a+12,29,5,4,W);roda(a+5,38);roda(a+20,38);R(62,20,3,20,K);L(63,22,on?30:63,on?24:1,M,3)},
()=>{R(28,18,24,21,H);const b=on?6:15;R(26,b,28,4,W);R(35,b-3,10,3,W);R(36,25,8,8,W);R(70-(1-n)*8,on?24:30,8,5,C)},
()=>{orang(24,B);L(28,25,40,39,W);R(66-(1-n)*14,20,6,19,M);if(on&&t%4<2)for(let i=0;i<3;i++)L(34+i*5,18-i*3,34+i*5,28+i*2,0,1)},
()=>{R(30,4,20,18,W);R(38,22,4,4,K);R(44,14,4,6,on?0:B);const y=24+n*8;R(20,y,26,6,C);R(46,y+1,10,2,C);if(on)R(39,26+t*2%12,2,4,B)},
()=>{const a=on?6+g()%50:20;orang(a+8,B);R(a+4,27,14,3);R(a+3,16,3,12);O(a+10,35,6,K);O(a+10,35,2,W);O(a+21,38,2,W)},
()=>{const s=on?ay(3,1):0;O(38+s,22,15,W);O(38+s,22,13,X);L(38+s,22,38+s,12,W,1);L(38+s,22,46+s,26,W,1);R(58,26,14,7);R(65,26,7,7,M);if(on){L(22,6,16,12,0);L(54,6,60,12,0)}}
];
const css=document.createElement('style');css.textContent=`
#rencana ul{padding:0}#rencana li{border:0;padding:0;margin-bottom:20px;list-style:none}
.mini{background:linear-gradient(to bottom left,var(--malam,#221e12) 38%,#0b0b0b 38.3%);color:#fff}
.mini h3{margin:0;padding:14px 14px 0;color:var(--aksen,#ffc805);font:400 1.7rem/1.15 Anton,Impact,sans-serif;text-transform:uppercase}
.mini h3::before{content:"›››››";display:block;text-align:right;line-height:.6;letter-spacing:-2px}
.mini>p{margin:4px 14px 10px}
.mini .layar{position:relative;border-block:3px solid #555}.mini.aktif .layar{border-color:var(--aksen,#ffc805)}
.mini canvas{display:block;width:100%;image-rendering:pixelated}
.mini .layar b{position:absolute;right:0;bottom:0;padding:4px 12px 2px 26px;background:#0b0b0b;color:var(--aksen,#ffc805);font:400 1.5rem Anton,Impact,sans-serif;clip-path:polygon(18px 0,100% 0,100% 100%,0 100%)}
.mini .isi-mini{padding:12px 14px 14px}.mini label{display:block;font-weight:800}
.mini input{width:100%;margin:12px 0 4px}.mini input::-webkit-slider-thumb{background:var(--aksen,#ffc805)}
.mini small{opacity:.75}
.mini output{display:block;margin:10px 0;padding:9px 24px 9px 12px;font:400 1.3rem Anton,Impact,sans-serif;text-transform:uppercase;border-left:8px solid #666;color:#aaa}
.mini.aktif output{background:var(--aksen,#ffc805);color:#0b0b0b;border-color:#fff;clip-path:polygon(0 0,100% 0,calc(100% - 20px) 100%,0 100%)}
.gradasi .mini.aktif output,.gradasi .mini.aktif input::-webkit-slider-thumb{background:var(--grad)}
.mini .alir{font-size:.8rem;font-weight:800;line-height:1.5}.mini .alir b{color:var(--aksen,#ffc805)}`;
document.head.append(css);
const kartu=[],tampak=new Set(),mata=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting?tampak.add(e.target.k):tampak.delete(e.target.k)));
const diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
function gambar(k,w){
  x=k.ctx;on=k.aktif;n=k.n;t=diam?0:w;
  const daftar=document.body.classList.contains('gradasi')&&document.documentElement.style.getPropertyValue('--grad').match(/#[0-9a-f]{6}/gi);
  grad=daftar?daftar.map(h=>'rgb('+[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))+')'):[];
  R(0,0,80,44,on?'#101030':'#25252c');R(0,39,80,5,'#17171f');
  S[k.i]();
}
document.querySelectorAll('#rencana li').forEach((li,i)=>{
  const d=D[i];if(!d||!S[i])return;
  const[label,sat,min,maks,awal,syarat,ya,tidak]=d,batas=+syarat.slice(1),naik=syarat[0]==='>';
  const h=li.querySelector('h3'),ket=li.querySelector('p');
  const alur=li.querySelector('small').textContent.split('→').map(s=>s.trim().replace(/&/g,'&amp;')).join(' <b>›››</b> ');
  li.innerHTML=`<div class="mini">${h.outerHTML}${ket.outerHTML}<div class="layar"><canvas width="80" height="44" aria-hidden="true"></canvas><b></b></div><div class="isi-mini"><label>Geser ${label.toLowerCase()}<input type="range" min="${min}" max="${maks}" value="${awal}" step="${maks-min<=10?.5:1}"></label><small>Aktif ${naik?'di atas':'di bawah'} ${batas} ${sat}</small><output aria-live="polite"></output><div class="alir">${alur}</div></div></div>`;
  const el=li.firstChild,geser=li.querySelector('input'),c=li.querySelector('canvas'),k={i,ctx:c.getContext('2d')};
  const ubah=()=>{const v=+geser.value;k.aktif=naik?v>batas:v<batas;k.n=(v-min)/(maks-min);li.querySelector('.layar b').textContent=v+' '+sat;li.querySelector('output').textContent=k.aktif?ya:tidak;el.classList.toggle('aktif',k.aktif);gambar(k,0)};
  geser.oninput=ubah;ubah();c.k=k;mata.observe(c);kartu.push(k);
});
let w=0;setInterval(()=>{w++;tampak.forEach(k=>gambar(k,w))},100);
})();
