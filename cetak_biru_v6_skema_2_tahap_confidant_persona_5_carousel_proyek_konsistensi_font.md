# Cetak Biru V6: Skema 2-Tahap Confidant Persona 5, Carousel Proyek, & Konsistensi Font

## 1. Ringkasan Pembaruan V6
Pembaruan V6 ini mempertahankan seluruh fitur V4/V5 yang sudah berjalan (sakelar bahasa `ID`/`EN`, posisi Joker di menu utama, kursor sarung tangan merah, serta BGM/SFX) dan menerapkan 3 penyempurnaan final:
1. **Rombak Total Halaman `PENGALAMAN` / `EXPERIENCE` ke Skema 2-Tahap Asli Confidant Persona 5:**
   * **Tahap 1 (*Confidant Roster*):** Daftar pita putih melengkung di sisi kiri dengan sorotan tebasan merah terang, peringkat `RANK 1–10` / `RANK MAX`, kotak pertanyaan dialog di bagian bawah, serta siluet Joker & tipografi `COMMAND // EXPERIENCE` di sisi kanan.
   * **Tahap 2 (*Confidant Dossier Inspection*):** Layar detail saat salah satu pengalaman diklik—dilengkapi tombol navigasi cepat **`[ L1 ]` & `[ R1 ]`** di pojok kanan atas untuk berpindah antar-pengalaman tanpa kembali ke daftar, ilustrasi tinta hitam-putih berbayang siluet Joker + pita nama *ransom note* di sisi kiri, serta kartu Tarot miring, 10 bintang peringkat, dan kotak dialog pencapaian (*Key Milestones*) di sisi kanan.
2. **Penyeragaman Font Header Halaman (`<RansomText/>`):** Memastikan judul `<h1>` pada seluruh halaman (`PROFIL`, `PENGALAMAN`/`EXPERIENCE`, `PROYEK`/`PROJECTS`, `SKILL`, `KONTAK`) menggunakan komponen `<RansomText/>` secara konsisten di kedua bahasa.
3. **Multi-Image Screenshot Carousel pada Modal Detail Proyek:** Melengkapi modal detail proyek dengan navigasi `< PREV` / `NEXT >`, penghitung `IMAGE 01 / 03`, dukungan tombol panah keyboard, dan *thumbnail strip* interaktif.

---

## 2. Spesifikasi Teknis Halaman `PENGALAMAN` / `EXPERIENCE` (Skema 2-Tahap)

### A. State Manajemen & Navigasi 2 Tahap (`src/pages/experience.astro` / Komponen React/Astro)
Gunakan state internal `selectedIndex: number | null` (default `null`):
* Jika `selectedIndex === null` → Render **Tahap 1 (*Confidant Roster*)**.
* Jika `selectedIndex !== null` → Render **Tahap 2 (*Confidant Dossier View*)** untuk item pada indeks tersebut.
* **Kontrol Keyboard & Tombol Back:**
  * Saat berada di **Tahap 2**:
    * Tombol `L1` atau panah keyboard `ArrowLeft` → Pindah ke pengalaman sebelumnya (`(selectedIndex - 1 + total) % total`) dengan animasi transisi GSAP & SFX *tick*.
    * Tombol `R1` atau panah keyboard `ArrowRight` → Pindah ke pengalaman berikutnya (`(selectedIndex + 1) % total`) dengan animasi transisi GSAP & SFX *tick*.
    * Tombol `ESC` atau tombol HUD `BACK` → Mengembalikan `selectedIndex = null` (kembali ke **Tahap 1**), bukan langsung keluar ke Home Hub.
  * Saat berada di **Tahap 1**:
    * Tombol `ESC` atau `COMMAND HUB` → Kembali ke layar utama (*Home Hub*).

---

### B. Detail Tampilan Tahap 1: *Confidant Roster*
* **Layout Grid (45% Kiri : 55% Kanan):**
  * **Header Kiri Atas:** Judul halaman menggunakan `<RansomText text={lang === 'id' ? 'PENGALAMAN' : 'EXPERIENCE'} />` disertai sub-badge merah `CONFIDANT ROSTER`.
  * **Tumpukan Pita Pengalaman Melengkung (*Curved Ribbons*):**
    * Susun daftar pengalaman dalam pita poligon putih (`#FFFFFF`) bertuliskan teks hitam tebal miring (`skewX(-8deg)`), dengan sedikit pergeseran horizontal (`translateX`) pada tiap baris agar membentuk kurva melengkung lembut seperti layar *Confidant* Persona 5.
    * Isi setiap pita:
      * **Kiri Atas (Kecil):** Nama Arcana (misal: `EMPEROR`, `HIEROPHANT`, `MAGICIAN`, `CHARIOT`).
      * **Kiri Bawah (Besar & Tebal):** Nama Peran / Organisasi (misal: `Ketua Pelaksana Border Wisuda` / `Staf Muda PSDA HIMAKOM`).
      * **Kanan Pita:** Indikator `RANK` diikuti angka besar (`8`, `9`) atau stempel **`MAX`** bergaya *cut-out* bertumpuk.
    * **Efek Hover / Focus:** Saat kursor diarahkan ke sebuah pita, muncul lapisan tebasan merah menyala (`#E60012`) yang lebih lebar di belakang pita putih tersebut dan menggesernya sedikit ke kanan (`translateX(12px)`).
  * **Kotak Prompt Dialog Bawah Kiri:**
    * Kotak hitam tajam berujung runcing di bawah daftar pita berisi teks:
      * `ID`: *"Detail pengalaman mana yang ingin kamu periksa?"*
      * `EN`: *"Whose details do you want to view?"*
  * **Visual Sisi Kanan:**
    * Potongan latar geometris merah-cyan-hitam di belakang siluet Joker (`joker-bust.png`) dengan tipografi besar **`COMMAND // EXPERIENCE`** di bagian kanan bawah.

---

### C. Detail Tampilan Tahap 2: *Confidant Dossier Inspection*
Saat user mengklik salah satu pita di Tahap 1, jalankan transisi kilatan merah-hitam singkat GSAP lalu tampilkan antarmuka inspeksi 2 kolom berikut:

#### 1. Bar Navigasi Cepat Atas (Top Bar)
* **Kiri Atas:** Badge `<RansomText text="CONFIDANT" />` + tombol kembali `[ ESC ] ROSTER`.
* **Kanan Atas (Navigasi `L1` / `R1`):**
  * Tombol hitam tajam **`L1`** di sebelah kiri, kotak judul peran/organisasi aktif di tengah, dan tombol hitam tajam **`R1`** di sebelah kanan (persis seperti bilah `L1 [ Sojiro Sakura ] R1` di video referensi Persona 5).

#### 2. Kolom Kiri: Visual Tinta Kontras Tinggi & Ringkasan Peran
* **Komposisi Berlapis (*Layered Artwork*):**
  * Lapisan belakang: Siluet Joker hitam dengan *outline* putih tajam sedikit bergeser ke kiri atas.
  * Lapisan depan: Ilustrasi ikon/karakter representasi peran bergaya *high-contrast black & white ink* (hitam-putih tajam tanpa gradasi abu-abu lembut) yang sesuai dengan kategori pengalaman (misal: ikon mahkota/strategi untuk Ketua Pelaksana, ikon jaringan/kode untuk Developer & Lab, ikon komunitas untuk PSDA HIMAKOM).
* **Pita Nama & Kotak Bio Organisasi:**
  * Pita judul jabatan bergaya *ransom note* (`<RansomText />`) bertumpuk di bagian bawah ilustrasi.
  * Di bawahnya, kotak dialog poligon hitam berpinggir putih tajam berisi **ringkasan konteks organisasi/acara & periode jabatan** (menggunakan font `Chakra Petch`).

#### 3. Kolom Kanan: Kartu Tarot, Peringkat 10 Bintang, & Kotak Pencapaian
* **Blok Atas (Arcana & Star Rank):**
  * **Kiri:** Gambar Kartu Tarot Persona 5 yang dimiringkan (`rotate(-8deg)`) dengan bingkai putih-merah.
  * **Kanan:**
    * Pita label `ARCANA` + nama Arcana (`Emperor`, `Hierophant`, `Magician`, `Chariot`).
    * Label `RANK` + angka peringkat atau lencana besar **`MAX`** (bertumpuk dengan ikon Phantom Thieves kecil).
    * **Bar 10 Bintang (`★`):** Deretan 10 bintang putih/emas (`★ ★ ★ ★ ★ ★ ★ ★ ★ ★`); bintang yang terisi berwarna putih terang/emas menyala, sementara sisa bintang (jika belum `MAX`, misal `RANK 8`) berwarna abu-abu gelap.
* **Blok Bawah (Kotak Dialog Pencapaian / *Key Milestones*):**
  * Kotak hitam besar dengan sudut miring tajam dan ekor panah dialog di sisi kiri yang mengarah ke ilustrasi karakter.
  * Di dalamnya terdapat **2–3 poin kontribusi utama & dampak nyata** yang dicapai pada pengalaman tersebut, diawali peluru segitiga merah (`▶`) dan menggunakan font `Chakra Petch` yang tegas dan mudah dibaca.

---

## 3. Struktur Data Pengalaman (`src/data/translations.ts`)
Gunakan struktur data terpusat berikut agar mendukung fitur dwibahasa (`id` dan `en`) sekaligus menampilkan riwayat pengalaman Abhidal:

```typescript
export interface ExperienceItem {
  id: string;
  arcana: string;
  tarotImage: string; // e.g. '/assets/p5/tarot-emperor.png'
  iconType: 'leader' | 'organization' | 'academic' | 'tech';
  rank: number | 'MAX'; // 1 - 10 atau 'MAX'
  starsFilled: number; // 1 - 10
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
      summary: 'Memimpin perencanaan strategis, koordinasi lintas divisi, dan eksekusi lapangan acara penyambutan wisudawan Jurusan Teknik Komputer dan Informatika.',
      highlights: [
        'Mengkoordinasikan seluruh panitia lintas divisi untuk memastikan alur acara berjalan tepat waktu dan kondusif.',
        'Mengelola manajemen risiko, perizinan kampus, serta komunikasi antara mahasiswa, panitia, dan pihak jurusan.',
        'Menyelesaikan seluruh rangkaian perayaan wisuda dengan partisipasi aktif massa himpunan.'
      ]
    },
    enContent: {
      shortTitle: 'Chief Organizer — Graduation Border',
      fullRole: 'Chief Executive of Graduation Border Event',
      organization: 'INFORMATICS STUDENT ASSOCIATION (HIMAKOM POLBAN)',
      period: '2026 // COMPLETED',
      summary: 'Led strategic planning, cross-division coordination, and on-site execution for the Informatics Engineering graduation tribute ceremony.',
      highlights: [
        'Coordinated multi-division committee teams to ensure seamless event flow and crowd management.',
        'Managed campus permits, risk mitigation, and liaison communication between students and department officials.',
        'Successfully delivered the full graduation celebration with high student engagement.'
      ]
    }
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
      summary: 'Berperan aktif dalam kaderisasi, pemetaan potensi mahasiswa baru, serta penguatan solidaritas internal anggota himpunan.',
      highlights: [
        'Merancang dan memfasilitasi program pengembangan kapasitas serta bonding anggota himpunan.',
        'Mendampingi proses adaptasi akademik dan keorganisasian mahasiswa baru Teknik Informatika.',
        'Mengevaluasi kebutuhan pelatihan soft-skill dan kepemimpinan di lingkungan internal himpunan.'
      ]
    },
    enContent: {
      shortTitle: 'Junior Staff — Member Resource Dev.',
      fullRole: 'Junior Staff of Member Resource Development (PSDA)',
      organization: 'INFORMATICS STUDENT ASSOCIATION (HIMAKOM POLBAN)',
      period: '2026 - PRESENT // ACTIVE',
      summary: 'Actively involved in student cadre development, member potential mapping, and internal solidarity programs.',
      highlights: [
        'Designed and facilitated capacity-building workshops and internal bonding initiatives.',
        'Mentored incoming Informatics freshmen in academic and organizational adaptation.',
        'Evaluated soft-skill and leadership training needs across student cohorts.'
      ]
    }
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
      summary: 'Membimbing mahasiswa dalam implementasi praktis pengembangan web fullstack dan perancangan basis data relasional.',
      highlights: [
        'Membimbing lebih dari 60 mahasiswa selama sesi praktikum HTML, CSS, JavaScript, Laravel, dan SQL.',
        'Menyusun modul latihan studi kasus terstruktur serta melakukan review kode tugas mingguan.',
        'Membangun Sistem Informasi Perpustakaan jurusan untuk mendigitalisasi pencatatan peminjaman buku.'
      ]
    },
    enContent: {
      shortTitle: 'Lab Assistant & Systems Developer',
      fullRole: 'Web Programming & Database Lab Assistant',
      organization: 'COMPUTING LABORATORY, POLITEKNIK NEGERI BANDUNG',
      period: '2025 // COMPLETED',
      summary: 'Guided students through hands-on fullstack web development and relational database design.',
      highlights: [
        'Mentored 60+ students in practical sessions covering HTML, CSS, JavaScript, Laravel, and SQL.',
        'Authored structured case-study lab modules and conducted weekly assignment code reviews.',
        'Built the department Library Information System to digitize book loan tracking.'
      ]
    }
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
      summary: 'Menangani infrastruktur digital pendaftaran peserta, otomasi notifikasi jadwal, dan publikasi web acara.',
      highlights: [
        'Membangun landing page pendaftaran peserta dan dashboard pengumuman jadwal lomba secara real-time.',
        'Mengotomasi pengiriman tiket dan pengingat jadwal peserta menggunakan script Python & Telegram Bot.',
        'Memastikan stabilitas sistem informasi selama rangkaian kompetisi berlangsung.'
      ]
    },
    enContent: {
      shortTitle: 'Tech & Digital Publication Division',
      fullRole: 'Event Technology & Automation Staff',
      organization: 'HACKATHON & INFORMATICS FESTIVAL COMMITTEE',
      period: '2024 - 2025 // COMPLETED',
      summary: 'Engineered digital participant registration infrastructure, schedule automation, and event web platforms.',
      highlights: [
        'Built participant registration landing pages and real-time competition schedule dashboards.',
        'Automated ticket delivery and schedule reminders using Python scripts and Telegram Bot API.',
        'Maintained information system stability throughout the multi-day competition.'
      ]
    }
  }
];
```

---

## 4. Perbaikan Konsistensi Font & Carousel Proyek (Rekap Wajib V5)

### A. Penyeragaman Font Header Halaman (`<h1>`)
* Pastikan elemen judul utama di **semua** halaman (`PROFIL`, `PENGALAMAN` / `EXPERIENCE`, `PROYEK` / `PROJECTS`, `SKILL`, `KONTAK`) dirender melalui komponen `<RansomText />` yang sama.
* Dilarang menggunakan teks polos `<h1>PROJECTS</h1>` atau `<h1>EXPERIENCE</h1>` tanpa pembungkus kotak *cut-out* hitam-putih-merah khas Persona 5.

### B. Multi-Image Carousel pada `<ProjectDossierModal />`
* Ubah properti gambar pada setiap objek proyek menjadi array `screenshots` (minimal 3 entri per proyek lengkap dengan `captionId` dan `captionEn`).
* Tambahkan kontrol interaktif di bagian atas modal detail proyek:
  * Tombol poligon **`< PREV`** dan **`NEXT >`** di sisi kiri & kanan area gambar (serta dukungan tombol panah keyboard `ArrowLeft` / `ArrowRight`).
  * Badge penghitung **`IMAGE 01 / 03`** di pojok kanan atas area gambar.
  * Baris *thumbnail* kecil yang dapat diklik di bawah gambar utama beserta teks *caption* yang ikut berubah saat bahasa (`ID` ↔ `EN`) diganti.

---

## 5. Prompt Instruksi Siap Pakai untuk AI Executor

Salin seluruh blok prompt di bawah ini dan berikan kepada AI *coding assistant* kamu:

> **Prompt Eksekusi V6:**
> "Baca file `persona5_portfolio_upgrade_spec.md` (Cetak Biru V6) dan perbarui kode portofolio Astro + GSAP saya dengan menerapkan perubahan berikut:
>
> 1. **Rombak Halaman `PENGALAMAN` / `EXPERIENCE` Menjadi Skema 2-Tahap Confidant Persona 5:**
>    * **Tahap 1 (*Confidant Roster*):** Tampilkan tumpukan pita putih melengkung di sisi kiri berisi kategori Arcana, nama peran/organisasi, dan peringkat `RANK` / `MAX` (dengan sorotan tebasan merah terang saat di-*hover*), kotak prompt dialog di kiri bawah (*'Detail pengalaman mana yang ingin kamu periksa?'*), serta siluet Joker dan tipografi `COMMAND // EXPERIENCE` di sisi kanan.
>    * **Tahap 2 (*Confidant Dossier View*):** Saat salah satu pita pengalaman diklik, tampilkan layar inspeksi detail dengan:
>      * Navigasi cepat **`[ L1 ]` & `[ R1 ]`** di pojok kanan atas (bisa diklik maupun pakai panah keyboard kiri/kanan) untuk berpindah antar-pengalaman, serta tombol `ESC / ROSTER` untuk kembali ke Tahap 1.
>      * **Sisi Kiri:** Ilustrasi tinta hitam-putih kontras tinggi berbayang siluet Joker, pita nama jabatan bergaya *ransom note*, dan kotak hitam ringkasan organisasi.
>      * **Sisi Kanan:** Kartu Tarot Persona 5 miring, label `ARCANA`, peringkat `RANK` dengan **10 bintang berderet (`★`)**, dan kotak dialog hitam berisi daftar pencapaian utama berfont `Chakra Petch`.
>    * Gunakan data pengalaman lengkap (Ketua Pelaksana Border Wisuda POLBAN, Staf Muda PSDA HIMAKOM, Asisten Praktikum Lab, dan Divisi Teknologi) dalam format dwibahasa (`ID` & `EN`) sesuai Section 3 di file `.md`.
>
> 2. **Seragamkan Font Judul `<h1>` di Semua Halaman:**
>    * Bungkus seluruh judul utama halaman (`PROFIL`, `PENGALAMAN`/`EXPERIENCE`, `PROYEK`/`PROJECTS`, `SKILL`, `KONTAK`) dengan komponen `<RansomText />` agar tampilannya seragam di kedua bahasa.
>
> 3. **Tambahkan Multi-Image Carousel di Modal Detail Proyek:**
>    * Lengkapi `<ProjectDossierModal />` dengan array `screenshots` (minimal 3 *slide* per proyek), tombol `< PREV` dan `NEXT >`, indikator `IMAGE 01 / 03`, dukungan panah keyboard, dan baris *thumbnail* yang bisa diklik untuk mengganti gambar proyek.
>
> Pastikan seluruh transisi GSAP, SFX, dan tombol sakelar bahasa `ID`/`EN` berjalan mulus tanpa error. Berikan kode lengkap untuk file yang diubah!"