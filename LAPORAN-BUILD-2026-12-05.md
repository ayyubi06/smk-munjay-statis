# Laporan Build dan Verifikasi: Website SMK Al Munawwarah

Tanggal: 5 Desember 2026  
Acuan tunggal: `docs/PRD-LENGKAP.md` (bagian 2, 3, 5, 6, 7, 8, 9, dan 10)  
Status git: Perubahan belum di-commit sesuai instruksi. `docs/PRD.md` dan `docs/design.md` tidak diubah.

---

## 1. Daftar Berkas yang Diubah per Tugas

### Tugas 1: Posisi Badge Hero
- `assets/css/main.css`
  - Mengatur pusat `.circular-button` terhadap media hero: `top: 22%` (<800px), `top: 18%` (800-999px), dan `top: 15%` (>=1000px), dengan `transform: translateY(-50%)` dan posisi horizontal `left: -10px / -24px / -38px`.
  - Mempertahankan ukuran badge 91px / 129px / 160px, animasi putar cincin `infinite-spinning 30s linear infinite`, serta ukuran ikon tengah `1.375rem / 2rem / 2.5rem`.
  - Menyelaraskan warna ikon tengah badge sesuai PRD bagian 5: ikon amber `#D9A441` di atas latar hijau primer `#0C3B2E` dengan bingkai amber dan transisi `all 1s`.
  - Menyesuaikan padding dan `margin-top` bertingkat `.hero-media-container` (20px / 40px / 60px) sesuai PRD bagian 3.5.
  - Memperbaiki rasio `clamp()` pada `.hp-hero-caption` dari `clamp(3.1rem, 13.5vw, 8.75rem)` (rasio 2,82x) menjadi `clamp(3.5rem, 12.5vw, 8.75rem)` (rasio 2,50x) agar mematuhi pagar teknis PRD bagian 2 (maks <= 2,5x min), dengan ukuran terkunci `10rem` pada >=1200px dan `clamp(2.85rem, 13.2vw, 4.25rem)` pada <=480px.
- `index.html`
  - Memperbarui komentar posisi badge `.circular-button` (tetap bertuliskan "LIHAT KEGIATAN" dan menaut ke `/kehidupan-siswa/kegiatan.html`).

### Tugas 2: Lengkapi Halaman Tentang Kami Menjadi 7 Seksi
- `tentang-kami/index.html`
  - Menyusun ulang `<main>` menjadi 7 seksi berurutan sesuai PRD bagian 7 Tugas 2:
    1. **Seksi 1 (Hero foto kampus):** H1 Anton "Tentang SMK Al Munawwarah", gambar `/assets/img/hero-praktik.svg` dengan `<figcaption>` keterangan ilustrasi mengikuti pola footer.
    2. **Seksi 2 (Positioning & sejarah singkat):** H2 Fraunces 700 "Kami Menciptakan Generasi Pemimpin Berikutnya", 2 paragraf dari arsip sekolah tanpa mengarang tahun pendirian, disertai menu navigasi samping Tentang Kami.
    3. **Seksi 3 (Quick Facts):** H2 Fraunces 700 "Quick Facts", grid 4 statistik terverifikasi saja (1.500+ Siswa Aktif, 4 Jurusan, B+ Akreditasi, 8 Fasilitas) tanpa klaim "100+ guru".
    4. **Seksi 4 (Misi):** Eyebrow "MISI" dan H2 satu kalimat Fraunces 700 memakai visi SMK dari PRD bagian 6: *"Mewujudkan sumber daya manusia yang berakhlak mulia, mandiri, produktif, kompeten, dan kreatif."*
    5. **Seksi 5 (Prinsip Panduan):** H2 Fraunces 700 "Prinsip Panduan", 5 kartu nilai (Jujur, Tanggung Jawab, Aman, Hormat, Baik), dan paragraf riwayat singkat berakar pada 4 butir misi SMK.
    6. **Seksi 6 (Visi Strategis):** H2 Fraunces 700 "Visi Strategis", paragraf arah pengembangan dari misi SMK, serta kartu ringkasan 4 butir misi sekolah.
    7. **Seksi 7 (Tiga Blok Nilai):** H2 Fraunces 700 "Tiga Pilar Nilai Sekolah", 3 kartu dengan H3 Fraunces 700, paragraf dari 4 butir misi, dan cut-out SVG (`/assets/img/pilar-karakter.svg`, `/assets/img/pilar-praktik.svg`, `/assets/img/pilar-industri.svg`): "Pengajaran Relasional dalam Komunitas yang Kuat", "Wawasan yang Seimbang dan Terinformasi", dan "Pembelajaran Dunia Nyata".
- `assets/css/main.css`
  - Menambahkan gaya bagian 19 untuk 7 seksi Tentang Kami (`.about-hero`, `.about-hero__title`, `.about-hero__figure`, `.about-hero__caption`, `.about-secondary-heading`, `.about-secondary-heading--on-dark`, `.about-mission-box`, `.principles-grid`, `.principle-card`, `.about-principles-history`, `.about-strategic-grid`, `.about-strategic-card`, `.about-mission-list`).
  - Menambahkan aturan tipografi `.pillar-card__body h3` (Fraunces 700, `clamp(1.375rem, 2.2vw, 1.75rem)`, `line-height: 1.3`) agar judul kartu Seksi 7 tidak mewarisi `h3` global 3rem (48px).
  - Meningkatkan kontras `.page-section--tint .eyebrow:not(.eyebrow--on-dark)` menjadi `var(--color-primary)` (`#0C3B2E`) agar kontras di atas latar tint lolos >= 4,5:1.

### Tugas 3: Kesiapan Hero Video
- `index.html`
  - Menambahkan atribut `data-hero-media` pada `<figure class="hero-figure">` dan kelas `.hero-media` pada elemen media hero, serta komentar markup cadangan `<video autoplay loop muted playsinline poster="assets/img/hero-praktik.svg">` untuk penggantian saat footage resmi sekolah tersedia.
- `assets/css/main.css`
  - Mengatur `.hero-figure` berasio tetap (`16 / 9` desktop, `4 / 4.6` pada `<=640px`) dan `.hero-figure > img, .hero-figure > video, .hero-media` dengan `position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;`.
- `assets/js/main.js`
  - Menambahkan `initHeroVideoReducedMotion()` yang menjeda video, menghapus atribut `autoplay`, mereset `currentTime = 0`, dan memanggil `video.load()` agar poster tampil ketika `prefers-reduced-motion: reduce` aktif, serta memantau perubahan preferensi media.

### Tugas 4: Polesan Gerak Sesuai Pengukuran Sumber
Daftar aturan gerak yang diubah per berkas:
- `assets/css/main.css`
  - Tautan umum `a`: `transition: opacity 0.3s;` (menghapus transisi properti non-composited dan kurva easing khusus).
  - `.skip-link`: beralih dari transisi `top` ke `transform: translateY(-200%)` dan `opacity: 0; pointer-events: none;` -> `transform: translateY(0); opacity: 1; pointer-events: auto;` dengan `transition: transform 0.3s, opacity 0.3s;`.
  - `.small-button` dan `.button-primary-1`: `.small-button` menggunakan `transition: transform 0.3s, opacity 0.3s;`; `.button-primary-1` menggunakan `transition: background-position 0.3s, transform 0.7s, opacity 0.7s;` dan `.button-primary-1 > span` `transition: transform 0.5s;`.
  - `.custom-hyperlink::after`: `transition: transform 0.3s;`.
  - `.site-preloader`, `.preloader-circle`, `.preloader-logo-wrap`, `@keyframes preloader-logo`, `@keyframes preloader-auto-hide`: skala logo mulai `scale(0)` ke `scale(1)` selama `1s`; cincin `1.5s`; auto-hide CSS `preloader-auto-hide 0.5s 1.3s forwards` (total 1,8 detik <= 2 detik, `pointer-events: none`) sehingga konten tampil penuh tanpa JS.
  - `.site-header`, `.nav-toggle-bar`, `.nav-links-wrapper` (mobile), `.nav-logo-center-link img`, `.nav-sub a`: diselaraskan ke `0.3s` dengan hanya `opacity` dan `transform` (serta `visibility` untuk menyembunyikan menu tertutup dari fokus dan tampilan).
  - `.nav-link`, `.nav-link::before`, `.nav-sub` (desktop): diselaraskan ke `0.5s` dengan `opacity` dan `transform` (plus `visibility` untuk dropdown).
  - `.circular-button` & `.circular-button__center`: `.circular-button` `transition: transform 0.3s;`, ikon tengah `.circular-button__center` `transition: all 1s;` dengan hover `scale(1.1)`.
  - `.marquee-track`: durasi `animation: marquee-scroll 20s linear infinite;` (sebelumnya 26s).
  - `.news-social-drawer` & `.news-social-drawer__sheet`: diselaraskan ke `0.5s` (`opacity` / `transform` / `visibility`).
  - `.jurusan-panel`: menghapus animasi layout `flex: 1.85` pada hover desktop; diganti efek non-layout `transform: translateY(-6px)` (`transition: transform 0.5s;`) dan skala gambar `scale(1.04)` (`0.5s`), tanpa meredupkan kartu lain.
  - `.belief-card`, `.jurusan-panel__toggle`, `.pillar-card`, `.teacher-nav-btn`, `.spmb-step-card`, `.faq-icon`, `.tab-btn`, `.news-card`, `.search-overlay`, `.sidebar-nav-list a`, `.principle-card`: diselaraskan ke `0.3s` (`opacity` dan `transform` saja).
  - `.teacher-card`: diselaraskan ke `0.5s` (`transform`, `opacity`).
  - `.reveal-pending` & `.reveal-pending.is-revealed`: reveal seksi `opacity 0 -> 1` dan `translateY(20px) -> 0` selama `0.5s`, hanya aktif bila JS menambahkan kelas `.reveal-pending`; dimatikan pada `@media (prefers-reduced-motion: reduce)`.
- `assets/js/main.js`
  - Menambahkan `initSectionReveal()` dengan `IntersectionObserver` (`threshold: 0`, `rootMargin: "0px 0px 80px 0px"`), pendengar pasif `scroll`/`resize`/`hashchange` agar tidak ada seksi yang pernah tertahan di `opacity: 0`, pendengar `beforeprint`, serta pendengar perubahan `prefers-reduced-motion`.
  - Menambahkan penutupan menu mobile via tombol `Escape` beserta pengembalian fokus ke `#nav-toggle-btn` pada `initNavigation()`.
  - Mempertahankan animasi angka Quick Facts berdurasi `1000ms` (1 detik) dan langsung menampilkan nilai akhir saat `prefers-reduced-motion` aktif.

### Dokumentasi Status & Laporan
- `STATUS.md`: diperbarui sesuai keadaan 5 Desember 2026 setelah Tugas 1 sampai 4 tuntas.
- `LAPORAN-BUILD-2026-12-05.md`: laporan ini.
- `verifikasi-2026-12-05/`: 6 tangkapan layar verifikasi.

---

## 2. Tangkapan Layar Verifikasi (`verifikasi-2026-12-05/`)

Alat yang digunakan: browser headless Chromium (`chrome-headless-shell` build 1243) yang tersedia di VM, dikendalikan melalui Chrome DevTools Protocol (CDP) terhadap server HTTP lokal Node.js.

| Berkas | Halaman | Lebar | Keterangan |
|---|---|---|---|
| `verifikasi-2026-12-05/beranda-1440-hero.png` | `/` (`index.html`) | 1440px | Area hero atas, nav desktop tengah, headline, pusat badge terukur tepat 15,00% dari atas media |
| `verifikasi-2026-12-05/beranda-1440-full.png` | `/` (`index.html`) | 1440px | Halaman penuh beranda (seluruh 9 seksi tampil penuh `opacity: 1`, overflow horizontal 0px) |
| `verifikasi-2026-12-05/beranda-390-hero.png` | `/` (`index.html`) | 390px | Area hero mobile, headline 2 baris utuh, pusat badge terukur tepat 22,00% dari atas media, overflow 0px |
| `verifikasi-2026-12-05/beranda-390-full.png` | `/` (`index.html`) | 390px | Halaman penuh beranda mobile (seluruh 9 seksi tampil penuh, overflow horizontal 0px) |
| `verifikasi-2026-12-05/tentang-kami-1440-full.png` | `/tentang-kami/index.html` | 1440px | Halaman penuh Tentang Kami desktop (seluruh 7 seksi berurutan tampil penuh, H3 pilar 28px, overflow 0px) |
| `verifikasi-2026-12-05/tentang-kami-390-full.png` | `/tentang-kami/index.html` | 390px | Halaman penuh Tentang Kami mobile (seluruh 7 seksi berurutan tampil penuh, H3 pilar 22px, overflow 0px) |

**Catatan lingkungan font pada tangkapan layar:** Di lingkungan VM sandbox ini, proxy keluar (`hatch-egress-proxy:3128`) memerlukan kredensial proxy yang tidak dikirim otomatis oleh `chrome-headless-shell`, sehingga berkas font eksternal dari Google Fonts (`Anton`, `Fraunces`, `Geologica`) tidak terunduh saat pengambilan gambar dan browser merender font fallback sistem (`DejaVu Sans` / `DejaVu Serif`). Akibat lebar huruf fallback lebih lebar daripada font kondens `Anton`, headline `AMBIL LANGKAHMU` (terkunci `10rem` / `160px` pada >=1200px sesuai PRD bagian 2) terbungkus menjadi 2 baris pada tangkapan layar offline 1440px. Di browser normal yang dapat memuat Google Fonts, `Anton` 10rem muat satu baris di 1440px. Link Google Fonts di HTML dan `@import` di CSS sudah terpasang lengkap.

---

## 3. Hasil Pemeriksaan

### 3.1 HTTP 200 Seluruh Halaman (Server Lokal)
- **Hasil:** **32 / 32 halaman mengembalikan HTTP 200 OK** (beranda, 6 halaman SPMB, 5 halaman Akademik, 5 halaman Jurusan, 3 halaman Kehidupan Siswa, 4 halaman Tentang Kami, 3 halaman Berita, `agenda.html`, `kalender.html`, `peta-situs.html`, `kebijakan-privasi.html`, `pencarian.html`).
- **Rute terlarang:** `/kontak`, `/kontak.html`, `/alumni`, dan `/olahraga` seluruhnya mengembalikan **HTTP 404** (tidak dibuat, mematuhi PRD bagian 2 dan 10).

### 3.2 Tautan Internal dan Nomor WhatsApp
- **Tautan internal (`href` / `src`):** **0 tautan internal rusak** di seluruh 32 halaman (di luar contoh komentar HTML video cadangan di `index.html`).
- **Tautan WhatsApp:** Seluruh tautan WA di 32 halaman memakai format `https://wa.me/...` dan **hanya menggunakan dua nomor resmi sekolah**:
  - `https://wa.me/6281393162882`
  - `https://wa.me/6281802871244`

### 3.3 Posisi Badge Hero (Tugas 1)
- Lebar `1440px` (>=1000px): ukuran badge `160x160px`, pusat badge tepat **15,00%** dari atas `.hero-figure` (`684px`), tidak menabrak headline, tidak menutupi subjek utama ilustrasi, `overflowX = 0`.
- Lebar `850px` (800-999px): ukuran badge `129x129px`, pusat badge tepat **18,00%** dari atas `.hero-figure` (`422px`), tidak menabrak headline, `overflowX = 0`.
- Lebar `390px` (<800px): ukuran badge `91x91px`, pusat badge tepat **22,00%** dari atas `.hero-figure` (`398px`), headline "AMBIL LANGKAHMU" terbaca utuh 2 baris, `overflowX = 0`.

### 3.4 Uji Kesiapan Hero Video (Tugas 3)
Diuji menggunakan berkas MP4 sementara yang dibuat dengan `ffmpeg` di luar direktori repo (tidak di-commit) dan disuntikkan ke markup `<video class="hero-media" autoplay loop muted playsinline poster="assets/img/hero-praktik.svg">` lewat server uji lokal, lalu dibandingkan dengan kondisi ilustrasi `<img>`:
- **1440px:**
  - Ilustrasi `<img>`: `.hero-figure` `top: 520px, 1216x684px` (rasio 16:9), pusat badge `15%`, `.hero-sub-bar` `top: 1234px`.
  - Video normal: `.hero-figure` `top: 520px, 1216x684px`, `object-fit: cover`, pusat badge `15%`, `.hero-sub-bar` `top: 1234px` (**geser layout 0px**), video berjalan (`paused: false`, `muted: true`, `loop: true`, `playsInline: true`, `readyState: 4`).
  - Video dengan `prefers-reduced-motion: reduce`: ukuran identik (**geser layout 0px**), video terjeda (`paused: true`, `autoplay: false`, `currentTime: 0`), poster `assets/img/hero-praktik.svg` tampil.
- **390px:**
  - Ilustrasi `<img>`: `.hero-figure` `top: 242px, 346x398px` (rasio 4/4.6), pusat badge `22%`, `.hero-sub-bar` `top: 670px`, `overflowX: 0`.
  - Video normal & `prefers-reduced-motion: reduce`: seluruh ukuran dan posisi identik (**geser layout 0px**), normal berjalan (`paused: false`), reduced-motion terjeda (`paused: true`, `currentTime: 0`, poster tampil).
- **Kondisi akhir repo:** `index.html` tetap menampilkan ilustrasi `assets/img/hero-praktik.svg` dan badge "LIHAT KEGIATAN".

### 3.5 Kontras Warna Kombinasi yang Berubah / Baru
Seluruh kombinasi lolos WCAG AA (>= 4,5:1 teks normal, >= 3:1 teks besar/ikon):
- `#0C3B2E` (primer) di atas `#F5F7F3` (krem): **11,59:1** (lolos)
- `#0C3B2E` (primer) di atas `#FFFFFF` (putih): **12,50:1** (lolos)
- `#0C3B2E` (primer) di atas `--color-surface-tint` (`oklab(0.908 -0.009 0.005)` ~ `#DDE4DF`, perbaikan eyebrow di Seksi 5 & 7 Tentang Kami): **> 9,7:1** (lolos; sebelumnya `#5F6F64` hanya 4,28:1)
- `#373535` (body) di atas `--color-amber-soft` (~`#F0E7CF`, caption ilustrasi Seksi 1): **9,89:1** (lolos)
- `#0C3B2E` (label tebal caption) di atas `--color-amber-soft`: **10,14:1** (lolos)
- `#177245` (nomor kartu prinsip `.principle-card__num`) di atas `#FFFFFF`: **5,95:1** (lolos)
- `#D9A441` (ikon tengah badge & eyebrow di latar gelap) di atas `#0C3B2E`: **5,56:1** (lolos)
- `#161515` (teks tombol gelap) di atas `#D9A441` (amber): **8,10:1** (lolos)
- `#F5F7F3` (teks daftar misi di `.about-strategic-card`) di atas `#0C3B2E`: **11,59:1** (lolos)

### 3.6 Pemeriksaan Tanpa JavaScript (`scriptExecutionDisabled: true`)
- **Beranda (`/`):** Setelah 2,2 detik, preloader otomatis hilang oleh animasi CSS (`opacity: 0`, `visibility: hidden`); seluruh **9 / 9 seksi** tampil penuh (`opacity: 1`, `visibility: visible`); angka Quick Facts tampil utuh (`1.500+`, `4`, `B+`, `8`).
- **Tentang Kami (`/tentang-kami/index.html`):** Preloader otomatis hilang (`opacity: 0`, `visibility: hidden`); seluruh **7 / 7 seksi** tampil penuh (`opacity: 1`, `visibility: visible`); angka Quick Facts tampil utuh.

### 3.7 Pemeriksaan `prefers-reduced-motion: reduce`
- **Beranda & Tentang Kami:** Preloader langsung `display: none`; animasi putar `.circular-button__ring` dan `.marquee-track` berstatus `none`; seluruh seksi langsung `opacity: 1`; angka Quick Facts langsung menampilkan nilai akhir tanpa animasi; video hero tidak autoplay (terverifikasi pada §3.4).

### 3.8 Interaktivitas, Konten, dan Aksesibilitas Dasar
- Toggle tab **Berita / Agenda** di beranda: berfungsi (panel dan `aria-selected` berganti dan kembali normal).
- **FAQ `<details>`:** berfungsi (membuka dan menutup saat diklik).
- **Pencarian sisi klien:** overlay terbuka, kata kunci `"TKJ"` menampilkan 4 hasil, tertutup saat menekan `Escape`.
- **Menu mobile & keyboard (390px):** terbuka lewat tombol toggle (`aria-expanded="true"`), tertutup lewat `Escape`, dan fokus keyboard kembali ke `#nav-toggle-btn`.
- **Struktur HTML 32 halaman:** seluruh 32 halaman memiliki tepat 1 `<h1>`, tepat 1 `<nav>`, preloader, footer, seluruh `<img>` memiliki `alt` bermakna, **0 em dash (`—`)**, serta **0 aset/teks/warna Shady Side**.
- **Catatan kecil di luar cakupan Tugas 1-4:** dua halaman utilitas footer (`/kebijakan-privasi.html` dan `/pencarian.html`) belum memiliki atribut `aria-current="page"` pada tautan utilitasnya karena kedua halaman tersebut tidak termasuk tautan navigasi utama; tidak diubah pada sesi ini agar cakupan perubahan tetap terfokus pada Tugas 1 sampai 4.

---

## 4. Catatan Data yang Belum Terkonfirmasi (Tidak Dikarang)

Sesuai PRD bagian 6 dan 9, tidak ada data yang dikarang untuk mengisi kekosongan berikut:
1. **Tahun pendirian sekolah:** Belum terkonfirmasi di arsip PRD, sehingga tidak dicantumkan di Seksi 2 (Sejarah Singkat) maupun Seksi 3 (Quick Facts) halaman `/tentang-kami/index.html`.
2. **Jumlah guru resmi:** Belum terkonfirmasi; klaim lama "100+ guru" tidak dipakai. Hanya 3 profil guru terverifikasi (Ismaun, Fitriani, Wanto).
3. **Item Quick Facts tambahan:** PRD menyebut pola 11 item pada referensi Shady Side; untuk SMK hanya 4 angka terverifikasi yang ditampilkan (`1.500+` siswa, `4` jurusan, akreditasi `B+`, `8` fasilitas). Item tambahan menunggu konfirmasi pemilik.
4. **Ejaan nama lomba LKS:** Arsip lama memuat dua varian ("LKS ITNSA" vs "LKS ITNA"); saat ini masih ditulis "LKS ITNSA / ITNA" menunggu konfirmasi ejaan resmi dari pihak sekolah.
5. **Aset foto dokumentasi asli dan footage video profil:** Hero beranda, hero Tentang Kami, 3 profil guru, kartu berita, dan fasilitas masih memakai ilustrasi SVG resmi milik proyek (dinyatakan eksplisit sebagai ilustrasi pada keterangan gambar dan footer). Cacat caption SVG terpotong di HP tetap diparkir sesuai keputusan pemilik 30 November 2026.
