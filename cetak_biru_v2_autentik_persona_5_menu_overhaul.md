# Cetak Biru Perombakan Total V2: Autentik Persona 5 Portfolio

## 1. Tujuan Pembaruan (Upgrade Objectives)
Dokumen ini memperbarui rancangan sebelumnya berdasarkan evaluasi visual prototipe. Fokus utama V2 adalah mengubah komposisi yang tadinya terbelah (rata kiri-kanan) menjadi **komposisi terpusat yang saling bertumpuk (*Center-Stage Overlapping*)** persis seperti *Pause Menu* asli *Persona 5 / Persona 5 Royal*, lengkap dengan tipografi *ransom note* asli dan integrasi aset visual resmi Persona 5.

**Target Utama Perubahan:**
1. **Center-Aligned & Overlapping Layout:** Memindahkan menu utama ke tengah layar dan menumpuknya langsung di atas siluet/render karakter utama (tidak ada lagi ruang kosong melompong di tengah).
2. **Tipografi Autentik Persona 5:** Menggunakan font bergaya *punk zine / ransom note* (`Earwig Factory` / `P5Hatty`) dengan sistem rendering per-kata agar teks tidak pernah terpotong di tengah kata.
3. **Integrasi Aset Resmi Persona 5:** Memanfaatkan render karakter Joker, potret Morgana untuk HUD, logo tengkorak Phantom Thieves, kartu Tarot asli, dan ikon elemen Persona 5 (tanpa batasan hak cipta karena untuk penggunaan pribadi).
4. **Perbaikan Data & Detail UI:** Mengganti teks *placeholder* (`NAMA UNIVERSITAS` -> `POLITEKNIK NEGERI BANDUNG`), memperbaiki *line-break* pada Calling Card, serta menambahkan SFX asli P5.

---

## 2. Manajemen Aset Lokal (`/public/assets/p5/`)
AI Executor wajib menyiapkan struktur folder aset dan menggunakan gambar PNG transparan berikut (dengan *fallback* CSS/SVG yang rapi jika file gambar belum dimasukkan ke folder oleh pengguna):

```text
public/
├── fonts/
│   ├── EarwigFactory.woff2       # Font utama judul & menu P5
│   └── P5Hatty.woff2             # Font sekunder UI & label
└── assets/p5/
    ├── joker-menu-render.png     # Render karakter Joker pose menu utama (hitam-putih-merah)
    ├── joker-portrait.png        # Potret bust-up Joker untuk kartu LEADER di halaman Profil
    ├── morgana-hud.png           # Ikon kepala Morgana untuk kotak MORGAN'S HINT di bawah
    ├── phantom-logo.png          # Logo tengkorak bertopi pesulap (Calling Card)
    ├── tarot-the-fool.png        # Kartu Tarot asli Persona 5 (Arcana 0 - The Fool/Seeker)
    └── sfx/
        ├── hover.mp3             # Suara tick cepat saat kursor berpindah menu
        ├── confirm.mp3           # Suara tembakan/slash saat klik menu
        ├── cancel.mp3            # Suara whoosh mundur saat menekan ESC/Back
        └── calling-card.mp3      # Suara dentuman stempel saat kirim Calling Card
```

---

## 3. Perombakan Komposisi Layar Utama (*Center-Stage Command Hub*)

Hapus tata letak rata kiri yang lama. Bangun ulang halaman utama dengan struktur **4 Layer Bertumpuk di Tengah Layar (`100vw x 100vh`)**:

### A. Hierarki Layer Visual (Z-Index)
* **Layer 0: Dynamic Crimson Backdrop (`z-index: 1`)**
  * Background merah darah (`#D90012`) dengan pola *radial sunburst* gelap yang berputar sangat lambat (`60s linear infinite`).
  * Tambahkan overlay pola titik komik (*CSS radial-gradient halftone dots*) dan partikel bintang hitam-putih serta percikan tinta yang melayang secara *parallax* mengikuti gerakan mouse.
* **Layer 1: Center-Right Character Render (`z-index: 2`)**
  * Tempatkan `joker-menu-render.png` berukuran besar (tinggi `90vh`) di posisi **tengah-agak-kanan (`left: 48%`)** sehingga siluet bahu, tangan, dan topeng karakter berada tepat di belakang area teks menu.
  * Di belakang karakter, susun gugusan poligon bintang abstrak berwarna hitam pekat (`#050505`), abu-abu gelap, dan putih untuk menciptakan kedalaman komik.
* **Layer 2: Center-Aligned Curved Menu (`z-index: 10`)**
  * **Header Nama:** Letakkan logo nama **Abhidal** (gaya *ransom note* hitam-putih-merah) tepat di atas daftar menu di tengah layar (`margin: 0 auto`).
  * **Daftar Menu Utama (`PROFIL`, `PROYEK`, `SKILL`, `KONTAK`):**
    * Posisikan **rata tengah secara horizontal** (`left: 50%; transform: translateX(-50%)`), namun berikan *offset* horizontal sedikit melengkung pada tiap item (`translateX(-15px)`, `translateX(10px)`, `translateX(-10px)`, `translateX(15px)`) agar terasa organik seperti kurva jari tangan menu P5.
    * Gunakan font `Earwig Factory` berukuran besar (`clamp(2.8rem, 5vw, 4.5rem)`).
    * **Efek Hover Agresif:** Saat menu di-*hover*:
      1. Muncul **3 bentuk poligon tajam** di belakang teks (Merah `#E60012`, Biru Elektrik `#00F0FF`, Putih `#FFFFFF`) yang bergetar (*jitter* acak 2px setiap `0.08s`).
      2. Muncul **ikon tangan merah bersarung tangan P5** di sisi kiri teks aktif yang menunjuk langsung ke arah kata tersebut.
      3. Teks menu membesar (`scale(1.15) rotate(-3deg)`).
* **Layer 3: Persistent Game HUD (`z-index: 50`)**
  * **Pojok Kiri Atas:** Widget tanggal & waktu dinamis (`12/08 TUE | AFTER SCHOOL` / `EVENING` sesuai jam sistem) dengan bingkai poligon miring hitam-putih.
  * **Pojok Kiri Bawah:** Status `LV. 25 | INFORMATICS` dengan *EXP bar* miring menyala.
  * **Tengah Bawah (`MORGAN'S HINT`):** Kotak dialog hitam miring di bagian bawah layar. Wajib menampilkan gambar **`morgana-hud.png`** di sisi kiri kotak, diikuti teks instruksi dinamis yang berubah sesuai menu yang sedang di-*hover*.
  * **Pojok Kanan Bawah:** Indikator kontrol (`[CLICK] Confirm`, `[ESC] Back`) dan tombol toggle `BGM` & `SFX`.

---

## 4. Sistem Tipografi & Komponen `<RansomText />`

Untuk memperbaiki bug pemotongan kata (seperti *"TAKE Y / OUR PR / OJECT"* di prototipe sebelumnya), buat komponen khusus `RansomText.astro` / `RansomText.tsx`:

1. **Pengelompokan Per-Kata (`Word-Level Wrapping`):**
   * Pecah kalimat berdasarkan spasi (`text.split(' ')`), bungkus setiap kata dalam `<span class="inline-block whitespace-nowrap mr-3">`. Ini menjamin kata tidak akan pernah terpotong di tengah baris.
2. **Styling Per-Huruf (`Character-Level Chaos`):**
   * Pecah setiap kata menjadi huruf individual. Berikan variasi gaya secara deterministik (berdasarkan indeks huruf):
     * Rotasi acak antara `-5deg` hingga `+5deg`.
     * Variasi `font-scale` antara `0.95` hingga `1.12`.
     * Kombinasi kotak latar bergantian: Huruf putih di atas kotak hitam (`#050505`), huruf hitam di atas kotak putih (`#F4F4F4`), atau huruf putih di atas kotak merah (`#E60012`).

---

## 5. Rombak Halaman Konten dengan Aset Persona 5

### 1. Halaman `PROFIL` (Gaya *Confidant & Party Status*)
* **Sisi Kiri (Kartu Potret `LEADER`):**
  * Ganti ilustrasi vektor lama dengan `joker-portrait.png` beresolusi tinggi dengan efek *halftone* dan bingkai miring merah-putih.
  * Tambahkan *badge* `LEADER` dan 5 bintang kuning menyala (`MAX`).
* **Sisi Tengah (Data Identitas & Dialog):**
  * Perbarui kotak identitas:
    * `NAME`: **ABHIDAL**
    * `ROLE`: **MAHASISWA TEKNIK INFORMATIKA / FULLSTACK DEV**
    * `ORG`: **POLITEKNIK NEGERI BANDUNG**
  * Kotak dialog bio menggunakan gaya *speech bubble* tajam P5 dengan garis tepi putih tebal.
* **Sisi Kanan (Kartu Tarot Arcana):**
  * Gunakan gambar kartu Tarot asli Persona 5 (`tarot-the-fool.png` atau *The Star*) dengan label **ARCANA 0 - THE SEEKER**.
  * Berikan efek **3D Tilt Interaktif** saat kursor bergerak di atas kartu menggunakan GSAP.

### 2. Halaman `PROYEK` (Gaya *Mementos Requests*)
* Pertahankan konsep *Master-Detail Split View* yang sudah bagus, lalu tingkatkan detail visualnya:
  * **Sisi Kiri (Daftar Misi):** Tambahkan ikon elemen P5 (misal: ikon *Almighty*, *Electric*, *Curse*, *Bless*) di samping masing-masing proyek untuk menandakan kategori teknologi proyek.
  * **Sisi Kanan (Detail Misi):** Tambahkan *preview* gambar/mockup aplikasi dengan filter *duotone* merah-hitam yang berubah menjadi warna asli saat di-*hover*, serta tombol `EXECUTE (DEMO)` dan `INSPECT CODE (GITHUB)` yang bergetar saat di-*hover*.

### 3. Halaman `SKILL` (Gaya *Social Stats & Persona Skills*)
* **Sisi Kiri:** Grafik radar pentagon 5 atribut (`KNOWLEDGE`, `PROFICIENCY`, `GUTS`, `CHARM`, `KINDNESS`) yang sudutnya bisa diklik/di-hover dengan ledakan bintang kuning.
* **Sisi Kanan:** Daftar *tech stack* yang dikelompokkan layaknya daftar **Skill Card Persona 5** (lengkap dengan ikon elemen P5 di sebelah kiri nama skill dan indikator tingkat penguasaan `LV.1` – `MAX`).

### 4. Halaman `KONTAK` (Gaya *Authentic Phantom Thieves Calling Card*)
* **Perbaikan Layout Calling Card:**
  * Tempatkan **`phantom-logo.png`** (tengkorak bertopi pesulap) berukuran besar di bagian atas tengah kartu merah.
  * Gunakan `<RansomText />` dengan ukuran responsif (`clamp`) untuk tulisan **"TAKE YOUR PROJECT"** dan **"SEND A CALLING CARD TO ABHIDAL"** agar proporsional dan tidak terpotong.
  * Sediakan formulir pengiriman pesan langsung di atas kartu merah tersebut, serta tombol cepat (`EMAIL`, `GITHUB`, `LINKEDIN`, `UNDUH CV`).
  * **Animasi Submit:** Saat form dikirim, mainkan `calling-card.mp3`, layar berkedip kuning-hitam, lalu stempel raksasa **"MISSION START!"** membanting ke tengah layar dengan efek *camera shake* GSAP.

---

## 6. Prompt Instruksi Bertahap untuk AI Executor

Salin dan berikan perintah berikut kepada AI *coding assistant* kamu untuk mengeksekusi pembaruan ini secara rapi:

> **Prompt Eksekusi V2:**
> "Baca file `persona5_portfolio_upgrade_spec.md` dan lakukan pembaruan total (V2) pada proyek portofolio Astro + GSAP saya. Kerjakan secara bertahap agar hasilnya maksimal dan tidak ada kode yang terpotong:
>
> **Langkah 1: Font, Komponen `<RansomText />`, & Asset Placeholders**
> * Konfigurasikan `@font-face` untuk font Persona 5 (`EarwigFactory` dan `P5Hatty` dengan fallback Google Fonts `Anton` / `Archivo Black`).
> * Buat komponen `RansomText` yang memecah teks per-kata (`whitespace-nowrap`) agar kata tidak pernah terpotong di tengah baris, dan merender tiap huruf dengan rotasi serta kotak latar hitam/putih/merah bergaya P5.
> * Siapkan folder `public/assets/p5/` dan pastikan komponen gambar memiliki styling dan *fallback* yang rapi jika file PNG asli belum dimasukkan.
>
> **Langkah 2: Rombak Halaman Utama ke Center-Stage Overlapping Layout**
> * Ubah halaman utama dari rata kiri menjadi **rata tengah layar (`center-aligned`)**.
> * Tumpuk daftar menu melengkung (`PROFIL`, `PROYEK`, `SKILL`, `KONTAK`) tepat di atas render karakter Joker (`joker-menu-render.png`) dan gugusan bintang P5.
> * Tambahkan kursor tangan merah P5 di samping item menu aktif, poligon jitter biru-merah-putih saat hover, serta potret Morgana (`morgana-hud.png`) di kotak `MORGAN'S HINT` bagian bawah.
>
> **Langkah 3: Upgrade Halaman Profil, Proyek, Skill, & Calling Card**
> * Di halaman **Profil**, ganti `NAMA UNIVERSITAS` menjadi `POLITEKNIK NEGERI BANDUNG`, pasang `joker-portrait.png` di kartu `LEADER`, dan pasang `tarot-the-fool.png` dengan efek 3D tilt di sisi kanan.
> * Di halaman **Kontak**, perbaiki tata letak Calling Card agar teks *"TAKE YOUR PROJECT"* rapi tidak terpotong, tambahkan `phantom-logo.png`, dan pastikan animasi stempel *'MISSION START!'* + *screen shake* berjalan mulus saat form dikirim.
> * Tambahkan ikon elemen Persona 5 di halaman **Proyek** dan **Skill**.
>
> Mulai kerjakan **Langkah 1 dan Langkah 2** terlebih dahulu, berikan kode lengkapnya, lalu tunggu konfirmasi saya sebelum lanjut ke Langkah 3."