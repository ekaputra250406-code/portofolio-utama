# Aturan Proyek Portofolio (Wajib Dipatuhi AI)

1. Arsitektur & Pemisahan Data:
   - Gunakan stack ringan: HTML5, Tailwind CSS (CDN), dan Vanilla JavaScript modular tanpa backend CRUD.
   - WAJIB memusatkan seluruh teks konten (profil, hero, marquee, proyek, studi kasus, about, skill, kontak, footer, label UI) di dalam satu file `src/data.js`. Dilarang menulis teks konten panjang secara hardcoded di `index.html`.
   - Beri komentar singkat dalam Bahasa Indonesia di dalam `src/data.js` agar pemilik proyek mudah mengedit datanya sendiri.

2. Dukungan Bilingual (ID / EN):
   - Sediakan objek `id` dan `en` yang simetris di `src/data.js` dengan Bahasa Indonesia (`id`) sebagai bahasa default saat halaman pertama kali dibuka (dan mendukung parameter `?lang=id` / `?lang=en`).
   - Sediakan tombol switcher pill `[ ID | EN ]` di navbar untuk mengganti bahasa secara instan tanpa reload halaman.

3. Desain & Referensi Visual (Inspirasi `fiqtor.pages.dev`):
   - Gunakan bahasa visual **editorial monokrom gelap** (`#08080a` hero, `#0e1015` surface transisi, `#000000` page base, aksen putih `#ffffff` & abu `#cfcfcf` / `#8a8a8a`) dengan tipografi display **`Unbounded`** dan body **`Inter`** / `system-ui`.
   - **Navbar**: `position: fixed` transparan yang berubah menjadi glassmorphism blur saat di-scroll, logo brand geometris di kiri, tautan navigasi di tengah dengan indikator **sliding pill**, serta switcher bahasa, tombol CV opsional, dan tombol burger mobile di kanan.
   - **Hero 3 Kolom**: Kolom kiri (eyebrow status dot berdenyut, judul besar `Unbounded` dengan baris akhir outline stroke, teks peran mengetik/rotator, statistik), tengah (**foto profil dot-matrix** interaktif berbasis `<canvas>` dengan fallback gambar editorial yang memudar ke bawah), kolom kanan (deskripsi ringkas, pill tag, tombol CTA pill putih & ghost, serta ikon sosial).
   - **Custom Cursor & Interaksi**: Cursor kustom `mix-blend-mode: difference` (ring `.cur` + dot `.cur-d`) dengan label hover (`LIHAT`/`VIEW`) pada kartu proyek, dot-grid cursor spotlight (`.spot`), progress bar scroll 3px, animasi reveal saat scroll (`.rv` + Lenis/GSAP ScrollTrigger), efek 3D tilt pada kartu proyek, dan horizontal marquee tech stack.
   - **Kartu Proyek & Studi Kasus**: Proyek utama tampil lebar (featured 12 kolom horizontal), proyek lainnya 6 kolom. Setiap kartu wajib memiliki tombol Live Demo (atau badge status pengembangan jika belum live), GitHub Repo, dan Detail Studi Kasus (Modal) berisi Latar Belakang Masalah (Problem), Arsitektur Sistem (Architecture), dan Poin Teknis Utama (Highlights).

4. Fitur Opsional, Performa & Standar AI/SEO:
   - Jika nilai `cvUrl` di `src/data.js` masih kosong (`""`), sembunyikan tombol "Unduh CV" secara otomatis agar tidak terjadi broken link.
   - Hormati `prefers-reduced-motion: reduce` dan nonaktifkan custom cursor/spotlight pada perangkat sentuh.
   - Pastikan file `DESIGN.md`, `README.md`, dan `llms.txt` selalu sinkron dengan struktur terbaru proyek.
