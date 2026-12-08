# Cetak Biru Perombakan Total (Full Overhaul): Persona 5 Menu Portfolio

## 1. Visi & Filosofi Arsitektur

Dokumen ini adalah spesifikasi teknis untuk merombak total struktur UI/UX, tata letak, dan mesin animasi website portofolio **Abhidal** (Astro + GSAP) menjadi pengalaman interaktif yang identik dengan antarmuka menu *Persona 5 / Persona 5 Royal*.

**Prinsip Utama Perombakan:**

1. **Hapus Paradigma Web Konvensional:** Tidak ada lagi *top navigation bar* standar atau *grid* kartu simetris biasa. Seluruh viewport (`100vw x 100vh`) adalah sebuah **HUD (Heads-Up Display) Permainan**.

2. **3D Camera & Perspective Shift:** Setiap perpindahan menu tidak sekadar mengganti teks, melainkan menggeser sudut pandang "kamera" (menggunakan CSS `perspective`, `rotateY`, `rotateX`, `translate3d`, dan `scale` via GSAP) seolah kamera menyorot sisi lain dari karakter Phantom Thief.

3. **Kontras Maksimal & Geometri Tajam:** Dominasi warna Merah Darah (`#E60012`), Hitam Pekat (`#050505`), Putih Kertas (`#F4F4F4`), dengan aksen Biru Elektrik (`#00F0FF`) dan Kuning Pop (`#FFE600`) hanya pada elemen aktif/*highlight*.

---

## 2. Struktur Layar Utama: "The Phantom Command Hub"

Saat pengguna pertama kali masuk (atau menekan tombol kembali/ESC), mereka berada di **Command Hub** (menggantikan *top navbar* lama):

### A. Komposisi 4 Layer (Z-Index Hierarchy)

* **Layer 0 (Background - `z-index: 1`):**

  * Latar merah gelap bertekstur *grunge/halftone* dengan siluet kota/gedung abstrak atau pola *starburst* monokrom yang berputar lambat.

  * Teks latar raksasa miring (`rotate(-15deg)`): `"TAKE YOUR HEART"` atau `"PHANTOM PORTFOLIO"` dengan opasitas rendah yang bergerak *parallax* berlawanan arah kursor.

* **Layer 1 (Character & Pattern Silhouette - `z-index: 2`):**

  * **Sisi Kanan Layar:** Ilustrasi/siluet karakter Phantom Thief (kacamata merah ikonik Abhidal) bergaya *high-contrast ink* hitam-putih dengan pola *halftone* komik di bagian bayangan.

  * Di belakang karakter terdapat kumpulan pola bintang P5 (hitam-putih-abu-abu) yang tersusun dalam bentuk poligon besar.

* **Layer 2 (The Giant Hand & Menu List - `z-index: 3`):**

  * **Sisi Kiri-Tengah:** Siluet tangan raksasa (putih dengan aksen merah menyala di bagian telapak/ibu jari, persis seperti menu utama P5).

  * **Daftar Menu Vertikal Melengkung:** Menu utama (`PROFIL`, `PROYEK`, `SKILL`, `KONTAK`) tidak berbaris lurus, melainkan melengkung mengikuti kontur jari tangan tersebut dengan kemiringan dan ukuran font yang bervariasi per item.

* **Layer 3 (Persistent HUD - `z-index: 50`):**

  * **Pojok Kiri Atas:** Tanggal/Jam dinamis real-time bergaya kalender P5 (misal: `12/08 TUE - AFTER SCHOOL` atau `NIGHT` menyesuaikan jam lokal pengunjung) dengan font tebal miring.

  * **Pojok Kiri Bawah:** Status *Level* & *EXP* (misal: `LV. 21 | INFORMATICS` dan total baris kode/proyek menggantikan nominal Yen `¥`).

  * **Pojok Kanan Bawah:** Indikator tombol interaktif khas konsol (`[CLICK] Confirm` `[ESC] Back` `[M] BGM: OFF | SFX: ON`).

### B. Mikro-Interaksi Menu Utama

* Saat kursor menyentuh salah satu menu (misal: `PROYEK`):

  1. Teks menu membesar (`scale: 1.2`), berputar sedikit, dan berubah warna menjadi putih dengan *stroke* hitam tebal.

  2. Di belakang teks tersebut, muncul **3 bentuk poligon tajam** (merah, biru elektrik `#00F0FF`, dan putih) yang bergetar (*jitter loop* 2–3px secara acak setiap 0.1s).

  3. Kotak deskripsi miring di bagian bawah layar berubah teksnya secara instan dengan efek *typewriter/slide* (contoh: *"Lihat daftar misi & aplikasi yang telah dieksekusi"*).

---

## 3. Rombak Total Halaman Konten (Sub-Menus)

Setiap menu yang diklik akan memicu **Transisi Pergeseran Kamera 3D** menuju tata letak unik berikut (bukan sekadar mengganti konten di kotak yang sama):

### 1. Halaman `PROFIL` (Gaya Menu *STATS* & *CONFIDANT*)

* **Transisi Masuk:** Kamera melakukan *zoom-in* cepat ke arah wajah karakter di sisi kanan, latar belakang berubah menjadi merah penuh dengan teks raksasa `"WANTED"` atau `"SEEKER"` di belakangnya.

* **Layout:**

  * **Kiri:** Potret karakter bergaya ilustrasi P5 dengan bingkai miring tajam, dilengkapi *badge* `LEADER` dan *Rank* bintang 5 (`MAX`).

  * **Kanan Atas:** Kotak identitas berlayer (`NAMA: ABHIDAL`, `ROLE: FULLSTACK & UI ENGINEER`, `UNIV: TEKNIK INFORMATIKA`).

  * **Kanan Bawah:** Kotak dialog bergaya P5 (latar hitam pekat, garis tepi putih tebal miring, sudut lancip) berisi narasi bio, diikuti *tag* minat yang miring (`-10deg`).

  * **Kartu Arcana (Tarot):** Kartu Tarot vertikal `"THE SEEKER"` diletakkan miring di sudut kanan dengan efek *3D holographic tilt* saat kursor melintas di atasnya.

### 2. Halaman `PROYEK` (Gaya Menu *REQUEST / MEMENTOS* & *EQUIP*)

* **Perombakan Total:** Hapus tampilan kartu vertikal besar yang lama. Ganti dengan **Split-View Master-Detail** ala menu *Mementos Request* P5.

* **Sisi Kiri (Daftar Proyek - 55% Lebar):**

  * Daftar bertumpuk rapat secara diagonal. Setiap baris berbentuk jajaran genjang tajam (`clip-path: polygon(2% 0%, 100% 0%, 98% 100%, 0% 100%)`).

  * Setiap baris memuat: **Status Badge** (`DONE!` atau `NEW!` dalam kotak miring kuning/merah), **Judul Proyek** (font kapital tebal), dan **Rank Kesulitan** raksasa di ujung kanan (`S`, `A`, `B`, `C`).

  * Baris yang aktif/di-hover akan keluar dari barisan ke arah kanan (`x: 25px`), berubah latar menjadi merah menyala (`#E60012`), dan memunculkan penunjuk segitiga tajam di sisi kirinya.

* **Sisi Kanan (Panel Detail & Preview - 45% Lebar):**

  * Menampilkan detail proyek yang sedang dipilih secara *real-time* (tanpa pindah halaman):

    * *Screenshot* atau mockup proyek dalam bingkai miring dengan filter *duotone* merah-hitam yang berubah menjadi warna penuh saat di-*hover*.

    * Kotak deskripsi tajam, daftar *Tech Stack* (Laravel, Astro, GSAP, dll.) berbentuk *chip* miring, dan 2 tombol aksi raksasa: `EXECUTE (LIVE DEMO)` dan `INSPECT CODE (GITHUB)`.

### 3. Halaman `SKILL` (Gaya *SOCIAL STATS* Pentagon Interaktif)

* **Sisi Kiri (Interactive 3D-Feel Pentagon):**

  * Pertahankan grafik radar pentagon (`KNOWLEDGE`, `PROFICIENCY`, `GUTS`, `CHARM`, `KINDNESS`), namun tingkatkan secara visual:

    * Tambahkan 4 lapisan jaring pentagon di belakangnya dengan rotasi sedikit berbeda untuk efek kedalaman.

    * Buat setiap titik sudut pentagon bisa diklik/di-hover! Mengarahkan kursor ke sudut `PROFICIENCY` akan menyorot sudut tersebut dengan ledakan bintang kuning dan otomatis mengaktifkan detailnya di sisi kanan.

* **Sisi Kanan (Overlapping Stat Cards):**

  * Tampilkan kartu detail untuk stat yang sedang aktif/terpilih dalam ukuran besar dengan animasi *slam* dari arah kanan.

  * Gunakan sistem peringkat khas P5: `Rank 1: Novice` hingga `Rank 5: Transcendent`, lengkap dengan *progress bar* miring bergerigi dan daftar *skill/tools* di dalamnya.

### 4. Halaman `KONTAK` (Gaya *CALLING CARD* Generator)

* **Perombakan Total:** Jadikan seluruh halaman ini sebuah **Calling Card** raksasa yang melayang di tengah layar di atas meja/latar gelap berpola bintang.

* **Visual Calling Card:**

  * Kertas merah bergerigi dengan potongan huruf *ransom note* hitam-putih yang acak bertuliskan: `"TAKE YOUR PROJECT"`, `"SEND A CALLING CARD TO ABHIDAL"`.

  * Logo topeng Phantom Thief (kacamata merah) tercetak besar di sudut kartu.

* **Interaksi Pengiriman Pesan:**

  * Sediakan input form minimalis bergaya P5 (garis bawah tebal miring tanpa kotak kaku) langsung di atas atau di samping kartu, serta tombol cepat (`EMAIL`, `GITHUB`, `LINKEDIN`, `DOWNLOAD CV`).

  * **Klimaks Animasi:** Saat tombol kirim ditekan, layar menjadi gelap seketika, lalu stempel raksasa berwarna merah-putih bertuliskan **"MISSION START!"** atau **"CALLING CARD SENT!"** membanting ke tengah layar dengan efek getar kamera (*screen shake*), kilatan kuning, dan efek suara dentuman keras.

---

## 4. Sistem Koreografi Animasi (GSAP Architecture)

Untuk mencapai kelancaran 60fps dan nuansa *snappy* khas *Persona 5*, gunakan aturan kurva animasi berikut pada semua `gsap.to()` / `gsap.fromTo()`:

* **Easing Wajib:** Jangan gunakan `power1.inOut` atau `linear` untuk gerakan UI. Gunakan `expo.out` (cepat di awal, berhenti mendadak dan tajam) atau `back.out(1.7)` untuk elemen yang memantul.

* **Durasi Cepat:** Transisi antar menu maksimal `0.35s - 0.5s`. Elemen *hover* maksimal `0.15s`.

### Rincian Timeline Transisi Halaman (`PageTransition.js`):

1. **Trigger:** Pengguna mengklik item menu.

2. **T = 0.00s:** Mainkan `confirm.mp3`. Konten lama bergeser mundur dan memudar (`scale: 0.9, opacity: 0, duration: 0.15s`).

3. **T = 0.05s:** 3 bilah poligon diagonal (Hitam, Merah, Putih) menyapu layar dari kanan atas ke kiri bawah (`xPercent: 100 -> 0`, `duration: 0.2s`, `stagger: 0.03s`, `ease: "expo.in"`).

4. **T = 0.25s:** Layar tertutup penuh sejenak (50ms). Routing Astro (*View Transitions* atau *SPA state*) mengganti DOM halaman.

5. **T = 0.30s:** Bilah poligon terbuka ke arah kiri bawah (`xPercent: 0 -> -100`, `duration: 0.25s`, `ease: "expo.out"`).

6. **T = 0.35s:** Elemen-elemen halaman baru masuk secara berurutan (*stagger: 0.04s*) dari arah sudut miring (`x: 60, y: -20, rotation: 3, opacity: 0 -> normal`).

7. **Khusus Masuk Halaman `KONTAK`:** Gunakan transisi **Showtime / All-Out Attack** (ilustrasi mata karakter melintas horizontal dengan kilatan kuning tajam dan *screen shake*).

---

## 5. Audio & Kursor Kustom (Immersive Polish)

### A. Custom Cursor (`Cursor.astro`)

* Sembunyikan kursor bawaan sistem (`cursor: none`).

* Render kursor kustom berbasis GSAP `quickTo` (agar tanpa *delay*):

  * **State Normal:** Bentuk berlian/kotak miring ganda (merah dan putih) yang berputar perlahan.

  * **State Hover (di atas tombol/link):** Membesar `1.5x`, berubah menjadi crosshair/bintang tajam berwarna Biru Elektrik (`#00F0FF`) dengan rotasi cepat.

  * **State Click:** Efek riak (*ripple*) kotak miring meledak keluar saat diklik.

### B. Sistem Efek Suara (SFX Manager)

Buat *singleton audio controller* yang memuat file suara ringan (`.webm` / `.mp3`):

* `sfx-hover`: Bunyi *tick/scratch* pendek (dipicu pada `mouseenter` semua elemen interaktif).

* `sfx-select`: Bunyi *slash/thud* bertenaga (dipicu saat klik menu atau proyek).

* `sfx-back`: Bunyi *whoosh* menurun (dipicu saat menekan tombol `ESC` atau tombol `BACK`).

* `sfx-stamp`: Bunyi ledakan/stempel berat (khusus saat mengirim Calling Card di halaman Kontak).

---

## 6. Rencana Eksekusi Bertahap untuk AI Executor

Gunakan *prompt* di bawah ini untuk memerintahkan AI *coding assistant* melakukan perombakan secara sistematis tanpa merusak proyek yang sudah berjalan:

> **Prompt Eksekusi untuk AI:**
> "Saya ingin melakukan perombakan total (Full Overhaul) pada website portofolio Astro + GSAP saya berdasarkan dokumen `persona5_portfolio_upgrade_spec.md`. Silakan baca seluruh spesifikasi tersebut dan kerjakan secara bertahap dengan urutan berikut:
>
> **Tahap 1: Global Theme, Persistent HUD, & Custom Cursor**
>
> * Hapus top-navbar lama dan ganti dengan Persistent HUD (Tanggal/Jam di kiri atas, Status/Level di kiri bawah, Kontrol SFX/Navigasi di kanan bawah).
>
> * Implementasikan Custom Cursor reaktif dengan GSAP `quickTo` dan sistem Audio SFX Manager (hover, select, back, stamp).
>
> * Siapkan utility CSS untuk clip-path poligon tajam, teks ransom-note acak, dan latar belakang halftone/starburst bergerak.
>
> **Tahap 2: The Phantom Command Hub (Halaman Utama / Overlay Menu)**
>
> * Bangun halaman utama atau menu overlay layar penuh dengan siluet karakter Phantom Thief di kanan, siluet tangan merah-putih di kiri-tengah, dan daftar menu melengkung dengan efek jitter poligon saat di-hover.
>
> **Tahap 3: Perombakan Halaman Konten (Profil, Proyek, Skill, Kontak)**
>
> * Rombak halaman **Profil** menjadi split-screen karakter + kotak dialog P5 + kartu Tarot 3D tilt.
>
> * Rombak halaman **Proyek** menjadi Split-View Master-Detail ala Mementos Request (daftar miring dengan Rank S/A/B/C di kiri, panel detail & preview interaktif di kanan).
>
> * Tingkatkan halaman **Skill** dengan pentagon interaktif dan kartu detail bertumpuk.
>
> * Rombak halaman **Kontak** menjadi Calling Card interaktif dengan animasi stempel 'MISSION START!' + screen shake saat dikirim.
>
> **Tahap 4: Koreografi Transisi GSAP**
>
> * Integrasikan Astro View Transitions dengan timeline GSAP diagonal wipe yang super cepat (`0.4s`) dan animasi Showtime khusus untuk halaman Kontak.
>
> Mulai kerjakan **Tahap 1** terlebih dahulu, tunjukkan struktur file dan kode lengkapnya, lalu tunggu konfirmasi saya sebelum lanjut ke tahap berikutnya."