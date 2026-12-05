# Spek penyamaan Shady Side, badge hero dan kelengkapan Tentang Kami

Disiapkan Arsene, 2 Desember 2026, untuk builder agy. Dasar keputusan pemilik 30 November 2026: web SMK Al Munawwarah semirip mungkin dengan Shady Side. Spek ini hanya menerapkan keputusan itu pada dua sisa perbedaan yang terverifikasi dari berkas build hari ini. PRD.md dan design.md tidak diubah.

## Temuan terverifikasi dari build Fase 1 dan Fase 2

Lokasi build: /home/hatch/workspace/repos/smk-al-munawwarah/

1. Latar hero beranda sudah krem. Di assets/css/main.css, .hero-section memakai background-color var(--color-bg), dan --color-bg adalah #F5F7F3. Jadi isu "hero hijau gelap" pada artifact lama tidak berlaku di build ini. Warna hijau gelap #0C3B2E hanya menjadi latar .hero-media-frame di belakang gambar dan warna headline, sesuai palet sekolah. Bagian ini tidak perlu diubah.
2. Badge bundar bergerigi masih di sepertiga atas media. Di main.css, .circular-button memakai top: 33% dengan transform translateY(-50%), artinya pusat badge di 33% tinggi media. Ukuran Shady Side terukur: pusat badge sekitar 13% dari atas video di desktop, sekitar 22% di lebar 691px. Ini perbedaan yang belum diterapkan.
3. Rasio media HP sudah tegak. .hero-figure aspect-ratio 16/9 di desktop dan 4/4.6 di lebar 640px ke bawah. Bagian ini dipertahankan.
4. Halaman /tentang-kami baru memuat 4 seksi: inner-hero, quick-facts-section, satu page-section, dan page-section tint "Tiga Pilar Nilai Sekolah". PRD bagian 5.6.1 meminta 7 seksi berurutan. Font Anton sudah terhubung di halaman ini lewat Google Fonts bersama Fraunces dan Geologica.

## Tugas 1, naikkan badge mengikuti ukuran Shady Side

Di assets/css/main.css, ubah posisi .circular-button:

- Lebar 1000px ke atas: pusat badge di 15% dari atas media hero, top: 15%.
- Lebar 800px sampai 999px: pusat badge di 18% dari atas media hero.
- Lebar di bawah 800px: pusat badge di 22% dari atas media hero.
- Pertahankan left negatif dan transform translateY(-50%) yang ada, ukuran badge tidak berubah (91px, 129px, 160px).
- Pastikan badge tidak menabrak headline di atasnya dan tidak menutupi subjek utama gambar hero-praktik.svg. Bila subjek gambar tertutup, geser left sedikit, jangan turunkan top lagi.
- Hormati prefers-reduced-motion seperti aturan yang sudah ada untuk animasi ring badge.

Kriteria selesai Tugas 1: tangkapan layar beranda desktop 1440px dan HP 390px menunjukkan pusat badge di kisaran di atas, headline "AMBIL LANGKAHMU" tetap terbaca utuh dua baris di HP, tidak ada overflow horizontal.

## Tugas 2, lengkapi Tentang Kami mengikuti PRD 5.6.1

Susun ulang /tentang-kami/index.html menjadi 7 seksi berurutan:

1. Hero foto kampus SMK. Pakai aset ilustrasi praktik yang ada, tandai sebagai ilustrasi mengikuti pola footer yang sudah dipakai.
2. H2 "Kami Menciptakan Generasi Pemimpin Berikutnya", 2 paragraf: positioning sekolah dan sejarah singkat pendirian. Tulis hanya dari data arsip sekolah yang ada di repo dan PRD. Bila tahun pendirian belum terkonfirmasi, jangan menulis tahun.
3. H2 "Quick Facts", grid statistik. Angka terverifikasi saja: 1.500+ siswa, 4 jurusan, akreditasi B+, 8 fasilitas. Tahun berdiri dan jumlah guru hanya bila datanya terkonfirmasi di arsip. Klaim "100+" guru tidak boleh dipakai. Bila item belum 11, tampilkan yang terverifikasi saja.
4. Misi, pernyataan satu kalimat sebagai H2 memakai teks visi SMK dari PRD: "Mewujudkan sumber daya manusia yang berakhlak mulia, mandiri, produktif, kompeten, dan kreatif."
5. Prinsip Panduan, 5 nilai: jujur, tanggung jawab, aman, hormat, baik, plus paragraf riwayat singkatnya dari misi SMK 4 butir.
6. Visi Strategis, paragraf singkat dari misi SMK.
7. Tiga blok nilai, masing-masing H3, paragraf, dan gambar cut-out dari aset SVG yang ada: "Pengajaran Relasional dalam Komunitas yang Kuat", "Wawasan yang Seimbang dan Terinformasi", "Pembelajaran Dunia Nyata". Isi memakai misi SMK 4 butir.

Aturan tetap: headline memakai Anton (--font-headline), judul sekunder Fraunces 700, isi Geologica. Kontras teks minimal 4,5:1, teks besar 3:1. Tidak ada ruang kosong besar tanpa isi. Lambang header mengikuti ukuran chrome yang sudah terverifikasi di Fase 1. Quick Facts hanya angka terverifikasi.

Kriteria selesai Tugas 2: 7 seksi tampil berurutan, tangkapan layar desktop dan HP bersih, tidak ada teks placeholder, tidak ada klaim angka tanpa sumber arsip.

## Di luar spek ini

- Video hero menunggu footage sekolah, badge tetap "LIHAT KEGIATAN" menaut ke /kehidupan-siswa/kegiatan selama video belum ada, mengikuti PRD 5.1.
- Cacat caption SVG terpotong di HP tetap diparkir atas keputusan pemilik 30 November 2026, jangan dikerjakan.
- Nav desktop satu elemen nav dengan lambang di tengah sudah ada di markup beranda. Verifikasi visual nav terbelah desktop dilakukan pemilik lewat tangkapan layar hasil Tugas 1 dan 2, bukan tugas builder terpisah.

## Laporan builder yang diminta

Daftar berkas yang diubah, tangkapan layar beranda dan Tentang Kami di desktop 1440px dan HP 390px, dan catatan bila ada seksi PRD yang datanya belum terkonfirmasi. Jangan mengubah PRD.md dan design.md.
