# SMART EXAM — PJOK Kelas 4 (SAS Ganjil 2026-2027)

Website ujian online: 20 soal (10 Pilihan Ganda, 3 Menjodohkan, 5 Isian Singkat, 2 Uraian), durasi 30 menit, nilai maksimal 100. Tanpa server, tanpa database.

## Fitur
Halaman awal dengan identitas peserta, timer berbasis waktu nyata (peringatan 5 dan 1 menit), satu soal per layar, nomor soal berwarna, simpan otomatis, selesai otomatis saat waktu habis, koreksi dan pembahasan, cetak hasil, panel koreksi guru untuk soal uraian, tampilan responsif HP/tablet/laptop.

## Struktur folder
```
index.html          halaman utama
css/style.css       tampilan
js/questions.js     SEMUA SOAL, kunci, pembahasan, pengaturan
js/app.js           alur aplikasi
js/timer.js         timer
js/grading.js       penilaian
js/storage.js       penyimpanan LocalStorage
documentation/      analisis kisi-kisi, pemetaan, kunci guru, laporan validasi
.nojekyll           agar GitHub Pages memakai file apa adanya
```

## Cara memasang di GitHub Pages (pemula)
1. Ekstrak file ZIP sampai muncul folder `smart-exam-sd`.
2. Masuk ke github.com, login, klik **New repository**. Beri nama (misal `ujian-pjok-4`), pilih **Public**, klik **Create repository**.
3. Klik **uploading an existing file**. Buka folder `smart-exam-sd`, pilih **seluruh isinya** (index.html, css, js, assets, documentation, .nojekyll, README.md), seret ke halaman GitHub, lalu klik **Commit changes**. Pastikan `index.html` berada di paling atas repository, bukan di dalam folder lain.
4. Buka **Settings → Pages**. Pada *Source* pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, klik **Save**.
5. Tunggu 1–3 menit. Link muncul di halaman itu: `https://NAMA-GITHUB.github.io/NAMA-REPOSITORY/`. Bagikan ke siswa.

## Mengganti soal atau kunci
Buka `js/questions.js` di GitHub (ikon pensil), ubah teks soal, `options`, `answer` (0=A, 1=B, 2=C, 3=D), `accept` (jawaban isian yang diterima), dan `explanation` (pembahasan). Klik **Commit changes**. Jumlah soal dan statistik mengikuti isi file. Pengaturan durasi ada di `EXAM_CONFIG.durasiMenit`. Jika bobot diubah, pastikan totalnya 100.

## Penting
- Soal uraian dinilai otomatis dengan kata kunci, jadi nilai bersifat **sementara**. Guru memeriksa dan mengisi nilai uraian di panel "Koreksi Guru" pada halaman hasil.
- Kunci jawaban berada di file JavaScript dan bisa dilihat siswa yang paham membuka source code. Gunakan dengan pengawasan.
- Untuk memulai sesi baru di perangkat yang sama, tekan **KEMBALI KE BERANDA** pada halaman hasil.
