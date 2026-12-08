# Cetak Biru V3: Penyempurnaan Menu Utama Autentik Persona 5

## 1. Fokus Pembaruan V3 (Main Menu Overhaul)

Halaman konten (`PROFIL`, `PROYEK`, `SKILL`, `KONTAK`) dan sistem transisinya sudah sangat solid. Pembaruan V3 ini berfokus secara presisi untuk menyempurnakan **Halaman Utama (Command Hub)** agar kepadatan visual, tipografi, dan hierarki warnanya identik dengan *Pause Menu* asli *Persona 5 / Persona 5 Royal* tanpa mengorbankan keterbacaan.

**4 Perubahan Inti V3:**
1. **Cluster Ornamen Bintang & Potongan Abu-Abu Monokrom:** Mengisi ruang kosong di sisi kiri dan belakang karakter dengan gugusan bintang tajam multi-ukuran berwarna abu-abu gelap, abu-abu terang, dan putih (menjaga kontras monokrom agar ramai namun tetap fokus).
2. **Pita Poligon Hitam untuk Setiap Kata Menu:** Memberikan latar belakang poligon hitam asimetris (`clip-path`) pada *setiap* item menu (`PROFIL`, `PROYEK`, `SKILL`, `KONTAK`) dalam kondisi default, sehingga teks tidak pernah bertabrakan langsung dengan detail ilustrasi karakter.
3. **Font & Tipografi *Cut-Out* P5 yang Lebih Autentik:** Menggunakan font bergaya *punk zine* (`Earwig Factory` / `P5Hatty` / `Luckiest Guy` + transformasi per-huruf) dengan rotasi dan skala acak ringan di setiap huruf menu utama.
4. **Komposisi Melengkung (*Staggered Arc*) & Skala Karakter:** Menyusun pita menu secara terpusat namun sedikit melengkung mengikuti kontur tubuh Joker, serta menambahkan potret Morgana pada kotak `MORGAN'S HINT`.

---

## 2. Spesifikasi Visual Layer Menu Utama (Z-Index Architecture)

Susun ulang elemen pada halaman utama (`index.astro` / `CommandHub`) dengan hierarki lapisan berikut:

### Layer 0: Crimson Sunburst & Halftone Base (`z-index: 1`)
* Background utama merah tua (`#D90012`) dengan garis *radial sunburst* gelap yang berputar lambat (`80s linear infinite`).
* Lapisan pola titik komik (*Ben-Day halftone dots*) transparan (`opacity: 0.15`) di seluruh layar.

### Layer 1: Monochrome Star Clusters & Jagged Shards (`z-index: 2`)
* **Gugusan Bintang Abu-Abu & Putih (SVG Component `<P5StarCluster />`):**
  * Buat komponen SVG berisi puluhan bintang berujung tajam (4 sudut dan 5 sudut) yang bertumpuk padat dalam berbagai ukuran (`16px` hingga `140px`).
  * Gunakan palet warna **monokrom abu-abu**: `#1E1E1E` (abu-abu arang), `#4A4A4A` (abu-abu medium), `#8E8E8E` (abu-abu terang), dan `#E5E5E5` (putih pucat).
  * Tempatkan gugusan ini secara padat di:
    1. **Area Kiri Atas & Kiri Tengah** (di belakang area menu agar sisi kiri tidak terasa kosong).
    2. **Di Balik Bahu & Punggung Joker** (menciptakan efek ledakan komik di belakang karakter).
    3. **Pojok Kanan Bawah** (di belakang widget kontrol).
  * Berikan animasi GSAP ambien: bintang-bintang tersebut berputar pelan (`rotation: ±15deg`) dan berdenyut tipis secara bergantian (`stagger`), serta bereaksi ringan terhadap gerakan mouse (*subtle parallax*).
* **Potongan Pita Bergerigi (*Jagged Polygons*):**
  * Tambahkan 2–3 bentuk poligon memanjang bergerigi berwarna hitam (`#080808`) dan abu-abu gelap (`#262626`) yang memotong layar secara diagonal di belakang karakter.

### Layer 2: Center-Right Character Render (`z-index: 3`)
* Tampilkan `joker-menu-render.png` dengan skala lebih dramatis (`height: 96vh`, `bottom: -2vh`, `left: 47%`).
* **Rim Light / Pemisah Kontras:** Tambahkan `filter: drop-shadow(-6px 0px 0px #050505) drop-shadow(4px -2px 0px #FFFFFF)` pada gambar Joker agar siluetnya terpisah tajam dari gugusan bintang abu-abu di belakangnya.

### Layer 3: Center-Aligned Polygon Menu (`z-index: 10`)
* **Logo Nama (`Abhidal`):**
  * Tetap berada di bagian atas tengah (`margin-bottom: 1.5rem`) dengan gaya *ransom note* kotak hitam-putih-merah, sedikit diperbesar dan diberi kemiringan `-3deg`.
* **Daftar Menu Utama (`PROFIL`, `PROYEK`, `SKILL`, `KONTAK`):**
  * Posisikan di tengah layar (`left: 50%; transform: translateX(-50%)`), tetapi terapkan **Staggered Arc Offset** pada masing-masing baris agar membentuk kurva dinamis mengikuti pose Joker:
    * `PROFIL`: `translateX(-22px) rotate(-2deg)`
    * `PROYEK`: `translateX(12px) rotate(1.5deg)`
    * `SKILL`: `translateX(16px) rotate(-1.5deg)`
    * `KONTAK`: `translateX(-18px) rotate(2deg)`
  * **Kotak Latar Wajib per Kata (Default State):**
    * Setiap item menu **wajib** memiliki latar belakang poligon hitam pekat (`background: #080808`) dengan bentuk trapesium/jajar genjang tajam menggunakan CSS `clip-path: polygon(4% 0%, 100% 6%, 96% 100%, 0% 92%)`.
    * Tambahkan bayangan blok keras warna merah gelap/putih (`drop-shadow(5px 5px 0px #000000)` atau pseudo-element `::before` berwarna putih/abu-abu yang sedikit bergeser) agar tiap kata terlihat seperti tempelan kertas majalah (*cut-out*).
    * Padding yang pas (`padding: 0.35rem 1.8rem`) dan jarak antar baris rapat (`gap: 0.65rem`) sehingga antar pita menu terasa padat dan saling bertumpuk.
  * **Tipografi Menu:**
    * Gunakan font khusus Persona 5 (`EarwigFactory` atau `P5Hatty`, fallback ke `Bangers` / `Anton` jika file `.woff2` lokal belum dipasang).
    * Terapkan **Per-Letter Chaos** ringan pada setiap huruf di dalam menu (setiap huruf memiliki rotasi acak `-5deg` s/d `+5deg` dan variasi `scale(0.95)` s/d `scale(1.12)`).
  * **Hover & Active State:**
    * Pita poligon hitam berubah menjadi **putih menyala (`#FFFFFF`)** dengan lapisan poligon **biru elektrik (`#00F0FF`)** dan **merah (`#E60012`)** yang bergetar (*jitter*) di belakangnya.
    * Teks berubah menjadi hitam pekat dengan **huruf pertama berwarna merah (`#E60012`)** dan membesar.
    * Ikon **tangan merah bersarung tangan P5** muncul tajam di sisi kiri pita menu aktif.

### Layer 4: Persistent HUD & Morgana Portrait (`z-index: 50`)
* **Kotak `MORGAN'S HINT` (Tengah Bawah):**
  * Tambahkan gambar potret Morgana (`morgana-hud.png`) yang menonjol keluar (*overflow visible*) di sisi kiri kotak dialog hitam miring bagian bawah.
  * Jika file gambar belum ada, render ilustrasi SVG wajah kucing hitam-putih bermata biru khas Morgana sebagai *fallback* bawaan agar tidak pernah tampil kosong.

---

## 3. Prompt Instruksi untuk AI Executor

Salin dan berikan instruksi berikut kepada AI *coding assistant* kamu untuk mengeksekusi pembaruan V3 ini:

> **Prompt Eksekusi V3:**
> "Baca file `persona5_portfolio_upgrade_spec.md` (Cetak Biru V3) dan perbarui **Halaman Utama (Menu Awal)** pada proyek portofolio Astro + GSAP saya tanpa merusak halaman Profil, Proyek, Skill, dan Kontak yang sudah berjalan baik. Fokuskan perubahan pada 4 hal berikut:
>
> 1. **Tambahkan Gugusan Bintang Abu-Abu & Poligon Monokrom (`<P5StarCluster />`):**
>    - Buat komponen SVG berisi banyak bintang tajam (4 dan 5 sudut) berbagai ukuran dengan gradasi warna monokrom (`#1E1E1E`, `#4A4A4A`, `#8E8E8E`, `#E5E5E5`) serta potongan poligon bergerigi hitam/abu-abu.
>    - Tempatkan secara padat di area kiri layar, di balik bahu render karakter Joker, dan pojok kanan bawah agar layar awal terasa ramai dan hidup khas Persona 5 tanpa mengganggu keterbacaan. Beri animasi rotasi lambat & parallax mouse dengan GSAP.
>
> 2. **Beri Latar Pita Poligon Hitam pada Setiap Kata Menu:**
>    - Pastikan setiap item menu (`PROFIL`, `PROYEK`, `SKILL`, `KONTAK`) dalam keadaan normal (tidak di-hover) duduk di atas pita poligon hitam pekat (`#080808`) dengan `clip-path` asimetris tajam dan outline/shadow berlapis gaya *cut-out*, sehingga teks tidak bertabrakan dengan siluet karakter di belakangnya.
>    - Saat di-hover, pita berubah menjadi putih dengan poligon jitter merah-biru elektrik di belakangnya, huruf pertama berwarna merah, dan kursor tangan merah P5 menunjuk ke menu tersebut.
>
> 3. **Perbaiki Font & Susunan Melengkung (*Staggered Arc*):**
>    - Gunakan font Persona 5 (`EarwigFactory` / `P5Hatty`, dengan fallback Google Font `Bangers` yang ekspresif) pada item menu utama, lengkap dengan variasi rotasi & skala kecil pada tiap hurufnya.
>    - Susun keempat pita menu di tengah layar dengan *offset* horizontal sedikit melengkung mengikuti kontur tubuh karakter Joker.
>
> 4. **Pertegas Kontras Render Joker & Ikon Morgana:**
>    - Tambahkan *drop-shadow* kontras pada render Joker agar terpisah tegas dari ornamen bintang abu-abu di belakangnya, dan pastikan kotak `MORGAN'S HINT` di bagian bawah menampilkan ikon potret Morgana di sisi kirinya.
>
> Berikan kode lengkap untuk file komponen yang diperbarui!"