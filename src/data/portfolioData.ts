// Data portofolio - ganti dengan data Anda sendiri

type ProjectLink = { label: string; url: string };

type Project = {
  name: string;
  role: string; // proyek tim: "Tim · peran: …" (bagian yang dikerjakan sendiri)
  description: string;
  tags: string[];
  links: ProjectLink[]; // link pertama = tujuan klik kartu
  note?: string; // tampil kalau tidak ada link
};

const projects: Project[] = [
  {
    name: "TimKita",
    role: "Solo · web, Android, iOS",
    description: "HRIS untuk absensi, cuti, lembur, dan payroll. Karyawan absen lewat aplikasi dengan selfie, GPS, dan validasi wajah. Gaji dihitung lengkap dengan PPh 21 dan BPJS, slipnya terbit dalam PDF.",
    tags: ["Nuxt 4", "Vue 3", "Prisma", "MariaDB", "Flutter", "Firebase"],
    links: [
      { label: "timkita.app", url: "https://timkita.app" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=id.co.akm.hris" },
      { label: "App Store", url: "https://apps.apple.com/id/app/timkita/id6839010086" },
    ],
  },
  {
    name: "AKM Finance",
    role: "Tim · fondasi, pembelian, penjualan, marketplace",
    description: "Aplikasi keuangan PT Abdullah Kreatif Marketing untuk akuntansi, pembelian, penjualan, persediaan, pajak, dan laporan. Pesanan Shopee, TikTok Shop, Lazada, dan Blibli tercatat otomatis sebagai faktur penjualan.",
    tags: ["Go", "Goravel", "PostgreSQL", "Vue 3", "Nuxt UI", "GitHub Actions"],
    links: [{ label: "duzigroup.com", url: "https://duzigroup.com" }],
  },
  {
    name: "Duzi WMS",
    role: "Tim · peran: integrasi HRIS & laporan",
    description: "Sistem gudang internal Duzi untuk stok, barang masuk dan keluar, scan barcode, dan retur. Jadwal shift petugas gudang tersinkron dengan TimKita.",
    tags: ["Laravel 12", "React 19", "TanStack", "MySQL"],
    links: [{ label: "wms.duzi.live", url: "https://wms.duzi.live" }],
  },
  {
    name: "Duzi Official Store",
    role: "Tim · kontributor",
    description: "Toko online resmi Duzi dengan katalog, checkout, ongkir kurir, dan COD. Admin mengelola produk, promosi, pesanan, dan halaman promo.",
    tags: ["Go", "Gin", "MySQL", "Vue 3"],
    links: [{ label: "duzigroup.id", url: "https://duzigroup.id" }],
  },
  {
    name: "Backup App",
    role: "Proyek pribadi",
    description: "Backup server otomatis ke Google Drive dengan kompresi zstd dan enkripsi. Satu binary Rust, lengkap dengan dashboard dan CLI restore.",
    tags: ["Rust", "Askama", "HTMX", "PostgreSQL", "Google Drive API"],
    links: [],
    note: "Repo privat",
  },
  {
    name: "Siabjoyo Absensi Pasar Joyoboyo",
    role: "Perumda Pasar Joyoboyo",
    description: "Absensi karyawan Perumda Pasar Joyoboyo yang terhubung dengan aplikasi mobile. Admin bisa memantau lokasi karyawan secara realtime.",
    tags: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "Firebase", "Golang", "WebSocket"],
    links: [{ label: "siabjoyo.kedirikota.go.id", url: "https://siabjoyo.kedirikota.go.id" }],
  },
];

export const portfolioData = {
  name: "Bryan Rizqi Prakosa",
  title: "Full Stack Developer",
  tagline: "Membangun HRIS, sistem keuangan, dan aplikasi pemerintahan, dari API sampai aplikasi mobile.",
  location: "Kediri, Indonesia",
  timezone: "WIB (UTC+7)",
  email: "bryanprakosa@gmail.com",
  phone: "0896-1824-9012",
  linkedin: "https://linkedin.com/in/bryan-rizqi-prakosa",
  github: "https://github.com/bryanrizqiev",
  photo: "./profile.jpeg", // kosongkan jika ingin pakai avatar inisial
  cv: "./cv.pdf",
  availability: {
    status: "Terbuka untuk kerja",
    detail: ["Full-time", "Remote / Hybrid"],
  },
  stats: [
    { value: "2+", label: "Tahun pengalaman" },
    { value: "7+", label: "Proyek selesai" },
  ],
  bio: "Fullstack Programmer di PT Abdullah Kreatif Marketing. Membangun TimKita, HRIS untuk absensi sampai penggajian yang berjalan di web, Android, dan iOS. Mengembangkan AKM Finance, aplikasi keuangan perusahaan, dari fondasi backend dan frontend sampai modul pembelian, penjualan, dan integrasi marketplace. Sebelumnya membangun sistem informasi pasar di Perumda Pasar Joyoboyo dan sistem ERP berbasis Odoo.",
  skills: [
    { name: "PHP / Laravel", level: "Sangat Mahir" as const },
    { name: "Node.js", level: "Mahir" as const },
    { name: "Python", level: "Mahir" as const },
    { name: "Golang", level: "Mahir" as const },
    { name: "PostgreSQL / MySQL", level: "Mahir" as const },
    { name: "Odoo", level: "Menengah" as const },
    { name: "Data Analyst / Data Scientist", level: "Menengah" as const },
    { name: "React / Vue", level: "Menengah" as const },
    { name: "Docker / DevOps", level: "Menengah" as const },
    { name: "Nuxt", level: "Menengah" as const },
    { name: "Flutter", level: "Menengah" as const },
    { name: "Rust", level: "Menengah" as const },
  ],
  techTags: [
    "PHP / Laravel", "Golang", "Node.js", "TypeScript", "Python",
    "Vue / Nuxt", "React", "Flutter", "Rust", "Prisma",
    "PostgreSQL", "MySQL / MariaDB", "Redis", "Odoo",
    "Tailwind CSS", "Bootstrap", "Linux", "Docker",
    "GitHub Actions", "Firebase", "Git"
  ],
  experience: [
    {
      company: "PT Abdullah Kreatif Marketing",
      role: "Fullstack Programmer",
      period: "Agustus 2026 – Sekarang",
      type: "Full Time",
      mode: "Onsite · Tulungagung",
      description: "Membangun TimKita, HRIS web dan mobile untuk absensi, cuti, lembur, dan payroll. Mengembangkan AKM Finance, aplikasi keuangan perusahaan, dari fondasi sampai modul pembelian, penjualan, dan integrasi marketplace. Menambah fitur di sistem gudang dan toko online.",
      tags: ["Go", "Goravel", "Nuxt", "Vue 3", "Prisma", "Flutter", "PostgreSQL", "Laravel", "React"],
    },
    {
      company: "Perumda Pasar Joyoboyo",
      role: "Full Stack Developer",
      period: "Desember 2025 – Juni 2026",
      type: "Full Time",
      mode: "Onsite · Kediri",
      description: "Mengembangkan dan memelihara sistem informasi untuk manajemen pasar, termasuk sistem absensi, pembayaran digital, dan monitoring transaksi.",
      tags: ["PHP", "Laravel", "Golang", "WebSocket", "Firebase", "MySQL", "Tailwind CSS"],
    },
    {
      company: "PT Adaptiv",
      role: "Junior Odoo Developer",
      period: "Maret 2025 – Mei 2025",
      type: "Full Time",
      mode: "Onsite · Kediri",
      description: "Mengembangkan sistem ERP menggunakan Odoo, termasuk kustomisasi modul, dan integrasi dengan sistem lain.",
      tags: ["Odoo", "PostgreSQL", "Python", "JavaScript", "Telegram Bot"],
    },
    {
      company: "Endavor.id",
      role: "Backend Developer",
      period: "Juni 2024 – November 2024",
      type: "Freelance",
      mode: "Remote · Surabaya",
      description: "Mengembangkan berbagai aplikasi POS dan sistem informasi sekolah, serta membuat fitur akuntansi di sistem informasi sekolah.",
      tags: ["PHP", "Laravel", "MySQL", "Bootstrap", "TypeScript", "Node.js", "Express.js"],
    },
  ],
  projects,
  education: [
    {
      school: "Universitas Nusantara PGRI Kediri",
      major: "Teknik Informatika",
      period: "2021 – 2025",
      gpa: "3.88",
      link: "https://drive.google.com/file/d/1kFWDFJ-z2Q_K2UieOgzdL-qOvI7mgBFw/view",
    },
  ],
  certifications: [
    { name: "Backend Developer Expert", issuer: "Dicoding", year: "2024", link: "https://www.dicoding.com/certificates/MRZMEDQ8RPYQ" },
    { name: "Data Science & AI", issuer: "Startup Campus", year: "2024", link: "https://drive.google.com/file/d/1ieRdiVsaRhUX1AhKIc17Ww3r7y5SlECJ/view" },
    { name: "Mastering Golang", issuer: "Alterra Academy", year: "2023", link: "https://drive.google.com/file/d/18mVkb2Amk1aSvZtreZf-vxV2Yb9k1CoJ/view" },
    { name: "Devops", issuer: "Dicoding", year: "2023", link: "https://www.dicoding.com/certificates/MRZMQ6J0KPYQ" },
  ],
};

export type PortfolioData = typeof portfolioData;
