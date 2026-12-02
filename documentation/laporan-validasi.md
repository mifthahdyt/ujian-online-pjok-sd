# Laporan Validasi

## Akademik (diperiksa)
- Jumlah soal: 20, sama dengan jumlah baris indikator pada kisi-kisi.
- Distribusi bentuk soal sama dengan tabel kisi-kisi: PG 10, Menjodohkan 3, Isian Singkat 5, Uraian 2.
- Setiap nomor punya satu indikator, level kognitif, kunci, bobot, dan pembahasan (lihat pemetaan-indikator.md).
- Total bobot = 100. Kunci PG tersebar: B A C D B A C D B A.
- Tidak ada soal tambahan atau berulang.

## Teknis (diuji otomatis dengan jsdom, 25 pemeriksaan lulus)
Landing dan validasi nama, timer belum jalan sebelum mulai, batas 30 menit, 20 tombol nomor, statistik, penyimpanan dan refresh (jawaban, posisi, waktu tetap), semua benar = 100, semua kosong = 0, semua salah = 0, campuran, override nilai guru, waktu habis otomatis selesai, jawaban terkunci setelah selesai, reload setelah selesai, reset sesi.

## Belum diuji (jujur)
- Tampilan visual di perangkat nyata (HP, tablet, laptop). CSS dibuat mobile-first dengan media query, tetapi belum dilihat di browser sungguhan.
- Perilaku timer saat tab benar-benar disembunyikan di browser nyata (logika memakai timestamp dan dihitung ulang saat tab aktif kembali).
- Tombol cetak (window.print) dan animasi.
- Soal uraian dinilai dengan kata kunci sederhana, bukan pemahaman makna. Karena itu nilai ditandai sementara sampai guru memeriksa.

## Keterbatasan keamanan
Website statis di GitHub Pages: kunci jawaban ada di js/questions.js dan dapat dilihat siswa yang membuka source code. Cocok untuk latihan atau ujian terawasi, bukan ujian bertaruhan tinggi tanpa pengawasan. LocalStorage dapat dihapus peserta, jadi sesi bisa diulang dengan membersihkan data browser.
