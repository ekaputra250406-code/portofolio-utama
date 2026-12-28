// =========================================================================
// PUSAT DATA PORTOFOLIO (EDIT SEMUA BIODATA, PROYEK, & LINK DI FILE INI)
// =========================================================================

const portfolioData = {
  // Pengaturan umum (berlaku untuk kedua bahasa ID & EN)
  profile: {
    name: "Hidayat Eka Saputra",
    brand: "EKASAPUTRA",
    brandDot: ".",
    location: "Yogyakarta, Indonesia",
    email: "251111016@student.unu-jogja.ac.id",
    github: "https://github.com/ekaputra250406-code",
    linkedin: "", // Isi link LinkedIn jika sudah ada, kosongkan "" jika belum
    cvUrl: "",    // Isi "./public/cv/CV_Eka.pdf" jika file CV sudah siap (otomatis tersembunyi jika "")
    avatarUrl: "./public/images/profile.jpg" // Foto profil di tengah Hero (dot-matrix portrait)
  },

  // Daftar teknologi yang berjalan di marquee strip bawah Hero
  marqueeItems: [
    "Python",
    "Flask Blueprints",
    "PostgreSQL",
    "Supabase Auth",
    "Supabase Storage",
    "Tailwind CSS",
    "JavaScript",
    "HTML5 & CSS3",
    "REST API",
    "Web Security",
    "CSRF Protection",
    "Git & GitHub",
    "Vercel Serverless",
    "Linux Fedora"
  ],

  // Konten Bahasa Indonesia (Default - ?lang=id)
  id: {
    meta: {
      title: "Hidayat Eka Saputra — Full-Stack Web Developer",
      description: "Portofolio dan dokumentasi teknis proyek web Hidayat Eka Saputra, mahasiswa Teknik Informatika di Universitas Nahdlatul Ulama Yogyakarta."
    },
    nav: {
      projects: "Proyek",
      about: "Tentang",
      skills: "Keahlian",
      contact: "Kontak",
      downloadCv: "Unduh CV",
      cta: "Hubungi",
      skip: "Lewati ke konten utama"
    },
    cursor: {
      view: "LIHAT"
    },
    hero: {
      eyebrow: "Tersedia untuk Kolaborasi & Magang",
      // Baris pertama tampil solid putih, baris kedua tampil outline stroke
      titleLine1: "EKA",
      titleLine2: "SAPUTRA",
      rotatorPrefix: "Fokus",
      rotatorItems: [
        "Full-Stack Web Apps",
        "Backend Python & Flask",
        "Arsitektur PostgreSQL",
        "Keamanan Aplikasi Web"
      ],
      lead: "Mahasiswa Teknik Informatika di UNU Yogyakarta yang merancang sistem web full-stack yang aman, terstruktur, dan fungsional dari skema database hingga antarmuka.",
      tags: ["Full-Stack", "Python & Flask", "Web Security"],
      ctaPrimary: "Lihat Proyek",
      ctaSecondary: "Hubungi Saya",
      scrollHint: "Gulir",
      avatarAlt: "Potret dot-matrix Hidayat Eka Saputra",
      stats: [
        { value: "2", label: "Studi Kasus", sub: "1 Live · 1 Dev" },
        { value: "2025", label: "UNU Jogja", sub: "Informatika" },
        { value: "Full-Stack", label: "Spesialisasi", sub: "Web & Security" }
      ]
    },
    projectsSection: {
      kick: "01 · Karya Pilihan",
      title: "Proyek yang telah dirancang & dibangun.",
      subtitle: "Dokumentasi teknis sistem web lengkap dengan arsitektur, alur data, dan penerapan keamanan.",
      btnLive: "Live Demo",
      btnRepo: "GitHub",
      btnCaseStudy: "Studi Kasus",
      btnDevBadge: "Dalam Pengembangan",
      modalLabels: {
        problem: "Latar Belakang & Masalah",
        architecture: "Arsitektur & Struktur Sistem",
        highlights: "Fitur Kunci & Keamanan",
        liveBtn: "Buka Live Demo",
        repoBtn: "Lihat Kode Sumber",
        close: "Tutup"
      }
    },
    projects: [
      {
        id: "koskita",
        index: "01",
        year: "2025",
        featured: true,
        title: "KosKita — Sistem Informasi & Manajemen Kost",
        status: "Live Production",
        isLive: true,
        summary: "Aplikasi web full-stack dengan etalase ketersediaan kamar real-time, portal penghuni, dan dashboard pemilik kost untuk manajemen tagihan serta verifikasi pembayaran.",
        liveUrl: "https://koskita-theta.vercel.app/",
        repoUrl: "https://github.com/ekaputra250406-code/UASPEMWEB",
        image: "./public/images/koskita.png", // Kosongkan "" jika tidak ingin menampilkan preview gambar
        techStack: ["Python", "Flask", "PostgreSQL", "Supabase", "Tailwind CSS", "Vercel"],
        problem: "Calon penghuni sering kesulitan mengecek ketersediaan kamar kost secara transparan, sementara pengelola rentan mengalami selisih pencatatan tagihan bulanan, lambatnya verifikasi bukti transfer, dan keluhan yang tidak terdokumentasi.",
        architecture: "Dibangun dengan arsitektur modular Python Flask Blueprints yang membagi sistem menjadi 3 lapisan akses: Halaman Publik (katalog kamar real-time & pemesanan WhatsApp), Portal Penghuni, dan Panel Pemilik, terhubung ke Supabase PostgreSQL & Storage.",
        highlights: [
          "Katalog publik ketersediaan kamar real-time lengkap dengan galeri foto dan pemesanan langsung via WhatsApp.",
          "Pemisahan hak akses penuh (Role-Based Access Control) antara Pemilik Kost dan Penghuni.",
          "Proses check-in otomatis yang membuatkan akun Supabase Auth, kontrak sewa, dan tagihan awal sekaligus.",
          "Verifikasi bukti pembayaran aman menggunakan Signed URL sementara (5 menit) serta perlindungan CSRF, rate limiting, dan validasi magic bytes upload."
        ]
      },
      {
        id: "sisaku",
        index: "02",
        year: "2025",
        featured: false,
        title: "Sisaku — Manajemen Keuangan Pribadi",
        status: "Dalam Pengembangan",
        isLive: false,
        summary: "Inisiatif pengembangan sistem pencatatan arus kas dan anggaran harian yang terstruktur untuk membantu pengelolaan keuangan mahasiswa.",
        liveUrl: "",
        repoUrl: "https://github.com/ekaputra250406-code/Sisaku",
        image: "./public/images/sisaku.png",
        techStack: ["Web Development", "Database Design", "Git"],
        problem: "Kebutuhan akan pencatatan pengeluaran harian yang ringkas dengan ringkasan kategori otomatis agar pengeluaran bulanan mahasiswa lebih terkontrol.",
        architecture: "Saat ini berada pada tahap perancangan arsitektur repositori, pemodelan entitas transaksi, dan alur anggaran.",
        highlights: [
          "Inisialisasi repositori dan dokumentasi awal proyek di GitHub.",
          "Fokus pada kesederhanaan pencatatan transaksi harian dan ringkasan saldo."
        ]
      }
    ],
    about: {
      kick: "02 · Tentang Saya",
      title: "Kode rapi, struktur jelas, keamanan terukur.",
      paragraphs: [
        "Saya adalah mahasiswa S1 Teknik Informatika di Universitas Nahdlatul Ulama Yogyakarta yang memiliki ketertarikan mendalam pada pengembangan aplikasi web end-to-end—mulai dari perancangan skema database, logika backend, hingga antarmuka pengguna yang bersih.",
        "Dalam setiap pengembangan proyek, saya tidak hanya berfokus agar fitur berjalan, tetapi juga memperhatikan struktur kode yang modular, pemisahan hak akses pengguna, serta praktik keamanan web dasar seperti perlindungan CSRF dan validasi unggahan file."
      ],
      education: {
        label: "Pendidikan",
        degree: "S1 Teknik Informatika",
        institution: "Universitas Nahdlatul Ulama Yogyakarta",
        period: "2025 – Sekarang",
        coursework: "Mata Kuliah Relevan: Pemrograman Web, Basis Data, Algoritma & Struktur Data, Jaringan Komputer."
      },
      principles: {
        label: "Prinsip Rekayasa",
        items: [
          "Arsitektur modular & pemisahan data yang bersih",
          "Keamanan dasar: RBAC, CSRF, rate limiting, dan validasi file",
          "Performa ringan, responsif, dan ramah aksesibilitas"
        ]
      }
    },
    skillsSection: {
      kick: "03 · Keahlian Teknis",
      title: "Alat & teknologi utama.",
      subtitle: "Tumpukan teknologi yang saya gunakan untuk membangun, mengamankan, dan men-deploy aplikasi web.",
      categories: [
        {
          index: "01",
          name: "Backend & Bahasa",
          items: ["Python", "Flask (Blueprints)", "JavaScript", "SQL", "REST API"]
        },
        {
          index: "02",
          name: "Frontend & UI",
          items: ["HTML5", "CSS3", "Tailwind CSS", "Jinja2", "Responsive Design"]
        },
        {
          index: "03",
          name: "Database & Cloud",
          items: ["PostgreSQL", "Supabase Auth", "Supabase Storage", "Vercel Serverless"]
        },
        {
          index: "04",
          name: "Keamanan & Workflow",
          items: ["CSRF & Rate Limiting", "File Magic Bytes Validation", "Git & GitHub", "Linux (Fedora)"]
        }
      ]
    },
    contact: {
      kick: "04 · Kontak",
      title: "Mari bangun sesuatu yang berguna.",
      subtitle: "Terbuka untuk diskusi proyek pengembangan web, kolaborasi belajar, maupun kesempatan magang.",
      btnEmail: "Kirim Email",
      btnCopyEmail: "Salin Email",
      copiedEmail: "Email Disalin",
      btnGithub: "GitHub",
      btnLinkedin: "LinkedIn"
    },
    footer: {
      tagline: "Mahasiswa Teknik Informatika & Full-Stack Web Developer berbasis di Yogyakarta.",
      navHeading: "Navigasi",
      connectHeading: "Tautan",
      llmsLabel: "Ringkasan AI (llms.txt)",
      copyright: "Dibangun dengan HTML, Tailwind, Vanilla JS & arsitektur data modular."
    }
  },

  // Konten Bahasa Inggris (?lang=en)
  en: {
    meta: {
      title: "Hidayat Eka Saputra — Full-Stack Web Developer",
      description: "Portfolio and technical web project documentation of Hidayat Eka Saputra, Informatics student at Universitas Nahdlatul Ulama Yogyakarta."
    },
    nav: {
      projects: "Projects",
      about: "About",
      skills: "Skills",
      contact: "Contact",
      downloadCv: "Download CV",
      cta: "Contact",
      skip: "Skip to main content"
    },
    cursor: {
      view: "VIEW"
    },
    hero: {
      eyebrow: "Open for Collaboration & Internships",
      // First line renders solid white, second line renders outline stroke
      titleLine1: "EKA",
      titleLine2: "SAPUTRA",
      rotatorPrefix: "Focus",
      rotatorItems: [
        "Full-Stack Web Apps",
        "Python & Flask Backend",
        "PostgreSQL Architecture",
        "Web Application Security"
      ],
      lead: "Informatics student at UNU Yogyakarta crafting secure, structured, and functional full-stack web systems from database schema to user interface.",
      tags: ["Full-Stack", "Python & Flask", "Web Security"],
      ctaPrimary: "View Projects",
      ctaSecondary: "Get in Touch",
      scrollHint: "Scroll",
      avatarAlt: "Dot-matrix portrait of Hidayat Eka Saputra",
      stats: [
        { value: "2", label: "Case Studies", sub: "1 Live · 1 Dev" },
        { value: "2025", label: "UNU Jogja", sub: "Informatics" },
        { value: "Full-Stack", label: "Focus", sub: "Web & Security" }
      ]
    },
    projectsSection: {
      kick: "01 · Selected Work",
      title: "Projects designed & built.",
      subtitle: "Technical documentation of web systems complete with architecture, data flow, and security practices.",
      btnLive: "Live Demo",
      btnRepo: "GitHub",
      btnCaseStudy: "Case Study",
      btnDevBadge: "In Development",
      modalLabels: {
        problem: "Background & Problem",
        architecture: "System Architecture",
        highlights: "Key Features & Security",
        liveBtn: "Open Live Demo",
        repoBtn: "View Source Code",
        close: "Close"
      }
    },
    projects: [
      {
        id: "koskita",
        index: "01",
        year: "2025",
        featured: true,
        title: "KosKita — Boarding House Information & Management System",
        status: "Live Production",
        isLive: true,
        summary: "A full-stack web application featuring a real-time public room catalog, tenant portal, and owner dashboard for billing and payment verification.",
        liveUrl: "https://koskita-theta.vercel.app/",
        repoUrl: "https://github.com/ekaputra250406-code/UASPEMWEB",
        image: "./public/images/koskita.png", // Leave "" to hide the image preview
        techStack: ["Python", "Flask", "PostgreSQL", "Supabase", "Tailwind CSS", "Vercel"],
        problem: "Prospective tenants often lack transparent real-time room availability, while owners face manual billing discrepancies, slow transfer verification, and untracked maintenance complaints.",
        architecture: "Built with modular Python Flask Blueprints separating the system into 3 access layers: Public Catalog (real-time room availability & WhatsApp booking), Tenant Portal, and Owner Dashboard backed by Supabase PostgreSQL & Storage.",
        highlights: [
          "Public real-time room availability showcase with photo galleries and direct WhatsApp booking.",
          "Strict Role-Based Access Control separating Boarding House Owners and Tenants.",
          "Automated check-in workflow generating Supabase Auth accounts, tenancy contracts, and initial invoices.",
          "Layered security: temporary 5-minute Signed URLs for payment proofs, CSRFProtect, rate limiting, and file magic bytes validation."
        ]
      },
      {
        id: "sisaku",
        index: "02",
        year: "2025",
        featured: false,
        title: "Sisaku — Personal Finance Management App",
        status: "In Development",
        isLive: false,
        summary: "An ongoing initiative to build a structured daily cash-flow and budgeting tracker tailored for students.",
        liveUrl: "",
        repoUrl: "https://github.com/ekaputra250406-code/Sisaku",
        image: "./public/images/sisaku.png",
        techStack: ["Web Development", "Database Design", "Git"],
        problem: "The need for a lightweight daily expense logger with automated category summaries to keep monthly student budgets on track.",
        architecture: "Currently in the repository structuring, transaction entity modeling, and budgeting workflow phase.",
        highlights: [
          "Clean repository initialization and project documentation on GitHub.",
          "Focused on frictionless daily transaction entry and clear balance summaries."
        ]
      }
    ],
    about: {
      kick: "02 · About Me",
      title: "Clean code, clear structure, measured security.",
      paragraphs: [
        "I am an undergraduate Informatics student at Universitas Nahdlatul Ulama Yogyakarta with a strong interest in end-to-end web application development—from database schema design and backend logic to clean user interfaces.",
        "In every project, I focus not only on making features work, but also on modular code structure, strict role-based access control, and essential web security practices such as CSRF protection and file upload validation."
      ],
      education: {
        label: "Education",
        degree: "B.Sc. in Informatics",
        institution: "Universitas Nahdlatul Ulama Yogyakarta",
        period: "2025 – Present",
        coursework: "Relevant Coursework: Web Programming, Database Systems, Algorithms & Data Structures, Computer Networks."
      },
      principles: {
        label: "Engineering Principles",
        items: [
          "Modular architecture & clean data separation",
          "Foundational security: RBAC, CSRF, rate limiting, and file validation",
          "Lightweight, responsive, and accessible performance"
        ]
      }
    },
    skillsSection: {
      kick: "03 · Technical Skills",
      title: "Core tools & stack.",
      subtitle: "Technologies and engineering tools I use to build, secure, and deploy web applications.",
      categories: [
        {
          index: "01",
          name: "Backend & Languages",
          items: ["Python", "Flask (Blueprints)", "JavaScript", "SQL", "REST API"]
        },
        {
          index: "02",
          name: "Frontend & UI",
          items: ["HTML5", "CSS3", "Tailwind CSS", "Jinja2", "Responsive Design"]
        },
        {
          index: "03",
          name: "Database & Cloud",
          items: ["PostgreSQL", "Supabase Auth", "Supabase Storage", "Vercel Serverless"]
        },
        {
          index: "04",
          name: "Security & Workflow",
          items: ["CSRF & Rate Limiting", "File Magic Bytes Validation", "Git & GitHub", "Linux (Fedora)"]
        }
      ]
    },
    contact: {
      kick: "04 · Contact",
      title: "Let's build something useful.",
      subtitle: "Open to web development discussions, collaborative learning, and internship opportunities.",
      btnEmail: "Send Email",
      btnCopyEmail: "Copy Email",
      copiedEmail: "Email Copied",
      btnGithub: "GitHub",
      btnLinkedin: "LinkedIn"
    },
    footer: {
      tagline: "Informatics Student & Full-Stack Web Developer based in Yogyakarta.",
      navHeading: "Navigation",
      connectHeading: "Links",
      llmsLabel: "AI Summary (llms.txt)",
      copyright: "Built with HTML, Tailwind, Vanilla JS & modular data architecture."
    }
  }
};
