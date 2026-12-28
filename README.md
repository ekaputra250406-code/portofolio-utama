# Personal Portfolio & Project Showcase

Website portofolio pribadi berbasis arsitektur statis yang ringan, cepat, bergaya **editorial monokrom gelap** (`#08080a` / `#0e1015` / `#000000`) dengan tipografi display `Unbounded`, hero 3 kolom dengan potret dot-matrix interaktif di tengah, custom cursor, animasi scrolling halus (`Lenis` + `GSAP ScrollTrigger`), serta dua bahasa (Bahasa Indonesia & Inggris).

## Fitur Utama
- **Bilingual Dinamis (`?lang=id` / `?lang=en`)**: Bahasa Indonesia sebagai default, otomatis membaca parameter query URL & `localStorage`, dan tombol switcher pill `[ ID | EN ]` di navbar tanpa reload halaman.
- **Single Source of Truth (`src/data.js`)**: Seluruh teks profil, hero, marquee tech stack, proyek, studi kasus, about, skill, kontak, footer, dan metadata SEO terpusat di satu file.
- **Navbar Fixed + Sliding Pill**: Transparan di atas hero lalu berubah menjadi glassmorphism blur saat di-scroll, dilengkapi indikator pill geser yang mengikuti tautan aktif/hover serta drawer mobile.
- **Hero 3 Kolom & Dot-Matrix Portrait**: Judul display `Unbounded` dengan baris akhir outline stroke, typing rotator peran, statistik, foto profil dot-matrix interaktif berbasis `<canvas>` (dengan fallback gambar monokrom editorial), CTA pill putih/ghost, ikon sosial bulat, dan animasi `scroll-hint` menetes.
- **Custom Cursor & Dot-Grid Spotlight**: Cursor kustom `mix-blend-mode: difference` (ring + dot) yang berubah label menjadi `LIHAT`/`VIEW` di atas kartu proyek, serta dot-grid spotlight mengikuti pointer (otomatis nonaktif di perangkat sentuh).
- **Animasi Scrolling & Marquee**: `Lenis` smooth scroll terintegrasi dengan `GSAP ScrollTrigger` progress bar 3px, scroll reveal (`.rv`), tech stack marquee loop tak terbatas, dan efek 3D tilt pada kartu proyek.
- **Project Case Studies (Modal Interaktif)**: Kartu pertama tampil lebar penuh horizontal (12 kolom), kartu berikutnya 6 kolom. Setiap proyek menyediakan tombol Live Demo (atau badge status pengembangan), GitHub, dan Modal Studi Kasus (Problem, Architecture, Highlights).
- **Safe Rendering & AI/SEO**: Tombol Unduh CV otomatis tersembunyi saat `cvUrl` kosong (`""`). Dilengkapi metadata dinamis OpenGraph, HTML semantik, dan ringkasan `llms.txt`.

## Struktur Proyek
```text
.
├── AGENTS.md       # Aturan arsitektur & panduan desain AI
├── DESIGN.md       # Token visual editorial monokrom gelap & sistem interaksi
├── index.html      # Kerangka HTML5 semantik, Unbounded/Inter, Tailwind, GSAP & Lenis
├── llms.txt        # Ringkasan profil & proyek ramah AI
├── README.md       # Dokumentasi proyek
├── assets/
│   ├── cv/         # Simpan file PDF CV di sini
│   └── images/     # Aset foto profil & preview proyek
└── src/
    ├── data.js     # Pusat seluruh data konten (id & en)
    ├── app.js      # Logika rendering, cursor, spotlight, dot-portrait canvas, animasi, & modal
    └── styles.css  # Sistem desain monokrom, navbar pill, hero 3 kolom, & responsif
```

## Menjalankan Secara Lokal
Jalankan perintah: `python3 -m http.server 8000` lalu buka `http://localhost:8000/?lang=id` (atau `?lang=en`) di browser. Gunakan server lokal (bukan membuka `file://` langsung) agar efek **dot-matrix portrait canvas** aktif penuh.
