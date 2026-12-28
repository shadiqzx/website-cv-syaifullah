export type SkillLevel = "Mahir" | "Menengah–Lanjut" | "Menengah" | "Dasar" | "Aktif";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  major: string;
  period: string;
  status: string;
  notes: string;
}

export interface SkillItem {
  name: string;
  level: SkillLevel;
  category: "Kreatif & Media" | "Teknologi & IT" | "F&B & Operasional" | "Bahasa";
  description: string;
}

export type ProjectCategory =
  | "Semua"
  | "Desain Grafis"
  | "Konten Media"
  | "Editing Foto"
  | "IT & Web";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "Semua">;
  year: string;
  clientOrContext: string;
  summary: string;
  tools: string[];
  accentColor: string;
  image?: string;
  liveUrl?: string;
  isTemplate?: boolean;
}

export type CertificateCategory =
  | "Semua"
  | "AI & Automation"
  | "Cyber Security"
  | "Prestasi & Kampus"
  | "Desain & Media";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  date?: string;
  certificateId?: string;
  category: Exclude<CertificateCategory, "Semua">;
  description: string;
  credentialUrl?: string;
  image?: string;
  isTemplate?: boolean;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  isPlaceholder?: boolean;
}

export interface ServiceItem {
  id: string;
  shortTitle: string;
  title: string;
  badge: string;
  inquiryLabel: string;
  summary: string;
  features: string[];
  accentColor: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface CvData {
  profile: {
    brandMark: string;
    fullName: string;
    shortName: string;
    nickname: string;
    role: string;
    subRoles: string[];
    tagline: string;
    aboutParagraphs: string[];
    locationPublic: string;
    fullAddressForPrint: string;
    availability: string;
    phoneDisplay: string;
    whatsappUrl: string;
    email: string;
    avatarImage: string;
    outdoorPortraitImage: string;
    logoImage: string;
  };
  highlights: { label: string; value: string; detail: string }[];
  services: ServiceItem[];
  galleryPhotos: GalleryPhoto[];
  experiences: ExperienceItem[];
  educations: EducationItem[];
  skills: SkillItem[];
  toolsPendingNote: string;
  tools: string[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  socials: SocialLink[];
}

export function withBasePath(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (/^https?:\/\//i.test(assetPath) || assetPath.startsWith("data:")) {
    return assetPath;
  }
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!basePath || assetPath.startsWith(basePath)) {
    return assetPath;
  }
  return `${basePath}${assetPath.startsWith("/") ? assetPath : `/${assetPath}`}`;
}

/**
 * ============================================================================
 * PUSAT DATA CV DIGITAL - SYAIFULLAH ASSHADIQ
 * ============================================================================
 * Kamu cukup mengedit file ini untuk menambah pengalaman, daftar software,
 * karya portofolio, atau sertifikat prestasi tanpa perlu mengubah tampilan UI.
 *
 * Tips menambah gambar profil / karya / sertifikat:
 * 1. Simpan file gambar di folder: public/images/
 *    Contoh foto profil: public/images/profile.jpg -> isi avatarImage: "/images/profile.jpg"
 * 2. Isi path-nya di properti `image` pada item terkait.
 * ============================================================================
 */
export const cvData: CvData = {
  profile: {
    brandMark: "SA.",
    fullName: "Syaifullah Asshadiq",
    shortName: "Syaifullah",
    nickname: "Bang Ipul / Shadiqzx",
    role: "Content Media, Graphic Designer & Web Developer",
    subRoles: [
      "Jasa Pembuatan Website",
      "Spesialis Konten Media",
      "Desainer Grafis",
      "S1 Teknik Informatika",
      "Kreator YouTube (Shadiqzx)",
    ],
    tagline:
      "Menggabungkan kepekaan desain grafis, pengalaman produksi konten media sejak 2017, dan layanan pembuatan website custom untuk pernikahan, acara formal, ucapan ulang tahun, hingga bisnis komersial.",
    aboutParagraphs: [
      "Saya Syaifullah Asshadiq (akrab disapa Bang Ipul atau dikenal secara online sebagai Shadiqzx) — seorang Desainer Grafis, Spesialis Konten Media, Web Developer, sekaligus mahasiswa S1 Teknik Informatika di STMIK Pranata Indonesia.",
      "Saat ini saya juga membuka jasa pembuatan website custom yang responsif dan modern—mulai dari website undangan pernikahan digital, website acara formal/event, web ucapan ulang tahun interaktif, hingga website komersial & company profile untuk bisnis maupun UMKM.",
      "Berbekal pengalaman profesional di CV. Darusyifa Internasional untuk media cetak maupun digital serta perjalanan sebagai konten kreator YouTube sejak 2017 (1,15K+ subscriber & 92K+ tayangan), saya memadukan storytelling visual dengan eksekusi teknis—mulai dari desain UI, tutorial pemrograman & SQL, hingga proyek web Laravel + IoT ESP32 (E-KASRT).",
    ],
    locationPublic: "Kota Bekasi, Jawa Barat, Indonesia",
    fullAddressForPrint:
      "Jl. Lumbu Tengah 9A No.366, Bojong Rawalumbu, Kec. Rawalumbu, Kota Bekasi, Jawa Barat 17116",
    availability: "Open Jasa Pembuatan Web, Freelance & Kolaborasi",
    phoneDisplay: "+62 858 1073 4801",
    whatsappUrl: "https://wa.me/6285810734801",
    email: "blackshadiqo@gmail.com",
    avatarImage: "/images/social/profile-formal.jpg",
    outdoorPortraitImage: "/images/social/portrait-outdoor.webp",
    logoImage: "/images/logo-sa.webp",
  },

  highlights: [
    {
      label: "Jasa Pembuatan Web",
      value: "4 Kategori",
      detail: "Nikahan, Acara Formal, Ucapan Ultah & Komersial",
    },
    {
      label: "Kreator Digital",
      value: "1.15K+ Subs",
      detail: "46 Video & 92K+ Views di YouTube Shadiqzx",
    },
    {
      label: "Pendidikan & Karya",
      value: "S1 TI • E-KASRT",
      detail: "9 Sertifikat & Proyek Smart RT IoT",
    },
  ],

  services: [
    {
      id: "srv-wedding",
      shortTitle: "Website Nikahan",
      title: "Website Undangan Pernikahan Digital",
      badge: "Wedding",
      inquiryLabel: "Website Undangan Pernikahan",
      summary:
        "Undangan pernikahan digital interaktif dengan desain elegan, nama tamu custom, galeri foto prewedding, hitung mundur hari H, peta lokasi, dan konfirmasi RSVP.",
      features: ["Custom Nama Tamu", "RSVP & Ucapan", "Peta GPS & Countdown", "Musik Latar"],
      accentColor: "#F2B705",
    },
    {
      id: "srv-formal",
      shortTitle: "Acara Formal",
      title: "Website Acara Formal & Event Resmi",
      badge: "Formal Event",
      inquiryLabel: "Website Acara Formal / Event",
      summary:
        "Website rapi dan kredibel untuk seminar, wisuda, gathering, syukuran, rapat organisasi, hingga undangan acara resmi lengkap dengan rundown & registrasi.",
      features: ["Rundown & Info Acara", "Registrasi Kehadiran", "Tampilan Mobile Rapi", "Akses Cepat"],
      accentColor: "#2DD4BF",
    },
    {
      id: "srv-birthday",
      shortTitle: "Web Ucapan Ultah",
      title: "Website Ucapan Ulang Tahun & Momen Spesial",
      badge: "Birthday & Gift",
      inquiryLabel: "Website Ucapan Ulang Tahun",
      summary:
        "Hadiah digital personal penuh animasi untuk kejutan ulang tahun, anniversary, atau momen berkesan dengan galeri foto, musik, dan surat ucapan interaktif.",
      features: ["Animasi Kejutan", "Galeri Kenangan", "Pesan Personal", "Link Khusus"],
      accentColor: "#F472B6",
    },
    {
      id: "srv-commercial",
      shortTitle: "Web Komersial",
      title: "Website Komersial, UMKM & Company Profile",
      badge: "Commercial",
      inquiryLabel: "Website Komersial / Bisnis",
      summary:
        "Website profesional untuk bisnis, toko, brand lokal, hingga landing page promosi produk dengan integrasi langsung ke order WhatsApp dan performa kencang.",
      features: ["Company Profile / Katalog", "CTA Order WhatsApp", "SEO Friendly", "Responsif Semua Layar"],
      accentColor: "#38BDF8",
    },
  ],

  galleryPhotos: [
    {
      id: "photo-portrait",
      src: "/images/social/portrait-outdoor.webp",
      caption: "Potret Santai — Bekasi",
      sourceLabel: "Instagram @poelnextdoor",
      sourceUrl: "https://www.instagram.com/poelnextdoor/p/DJ9LQsRywbb/",
    },
    {
      id: "photo-mountain-nature",
      src: "/images/social/mountain-nature.webp",
      caption: "Eksplorasi Alam & Perjalanan",
      sourceLabel: "Instagram @poelnextdoor",
      sourceUrl: "https://www.instagram.com/poelnextdoor/p/DGTgWYfTq7C/",
    },
    {
      id: "photo-mountain-team",
      src: "/images/social/mountain-team.webp",
      caption: "Kebersamaan & Komunitas",
      sourceLabel: "Instagram @poelnextdoor",
      sourceUrl: "https://www.instagram.com/poelnextdoor/p/CutdtFUrQGg/",
    },
  ],

  experiences: [
    {
      id: "exp-freelance-web",
      role: "Freelance Web Developer — Jasa Pembuatan Website",
      company: "Layanan Independen (Bekasi & Online)",
      period: "Sekarang (Open Order)",
      type: "Jasa & Freelance",
      summary:
        "Menyediakan jasa perancangan dan pembuatan website custom siap pakai untuk kebutuhan personal, acara resmi, hingga bisnis komersial.",
      highlights: [
        "Membangun website undangan pernikahan digital, website acara formal/event, serta web ucapan ulang tahun beranimasi.",
        "Mengembangkan website komersial, company profile UMKM, dan landing page terintegrasi WhatsApp yang responsif di desktop maupun HP.",
      ],
      tags: ["Web Nikahan", "Acara Formal", "Ucapan Ultah", "Web Komersial"],
    },
    {
      id: "exp-media-specialist",
      role: "Spesialis Konten Media",
      company: "CV. Darusyifa Internasional",
      period: "Juni 2023 – 2024",
      type: "Full-Time",
      summary:
        "Merencanakan dan memproduksi materi konten media untuk kebutuhan komunikasi visual perusahaan di ranah digital maupun cetak.",
      highlights: [
        "Mengelola produksi visual konten media agar selaras dengan identitas brand perusahaan.",
        "Menyiapkan materi visual publikasi untuk berbagai kanal media digital dan cetak.",
      ],
      tags: ["Konten Media", "Produksi Visual", "Media Digital"],
    },
    {
      id: "exp-graphic-designer",
      role: "Desainer Grafis",
      company: "CV. Darusyifa Internasional",
      period: "Juni 2023 – 2024",
      type: "Full-Time",
      summary:
        "Merancang aset desain grafis dan melakukan penyuntingan foto profesional untuk materi promosi cetak maupun digital.",
      highlights: [
        "Mendesain materi visual promosi cetak dan digital dengan komposisi yang rapi dan menarik.",
        "Melakukan retouching serta penyuntingan foto untuk menjaga kualitas aset visual.",
      ],
      tags: ["Desain Grafis", "Editing Foto", "Media Cetak"],
    },
    {
      id: "exp-warung-domoro",
      role: "Spesialis Bagian Dapur & Penyaji Makanan (F&B)",
      company: "Warung Domoro — Area United Tractors",
      period: "6 Bulan",
      type: "F&B / Operasional",
      summary:
        "Bertugas di bagian dapur dan penyajian makanan (Food & Beverage) selama 6 bulan di Warung Domoro, area United Tractors.",
      highlights: [
        "Membantu persiapan bahan makanan serta proses memasak menu harian sederhana.",
        "Menyajikan makanan kepada pelanggan secara rapi, cepat, dan ramah.",
        "Menjaga kebersihan area dapur, peralatan masak, dan meja penyajian.",
      ],
      tags: ["F&B", "Bagian Dapur", "Penyaji Makanan"],
    },
    {
      id: "exp-youtube-creator",
      role: "Content Creator & Video Producer",
      company: "YouTube Channel Shadiqzx",
      period: "2017 – Sekarang",
      type: "Personal Brand",
      summary:
        "Memproduksi 46+ konten video mulai dari showcase kreatif, short movie, hingga tutorial pemrograman & dokumentasi proyek Teknik Informatika dengan total 92.000+ tayangan.",
      highlights: [
        "Mengembangkan channel hingga 1.150+ subscriber dan 92.130+ total tayangan organik.",
        "Membuat tutorial teknis (Visual Basic & SQL Server, demo E-KASRT Laravel) serta video dokumentasi kuliah (KPL PT TVRI & PT INTI Bandung).",
      ],
      tags: ["YouTube", "Video Editing", "Storytelling", "Tutorial IT"],
    },
  ],

  educations: [
    {
      id: "edu-stmik",
      institution: "STMIK Pranata Indonesia",
      major: "S1 Teknik Informatika",
      period: "September 2024 – Sekarang",
      status: "Mahasiswa Aktif (Angkatan 2024/2025)",
      notes:
        "Mendalami rekayasa perangkat lunak, pemrograman web (Laravel & Next.js), basis data SQL/MySQL, serta integrasi perangkat IoT.",
    },
    {
      id: "edu-smk",
      institution: "SMK PGRI Rawalumbu",
      major: "Teknik Komputer dan Jaringan (TKJ)",
      period: "2020 – 2023",
      status: "Lulus",
      notes:
        "Mempelajari dasar infrastruktur komputer, konfigurasi jaringan, perangkat keras, dan pemecahan masalah teknis.",
    },
    {
      id: "edu-smp",
      institution: "SMP Negeri 16 Bekasi",
      major: "Sekolah Menengah Pertama",
      period: "Alumni",
      status: "Lulus",
      notes: "Pendidikan menengah pertama di Kota Bekasi.",
    },
  ],

  skills: [
    {
      name: "Desain Grafis",
      level: "Mahir",
      category: "Kreatif & Media",
      description:
        "Perancangan visual komunikasi untuk kebutuhan media cetak maupun konten digital.",
    },
    {
      name: "Editing Foto & Konten Video",
      level: "Mahir",
      category: "Kreatif & Media",
      description:
        "Retouching foto, penyesuaian warna, serta produksi & pengeditan video untuk YouTube dan media sosial.",
    },
    {
      name: "Produksi Konten Media",
      level: "Mahir",
      category: "Kreatif & Media",
      description:
        "Penyusunan konsep hingga eksekusi materi konten yang konsisten dengan identitas brand.",
    },
    {
      name: "Web & Full-Stack Development",
      level: "Menengah",
      category: "Teknologi & IT",
      description:
        "Membuat website nikahan, acara formal, web ucapan ultah, serta website komersial menggunakan Next.js, TypeScript, Laravel/PHP, MySQL, dan Tailwind CSS.",
    },
    {
      name: "IoT, Jaringan (TKJ) & Desktop",
      level: "Menengah",
      category: "Teknologi & IT",
      description:
        "Integrasi mikrokontroler ESP32 RFID (Web Serial), Visual Basic + SQL, serta dasar jaringan komputer.",
    },
    {
      name: "Memasak & Persiapan Dapur",
      level: "Menengah",
      category: "F&B & Operasional",
      description:
        "Keahlian memasak harian pada umumnya, menyiapkan bahan masakan, serta menjaga kebersihan dapur.",
    },
    {
      name: "Penyajian Makanan (F&B)",
      level: "Menengah",
      category: "F&B & Operasional",
      description:
        "Menata dan menyajikan makanan dengan rapi serta melayani pelanggan dengan baik.",
    },
    {
      name: "Bahasa Indonesia",
      level: "Aktif",
      category: "Bahasa",
      description:
        "Komunikasi lisan dan tulisan profesional untuk kebutuhan kerja, presentasi, dan pembuatan konten.",
    },
    {
      name: "Bahasa Inggris",
      level: "Menengah–Lanjut",
      category: "Bahasa",
      description:
        "Membaca dokumentasi teknis, komunikasi profesional, dan referensi desain/teknologi global.",
    },
  ],

  toolsPendingNote:
    "Tools terverifikasi dari proyek GitHub & konten IT:",
  tools: [
    "Laravel 11 & PHP",
    "MySQL",
    "Next.js & TypeScript",
    "Three.js & Tailwind CSS",
    "ESP32 RFID / Arduino C++",
    "Visual Basic & SQL Server",
    "Git & GitHub Actions",
    "YouTube Content Production",
  ],

  // ==========================================================================
  // PORTOFOLIO KARYA NYATA (GitHub, YouTube & Slot Karya Desain)
  // ==========================================================================
  projects: [
    {
      id: "proj-ekasrt",
      title: "E-KASRT — Sistem Informasi Keuangan & Smart RT Digital",
      category: "IT & Web",
      year: "2026",
      clientOrContext: "Proyek S1 Teknik Informatika • GitHub @shadiqzx",
      summary:
        "Platform tata kelola RT modern berbasis Laravel 11 dengan antarmuka Executive Glassmorphism, manajemen 26 tabel database, loket tap e-KTP iuran warga, serta integrasi perangkat keras IoT ESP32 RFID untuk Posyandu Digital.",
      tools: ["Laravel 11", "PHP", "MySQL", "ESP32 RFID IoT", "Glassmorphism UI"],
      accentColor: "#2DD4BF",
      liveUrl: "https://github.com/shadiqzx/E-KASRT",
    },
    {
      id: "proj-youtube-shadiqzx",
      title: "Channel YouTube Shadiqzx — Konten Kreatif & Tutorial IT",
      category: "Konten Media",
      year: "2017 – 2026",
      clientOrContext: "1.15K+ Subscribers • 46 Video • 92K+ Views",
      summary:
        "Channel media digital sejak 2017 berisi showcase kreatif, short movie ('Cermin Retak'), dokumentasi KPL (PT TVRI & PT INTI Bandung), hingga video tutorial teknis Visual Basic–SQL Server dan demo aplikasi E-KASRT.",
      tools: ["YouTube", "Video Production", "Storytelling", "Edukasi IT"],
      accentColor: "#F2B705",
      image: "/images/social/portrait-outdoor.webp",
      liveUrl: "https://www.youtube.com/@ShadiqzxChannel",
    },
    {
      id: "proj-digital-cv-3d",
      title: "Website Digital Curriculum Vitae 3D Interaktif",
      category: "IT & Web",
      year: "2026",
      clientOrContext: "Personal Web App • Live on GitHub Pages",
      summary:
        "Portofolio CV interaktif dengan objek 3D WebGL (Three.js), kartu ID Pass putar 3D, galeri sertifikat dengan zoom modal, Mode HR Ringkas siap cetak PDF, dan pipeline CI/CD GitHub Actions.",
      tools: ["Next.js", "TypeScript", "Three.js", "Framer Motion", "Tailwind CSS"],
      accentColor: "#38BDF8",
      liveUrl: "https://shadiqzx.github.io/",
    },
    {
      id: "proj-slot-design",
      title: "Slot Karya Desain Grafis & Editing Foto",
      category: "Desain Grafis",
      year: "2023 – 2026",
      clientOrContext: "Template Portofolio • Siap Upload Karya Cetak/Digital",
      summary:
        "Ruang khusus untuk menampilkan hasil desain grafis, materi cetak, kemasan, atau karya photo retouching terbaik.",
      tools: ["Desain Grafis", "Media Cetak", "Editing Foto"],
      accentColor: "#A78BFA",
      isTemplate: true,
    },
  ],

  // ==========================================================================
  // SERTIFIKAT & PRESTASI (Diurutkan dari terbaru)
  // ==========================================================================
  certificates: [
    {
      id: "cert-uipath-ioh-2026",
      title: "Automation Webinar: UiPath x IOH",
      issuer: "UiPath x Indosat Ooredoo Hutchison & ONE Indonesia",
      year: "2026",
      date: "24 September 2026",
      certificateId: "19861/ONE-WEBINAR-SERTIF/IX/2026",
      category: "AI & Automation",
      description:
        "Partisipasi aktif dalam Automation Webinar bersama UiPath, Indosat Ooredoo Hutchison (IOH), drife, dan Orbit Nasional Edukasi (ONE Indonesia).",
      image: "/images/certificates/uipath-ioh-automation-2026.jpg",
    },
    {
      id: "cert-digistar-telkom-2026",
      title: "Digistar Talk UNAIR: Introduction to Artificial Intelligence & Google Colab",
      issuer: "PT Telkom Indonesia (Persero) Tbk & Universitas Airlangga",
      year: "2026",
      date: "16 Mei 2026",
      certificateId: "1223/CC-UNAIR/DIGICLUB/V/2026",
      category: "AI & Automation",
      description:
        "Peserta Digistar Talk Universitas Airlangga dengan tema 'Introduction to Artificial Intelligence: Basics and Google Colab Understanding the Exploring'.",
      image: "/images/certificates/digistar-telkom-ai-2026.jpg",
    },
    {
      id: "cert-merdeka-siber-ai-vuln-2026",
      title: "From Scan to Exploit — AI-Assisted Risk Based Vulnerability Pipeline",
      issuer: "Merdeka Siber",
      year: "2026",
      date: "03 Mei 2026",
      certificateId: "MS-WBRB0501-2026-022",
      category: "Cyber Security",
      description:
        "Peserta sharing session keamanan siber mengenai pipeline penilaian kerentanan berbasis risiko dengan dukungan kecerdasan buatan.",
      image: "/images/certificates/merdeka-siber-ai-vuln-2026.jpg",
    },
    {
      id: "cert-idn-n8n-2026",
      title: "Webinar: Belajar Membuat AI Assistant dengan N8N",
      issuer: "ID-Networkers (IDN.ID)",
      year: "2026",
      date: "23 April 2026",
      category: "AI & Automation",
      description:
        "Peserta webinar praktik membangun AI Assistant dan otomasi workflow menggunakan N8N bersama ID-Networkers.",
      image: "/images/certificates/idn-n8n-ai-assistant-2026.jpg",
    },
    {
      id: "cert-merdeka-siber-bugbounty-2026",
      title: "Metodologi Bug Bounty: From Recon to Real Target",
      issuer: "Merdeka Siber",
      year: "2026",
      date: "29 Maret 2026",
      certificateId: "MS-WBRB0304-2025-142",
      category: "Cyber Security",
      description:
        "Peserta sharing session keamanan siber yang membahas metodologi bug bounty mulai dari tahap reconnaissance hingga pengujian target nyata.",
      image: "/images/certificates/merdeka-siber-bug-bounty-2026.jpg",
    },
    {
      id: "cert-unida-k3-2025",
      title: "Seminar Nasional K3: Penguatan Budaya K3 Berkelanjutan",
      issuer: "Program Studi K3 Universitas Darussalam Gontor (UNIDA)",
      year: "2025",
      date: "02 Desember 2025",
      certificateId: "51/UNIDA/F.6-s/KM/V/1447",
      category: "Prestasi & Kampus",
      description:
        "Sertifikat penghargaan sebagai peserta pada Seminar Nasional K3 bertema 'Penguatan Budaya K3 Berkelanjutan Menuju Lingkungan Kerja yang Aman dan Produktif'.",
      image: "/images/certificates/unida-k3-seminar-2025.jpg",
    },
    {
      id: "cert-stmik-pkkmb-2025",
      title: "Pengenalan Kehidupan Kampus Bagi Mahasiswa Baru (PKKMB)",
      issuer: "STMIK Pranata Indonesia",
      year: "2025",
      date: "20 September 2025",
      certificateId: "251096040021",
      category: "Prestasi & Kampus",
      description:
        "Sertifikat resmi peserta pembekalan mahasiswa baru Tahun Akademik 2025/2026 Ganjil di STMIK Pranata Indonesia, Bekasi.",
      image: "/images/certificates/stmik-pkkmb-2025.jpg",
    },
    {
      id: "cert-iq-test-2025",
      title: "IQ Test Certificate — Cognitive Performance (Score: 112)",
      issuer: "Cognitive Performance Assessment",
      year: "2025",
      date: "15 April 2025",
      certificateId: "IQ25-4A7B-9C3D-EF61",
      category: "Prestasi & Kampus",
      description:
        "Sertifikat penyelesaian uji kemampuan kognitif dengan capaian skor IQ 112.",
      image: "/images/certificates/iq-test-score-112-2025.jpg",
    },
    {
      id: "cert-beiuc-bootcamp-2025",
      title: "Zillenials Rawalumbu Bootcamp: Adventure of Faith",
      issuer: "Bekasi Islamic Youth Community (BeIUC Rawalumbu)",
      year: "2025",
      date: "18–19 Januari 2025",
      category: "Prestasi & Kampus",
      description:
        "Sertifikat penghargaan atas partisipasi sebagai peserta dalam kegiatan bootcamp kepemudaan di Megamendung, Bogor.",
      image: "/images/certificates/beiuc-zillenials-bootcamp-2025.jpg",
    },
  ],

  socials: [
    {
      label: "Instagram",
      handle: "@poelnextdoor",
      url: "https://www.instagram.com/poelnextdoor/",
    },
    {
      label: "YouTube",
      handle: "@ShadiqzxChannel",
      url: "https://www.youtube.com/@ShadiqzxChannel",
    },
    {
      label: "Facebook",
      handle: "Syaifullah Asshadiq (@superrodiqq)",
      url: "https://web.facebook.com/superrodiqq",
    },
    {
      label: "GitHub",
      handle: "@shadiqzx",
      url: "https://github.com/shadiqzx",
    },
  ],
};
