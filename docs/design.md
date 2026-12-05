# Spesifikasi Desain Website SMK Al Munawwarah

Dokumen ini adalah spesifikasi desain untuk agent di VS Code yang membangun ulang website SMK Al Munawwarah mengikuti desain dan arsitektur Shady Side Academy. Dokumen pendamping: `PRD.md` (spesifikasi produk, arsitektur informasi, dan spesifikasi per halaman). Baca keduanya sebelum membangun.

Bahasa dokumen: Bahasa Indonesia (istilah teknis boleh Inggris). Dokumen ini tidak memakai tanda em dash.

---

## 1. Prinsip desain

1. **Adopsi penuh, bukan inspirasi longgar.** Desain dan arsitektur mengikuti Shady Side Academy. Yang berubah: konten (SMK Al Munawwarah, Bahasa Indonesia), palet (Hijau Hutan dan Amber), dan foto (aset SMK sendiri). Jangan mengubah pola layout, hierarki, atau ritme halaman tanpa alasan yang dicatat.
2. **Satu benang merah.** Frasa "Belajar yang Bergerak" adalah benang merah situs. Muncul di hero, di hub akademik, di halaman pengalaman khas, dan di penutup. Jangan mengganti frasa ini dengan sinonim lain di tiap halaman.
3. **Tipografi sebagai identitas.** Anton untuk headline raksasa, Geologica untuk isi dan navigasi, Fraunces 700 untuk judul sekunder. Tiga font ini cukup; jangan menambah font keempat.
4. **Warna hemat dan bermakna.** Primer hijau hutan untuk teks dan struktur, sekunder hijau untuk aksen sekunder dan tombol, amber hanya untuk sorot dan aksen (garis sorot, sunburst, badge). Latar krem untuk sebagian besar halaman. Jangan memakai biru-emas Shady Side.
5. **Gerak halus, bukan gerak pamer.** Animasi hanya opacity dan transform. Durasi pendek (0,3 sampai 0,7 detik). Semua animasi berhenti bila pengguna mengatur `prefers-reduced-motion`.
6. **Keterbacaan di atas dekorasi.** Kontras teks minimal 4,5:1. Judul memakai `text-wrap: balance`. Paragraf memakai `text-wrap: pretty`. Teks di atas amber wajib gelap (putih di amber hanya 2,25:1 dan gagal WCAG).

---

## 2. Token warna

### 2.1 Palet SMK (wajib dipakai)

| Peran | Nama | Nilai | Pemakaian |
|---|---|---|---|
| Primer | Hijau Hutan | `#0C3B2E` | Teks judul, nav, footer, garis pemisah, latar gelap |
| Sekunder | Hijau | `#177245` | Tombol primer, tautan aktif, aksen sekunder |
| Latar | Krem | `#F5F7F3` | Latar halaman utama |
| Aksen | Amber | `#D9A441` | Garis sorot, sunburst hero, badge, garis bawah hover |
| Netral | Abu Hijau | `#5F6F64` | Teks sekunder, lead-in, label kecil |

Warna lain yang dipakai di situs (dari arsip dan dari pola Shady Side):

- Putih `#FFFFFF`: latar kartu, latar dropdown nav, latar preloader.
- Abu terang `#F2F3EE`: latar footer (pola Shady Side memakai `#f2f3ee` untuk footer).
- Teks isi `#373535`: warna teks badan (pola Shady Side).
- Abu sedang `#656263`: warna lead-in (pola Shady Side).
- Hitam lembut `#161515`: warna subtitle footer dan teks gelap di atas amber.

### 2.2 Peran warna Shady Side (referensi, jangan dipakai mentah)

Palet asli Shady Side: navy `#041E42` (primer) dan emas `#FFB81C` (sekunder). Peran keduanya dipetakan ke palet SMK: navy menjadi Hijau Hutan `#0C3B2E`, emas menjadi Amber `#D9A441`. Warna sorot tambahan di Shady Side (biru `#5B98CA`, merah `#E95558`, oranye `#FE7129`, pink `#FF1CA5`, kuning terang `#FFFF01`) dipakai sebagai referensi untuk variasi sorot per kolom footer saja; bila dipakai, sesuaikan dengan palet SMK dan pastikan kontras tetap lolos.

### 2.3 Rasio kontras (WCAG, dihitung 25 Nov 2026)

- Putih di primer `#0C3B2E`: 12,50:1 (lolos).
- Putih di sekunder `#177245`: 5,95:1 (lolos).
- Primer di latar `#F5F7F3`: 11,59:1 (lolos).
- Netral `#5F6F64` di latar: 4,94:1 (lolos).
- Primer di aksen `#D9A441`: 5,56:1 (lolos).
- **Putih di aksen `#D9A441`: 2,25:1 (gagal). Teks di atas amber wajib gelap (`#0C3B2E` atau `#161515`).**
- Putih di netral: 5,32:1 (lolos).

### 2.4 Aturan tint

Tint dan warna turunan memakai `color-mix()` in oklab. Contoh: latar kartu yang sedikit lebih gelap dari krem memakai `color-mix(in oklab, #F5F7F3 90%, #0C3B2E)`. Jangan memakai `rgba()` dengan nilai yang ditebak untuk tint; pakai `color-mix()`.

---

## 3. Tipografi

Semua font dari Google Fonts. `@import` memakai Anton, Fraunces, dan Geologica.

### 3.1 Peran font

| Peran | Font | Bobot | Pemakaian |
|---|---|---|---|
| Headline hero | Anton | 400 | Headline raksasa hero, judul deklaratif besar |
| Judul sekunder | Fraunces | 700 | Judul seksi sekunder, judul kolom footer |
| Isi dan navigasi | Geologica | 400 (isi), 700 (nav dan judul), 900 (heading) | Semua teks isi, nav, heading H1 sampai H6 |

Catatan penting: di main.css Shady Side, `html` memakai `font-family: Geologica, serif` (Geologica dideklarasikan sebagai serif di stylesheet itu). Ikuti pola yang sama: Geologica adalah font isi, Anton adalah font headline, Fraunces adalah font judul sekunder.

### 3.2 Skala tipografi (dari main.css Shady Side, 6.681 baris, dibaca langsung 26 Nov 2026)

Ukuran desktop (lebar 1000px ke atas), lalu ukuran layar sempit di bawahnya.

**H1 (Geologica 900, primer, margin-bottom 50px):**

- Desktop: 4.5rem / 5.4rem.
- Lebar 999px ke bawah: 3rem / 3.6rem.
- Lebar 389px ke bawah: 2.125rem / 2.55rem.

**H2 (Geologica 900, primer):**

- Desktop: 4rem / 4.8rem.
- Lebar 999px ke bawah: 2.125rem / 2.55rem.

**H3 (Geologica 900, primer):**

- Desktop: 3rem / 3.6rem.
- Lebar 999px ke bawah: 1.625rem / 1.95rem.

**H4 (Geologica 900, primer, uppercase, margin-bottom 20px):**

- Desktop: 2rem / 2.4rem.
- Lebar 999px ke bawah: 1.25rem / 1.5rem.

**H5 (Geologica 900, primer, uppercase, margin-bottom 15px):**

- Desktop: 1.5rem / 1.8rem.
- Lebar 999px ke bawah: 1.125rem / 1.35rem.

**H6 (Geologica 900, primer, uppercase):**

- Desktop: 1.125rem / 1.35rem.
- Lebar 999px ke bawah: 1rem / 1.2rem.

**Teks isi (body):**

- Geologica, warna `#373535`, latar putih atau krem, 1.125rem / 1.6875rem.
- `ul` dan `ol` tanpa kelas memakai bobot 200.

**Lead-in (`.lead-in`):**

- 1.625rem / 2.4375rem, bobot 400, warna `#656263`.
- Lebar 799px ke bawah: 1rem / 1.5rem.
- `strong` di dalamnya: primer, uppercase, bobot 900.

**Lead-in alternatif (`.alternative-lead-in`):**

- Fraunces, 1.625rem / 2.4375rem, bobot 400, warna `#656263`.

**Blockquote:**

- 2.5rem / 1, primer.
- Varian sepertiga kolom: 1.125rem / 1.6875rem.

**Tabel (`th`):**

- 1.125rem / 1.35rem, uppercase.
- Lebar 999px ke bawah: 1rem / 1.2rem.

### 3.3 Headline hero

Headline hero memakai Anton 400, uppercase, rata tengah, line-height 100%. Ukuran di Shady Side: 10rem tetap (160px) pada `.hp-hero-caption.fsElementTitle`. Desain ketiga SMK memakai `clamp(3.4rem, 12.6vw, 12.5rem)` sama dengan 181px di 1440px. Lihat keputusan terbuka di PRD bagian 11.1: headline pecah dua baris di desktop 1440px saat Google Fonts gagal dimuat (font fallback lebih lebar). Pilihan (a) kecilkan headline supaya muat satu baris bahkan dengan font fallback, atau (b) terima dua baris sebagai layout yang disengaja. Keputusan belum dijawab pemilik. Sampai ada keputusan, ukuran headline mengikuti nilai Shady Side (10rem) sebagai batas atas yang aman, dan audit ulang dilakukan sesudah keputusan diambil.

### 3.4 Judul deklaratif besar (`.animate-text`)

Pola judul deklaratif yang muncul saat scroll (contoh: "Kami memberi ruang agar kamu bisa ambil langkahmu"):

- `.animate-text.heading-style h2`: Anton, 3.75rem / 100%, uppercase, primer, rata tengah, margin-bottom 30px.
- Lebar 800px ke atas: 6.25rem / 120%.
- Lebar 1200px ke atas: 7.5rem.
- `em` di dalamnya: Geologica, 1.25rem / 120%, bobot 700, tampil sebagai block. Lebar 800px ke atas: 1.625rem. Lebar 1200px ke atas: 2rem.
- `.animate-text h2` (varian Fraunces): Fraunces, 2.125rem, bobot 700, 120%. Lebar 800px ke atas: 3.75rem. Lebar 1000px ke atas: 4rem.

### 3.5 Aturan ukuran font (modern-web-guidance)

- Ukuran font memakai `clamp()` dengan nilai maks tidak lebih dari 2,5 kali nilai min.
- Judul memakai `text-wrap: balance`.
- Paragraf memakai `text-wrap: pretty`.
- Kapitalisasi judul harus konsisten di seluruh situs. Di Shady Side ditemukan inkonsistensi kapitalisasi ("joyful and intentional", "solving real-world problems", "exploring Connecting pathways"); jangan ditiru. Aturan SMK: judul seksi memakai huruf besar di awal tiap kata penting (title case Indonesia yang konsisten), kecuali headline hero dan judul deklaratif yang memakai huruf besar semua.

---

## 4. Layout dan grid

### 4.1 Lebar konten

- Lebar maks konten utama: 1180px (pola `.fsBanner` di footer Shady Side).
- Padding sisi konten: 20px di layar sempit, bertambah di layar lebar.
- Hero memakai lebar penuh (foto dan headline selebar layar), konten di dalamnya memakai lebar maks yang sama.

### 4.2 Grid dua kolom (pola `.fsTwoColumnWideRightLayout`)

- Kolom sepertiga: 440px plus padding-right 60px, berlaku pada lebar 800px ke atas.
- Grid kartu berita: 3 kolom di desktop, 2 kolom di tablet, 1 kolom di mobile.
- Grid kartu jurusan: 4 kolom di desktop, 2 kolom di tablet, 1 kolom di mobile.
- Peta situs: 2 kolom pada lebar 600px ke atas.

### 4.3 Breakpoint (dari main.css Shady Side)

Breakpoint yang dipakai: 389, 600, 800, 999, 1000, 1100, 1200, 1300, 1400.

- Di bawah 1000px: nav desktop disembunyikan, nav mobile tampil.
- Di bawah 999px: ukuran heading mengecil (lihat bagian 3.2).
- Di bawah 800px: lead-in mengecil, badge video mengecil.
- Di bawah 600px: peta situs 1 kolom.
- Di bawah 389px: H1 mengecil ke 2.125rem.

### 4.4 Spacing

- Margin bawah H1: 50px.
- Margin bawah H4: 20px.
- Margin bawah H5: 15px.
- Margin bawah judul deklaratif besar: 30px.
- Padding footer: 60px atas, 20px sisi, 42px bawah.
- Padding tombol: 16px atas, 32px sisi, 13px bawah (lihat bagian 5.4).
- Jarak antar item nav mobile: margin bawah 32px.
- Jarak antar kolom footer: pemisah vertikal 1px primer, padding 20px 0 20px 20px pada lebar 1000px ke atas.

---

## 5. Komponen

### 5.1 Navigasi utama

Satu elemen `<nav>` untuk semua ukuran layar. Tautan halaman aktif memakai `aria-current="page"`.

**Desktop (lebar 1000px ke atas):**

- Nav tampil sebagai baris flex dengan wrap, rata tengah.
- Kiri: Kenali Kami, Jelajahi SPMB, Berpikir Luas.
- Tengah: lambang sekolah.
- Kanan: Hidup di Sini, Kabar Sekolah, tombol "Daftar SPMB".
- Jarak antar item: margin 0 12px (lebar 1100px ke atas: 15px; lebar 1400px ke atas: 30px).
- Tautan: block, primer, padding 15px 0, Geologica 0.875rem, bobot 700, line-height 120%, uppercase.
- Hover: teks bergeser (transisi 0,5 detik) dan sorot amber 40% muncul di belakang teks.
- Logo: 51x50px. Margin logo-wrap: 0 20px (lebar 1100px ke atas: 44px; lebar 1300px ke atas: 74px).
- Dropdown sub-menu: posisi absolute, atas `calc(100% - 20px)`, opacity 0, transisi 0,5 detik; saat hover atau fokus tampil dengan latar putih, bayangan `0 10px 20px -20px rgba(22,21,21,0.05)`, garis atas 1px warna latar `#f2f3ee`.
- Sub-nav (`.nav-sub li`): latar amber.
- Nav bertingkat (`.nav-tier`): garis `#e5e5e5`, indent 20px, 30px, 40px, 50px per tingkat.

**Mobile (di bawah 1000px):**

- Nav tampil sebagai baris kompak: lambang di kiri, tombol hamburger di kanan.
- Logo: 31x30px.
- Menu terbuka penuh layar, tautan bertumpuk dengan margin bawah 32px antar item.
- Sub-item berindent mengikuti pola `.nav-tier`.

### 5.2 Hero

- Latar: krem `#F5F7F3`.
- Headline raksasa Anton (lihat bagian 3.3).
- Garis sunburst amber di tepi kiri dan kanan headline. Catatan: garis sinar tidak ada di CSS Shady Side; kemungkinan SVG atau gambar. Di desain SMK, sunburst dibuat sebagai SVG dekoratif di tepi headline.
- Foto praktik SMK di bawah headline (bukan layar penuh). Foto memakai srcset responsif.
- Badge bundar "TONTON VIDEO PROFIL" menimpa sudut kiri bawah foto (lihat bagian 5.3).
- Sub-teks satu kalimat dan dua CTA di bawah foto: "Daftar SPMB" (primer) dan "Kenali Kami" (sekunder).

### 5.3 Badge video bundar (`.circular-button`)

Badge bundar berputar yang menimpa sudut foto hero.

- Ukuran dasar: 91px.
- Lebar 800px ke atas: 129px.
- Lebar 1000px ke atas: 160px.
- Teks melingkar di sekeliling badge, berputar dengan animasi `infinite-spinning` 30 detik linear infinite.
- Ikon di tengah: 1.375rem (dasar), 2rem (800px ke atas), 2.5rem (1000px ke atas).
- Warna ikon: kuning terang (pola Shady Side memakai `#ffff01`; di SMK memakai amber `#D9A441` dengan latar primer `#0C3B2E` supaya kontras lolos).
- Bila `prefers-reduced-motion` aktif, animasi putar dimatikan.

### 5.4 Tombol

**Tombol primer (`.small-button.button-primary-1`):**

- Padding: 16px atas, 32px sisi, 13px bawah.
- Font: Geologica, bobot 700, 0.875rem / 1rem.
- Radius: 0 (sudut tajam, tanpa lengkung).
- Latar: gradien putih 50% dan sekunder 50%, background-size 100% 200%, transisi 0,7 detik all.
- Hover: latar bergeser ke bawah 0,3 detik; teks di dalam bergeser `translateY(-100%)` 0,5 detik; garis bawah 1px primer, saat hover menjadi amber.
- Varian `.button-arrow`: kotak ikon 36px di sisi kanan tombol, panah memakai font ikon IcoMoon (di SMK memakai SVG panah atau karakter panah, bukan font ikon IcoMoon bila tidak tersedia).

**Tombol sekunder:**

- Garis tepi 1px primer, teks primer, latar transparan.
- Hover: latar primer, teks putih.

**Tombol CTA SPMB di nav:**

- Memakai gaya tombol primer, selalu bertuliskan "Daftar SPMB".

### 5.5 Kartu

**Kartu berita:**

- Gambar di atas (rasio dan srcset responsif, lihat bagian 8).
- Tanggal di bawah gambar (format "20 Nov 2026", Geologica, warna netral).
- Judul sebagai heading kartu (Geologica 900 atau Fraunces 700, primer).
- Teaser 1 kalimat (Geologica, warna `#373535`).
- Tautan "Baca Selengkapnya" dengan garis bawah yang tumbuh saat hover (`.custom-hyperlink`, transisi 0,3 detik).
- Kartu adalah satu tautan besar yang bisa diklik seluruhnya.

**Kartu jurusan:**

- Foto praktik di atas, nama jurusan (H4), deskripsi 1 kalimat, tautan "Pelajari Lebih Lanjut".
- Panel interaktif: kartu menonjol saat hover (transform translateY kecil dan bayangan lembut).

**Kartu tombol-gambar:**

- Gambar latar penuh kartu, kata kerja atau judul di atas gambar (teks putih dengan latar gelap semi transparan bila perlu demi kontras), deskripsi 1 kalimat, CTA bernama.
- Kartu adalah satu tautan besar.

**Kartu profil orang:**

- Foto potret, nama (H3), jabatan, divisi atau bidang, tag departemen.
- Foto memakai rasio potret yang konsisten.

**Kartu Quick Facts:**

- Angka besar (H4) plus label kecil (H6).
- Angka berjalan dari 0 ke nilai akhir saat masuk viewport (lihat bagian 6.3).

### 5.6 Footer

- Padding: 60px atas, 20px sisi, 42px bawah.
- Latar: `#f2f3ee`.
- Pita putih 42px di bawah footer dengan garis atas 1px primer (`:after`).
- Lebar maks konten: 1180px.
- Lambang besar di tengah atas (113x180px).
- 4 kolom kontak dengan pemisah vertikal 1px primer antar kolom (kecuali kolom pertama). Pada lebar 1000px ke atas, padding kolom 20px 0 20px 20px. Pada lebar 799px ke bawah, kolom rata tengah.
- Artikel lokasi: 0.875rem, bobot 200, line-height 150%, warna `#373535`, margin bawah 40px (lebar 800px ke atas margin 0).
- Judul kolom (`.fsTitle`): Fraunces, 1.25rem, bobot 700, line-height 140%, primer, dengan garis sorot gradien 200% 40% dan transisi 0,5 detik. Warna sorot per kolom mengikuti pola Shady Side (biru, merah, emas, oranye); di SMK memakai variasi hijau dan amber yang kontrasnya lolos.
- Subtitle dan telepon: 0.875rem, bobot 900, uppercase, line-height 150%, warna `#161515`.
- Garis pemisah di tengah footer (`.footer-middle:after`): garis 1px primer.
- Baris bawah (`.footer-bottom`): flex space-between; pada lebar 999px ke bawah kolom rata tengah.
- Pernyataan penerimaan siswa: serif miring (Fraunces italic) di tengah.
- Animasi footer di beranda: kolom muncul berurutan (stagger 0,3, 0,6, 0,9 detik), garis tumbuh dari 0 ke 100% dengan delay 1,3 detik dan transisi 0,5 detik. Animasi ini hanya opacity dan transform.

### 5.7 Preloader

- Posisi fixed penuh layar, z-index 602, latar putih, transisi 0,5 detik.
- Lambang SMK di tengah: scale 0 ke 1 selama 1 detik.
- Lingkaran brand di belakang lambang: 300vw x 300vh, scale 0, transisi 2 detik.
- Animasi Lottie (bila dipakai): lebar 100vh (100% pada lebar 1000px ke atas).
- Mask header di beranda: mask lingkaran putih 250px ke 3220px, posisi center `calc(50% - 70px)` (atau -90px pada lebar 1000px ke atas), transisi 2 detik.
- Durasi total maksimal 2 detik, lalu preloader hilang.
- Bila `prefers-reduced-motion` aktif, preloader dilewati (langsung tampil hero).

### 5.8 Pencarian

- Ikon pencarian di header membuka overlay pencarian (latar putih, kolom pencarian besar, tombol tutup).
- Hasil tampil di halaman `/pencarian`.
- Pencarian berjalan sisi klien (bukan backend).

### 5.9 FAQ akordeon

- Memakai elemen `details` dan `summary` (tanpa JavaScript untuk buka tutup).
- Pertanyaan: Geologica 700, primer.
- Jawaban: Geologica 400, warna `#373535`.
- Ikon buka tutup: tanda plus yang berputar menjadi silang saat terbuka (transform rotate, transisi 0,3 detik).

### 5.10 Peta atau denah

- Peta interaktif Shady Side memakai 39 titik lokasi dengan legenda 5 kategori. SMK memakai denah sederhana atau grid kartu fasilitas (lihat PRD bagian 5.6.4).
- Bila denah dibuat, tiap titik memakai penanda bulat primer dengan label yang muncul saat hover atau fokus.

---

## 6. Gerak dan animasi

Aturan dasar: animasi hanya memakai `opacity` dan `transform`. Durasi 0,3 sampai 0,7 detik kecuali dinyatakan lain. Semua animasi berhenti bila pengguna mengatur `prefers-reduced-motion`.

### 6.1 Preloader

Lihat bagian 5.7. Lambang scale 0 ke 1 (1 detik), lingkaran brand scale 0 (transisi 2 detik), mask header 250px ke 3220px (transisi 2 detik). Total maksimal 2 detik.

### 6.2 Keyframes (dari main.css Shady Side)

- `infinite-spinning`: putaran penuh 360 derajat, dipakai badge video bundar, durasi 30 detik, linear, infinite.
- `rotate`: putaran, dipakai elemen dekoratif lain.
- **Catatan penting: tidak ada `prefers-reduced-motion` di stylesheet Shady Side.** Di situs SMK, media query `prefers-reduced-motion` wajib ditambahkan dan mematikan semua animasi berikut: putaran badge, animasi angka Quick Facts (langsung tampil nilai akhir), animasi reveal saat scroll, animasi stagger footer, dan preloader (dilewati).

### 6.3 Animasi angka Quick Facts

Angka berjalan dari 0 ke nilai akhir saat masuk viewport (IntersectionObserver). Durasi 1 detik. Bila `prefers-reduced-motion` aktif, langsung tampil nilai akhir tanpa animasi.

### 6.4 Animasi reveal saat scroll

Seksi dan kartu muncul dengan opacity 0 ke 1 dan translateY kecil (mis. 20px ke 0) saat masuk viewport. Durasi 0,5 detik. Bila `prefers-reduced-motion` aktif, seksi langsung tampil.

### 6.5 Hover

- Tautan nav: teks bergeser dan sorot amber 40% muncul (transisi 0,5 detik).
- Tombol primer: latar bergeser ke bawah 0,3 detik, teks bergeser `translateY(-100%)` 0,5 detik, garis bawah berubah dari primer ke amber.
- Garis bawah tautan (`.custom-hyperlink`): garis tumbuh dari 0 ke 100% lebar (transisi 0,3 detik).
- Kartu: translateY kecil dan bayangan lembut saat hover.
- Judul kolom footer: garis sorot gradien bergeser (transisi 0,5 detik).
- Dropdown nav: opacity 0 ke 1 (transisi 0,5 detik).

### 6.6 Animasi yang dilarang

- Tanpa animasi yang mengubah layout (lebar, tinggi, margin, padding).
- Tanpa animasi yang memakai `top`, `left`, atau `right`.
- Tanpa modal pemblokir saat halaman dimuat.
- Tanpa animasi masuk yang menahan konten di opacity rendah bila JavaScript gagal (temuan audit desain ketiga: seksi di bawah hero sempat tampil pudar karena animasi reveal tertahan di opacity rendah; pastikan konten tampil penuh bila JavaScript tidak berjalan).

---

## 7. Responsif

### 7.1 Prinsip

- Satu elemen `<nav>` untuk semua ukuran layar.
- Layout memakai grid yang runtuh dari banyak kolom ke satu kolom (lihat bagian 4.2).
- Tidak ada overflow horizontal di lebar mana pun.
- Gambar memakai srcset responsif (lihat bagian 8).

### 7.2 Perilaku per breakpoint

**Lebar 1400px ke atas:**

- Jarak antar item nav: margin 0 30px.
- Judul deklaratif besar: 7.5rem (lebar 1200px ke atas).

**Lebar 1300px ke atas:**

- Margin logo-wrap: 0 74px.

**Lebar 1200px ke atas:**

- Judul deklaratif besar: 7.5rem.
- `em` di dalam judul deklaratif: 2rem.

**Lebar 1100px ke atas:**

- Jarak antar item nav: margin 0 15px.
- Margin logo-wrap: 0 44px.

**Lebar 1000px ke atas:**

- Nav desktop tampil; nav mobile disembunyikan.
- Logo: 51x50px.
- Badge video: 160px, ikon 2.5rem.
- Kolom footer: padding 20px 0 20px 20px.
- Animasi Lottie preloader: lebar 100%.
- Mask header preloader: posisi -90px.

**Lebar 999px ke bawah:**

- Nav desktop disembunyikan; nav mobile tampil.
- H1: 3rem / 3.6rem.
- H2: 2.125rem / 2.55rem.
- H3: 1.625rem / 1.95rem.
- H4: 1.25rem / 1.5rem.
- H5: 1.125rem / 1.35rem.
- H6: 1rem / 1.2rem.
- `th` tabel: 1rem / 1.2rem.
- Baris bawah footer: kolom rata tengah.

**Lebar 800px ke atas:**

- Judul deklaratif besar: 6.25rem / 120%.
- `em` di dalam judul deklaratif: 1.625rem.
- Badge video: 129px, ikon 2rem.
- Grid dua kolom: kolom sepertiga 440px plus padding-right 60px.
- Artikel lokasi footer: margin 0.

**Lebar 799px ke bawah:**

- Lead-in: 1rem / 1.5rem.
- Kolom footer: rata tengah.

**Lebar 600px ke atas:**

- Peta situs: 2 kolom.

**Lebar 389px ke bawah:**

- H1: 2.125rem / 2.55rem.

### 7.3 Hal yang tidak terverifikasi soal responsif

Perilaku layar sempit dan animasi tidak terlihat dari teks halaman Shady Side mana pun. Yang tercatat di dokumen ini berasal dari main.css (breakpoint, transisi, keyframes), bukan dari pengamatan visual. Verifikasi visual (browser live) disarankan untuk: menu mobile, ukuran headline hero di mobile, dan posisi badge video di mobile.

---

## 8. Gambar dan media

### 8.1 Foto

- Foto memakai aset SMK sendiri. Jangan memakai foto, logo, atau teks asli Shady Side.
- Foto hero: foto praktik SMK (lebar penuh di bawah headline, bukan layar penuh).
- Foto kartu jurusan: foto praktik tiap jurusan.
- Foto guru: foto potret asli (Ismaun, Fitriani, Wanto).
- Foto kegiatan: Long March, Pemilihan Ketua OSIS, dan kegiatan praktik lainnya.
- Foto kampus: foto gedung, laboratorium, bengkel, workshop, masjid, perpustakaan, area parkir.

### 8.2 Gambar responsif

Gambar memakai `srcset` dengan lebar 256, 512, 800, 1200, 1600, 2200 (mengikuti pola Shady Side). Browser memilih ukuran yang sesuai dengan lebar layar dan kerapatan piksel.

### 8.3 Video

- Video hero (bila ada): video profil SMK, diputar bisu dan berulang di hero, atau diputar saat badge "TONTON VIDEO PROFIL" diklik.
- Bila video profil belum ada, badge diganti "LIHAT KEGIATAN" dan menaut ke `/kehidupan-siswa/kegiatan`.
- Video memakai poster (gambar pratinjau) supaya halaman tetap tampil baik bila video gagal dimuat.

### 8.4 Ikon

- Shady Side memakai font ikon IcoMoon yang di-host sendiri. Di SMK, ikon memakai SVG inline (panah, ikon media sosial, ikon pencarian, ikon hamburger, ikon tutup). Jangan memakai font ikon bila SVG sudah cukup.
- Ikon media sosial di footer: hanya Facebook (tautan terverifikasi). Jangan tampilkan ikon media sosial yang tujuannya tidak diketahui.

### 8.5 Atribut alt

- Semua gambar yang bermakna memakai atribut `alt` yang menjelaskan isi gambar.
- Gambar dekoratif (sunburst, garis, pola) memakai `alt=""`.

---

## 9. Aturan modern-web-guidance yang berlaku

Aturan ini berlaku untuk semua halaman dan komponen:

1. Satu elemen `<nav>` untuk semua ukuran layar, plus `aria-current="page"` pada tautan halaman aktif.
2. Ukuran font memakai `clamp()` dengan nilai maks tidak lebih dari 2,5 kali nilai min.
3. Kontras teks minimal 4,5:1 (teks besar dan ikon 3:1). Teks di atas amber wajib gelap.
4. Tint dan warna turunan memakai `color-mix()` in oklab.
5. `text-wrap: balance` untuk judul, `text-wrap: pretty` untuk paragraf.
6. Animasi hanya memakai `opacity` dan `transform`.
7. Hormati `prefers-reduced-motion` (lihat bagian 6.2).
8. Tanpa modal pemblokir saat halaman dimuat.
9. FAQ memakai elemen `details`.
10. Kapitalisasi judul konsisten di seluruh situs (lihat bagian 3.5).

---

## 10. Hal yang tidak terverifikasi (desain)

1. Perilaku layar sempit dan animasi tidak terlihat dari teks halaman mana pun; yang tercatat di dokumen ini berasal dari main.css, bukan pengamatan visual.
2. Pendefinisi variabel warna (`:root`) tidak ditemukan di main.css; nilai fallback dipakai sebagai sumber kebenaran.
3. Garis sinar (sunburst) hero tidak ada di CSS; kemungkinan SVG atau gambar.
4. Warna sorot tambahan Shady Side (biru, merah, oranye, pink, kuning terang) tercatat sebagai referensi; pemakaiannya di SMK harus dicek kontrasnya satu per satu.
5. Ukuran headline hero di desain ketiga SMK (`clamp(3.4rem, 12.6vw, 12.5rem)`) pecah dua baris di desktop 1440px saat Google Fonts gagal dimuat. Lihat keputusan terbuka di PRD bagian 11.1.
6. Foto dan hero di `/from-the-president` dan `/our-schools` tidak tertangkap di teks; pola visual kedua halaman itu tidak terdokumentasi.
7. Isi widget "Coming Up This Week", daftar tim `/teams`, dan daftar acara `/explore-admission/events` tidak tertangkap di teks; pola visualnya tidak terdokumentasi.

---

## 11. Sumber dan bukti

- Inspek total website Shady Side Academy, 26 Nov 2026: 65 URL dalam daftar tugas, 60 berhasil dimuat isinya, 5 gagal. Setelah alias digabung: 54 halaman berbeda, 49 terverifikasi isinya.
- Stylesheet tema: `https://www.shadysideacademy.org/uploaded/themes/default_24/main.css` (6.681 baris, dibaca langsung 26 Nov 2026). Semua nilai tipografi, breakpoint, spacing, dan komponen di dokumen ini berasal dari berkas tersebut, kecuali dinyatakan lain.
- Arsip inspek 8 halaman (26 Nov 2026): `~/workspace/user/files/smk-al-munawwarah/scrape-2026-11-26-shady-side/ARSIP-REFERENSI-SHADY-SIDE.md`.
- Arsip konten SMK (24 Nov 2026): `~/workspace/user/files/smk-al-munawwarah/scrape-2026-11-24/ARSIP-KONTEN.md`.
- Desain ketiga yang sudah disetujui sebagian: artifact `desain-smk-al-munawwarah-shady-side` (hero, nav, footer, palet Hijau Hutan dan Amber sudah diterapkan di dalamnya).
- Rasio kontras palet SMK dihitung 25 Nov 2026 (WCAG).
- Situs Shady Side: `https://www.shadysideacademy.org`.
- Situs SMK Al Munawwarah: `https://smkalmunawwarah.sch.id`.

---

*Dokumen ini ditulis 26 Nov 2026 dari inspek total website Shady Side Academy dan stylesheet temanya. Keputusan yang dikunci ada di PRD bagian 2. Keputusan terbuka ada di PRD bagian 11. Hal yang tidak terverifikasi ada di bagian 10 dokumen ini dan PRD bagian 12.*
