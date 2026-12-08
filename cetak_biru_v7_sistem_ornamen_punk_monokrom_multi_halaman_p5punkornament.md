# Cetak Biru V7: Sistem Ornamen Punk Monokrom Multi-Halaman (`P5PunkOrnament`)

## 1. Tujuan Pembaruan V7
Melengkapi seluruh halaman portofolio Persona 5 dengan komponen latar belakang dekoratif **kolase punk monokrom** (bintang konsentris berinti titik *halftone* putih, pita garis zebra miring, angka stensil raksasa ber-*outline* ganda, dan stiker *ransom note* miring) yang:
1. **Bebas dari lencana `"THE PHANTOMS / MENU: MAIN / SELECT A COMMAND"`** agar tidak tumpang tindih dengan navigasi utama portofolio.
2. **Memiliki 6 variasi tata letak, posisi sudut, angka stensil, stiker teks, dan ciri khas geometris berbeda** di tiap halaman (`Home`, `Profil`, `Pengalaman`, `Proyek`, `Skill`, dan `Kontak`) sehingga setiap halaman punya identitas visual tersendiri namun tetap dalam satu bahasa desain Persona 5.
3. **Dibangun dengan Inline SVG & CSS murni** (tajam di semua resolusi layar, ringan, dan bisa dianimasikan dengan GSAP).

---

## 2. Arsitektur Komponen `P5PunkOrnament` (`src/components/P5PunkOrnament.astro` / `.tsx`)

### A. Primitif SVG Wajib (`<defs>` & Pola Monokrom)
Gunakan palet monokrom ketat (`#050505` hitam pekat dan `#FFFFFF` putih murni, tanpa gradasi warna lain):

```svg
<defs>
  <!-- 1. Pola Halftone Dots Putih di atas Hitam -->
  <pattern id="p5-halftone" width="10" height="10" patternUnits="userSpaceOnUse">
    <rect width="10" height="10" fill="#050505" />
    <circle cx="5" cy="5" r="2.6" fill="#FFFFFF" />
  </pattern>

  <!-- 2. Pola Pita Zebra Diagonal Kontras Tinggi -->
  <pattern id="p5-zebra" width="16" height="16" patternTransform="rotate(42)" patternUnits="userSpaceOnUse">
    <rect width="8" height="16" fill="#FFFFFF" />
    <rect x="8" width="8" height="16" fill="#050505" />
  </pattern>

  <!-- 3. Definisi Bintang 5-Sudut Standar (Pusat 0,0, Radius Luar 100) -->
  <polygon id="p5-star-shape" points="0,-100 22,-31 95,-31 36,12 59,81 0,38 -59,81 -36,12 -95,-31 -22,-31" />
</defs>
```

### B. Struktur Bintang Konsentris (*Concentric Halftone Star*)
Setiap bintang dalam kolase dirender sebagai `<g>` berlapis agar menghasilkan kontras tebal khas Persona 5:
1. **Lapisan Terluar (Outline Hitam Tebal):** `<use href="#p5-star-shape" transform="scale(1.24)" fill="#050505" />`
2. **Lapisan Tengah (Cincin Putih Tebal):** `<use href="#p5-star-shape" transform="scale(1.0)" fill="#FFFFFF" />`
3. **Lapisan Inti (Variasi Hitam Pekat atau Halftone):** `<use href="#p5-star-shape" transform="scale(0.66)" fill="url(#p5-halftone)" />` (atau `fill="#050505"` secara berselang-seling).

### C. Angka Stensil Raksasa (*Stencil Number*)
* Teks angka miring berukuran masif (`font-size: 160px–220px`, `font-weight: 900`, `font-style: italic`, `transform: rotate(-14deg)`).
* Menggunakan efek *double-outline* melalui SVG `paint-order: stroke fill;` (isi putih `#FFFFFF`, stroke hitam `#050505` ketebalan `18px`, ditambah drop-shadow putih/hitam).
* Posisikan sebagian tertumpuk di belakang bintang-bintang bagian bawah agar menyatu dengan kolase.

### D. Stiker *Ransom Note* Tunggal
* Satu kotak persegi panjang putih miring (`background: #FFFFFF; border: 4px solid #050505; box-shadow: 6px 6px 0 #050505;`).
* Di dalamnya, setiap huruf dibungkus kotak hitam individual (`background: #050505; color: #FFFFFF;`) dengan rotasi acak ringan (`-5deg` s.d. `+5deg`) dan ukuran font sedikit bervariasi.

---

## 3. Spesifikasi 6 Varian Halaman (`variant` Prop)

Komponen menerima prop `variant: 'home' | 'profile' | 'experience' | 'projects' | 'skills' | 'contact'` dan `lang: 'id' | 'en'`. Letakkan pada lapisan latar belakang (`position: fixed; inset: 0; z-index: 2; pointer-events: none;`) di atas background merah dan di bawah konten utama:

| Varian Halaman | Posisi & Komposisi Layout | Angka Stensil | Stiker *Ransom Note* (`EN` / `ID`) | Ciri Khas Tambahan |
| :--- | :--- | :---: | :--- | :--- |
| **`home`** | Kolase vertikal padat mengalir di **sisi kanan** layar (di belakang siluet Joker). | **`00`** (kanan bawah) | `"DON'T LOOK AT ME LIKE THAT"` (kanan atas) | Pita zebra memotong diagonal dari kanan tengah ke arah kiri bawah. |
| **`profile`** | Terpisah di **pojok kiri atas & kanan bawah** (mengosongkan area tengah untuk pentagon *Social Stats* & kartu Arcana). | **`01`** (kanan bawah) | `"PHANTOM LEADER"` / `"PEMIMPIN PHANTOM"` | Tambahan garis bingkai kartu Tarot geometris hitam-putih tipis di sela bintang. |
| **`experience`** | Melengkung di **kanan bawah & tepi kanan atas** (mengimbangi daftar *Confidant* melengkung di kiri). | **`02`** (kanan tengah) | `"FORGED BONDS"` / `"IKATAN TERJALIN"` | Pita zebra berbentuk patahan petir runcing (*jagged lightning shards*). |
| **`projects`** | Terkonsentrasi di **kanan atas & belakang kartu preview proyek** (daftar misi di kiri tetap bersih). | **`03`** (belakang kartu preview) | `"TARGET ACQUIRED"` / `"TARGET TERKUNCI"` | Ornamen cincin bidikan (*crosshair* hitam-putih) di atas bintang inti *halftone*. |
| **`skills`** | Pola sayap asimetris di **kiri bawah & kanan atas** layar membingkai daftar kemampuan teknis. | **`04`** (kiri bawah) | `"WILD CARD ARSENAL"` / `"ARSENAL WILD CARD"` | Pecahan poligon segitiga tajam (*jagged shards*) lebih dominan dibanding bintang. |
| **`contact`** | Membingkai **keempat sudut layar** (*corner vignette*) memusatkan perhatian ke kartu *Calling Card* di tengah. | **`05`** (kanan bawah) | `"TAKE YOUR HEART"` / `"CURI HATIMU"` | Siluet kartu-kartu kecil hitam-putih beterbangan keluar dari tumpukan bintang. |

---

## 4. Aturan Animasi & Responsivitas

1. **Animasi Ambien GSAP / CSS Halus:**
   * Terapkan gerakan *micro-float* dan rotasi sangat lambat (`±2deg`, durasi `5s–8s`, `yoyo: true`) secara bergantian pada bintang *halftone* dan pita zebra agar layar terasa hidup seperti UI game Persona 5 tanpa mengalihkan perhatian dari konten utama.
   * Saat transisi masuk halaman (*page enter*), berikan animasi *stagger scale-in* singkat (`0.35s`, `ease: "back.out(1.7)"`) pada stiker *ransom note* dan angka stensil.
2. **Responsivitas Layar Kecil (`< 768px`):**
   * Perkecil skala klaster sudut menjadi `transform: scale(0.55)` dan turunkan opasitas lapisan bintang di belakang area teks (`opacity: 0.35`) pada layar mobile agar teks deskripsi tetap terbaca jelas.

---

## 5. Prompt Instruksi Siap Pakai untuk AI Executor

Salin seluruh blok prompt di bawah ini dan berikan langsung kepada AI *coding assistant* kamu:

> **Prompt Eksekusi V7:**
> "Baca file `persona5_portfolio_upgrade_spec.md` (Cetak Biru V7) dan buat komponen dekorasi latar belakang modular **`P5PunkOrnament`** menggunakan **inline SVG dan CSS murni** (hanya hitam `#050505` dan putih `#FFFFFF`, tanpa warna lain), lalu terapkan ke seluruh halaman portofolio saya.
>
> **Ketentuan Wajib:**
> 1. **Jangan** membuat lencana/kotak teks `'THE PHANTOMS / MENU: MAIN / SELECT A COMMAND'` di komponen ornamen ini.
> 2. Gunakan `<defs>` SVG berisi `<pattern>` **titik halftone putih di atas hitam**, `<pattern>` **garis zebra diagonal hitam-putih**, dan simbol **bintang 5-sudut konsentris 3 lapis** (outline luar hitam tebal, cincin dalam putih tebal, dan inti variasi hitam pekat atau pola *halftone* putih).
> 3. Tambahkan **angka stensil raksasa miring** (`rotate(-14deg)`) ber-outline ganda hitam-putih yang sebagian tertumpuk di belakang bintang bawah, serta **stiker *ransom note* miring** dengan huruf-huruf potongan kotak hitam individual.
> 4. Implementasikan **6 variasi `variant` berbeda** di semua halaman (`pointer-events: none`, berada di atas background merah dan di bawah konten utama):
>    * `variant="home"` (Home Hub): Kolase vertikal padat di **kanan layar** di belakang Joker, angka **`00`**, stiker `"DON'T LOOK AT ME LIKE THAT"` di kanan atas.
>    * `variant="profile"` (Profil): Terpisah di **kiri atas & kanan bawah** (tengah kosong), angka **`01`**, stiker `"PHANTOM LEADER"` / `"PEMIMPIN PHANTOM"`, ditambah garis bingkai kartu geometris tipis.
>    * `variant="experience"` (Pengalaman): Melengkung di **kanan bawah & kanan atas**, angka **`02`**, stiker `"FORGED BONDS"` / `"IKATAN TERJALIN"`, pita zebra berbentuk patahan petir runcing.
>    * `variant="projects"` (Proyek): Mengelompok di **kanan atas & belakang area kartu preview**, angka **`03`**, stiker `"TARGET ACQUIRED"` / `"TARGET TERKUNCI"`, ditambah cincin bidikan (*crosshair*) hitam-putih.
>    * `variant="skills"` (Skill): Mengapit di **kiri bawah & kanan atas**, angka **`04`**, stiker `"WILD CARD ARSENAL"` / `"ARSENAL WILD CARD"`, ditambah pecahan segitiga tajam (*jagged shards*).
>    * `variant="contact"` (Kontak): Membingkai **keempat sudut layar** menuju Calling Card, angka **`05`**, stiker `"TAKE YOUR HEART"` / `"CURI HATIMU"`, ditambah siluet kartu kecil hitam-putih melayang.
> 5. Hubungkan teks stiker dengan sistem bahasa `ID | EN` yang sudah ada, tambahkan animasi ambien halus GSAP/CSS, dan pastikan tetap responsif di layar mobile. Berikan kode lengkap untuk file komponen baru dan pembaruan di setiap halaman!"