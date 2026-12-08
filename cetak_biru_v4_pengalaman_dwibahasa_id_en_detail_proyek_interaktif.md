# Cetak Biru V4: Pengalaman, Dwibahasa (ID/EN), & Detail Proyek Interaktif

## 1. Ringkasan Pembaruan V4

Pembaruan V4 ini melanjutkan fondasi visual V3 yang sudah solid dengan menambahkan kelengkapan konten portofolio profesional dan interaktivitas tingkat lanjut dalam estetika autentik *Persona 5*:

1. **Penyesuaian Posisi Joker & Kursor Tangan Merah (Main Menu):** Menggeser render karakter Joker sedikit ke kanan agar tidak bertabrakan dengan kursor sarung tangan merah saat menunjuk pita menu.
2. **Section Baru `PENGALAMAN` / `EXPERIENCE`:** Menambahkan pita menu ke-5 di Command Hub dengan halaman khusus bergaya *Confidant Bond / Palace Operations Log*.
3. **Sistem Konversi Bahasa Instan (`ID` ↔ `EN`):** Menambahkan tombol sakelar bahasa pada HUD atas dan arsitektur kamus data terpusat untuk menerjemahkan seluruh elemen UI dan konten secara *real-time*.
4. **Upgrade Tipografi Deskripsi Taktis:** Mengganti font paragraf deskripsi pada halaman **Profil** dan **Kartu Proyek** menggunakan **Chakra Petch** / **Rajdhani** agar selaras dengan estetika *tactical briefing* Persona 5.
5. **Expanded Project Dossier (Modal Kartu Proyek Besar):** Membuat kartu proyek dapat diklik untuk membuka tampilan kartu besar (*overlay modal*) berisi *screenshot* proyek, latar belakang, fitur utama, dan tautan aksi.

---

## 2. Detail Spesifikasi Per Fitur

### A. Koreksi Posisi Joker & Kontras Kursor (Main Menu)
* **Render Joker:** Geser posisi horizontal gambar karakter sekitar `6%` hingga `8%` lebih ke kanan (`left: 54%` atau `translateX(6%)` dari posisi V3).
* **Kursor Tangan Merah:** Pastikan `z-index` kursor berada di atas render Joker (`z-index: 25`) dan tambahkan outline bayangan hitam pekat (`filter: drop-shadow(3px 3px 0px #000000) drop-shadow(-1px -1px 0px #FFFFFF)`) agar bentuk sarung tangan tetap tajam dan tidak menyatu dengan kerah baju karakter.

### B. Penambahan Section `PENGALAMAN` (`experience.astro` / Tab View)
* **Update Command Hub (5 Pita Menu):**
  * Susun ulang kelima pita menu di tengah layar dengan *staggered arc* baru agar tetap seimbang:
    1. `PROFIL` / `PROFILE`: `translateX(-24px) rotate(-2deg)`
    2. `PENGALAMAN` / `EXPERIENCE`: `translateX(8px) rotate(1.2deg)`
    3. `PROYEK` / `PROJECTS`: `translateX(18px) rotate(-1deg)`
    4. `SKILL` / `SKILLS`: `translateX(6px) rotate(1.5deg)`
    5. `KONTAK` / `CONTACT`: `translateX(-20px) rotate(-1.8deg)`
* **Desain Halaman Pengalaman (Gaya *Confidant & Operations Log*):**
  * **Header Halaman:** Judul besar *ransom-note* `PENGALAMAN` (atau `EXPERIENCE`) dengan sub-label `CONFIDANT LOG // ORGANIZATIONAL & WORK HISTORY`.
  * **Layout Kartu Timeline Asimetris:**
    * Daftar pengalaman disusun vertikal dengan garis penghubung bergaya jalur kereta *Mementos* berwarna merah-putih.
    * Setiap item pengalaman memiliki:
      * **Badge Periode & Status** (misal: `2025 - 2026 // ACTIVE` dengan kotak kuning/biru elektrik).
      * **Jabatan / Peran** dengan font tebal miring putih di atas kotak hitam.
      * **Nama Organisasi / Kepanitiaan / Instansi** berwarna merah terang (`#E60012`) atau kuning (`#FFE600`).
      * **Daftar Kontribusi Utama (2–3 poin):** Menggunakan font deskripsi baru dengan ikon panah tajam khas P5.
  * Sediakan 3–4 data *placeholder* realistis bertema Mahasiswa Teknik Informatika / Organisasi Kampus / Kepanitiaan agar user tinggal mengedit isinya.

### C. Sistem Konversi Bahasa (`ID` ↔ `EN`)
* **HUD Language Switcher:**
  * Tempatkan tombol sakelar bergaya *badge* miring di pojok kiri atas (tepat di sebelah kanan widget tanggal `12/08` dan badge hari/waktu), bertuliskan **`[ ID / EN ]`** dengan indikator warna kuning/merah menyala pada bahasa yang sedang aktif.
  * Putar efek suara *tick* UI saat bahasa diganti dan simpan preferensi pilihan user di `localStorage`.
* **Arsitektur Kamus Data (`src/data/translations.ts`):**
  * Buat struktur objek `translations = { id: { ... }, en: { ... } }` yang mencakup:
    * `nav`: label 5 menu utama (`PROFIL`/`PROFILE`, `PENGALAMAN`/`EXPERIENCE`, `PROYEK`/`PROJECTS`, `SKILL`/`SKILLS`, `KONTAK`/`CONTACT`).
    * `hud`: teks tombol kontrol (`CONFIRM`, `BACK`, `COMMAND HUB`, serta seluruh variasi teks dinamis `MORGAN'S HINT`).
    * `profile`: role, bio, label minat, dan teks tombol aksi.
    * `experience`: daftar riwayat pengalaman beserta peran dan deskripsi kontribusinya dalam 2 bahasa.
    * `projects`: judul, ringkasan singkat, serta penjelasan detail (latar belakang, tantangan, fitur utama) dalam 2 bahasa.
    * `skills`: deskripsi masing-masing kategori stats (*Knowledge, Proficiency, Guts, Charm, Kindness*).
    * `contact`: judul *Calling Card* (`TAKE YOUR PROJECT`), label form, placeholder, dan notifikasi `MISSION START!`.

### D. Penggantian Font Deskripsi (Profil, Pengalaman, & Kartu Proyek)
* **Import Google Font Taktis:** Muat font **`Chakra Petch`** (weights: `500, 600, 700`) dan **`Rajdhani`** (weights: `600, 700`) pada layout utama.
* **Penerapan pada Paragraf Deskripsi:**
  * Terapkan `font-family: 'Chakra Petch', sans-serif;` dengan `font-weight: 500`, `font-size: 0.98rem`, dan `line-height: 1.55` pada:
    * Paragraf deskripsi singkat di kartu proyek (`Aplikasi web untuk mencatat peminjaman buku...`).
    * Paragraf bio dan deskripsi minat pada halaman **Profil**.
    * Poin deskripsi pada halaman **Pengalaman** dan teks penjelasan pada **Detail Proyek**.
  * **Aksen Bingkai Teks:** Tambahkan garis aksen vertikal di sebelah kiri blok deskripsi (`border-left: 3px solid #E60012; padding-left: 0.85rem;`) agar paragraf terasa seperti dokumen *briefing* intelijen.

### E. Kartu Detail Proyek Besar (*Expanded Mission Dossier Modal*)
* **Interaksi pada Kartu Proyek:**
  * Buat kartu proyek dapat diklik seluruh areanya (`cursor: pointer`).
  * Tambahkan indikator visual di pojok kartu (misal: badge berdenyut ringan **`[ KLIK UNTUK DETAIL MISI ]`** / **`[ CLICK FOR MISSION DOSSIER ]`**) dan efek *hover* berupa garis tepi putih-kuning yang membesar sedikit (`scale(1.015)`).
* **Tampilan Modal Kartu Besar (`<ProjectDossierModal />`):**
  * Saat kartu proyek diklik, munculkan *overlay* gelap (`rgba(0, 0, 0, 0.85)`) dengan kartu besar asimetris khas Persona 5 di tengah layar (`max-width: 920px`, `width: 92vw`, `max-height: 88vh`), masuk menggunakan animasi GSAP (*skewed slam-in* dari arah diagonal).
  * **Struktur Konten di Dalam Kartu Besar:**
    1. **Top Bar Misi:** Nomor misi (`MISSION // 01`), tahun (`YEAR 2026`), badge peringkat besar (`RANK S / A / B`), dan tombol tutup merah tajam bertuliskan **`[ ESC / CLOSE X ]`** di pojok kanan atas.
    2. **Area Visual / Preview Screenshot:** Kotak bingkai komik berpola *halftone* merah-hitam yang menampilkan gambar *screenshot* aplikasi (tambahkan tombol navigasi `PREV` / `NEXT` jika proyek memiliki beberapa gambar, serta *placeholder* ilustrasi P5 yang keren jika gambar belum diisi).
    3. **Detail Briefing (2 Kolom):**
       * **Kolom Kiri (Penjelasan Lengkap):** Deskripsi mendalam proyek (menggunakan font `Chakra Petch`), dibagi menjadi sub-bagian **`TARGET OBJECTIVE`** (latar belakang/masalah) dan **`EXECUTED FEATURES`** (daftar fitur utama yang dibangun).
       * **Kolom Kanan (Arsenal & Aksi):** Daftar lengkap *Tech Stack* dalam bentuk *badge* poligon putih-merah, peran dalam proyek (`ROLE: FULLSTACK DEVELOPER`), serta tombol aksi besar **`LAUNCH LIVE DEMO`** dan **`INSPECT CODE (GITHUB)`**.
  * Mendukung penutupan modal melalui tombol `CLOSE`, klik area luar modal, maupun tombol keyboard `Escape`.

---

## 3. Prompt Instruksi untuk AI Executor

Salin dan berikan instruksi berikut kepada AI *coding assistant* kamu untuk mengeksekusi pembaruan V4 ini:

> **Prompt Eksekusi V4:**
> "Baca file `persona5_portfolio_upgrade_spec.md` (Cetak Biru V4) dan perbarui proyek portofolio Astro + GSAP saya dengan menerapkan seluruh poin pembaruan berikut:
>
> 1. **Geser Posisi Joker & Perjelas Kursor Tangan (Halaman Utama):**
>    * Geser render karakter Joker sekitar 6%–8% lebih ke kanan agar tidak bertumpuk dengan kursor sarung tangan merah saat menunjuk menu, dan tambahkan *drop-shadow* kontras pada kursor tangan.
> 2. **Tambahkan Section Baru `PENGALAMAN` / `EXPERIENCE`:**
>    * Tambahkan pita menu ke-5 (`PENGALAMAN`) di antara `PROFIL` dan `PROYEK` pada layar utama dengan susunan *staggered arc* yang seimbang.
>    * Buat halaman/tampilan `PENGALAMAN` bergaya *Confidant & Operations Log* Persona 5 lengkap dengan timeline vertikal, badge periode, jabatan, nama organisasi/kegiatan, dan poin kontribusi utama.
> 3. **Implementasikan Konversi Bahasa (`ID` ↔ `EN`):**
>    * Tambahkan sakelar bahasa `[ ID / EN ]` di HUD pojok kiri atas (di sebelah widget tanggal) yang tersimpan di `localStorage`.
>    * Buat kamus data terpusat (`src/data/translations.ts`) sehingga seluruh label menu, HUD, *Morgan's Hint*, Profil, Pengalaman, Proyek, Skill, dan Kontak berubah instan saat bahasa diganti.
> 4. **Ganti Font Paragraf Deskripsi:**
>    * Muat Google Font **`Chakra Petch`** dan terapkan pada seluruh paragraf deskripsi di kartu proyek, halaman Profil, dan halaman Pengalaman dengan aksen garis vertikal merah di sisi kiri teks agar selaras dengan tema taktis Persona 5.
> 5. **Buat Modal Kartu Proyek Besar (`<ProjectDossierModal />`):**
>    * Jadikan kartu proyek interaktif saat diklik untuk membuka modal kartu besar beranimasi GSAP yang menampilkan preview *screenshot* proyek, penjelasan lengkap (`TARGET OBJECTIVE` & `EXECUTED FEATURES`), daftar lengkap *tech stack*, dan tombol tautan Demo/GitHub.
>
> Pastikan seluruh transisi halaman, audio SFX/BGM, dan estetika Persona 5 yang sudah ada tetap berfungsi mulus. Berikan kode lengkap untuk file yang dibuat maupun diperbarui!"