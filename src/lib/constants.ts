export const CONTACTS = {
  instagram: "https://instagram.com/qurantiva.id",
  email: "qurantiva@gmail.com",
  waPrimary: "62881026734955",
  waPrimaryDisplay: "+62 881-0267-34955",
};

export const NAV_LINKS = [
  { label: "Beranda", href: "/#hero" },
  { label: "Keunggulan", href: "/#features" },
  { label: "Paket", href: "/#pricing" },
  { label: "Sertifikasi", href: "/#certificates" },
  { label: "FAQ", href: "/#faq" },
];

export const FEATURES = [
  {
    icon: "UserCheck",
    title: "Belajar Private 1-on-1",
    desc: "Satu murid satu pengajar, durasi 30 atau 60 menit per sesi. Fokus koreksi bacaan langsung tanpa terganggu anggota kelas lain.",
  },
  {
    icon: "RefreshCw",
    title: "Ganti Pengajar Tanpa Biaya",
    desc: "Tidak cocok dengan mentor? Kamu bisa request ganti pengajar sesuai preferensi, tanpa biaya tambahan.",
  },
  {
    icon: "CalendarClock",
    title: "Jadwal Fleksibel",
    desc: "Atur jadwal belajar sendiri, Senin–Minggu. Tinggal konfirmasi sebelumnya agar sesi bisa mengikuti ritme harianmu.",
  },
  {
    icon: "BookOpen",
    title: "Request Materi",
    desc: "Fokus belajar bisa kamu tentukan: tajwid, makhraj, tahsin, atau persiapan hafalan. Kurikulum menyesuaikan targetmu.",
  },
  {
    icon: "ChartLine",
    title: "Laporan Progress Berkala",
    desc: "Terima catatan evaluasi tertulis dengan poin perbaikan dan target selanjutnya, sesuai jadwal paket yang kamu pilih.",
  },
  {
    icon: "Users",
    title: "Akses Qurantiva Circle",
    desc: "Komunitas alumni gratis setelah 1 bulan belajar: murajaah bersama, diskon paket privat, dan event eksklusif.",
  },
];

export const METHODS = [
  {
    icon: "Heart",
    name: "Pendekatan Ramah & Menyentuh Hati",
    desc: "Diajar dengan sikap sabar dan penuh kasih sayang. Cocok untuk anak maupun dewasa yang belajar dari nol tanpa rasa takut salah.",
  },
  {
    icon: "Target",
    name: "Berorientasi Tartil Sejak Awal",
    desc: "Fokus pada ketepatan tajwid dan makhraj mulai halaman pertama, bukan sekadar kelancaran atau kecepatan membaca.",
  },
  {
    icon: "FileCheck",
    name: "Sistem Belajar Terstandar",
    desc: "Setiap jilid punya parameter kelulusan baku yang jelas, sehingga kualitas bacaan terjaga konsisten antar pengajar.",
  },
  {
    icon: "Brain",
    name: "Mudah Dipahami Segala Usia",
    desc: "Menggunakan irama tartil yang konstan, membantu anak-anak dan dewasa lebih cepat mengingat bunyi dan gerakan bacaan.",
  },
  {
    icon: "Clock",
    name: "Efektif & Efisien Waktu",
    desc: "Setiap sesi langsung fokus pada koreksi inti, tanpa banyak basa-basi, sehingga waktu belajar dimaksimalkan.",
  },
];

export const PRICING = [
  {
    category: "Paket Privat 30 Menit",
    formTitle: "Paket Praktis",
    duration: "30 menit / sesi",
    slug: "paket-privat-30-menit",
    image: "/assets/paket-kelas-30-menit.webp",
    formImage: "/assets/people/ilda.webp",
    tagline: "Tanpa Rasa Gengsi",
    features: [
      { text: "Sesi privat eksklusif 1-on-1" },
      { text: "Jadwal Menyesuaikan Kamu" },
      { text: "Free Modul & Laporan Perkembangan" },
      { text: "Guru Ngaji Bersertifikat Resmi" },
      { text: "Pemantauan Progress Berkelanjutan" },
      { text: "Akses Qurantiva Circle", gift: true },
    ],
    ctaText: "Pilih Paket",
    tiers: [
      {
        name: "Paket I",
        price: "Rp180.000",
        period: "/ 1 bulan",
        meetings: "4x Pertemuan",
        duration: "Durasi Maksimal 30 Menit / sesi",
        circle: "Akses Qurantiva Circle (1 Bulan)",
      },
      {
        name: "Paket II",
        price: "Rp250.000",
        period: "/ 1 bulan",
        meetings: "6x Pertemuan",
        duration: "Durasi Maksimal 30 Menit / sesi",
        circle: "Akses Qurantiva Circle (1 Bulan)",
        recommended: true,
      },
      {
        name: "Paket III",
        price: "Rp340.000",
        period: "/ 1 bulan",
        meetings: "8x Pertemuan",
        duration: "Durasi Maksimal 30 Menit / sesi",
        circle: "Akses Qurantiva Circle (2 Bulan)",
      },
      {
        name: "Paket IV",
        price: "Rp480.000",
        period: "/ 1 bulan",
        meetings: "12x Pertemuan",
        duration: "Durasi Maksimal 30 Menit / sesi",
        circle: "Akses Qurantiva Circle (3 Bulan)",
      },
    ],
  },
  {
    category: "Paket Privat 60 Menit",
    formTitle: "Paket Advance",
    duration: "60 menit / sesi",
    slug: "paket-privat-60-menit",
    image: "/assets/paket-kelas-60-menit.webp",
    formImage: "/assets/people/izmi-2.webp",
    tagline: "Cepat Fasih",
    features: [
      { text: "Sesi privat eksklusif 1-on-1" },
      { text: "Jadwal Menyesuaikan Kamu" },
      { text: "Free Modul & Laporan Perkembangan" },
      { text: "Guru Ngaji Bersertifikat Resmi" },
      { text: "Pemantauan Progress Berkelanjutan" },
      { text: "Akses Qurantiva Circle", gift: true },
    ],
    ctaText: "Pilih Paket",
    tiers: [
      {
        name: "Paket I",
        price: "Rp300.000",
        period: "/ 1 bulan",
        meetings: "4x Pertemuan",
        duration: "Durasi Maksimal 60 Menit / sesi",
        circle: "Akses Qurantiva Circle (1 Bulan)",
      },
      {
        name: "Paket II",
        price: "Rp450.000",
        period: "/ 1 bulan",
        meetings: "6x Pertemuan",
        duration: "Durasi Maksimal 60 Menit / sesi",
        circle: "Akses Qurantiva Circle (1 Bulan)",
        recommended: true,
      },
      {
        name: "Paket III",
        price: "Rp570.000",
        period: "/ 1 bulan",
        meetings: "8x Pertemuan",
        duration: "Durasi Maksimal 60 Menit / sesi",
        circle: "Akses Qurantiva Circle (2 Bulan)",
      },
      {
        name: "Paket IV",
        price: "Rp800.000",
        period: "/ 1 bulan",
        meetings: "12x Pertemuan",
        duration: "Durasi Maksimal 60 Menit / sesi",
        circle: "Akses Qurantiva Circle (3 Bulan)",
      },
    ],
  },
  {
    category: "Kelas Starter",
    formTitle: "Paket Starter",
    duration: "1 sesi",
    slug: "kelas-starter",
    image: "/assets/kelas-starter.webp",
    formImage: "/assets/people/ayi.webp",
    tagline: "Langkah Pertama",
    features: [
      { text: "Sesi Privat 1-on-1" },
      { text: "Fleksibel 1 sesi" },
      { text: "Pengajar bersertifikat resmi" },
      { text: "Laporan progress" },
      { text: "Kelas Placement Test" },
      { text: "Rekomendasi belajar sesuai kompetensi" },
    ],
    ctaText: "Coba Sekarang",
    tiers: [
      {
        name: "Kelas Starter",
        price: "Rp25.000",
        period: "/ sesi",
        meetings: "1x Pertemuan",
        duration: "Durasi Maksimal 30 Menit",
        circle: "Laporan Evaluasi",
        recommended: true,
      },
    ],
  },
  {
    category: "Kelas Berkelompok",
    formTitle: "Paket Berkelompok",
    duration: "10x Pertemuan / batch",
    slug: "kelas-berkelompok",
    image: "/assets/kelas-berkelompok.webp",
    formImage: "/assets/people/izmi-1.webp",
    tagline: "Hemat & Seru",
    features: [
      { text: "10x Pertemuan Interaktif" },
      { text: "Kelompok Kecil (Maksimal 5 Orang)" },
      { text: "Sesi Durasi 90 Menit" },
      { text: "1-2x seminggu" },
      { text: "Pengajar bersertifikat resmi" },
      { text: "Akses Qurantiva Circle", gift: true },
    ],
    ctaText: "Pilih Berkelompok",
    tiers: [
      {
        name: "Kelas Berkelompok",
        price: "Rp300.000",
        period: "/ batch",
        meetings: "10x Pertemuan",
        duration: "Sesi Durasi 90 Menit",
        circle: "Akses Qurantiva Circle (selama kelas berlangsung)",
      },
    ],
  },
];

export const COMPARISON = {
  programs: ["Kelas Private", "Kelas Starter", "Kelas Berkelompok"],
  groups: [
    {
      category: "Sesi",
      rows: [
        {
          feature: "Sesi Privat 1-on-1",
          values: [{ check: true }, { check: true }, { check: false }],
        },
        {
          feature: "Jadwal Fleksibel (Bebas Atur Waktu)",
          values: [
            { check: true },
            { check: true },
            { check: false, note: "Jadwal tetap" },
          ],
        },
        {
          feature: "Bisa Reschedule / Atur Ulang Sesi",
          values: [
            { check: true, note: "H-1" },
            { check: false },
            { check: false },
          ],
        },
      ],
    },
    {
      category: "Materi & Evaluasi",
      rows: [
        {
          feature: "Laporan Progress Belajar",
          values: [
            { check: true, note: "Setiap sesi" },
            { check: true, note: "Evaluasi awal" },
            { check: true, note: "Berkala" },
          ],
        },
        {
          feature: "Rekap Bacaan & Evaluasi Mentor",
          values: [{ check: true }, { check: true }, { check: false }],
        },
        {
          feature: "Tracker Konsisten Bulanan",
          values: [{ check: true }, { check: false }, { check: false }],
        },
      ],
    },
    {
      category: "Pengajar & Pendampingan",
      rows: [
        {
          feature: "Garansi Bebas Ganti Pengajar",
          values: [{ check: true }, { check: true }, { check: false }],
        },
        {
          feature: "Konsultasi Pendampingan",
          values: [{ check: true }, { check: true }, { check: false }],
        },
      ],
    },
    {
      category: "Komunitas",
      rows: [
        {
          feature: "Akses Qurantiva Circle",
          values: [
            { check: true, note: "1–3 bulan" },
            { check: false },
            { check: true, note: "1 batch" },
          ],
        },
      ],
    },
  ],
};

export const COMMUNITY = [
  {
    icon: "Users",
    title: "Teman Seperjuangan",
    desc: "Temukan orang-orang yang ingin lancar baca Al-Qur'an, sama sepertimu.",
  },
  {
    icon: "Gift",
    title: "Tracker & Reward",
    desc: "Konsisten mengaji? Ada hadiah menanti! Pahala besar dari Allah SWT untuk setiap langkahmu.",
  },
  {
    icon: "BookOpen",
    title: "Kelas Gratis",
    desc: "Mendapat akses kelas gratis yang diadakan sewaktu-waktu untuk anggota komunitas.",
  },
  {
    icon: "Eye",
    title: "Perhatian Khusus",
    desc: "Proses belajarmu dicek secara berkala melalui tracker untuk memastikan perkembangan optimal.",
  },
  {
    icon: "Tag",
    title: "Diskon Eksklusif",
    desc: "Dapatkan diskon spesial untuk pembelian paket privat sebagai anggota circle.",
  },
  {
    icon: "Sparkles",
    title: "Lingkungan Positif",
    desc: "Dikelilingi orang-orang dengan frekuensi yang sama, ingin menjadi versi terbaik dirimu melalui petunjuk Al-Qur'an.",
  },
];

export const CERTIFICATES = [
  {
    title: "Sertifikasi Metode Ummi",
    desc: "Seluruh pengajar memegang lisensi resmi dari Ummi Foundation untuk menjamin standar dan kualitas bacaan.",
  },
  {
    title: "Bersanad Al-Qur'an & Hafidz/ah",
    desc: "Dipandu oleh Hafidz/Hafidzah 30 Juz serta guru yang memiliki jalur keilmuan sanad Al-Qur'an yang bersambung dan teruji.",
  },
  {
    title: "Alumni Pesantren",
    desc: "Pengajar merupakan lulusan dari pondok pesantren pilihan dengan kedalaman ilmu tajwid, makhraj, dan pemahaman Al-Qur'an yang kuat.",
  },
  {
    title: "Akademisi Al-Qur'an",
    desc: "Memiliki latar belakang pendidikan formal di bidang studi Islam, memastikan materi disampaikan secara terstruktur dan mudah dipahami.",
  },
  {
    title: "Berpengalaman & Terlatih Online",
    desc: "Memiliki jam terbang tinggi dalam mengajar serta dilatih khusus untuk menyampaikan materi pembelajaran Al-Qur'an secara interaktif via daring.",
  },
  {
    title: "Sabar & Komunikatif",
    desc: "Dipilih tak hanya dari keilmuan, tapi juga karakter yang ramah, empati, dan sabar dalam membimbing murid privat dari nol tanpa rasa canggung.",
  },
];

export const FAQS = [
  {
    question: "Bagaimana sistem pembelajaran di Qurantiva?",
    answer:
      "Pembelajaran dilakukan secara online interaktif 1-on-1 (privat) atau kelas kelompok kecil via Zoom/Google Meet.",
  },
  {
    question: "Kenapa memilih Qurantiva dibanding belajar mandiri?",
    answer:
      "Belajar membaca Al-Qur'an membutuhkan guru (talaqqi) untuk memastikan ketepatan makhraj dan tajwid secara langsung agar tidak mengubah arti. Di Qurantiva, kamu dibimbing oleh tutor bersertifikasi resmi yang ramah, komunikatif, memiliki kontrol kualitas yang ketat, serta jadwal yang fleksibel.",
  },
  {
    question: "Usia berapa yang bisa ikut Qurantiva?",
    answer:
      "Qurantiva terbuka untuk segala usia, mulai dari anak-anak, remaja, hingga dewasa/pekerja sibuk. Metode yang kami gunakan sangat adaptif sehingga ramah untuk anak-anak dan tetap menyenangkan bagi dewasa yang ingin belajar dari nol lagi.",
  },
  {
    question: "Bagaimana jika berhalangan hadir?",
    answer:
      "Kamu dapat mengajukan reschedule (jadwal ulang) kelas dengan melakukan konfirmasi kepada admin atau tutor maksimal 2 jam sebelum kelas dimulai agar hak kuota belajar kamu tidak hangus.",
  },
  {
    question: "Metode apa yang digunakan di Qurantiva?",
    answer:
      "Kami menggunakan Metode Ummi secara penuh. Metode terstandar ini berfokus pada pendekatan yang sabar, ramah, pembiasaan bacaan tartil sejak awal, serta memiliki parameter kelulusan jilid yang jelas dan terukur.",
  },
  {
    question: "Berapa durasi per pertemuan?",
    answer:
      "Qurantiva menyediakan pilihan durasi fleksibel: Paket Praktis dengan durasi maksimal 30 menit per sesi, Paket Advance 60 menit per sesi, dan Kelas Berkelompok 90 menit per sesi. Durasi 30 menit cocok untuk belajar ringan di sela kesibukan, sementara 60 menit lebih intens untuk progres lebih cepat.",
  },
  {
    question: "Apakah saya bisa memilih gender tutor?",
    answer:
      "Bisa dan sangat disarankan. Demi menjaga kenyamanan dan batasan syar'i, kamu akan dibimbing oleh tutor sesuai gender — laki-laki oleh tutor laki-laki dan perempuan/muslimah oleh tutor wanita (muslimah).",
  },
  {
    question: "Apakah saya akan mendapatkan sertifikat setelah lulus?",
    answer:
      "Ya. Selain fokus utama pada peningkatan kualitas bacaan yang divalidasi langsung oleh guru, kamu yang telah menyelesaikan tingkatan jilid atau level tertentu akan mendapatkan progress report resmi dan sertifikat kelulusan.",
  },
  {
    question:
      "Apakah ada laporan progres berkala setelah sesi mengaji selesai?",
    answer:
      "Ada. Kami menyediakan laporan progres berkala untuk setiap peserta. Setelah sesi selesai, tutor akan memperbarui catatan perkembangan belajar kamu ke dalam dashboard sheet khusus. Sheet ini bisa diakses secara transparan kapan saja, baik oleh peserta maupun tutor, sehingga kamu bisa melihat langsung grafik peningkatan kualitas bacaan kamu dari waktu ke waktu.",
  },
  {
    question: "Apakah ada tes kemampuan terlebih dahulu sebelum mulai mengaji?",
    answer:
      'Ada. Demi menjaga kualitas agar materi belajar pas dengan kemampuan kamu, Qurantiva menyediakan 3 opsi tes yang bisa dipilih sesuai kenyamanan kamu:\n\nOpsi 1: Lewat Kelas Starter (Bertemu Tutor Langsung) - Sesi privat 1-on-1 via Zoom selama 20 menit bersama tutor untuk dicek langsung kemampuannya dan mendapatkan laporan evaluasi resmi. (Infaq kelas starter: Rp25.000).\n\nOpsi 2: Mengisi Placement Test di Formulir Pendaftaran - Saat mengisi form daftar privat, pilih opsi "Ya" pada bagian tes. Kamu cukup menjawab beberapa soal singkat dan mengunggah (upload) rekaman video/audio saat membaca Surat Al-Mu\'minun ayat 1-10. Tim kami akan menganalisisnya dan kamu bisa langsung belajar sesuai level pada pertemuan pertama.\n\nOpsi 3: Tes Langsung di Pertemuan Pertama Mengaji - Jika kamu tidak ingin repot mengisi tes di form atau ikut kelas starter, kamu bisa langsung bayar dan ikut kelas. Namun, pertemuan pertama akan digunakan full oleh tutor untuk menguji kemampuan kamu, sehingga materi belajar yang sesuai baru akan dimulai pada pertemuan kedua.',
  },
  {
    question:
      "Apakah ada program lanjutan setelah saya menyelesaikan kelas di Qurantiva?",
    answer:
      "Ada. Khusus untuk seluruh alumni yang pernah belajar di Qurantiva, kami menyediakan komunitas Qurantiva Circle sebagai wadah untuk terus menjaga kelancaran bacaan, murajaah bersama, dan tetap terhubung dengan lingkungan belajar yang positif.",
  },
  {
    question: "Apa saja yang perlu saya siapkan sebelum kelas dimulai?",
    answer:
      "Kamu hanya perlu menyiapkan perangkat (HP/Laptop) dengan koneksi internet yang stabil, aplikasi Zoom atau Google Meet (buku jilid Metode Ummi akan kami sediakan jika kamu baru mulai dari dasar).",
  },
  {
    question:
      "Bagaimana jika saya benar-benar mulai dari nol dan belum tahu huruf hijaiyah sama sekali?",
    answer:
      "Tidak perlu khawatir. Justru Qurantiva adalah tempat yang paling aman untuk mulai dari nol. Tutor kami dilatih untuk membimbing dengan metode yang sangat sabar, ramah, dan tanpa menghakimi (no-judgmental). Kamu akan diajarkan pelan-pelan dari pengenalan bentuk huruf paling dasar hingga lancar.",
  },
  {
    question:
      "Apakah paket belajar ini otomatis diperpanjang setelah sesi habis?",
    answer:
      "Tidak. Setelah paket pertemuan kamu habis (baik paket 4, 8, atau 12 sesi), admin kami akan mengirimkan konfirmasi terlebih dahulu apakah kamu ingin melanjutkan ke paket berikutnya atau tidak. Tidak ada sistem potong saldo otomatis.",
  },
  {
    question: "Apakah waktu belajar bisa berubah-ubah setiap minggu?",
    answer:
      "Tergantung jenis kelas yang kamu pilih. Untuk Kelas Privat dan Kelas Starter, jadwalnya bersifat fleksibel dan bisa disesuaikan dengan waktu luang kamu. Namun, untuk Kelas Berkelompok, jadwalnya sudah ditetapkan secara tetap sejak awal program demi kenyamanan bersama seluruh peserta dalam kelompok tersebut.",
  },
];

export const PEKERJAAN_OPTIONS = [
  "Pelajar/Mahasiswa",
  "Karyawan Swasta",
  "PNS/ASN",
  "Wiraswasta",
  "Ibu Rumah Tangga",
  "Guru/Dosen",
  "Profesional",
  "Lainnya",
];

export const PAKET_OPTIONS = [
  "Paket Privat 30 Menit - Paket I (4 Sesi) - Rp180.000",
  "Paket Privat 30 Menit - Paket II (6 Sesi) - Rp250.000",
  "Paket Privat 30 Menit - Paket III (8 Sesi) - Rp340.000",
  "Paket Privat 30 Menit - Paket IV (12 Sesi) - Rp480.000",
  "Paket Privat 60 Menit - Paket I (4 Sesi) - Rp300.000",
  "Paket Privat 60 Menit - Paket II (6 Sesi) - Rp450.000",
  "Paket Privat 60 Menit - Paket III (8 Sesi) - Rp570.000",
  "Paket Privat 60 Menit - Paket IV (12 Sesi) - Rp800.000",
  "Kelas Starter (1 Sesi Trial) - Rp25.000",
  "Kelas Berkelompok (10 Sesi) - Rp300.000",
];
