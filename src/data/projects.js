export const projects = [
  {
    id: "mivend",
    title: "MIVEND",
    subtitle: "Platform Web Ekonomi Kreatif & UMKM",
    category: "Web Platform",
    year: "2025",
    role: "Full-stack Developer",
    status: "Selesai",
    emoji: "🛍️",
    accent: { from: "#8b5cf6", to: "#ff4d6d" },
    summary:
      "Menghubungkan UMKM lokal dengan pembeli melalui katalog digital dan peta sebaran usaha berbasis Google Maps API.",
    description:
      "MIVEND lahir dari masalah sederhana: banyak UMKM di sekitar rumah belum punya etalase digital yang mudah ditemukan. Saya membangun platform yang mempertemukan pelaku usaha kreatif dengan calon pembeli, lengkap dengan profil toko, katalog produk, dan titik lokasi pada peta.",
    highlights: [
      "Integrasi Google Maps API untuk menampilkan sebaran UMKM dan titik lokasi toko.",
      "Katalog produk, profil usaha, serta pencarian yang responsif di mobile maupun desktop.",
      "Halaman pengelolaan data UMKM dengan alur input yang ringkas.",
      "Desain antarmuka hangat dan ramah pelaku usaha yang belum terbiasa dengan sistem digital.",
    ],
    tech: ["PHP", "SQL", "JavaScript", "Tailwind CSS", "Google Maps API"],
    links: { demo: null, repo: null },
    note: "Demo publik sedang disiapkan.",
  },
  {
    id: "edquest",
    title: "Edquest",
    subtitle: "Web Komunitas Belajar Interaktif",
    category: "Web Community",
    year: "2025",
    role: "Frontend Developer",
    status: "Deployed",
    emoji: "🎓",
    accent: { from: "#22d3ee", to: "#8b5cf6" },
    summary:
      "Ruang belajar kolaboratif tempat pelajar berbagi materi, bertanya, dan tumbuh bersama lewat pengalaman web yang ringan.",
    description:
      "Edquest adalah eksperimen komunitas belajar berbasis web yang dideploy di Vercel. Fokusnya bukan sekadar menyimpan materi, tetapi membangun rasa memiliki: pengunjung bisa menjelajah topik, membaca catatan, dan menemukan cara belajar yang cocok untuk mereka.",
    highlights: [
      "Struktur halaman yang ringan dan cepat, dioptimalkan untuk deployment Vercel.",
      "Kartu materi dan topik belajar dengan navigasi yang sederhana.",
      "Komponen antarmuka reusable berbasis Vue.js dan Tailwind CSS.",
      "Alur konten yang ramah pelajar: dari eksplorasi topik sampai catatan singkat.",
    ],
    tech: ["Vue.js", "Tailwind CSS", "JavaScript", "Vite", "Vercel"],
    links: { demo: null, repo: null },
    note: "Tautan demo akan ditambahkan setelah rilis publik.",
  },
  {
    id: "iot-stem",
    title: "IoT STEM Projects",
    subtitle: "Sistem Otomasi Berbasis ESP32 & Sensor",
    category: "IoT / STEM",
    year: "2024 — 2025",
    role: "IoT Developer",
    status: "Prototype",
    emoji: "🛰️",
    accent: { from: "#ff4d6d", to: "#f59e0b" },
    summary:
      "Rangkaian proyek STEM yang menghubungkan sensor fisik ke dashboard web untuk memantau dan mengendalikan perangkat secara otomatis.",
    description:
      "Saya merakit beberapa prototipe yang menggabungkan ESP32, sensor, dan antarmuka web. Tujuannya belajar bagaimana data dari dunia nyata — suhu, cahaya, gerak — bisa diproses, dikirim, lalu divisualisasikan menjadi keputusan otomatis.",
    highlights: [
      "Monitoring suhu dan kelembapan secara real-time dari sensor ke dashboard.",
      "Kontrol relay otomatis untuk lampu dan perangkat rumah tangga sederhana.",
      "Prototipe sistem otomasi berbasis aturan ambang batas sensor.",
      "Eksperimen komunikasi perangkat ke server dan visualisasi data di web.",
    ],
    tech: ["ESP32", "C#", "Node.js", "Sensor", "IoT"],
    links: { demo: null, repo: null },
    note: "Dokumentasi rangkaian dan kode tersedia untuk sesi sharing.",
  },
];
