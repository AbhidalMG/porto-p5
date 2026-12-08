# Cetak Biru V5: Confidant Bond Hub, Carousel Proyek, & Konsistensi Font

## 1. Fokus Pembaruan V5

Pembaruan V5 ini menyelesaikan 3 poin krusial yang ditemukan pada evaluasi V4:
1. **Penyeragaman Font Header Halaman (`<RansomText/>` / P5 Display Font):** Memperbaiki judul utama pada halaman `PENGALAMAN` / `EXPERIENCE` dan `PROYEK` / `PROJECTS` yang sebelumnya jatuh kembali (*fallback*) ke font *sans-serif* standar agar seragam dengan halaman `PROFIL` dan `KONTAK`.
2. **Multi-Image Screenshot Carousel di Modal Detail Proyek:** Mengganti banner gambar statis di dalam `<ProjectDossierModal />` menjadi galeri interaktif multi-gambar lengkap dengan tombol navigasi `PREV` / `NEXT`, indikator *slide* (`01 / 03`), dan *thumbnail strip* yang dapat diklik.
3. **Rombak Total Halaman `PENGALAMAN` / `EXPERIENCE` ke Konsep *Confidant Bond Hub* (Opsi 1):** Mengubah *timeline* vertikal 3 baris menjadi layar *split-screen* interaktif ala menu **Confidant Persona 5** tanpa *scroll* panjang, lengkap dengan daftar kartu peran berikon Arcana di sisi kiri dan panel detail dinamis + notifikasi kenaikan *Social Stats* di sisi kanan.

---

## 2. Detail Spesifikasi Teknis

### A. Penyeragaman Font Header di Seluruh Halaman
* **Akar Masalah:** Komponen `<h1>` pada judul halaman `PENGALAMAN` / `EXPERIENCE` dan `PROYEK` / `PROJECTS` tidak dibungkus oleh komponen `<RansomText/>` maupun kelas font utama Persona 5 (`font-p5-display` / `Earwig Factory` / `Anton` miring), sehingga tampil sebagai teks Arial/Inter biasa.
* **Solusi Wajib:**
  * Bungkus seluruh judul `<h1>` pada setiap halaman (`PROFIL`, `PENGALAMAN` / `EXPERIENCE`, `PROYEK` / `PROJECTS`, `SKILL`, `KONTAK`) menggunakan komponen `<RansomText/>` yang sama dengan halaman `PROFIL` agar gaya huruf *cut-out* kotak hitam-putih-merah konsisten 100% di seluruh situs.
  * Pastikan ketika bahasa diganti (`ID` ↔ `EN`), komponen `<RansomText/>` merender ulang teks terjemahan (`PENGALAMAN` ↔ `EXPERIENCE`, `PROYEK` ↔ `PROJECTS`) dengan gaya *ransom note* yang identik.

### B. Multi-Image Carousel pada Modal Detail Proyek (`<ProjectDossierModal />`)
* **Struktur Data Gambar Proyek (`src/data/translations.ts`):**
  * Ubah properti gambar pada setiap objek proyek menjadi array `screenshots: Array<{ src: string; captionId: string; captionEn: string }>` (minimal 2–3 entri per proyek agar fitur ganti gambar langsung terlihat dan berfungsi).
  * Jika file gambar belum tersedia di folder `public/`, tampilkan *placeholder* bergaya *Classified Archive* P5 yang berbeda warna/nomor *slide*-nya (`SLIDE 01 // DASHBOARD VIEW`, `SLIDE 02 // TRANSACTION LOG`, `SLIDE 03 // MOBILE RESPONSIVE`) sehingga user tetap bisa menguji perpindahan antar-slide.
* **Komponen Galeri Interaktif di Bagian Atas Modal:**
  * **Viewport Gambar Utama:** Kotak bingkai merah-hitam dengan efek transisi *flash/slide* GSAP saat gambar berganti.
  * **Kontrol Navigasi Kiri & Kanan:** Tombol poligon tajam **`< PREV`** dan **`NEXT >`** di sisi kiri dan kanan viewport (serta dukungan tombol panah keyboard `ArrowLeft` dan `ArrowRight` saat modal terbuka).
  * **Indikator & Thumbnail Strip:**
    * Badge penghitung *slide* di pojok kanan atas gambar: **`IMAGE 01 / 03`**.
    * Baris *thumbnail* kecil di bawah gambar utama agar user bisa langsung melompat ke *screenshot* tertentu, dilengkapi *caption* singkat di bawahnya.

### C. Perombakan Halaman `PENGALAMAN` / `EXPERIENCE` — *Confidant Bond Hub*
Ganti seluruh layout *timeline* vertikal lama menjadi antarmuka **Split-Screen 2 Kolom** (42% Kiri : 58% Kanan) bergaya layar **Confidant** Persona 5:

#### 1. Kolom Kiri: Daftar Kartu Confidant / Peran (*Role Selector List*)
* Menampilkan tumpukan kartu pita miring (`skewX(-6deg)`) yang rapat dan padat (tanpa jarak vertikal terlalu jauh).
* Setiap kartu mewakili satu pengalaman dan berisi:
  * **Ikon Kartu Arcana Mini** di sisi kiri (misal: *The Emperor* untuk Ketua/Lead, *The Hierophant* untuk Asisten Lab, *The Chariot* untuk Divisi Teknis/Kepanitiaan).
  * **Badge Periode** (`2025 - 2026` / `2025` / `2024 - 2025`).
  * **Judul Peran Singkat & Nama Organisasi** (misal: `LEAD FULLSTACK // HIMAKOM`).
  * **Bar Peringkat Bintang Bond:** 5 hingga 10 bintang kecil berwarna kuning/putih (`★ ★ ★ ★ ★`) atau label `MAX` untuk posisi aktif/tertinggi.
* **State Aktif & Hover:** Kartu yang sedang dipilih bergeser ke kanan (`translateX(14px)`), berubah warna menjadi **merah menyala (`#E60012`)** dengan teks putih-kuning, dan ditunjuk oleh indikator panah tajam.

#### 2. Kolom Kanan: Panel Detail Dinamis (*Confidant Dossier Panel*)
* Saat user mengklik atau mengarahkan pilihan pada salah satu kartu di kolom kiri, panel kanan memicu animasi GSAP (*quick slash & fade-in*) untuk menampilkan detail pengalaman tersebut:
  * **Header Panel:**
    * Badge Arcana & Status (`ARCANA: THE EMPEROR // ACTIVE`).
    * Nama Jabatan Lengkap dengan tipografi besar miring (`Lead Fullstack & UI Engineer`).
    * Nama Organisasi / Instansi berwarna kuning (`HIMPUNAN MAHASISWA TEKNIK INFORMATIKA (HIMAKOM)`).
  * **Daftar Kontribusi Utama (*Executed Operations*):**
    * Poin-poin deskripsi pencapaian menggunakan font **`Chakra Petch`** dengan garis aksen merah di sisi kiri dan peluru panah merah khas P5.
  * **Kotak Peningkatan Stats (*Social Stats Gained*):**
    * Di bagian bawah panel kanan, tampilkan 2–3 lencana *stat boost* bergaya notifikasi musik/bintang Persona 5 yang relevan dengan pengalaman tersebut, contohnya:
      * `PROFICIENCY ♪♪♪` (untuk pengembangan teknis)
      * `CHARM ♪♪` (untuk kepemimpinan & koordinasi tim)
      * `KNOWLEDGE ♪♪♪` (untuk asisten praktikum / pengajaran)

---

## 3. Prompt Instruksi untuk AI Executor

Salin dan berikan instruksi berikut kepada AI *coding assistant* kamu untuk mengeksekusi pembaruan V5 ini:

> **Prompt Eksekusi V5:**
> "Baca file `persona5_portfolio_upgrade_spec.md` (Cetak Biru V5) dan perbarui proyek portofolio Astro + GSAP saya dengan menerapkan seluruh perbaikan dan fitur berikut:
>
> 1. **Seragamkan Font Judul Halaman (`<RansomText/>`):**
>    * Pastikan elemen `<h1>` pada halaman `PENGALAMAN` / `EXPERIENCE` dan `PROYEK` / `PROJECTS` menggunakan komponen `<RansomText/>` (gaya huruf potong miring hitam-putih-merah) yang sama persis dengan halaman `PROFIL` dan `KONTAK`, baik dalam mode bahasa Indonesia maupun Inggris.
>
> 2. **Tambahkan Multi-Image Carousel di `<ProjectDossierModal />`:**
>    * Ubah data gambar proyek di `src/data/translations.ts` menjadi array `screenshots` (berisi minimal 3 *slide* per proyek lengkap dengan *caption* ID/EN).
>    * Tambahkan tombol navigasi **`< PREV`** dan **`NEXT >`**, indikator **`IMAGE 01 / 03`**, dukungan tombol panah keyboard kiri/kanan, serta baris *thumbnail* di bawah gambar utama pada modal detail proyek agar pengunjung bisa mengganti-ganti tampilan gambar proyek.
>
> 3. **Rombak Halaman `PENGALAMAN` / `EXPERIENCE` Menjadi *Confidant Bond Hub* (Split-Screen):**
>    * Hapus layout *timeline* vertikal lama dan ganti dengan tampilan 2 kolom bergaya menu *Confidant* Persona 5:
>      * **Kolom Kiri:** Daftar kartu peran miring berisi ikon Arcana mini, tahun, jabatan/organisasi, dan bar peringkat bintang (`★`) yang menyala merah saat dipilih.
>      * **Kolom Kanan:** Panel detail dinamis beranimasi GSAP yang menampilkan judul peran lengkap, nama organisasi, daftar kontribusi utama berfont `Chakra Petch`, serta kotak lencana peningkatan *Social Stats* (seperti `PROFICIENCY ♪♪♪`, `CHARM ♪♪`) di bagian bawah.
>
> Pastikan fitur sakelar bahasa (`ID` ↔ `EN`), efek suara UI, dan navigasi Command Hub tetap berjalan mulus tanpa error. Berikan kode lengkap untuk seluruh file yang dibuat atau diubah!"