# DESIGN.md — Sistem Visual Editorial Monokrom Gelap

Adaptasi bahasa visual monokrom gelap, tipografi display `Unbounded`, hero 3 kolom dengan potret dot-matrix di tengah, custom cursor, dan motion halus yang terinspirasi dari `fiqtor.pages.dev`, dengan seluruh konten dan identitas milik Hidayat Eka Saputra.

## Palet Warna (CSS Variables)
- `--page-bg`: `#000000` (dasar halaman)
- `--hero-bg`: `#08080a` (latar hero & navbar scrolled glass)
- `--next-bg`: `#0e1015` (latar transisi bawah hero & section utama)
- `--surface`: `rgba(255, 255, 255, 0.035)` (permukaan kartu)
- `--surface-2`: `rgba(255, 255, 255, 0.06)` (hover permukaan)
- `--text`: `#f4f4f5` (teks utama)
- `--muted`: `rgba(255, 255, 255, 0.62)` (teks sekunder)
- `--line`: `rgba(255, 255, 255, 0.18)` (garis border & separator)
- `--ac`: `#cfcfcf` (aksen perak terang)
- `--ac2`: `#8a8a8a` (aksen abu sekunder)
- `--ease`: `cubic-bezier(0.22, 1, 0.36, 1)`

## Tipografi
- **Display**: `Unbounded` (700, 800) untuk brand mark, hero headline `<h1>`, judul section `.sec-title`, angka statistik, dan judul modal
- **Body**: `Inter` / `system-ui` (400, 500, 600, 700) untuk paragraf, label navigasi, tombol, dan metadata

## Struktur & Komponen Utama
- **Latar Tekstur**: Global dot matrix tipis (`30px × 30px`, `opacity: 0.06`) + cursor spotlight `.spot` (`520px × 520px`) yang menerangi pola titik mengikuti posisi pointer
- **Progress Bar**: Bar `3px` di tepi atas viewport (`scaleX(0 → 1)`) dengan gradien `--ac` ke `--ac2`
- **Custom Cursor**: Ring luar `.cur` (`40px`, `mix-blend-mode: difference`) dan dot inti `.cur-d` (`6px`); membesar menjadi `64px` (`.h`) di atas link/tombol dan `92px` putih solid (`.v`) dengan teks uppercase (`LIHAT` / `VIEW`) di atas kartu proyek
- **Navbar Fixed (`.nav`)**: Transparan di atas hero, berubah menjadi glassmorphism blur (`rgba(8,8,10,0.72)`) saat di-scroll; logo brand di kiri, pill links dengan `.pill` geser di tengah, switcher `[ ID | EN ]` + CV opsional + burger mobile di kanan
- **Hero 3 Kolom (`.hero`)**:
  - Kiri (`.side.left`): Eyebrow status dot berdenyut, `<h1>` `Unbounded` dengan baris terakhir outline (`-webkit-text-stroke`), typing rotator `.hero-rot`, dan statistik `.hero-stats`
  - Tengah (`.dot-portrait`): Potret profil `profile.jpg` yang dirender menjadi kanvas dot-matrix monokrom interaktif (dengan fallback gambar editorial high-contrast), berpadu lembut ke bawah via `mask-image`
  - Kanan (`.side.right`): Lead paragraph, pill `.tags`, tombol CTA pill putih (`.cta`) + ghost (`.cta-ghost`), dan ikon sosial bulat (`.hsb-btn`)
  - Bawah: `.scroll-hint` dengan garis vertikal animasi `@keyframes drip`
- **Marquee Strip (`.strip` / `.mq`)**: Teks horizontal berjalan tak terbatas dengan pemisah `✦`
- **Grid Proyek (`.pg` / `.card`)**: Kartu pertama lebar penuh 12 kolom horizontal (`.pc-big`), kartu berikutnya 6 kolom; efek 3D tilt (`perspective(1000px)`), zoom gambar hover, tombol Live Demo / Source Code / Detail Studi Kasus
- **Modal Studi Kasus**: Latar gelap blur dengan preview gambar, status, tech stack, Problem, Architecture, dan Highlights
- **Footer 3 Kolom (`.ft`)**: Brand + deskripsi singkat, navigasi, dan tautan eksternal/`llms.txt`

## Animasi & Aksesibilitas
- Smooth scrolling menggunakan `Lenis` + `GSAP ScrollTrigger`
- Animasi reveal elemen (`.rv` → `.rv.in`) dengan `IntersectionObserver` dan `ScrollTrigger`
- Mendukung `prefers-reduced-motion: reduce` dan menyembunyikan custom cursor/spotlight pada layar sentuh (`hover: none` / `pointer: coarse`)
