/* Data Utama */

window.DATA = {

  //Pengaturan Situs
  situs: {
    judulTab: "Alpanza Triadie · PORTFOLIO",
    deskripsi: "Portfolio pribadi — proyek, keahlian, dan sertifikat.",
    efekTap: true,
    musik: true,
    volumeMusik: 0.4,
    zonaWaktu: "Asia/Jakarta",
    labelZona: "WIB",
  },

  //Warna Dari Tema nya
  tema: {
    utama:      "#e60012",
    utamaGelap: "#a3000c",
    hitam:      "#0b0b0d",
    putih:      "#f6f4ef",
  },

  //Latar Belakang Tiap Halaman
  latar: {
    home:       "assets/menus/home",
    proyek:     null,
    keahlian:   "assets/menus/skills",
    sertifikat: null,
    tentang:    "assets/menus/about",
    kontak:     "assets/menus/contact",
  },

  //Latar khusus tampilan HP (layar tegak/portrait). Isi null untuk pakai latar lanskap di atas.
  latarHP: {
    home:       "assets/menus/mobile/home.webp",
    keahlian:   "assets/menus/mobile/skills.webp",
    tentang:    "assets/menus/mobile/about.webp",
    kontak:     "assets/menus/mobile/contact.webp",
  },

  //Halaman Profile
  profil: {
    nama1: "Alpanza",
    nama2: "Triadie",
    namaLengkap: "Alpanza Triadie",
    labelAtasKiri: "Portfolio - Panz-08",
    labelAtasKanan: "Bogor · Teknik Komputer dan Jaringan",
    pembuka: "Lihat karya saya",
    peran: ["Network Engineer", "Programmer", "Web Developer", "Game Developer", "Novelis"],
    tagline: "Hi, aku Alpanza Triadie seorang pelajar dari SMK Putra Pakuan dengan Jurusan Keahlian adalah Teknik Komputer dan Jaringan (TKJ)",
  },

  // Halaman Proyek
  proyek: {
    judulHalaman: "PROYEK",
    labelUnggulan: "Unggulan",
    unggulan: [
      {
        judul: "Web-Based Game Strategy",
        tag: "Web-Game", warna: "#3dff6e", live: true,
        gambar: "assets/proyek/web-based-game.webp",
        url: "https://panz-08.github.io/Web-Based-Strategy-Game/", tombol: "Mainkan di Web →",
        deskripsi: "Proyek game strategy dengan web yang bisa dimainkan.",
      },
      {
        judul: "Web sekolah",
        tag: "Web - Design", warna: "#3dff6e", live: true,
        gambar: "assets/proyek/school.webp",
        url: "https://panz-08.github.io/Web-Sekolah/", tombol: "Lihat Web →",
        deskripsi: "Web sekolah simple.",
      },
      {
        judul: "Portfolio Simple",
        tag: "Web - Design", warna: "#3dff6e", live: true,
        gambar: "assets/proyek/porto-s.webp",
        url: "https://porto-simple-wheat.vercel.app/", tombol: "Lihat Web →",
        deskripsi: "Portfolio simple yang no lag dan minimalis.",
      },
      {
        judul: "API Streaming Anime",
        tag: "API", warna: "#3dff6e", live: true,
        gambar: "assets/proyek/api.webp",
        url: "https://anime-streaming-api-panzy.vercel.app/", tombol: "Lihat API →",
        deskripsi: "API Streaming Anime.",
      },
      {
        judul: "Web Streaming Anime",
        tag: "Web - Design", warna: "#3dff6e", live: true,
        gambar: "assets/proyek/stream.webp",
        url: "https://anime-streaming-omega-ten.vercel.app/", tombol: "Lihat Web →",
        deskripsi: "Web UI Streaming Anime.",
      },
      {
        judul: "Web Baca Komik",
        tag: "Web - Design", warna: "#3dff6e", live: true,
        gambar: "assets/proyek/komik.webp",
        url: "https://lembar-komik-ui.vercel.app/", tombol: "Lihat Web →",
        deskripsi: "Web UI Baca Komik.",
      },
      {
        judul: "API Komik (Pengembangan)",
        tag: "API", warna: "#3dff6e", live: true,
        gambar: "assets/proyek/api.webp",
        url: "https://komik-api-pengembangan.vercel.app/", tombol: "Lihat API →",
        deskripsi: "API Dari Baca Komik.",
      },
      {
        judul: "Wibu-CLI",
        tag: "CLI", warna: "#3dff6e", live: true,
        gambar: "assets/proyek/wibu-cli.webp",
        url: "https://github.com/panz-08/wibu-cli", tombol: "Lihat GitHub →",
        deskripsi: "Wibu CLI adalah tempat nonton anime dari terminal..",
      },
    ],

    github: {
      username: "panz-08",
      labelBagian: "Semua repositori",
      sembunyikan: ["Panz-08",],
      maksimal: 12,
    },
  },

  keahlian: {
    judulHalaman: "KEAHLIAN",
    grup: [
      { nama: "Networking", item: [
        ["Dasar Jaringan", 90],
        ["Keamanan Jaringan", 86],
        ["Teknologi Jaringan", 81],
        ["Administrasi Sistem Jaringan", 77],
        ["Konfigurasi", 75],
        ["Perencanaan Jaringan", 69],
      ]},
      { nama: "Full Stack", item: [
        ["JavaScript / TypeScript", 75],
        ["PHP - MySQL - PostgreSQL", 70],
        ["Node JS - Rest API", 60],
        ["Python - Flask - Fast API", 55],
      ]},
      { nama: "Game Dev", item: [
        ["GDScript - Godot Engine", 80],
        ["C# - Unity Engine", 60],
        ["C++ - Unreal Engine", 35],
      ]},
      { nama: "Machine Learning & AI Development", item: [
        ["Python - PyTorch - OpenCV", 35],
        ["Data Structures", 30],
        ["Probabilitas", 20],
        ["Statistik", 15],
        ["Algoritma", 15]
      ]},
      { nama: "Bahasa", item: [
        ["Bahasa Indonesia", 100],
        ["Bahasa Inggris", 55],
      ]},
    ],
  },

  //Halaman Sertifikat
  sertifikat: {
    judulHalaman: "SERTIFIKAT",
    semua: "Semua",
    lihat: "Lihat sertifikat",
    verifikasi: "Verifikasi ↗",
    daftar: [
      {
        judul: "Networking Basics",
        penerbit: "Cisco Networking Academy",
        tanggal: "01 Agustus 2026",
        kategori: "Jaringan",
        gambar: "assets/sertifikat/NetBas.png",
        link: "https://www.credly.com/badges/f33801b6-8f47-41f6-8cef-3235396277bf/public_url",
        id: "",
      },
      {
        judul: "Operating Systems Basics",
        penerbit: "Cisco Networking Academy",
        tanggal: "09 Agustus 2026",
        kategori: "Sistem Komputer",
        gambar: "assets/sertifikat/Ops-Sys.png",
        link: "https://www.netacad.com/recognitions/verify/8ce8449d-feda-416c-b9b0-ad7c5fa546f1",
        id: "",
      },
      {
        judul: "Computer Hardware Basics",
        penerbit: "Cisco Networking Academy",
        tanggal: "01 Agustus 2026",
        kategori: "Sistem Komputer",
        gambar: "assets/sertifikat/Com-Hard-Bas.png",
        link: "https://www.credly.com/badges/56c79576-999d-4fbf-a3bf-d2eb0116e38d/public_url",
        id: "",
      },
      {
        judul: "Introduction to IoT and Digital Transformation",
        penerbit: "Cisco Networking Academy",
        tanggal: "31 Juli 2026",
        kategori: "Informasi Teknologi",
        gambar: "assets/sertifikat/Int-IoT.png",
        link: "https://www.credly.com/badges/81879a93-2bd8-4ab9-8159-864cd90db2da/public_url",
        id: "",
      },
      {
        judul: "Exploring IoT with Cisco Packet Tracer",
        penerbit: "Cisco Networking Academy",
        tanggal: "02 Agustus 2026",
        kategori: "Informasi Teknologi",
        gambar: "assets/sertifikat/E-IoT.png",
        link: "https://www.credly.com/badges/81879a93-2bd8-4ab9-8159-864cd90db2da/public_url",
        id: "",
      },
      {
        judul: "Exploring Networking with Cisco Packet Tracer",
        penerbit: "Cisco Networking Academy",
        tanggal: "02 Agustus 2026",
        kategori: "Komputer Jaringan",
        gambar: "assets/sertifikat/E-Net.png",
        link: "",
        id: "",
      },
      {
        judul: "Getting Started with Cisco Packet Tracer",
        penerbit: "Cisco Networking Academy",
        tanggal: "31 Juli 2026",
        kategori: "Komputer Jaringan",
        gambar: "assets/sertifikat/Get-Start-With-CPT.png",
        link: "",
        id: "",
      },
      {
        judul: "Introduction to Data Science",
        penerbit: "Cisco Networking Academy",
        tanggal: "01 November 2026",
        kategori: "Data Sains",
        gambar: "assets/sertifikat/Int-Data-Sciene.png",
        link: "https://www.netacad.com/recognitions/verify/d12eaba4-48a8-4e4b-ab97-b99087d0b1e3",
        id: "",
      },
      {
        judul: "Using Computer and Mobile Devices",
        penerbit: "Cisco Networking Academy",
        tanggal: "01 November 2026",
        kategori: "Informasi Teknologi",
        gambar: "assets/sertifikat/Use-Mobile.png",
        link: "https://www.netacad.com/recognitions/verify/59868b60-8d25-4ec8-a18e-e42670ad8f97",
        id: "",
      },
    ],
  },

  // Halaman Tentang
  tentang: {
    judulHalaman: "TENTANG",
    foto: "assets/Foto.png",
    keteranganFoto: "Alpanza Triadie · Bogor",
    paragraf: [
      "Teknologi tidak melemahkan manusia tetapi <strong>menyempurnakan</strong> manusia.",
      "Saya merupakan siswa kelas XII SMK Putra Pakuan Bogor dengan <span class=\"stamp\">Jurusan</span> Teknik Komputer dan Jaringan (TKJ). Saya memiliki ketertarikan terhadap dunia teknologi informasi, khususnya jaringan komputer, administrasi sistem, dan keamanan siber.",
      "Saya memiliki pengalaman Praktik Kerja Lapangan (PKL) di PT Tato, khususnya pada bagian Produksi, area Recond. Selama PKL, saya terlibat dalam proses roll, reconditioning cetakan, serta penanganan dan pemindahan material.",
      "Diluar pembelajaran teknologi, saya memiliki ketertarikan terhadap filsafat, literatur, dan pengembangan pengetahuan. Saya percaya bahwa kemampuan berpikir kritis, keterbukaan terhadap perspektif baru, dan kemauan untuk terus belajar merupakan hal penting dalam menghadapi perkembangan zaman",
      "Saat ini, saya berfokus mengembangkan kemampuan di bidang IT dan mencari kesempatan untuk memperoleh pengalaman, mengerjakan proyek, serta memperluas wawasan di lingkungan teknologi profesional. Saya memiliki ketertarikan untuk berkembang menjadi Network Engineer dan Mendalami bidang Cybersecurity.",
    ],
    // CV Guah
    cv: {
      file: "CV_Alpanza-Triadie_XII-TKJ-1.pdf",
      label: "⬇ Unduh CV (PDF)",
      namaUnduh: "CV-Alpanza-Triadie.pdf",
    },
  },

  // Halaman Kontak
  kontak: {
    judulHalaman: "KONTAK",
    pengantar: "Saya terbuka untuk <strong>pekerjaan, proyek freelance, dan kolaborasi</strong>. Kirim pesan lewat formulir di bawah, atau hubungi saya lewat salah satu tautan ini:",
    tautan: [
      { label: "Email ✉",      url: "mailto:astrapanz08@gmail.com" },
      { label: "WhatsApp ↗",   url: "https://wa.me/6281234567890" },
      { label: "LinkedIn ↗",   url: "https://www.linkedin.com/in/alpanza-triadie-730b99424/" },
      { label: "GitHub ↗",     url: "https://github.com/panz-08" },
      { label: "Instagram ↗",  url: "https://www.instagram.com/panza_08" },
    ],

    //Formulir
    formulir: {
      aktif: true,
      emailTujuan: "astrapanz08@gmail.com",
    },
  },


  // Antarmuka Bahasa
  teks: {
    menu: { proyek: "PROYEK", keahlian: "KEAHLIAN", sertifikat: "SERTIFIKAT", tentang: "TENTANG", kontak: "KONTAK" },
    kembali: "ESC · Kembali",
    petunjukDesktop: [["↑↓", "Pilih"], ["Enter", "Buka"], ["Esc", "Kembali"]],
    petunjukSentuh: "Ketuk menu untuk membuka",
    musikNyala: "Musik: nyala", musikMati: "Musik: mati",
    musikHint: "Ketuk di mana saja untuk menyalakan musik ♪",
    repoMemuat: "Menghubungi GitHub…",
    repoJumlah: "repositori · langsung dari GitHub",
    repoGagal: "GitHub tidak dapat dihubungi saat ini",
    repoTanpaDeskripsi: "Belum ada deskripsi, tapi kodenya bisa bicara sendiri.",
    lihatGithub: "Lihat di GitHub →",
    sedangLive: "LIVE", sorotan: "SOROTAN",
    formJudul: "Kirim pesan",
    formNama: "Nama", formEmail: "Email kamu", formPesan: "Pesan",
    formKirim: "Kirim ➤",
    formIsiSemua: "Isi ketiga kolom dulu ya.",
    formMengirim: "Mengirim…",
    formBerhasil: "Terkirim! Saya akan segera membalas.",
    formGagal: "Layanan tidak terjangkau, membuka aplikasi email kamu…",
    formSubjek: "Pesan dari portfolio:",
    tutup: "Tutup",
    berikutnya: "Berikutnya", kembaliMenu: "Kembali ke menu",
    geser: "Geser kiri / kanan untuk pindah halaman",
    salin: "Salin email ⧉", tersalin: "Email tersalin ✓",
  },
};
