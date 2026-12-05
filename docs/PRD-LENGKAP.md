# PRD Lengkap: Website SMK Al Munawwarah (Konsolidasi untuk Builder)

Versi: 5 Desember 2026. Penulis: Arsene (konduktor). Builder: agy.
Dokumen ini adalah satu-satunya acuan bangun mulai sekarang. Isinya mengonsolidasikan:

- `docs/PRD.md` (disetujui 26 Nov 2026, keputusan §11 tanggal 27 dan 30 Nov 2026)
- `docs/design.md` (spesifikasi desain, token dan komponen)
- `SPEK-penyamaan-shady-2-des-2026.md` (dua tugas penyamaan)
- `docs/EKSTRAKSI-SHADY-SIDE-SUMBER-2026-12-05.md` (pengukuran level sumber dari main.css asli Shady Side, 928.962 byte, snapshot Wayback 4 Nov 2026)

Bila ada pertentangan antar-dokumen, urutan menangnya: keputusan terkunci §2 dokumen ini, lalu dokumen ini, lalu PRD.md, lalu design.md. Jangan mengubah PRD.md dan design.md; perubahan arah ditulis di dokumen ini.

## 1. Produk dan lingkup

Website SMK Al Munawwarah (smkalmunawwarah.sch.id), desain ulang dengan adopsi penuh desain dan arsitektur Shady Side Academy sebagai referensi gaya. Lingkup repo ini DESAIN SAJA: situs statis HTML, CSS, JavaScript tanpa backend. Implementasi produksi nanti lewat WordPress dan di luar dokumen ini.

Audiens: calon siswa dan orang tua (utama), siswa aktif, guru, masyarakat Cilacap. Bahasa: Indonesia. Tanpa em dash di teks halaman.

Keadaan bangun saat dokumen ini ditulis: Fase 1 (beranda + chrome) dan Fase 2 selesai 30 Nov 2026, 32 halaman terverifikasi HTTP 200. Tugas tersisa ada di §7.

## 2. Keputusan terkunci (tidak boleh diubah builder)

| Keputusan | Isi |
|---|---|
| Palet SMK | Hijau Hutan dan Amber. Primer `#0C3B2E`, sekunder `#177245`, latar `#F5F7F3`, aksen `#D9A441`, netral `#5F6F64`. Warna Shady Side (`#041E42`, `#FFB81C`) hanya referensi peran, tidak tampil |
| Font | Anton (headline), Geologica (isi + navigasi), Fraunces 700 (judul sekunder). Google Fonts |
| Headline hero | 10rem tetap (160px) seperti Shady Side, keputusan 27 Nov 2026. Muat satu baris di 1440px dengan Anton termuat |
| Kontak | Cukup di footer. Tanpa halaman `/kontak` |
| Alumni dan olahraga | Tidak dibuat |
| SPMB | Tahun ajaran 2027/2028 |
| Foto berita | Ilustrasi dulu, dinyatakan sebagai ilustrasi di footer |
| WhatsApp | Hanya dua nomor sekolah yang sudah ada di build. Jangan menambah nomor lain |
| Aset | Foto, logo, teks Shady Side tidak dipakai. Semua aset milik SMK |
| Cacat caption SVG di HP | Diparkir atas keputusan pemilik 30 Nov 2026. Jangan diperbaiki, jangan ditagih |
| Latar hero | Krem `#F5F7F3`, sudah benar di build. Jangan diubah |

Aturan teknis terkunci (modern-web-guidance): satu elemen `nav` untuk semua lebar layar dengan `aria-current="page"`; ukuran font `clamp()` dengan maks tidak lebih dari 2,5 kali min; kontras teks minimal 4,5:1 (3:1 teks besar dan ikon); tint memakai `color-mix()` in oklab; `text-wrap: balance` untuk judul dan `pretty` untuk paragraf, tidak global; animasi hanya `opacity` dan `transform`; hormati `prefers-reduced-motion`; tanpa modal pemblokir saat muat; FAQ memakai elemen `details`.

## 3. Sistem desain terukur

### 3.1 Warna dan peran

Peran warna mengikuti Shady Side, nilainya milik SMK. Shady Side memakai navy `#041E42` sebagai primer dan emas `#FFB81C` sebagai aksen; padanannya di SMK adalah primer `#0C3B2E` dan aksen `#D9A441`. Teks di atas amber memakai teks gelap. Kombinasi yang dipakai wajib lolos kontras §2.

### 3.2 Tipografi

- Anton: headline display, termasuk headline hero 10rem tetap dan judul deklaratif besar.
- Fraunces 700: judul sekunder dan pernyataan keyakinan.
- Geologica: isi, navigasi, tombol (700 untuk tombol, 0.875rem/1rem).
- Skala ukuran mengikuti design.md §3.2 (dibaca dari main.css Shady Side 26 Nov 2026).

### 3.3 Breakpoint

Dari main.css Shady Side (terkonfirmasi ekstraksi sumber 5 Des 2026): 600, 800, 900, 1000, 1200, 1400, 1440px. Yang mengikat komponen SMK: badge 91px dasar, 129px pada 800px ke atas, 160px pada 1000px ke atas; media hero rasio 16/9 desktop dan 4/4.6 pada 640px ke bawah.

### 3.4 Gerak (terukur dari sumber, 5 Des 2026)

Durasi transisi Shady Side yang dominan: 0,3 detik, 0,5 detik, 0,7 detik, 1 detik, easing bawaan browser (tanpa kurva khusus pada mayoritas aturan). Aturan SMK:

- Transisi antarmuka: 0,3 sampai 0,7 detik, hanya `opacity` dan `transform`.
- Badge hero: cincin teks berputar `infinite-spinning` 30 detik linear infinite; ikon tengah bertransisi `all 1s`.
- Segel preloader: scale 0 ke 1 selama 1 detik di tengah layar; total preloader maksimal 2 detik; dilewati bila `prefers-reduced-motion`.
- Angka Quick Facts: berjalan 0 ke nilai akhir selama 1 detik saat masuk viewport (IntersectionObserver); nilai akhir langsung tampil bila `prefers-reduced-motion`.
- Reveal seksi: opacity 0 ke 1 dan translateY 20px ke 0 selama 0,5 detik. Konten wajib tampil penuh bila JavaScript gagal berjalan; animasi tidak boleh menahan konten di opacity rendah.
- Marquee (bila dipakai): 20 detik linear infinite.
- Dilarang: animasi yang mengubah layout, animasi memakai `top`/`left`/`right`, modal pemblokir saat muat.

### 3.5 Hero dan media

Hero Shady Side memakai video `autoplay loop muted playsinline` (DASH dengan cadangan MP4, poster JPG). SMK meniru mekaniknya saat footage sekolah tersedia. Sampai footage ada: media hero tetap ilustrasi SVG praktik SMK, dinyatakan sebagai ilustrasi di footer, dan badge bertuliskan "LIHAT KEGIATAN" menaut ke `/kehidupan-siswa/kegiatan`. Struktur markup hero disiapkan agar penggantian ilustrasi ke `<video autoplay loop muted playsinline poster>` tidak mengubah layout.

Padding horizontal hero bertingkat mengikuti pola sumber: 20px dasar, 40px, 60px pada layar lebar; margin-top mengikuti 20/40/60px.

## 4. Arsitektur informasi dan status halaman

32 halaman Fase 1 dan 2 sudah terbangun dan terverifikasi HTTP 200: beranda, kelompok SPMB (hub, alur, biaya, kunjungan, acara, masa-depan), akademik (hub, cara-belajar, cara-bertumbuh, cara-bergerak, pengalaman-khas), jurusan (panel 4 jurusan + detail TKJ, TKRO, AKL, TPTL), kehidupan-siswa (hub, kegiatan, wali-murid), tentang-kami (profil, guru, sambutan-kepala-sekolah, fasilitas), berita + template artikel, kalender, agenda, peta-situs, kebijakan-privasi, pencarian. Tanpa kontak, alumni, olahraga, donasi, karier, majalah.

Spesifikasi isi per halaman mengikuti PRD.md §5. Yang berubah oleh dokumen ini hanya §7 di bawah.

## 5. Komponen (ringkasan mengikat)

- **Navigasi utama**: satu elemen `nav`, lambang di tengah pada desktop, tautan dengan sorot amber saat hover (transisi 0,5 detik), dropdown opacity 0 ke 1 (0,5 detik), CTA "Daftar SPMB" selalu tampil. Menu mobile wajib bisa dibuka dengan ketuk dan keyboard; fokus keyboard terlihat.
- **Badge hero (`.circular-button`)**: 91/129/160px per §3.3, teks melingkar berputar 30 detik, ikon tengah 1.375rem/2rem/2.5rem, warna ikon amber `#D9A441` di atas primer `#0C3B2E`. Posisi mengikuti §7 Tugas 1.
- **Tombol primer**: padding 16px/32px/13px, radius 0, gradien dua lapis background-size 100% 200%, transisi 0,7 detik; hover latar bergeser 0,3 detik dan teks bergeser translateY(-100%) 0,5 detik; garis bawah primer menjadi amber.
- **Kartu jurusan**: panel interaktif 4 jurusan di beranda; hover tidak meredupkan kartu lain (perilaku Shady Side terverifikasi); di HP panel dibuka dengan ketuk.
- **Quick Facts**: hanya angka terverifikasi: 1.500+ siswa, 4 jurusan, akreditasi B+, 8 fasilitas. Klaim "100+ guru" dilarang. Angka keempat dan seterusnya hanya sesudah dikonfirmasi pemilik.
- **Toggle Berita dan Agenda**: dua tab berfungsi; tiap artikel memakai foto sendiri; bila foto belum ada, pakai ilustrasi relevan dan catat sebagai aset pengganti.
- **Footer**: memuat seluruh kontak sekolah (pengganti halaman kontak), tautan WA dua nomor resmi, pernyataan ilustrasi untuk foto yang masih ilustrasi.
- **Tombol WA mengambang**: tidak boleh menutup konten di HP.

## 6. Aturan konten

- Tidak ada angka, nama, tanggal, prestasi yang dikarang. Semua dari arsip SMK atau pemilik. Tahun pendirian hanya ditulis bila terkonfirmasi di arsip.
- Artikel berita asli: Long March dan Pemilihan Ketua OSIS. Agenda asli: Ujian Akhir Semester Genap dan Rapat Wali Murid.
- Profil guru terverifikasi: Ismaun, Fitriani, Wanto (foto potret asli).
- Visi SMK untuk Tentang Kami: "Mewujudkan sumber daya manusia yang berakhlak mulia, mandiri, produktif, kompeten, dan kreatif." Misi 4 butir dari arsip PRD.
- Semua gambar ber-`alt` bermakna. Satu H1 per halaman.

## 7. Tugas bangun tersisa

### Tugas 1: posisi badge hero

Di `assets/css/main.css`, atur pusat `.circular-button` terhadap media hero:

- Lebar 1000px ke atas: pusat badge 15% dari atas media.
- Lebar 800 sampai 999px: 18%.
- Lebar di bawah 800px: 22%.

Pertahankan ukuran 91/129/160px dan putaran 30 detik. Badge tidak menabrak headline dan tidak menutupi subjek utama gambar; bila subjek tertutup, geser horizontal sedikit, jangan turunkan posisi vertikal. Hormati `prefers-reduced-motion`. Catatan sumber: Shady Side menaruh badge di aliran layout hero; angka persen di atas adalah target posisi render yang setara.

Selesai bila: tangkapan layar 1440px dan 390px menunjukkan pusat badge pada kisaran di atas, headline "AMBIL LANGKAHMU" terbaca utuh (satu baris di 1440px dengan Anton termuat, dua baris rapi di 390px), tanpa overflow horizontal.

### Tugas 2: lengkapi Tentang Kami menjadi 7 seksi

Susun ulang `/tentang-kami/index.html` menjadi 7 seksi berurutan:

1. Hero foto kampus memakai aset ilustrasi praktik yang ada, ditandai ilustrasi mengikuti pola footer.
2. H2 "Kami Menciptakan Generasi Pemimpin Berikutnya", 2 paragraf positioning dan sejarah singkat. Tahun pendirian hanya bila terkonfirmasi.
3. H2 "Quick Facts", grid statistik berisi angka terverifikasi saja (1.500+ siswa, 4 jurusan, akreditasi B+, 8 fasilitas). Item belum terverifikasi tidak ditampilkan.
4. Misi sebagai H2 satu kalimat memakai visi SMK di §6.
5. Prinsip Panduan: 5 nilai (jujur, tanggung jawab, aman, hormat, baik) plus paragraf riwayat singkat dari misi 4 butir.
6. Visi Strategis: paragraf singkat dari misi SMK.
7. Tiga blok nilai, masing-masing H3, paragraf, gambar cut-out dari aset SVG yang ada: "Pengajaran Relasional dalam Komunitas yang Kuat", "Wawasan yang Seimbang dan Terinformasi", "Pembelajaran Dunia Nyata". Isi memakai misi 4 butir.

Headline Anton, judul sekunder Fraunces 700, isi Geologica. Kontras minimal 4,5:1. Tanpa ruang kosong besar tanpa isi. Tanpa teks placeholder.

Selesai bila: 7 seksi tampil berurutan, tangkapan layar 1440px dan 390px bersih, tidak ada klaim angka tanpa sumber arsip.

### Tugas 3: kesiapan hero video

Siapkan markup dan CSS hero agar media bisa diganti `<video autoplay loop muted playsinline poster>` tanpa perubahan layout: wadah media berasio tetap (16/9 desktop, 4/4.6 pada 640px ke bawah), video `object-fit: cover`, poster dari ilustrasi yang ada. Selama footage belum ada, ilustrasi tetap tampil dan badge tetap "LIHAT KEGIATAN". Bila `prefers-reduced-motion`, video tidak autoplay (poster tampil).

Selesai bila: penggantian ilustrasi ke video uji (berkas lokal sementara, tidak di-commit) tampil benar di 1440px dan 390px tanpa geser layout, lalu dikembalikan ke ilustrasi.

### Tugas 4: polesan gerak sesuai pengukuran sumber

Samakan durasi gerak komponen dengan §3.4: transisi antarmuka 0,3/0,5/0,7 detik, ikon badge `all 1s`, reveal 0,5 detik, angka Quick Facts 1 detik. Pastikan tidak ada animasi layout dan konten tampil penuh tanpa JavaScript.

Selesai bila: daftar aturan gerak yang diubah dilaporkan per berkas, dan pemeriksaan tanpa JavaScript menunjukkan seluruh seksi tampil penuh.

## 8. Kriteria penerimaan keseluruhan

1. Seluruh halaman §4 bisa dibuka (HTTP 200), URL kanonis, tanpa alias hidup.
2. Navigasi, footer, preloader tampil di semua halaman.
3. Tidak ada tautan internal mati. Tautan WA `https://wa.me/...` teruji dan hanya dua nomor resmi.
4. Semua gambar aset SMK sendiri ber-`alt` bermakna; tidak ada aset Shady Side.
5. Tidak ada konten karangan; tidak ada em dash di teks halaman.
6. Kontras lolos 4,5:1 di semua kombinasi; teks di atas amber memakai teks gelap.
7. Tanpa overflow horizontal di 390px dan 1440px; headline dan badge tampil benar.
8. Toggle Berita dan Agenda berfungsi; FAQ `details` berfungsi; pencarian sisi klien berfungsi.
9. `prefers-reduced-motion` dihormati di semua animasi §3.4.
10. Aksesibilitas dasar: satu H1 per halaman, `aria-current="page"`, fokus keyboard terlihat, menu mobile bisa dioperasikan keyboard.

## 9. Protokol verifikasi dan laporan builder

Builder wajib menyerahkan:

- Daftar berkas yang diubah per tugas.
- Tangkapan layar beranda dan Tentang Kami di 1440px dan 390px.
- Hasil pemeriksaan: HTTP 200 seluruh halaman, tautan internal, kontras kombinasi warna yang berubah, tampilan tanpa JavaScript, tampilan dengan `prefers-reduced-motion`.
- Catatan eksplisit bila ada seksi yang datanya belum terkonfirmasi; jangan mengisi dengan karangan.
- Perbarui `STATUS.md` dengan keadaan sesudah tugas selesai.

Konduktor (Arsene) memverifikasi ulang dari tangkapan layar dan berkas sebelum melaporkan ke pemilik. Klaim selesai tanpa bukti tangkapan layar tidak diterima.

## 10. Pagar

- Jangan mengubah `docs/PRD.md` dan `docs/design.md`.
- Jangan mengubah keputusan §2 tanpa perintah pemilik.
- Jangan memperbaiki cacat caption SVG yang diparkir.
- Jangan menambah nomor WA, halaman kontak, alumni, atau olahraga.
- Jangan memakai aset, foto, logo, atau teks Shady Side.
- Pekerjaan di repo ini desain saja; jangan memasang backend atau menyiapkan deploy produksi.
