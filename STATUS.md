# Status Proyek Website SMK Al Munawwarah

Terakhir diperbarui: 5 Desember 2026. Berkas ini adalah jembatan konteks antar-mesin dan antar-agen: baca sebelum melanjutkan pekerjaan.

## Keadaan sekarang
- Fase 1 (beranda + chrome navigasi/footer) dan Fase 2 selesai dibangun agy di VM pada 30 November 2026 dan terverifikasi: 32 halaman HTTP 200.
- Lingkup proyek ini DESAIN SAJA. Implementasi produksi nanti lewat WordPress, bukan dari repo ini langsung.
- Referensi desain: Shady Side (adopsi penuh desain dan arsitektur, keputusan pemilik 25 November 2026). Palet sekolah Hijau Hutan dan Amber (#0C3B2E, #177245, #F5F7F3, #D9A441, #5F6F64). Font: headline Anton, isi dan navigasi Geologica, subjudul Fraunces 700.
- Latar hero sudah krem #F5F7F3 sesuai PRD, jangan diubah.
- Dokumen acuan: docs/PRD.md, docs/design.md, dan SPEK-penyamaan-shady-2-des-2026.md di akar repo.

## Langkah berikutnya (sudah dispesifikasikan, tinggal dikerjakan)
Spek lengkap ada di SPEK-penyamaan-shady-2-des-2026.md:
1. Naikkan badge bundar hero mengikuti ukuran Shady Side: pusat badge 15% dari atas media di desktop 1000px ke atas, 18% di 800 sampai 999px, 22% di bawah 800px. Verifikasi dengan tangkapan layar 1440px dan 390px.
2. Lengkapi halaman /tentang-kami menjadi 7 seksi berurutan sesuai PRD bagian 5.6.1, memakai Quick Facts terverifikasi saja (1.500+ siswa, 4 jurusan, akreditasi B+, 8 fasilitas).

## Menunggu pihak lain
- Hero video menunggu footage dari sekolah. Sampai footage ada, media hero tetap ilustrasi SVG praktik SMK dan dinyatakan sebagai ilustrasi di footer.
- Cacat caption/label ILUSTRASI pada SVG yang terpotong di tepi HP: DIPARKIR atas keputusan pemilik 30 November 2026. Jangan diperbaiki dan jangan ditagih.

## Keputusan terkunci (PRD bagian 11)
- Kontak cukup di footer, tanpa halaman /kontak.
- Tanpa halaman alumni dan olahraga.
- SPMB tahun ajaran 2027/2028.
- Foto berita memakai ilustrasi dulu.
- Nomor WhatsApp yang benar hanya dua nomor sekolah yang sudah ada di build; jangan menambah nomor lain.
