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
  category: "Kreatif & Media" | "Teknologi & IT" | "Bahasa";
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
  | "Desain & Media"
  | "Teknologi / IT"
  | "Prestasi";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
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

export interface CvData {
  profile: {
    brandMark: string;
    fullName: string;
    shortName: string;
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
  };
  highlights: { label: string; value: string; detail: string }[];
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
    role: "Content Media Specialist & Graphic Designer",
    subRoles: [
      "Spesialis Konten Media",
      "Desainer Grafis",
      "Mahasiswa Teknik Informatika",
    ],
    tagline:
      "Mengubah ide visual menjadi konten media cetak dan digital yang berkarakter, didukung latar belakang teknologi informatika.",
    aboutParagraphs: [
      "Saya adalah seorang Desainer Grafis dan Spesialis Konten Media yang percaya diri, bersemangat, dan kreatif dengan pengalaman menangani kebutuhan media cetak maupun digital.",
      "Berawal dari pendidikan kejuruan Teknik Komputer dan Jaringan (TKJ) hingga kini menempuh studi Teknik Informatika di STMIK Pranata Indonesia, saya terbiasa memadukan estetika visual dengan pendekatan teknis yang terstruktur.",
    ],
    locationPublic: "Kota Bekasi, Jawa Barat, Indonesia",
    fullAddressForPrint:
      "Jl. Lumbu Tengah 9A No.366, Bojong Rawalumbu, Kec. Rawalumbu, Kota Bekasi, Jawa Barat 17116",
    availability: "Terbuka untuk Kolaborasi, Freelance & Karier",
    phoneDisplay: "+62 858 1073 4801",
    whatsappUrl: "https://wa.me/6285810734801",
    email: "blackshadiqo@gmail.com",
    // Taruh foto kamu di public/images/profile.jpg lalu ubah nilai di bawah menjadi "/images/profile.jpg"
    avatarImage: "",
  },

  highlights: [
    {
      label: "Pengalaman Industri",
      value: "2023 – 2024",
      detail: "CV. Darusyifa Internasional",
    },
    {
      label: "Fokus Karya",
      value: "Cetak & Digital",
      detail: "Konten Media & Desain Visual",
    },
    {
      label: "Latar Akademik",
      value: "TKJ + TI",
      detail: "Kreativitas & Teknologi",
    },
  ],

  experiences: [
    {
      id: "exp-media-specialist",
      role: "Spesialis Konten Media",
      company: "CV. Darusyifa Internasional",
      period: "2023 – 2024",
      type: "Full-Time",
      summary:
        "Merencanakan dan memproduksi materi konten media untuk kebutuhan komunikasi visual perusahaan di ranah digital maupun cetak.",
      highlights: [
        "Mengelola produksi visual konten media agar selaras dengan identitas brand perusahaan.",
        "Menyiapkan materi visual publikasi untuk berbagai kanal media digital dan cetak.",
        "Slot terbuka: tambahkan pencapaian terukur atau proyek unggulan kamu selama bertugas.",
      ],
      tags: ["Konten Media", "Produksi Visual", "Media Digital"],
    },
    {
      id: "exp-graphic-designer",
      role: "Desainer Grafis",
      company: "CV. Darusyifa Internasional",
      period: "2023 – 2024",
      type: "Full-Time",
      summary:
        "Merancang aset desain grafis dan melakukan penyuntingan foto profesional untuk materi promosi cetak maupun digital.",
      highlights: [
        "Mendesain materi visual promosi cetak dan digital dengan komposisi yang rapi dan menarik.",
        "Melakukan retouching serta penyuntingan foto untuk menjaga kualitas aset visual.",
        "Slot terbuka: tambahkan jenis desain spesifik (kemasan, banner, katalog, atau feed).",
      ],
      tags: ["Desain Grafis", "Editing Foto", "Media Cetak"],
    },
  ],

  educations: [
    {
      id: "edu-stmik",
      institution: "STMIK Pranata Indonesia",
      major: "Teknik Informatika",
      period: "2024 – Sekarang",
      status: "Mahasiswa Aktif (Angkatan 2024/2025)",
      notes:
        "Mengembangkan fondasi rekayasa perangkat lunak, pemrograman web, dan sistem informasi untuk melengkapi keahlian di bidang desain dan media digital.",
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
      name: "Editing Foto",
      level: "Mahir",
      category: "Kreatif & Media",
      description:
        "Retouching, penyesuaian warna, manipulasi visual, dan optimasi aset gambar.",
    },
    {
      name: "Produksi Konten Media",
      level: "Mahir",
      category: "Kreatif & Media",
      description:
        "Penyusunan konsep hingga eksekusi materi konten yang konsisten dengan identitas brand.",
    },
    {
      name: "Teknik Komputer & Jaringan (TKJ)",
      level: "Menengah",
      category: "Teknologi & IT",
      description:
        "Pemahaman dasar perangkat keras, sistem komputer, dan konfigurasi jaringan.",
    },
    {
      name: "Teknik Informatika & Web",
      level: "Menengah",
      category: "Teknologi & IT",
      description:
        "Pengembangan dasar aplikasi & web modern sejalan dengan studi Teknik Informatika.",
    },
    {
      name: "Bahasa Indonesia",
      level: "Aktif",
      category: "Bahasa",
      description: "Komunikasi lisan dan tulisan profesional untuk kebutuhan kerja dan kolaborasi.",
    },
    {
      name: "Bahasa Inggris",
      level: "Menengah–Lanjut",
      category: "Bahasa",
      description: "Membaca dokumentasi teknis, komunikasi profesional, dan referensi desain global.",
    },
  ],

  // Tambahkan software yang biasa kamu pakai di sini (contoh: "Adobe Photoshop", "CorelDRAW", "Canva", "CapCut", dll.)
  toolsPendingNote:
    "Slot tools/software siap diisi (misal: Photoshop, Illustrator, Canva, Premiere/CapCut, Figma).",
  tools: [] as string[],

  // ==========================================================================
  // SLOT PORTOFOLIO KARYA (Siap diganti dengan proyek aslimu)
  // ==========================================================================
  projects: [
    {
      id: "proj-slot-1",
      title: "Slot Karya #1 — Kampanye Konten Digital",
      category: "Konten Media",
      year: "2024",
      clientOrContext: "Template Portofolio • Siap Diisi",
      summary:
        "Slot ini disiapkan untuk menampilkan proyek konten media sosial, carousel edukasi, atau kampanye digital yang pernah kamu tangani.",
      tools: ["Konten Media", "Desain Visual"],
      accentColor: "#F2B705",
      isTemplate: true,
    },
    {
      id: "proj-slot-2",
      title: "Slot Karya #2 — Desain Media Cetak & Branding",
      category: "Desain Grafis",
      year: "2024",
      clientOrContext: "Template Portofolio • Siap Diisi",
      summary:
        "Slot ini disiapkan untuk menampilkan desain poster, brosur, kemasan produk, banner, atau materi cetak lainnya.",
      tools: ["Desain Grafis", "Layout Cetak"],
      accentColor: "#2DD4BF",
      isTemplate: true,
    },
    {
      id: "proj-slot-3",
      title: "Slot Karya #3 — Photo Retouching & Visual Editing",
      category: "Editing Foto",
      year: "2023",
      clientOrContext: "Template Portofolio • Siap Diisi",
      summary:
        "Slot ini disiapkan untuk menampilkan hasil editing foto produk, color grading, atau komposisi visual before–after.",
      tools: ["Editing Foto", "Color Grading"],
      accentColor: "#38BDF8",
      isTemplate: true,
    },
    {
      id: "proj-slot-4",
      title: "Slot Karya #4 — Proyek IT / Website Interaktif",
      category: "IT & Web",
      year: "2025",
      clientOrContext: "Template Portofolio • Siap Diisi",
      summary:
        "Slot ini disiapkan untuk proyek kuliah Teknik Informatika, eksplorasi jaringan TKJ, atau website yang kamu bangun.",
      tools: ["Next.js", "Three.js", "Tailwind CSS"],
      accentColor: "#A78BFA",
      isTemplate: true,
    },
  ],

  // ==========================================================================
  // SLOT SERTIFIKAT & PRESTASI (Siap menampung banyak sertifikat kamu)
  // ==========================================================================
  certificates: [
    {
      id: "cert-slot-1",
      title: "Slot Sertifikat #1 — Kompetensi / Desain",
      issuer: "Nama Penyelenggara / Lembaga",
      year: "2024",
      category: "Desain & Media",
      description:
        "Ruang ini disiapkan untuk daftar sertifikat pelatihan desain grafis, multimedia, atau konten kreatif yang kamu miliki.",
      isTemplate: true,
    },
    {
      id: "cert-slot-2",
      title: "Slot Sertifikat #2 — Keahlian Teknologi / TKJ",
      issuer: "Nama Penyelenggara / Sekolah / Kampus",
      year: "2023",
      category: "Teknologi / IT",
      description:
        "Ruang ini disiapkan untuk sertifikat kompetensi TKJ, seminar IT, atau pelatihan pemrograman & jaringan.",
      isTemplate: true,
    },
    {
      id: "cert-slot-3",
      title: "Slot Prestasi #3 — Penghargaan / Lomba",
      issuer: "Nama Ajang / Institusi",
      year: "2023",
      category: "Prestasi",
      description:
        "Ruang ini disiapkan untuk piagam penghargaan, kejuaraan lomba desain/IT, atau prestasi akademik dan non-akademik.",
      isTemplate: true,
    },
  ],

  socials: [
    {
      label: "Instagram",
      handle: "@username_kamu",
      url: "#",
      isPlaceholder: true,
    },
    {
      label: "LinkedIn",
      handle: "Syaifullah Asshadiq",
      url: "#",
      isPlaceholder: true,
    },
    {
      label: "Behance / Portfolio",
      handle: "behance.net/kamu",
      url: "#",
      isPlaceholder: true,
    },
    {
      label: "GitHub",
      handle: "github.com/kamu",
      url: "#",
      isPlaceholder: true,
    },
  ],
};
