/**
 * Penerima nilai Quiz Lab Petualang → Google Sheet "Nilai Quiz – Lab Petualang".
 *
 * Cara pasang (sekali saja):
 * 1. Buka Google Sheet "Nilai Quiz – Lab Petualang" → menu Ekstensi → Apps Script.
 * 2. Hapus isi Code.gs, tempel SELURUH kode ini, lalu Simpan (ikon disket).
 * 3. Pilih fungsi "siapkan" di toolbar → Jalankan → izinkan akses (Tinjau izin → pilih akun → Lanjutkan/Advanced → Izinkan).
 * 4. Terapkan (Deploy) → Penerapan baru → jenis: Aplikasi web
 *      Jalankan sebagai: Saya      Siapa yang memiliki akses: Siapa saja (Anyone)
 *    → Terapkan → salin URL Aplikasi web (berakhiran /exec) dan kirimkan ke Claude.
 */
const SHEET_ID = '1gVrNV7velgfcwGBrvGKeezyEkVfqhNC5Ryn3XbXwrk0';
const KOLOM_AWAL = ['Waktu', 'Kuis', 'Kelas', 'Nama', 'Nilai', 'Benar', 'Total', 'Pelanggaran'];

function buku_(){ return SpreadsheetApp.openById(SHEET_ID); }

function tab_(judul, subs){
  const ss = buku_();
  let sh = ss.getSheetByName(judul);
  if(sh) return sh;
  // pakai lembar pertama yang masih kosong (hanya baris judul) bila ada
  const pertama = ss.getSheets()[0];
  if(pertama.getLastRow() <= 1 && String(pertama.getRange('A1').getValue()) === 'Waktu'){ sh = pertama.setName(judul); sh.clear(); }
  else sh = ss.insertSheet(judul);
  const head = KOLOM_AWAL.concat(subs || [], ['Kode']);
  sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#14213d').setFontColor('#ffffff');
  sh.setFrozenRows(1);
  return sh;
}

function doPost(e){
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try{
    const p = JSON.parse(e.postData.contents);
    const subs = (p.perSub || []).map(s => s.sub);
    const sh = tab_(p.judul || p.kuis || 'Quiz', subs);
    // abaikan kiriman ganda (kode sama)
    const last = sh.getLastRow(), kodeCol = sh.getLastColumn();
    if(last > 1 && p.kode){
      const kodes = sh.getRange(2, kodeCol, last - 1, 1).getValues().flat();
      if(kodes.indexOf(p.kode) >= 0) return json_({ok:true, dobel:true});
    }
    const row = [new Date(p.waktu || Date.now()), p.judul || p.kuis, p.kelas, p.nama, p.nilai, p.benar, p.total, p.pel]
      .concat((p.perSub || []).map(s => s.b + '/' + s.t), [p.kode || '']);
    sh.appendRow(row);
    sh.getRange(sh.getLastRow(), 1).setNumberFormat('dd/mm/yyyy hh:mm');
    return json_({ok:true});
  }catch(err){ return json_({ok:false, err:String(err)}); }
  finally{ lock.releaseLock(); }
}

function doGet(){ return json_({ok:true, pesan:'Penerima nilai Quiz Lab Petualang aktif.'}); }
function json_(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Jalankan sekali dari editor untuk memberi izin & menyiapkan tab Gerak dan Gaya. */
function siapkan(){ tab_('Kuis Gerak dan Gaya', ['Kelajuan', 'Kecepatan', 'Percepatan', 'Gaya', 'Hukum Newton']); }
