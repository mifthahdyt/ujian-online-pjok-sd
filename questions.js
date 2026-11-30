/**
 * DATA SOAL UJIAN ONLINE SD — BAHASA INDONESIA KELAS IV
 * Sumber: Naskah Asesmen Sumatif Akhir Semester (SAS) Bahasa Indonesia Kelas IV/B
 * Total Soal: 20 Butir (Terverifikasi 100% sesuai PDF)
 */

const EXAM_METADATA = {
  title: "ASESMEN SUMATIF AKHIR SEMESTER (SAS)",
  subject: "Bahasa Indonesia",
  grade: "IV / Fase B",
  durationSeconds: 30 * 60, // 30 menit = 1.800 detik
  totalQuestions: 20,
  maxScore: 100
};

const EXAM_QUESTIONS = [
  // =========================================================================
  // I. PILIHAN GANDA (NOMOR 1 – 4)
  // =========================================================================
  {
    number: 1,
    type: "single",
    typeLabel: "Pilihan Ganda",
    instruction: "Pilihlah satu jawaban yang paling tepat!",
    stimulusType: "poem",
    stimulusTitle: "Pagi di Desaku",
    stimulusContent: [
      "Matahari muncul perlahan,\nMenyinari sawah dan pepohonan.\nBurung kecil bernyanyi riang,\nMenyambut pagi dengan senang.",
      "Angin lembut menyapa daun,\nBunga bermekaran di tepi kebun.\nKupu-kupu terbang berkejaran,\nAlam tersenyum penuh keindahan."
    ],
    question: "Saat membacakan bait kedua, suasana yang tepat dan ekspresi wajah yang sesuai adalah ....",
    options: [
      { key: "A", text: "sedih; mengerutkan dahi dan menundukkan kepala." },
      { key: "B", text: "tenang dan gembira; tersenyum lembut." },
      { key: "C", text: "marah; berbicara dengan suara keras." },
      { key: "D", text: "takut; membuka mata lebar dan gemetar." }
    ],
    answer: "B",
    explanation:
      "Bait kedua menggambarkan angin lembut, bunga yang bermekaran, dan kupu-kupu yang terbang. Gambaran ini menimbulkan suasana tenang dan menyenangkan. Karena itu, pembaca dapat tersenyum lembut. Ekspresi sedih, marah, atau takut tidak sesuai dengan isi puisi."
  },
  {
    number: 2,
    type: "single",
    typeLabel: "Pilihan Ganda",
    instruction: "Bacalah cerita fabel berikut dan perhatikan ilustrasinya!",
    stimulusType: "illustration_text",
    imageSrc: "assets/images/soal-2-panen-jagung.svg",
    imageCaption: "Ilustrasi: hewan-hewan bekerja sama memanen jagung",
    stimulusContent:
      "Pukul 07.00, Kelinci, Rusa, dan Tupai mulai memanen jagung di kebun. Hingga pukul 09.00, mereka berhasil mengisi 12 keranjang. Saat hendak membawa hasil panen, angin kencang datang pada pukul 09.15. Dua keranjang terguling dan jagungnya hampir hanyut ke parit. Kelinci segera memanggil teman-temannya. Mereka membentuk barisan dan menyelamatkan jagung yang tercecer. Setelah itu, mereka menyimpan semua hasil panen di tempat yang aman.",
    question: "Peristiwa yang menjadi titik balik cerita tersebut adalah ....",
    options: [
      { key: "A", text: "ketiga hewan mulai memanen jagung pada pukul 07.00." },
      { key: "B", text: "mereka berhasil mengisi 12 keranjang hingga pukul 09.00." },
      { key: "C", text: "angin kencang menggulingkan dua keranjang sehingga mereka harus bekerja sama menyelamatkan jagung." },
      { key: "D", text: "mereka menyimpan hasil panen di tempat yang aman." }
    ],
    answer: "C",
    explanation:
      "Titik balik adalah peristiwa yang mengubah keadaan cerita. Awalnya para hewan memanen dengan gembira. Ketika angin kencang menggulingkan dua keranjang, muncul masalah dan mereka harus bekerja sama menyelamatkan jagung. Peristiwa itulah yang mengubah arah cerita."
  },
  {
    number: 3,
    type: "single",
    typeLabel: "Pilihan Ganda",
    instruction: "Bacalah paragraf berikut dengan saksama!",
    stimulusType: "text",
    stimulusContent:
      "Pengelolaan sampah plastik perlu dilakukan agar lingkungan tetap bersih. Dalam satu minggu, warga mengumpulkan 40 kilogram sampah rumah tangga. Sebanyak 16 kilogram di antaranya merupakan sampah plastik. Warga kemudian memilah botol plastik untuk didaur ulang dan mengurangi penggunaan kantong sekali pakai. Dengan cara itu, jumlah sampah plastik yang dibuang ke tempat pembuangan dapat dikurangi.",
    question: "Ide pokok paragraf tersebut adalah ....",
    options: [
      { key: "A", text: "warga mengumpulkan 40 kilogram sampah rumah tangga setiap minggu." },
      { key: "B", text: "sampah plastik memiliki berat 16 kilogram." },
      { key: "C", text: "pengelolaan sampah plastik perlu dilakukan untuk menjaga kebersihan lingkungan." },
      { key: "D", text: "botol plastik selalu dibuang ke tempat pembuangan." }
    ],
    answer: "C",
    explanation:
      "Ide pokok adalah gagasan utama yang dibahas dalam paragraf. Kalimat-kalimat pada paragraf menjelaskan cara mengelola sampah plastik, seperti memilah botol dan mengurangi kantong sekali pakai. Angka 40 kilogram dan 16 kilogram hanya menjadi informasi pendukung."
  },
  {
    number: 4,
    type: "single",
    typeLabel: "Pilihan Ganda",
    instruction: "Bacalah cerita berikut!",
    stimulusType: "text",
    stimulusContent:
      "Ketika bel istirahat berbunyi, Bima melihat beberapa buku milik Seno jatuh di dekat pintu kelas. Seno sedang kesulitan membawa buku-buku itu karena tangannya penuh. Bima segera membantu memungut dan menyusun buku tersebut. Setelah itu, Bima mengingatkan Seno agar membawa buku secukupnya supaya tidak mudah terjatuh. Bima lalu kembali ke tempat duduknya.",
    question: "Watak tokoh utama, Bima, berdasarkan tindakannya adalah ....",
    options: [
      { key: "A", text: "pemarah, karena menegur temannya." },
      { key: "B", text: "sombong, karena merasa paling mampu." },
      { key: "C", text: "penolong dan peduli, karena membantu Seno merapikan buku." },
      { key: "D", text: "ceroboh, karena menjatuhkan buku." }
    ],
    answer: "C",
    explanation:
      "Watak tokoh dapat diketahui dari tindakan dan perkataannya. Bima membantu memungut dan menyusun buku Seno tanpa diminta. Tindakan itu menunjukkan bahwa Bima adalah anak yang peduli dan suka menolong."
  },

  // =========================================================================
  // II. PILIHAN GANDA KOMPLEKS (NOMOR 5 – 8) — PILIH DUA JAWABAN BENAR
  // =========================================================================
  {
    number: 5,
    type: "multiple",
    typeLabel: "Pilihan Ganda Kompleks (Pilih 2)",
    instruction: "Pilihlah DUA jawaban yang benar! Tanda garis miring (/) menunjukkan jeda, sedangkan kata bercetak tebal dibaca dengan penekanan.",
    stimulusType: "poem",
    stimulusTitle: "Kutipan Puisi",
    stimulusContent: [
      "Pagi datang / matahari bersinar cerah.\nMari kita JAGA / bumi agar tetap indah!"
    ],
    question: "Pernyataan yang benar tentang cara membaca bait puisi tersebut adalah ....",
    options: [
      { key: "A", text: "berhenti sejenak pada tanda garis miring (/)." },
      { key: "B", text: "membaca kata JAGA dengan penekanan yang jelas." },
      { key: "C", text: "membaca semua kata dengan suara datar tanpa perubahan intonasi." },
      { key: "D", text: "mengucapkan seluruh bait secepat mungkin tanpa jeda." }
    ],
    answer: ["A", "B"],
    explanation:
      "Tanda garis miring (/) pada puisi menunjukkan tempat pembaca berhenti sejenak (jeda). Kata JAGA ditulis dengan huruf tebal dan kapital untuk menunjukkan penekanan. Membaca tanpa intonasi atau terburu-buru justru tidak mengikuti petunjuk pembacaan puisi."
  },
  {
    number: 6,
    type: "multiple",
    typeLabel: "Pilihan Ganda Kompleks (Pilih 2)",
    instruction: "Bacalah kutipan dongeng dan perhatikan ilustrasinya! Pilihlah DUA jawaban yang benar.",
    stimulusType: "illustration_text",
    imageSrc: "assets/images/soal-6-hutan-pinus.svg",
    imageCaption: "Ilustrasi: perjalanan pada pagi hari melewati hutan pinus",
    stimulusContent:
      "Pada pukul 06.30, Rusa dan Kura-Kura berangkat dari tepi desa menuju sebuah mata air. Mereka berjalan melewati hutan pinus selama 2 jam. Sepanjang perjalanan, udara terasa sejuk dan sinar matahari mulai menerangi jalan setapak. Mereka tiba di mata air pada pukul 08.30.",
    question: "Dua pernyataan yang sesuai dengan latar cerita tersebut adalah ....",
    options: [
      { key: "A", text: "waktu perjalanan berlangsung pada pagi hari." },
      { key: "B", text: "tempat perjalanan adalah jalan setapak di hutan pinus." },
      { key: "C", text: "suasana tempat digambarkan sangat panas dan gersang." },
      { key: "D", text: "perjalanan berlangsung pada malam hari." }
    ],
    answer: ["A", "B"],
    explanation:
      "Cerita dimulai pukul 06.30 dan perjalanan berlangsung selama dua jam hingga pukul 08.30. Jadi, peristiwa terjadi pada pagi hari. Kutipan juga menyebutkan bahwa Rusa dan Kura-Kura melewati hutan pinus, sehingga hutan pinus merupakan latar tempatnya."
  },
  {
    number: 7,
    type: "multiple",
    typeLabel: "Pilihan Ganda Kompleks (Pilih 2)",
    instruction: "Bacalah cerita berikut, lalu pilihlah DUA jawaban yang benar!",
    stimulusType: "text",
    stimulusContent:
      "Siswa kelas IV akan mengadakan bazar. Lani bertugas menata meja, Dito membuat daftar harga, dan Raka menyiapkan hiasan. Ketika Raka belum selesai memasang hiasan, Lani dan Dito membantunya setelah tugas masing-masing selesai. Mereka saling memberi semangat sehingga bazar dapat dibuka tepat waktu. Guru memuji kerja sama mereka.",
    question: "Dua perilaku sehari-hari yang sesuai dengan amanat cerita tersebut adalah ....",
    options: [
      { key: "A", text: "membiarkan teman menyelesaikan tugasnya sendirian." },
      { key: "B", text: "membantu teman setelah menyelesaikan tugas sendiri." },
      { key: "C", text: "membagi tugas dan bekerja sama agar pekerjaan selesai." },
      { key: "D", text: "mengambil semua tugas teman agar dipuji guru." }
    ],
    answer: ["B", "C"],
    explanation:
      "Amanat cerita adalah pentingnya kerja sama. Lani dan Dito membantu Raka setelah tugas mereka selesai. Mereka juga membagi tugas sehingga bazar dapat dibuka tepat waktu. Perilaku membantu teman dan bekerja sama sesuai dengan pesan tersebut."
  },
  {
    number: 8,
    type: "multiple",
    typeLabel: "Pilihan Ganda Kompleks (Pilih 2)",
    instruction: "Bacalah laporan singkat berikut, lalu pilihlah DUA jawaban yang benar!",
    stimulusType: "text",
    stimulusContent:
      "Perpustakaan Daerah menyediakan berbagai buku untuk masyarakat. Selama satu minggu, perpustakaan dikunjungi 120 orang. Dari seluruh buku yang dipinjam, 45 buku merupakan buku cerita, 25 buku pengetahuan alam, dan 20 buku sejarah. Petugas juga menyediakan ruang membaca yang nyaman bagi pengunjung.",
    question: "Dua informasi rincian yang mendukung informasi utama laporan tersebut adalah ....",
    options: [
      { key: "A", text: "perpustakaan menyediakan berbagai buku untuk masyarakat." },
      { key: "B", text: "perpustakaan dikunjungi 120 orang selama satu minggu." },
      { key: "C", text: "terdapat 45 buku cerita yang dipinjam." },
      { key: "D", text: "masyarakat harus membeli buku sebelum masuk perpustakaan." }
    ],
    answer: ["B", "C"],
    explanation:
      "Informasi utama laporan adalah perpustakaan menyediakan berbagai buku bagi masyarakat. Rincian yang mendukungnya antara lain jumlah pengunjung selama satu minggu, yaitu 120 orang, dan jumlah buku cerita yang dipinjam, yaitu 45 buku. Informasi rincian memberikan data yang lebih khusus."
  },

  // =========================================================================
  // III. MENJODOHKAN (NOMOR 9 – 12)
  // =========================================================================
  {
    number: 9,
    type: "matching",
    typeLabel: "Menjodohkan",
    instruction: "Pasangkan setiap istilah pada lajur kiri dengan pengertian yang tepat pada lajur kanan!",
    stimulusType: "none",
    question: "Jodohkan istilah teknik membaca puisi dengan pengertiannya!",
    leftItems: [
      { id: "1", text: "1. Lafal" },
      { id: "2", text: "2. Intonasi" },
      { id: "3", text: "3. Jeda" },
      { id: "4", text: "4. Ekspresi" }
    ],
    rightOptions: [
      { key: "A", text: "A. Berhenti sejenak saat membaca." },
      { key: "B", text: "B. Perubahan tinggi-rendah suara ketika membaca." },
      { key: "C", text: "C. Pengucapan bunyi atau kata dengan jelas." },
      { key: "D", text: "D. Mimik wajah dan gerak tubuh untuk menunjukkan perasaan." }
    ],
    answer: {
      "1": "C",
      "2": "B",
      "3": "A",
      "4": "D"
    },
    explanation:
      "Kunci: 1-C, 2-B, 3-A, 4-D. Lafal adalah cara mengucapkan bunyi atau kata dengan jelas. Intonasi adalah perubahan tinggi-rendah suara. Jeda berarti berhenti sejenak. Ekspresi adalah mimik wajah atau gerak tubuh untuk memperlihatkan perasaan saat membaca."
  },
  {
    number: 10,
    type: "matching",
    typeLabel: "Menjodohkan",
    instruction: "Bacalah kutipan naskah drama berikut, lalu pasangkan nama tokoh dengan wataknya!",
    stimulusType: "text",
    stimulusContent:
      "Ayu: \"Ayo, kita rapikan kelas sebelum pulang.\"\nBeni: \"Aku akan menyapu lantai. Kalian tidak perlu mengerjakannya sendiri.\"\nCici: \"Aku tidak mau membantu. Biarkan saja kelas berantakan.\"",
    question: "Jodohkan nama tokoh dengan watak yang sesuai!",
    leftItems: [
      { id: "1", text: "1. Ayu" },
      { id: "2", text: "2. Beni" },
      { id: "3", text: "3. Cici" }
    ],
    rightOptions: [
      { key: "A", text: "A. Tidak peduli." },
      { key: "B", text: "B. Peduli dan mengajak menjaga kebersihan." },
      { key: "C", text: "C. Suka membantu dan bertanggung jawab." }
    ],
    answer: {
      "1": "B",
      "2": "C",
      "3": "A"
    },
    explanation:
      "Kunci: 1-B, 2-C, 3-A. Ayu mengajak teman-temannya merapikan kelas, jadi ia peduli terhadap kebersihan (B). Beni bersedia menyapu lantai dan tidak membiarkan teman bekerja sendiri, jadi ia suka membantu dan bertanggung jawab (C). Cici menolak membantu, sehingga menunjukkan sikap tidak peduli (A)."
  },
  {
    number: 11,
    type: "matching",
    typeLabel: "Menjodohkan",
    instruction: "Bacalah teks berikut, lalu pasangkan nomor paragraf dengan ide pokok yang tepat!",
    stimulusType: "text",
    stimulusContent:
      "(1) Air membantu tubuh mengatur suhu dan menjaga organ bekerja dengan baik. Karena itu, kita perlu minum air putih secara teratur.\n\n(2) Setiap orang memiliki kebutuhan air yang berbeda. Sebagai contoh, seseorang dapat membawa botol berisi 1 liter air untuk memenuhi kebutuhan minumnya selama beraktivitas.\n\n(3) Air juga membantu proses pencernaan dan membawa zat gizi ke seluruh tubuh. Minum air yang cukup membuat tubuh terasa lebih segar.",
    question: "Jodohkan nomor paragraf dengan ide pokok yang tepat!",
    leftItems: [
      { id: "1", text: "Paragraf 1" },
      { id: "2", text: "Paragraf 2" },
      { id: "3", text: "Paragraf 3" }
    ],
    rightOptions: [
      { key: "A", text: "A. Contoh membawa air saat beraktivitas." },
      { key: "B", text: "B. Manfaat air untuk membantu fungsi tubuh." },
      { key: "C", text: "C. Air membantu mengatur suhu dan menjaga kerja organ tubuh." }
    ],
    answer: {
      "1": "C",
      "2": "A",
      "3": "B"
    },
    explanation:
      "Kunci: 1-C, 2-A, 3-B. Paragraf 1 menjelaskan manfaat air untuk mengatur suhu dan menjaga organ tubuh (C). Paragraf 2 memberi contoh membawa botol berisi 1 liter air saat beraktivitas (A). Paragraf 3 menjelaskan manfaat air dalam pencernaan dan pengiriman zat gizi, sehingga ide pokoknya adalah manfaat air untuk membantu fungsi tubuh (B)."
  },
  {
    number: 12,
    type: "matching",
    typeLabel: "Menjodohkan",
    instruction: "Bacalah tiga bait pantun nasihat berikut, lalu jodohkan setiap bait dengan simpulan pesannya!",
    stimulusType: "poem",
    stimulusTitle: "Tiga Bait Pantun Nasihat",
    stimulusContent: [
      "Bait 1:\nPergi ke taman memetik melati,\nMelati disimpan di dalam peti.\nRajin belajar setiap hari,\nAgar bertambah ilmu di hati.",
      "Bait 2:\nPohon mangga tumbuh berjajar,\nBuahnya masak dipetik paman.\nBila teman sedang belajar,\nJangan mengganggu, berilah nyaman.",
      "Bait 3:\nPergi berlayar menuju seberang,\nSinggah sebentar membeli ketan.\nJika berjanji janganlah curang,\nTepati janji dengan perbuatan."
    ],
    question: "Jodohkan setiap bait pantun dengan simpulan pesannya!",
    leftItems: [
      { id: "1", text: "Bait 1" },
      { id: "2", text: "Bait 2" },
      { id: "3", text: "Bait 3" }
    ],
    rightOptions: [
      { key: "A", text: "A. Jangan mengganggu teman yang sedang belajar." },
      { key: "B", text: "B. Tepatilah janji melalui tindakan." },
      { key: "C", text: "C. Rajin belajar agar ilmu bertambah." }
    ],
    answer: {
      "1": "C",
      "2": "A",
      "3": "B"
    },
    explanation:
      "Kunci: 1-C, 2-A, 3-B. Bait pertama menasihati pembaca agar rajin belajar supaya ilmu bertambah (C). Bait kedua mengingatkan agar tidak mengganggu teman yang sedang belajar (A). Bait ketiga mengajarkan pentingnya menepati janji melalui perbuatan/tindakan (B)."
  },

  // =========================================================================
  // IV. ISIAN SINGKAT (NOMOR 13 – 16)
  // =========================================================================
  {
    number: 13,
    type: "short_text",
    typeLabel: "Isian Singkat",
    instruction: "Perhatikan gambar berseri dan bacalah ceritanya, lalu tulislah jawaban secara singkat dan jelas!",
    stimulusType: "illustration_text",
    imageSrc: "assets/images/soal-13-lari-estafet.svg",
    imageCaption: "Ilustrasi lomba lari estafet: (1) Pelari pertama berlari, (2) Tongkat estafet terlepas, (3) Teman membantu mengambil",
    stimulusContent:
      "Dalam lomba lari estafet, tim Merah unggul pada pukul 08.15. Saat pergantian pelari pada pukul 08.16, tongkat estafet terlepas dan jatuh ke lintasan. Pelari berikutnya segera mengambil tongkat, lalu melanjutkan perlombaan. Tim Merah akhirnya mencapai garis akhir meskipun waktunya lebih lambat dari perkiraan.",
    question: "Tuliskan peristiwa yang menjadi puncak masalah (klimaks) dalam cerita tersebut!",
    placeholder: "Ketik jawaban singkatmu di sini...",
    answerDisplay: "Tongkat estafet terlepas dan jatuh saat pergantian pelari pada pukul 08.16.",
    keywords: [
      ["tongkat", "terlepas"],
      ["tongkat", "jatuh"]
    ],
    explanation:
      "Klimaks adalah bagian ketika masalah mencapai puncaknya. Pada cerita ini, masalah terjadi saat tongkat estafet terlepas dan jatuh ke lintasan pada pukul 08.16. Peristiwa tersebut membuat tim Merah menghadapi kesulitan sebelum melanjutkan perlombaan."
  },
  {
    number: 14,
    type: "short_text",
    typeLabel: "Isian Singkat",
    instruction: "Bacalah paragraf pembuka cerita rakyat berikut, lalu lengkapi bagian yang rumpang!",
    stimulusType: "text",
    stimulusContent:
      "Namaku La Mappatoba. Aku tinggal di sebuah desa kecil di tepi Danau Tempe. Setiap pagi, aku membantu ayah menyiapkan perahu sebelum pergi mencari ikan.",
    question: "Jenis sudut pandang yang digunakan dalam kutipan tersebut adalah sudut pandang ....",
    placeholder: "Contoh: orang pertama",
    answerDisplay: "Orang pertama (sudut pandang orang pertama).",
    keywords: [
      ["orang pertama"],
      ["pertama"]
    ],
    explanation:
      "Tokoh menggunakan kata ganti \"aku\" dan memperkenalkan dirinya sebagai tokoh yang menceritakan pengalaman. Penggunaan kata \"aku\" atau \"namaku\" menunjukkan sudut pandang orang pertama."
  },
  {
    number: 15,
    type: "short_text",
    typeLabel: "Isian Singkat",
    instruction: "Bacalah ringkasan dongeng berikut!",
    stimulusType: "text",
    stimulusContent:
      "Seekor kera menemukan pohon pisang yang berbuah lebat. Ia ingin menguasai semua buah dan melarang hewan lain mengambilnya. Karena terlalu sibuk menjaga buah, kera tidak sempat makan dan minum. Ketika hujan deras datang, banyak pisang matang jatuh dan membusuk. Kera akhirnya menyesal karena tidak mau berbagi.",
    question: "Tuliskan tema utama cerita tersebut dalam satu atau dua kata!",
    placeholder: "Ketik satu atau dua kata...",
    answerDisplay: "Keserakahan (atau: sifat serakah).",
    keywords: [
      ["serakah"],
      ["keserakahan"],
      ["tamak"]
    ],
    explanation:
      "Kera ingin menguasai semua pisang dan melarang hewan lain mengambilnya. Sikap tidak mau berbagi itu membuatnya sibuk menjaga buah hingga tidak sempat makan dan minum. Akhirnya ia menyesal. Karena itu, tema utamanya adalah keserakahan (sifat serakah)."
  },
  {
    number: 16,
    type: "short_text",
    typeLabel: "Isian Singkat",
    instruction: "Perhatikan tabel hasil pengamatan pertumbuhan kacang hijau selama 7 hari berikut!",
    stimulusType: "table",
    tableHeaders: ["Hari ke-", "Tinggi tanaman"],
    tableRows: [
      ["1", "2 cm"],
      ["2", "3 cm"],
      ["3", "4 cm"],
      ["4", "5 cm"],
      ["5", "6 cm"],
      ["6", "8 cm"],
      ["7", "9 cm"]
    ],
    question: "Berapa sentimeter selisih tinggi tanaman pada hari ke-7 dan hari ke-1?",
    placeholder: "Contoh: 7 cm",
    answerDisplay: "7 cm (9 cm - 2 cm = 7 cm).",
    keywords: [
      ["7 cm"],
      ["7cm"],
      ["7"]
    ],
    explanation:
      "Tinggi tanaman pada hari ke-7 adalah 9 cm, sedangkan pada hari ke-1 adalah 2 cm. Selisih diperoleh dengan mengurangkan tinggi akhir dengan tinggi awal: 9 cm - 2 cm = 7 cm."
  },

  // =========================================================================
  // V. URAIAN (NOMOR 17 – 20)
  // =========================================================================
  {
    number: 17,
    type: "essay_dual",
    typeLabel: "Uraian",
    instruction: "Bacalah teks berikut dan perhatikan informasi penggunaan listriknya! Jawablah dengan kalimat yang runtut.",
    stimulusType: "text",
    stimulusContent:
      "Paragraf 1. Menghemat energi listrik dapat dimulai dari kebiasaan di rumah. Lampu 10 watt yang dibiarkan menyala selama 5 jam saat ruangan kosong akan menggunakan energi listrik tanpa manfaat. Karena itu, matikan lampu ketika tidak diperlukan.\n\nParagraf 2. Peralatan elektronik juga perlu digunakan dengan bijak. Televisi 60 watt yang digunakan selama 2 jam lebih baik dimatikan setelah selesai ditonton. Cabut pengisi daya dari stopkontak jika tidak digunakan. Kebiasaan sederhana ini membantu mengurangi pemakaian listrik.",
    question: "Tuliskan ide pokok setiap paragraf menggunakan kalimatmu sendiri!",
    subFields: [
      { id: "p1", label: "Paragraf 1:", placeholder: "Tuliskan ide pokok paragraf 1..." },
      { id: "p2", label: "Paragraf 2:", placeholder: "Tuliskan ide pokok paragraf 2..." }
    ],
    answerDisplay:
      "Paragraf 1: Menghemat listrik dapat dilakukan dengan mematikan lampu saat tidak diperlukan.\nParagraf 2: Peralatan elektronik harus digunakan seperlunya dan dimatikan atau dicabut setelah dipakai.",
    rubricGroups: [
      ["hemat", "listrik", "lampu", "matikan"],
      ["elektronik", "bijak", "matikan", "cabut", "listrik"]
    ],
    explanation:
      "Ide pokok paragraf 1 adalah menghemat listrik dengan mematikan lampu saat tidak digunakan. Ide pokok paragraf 2 adalah menggunakan peralatan elektronik seperlunya dan mematikannya setelah selesai dipakai. Angka daya dan lama penggunaan, seperti 10 watt selama 5 jam atau 60 watt selama 2 jam, merupakan rincian pendukung yang memperjelas kebiasaan hemat energi."
  },
  {
    number: 18,
    type: "essay",
    typeLabel: "Uraian",
    instruction: "Bacalah fabel berikut dengan saksama, lalu jawablah dengan kalimat yang runtut!",
    stimulusType: "text",
    stimulusTitle: "Semut dan Belalang",
    stimulusContent:
      "Pada awal musim kemarau, semut bekerja mengumpulkan makanan dan menyimpannya di sarang. Belalang lebih suka bermain dan bernyanyi. Semut mengajak Belalang ikut mengumpulkan makanan, tetapi Belalang menolak karena merasa masih punya banyak waktu.\n\nBeberapa minggu kemudian, hujan turun hampir setiap hari. Belalang kesulitan mencari makanan karena daun-daun basah dan persediaannya tidak ada. Ia datang ke sarang semut untuk meminta bantuan. Semut membagikan sebagian makanannya sambil mengingatkan Belalang agar lebih rajin mempersiapkan kebutuhan. Belalang berterima kasih dan berjanji akan bekerja lebih baik pada musim berikutnya.",
    question: "Jelaskan amanat fabel tersebut! Sertakan alasan atau bukti peristiwa dalam cerita yang mendukung jawabanmu.",
    placeholder: "Tuliskan amanat beserta bukti peristiwanya...",
    answerDisplay:
      "Kita harus rajin mempersiapkan kebutuhan dan tidak menunda pekerjaan. Buktinya, semut mengumpulkan makanan sejak awal, sedangkan Belalang menolak dan akhirnya kesulitan saat hujan turun. Semut tetap menolong Belalang dan mengingatkannya agar lebih siap.",
    rubricGroups: [
      ["rajin", "siap", "persiap", "kerja", "tunda", "malas"],
      ["semut", "makanan", "belalang", "hujan", "bukti", "karena"]
    ],
    explanation:
      "Amanatnya adalah kita perlu rajin, mempersiapkan kebutuhan sejak awal, dan tidak menunda pekerjaan. Buktinya, semut mengumpulkan makanan pada awal musim kemarau. Belalang menolak ajakan itu karena memilih bermain. Saat hujan turun dan makanan sulit dicari, Belalang kesulitan karena tidak memiliki persediaan. Semut tetap membagikan makanan dan menasihati Belalang agar lebih siap."
  },
  {
    number: 19,
    type: "essay",
    typeLabel: "Uraian",
    instruction: "Bacalah puisi berikut, lalu jawablah dengan menggunakan bahasamu sendiri!",
    stimulusType: "poem",
    stimulusTitle: "Terima Kasih, Guruku",
    stimulusContent: [
      "Kau datang membawa cahaya,\nMembimbing kami mengenal kata.\nDengan sabar kau ajari,\nAgar kami berani bermimpi.",
      "Nasihatmu menjadi bekal,\nMengarahkan langkah menuju masa depan.\nJasamu selalu kami kenang,\nTerima kasih, guru tersayang."
    ],
    question: "Simpulkan pesan utama yang ingin disampaikan penyair kepada pendengar!",
    placeholder: "Tuliskan kesimpulan pesan puisi di sini...",
    answerDisplay:
      "Kita harus menghargai dan berterima kasih kepada guru karena guru dengan sabar membimbing, mengajar, dan membantu murid meraih cita-cita.",
    rubricGroups: [
      ["terima kasih", "hargai", "hormati", "kenang", "jasa"],
      ["guru", "bimbing", "ajar", "sabar", "masa depan", "cita"]
    ],
    explanation:
      "Pesan puisi adalah kita harus menghargai dan berterima kasih kepada guru. Guru dengan sabar mengajar, membimbing, memberi nasihat, dan membantu murid menyiapkan masa depan. Jasa guru perlu dikenang dan dihormati."
  },
  {
    number: 20,
    type: "essay_dual",
    typeLabel: "Uraian",
    instruction: "Bacalah berita/laporan kegiatan berikut, lalu tuliskan informasi utama dan dua informasi rinciannya!",
    stimulusType: "text",
    stimulusContent:
      "Warga RT 03 melaksanakan kerja bakti pada hari Minggu mulai pukul 07.00. Kegiatan tersebut diikuti oleh 30 warga. Sebanyak 18 warga membersihkan saluran air sepanjang 100 meter, sedangkan 12 warga menyapu jalan dan mengumpulkan sampah. Dalam kegiatan itu, warga berhasil mengumpulkan 8 karung sampah. Ketua RT berharap kegiatan kerja bakti dilakukan secara rutin agar lingkungan tetap bersih.",
    question: "Tuliskan satu informasi utama dan dua informasi rincian dari laporan tersebut!",
    subFields: [
      { id: "utama", label: "Informasi utama:", placeholder: "Tuliskan pokok kegiatan laporan..." },
      { id: "rincian", label: "Informasi rincian 1 & 2:", placeholder: "Tuliskan dua data rincian dari laporan..." }
    ],
    answerDisplay:
      "Informasi utama: Warga RT 03 melaksanakan kerja bakti untuk menjaga kebersihan lingkungan.\nRincian 1 & 2: Kegiatan dimulai pukul 07.00 pada hari Minggu dan diikuti 30 warga; 18 warga membersihkan saluran air sepanjang 100 meter, 12 warga menyapu jalan/mengumpulkan sampah, dan terkumpul 8 karung sampah.",
    rubricGroups: [
      ["rt 03", "kerja bakti", "warga", "bersih", "lingkungan"],
      ["minggu", "07.00", "30", "18", "100", "12", "8 karung", "saluran", "sampah"]
    ],
    explanation:
      "Informasi utama adalah warga RT 03 mengadakan kerja bakti untuk menjaga kebersihan lingkungan. Dua rincian yang dapat ditulis antara lain kegiatan dimulai hari Minggu pukul 07.00 dan diikuti 30 warga; atau 18 warga membersihkan saluran air sepanjang 100 meter, 12 warga menyapu jalan dan mengumpulkan sampah, serta terkumpul 8 karung sampah."
  }
];
