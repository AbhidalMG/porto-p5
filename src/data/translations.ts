export type Lang = 'id' | 'en';

export interface ExperienceItem {
  id: string;
  arcana: string;
  tarotImage: string;
  iconType: 'leader' | 'organization' | 'academic' | 'tech';
  rank: number | 'MAX';
  starsFilled: number;
  idContent: {
    shortTitle: string;
    fullRole: string;
    organization: string;
    period: string;
    summary: string;
    highlights: string[];
  };
  enContent: {
    shortTitle: string;
    fullRole: string;
    organization: string;
    period: string;
    summary: string;
    highlights: string[];
  };
}

export const experiencesData: ExperienceItem[] = [
  {
    id: 'border-wisuda',
    arcana: 'EMPEROR',
    tarotImage: '/assets/p5/tarot-emperor.png',
    iconType: 'leader',
    rank: 'MAX',
    starsFilled: 10,
    idContent: {
      shortTitle: 'Ketua Pelaksana Border Wisuda',
      fullRole: 'Ketua Pelaksana Border Wisuda POLBAN',
      organization: 'HIMPUNAN MAHASISWA TEKNIK INFORMATIKA (HIMAKOM)',
      period: '2026 // SELESAI',
      summary:
        'Memimpin perencanaan strategis, koordinasi lintas divisi, dan eksekusi lapangan acara penyambutan wisudawan Jurusan Teknik Komputer dan Informatika.',
      highlights: [
        'Mengkoordinasikan seluruh panitia lintas divisi untuk memastikan alur acara berjalan tepat waktu dan kondusif.',
        'Mengelola manajemen risiko, perizinan kampus, serta komunikasi antara mahasiswa, panitia, dan pihak jurusan.',
        'Menyelesaikan seluruh rangkaian perayaan wisuda dengan partisipasi aktif massa himpunan.',
      ],
    },
    enContent: {
      shortTitle: 'Chief Organizer — Graduation Border',
      fullRole: 'Chief Executive of Graduation Border Event',
      organization: 'INFORMATICS STUDENT ASSOCIATION (HIMAKOM POLBAN)',
      period: '2026 // COMPLETED',
      summary:
        'Led strategic planning, cross-division coordination, and on-site execution for the Informatics Engineering graduation tribute ceremony.',
      highlights: [
        'Coordinated multi-division committee teams to ensure seamless event flow and crowd management.',
        'Managed campus permits, risk mitigation, and liaison communication between students and department officials.',
        'Successfully delivered the full graduation celebration with high student engagement.',
      ],
    },
  },
  {
    id: 'psda-himakom',
    arcana: 'HIEROPHANT',
    tarotImage: '/assets/p5/tarot-hierophant.png',
    iconType: 'organization',
    rank: 8,
    starsFilled: 8,
    idContent: {
      shortTitle: 'Staf Muda PSDA HIMAKOM',
      fullRole: 'Staf Muda Pengembangan Sumber Daya Anggota (PSDA)',
      organization: 'HIMPUNAN MAHASISWA TEKNIK INFORMATIKA (HIMAKOM POLBAN)',
      period: '2026 - SEKARANG // AKTIF',
      summary:
        'Berperan aktif dalam kaderisasi, pemetaan potensi mahasiswa baru, serta penguatan solidaritas internal anggota himpunan.',
      highlights: [
        'Merancang dan memfasilitasi program pengembangan kapasitas serta bonding anggota himpunan.',
        'Mendampingi proses adaptasi akademik dan keorganisasian mahasiswa baru Teknik Informatika.',
        'Mengevaluasi kebutuhan pelatihan soft-skill dan kepemimpinan di lingkungan internal himpunan.',
      ],
    },
    enContent: {
      shortTitle: 'Junior Staff — Member Resource Dev.',
      fullRole: 'Junior Staff of Member Resource Development (PSDA)',
      organization: 'INFORMATICS STUDENT ASSOCIATION (HIMAKOM POLBAN)',
      period: '2026 - PRESENT // ACTIVE',
      summary:
        'Actively involved in student cadre development, member potential mapping, and internal solidarity programs.',
      highlights: [
        'Designed and facilitated capacity-building workshops and internal bonding initiatives.',
        'Mentored incoming Informatics freshmen in academic and organizational adaptation.',
        'Evaluated soft-skill and leadership training needs across student cohorts.',
      ],
    },
  },
  {
    id: 'asisten-lab',
    arcana: 'MAGICIAN',
    tarotImage: '/assets/p5/tarot-magician.png',
    iconType: 'academic',
    rank: 'MAX',
    starsFilled: 10,
    idContent: {
      shortTitle: 'Asisten Praktikum & Dev Sistem',
      fullRole: 'Asisten Praktikum Pemrograman Web & Basis Data',
      organization: 'LABORATORIUM KOMPUTASI POLITEKNIK NEGERI BANDUNG',
      period: '2025 // SELESAI',
      summary:
        'Membimbing mahasiswa dalam implementasi praktis pengembangan web fullstack dan perancangan basis data relasional.',
      highlights: [
        'Membimbing lebih dari 60 mahasiswa selama sesi praktikum HTML, CSS, JavaScript, Laravel, dan SQL.',
        'Menyusun modul latihan studi kasus terstruktur serta melakukan review kode tugas mingguan.',
        'Membangun Sistem Informasi Perpustakaan jurusan untuk mendigitalisasi pencatatan peminjaman buku.',
      ],
    },
    enContent: {
      shortTitle: 'Lab Assistant & Systems Developer',
      fullRole: 'Web Programming & Database Lab Assistant',
      organization: 'COMPUTING LABORATORY, POLITEKNIK NEGERI BANDUNG',
      period: '2025 // COMPLETED',
      summary:
        'Guided students through hands-on fullstack web development and relational database design.',
      highlights: [
        'Mentored 60+ students in practical sessions covering HTML, CSS, JavaScript, Laravel, and SQL.',
        'Authored structured case-study lab modules and conducted weekly assignment code reviews.',
        'Built the department Library Information System to digitize book loan tracking.',
      ],
    },
  },
  {
    id: 'tech-committee',
    arcana: 'CHARIOT',
    tarotImage: '/assets/p5/tarot-chariot.png',
    iconType: 'tech',
    rank: 'MAX',
    starsFilled: 10,
    idContent: {
      shortTitle: 'Divisi Teknologi & Publikasi Digital',
      fullRole: 'Koordinator & Staf Teknologi Acara Kampus',
      organization: 'PANITIA HACKATHON & INFORMATICS FESTIVAL',
      period: '2024 - 2025 // SELESAI',
      summary:
        'Menangani infrastruktur digital pendaftaran peserta, otomasi notifikasi jadwal, dan publikasi web acara.',
      highlights: [
        'Membangun landing page pendaftaran peserta dan dashboard pengumuman jadwal lomba secara real-time.',
        'Mengotomasi pengiriman tiket dan pengingat jadwal peserta menggunakan script Python & Telegram Bot.',
        'Memastikan stabilitas sistem informasi selama rangkaian kompetisi berlangsung.',
      ],
    },
    enContent: {
      shortTitle: 'Tech & Digital Publication Division',
      fullRole: 'Event Technology & Automation Staff',
      organization: 'HACKATHON & INFORMATICS FESTIVAL COMMITTEE',
      period: '2024 - 2025 // COMPLETED',
      summary:
        'Engineered digital participant registration infrastructure, schedule automation, and event web platforms.',
      highlights: [
        'Built participant registration landing pages and real-time competition schedule dashboards.',
        'Automated ticket delivery and schedule reminders using Python scripts and Telegram Bot API.',
        'Maintained information system stability throughout the multi-day competition.',
      ],
    },
  },
];

export interface ProjectScreenshot {
  src: string;
  label: string;
  captionId: string;
  captionEn: string;
  accent: string;
}

export interface ProjectDossier {
  title: string;
  summary: string;
  objective: string;
  features: string[];
  role: string;
  screenshots: ProjectScreenshot[];
}

export const translations = {
  id: {
    nav: {
      profile: 'PROFIL',
      experience: 'PENGALAMAN',
      projects: 'PROYEK',
      skills: 'SKILL',
      contact: 'KONTAK',
    },
    hud: {
      confirm: 'Confirm',
      back: 'Back',
      commandHub: 'KEMBALI KE MENU',
      hintDefault: 'Arahkan kursor ke pita menu untuk memilih target infiltrasi!',
      hints: {
        profile: 'Lihat status Confidant Abhidal, bio lengkap, & kartu Arcana The Seeker!',
        experience: 'Buka Confidant Bond Hub! Cek riwayat organisasi, kepanitiaan, & kerja.',
        projects: 'Buka Mementos Requests! Klik kartu proyek untuk membuka Mission Dossier.',
        skills: 'Periksa Social Stats pentagon & daftar Skill Card Persona 5.',
        contact: 'Kirim Calling Card ke Abhidal dan mulai misi kolaborasi baru!',
      },
    },
    profile: {
      pageTitle: 'PROFIL',
      role: 'MAHASISWA TEKNIK INFORMATIKA / FULLSTACK DEV',
      campus: 'POLITEKNIK NEGERI BANDUNG',
      bio: [
        'Saya mahasiswa Teknik Informatika yang paling senang ketika ide di kepala berubah jadi aplikasi yang bisa dipakai orang lain.',
        'Di luar kuliah saya mengerjakan proyek kecil, ikut lomba, dan membantu teman yang baru belajar pemrograman.',
      ],
      learningLabel: 'TARGET SAAT INI:',
      learning: 'Astro dan GSAP. Situs ini adalah hasil latihannya.',
      cta: 'LIHAT MISI PROYEK →',
    },
    experience: {
      pageTitle: 'PENGALAMAN',
      rosterSub: 'CONFIDANT ROSTER',
      promptText: 'Detail pengalaman mana yang ingin kamu periksa?',
      commandLabel: 'COMMAND // EXPERIENCE',
      rosterBtn: 'ROSTER',
      milestonesTitle: 'KEY MILESTONES & IMPACT',
    },
    projects: {
      pageTitle: 'PROYEK',
      subLabel: 'MEMENTOS REQUESTS // 04 MISSIONS',
      clickHint: '[ KLIK UNTUK DETAIL MISI ]',
      demoBtn: 'EXECUTE (DEMO)',
      demoPrivate: 'DEMO PRIVATE',
      repoBtn: 'INSPECT CODE (GITHUB)',
      modal: {
        objectiveTitle: 'TARGET OBJECTIVE',
        featuresTitle: 'EXECUTED FEATURES',
        arsenalTitle: 'EQUIPPED ARSENAL',
        roleLabel: 'ROLE',
        launchDemo: 'LAUNCH LIVE DEMO',
        inspectCode: 'INSPECT CODE (GITHUB)',
        close: 'ESC / CLOSE ✕',
        prev: '< PREV',
        next: 'NEXT >',
      },
      items: [
        {
          title: 'SISTEM INFORMASI PERPUSTAKAAN',
          summary:
            'Aplikasi web untuk mencatat peminjaman buku di perpustakaan jurusan. Petugas langsung melihat buku yang terlambat dikembalikan.',
          objective:
            'Menggantikan pencatatan buku manual di perpustakaan jurusan yang sering menimbulkan keterlambatan deteksi denda dan ketidakcocokan stok koleksi.',
          features: [
            'Katalog pencarian buku real-time berdasarkan judul, penulis, dan kategori.',
            'Sistem sirkulasi peminjaman-pengembalian dengan kalkulasi denda otomatis.',
            'Dashboard petugas yang menyorot daftar buku jatuh tempo dan statistik bulanan.',
          ],
          role: 'FULLSTACK DEVELOPER',
          screenshots: [
            {
              src: '',
              label: 'SLIDE 01 // DASHBOARD VIEW',
              captionId: 'Ringkasan stok buku, peminjaman aktif, dan daftar jatuh tempo harian.',
              captionEn: 'Overview of book inventory, active loans, and daily overdue alerts.',
              accent: '#e60012',
            },
            {
              src: '',
              label: 'SLIDE 02 // CIRCULATION LOG',
              captionId: 'Tabel transaksi peminjaman-pengembalian dengan kalkulasi denda otomatis.',
              captionEn: 'Loan & return transaction log with automated overdue fine calculation.',
              accent: '#7a0010',
            },
            {
              src: '',
              label: 'SLIDE 03 // CATALOG SEARCH',
              captionId: 'Pencarian katalog instan berdasarkan ISBN, judul, penulis, dan rak.',
              captionEn: 'Instant catalog search by ISBN, title, author, and shelf location.',
              accent: '#1a1a1a',
            },
          ],
        },
        {
          title: 'CATATAN KEUANGAN MAHASISWA',
          summary:
            'Aplikasi Android untuk mencatat pemasukan dan pengeluaran bulanan, lengkap dengan grafik per kategori.',
          objective:
            'Membantu mahasiswa memantau arus kas harian dan batas anggaran bulanan lewat antarmuka mobile yang cepat diisi dalam hitungan detik.',
          features: [
            'Input transaksi cepat dengan kategori kustom (makan, kos, tugas, hiburan).',
            'Visualisasi grafik ringkasan pengeluaran mingguan & bulanan.',
            'Sinkronisasi cloud real-time menggunakan Firebase Authentication & Firestore.',
          ],
          role: 'MOBILE DEVELOPER',
          screenshots: [
            {
              src: '',
              label: 'SLIDE 01 // EXPENSE RADAR',
              captionId: 'Grafik kategori pengeluaran bulanan dan sisa saldo harian.',
              captionEn: 'Monthly expense category chart and remaining daily budget.',
              accent: '#e60012',
            },
            {
              src: '',
              label: 'SLIDE 02 // QUICK ENTRY',
              captionId: 'Form input transaksi cepat dengan pilihan kategori ikonik.',
              captionEn: 'Fast transaction input form with custom category chips.',
              accent: '#141414',
            },
            {
              src: '',
              label: 'SLIDE 03 // CLOUD SYNC',
              captionId: 'Sinkronisasi akun Firebase untuk backup riwayat antar perangkat.',
              captionEn: 'Firebase account sync for cross-device transaction backup.',
              accent: '#7a0010',
            },
          ],
        },
        {
          title: 'BOT JADWAL KULIAH',
          summary:
            'Bot Telegram yang mengirim pengingat jadwal kuliah dan tenggat tugas setiap pagi.',
          objective:
            'Mengurangi risiko mahasiswa terlewat jadwal kelas pengganti atau tenggat pengumpulan tugas dengan notifikasi otomatis langsung ke Telegram.',
          features: [
            'Pengingat terjadwal setiap pagi berisi daftar mata kuliah, ruangan, dan dosen.',
            'Perintah interaktif (/hariini, /tugas, /tambah) untuk manajemen tenggat pribadi.',
            'Penjadwalan background ringan berbasis Python & Telegram Bot API.',
          ],
          role: 'BACKEND & AUTOMATION ENGINEER',
          screenshots: [
            {
              src: '',
              label: 'SLIDE 01 // MORNING BRIEFING',
              captionId: 'Pesan digest otomatis pukul 06:30 berisi jadwal kuliah & ruang kelas.',
              captionEn: 'Automated 06:30 AM digest listing daily classes & room numbers.',
              accent: '#181818',
            },
            {
              src: '',
              label: 'SLIDE 02 // TASK COMMANDS',
              captionId: 'Interaksi /tugas dan /tambah untuk mencatat deadline praktikum.',
              captionEn: 'Interactive /tasks and /add commands for lab deadline tracking.',
              accent: '#e60012',
            },
            {
              src: '',
              label: 'SLIDE 03 // CRON SCHEDULER',
              captionId: 'Worker Python ringan yang memantau antrean notifikasi harian.',
              captionEn: 'Lightweight Python worker monitoring daily notification queues.',
              accent: '#7a0010',
            },
          ],
        },
        {
          title: 'PORTOFOLIO PHANTOM THIEF',
          summary:
            'Situs yang sedang kamu buka. Dibangun ulang dengan Astro + GSAP mengikuti estetika UI/UX Persona 5.',
          objective:
            'Menciptakan portofolio interaktif yang membuang tata letak web konvensional dan menghadirkan pengalaman HUD permainan 60fps.',
          features: [
            'Command Hub berlapis dengan gugusan bintang monokrom, pita poligon, & kursor quickTo.',
            'Transisi View Transitions diagonal wipe GSAP + efek Showtime khusus halaman Kontak.',
            'Sistem dwibahasa instan (ID/EN), audio SFX sintetis, & Modal Mission Dossier.',
          ],
          role: 'UI/UX & CREATIVE DEVELOPER',
          screenshots: [
            {
              src: '',
              label: 'SLIDE 01 // COMMAND HUB',
              captionId: 'Menu utama 4-layer dengan 5 pita poligon melengkung & render Joker.',
              captionEn: '4-layer Command Hub with 5 curved polygon ribbons & Joker render.',
              accent: '#e60012',
            },
            {
              src: '',
              label: 'SLIDE 02 // MEMENTOS & CONFIDANT',
              captionId: 'Split-screen Mementos Requests & Confidant Bond Hub interaktif.',
              captionEn: 'Interactive split-screen Mementos Requests & Confidant Bond Hub.',
              accent: '#141414',
            },
            {
              src: '',
              label: 'SLIDE 03 // SHOWTIME TRANSITION',
              captionId: 'Animasi diagonal wipe GSAP, SFX sintetis, & Calling Card stempel.',
              captionEn: 'GSAP diagonal wipe, synthesized SFX, & Calling Card stamp climax.',
              accent: '#7a0010',
            },
          ],
        },
      ] as ProjectDossier[],
    },
    skills: {
      pageTitle: 'SKILL',
      subLabel: 'SOCIAL STATS & SKILL CARDS',
      equippedLabel: 'EQUIPPED SKILL CARDS',
      meanings: [
        'Dasar ilmu komputer & arsitektur sistem',
        'Bahasa pemrograman, framework, & tooling',
        'Lomba, hackathon, & pemecahan masalah',
        'Organisasi, kepemimpinan, & kolaborasi',
        'Desain antarmuka, animasi, & presentasi',
      ],
    },
    contact: {
      pageTitle: 'TAKE YOUR PROJECT',
      subTitle: 'SEND A CALLING CARD TO ABHIDAL',
      flavor:
        'Punya ide aplikasi, proyek web, atau misi kolaborasi? Tulis target misimu dan kirim Calling Card sekarang!',
      senderLabel: 'CODENAME / NAMA',
      senderPlaceholder: 'e.g. Morgana',
      emailLabel: 'KONTAK / EMAIL',
      emailPlaceholder: 'nama@domain.com',
      msgLabel: 'ISI MISI / PESAN',
      msgPlaceholder: 'Ceritakan target proyek atau kolaborasi...',
      submitBtn: 'SEND CALLING CARD!',
      downloadCv: 'UNDUH CV',
      stampMain: 'MISSION START!',
      stampSub: 'CALLING CARD SENT TO ABHIDAL',
    },
  },
  en: {
    nav: {
      profile: 'PROFILE',
      experience: 'EXPERIENCE',
      projects: 'PROJECTS',
      skills: 'SKILLS',
      contact: 'CONTACT',
    },
    hud: {
      confirm: 'Confirm',
      back: 'Back',
      commandHub: 'BACK TO MENU',
      hintDefault: 'Hover over any menu ribbon to preview your infiltration target!',
      hints: {
        profile: "Inspect Abhidal's Confidant status, full bio, & The Seeker Arcana card!",
        experience: 'Open Confidant Bond Hub! Check organizational, committee, & work history.',
        projects: 'Open Mementos Requests! Click a project card to inspect its Mission Dossier.',
        skills: 'Inspect interactive Social Stats pentagon & Persona 5 Skill Cards.',
        contact: 'Send a Calling Card to Abhidal and start a new collaboration mission!',
      },
    },
    profile: {
      pageTitle: 'PROFILE',
      role: 'INFORMATICS ENGINEERING STUDENT / FULLSTACK DEV',
      campus: 'POLITEKNIK NEGERI BANDUNG',
      bio: [
        'I am an Informatics Engineering student who loves turning ideas in my head into real, usable web applications.',
        'Outside of classes, I build side projects, join hackathons, and mentor peers who are just getting started with programming.',
      ],
      learningLabel: 'CURRENT TARGET:',
      learning: 'Astro and GSAP. This portfolio is the live result of that training.',
      cta: 'VIEW PROJECT MISSIONS →',
    },
    experience: {
      pageTitle: 'EXPERIENCE',
      rosterSub: 'CONFIDANT ROSTER',
      promptText: 'Whose details do you want to view?',
      commandLabel: 'COMMAND // EXPERIENCE',
      rosterBtn: 'ROSTER',
      milestonesTitle: 'KEY MILESTONES & IMPACT',
    },
    projects: {
      pageTitle: 'PROJECTS',
      subLabel: 'MEMENTOS REQUESTS // 04 MISSIONS',
      clickHint: '[ CLICK FOR MISSION DOSSIER ]',
      demoBtn: 'EXECUTE (DEMO)',
      demoPrivate: 'DEMO PRIVATE',
      repoBtn: 'INSPECT CODE (GITHUB)',
      modal: {
        objectiveTitle: 'TARGET OBJECTIVE',
        featuresTitle: 'EXECUTED FEATURES',
        arsenalTitle: 'EQUIPPED ARSENAL',
        roleLabel: 'ROLE',
        launchDemo: 'LAUNCH LIVE DEMO',
        inspectCode: 'INSPECT CODE (GITHUB)',
        close: 'ESC / CLOSE ✕',
        prev: '< PREV',
        next: 'NEXT >',
      },
      items: [
        {
          title: 'LIBRARY INFORMATION SYSTEM',
          summary:
            'Web application to track book loans in the department library, alerting staff immediately on overdue returns.',
          objective:
            'Replace manual paper-based book logging in the department library that caused delayed fine tracking and inventory mismatches.',
          features: [
            'Real-time book catalog search by title, author, and category.',
            'Loan & return circulation workflow with automated overdue fine calculation.',
            'Staff dashboard highlighting due-today books and monthly circulation stats.',
          ],
          role: 'FULLSTACK DEVELOPER',
          screenshots: [],
        },
        {
          title: 'STUDENT FINANCE TRACKER',
          summary:
            'Android app to record monthly income and expenses, complete with category breakdown charts.',
          objective:
            'Help students monitor daily cash flow and monthly budgets through a fast mobile UI built for quick entry.',
          features: [
            'Rapid transaction logging with custom categories (meals, rent, coursework, leisure).',
            'Weekly & monthly spending breakdown charts.',
            'Real-time cloud sync powered by Firebase Authentication & Firestore.',
          ],
          role: 'MOBILE DEVELOPER',
          screenshots: [],
        },
        {
          title: 'CLASS SCHEDULE BOT',
          summary:
            'Telegram bot that sends daily class schedule reminders and assignment deadlines every morning.',
          objective:
            'Prevent missed reschedule classes or assignment deadlines by delivering automated morning briefings straight to Telegram.',
          features: [
            'Automated morning digest listing courses, rooms, and lecturers.',
            'Interactive commands (/today, /tasks, /add) for personal deadline tracking.',
            'Lightweight background scheduler built with Python & Telegram Bot API.',
          ],
          role: 'BACKEND & AUTOMATION ENGINEER',
          screenshots: [],
        },
        {
          title: 'PHANTOM THIEF PORTFOLIO',
          summary:
            'The site you are exploring right now. Rebuilt with Astro + GSAP following Persona 5 UI/UX aesthetics.',
          objective:
            'Break away from conventional web templates and craft a 60fps interactive game-HUD portfolio experience.',
          features: [
            'Layered Command Hub with monochrome star clusters, polygon ribbons, & quickTo cursor.',
            'GSAP diagonal wipe View Transitions + Showtime cut-in for the Contact page.',
            'Instant bilingual switcher (ID/EN), synthesized Web Audio SFX, & Mission Dossier Modal.',
          ],
          role: 'UI/UX & CREATIVE DEVELOPER',
          screenshots: [],
        },
      ] as ProjectDossier[],
    },
    skills: {
      pageTitle: 'SKILLS',
      subLabel: 'SOCIAL STATS & SKILL CARDS',
      equippedLabel: 'EQUIPPED SKILL CARDS',
      meanings: [
        'Computer science fundamentals & system architecture',
        'Programming languages, frameworks, & tooling',
        'Competitions, hackathons, & problem solving',
        'Organizations, leadership, & team collaboration',
        'Interface design, motion, & presentation',
      ],
    },
    contact: {
      pageTitle: 'TAKE YOUR PROJECT',
      subTitle: 'SEND A CALLING CARD TO ABHIDAL',
      flavor:
        'Got an app idea, web project, or collaboration mission? Write your target below and send a Calling Card!',
      senderLabel: 'CODENAME / NAME',
      senderPlaceholder: 'e.g. Morgana',
      emailLabel: 'CONTACT / EMAIL',
      emailPlaceholder: 'name@domain.com',
      msgLabel: 'MISSION BRIEF / MESSAGE',
      msgPlaceholder: 'Describe your project target or collaboration...',
      submitBtn: 'SEND CALLING CARD!',
      downloadCv: 'DOWNLOAD CV',
      stampMain: 'MISSION START!',
      stampSub: 'CALLING CARD SENT TO ABHIDAL',
    },
  },
} as const;
