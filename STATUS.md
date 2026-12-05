# Status Proyek Website SMK Al Munawwarah

Terakhir diperbarui: 5 Desember 2026. Berkas ini adalah jembatan konteks antar-mesin dan antar-agen: baca sebelum melanjutkan pekerjaan.

## Keadaan sekarang
- Fase 1 (beranda + chrome navigasi/footer) dan Fase 2 selesai dibangun pada 30 November 2026 dan terverifikasi: 32 halaman HTTP 200.
- Seluruh Tugas 1 sampai 4 pada `docs/PRD-LENGKAP.md` bagian 7 selesai dikerjakan dan diverifikasi pada 5 Desember 2026 (ter-commit a3d33e4 dan ter-push ke github.com/ayyubi06/smk-munjay-statis pada 5 Desember 2026 sesudah verifikasi konduktor):
  1. **Tugas 1 (Posisi badge hero):** Pusat `.circular-button` disesuaikan ke 15% (>=1000px), 18% (800-999px), dan 22% (<800px), ukuran tetap 91/129/160px, putaran 30 detik, ikon amber `#D9A441` di atas `#0C3B2E`, menghormati `prefers-reduced-motion`, tanpa overflow horizontal di 1440px dan 390px.
  2. **Tugas 2 (Tentang Kami 7 seksi):** `/tentang-kami/index.html` lengkap 7 seksi berurutan (hero foto ilustrasi kampus, positioning & sejarah singkat tanpa tahun pendirian karangan, Quick Facts 4 angka terverifikasi, Misi sebagai H2 dari visi SMK, Prinsip Panduan 5 nilai + riwayat 4 butir misi, Visi Strategis, dan Tiga Pilar Nilai Sekolah dengan H3 Fraunces 700 + cut-out SVG). Kontras eyebrow di latar tint ditingkatkan ke `#0C3B2E` (> 9,7:1).
  3. **Tugas 3 (Kesiapan hero video):** Markup `.hero-figure` dan CSS `.hero-media` siap diganti `<video autoplay loop muted playsinline poster>` tanpa geser layout (teruji dengan MP4 uji lokal sementara pada 1440px dan 390px dengan selisih layout 0px; video berhenti dan poster tampil saat `prefers-reduced-motion`). Tampilan aktif tetap ilustrasi SVG dengan badge "LIHAT KEGIATAN".
  4. **Tugas 4 (Polesan gerak sesuai pengukuran sumber):** Durasi transisi diselaraskan ke 0,3 / 0,5 / 0,7 detik dan `all 1s` untuk ikon tengah badge, animasi hanya `opacity` dan `transform`, marquee 20 detik, Quick Facts 1 detik, preloader auto-hide CSS <= 1,8 detik tanpa JS, dan reveal seksi 0,5 detik yang tampil penuh tanpa JS serta tidak menahan konten di opacity rendah.
- Bukti verifikasi tersedia di folder `verifikasi-2026-12-05/` (6 tangkapan layar beranda dan Tentang Kami pada 1440px dan 390px) dan laporan rinci di `LAPORAN-BUILD-2026-12-05.md`.
- Lingkup proyek ini DESAIN SAJA. Implementasi produksi nanti lewat WordPress, bukan dari repo ini langsung.
- Referensi desain: Shady Side (adopsi penuh desain dan arsitektur, keputusan pemilik 25 November 2026). Palet sekolah Hijau Hutan dan Amber (`#0C3B2E`, `#177245`, `#F5F7F3`, `#D9A441`, `#5F6F64`). Font: headline Anton, isi dan navigasi Geologica, subjudul Fraunces 700.
- Latar hero sudah krem `#F5F7F3` sesuai PRD, jangan diubah.
- Dokumen acuan tunggal: `docs/PRD-LENGKAP.md` (mengonsolidasikan `docs/PRD.md`, `docs/design.md`, `SPEK-penyamaan-shady-2-des-2026.md`, dan `docs/EKSTRAKSI-SHADY-SIDE-SUMBER-2026-12-05.md`). `docs/PRD.md` dan `docs/design.md` tidak diubah.

## Langkah berikutnya
- Verifikasi ulang oleh konduktor (Arsene) dari tangkapan layar `verifikasi-2026-12-05/` dan `LAPORAN-BUILD-2026-12-05.md` sebelum dilaporkan ke pemilik dan di-commit.
- Pemeriksaan visual tambahan di browser dengan akses Google Fonts penuh untuk memastikan font Anton termuat langsung sehingga headline hero 10rem tampil satu baris penuh di 1440px.

## Menunggu pihak lain
- Footage video profil hero dan foto dokumentasi asli (kampus, praktik 4 jurusan, berita, fasilitas) menunggu penyediaan dari sekolah. Sampai tersedia, media hero tetap ilustrasi SVG praktik SMK dan dinyatakan sebagai ilustrasi di halaman dan footer.
- Konfirmasi data arsip sekolah yang belum terverifikasi: tahun pendirian sekolah, jumlah guru resmi, ejaan pasti lomba LKS (ITNSA vs ITNA), dan statistik tambahan Quick Facts bila ingin melengkapi hingga 11 item.
- Cacat caption/label ILUSTRASI pada SVG yang terpotong di tepi HP: DIPARKIR atas keputusan pemilik 30 November 2026. Jangan diperbaiki dan jangan ditagih.

## Keputusan terkunci (PRD-LENGKAP bagian 2)
- Kontak cukup di footer, tanpa halaman `/kontak`.
- Tanpa halaman alumni dan olahraga.
- SPMB tahun ajaran 2027/2028.
- Foto berita memakai ilustrasi dulu.
- Nomor WhatsApp yang benar hanya dua nomor sekolah yang sudah ada di build (`+62 813-9316-2882` dan `+62 818-0287-1244`); jangan menambah nomor lain.
- `docs/PRD.md` dan `docs/design.md` tidak diubah.
