# Portofolio Phantom Thief

Portofolio pribadi bertema UI Persona 5, dibangun dengan [Astro](https://astro.build) dan [GSAP](https://gsap.com).

## Menjalankan

```powershell
npm install      # sekali saja
npm run dev      # buka http://localhost:4321
npm run build    # hasil siap deploy ada di folder dist/
```

## Mengganti isi

Semua isi ada di `src/data/`. Kamu tidak perlu mengubah kode halaman.

| File | Isi |
|---|---|
| `profile.json` | Nama, peran, kampus, semester, bio, minat, email, GitHub, LinkedIn |
| `projects.json` | Daftar proyek. Proyek pertama tampil paling besar. |
| `skills.json` | Lima Social Stats: level 1–5 dan daftar skill di tiap stat |

- **Foto:** taruh di `public/foto.jpg`, lalu isi `"photo": "/foto.jpg"` di `profile.json`.
- **Screenshot proyek:** taruh di `public/projects/nama.png`, lalu isi `"image": "/projects/nama.png"`.
- **CV:** taruh di `public/cv.pdf`.
- **Soundtrack BGM sendiri (opsional):** secara bawaan tombol `BGM` memutar groove Acid-Jazz / Shibuya orisinal lewat Web Audio API. Kalau kamu punya file MP3 sendiri untuk penggunaan lokal, taruh di `public/audio/bgm.mp3` lalu isi `"customBgm": "/audio/bgm.mp3"` di `profile.json`.
- `demo` atau `repo` yang dikosongkan (`""`) tidak akan menampilkan tombolnya.

> Data proyek dan skill sekarang masih contoh. Ganti dengan milikmu sebelum dipublikasikan.

## Struktur

```
src/
├─ layouts/Base.astro          head, font, navigasi, overlay transisi
├─ components/
│  ├─ Transition.astro         transisi halaman "All-Out Attack" (GSAP)
│  ├─ RansomTitle.astro        judul ala ransom note
│  ├─ ProjectCard.astro        kartu proyek miring
│  ├─ Nav.astro, Burst.astro, Mask.astro
├─ pages/                      index, about, projects, skills, contact
├─ scripts/motion.ts           GSAP + cek prefers-reduced-motion
└─ styles/global.css           warna, font, tombol
```

## Cara kerja transisi

`ClientRouter` dari Astro membuat perpindahan halaman tidak me-reload browser. Di `Transition.astro`:

1. `astro:before-preparation`: panel merah dan hitam menutup layar sambil halaman baru dimuat.
2. `astro:page-load`: panel menyapu keluar ke kanan.

Kalau pengunjung mengaktifkan *reduce motion* di sistemnya, semua animasi diganti dengan fade singkat.

## Deploy

Push ke GitHub, lalu impor repo-nya di [Vercel](https://vercel.com) atau [Netlify](https://netlify.com). Keduanya otomatis mengenali Astro.

## Catatan hak cipta

Situs ini hanya terinspirasi gaya Persona 5. Semua bentuk dibuat sendiri dengan SVG/CSS, dan font yang dipakai berasal dari Google Fonts. Jangan menambahkan logo, karakter, atau musik resmi Atlus.
