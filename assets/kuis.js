/* ============================================================
   DAFTAR KUIS — menu "Quiz" di dasbor Lab Petualang
   ------------------------------------------------------------
   Nilai ke Google Sheet:
   sheetApi : URL Aplikasi web Apps Script penerima nilai (…/exec), kode di tools/kuis-sheet.gs.
              Jika diisi, setiap kuis yang selesai langsung terkirim ke Google Sheet guru.
   sheetUrl : tautan Google Sheet "Nilai Quiz – Lab Petualang" (tombol 📗 di menu Quiz guru).

   Menambah kuis baru:
   1. Simpan file kuisnya di folder  quiz/  (mis. quiz/zat-dan-perubahannya.html)
   2. Tambahkan satu objek baru di daftar di bawah ini.
   Menu Quiz otomatis menampilkan kartu kuis + filter kelas.

   gas : (opsional) tautan Web App Google Apps Script kuis ini
         (https://script.google.com/macros/s/…/exec).
         Jika diisi, tombol "Mulai Kuis" & "Bagikan" membuka versi
         Apps Script, sehingga nilai semua siswa masuk ke spreadsheet guru.
         Jika kosong, kuis berjalan langsung di situs ini dan nilai
         tersimpan di perangkat tempat siswa mengerjakan.
   ============================================================ */
window.KUIS_SHEET = {
  sheetApi: 'https://script.google.com/macros/s/AKfycbx9nt3iI67ZX21ptG4_t7vFXRxbS3B-pbYrw5qIz9qyf4ypyKe-zClClIiwfZvEejPTBw/exec',
  sheetUrl: 'https://docs.google.com/spreadsheets/d/1gVrNV7velgfcwGBrvGKeezyEkVfqhNC5Ryn3XbXwrk0/edit'
};

window.KUIS_LIST = [
  {
    id: 'gerak-dan-gaya',
    judul: 'Kuis Gerak dan Gaya',
    kelas: '7',
    bab: '4',
    materi: 'Gerak dan Gaya',
    icon: '🏎️',
    warna: ['#d9480f', '#ffc928'],
    file: 'quiz/gerak-dan-gaya.html',
    gas: '',
    desc: 'Kuis lintasan balap: pilih pos di setiap lajur, soal acak dari sub-materi itu muncul dengan batas waktu. Ada penjaga anti-pindah tab dan pembahasan di akhir.',
    subs: ['Kelajuan', 'Kecepatan', 'Percepatan', 'Gaya', 'Hukum Newton'],
    soal: 15,
    waktu: '40–60 detik/soal',
    maxPel: 3,
    storeKey: 'kuis_gerak-dan-gaya'
  }
];
