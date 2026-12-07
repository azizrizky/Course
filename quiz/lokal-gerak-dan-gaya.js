/* Server lokal Kuis Gerak dan Gaya.
   Dipakai saat kuis dibuka langsung di situs (GitHub Pages), bukan dari Google Apps Script.
   Meniru fungsi server Apps Script: infoAwal, login, buka, jawab, langgar, kumpul.
   Sesi & nilai disimpan di localStorage perangkat (kunci: kuis_gerak-dan-gaya). */
(function(){
if(window.google && google.script && google.script.run) return; // berjalan di Apps Script: pakai server asli
window.__KUIS_LOKAL = true;

const KEY = 'kuis_gerak-dan-gaya';
const CFG = {judul:'Kuis Gerak dan Gaya', maxPel:3, tampil:true, perSub:3};
const URUT = ['Kelajuan','Kecepatan','Percepatan','Gaya','Hukum Newton'];

/* Bank soal: t = soal, o = opsi (opsi pertama = kunci), p = pembahasan, d = detik */
const BANK = {
'Kelajuan':[
 {t:'Sebuah sepeda menempuh jarak 120 m dalam waktu 20 s. Kelajuan rata-rata sepeda adalah …',o:['6 m/s','2.400 m/s','0,17 m/s','100 m/s'],p:'v = s / t = 120 m ÷ 20 s = 6 m/s.',d:60},
 {t:'Kelajuan termasuk besaran skalar karena …',o:['hanya memiliki nilai (besar)','memiliki nilai dan arah','hanya memiliki arah','selalu bernilai nol'],p:'Besaran skalar hanya memiliki nilai. Kelajuan tidak memperhatikan arah gerak.',d:40},
 {t:'Satuan kelajuan dalam Satuan Internasional (SI) adalah …',o:['m/s','km/jam','m/s²','newton'],p:'Kelajuan = jarak (m) ÷ waktu (s), jadi satuan SI-nya m/s.',d:40},
 {t:'Sebuah mobil melaju dengan kelajuan 72 km/jam. Kelajuan tersebut sama dengan …',o:['20 m/s','72 m/s','7,2 m/s','200 m/s'],p:'72 km/jam = 72 × 1.000 m ÷ 3.600 s = 20 m/s.',d:60},
 {t:'Budi berlari 400 m dalam 80 s, lalu berlari lagi 200 m dalam 40 s. Kelajuan rata-rata Budi adalah …',o:['5 m/s','10 m/s','3 m/s','6 m/s'],p:'Kelajuan rata-rata = jarak total ÷ waktu total = 600 m ÷ 120 s = 5 m/s.',d:60},
 {t:'Alat pada kendaraan yang menunjukkan kelajuan sesaat adalah …',o:['speedometer','odometer','termometer','barometer'],p:'Speedometer menunjukkan kelajuan sesaat, odometer menunjukkan jarak tempuh.',d:40}],
'Kecepatan':[
 {t:'Kecepatan termasuk besaran vektor karena …',o:['memiliki nilai dan arah','hanya memiliki nilai','tidak memiliki satuan','selalu tetap'],p:'Kecepatan = perpindahan ÷ waktu. Perpindahan memiliki arah, jadi kecepatan adalah besaran vektor.',d:40},
 {t:'Rina berjalan 8 m ke timur, lalu 6 m ke barat dalam waktu 10 s. Kecepatan rata-rata Rina adalah …',o:['0,2 m/s ke timur','1,4 m/s ke timur','0,8 m/s ke barat','1,4 m/s ke barat'],p:'Perpindahan = 8 − 6 = 2 m ke timur. Kecepatan rata-rata = 2 m ÷ 10 s = 0,2 m/s ke timur. (1,4 m/s adalah kelajuannya.)',d:60},
 {t:'Perpindahan adalah …',o:['perubahan posisi benda dari posisi awal ke posisi akhir beserta arahnya','panjang seluruh lintasan yang ditempuh benda','waktu yang diperlukan benda untuk bergerak','kelajuan benda setiap detik'],p:'Perpindahan hanya melihat posisi awal dan akhir serta arahnya, bukan panjang lintasan.',d:40},
 {t:'Seorang atlet berlari tepat 1 putaran lapangan dan kembali ke titik awal. Kecepatan rata-ratanya adalah …',o:['nol','sama dengan kelajuannya','sangat besar','tidak dapat ditentukan'],p:'Kembali ke titik awal berarti perpindahannya nol, sehingga kecepatan rata-ratanya nol.',d:40},
 {t:'Pernyataan yang menunjukkan kecepatan (bukan kelajuan) adalah …',o:['Mobil bergerak 30 m/s ke utara','Mobil bergerak 30 m/s','Motor menempuh 60 km','Sepeda melaju cepat'],p:'Kecepatan harus menyebutkan nilai dan arah, misalnya “30 m/s ke utara”.',d:40},
 {t:'Mobil bergerak lurus beraturan (GLB) dengan kecepatan 15 m/s selama 8 s. Jarak yang ditempuh adalah …',o:['120 m','23 m','1,9 m','7 m'],p:'Pada GLB: s = v × t = 15 m/s × 8 s = 120 m.',d:60}],
'Percepatan':[
 {t:'Percepatan adalah …',o:['perubahan kecepatan tiap satuan waktu','jarak yang ditempuh tiap satuan waktu','perpindahan tiap satuan waktu','gaya tiap satuan massa benda yang diam'],p:'a = Δv ÷ t, yaitu perubahan kecepatan dibagi selang waktu.',d:40},
 {t:'Sebuah motor mula-mula diam, lalu kecepatannya menjadi 20 m/s dalam waktu 5 s. Percepatan motor adalah …',o:['4 m/s²','100 m/s²','25 m/s²','0,25 m/s²'],p:'a = (v akhir − v awal) ÷ t = (20 − 0) ÷ 5 = 4 m/s².',d:60},
 {t:'Mobil yang melaju 25 m/s direm hingga berhenti dalam 5 s. Perlambatan mobil adalah …',o:['5 m/s²','125 m/s²','20 m/s²','30 m/s²'],p:'a = (0 − 25) ÷ 5 = −5 m/s². Tanda negatif berarti perlambatan sebesar 5 m/s².',d:60},
 {t:'Satuan percepatan dalam SI adalah …',o:['m/s²','m/s','N','kg·m'],p:'Percepatan = kecepatan (m/s) ÷ waktu (s) = m/s².',d:40},
 {t:'Contoh gerak lurus berubah beraturan (GLBB) dipercepat adalah …',o:['buah kelapa jatuh dari pohon','mobil melaju dengan speedometer menunjuk angka tetap','kereta yang diam di stasiun','bola yang diam di lantai'],p:'Benda jatuh bebas kecepatannya terus bertambah secara teratur karena gravitasi.',d:40},
 {t:'Benda yang bergerak lurus dengan kecepatan tetap memiliki percepatan …',o:['nol','tetap dan positif','semakin besar','negatif'],p:'Kecepatan tidak berubah berarti Δv = 0, sehingga percepatannya nol.',d:40}],
'Gaya':[
 {t:'Satuan gaya dalam Satuan Internasional (SI) adalah …',o:['newton (N)','joule (J)','watt (W)','kilogram (kg)'],p:'Gaya diukur dalam newton. 1 N = 1 kg·m/s².',d:40},
 {t:'Alat yang digunakan untuk mengukur besar gaya adalah …',o:['neraca pegas (dinamometer)','termometer','stopwatch','mistar'],p:'Neraca pegas atau dinamometer mengukur gaya dari pertambahan panjang pegasnya.',d:40},
 {t:'Sebuah meja didorong dengan gaya 15 N ke kanan dan ditarik dengan gaya 5 N ke kiri. Resultan gayanya adalah …',o:['10 N ke kanan','20 N ke kanan','10 N ke kiri','20 N ke kiri'],p:'Gaya berlawanan arah dikurangkan: 15 N − 5 N = 10 N, searah gaya yang lebih besar (ke kanan).',d:60},
 {t:'Gaya gesek antara ban dan jalan bermanfaat untuk …',o:['mencegah kendaraan tergelincir','mempercepat ban aus','menambah berat kendaraan','membuat mesin lebih panas'],p:'Gesekan ban dengan jalan membuat kendaraan dapat melaju, berbelok, dan mengerem tanpa tergelincir.',d:40},
 {t:'Sebuah benda bermassa 5 kg berada di tempat dengan percepatan gravitasi 10 m/s². Berat benda adalah …',o:['50 N','5 N','2 N','15 N'],p:'w = m × g = 5 kg × 10 m/s² = 50 N.',d:60},
 {t:'Gaya berikut yang dapat bekerja tanpa sentuhan adalah …',o:['gaya magnet','gaya otot','gaya gesek','gaya pegas'],p:'Gaya magnet, gaya listrik, dan gaya gravitasi termasuk gaya tak sentuh.',d:40}],
'Hukum Newton':[
 {t:'Ketika bus direm mendadak, penumpang terdorong ke depan. Peristiwa ini sesuai dengan …',o:['Hukum I Newton','Hukum II Newton','Hukum III Newton','Hukum Archimedes'],p:'Penumpang cenderung mempertahankan geraknya (kelembaman/inersia). Ini Hukum I Newton.',d:40},
 {t:'Gaya 20 N bekerja pada benda bermassa 4 kg. Percepatan benda adalah …',o:['5 m/s²','80 m/s²','16 m/s²','0,2 m/s²'],p:'a = F ÷ m = 20 N ÷ 4 kg = 5 m/s².',d:60},
 {t:'Jika gaya yang diberikan sama besar, benda yang massanya lebih besar akan mengalami percepatan …',o:['lebih kecil','lebih besar','sama besar','selalu nol'],p:'Menurut a = F ÷ m, percepatan berbanding terbalik dengan massa.',d:40},
 {t:'Roket dapat meluncur ke atas karena …',o:['gas didorong ke bawah, lalu gas mendorong roket ke atas','roket lebih ringan dari udara','roket ditarik gravitasi Matahari','angin bertiup dari bawah roket'],p:'Roket mendorong gas ke bawah (aksi), gas mendorong roket ke atas (reaksi). Ini Hukum III Newton.',d:40},
 {t:'Pasangan gaya aksi dan reaksi selalu …',o:['sama besar, berlawanan arah, bekerja pada dua benda berbeda','sama besar, searah, bekerja pada benda yang sama','berbeda besar dan berlawanan arah','bekerja pada benda yang sama sehingga saling meniadakan'],p:'Aksi dan reaksi sama besar, berlawanan arah, dan bekerja pada benda yang berbeda.',d:40},
 {t:'Benda bermassa 2 kg mengalami percepatan 3 m/s². Besar gaya yang bekerja adalah …',o:['6 N','1,5 N','5 N','9 N'],p:'F = m × a = 2 kg × 3 m/s² = 6 N.',d:60}]
};

/* ---------- penyimpanan ---------- */
const load = () => { try{ return JSON.parse(localStorage.getItem(KEY)) || {} }catch(e){ return {} } };
const save = db => { try{ localStorage.setItem(KEY, JSON.stringify(db)) }catch(e){} };
const DB = () => { const d = load(); d.sesi = d.sesi || {}; d.hasil = d.hasil || {}; return d; };
const idOf = (nama, kelas) => (kelas + '|' + nama).toLowerCase().replace(/\s+/g, ' ').trim();
const acak = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rapi = s => String(s || '').replace(/\s+/g, ' ').trim();

function hitung(S){
  const benar = S.jawaban.filter(j => j.b).length, total = S.total;
  return {nama:S.nama, kelas:S.kelas, nilai:Math.round(benar / total * 100), benar, total, pel:S.pel, waktu:new Date().toISOString(),
    perSub:URUT.map(sub => ({sub, b:S.jawaban.filter(j => j.sub === sub && j.b).length, t:S.soal[sub].length})),
    bahas:S.urutan.map((k, i) => { const [sub, n] = k.split('#'), q = BANK[sub][S.soal[sub][+n]]; return {no:i + 1, t:q.t, kunci:q.o[0], p:q.p}; })};
}
function selesai(db, token){
  const S = db.sesi[token]; if(!S) return null;
  if(!S.hasil){
    // soal yang belum dibuka dicatat urut agar pembahasan lengkap
    URUT.forEach(sub => S.soal[sub].forEach((_, n) => { const k = sub + '#' + n; if(!S.urutan.includes(k)) S.urutan.push(k); }));
    S.hasil = hitung(S); S.hasil.kode = S.id.replace(/\W+/g,'-') + '-' + Date.now().toString(36); db.hasil[S.id] = S.hasil; antri(S.hasil);
  }
  return S.hasil;
}
function sesi(db, token){ const S = db.sesi[token]; if(!S) throw new Error('Sesi tidak ditemukan. Muat ulang halaman.'); return S; }

const API = {
  infoAwal(){ return {judul:CFG.judul, maxPel:CFG.maxPel, buka:true, daftar:null}; },
  login(nama, kelas){
    nama = rapi(nama); kelas = rapi(kelas).toUpperCase();
    if(nama.length < 3) return {err:'Tulis nama lengkap (minimal 3 huruf).'};
    if(!kelas) return {err:'Tulis kelasmu, misalnya 7A.'};
    const db = DB(), id = idOf(nama, kelas);
    // sesi lama yang belum selesai (halaman ditutup/dimuat ulang) langsung dikumpulkan
    Object.keys(db.sesi).forEach(t => { if(db.sesi[t].id === id && !db.sesi[t].hasil) selesai(db, t); });
    if(db.hasil[id]){ save(db); const h = db.hasil[id]; return {sudah:true, nama:h.nama, nilai:h.nilai, benar:h.benar, total:h.total}; }
    const token = 'L' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), soal = {};
    URUT.forEach(sub => soal[sub] = acak(BANK[sub].map((_, i) => i)).slice(0, CFG.perSub));
    db.sesi[token] = {id, nama, kelas, soal, urutan:[], jawaban:[], pel:0, total:URUT.length * CFG.perSub, aktif:null};
    save(db);
    return {token, nama, kelas, maxPel:CFG.maxPel, tampil:CFG.tampil, total:URUT.length * CFG.perSub, papan:URUT.map(sub => ({sub, n:CFG.perSub}))};
  },
  buka(token, sub){
    const db = DB(), S = sesi(db, token);
    if(S.hasil) return {selesai:true, hasil:S.hasil};
    const n = S.jawaban.filter(j => j.sub === sub).length;
    if(!S.soal[sub] || n >= S.soal[sub].length) return {err:'Pos ini sudah selesai.'};
    const q = BANK[sub][S.soal[sub][n]], v = acak([0, 1, 2, 3]);
    S.aktif = {sub, n, t0:Date.now(), d:q.d}; if(!S.urutan.includes(sub + '#' + n)) S.urutan.push(sub + '#' + n);
    save(db);
    return {sub, t:q.t, d:q.d, opsi:v.map(x => ({v:x, teks:q.o[x]}))};
  },
  jawab(token, v){
    const db = DB(), S = sesi(db, token);
    if(S.hasil) return {selesai:true, hasil:S.hasil, terjawab:S.jawaban.length};
    const A = S.aktif; if(!A) return {err:'Tidak ada soal yang sedang dibuka.', terjawab:S.jawaban.length};
    const q = BANK[A.sub][S.soal[A.sub][A.n]], habis = v === null || v === undefined || (Date.now() - A.t0) / 1000 > A.d + 3, b = !habis && v === 0;
    S.jawaban.push({sub:A.sub, b}); S.aktif = null;
    const r = {benar:b, habis, terjawab:S.jawaban.length, kunci:0, p:q.p};
    if(S.jawaban.length >= S.total){ r.selesai = true; r.hasil = selesai(db, token); }
    save(db); return r;
  },
  langgar(token, alasan){
    const db = DB(), S = sesi(db, token);
    if(S.hasil) return {pel:S.pel, selesai:true, hasil:S.hasil};
    S.pel++; (S.catatan = S.catatan || []).push({w:Date.now(), a:alasan});
    const r = {pel:S.pel};
    if(S.pel >= CFG.maxPel){ if(S.aktif){ S.jawaban.push({sub:S.aktif.sub, b:false}); S.aktif = null; } r.selesai = true; r.hasil = selesai(db, token); }
    save(db); return r;
  },
  kumpul(token){
    const db = DB(), S = sesi(db, token);
    if(S.aktif){ S.jawaban.push({sub:S.aktif.sub, b:false}); S.aktif = null; }
    const h = selesai(db, token); save(db); return {hasil:h};
  }
};

/* ---------- kirim nilai ke Google Sheet guru (antrean, dicoba ulang bila gagal) ---------- */
const API_SHEET = ((window.KUIS_SHEET || {}).sheetApi || '').trim(), QKEY = 'kuis_antrian_sheet';
window.__KUIS_KIRIM = !!API_SHEET;
function antri(h){ if(!API_SHEET) return; let q = []; try{ q = JSON.parse(localStorage.getItem(QKEY)) || []; }catch(e){}
  q.push(Object.assign({kuis:'gerak-dan-gaya', judul:CFG.judul}, h, {bahas:undefined})); try{ localStorage.setItem(QKEY, JSON.stringify(q)); }catch(e){} setTimeout(kirimAntrian, 50); }
let mengirim = false;
async function kirimAntrian(){
  if(!API_SHEET || mengirim) return; let q = []; try{ q = JSON.parse(localStorage.getItem(QKEY)) || []; }catch(e){} if(!q.length) return;
  mengirim = true; const sisa = [];
  for(const item of q){ try{ await fetch(API_SHEET, {method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(item)}); }catch(e){ sisa.push(item); } }
  try{ localStorage.setItem(QKEY, JSON.stringify(sisa)); }catch(e){} mengirim = false;
  pesan(sisa.length ? 'Nilai belum terkirim (internet putus). Akan dikirim otomatis saat halaman ini dibuka lagi dengan internet.' : 'Nilai sudah terkirim ke guru ✔');
}
function pesan(t, n = 0){ const el = document.getElementById('hasilT'), cari = 'Nilai sedang dikirim ke guru (Google Sheet).';
  if(el && el.textContent.includes(cari)){ el.textContent = el.textContent.replace(cari, t); return; } if(n < 40) setTimeout(() => pesan(t, n + 1), 250); }
addEventListener('online', kirimAntrian); setTimeout(kirimAntrian, 1500);

/* ---------- tiruan google.script.run ---------- */
function runner(ok, no){
  const r = {withSuccessHandler:f => runner(f, no), withFailureHandler:f => runner(ok, f)};
  Object.keys(API).forEach(fn => r[fn] = (...args) => setTimeout(() => {
    let out; try{ out = API[fn](...args); }catch(e){ no && no(e); return; }
    ok && ok(out);
  }, 120));
  return r;
}
window.google = {script:{run:runner()}};
})();
