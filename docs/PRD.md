# PRD: Website SMK Al Munawwarah (Desain Ulang Berbasis Shady Side Academy)

**Dokumen:** PRD.md (spesifikasi produk)
**Proyek:** Desain ulang website SMK Al Munawwarah, Cilacap, Jawa Tengah
**Referensi desain dan arsitektur:** Shady Side Academy, Pittsburgh, AS (https://www.shadysideacademy.org)
**Tanggal dokumen:** 26 November 2026
**Status:** Draf untuk dikerjakan agent di VS Code
**Dokumen pendamping:** design.md (spesifikasi desain eksplisit, token, komponen, gerak, responsif)
**Sumber inspek:** scrape 8 halaman 26 Nov 2026 (`scrape-2026-11-26-shady-side/ARSIP-REFERENSI-SHADY-SIDE.md`), inspek total 26 Nov 2026 (65 URL, lihat bagian 12), arsip konten SMK 24 Nov 2026 (`scrape-2026-11-24/ARSIP-KONTEN.md`), stylesheet tema Shady Side `main.css` (dibaca langsung 26 Nov 2026).

---

## 1. Ringkasan produk

### 1.1 Tujuan

Membangun ulang website SMK Al Munawwarah (smkalmunawwarah.sch.id) dengan desain dan arsitektur yang sama dengan Shady Side Academy, tetapi dengan konten SMK Al Munawwarah dalam Bahasa Indonesia. Website baru harus terasa seperti Shady Side (pola layout, struktur seksi, komponen, gerak, tipografi) dan terbaca sebagai SMK Al Munawwarah (jurusan, SPMB, guru, berita, dan kontak asli sekolah).

### 1.2 Audiens

1. Calon siswa dan orang tua (audiens utama): mencari jurusan, syarat SPMB, biaya, dan cara mendaftar.
2. Siswa aktif: mencari berita, agenda, dan kegiatan.
3. Wali murid: mencari pengumuman, agenda, dan kontak.
4. Alumni: mencari kabar alumni dan cara terlibat.
5. Guru dan staf: profil dan berita sekolah.

### 1.3 Prinsip produk

1. Satu halaman kanonis untuk satu topik. Shady Side memakai banyak alias (satu halaman, banyak URL). SMK tidak boleh meniru kebiasaan itu. Lihat bagian 3.3.
2. Tiap halaman tema ditutup dengan langkah berikut yang jelas (tanya, lihat, kunjungi, daftar).
3. Bahasa halaman memakai sudut pandang pengunjung, bukan label birokrasi. Contoh: "Jelajahi Jurusan", "Kenali Kami", "Ambil Langkahmu".
4. Konten SMK yang asli dan terverifikasi saja yang tampil. Klaim yang tidak cocok dengan data tidak boleh diulang. Lihat bagian 9.3.
5. Foto, logo, dan teks asli Shady Side tidak boleh disalin. Semua foto memakai aset SMK sendiri.

---

## 2. Keputusan yang dikunci

Keputusan di bawah ini sudah ditetapkan pemilik dan tidak boleh diubah agent tanpa perintah pemilik.

| Keputusan | Isi |
|---|---|
| Konten | SMK Al Munawwarah, Bahasa Indonesia |
| Desain dan arsitektur | Shady Side Academy, diadopsi sedekat mungkin (pola, struktur, komponen, gerak) |
| Palet | Hijau Hutan dan Amber. Primer #0C3B2E, sekunder #177245, latar #F5F7F3, aksen #D9A441, netral #5F6F64. Jangan pakai biru emas Shady Side (#041E42 dan #FFB81C hanya dipakai sebagai referensi peran, bukan sebagai warna tampil) |
| Font | Anton untuk headline, Geologica untuk isi dan navigasi, Fraunces 700 untuk judul sekunder. Semua dari Google Fonts |
| Foto dan logo | Aset SMK sendiri. Jangan salin foto, logo, atau teks asli Shady Side |
| Platform referensi | Shady Side memakai Finalsite. SMK membangun situs statis HTML, CSS, dan JavaScript tanpa backend (lihat bagian 10.1). Implementasi WordPress adalah fase berikutnya dan di luar dokumen ini |
| Aturan modern-web-guidance | Satu elemen `nav` untuk semua ukuran layar, dengan `aria-current="page"` pada tautan halaman aktif. Ukuran font memakai `clamp()` dengan nilai maks tidak lebih dari 2,5 kali nilai min. Kontras teks minimal 4,5:1 (3:1 untuk teks besar dan ikon). Tint warna memakai `color-mix()` in oklab, bukan oklch untuk warna netral. `text-wrap: balance` untuk judul, `text-wrap: pretty` untuk paragraf, jangan diterapkan global. Animasi hanya `opacity` dan `transform`. Hormati `prefers-reduced-motion`. Tanpa modal pemblokir saat halaman dimuat. FAQ memakai elemen `details` |

---

## 3. Ruang lingkup

### 3.1 Masuk lingkup v1

Semua halaman pada bagian 4, semua komponen pada bagian 7, dan semua template pada bagian 6. Termasuk: beranda, SPMB (hub, alur, biaya, kunjungan, acara, landing masa depan), akademik (hub dan 4 sub-halaman), jurusan (panel 4 jurusan dan 4 halaman detail), kehidupan siswa (hub, kegiatan, olahraga, wali murid), tentang kami (hub, guru, sambutan kepala sekolah, fasilitas), berita (indeks, template artikel, agenda), alumni (hub dan 4 sub-halaman kerangka), dan utilitas (kalender, kontak, peta situs, kebijakan privasi, pencarian klien).

### 3.2 Di luar lingkup v1 (tulis eksplisit, jangan dibangun)

1. Portal login (siswa, orang tua, guru, staf). Shady Side punya `/portals`. SMK tidak membangun login apa pun di v1.
2. Kalender dinamis Finalsite. Padanan statis: daftar agenda kronologis di `/kalender` (lihat bagian 5.9).
3. Veracross dan sistem jadwal atletik pihak ketiga. Padanan statis: daftar jadwal dan hasil sebagai teks di halaman olahraga (lihat bagian 5.6).
4. Pencarian backend. Padanan: pencarian sisi klien (client-side) atas judul halaman yang sudah dibangun (lihat bagian 7.7).
5. Donasi dan kampanye dana (seluruh kelompok Forever SSA dan Giving). Pola halamannya dicatat di Lampiran A untuk referensi masa depan, tetapi halamannya tidak dibuat di v1.
6. Asrama (boarding). SMK tidak punya asrama. Pola timeline "Sehari di kehidupan siswa" dari halaman boarding boleh diadopsi isinya untuk halaman kehidupan siswa (lihat bagian 5.6).
7. Jenjang PK sampai 8 dan sekolah dasar. SMK hanya punya jenjang SMK (kelas X sampai XII). Pola halaman per jenjang dipakai untuk halaman per jurusan.
8. Halaman karir (rekrutmen guru), halaman sewa fasilitas, dan program musim panas. Polanya dicatat di Lampiran A. Halaman karir boleh ditambahkan nanti bila sekolah membuka lowongan.
9. Majalah sekolah dan impact report. Tidak dibuat di v1.

### 3.3 Aturan anti-alias (pelajaran dari inspek)

Inspek menemukan 9 kelompok alias di Shady Side (satu halaman, banyak URL). SMK wajib memakai satu URL kanonis per halaman dan tidak membuat alias. Kelompok alias Shady Side yang ditemukan (untuk dihindari, bukan ditiru):

1. `/think-expansively` sama dengan `/think-expansively/learning-that-moves`, `/academics`, `/academic-program`.
2. `/belong-here` sama dengan `/belong-here/one-shady-side`.
3. `/belong-here/student-life` sama dengan `/student-activities`.
4. `/belong-here/parent-life` sama dengan `/get-involved`.
5. `/belong-here/athletics` sama dengan `/athletics`.
6. `/meet-us/our-schools` sama dengan `/campus-info`.
7. `/forever-ssa` sama dengan `/forever-ssa/blue-gold-legacy`.
8. `/forever-ssa/giving-ssa` sama dengan `/giving`.
9. `/financial-aid` sama dengan `/explore-admission/tuition`.

URL lama situs SMK (`/pages/spmb`, `/pages/teknik-komputer-jaringan`, `/pages/teknik-kendaraan-ringan`, `/pages/akuntansi-keuangan`, `/pages/teknik-pembangkit-tenaga-listrik`, `/pages/tentang-kami`, `/teachers`, `/blog`, `/agenda`) dialihkan permanen (301) ke URL baru pada bagian 4. Jangan biarkan dua URL hidup untuk satu halaman.

---

## 4. Arsitektur informasi (peta situs SMK)

### 4.1 Navigasi utama (header, desktop dan mobile memakai satu `nav`)

Urutan tautan, dari kiri ke kanan, mengikuti pola Shady Side (seksi kata kerja, lambang di tengah pada desktop):

Kiri: Kenali Kami (`/tentang-kami`), Jelajahi SPMB (`/spmb`), Berpikir Luas (`/akademik`).
Tengah: lambang SMK Al Munawwarah (tautan ke beranda).
Kanan: Hidup di Sini (`/kehidupan-siswa`), Kabar Sekolah (`/berita`), tombol Daftar SPMB (`/spmb`, gaya tombol primer).

Menu mobile: lambang plus hamburger. Satu `nav` yang sama dipakai untuk semua ukuran, sesuai aturan pada bagian 2.

### 4.2 Daftar halaman (URL kanonis SMK, padanan Shady Side, status)

| URL SMK | Padanan Shady Side | Status v1 |
|---|---|---|
| `/` | `/` (beranda) | Bangun |
| `/spmb` | `/explore-admission` | Bangun |
| `/spmb/alur` | `/admission-process` | Bangun |
| `/spmb/biaya` | `/explore-admission/tuition` (juga `/financial-aid`) | Bangun (isi biaya SMK, lihat 5.2) |
| `/spmb/kunjungan` | `/visit` | Bangun |
| `/spmb/acara` | `/explore-admission/events` | Bangun |
| `/spmb/masa-depan` | `/future` | Bangun |
| `/akademik` | `/think-expansively` (kanonis; alias lain dilarang) | Bangun |
| `/akademik/cara-belajar` | `/think-expansively/how-we-learn` | Bangun |
| `/akademik/cara-bertumbuh` | `/think-expansively/how-we-grow` | Bangun |
| `/akademik/cara-bergerak` | `/think-expansively/how-we-move` | Bangun |
| `/akademik/pengalaman-khas` | `/think-expansively/signature-experience` | Bangun |
| `/jurusan` | `/meet-us/our-schools` | Bangun |
| `/jurusan/tkj` | (tidak ada padanan langsung; pola halaman per jenjang) | Bangun |
| `/jurusan/tkro` | (sama) | Bangun |
| `/jurusan/akl` | (sama) | Bangun |
| `/jurusan/tptl` | (sama) | Bangun |
| `/kehidupan-siswa` | `/belong-here` (juga `/belong-here/one-shady-side`) | Bangun |
| `/kehidupan-siswa/kegiatan` | `/belong-here/student-life` (juga `/student-activities`) | Bangun |
| `/kehidupan-siswa/olahraga` | `/belong-here/athletics` (juga `/athletics`) | Bangun |
| `/kehidupan-siswa/olahraga/jadwal` | `/belong-here/athletics/schedules-scores` | Bangun (statis) |
| `/kehidupan-siswa/olahraga/pelatihan` | `/belong-here/athletics/athletic-performance-training` | Bangun |
| `/kehidupan-siswa/wali-murid` | `/belong-here/parent-life` (juga `/get-involved`) | Bangun |
| `/tentang-kami` | `/meet-us` | Bangun |
| `/tentang-kami/guru` | `/meet-us/our-people` | Bangun |
| `/tentang-kami/sambutan-kepala-sekolah` | `/meet-us/our-people/from-the-president` | Bangun |
| `/tentang-kami/fasilitas` | `/meet-us/our-place` | Bangun |
| `/berita` | `/academy-news` | Bangun |
| `/berita/<slug>` | `/academy-news/post/~board/academy-news/post/<slug>` | Bangun (template, 2 artikel awal) |
| `/agenda` | (agenda dari `/calendar`; pola daftar kronologis) | Bangun (gabung toggle di `/berita` dan halaman sendiri) |
| `/kalender` | `/calendar` | Bangun (daftar kronologis statis) |
| `/alumni` | `/alumni` | Bangun (hub; isi mengikuti ketersediaan konten, lihat 5.8) |
| `/alumni/dewan` | `/alumni/engage/alumni-council` | Kerangka saja (isi menunggu ikatan alumni dibentuk) |
| `/alumni/relawan` | `/alumni/engage/volunteer` | Kerangka saja |
| `/alumni/acara` | `/alumni/engage/alumni-events` | Bangun (daftar boleh kosong dengan pesan "Belum ada acara") |
| `/alumni/kabar` | `/alumni/connect/class-notes` | Kerangka saja |
| `/kontak` | `/contact-us` | Bangun (lihat keputusan terbuka 11.2) |
| `/peta-situs` | `/site-map` | Bangun |
| `/kebijakan-privasi` | `/privacy-policy` | Bangun |
| `/pencarian` | `/search-results` | Bangun (pencarian sisi klien, lihat 7.7) |
| `/alumni/cerita` | `/forever-ssa` (pola kisah alumni) | Bangun sebagai bagian `/alumni` bila ada konten; bila belum ada konten, jangan buat halaman kosong |

Halaman yang tidak dibuat di v1: semua halaman donasi, `/karier`, `/sewa-fasilitas`, `/musim-panas`, portal login, majalah, impact report.

---

## 5. Spesifikasi per halaman

Aturan umum semua halaman: header global dan footer global selalu tampil (lihat bagian 7). Judul halaman memakai H1 satu kali. Eyebrow kecil kapital di atas judul seksi memakai pola Shady Side ("THIS IS SHADY SIDE" menjadi pola, bukan teksnya). Foto memakai aset SMK sendiri. Teks memakai konten SMK dari arsip 24 Nov 2026 atau konten baru yang ditulis pemilik. Jangan mengarang angka, nama, tanggal, atau prestasi.

### 5.1 Beranda (`/`)

Padanan: beranda Shady Side. Audiens: semua pengunjung, terutama calon siswa dan orang tua.

Seksi berurutan:

1. **Preloader.** Lambang SMK di tengah layar putih, lalu lingkaran melebar dan membuka tampilan hero. Durasi total maksimal 2 detik. Spesifikasi gerak ada di design.md bagian 6.1. Bila pengguna mengatur `prefers-reduced-motion`, preloader dilewati (langsung tampil hero).
2. **Hero.** Latar krem `#F5F7F3`. Headline raksasa Anton "AMBIL LANGKAHMU" selebar layar, dengan garis sunburst amber di tepi kiri dan kanan. Foto praktik SMK di bawah headline (bukan layar penuh). Badge bundar bergerigi "TONTON VIDEO PROFIL" berputar perlahan menimpa sudut kiri bawah foto. Sub-teks satu kalimat dan dua CTA di bawah foto: "Daftar SPMB" (primer) dan "Kenali Kami" (sekunder). Lihat keputusan terbuka ukuran headline pada bagian 11.1. Bila video profil belum ada, badge menampilkan "LIHAT KEGIATAN" dan menaut ke `/kehidupan-siswa/kegiatan`.
3. **Pernyataan keyakinan.** Tiga baris, tiap baris diakhiri pola "...agar kamu...". Isi mengikuti visi-misi SMK: belajar yang bergerak, berpikir yang bergerak, koneksi yang bergerak. Judul sekunder memakai Fraunces 700.
4. **Kartu jurusan.** Empat kartu vertikal (TKJ, TKRO, AKL, TPTL), masing-masing foto praktik, nama jurusan, satu kalimat deskripsi dari arsip konten, dan tautan "Pelajari Lebih Lanjut" ke halaman detail jurusan. Kartu memakai panel interaktif seperti pada desain yang sudah ada.
5. **"Belajar yang Bergerak".** Pernyataan deklaratif besar, diikuti trio Belajar, Berpikir, Koneksi (tiap item: ikon, judul, 2 sampai 3 kalimat). Ini benang merah situs.
6. **Tiga pilar.** Praktik Langsung, Karakter, Siap Kerja. Tiap pilar: judul, paragraf, foto cut-out, CTA ke halaman akademik terkait.
7. **Quick Facts.** Angka berjalan saat masuk viewport: 1.500+ siswa, 4 jurusan, akreditasi B+, 8 fasilitas. Angka harus angka asli sekolah. Klaim "100+ Guru Terbaik" tidak boleh dipakai (hanya 3 profil guru yang terverifikasi di situs lama). Bila jumlah guru resmi belum dikonfirmasi pemilik, tampilkan 3 angka lainnya saja dan tambahkan angka keempat sesudah dikonfirmasi.
8. **"Satu Al Munawwarah".** Paragraf pemersatu (4 jurusan, 1 sekolah) plus CTA ke `/kehidupan-siswa`.
9. **Toggle Berita dan Agenda.** Dua tab dalam satu area. Tab Berita menampilkan 2 artikel asli (Long March; Pemilihan Ketua OSIS). Tab Agenda menampilkan 2 agenda asli (Ujian Akhir Semester Genap; Rapat Wali Murid). Tiap kartu: gambar, tanggal, judul, teaser 1 kalimat, tautan "Baca Selengkapnya". Kedua artikel saat ini berbagi satu thumbnail di situs lama; di situs baru tiap artikel wajib memakai foto sendiri. Bila foto belum tersedia, pakai foto kegiatan praktik yang relevan dan catat sebagai aset yang harus diganti.
10. **CTA penutup.** "Saatnya Ambil Langkahmu" plus tombol "Daftar SPMB".

Kriteria selesai: semua 10 seksi tampil berurutan; headline, badge, dan foto hero tampil benar di desktop 1440px dan mobile 390px; toggle Berita dan Agenda berfungsi; tidak ada overflow horizontal di mobile; kontras lolos 4,5:1.

### 5.2 Kelompok SPMB (padanan Explore Admission)

#### 5.2.1 `/spmb` (hub SPMB)

Padanan: `/explore-admission` (terverifikasi langsung 26 Nov 2026; FAQ berisi 40 pertanyaan yang dihitung dari teks halaman).

Seksi berurutan:

1. Eyebrow "INI SMK AL MUNAWWARAH" plus foto hero anak belajar praktik.
2. Paragraf intro empatik satu paragraf (menyapa kekhawatiran orang tua saat memilih sekolah).
3. H4 "Belajar yang Bergerak Bersama Dunia": program praktik dan kunjungan industri SMK (magang, PKL, kunjungan industri). Bila detail program belum ada, tulis pola umumnya dan tandai konten sebagai butuh konfirmasi pemilik.
4. H4 "Dikenal dan Ditantang": kelas dan pendampingan guru (guru sebagai mentor). Tautan ke `/spmb/biaya`.
5. H3 "Satu Al Munawwarah": perjalanan siswa dari kelas X sampai XII di satu kampus, satu komunitas.
6. H3 "Ambil Langkah Berikutnya": 4 kartu tombol-gambar, tiap kartu kata kerja plus 1 kalimat plus tautan "Baca Selengkapnya":
   - "Mulai di Sini" / Tanya Admin: "Ceritakan tentang keluargamu." Tautan ke WA Admin SPMB.
   - "Lihat Langsung" / Acara: "Hadiri acara dan lihat pembelajaran beraksi." Tautan ke `/spmb/acara`.
   - "Kunjungi Kami" / Kunjungan: "Tur sekolah, temui tim kami." Tautan ke `/spmb/kunjungan`.
   - "Ambil Langkahmu" / Daftar: "Mulai pendaftaranmu." Tautan ke Google Form pendaftaran.
7. H2 "Di Sini Ceritamu Dimulai" (pola: kata pertama miring atau beraksen).
8. H2 "Pertanyaan yang Sering Diajukan": FAQ akordeon memakai elemen `details`. Isi FAQ SPMB dari arsip konten: syarat pendaftaran 5 butir, biaya, jalur, tenggat, seragam, transportasi, dan pertanyaan umum lainnya. Jumlah awal mengikuti konten yang tersedia (tidak harus 40 seperti Shady Side). Tiap jawaban singkat dan faktual.

Kriteria selesai: 4 kartu langkah menaut benar; FAQ memakai `details` dan bisa dibuka tutup; tautan WA memakai `https://wa.me/6281393162882` dan `https://wa.me/6281802871244` (bukan URL relatif; tautan WA di situs lama rusak dan menghasilkan 404).

#### 5.2.2 `/spmb/alur` (cara mendaftar)

Padanan: `/admission-process` (terverifikasi langsung 26 Nov 2026).

Seksi berurutan:

1. H2 "Siap Memulai? Perjalananmu Dimulai Sekarang" plus paragraf pengantar.
2. H2 "Kami tidak sabar menyambutmu."
3. H3 "Langkah-Langkah Mendaftar": daftar langkah bernomor untuk calon siswa SMK, disusun dari proses asli: (1) isi Google Form pendaftaran; (2) siapkan syarat 5 butir (fotokopi ijazah atau surat keterangan lulus 2 lembar, fotokopi KK dan akta kelahiran 2 lembar, pas foto 3x4 4 lembar, fotokopi KIP/KPS/PKH bila ada); (3) konfirmasi ke WA Admin SPMB; (4) pengumuman hasil. Bila ada langkah tambahan (tes, wawancara, daftar ulang), tambahkan hanya bila pemilik mengonfirmasi.
4. H3 "Tenggat Penting": daftar tenggat dengan tanggal dan keterangan (tenggat pendaftaran, tenggat pengumpulan syarat, tanggal pengumuman). Tanggal memakai tahun ajaran berjalan yang dikonfirmasi pemilik. Jangan mengarang tanggal.
5. Pernyataan penerimaan siswa (nondiskriminasi) satu paragraf di bawah tenggat.
6. H2 "Di Sini Ceritamu Dimulai" plus CTA ke Google Form.

Kriteria selesai: langkah bernomor berurutan dan bisa diikuti tanpa bertanya; tenggat menampilkan tanggal asli; tidak ada penyebutan tes masuk, biaya aplikasi, atau portal aplikasi (tidak ada padanannya di SMK).

#### 5.2.3 `/spmb/biaya` (biaya dan bantuan)

Padanan: `/explore-admission/tuition` (terverifikasi langsung 26 Nov 2026; `/financial-aid` adalah alias halaman yang sama).

Seksi berurutan:

1. H2 "Berinvestasi untuk Potensi Anakmu": paragraf model biaya SMK yang transparan.
2. Tabel biaya SMK (bila sekolah memungut biaya pendaftaran, SPP, atau biaya lain): baris per komponen dengan angka asli dari sekolah. Bila SMK tidak memungut biaya yang dimaksud, seksi ini diganti dengan pernyataan "Tidak ada biaya pendaftaran" atau isi sesuai data asli. Jangan menyalin tabel biaya Shady Side (angka dolar dan jenjangnya tidak relevan).
3. H3 "Biaya yang Transparan, Nilai Maksimal": daftar "Yang Termasuk" (buku, seragam, praktik, dan lain-lain sesuai data asli) dan "Biaya Tambahan" (bila ada).
4. H3 "Yang Perlu Diharapkan": deposit atau uang pangkal bila ada (besaran dan ketentuan asli), rencana pembayaran bila ada, dan ketentuan pendaftaran ulang.
5. H2 "Bantuan Biaya": seksi bantuan atau beasiswa bila ada (KIP, beasiswa prestasi, keringanan). Pola Shady Side: syarat, jendela waktu pengajuan, kontak. Bila tidak ada program bantuan, seksi ini tidak dibuat dan halaman langsung ke penutup.
6. H2 "Siap Ambil Langkah Berikutnya?" plus CTA ke Google Form dan WA Admin.

Kriteria selesai: semua angka biaya berasal dari sekolah (bukan dari Shady Side); bila data biaya belum dikonfirmasi pemilik, halaman menampilkan status "Menunggu konfirmasi biaya dari sekolah" dan tidak menampilkan angka karangan.

#### 5.2.4 `/spmb/kunjungan` (kunjungan sekolah)

Padanan: `/visit` (terverifikasi sebagian; teks tipis, 39 baris; daftar kartu tertangkap, tautan tiap kartu tidak tertangkap).

Seksi berurutan:

1. H2 "Lihat Sendiri": paragraf pembuka (kunjungan disesuaikan per keluarga).
2. Satu kartu kunjungan sekolah (SMK hanya satu kampus; Shady Side memakai 4 kartu kampus, pola itu tidak ditiru jumlahnya): "Kunjungi SMK Al Munawwarah" plus alamat Jl. Kutilang No. 1 Slarang, Kec. Kesugihan, Kab. Cilacap, Jawa Tengah, plus CTA WA ke Admin SPMB untuk mengatur jadwal kunjungan atau open house. Bila ada jam kunjungan resmi, tampilkan.
3. Peta Google Maps tertanam (peta yang sama dengan yang ada di beranda situs lama).
4. Footer kontak.

Kriteria selesai: satu kartu kunjungan dengan alamat benar; CTA WA menaut benar; peta tampil.

#### 5.2.5 `/spmb/acara` (acara SPMB)

Padanan: `/explore-admission/events` (terverifikasi sebagian; teks tipis, 17 baris; daftar acara tidak tertangkap karena dimuat dinamis).

Seksi berurutan:

1. Paragraf pembuka berbasis 3 pertanyaan retoris (apa rasanya belajar praktik di bengkel, bagaimana guru membangun relasi, ke mana rasa ingin tahu membawa siswa).
2. Paragraf ajakan memilih pengalaman (open house, sosialisasi SPMB, tur sekolah).
3. Daftar acara SPMB nyata (tanggal, nama acara, deskripsi 1 kalimat, CTA daftar via Google Form atau WA Admin). Bila belum ada acara yang dijadwalkan, tampilkan pesan "Belum ada acara SPMB yang dijadwalkan" dan tautan ke WA Admin.
4. CTA penutup ke `/spmb`.

Kriteria selesai: daftar acara memakai data asli; bila kosong, pesan kosong tampil dan tidak ada kartu acara palsu.

#### 5.2.6 `/spmb/masa-depan` (landing kampanye)

Padanan: `/future` (terverifikasi; 139 baris, halaman paling kaya pola di kelompok ini).

Seksi berurutan:

1. H2 "Kami memberi ruang agar kamu bisa ambil langkahmu." plus foto hero besar dan paragraf manifesto.
2. Formulir "Gabung Daftar Email" (H4) di awal dan di akhir halaman: field Email (wajib) dan Kelas yang Dituju (wajib). Catatan: SMK memakai Google Form dan WA sebagai jalur pendaftaran. Bila formulir email tidak punya backend, ganti dengan CTA "Daftar via Google Form" dan "Chat WA Admin". Jangan membangun formulir yang tidak terkirim ke mana pun.
3. H4 "Apa yang Membuat Pengalaman di SMK Al Munawwarah Unik" plus foto dan paragraf, diikuti deret statistik 4 angka (angka asli sekolah).
4. H2 ganda "Kami memadukan bermain... dengan belajar yang bertujuan." plus H4 feature story (cerita guru atau kelas praktik) dengan kutipan langsung guru.
5. H3 "Program Inti": daftar 5 bidang (sesuaikan dengan jurusan dan program SMK).
6. H3 "Cara Kami Belajar", H3 "Cara Kami Bergerak", H3 "Cara Kami Bertumbuh": masing-masing paragraf plus tautan ke halaman akademik terkait.
7. Kutipan pejabat sekolah (foto, kutipan, nama, jabatan).
8. H2 "Investasimu adalah Masa Depan Mereka" plus paragraf penutup emosional.
9. Tiga kartu jurusan utama atau empat kartu jurusan (TKJ, TKRO, AKL, TPTL) dengan kata kerja dan foto praktik masing-masing.

Kriteria selesai: struktur landing lengkap; formulir hanya dibangun bila ada tujuan pengiriman yang jelas, bila tidak, diganti CTA.

### 5.3 Kelompok akademik (padanan Think Expansively)

#### 5.3.1 `/akademik` (hub akademik)

Padanan: `/think-expansively` (terverifikasi; 4 URL Shady Side menyajikan halaman yang sama persis, SMK memakai satu URL kanonis ini saja).

Seksi berurutan:

1. Hero: foto siswa praktik (foto lebar) plus H1 "Berpikir Luas | Belajar yang Bergerak".
2. H2 "Pendidikan Itu Luas dan Menyenangkan" plus paragraf pembuka deklaratif.
3. H3 "Belajar Seharusnya...": grid 4 kartu kata sifat, satu per jurusan: TKJ, TKRO, AKL, TPTL (masing-masing H4 kata sifat plus 1 paragraf). Kata sifat ditulis pemilik atau agent dari materi jurusan. Perhatikan kapitalisasi judul kartu harus konsisten (di Shady Side ditemukan inkonsistensi kapitalisasi; jangan ditiru).
4. H3 "Cara Kami Belajar": paragraf teaser plus foto cut-out PNG plus CTA ke `/akademik/cara-belajar`.
5. H3 "Cara Kami Bergerak": paragraf teaser plus CTA ke `/akademik/cara-bergerak`.
6. H3 "Cara Kami Bertumbuh": paragraf teaser plus CTA ke `/akademik/cara-bertumbuh`.
7. H3 "Pengalaman Khas": paragraf teaser (konsep khas SMK: magang, PKL, praktik industri) plus CTA ke `/akademik/pengalaman-khas`.
8. H4 "Belajar dalam Aksi": grid berita 10 kartu (foto, tanggal, judul, ringkasan 1 kalimat, tautan "Baca Selengkapnya"). Bila berita SMK baru 2, tampilkan yang ada dan isi sisanya dengan kegiatan praktik, kunjungan industri, dan prestasi yang terverifikasi. Jangan mengarang berita.

Kriteria selesai: hub menaut ke 4 sub-halaman; grid berita hanya berisi item asli.

#### 5.3.2 `/akademik/cara-belajar`

Padanan: `/think-expansively/how-we-learn` (terverifikasi sebagian; hanya 26 baris teks tertangkap, kemungkinan sebagian konten dimuat via JavaScript; perlu verifikasi visual sebelum halaman ini dijadikan patokan).

Seksi berurutan (kerangka minimal yang terverifikasi):

1. H2 "Cara Kami Belajar" (judul halaman).
2. H2 "Kami Memberi Ruang agar Kamu Bisa Ambil Langkahmu" plus paragraf pembuka deklaratif.
3. H3 "Kurikulum yang Dibangun untuk yang Penasaran": 3 paragraf (fondasi akademik, pembelajaran langsung di luar kelas, lintas disiplin, kelas dan guru yang relasional). Isi memakai materi pembelajaran 4 jurusan dari arsip konten (TKJ: perakitan komputer, administrasi jaringan, layanan jaringan, produk kreatif dan kewirausahaan; TKRO: pemeliharaan mesin, sasis, kelistrikan, gambar teknik; AKL: akuntansi dasar, komputer akuntansi, administrasi pajak, praktikum; TPTL: mesin pembangkit, instalasi, kontrol, perawatan generator dan transformator).
4. Bila verifikasi visual menemukan seksi tambahan di halaman asli (kartu, statistik, grid), tambahkan sebagai seksi opsional dengan catatan sumbernya.

Kriteria selesai: 3 paragraf kurikulum memakai materi jurusan asli; halaman ditandai "perlu verifikasi visual" di catatan build bila seksi tambahan belum terkonfirmasi.

#### 5.3.3 `/akademik/cara-bertumbuh`

Padanan: `/think-expansively/how-we-grow` (terverifikasi).

Seksi berurutan:

1. H2 "Cara Kami Bertumbuh" (judul halaman).
2. H2 "Cara Al Munawwarah": paragraf pembuka plus 5 prinsip panduan SMK (sesuaikan dengan visi-misi: berakhlak mulia, mandiri, produktif, kompeten, kreatif; atau nilai karakter yang ditetapkan pemilik). Tiap prinsip dijelaskan singkat. Foto siswa bergandengan tangan atau kegiatan bersama.
3. H3 "Menyeimbangkan Tantangan dan Dukungan": 3 paragraf (budaya aman untuk mencoba, dukungan guru dan BK, kejujuran soal batas layanan).
4. H3 "Kurangi Stres, Berkembang Lebih Baik": paragraf pendek (pembinaan mental dan keagamaan; masjid sebagai fasilitas pembinaan).
5. Tiga blok tingkat kelas (X, XI, XII), masing-masing H2 plus foto kegiatan (pola Shady Side memakai 3 blok jenjang; isinya berupa kartu yang bisa diperluas bila ada kontennya).
6. H3 "Membuat Perbedaan di Luar Kelas": 2 paragraf (pengabdian dan kegiatan sosial siswa).
7. H3 "Membuka Potensi dan Mendukung Janji": program beasiswa atau prestasi siswa (bila ada) dengan 2 paragraf, foto, dan satu item akordeon "Cara Kerjanya".

Kriteria selesai: 5 prinsip memakai nilai asli sekolah; blok kelas X sampai XII tampil.

#### 5.3.4 `/akademik/cara-bergerak`

Padanan: `/think-expansively/how-we-move` (terverifikasi).

Seksi berurutan:

1. H2 "Gerak Menggerakkan Pikiran": paragraf pembuka (olahraga, petualangan luar ruang, pendidikan jasmani, karyawisata, istirahat bermain).
2. H3 "Kelas X": paragraf (gerak, motorik, kesadaran spasial) plus foto siswa berlari.
3. Kutipan testimoni orang tua atau wali murid (blockquote, nama, peran) plus foto.
4. H4 "Menjalin Persahabatan dengan Berjalan": praktik harian khas SMK (apel pagi, jalan sehat, senam; sesuaikan dengan yang benar-benar ada) plus foto.
5. H3 "Kelas XI dan XII": paragraf (olahraga sebagai bagian kurikulum) plus tautan ke `/kehidupan-siswa/olahraga`.
6. H3 "Menyediakan Waktu untuk Bermain": paragraf plus daftar fasilitas olahraga dan praktik SMK (lapangan, alat praktik) plus foto cut-out PNG.
7. H2 "Al Munawwarah dalam Berita": grid berita 15 kartu bertema olahraga dan ekstrakurikuler (foto, tanggal, judul, ringkasan, tautan). Bila berita olahraga SMK belum ada, grid diisi berita prestasi dan kegiatan yang terverifikasi, atau jumlah kartu dikurangi sesuai konten yang ada.

Kriteria selesai: testimoni memakai nama dan peran asli; daftar fasilitas memakai fasilitas asli.

#### 5.3.5 `/akademik/pengalaman-khas`

Padanan: `/think-expansively/signature-experience` (terverifikasi; teks tanpa gambar, kemungkinan gambar latar atau video tidak tertangkap).

Seksi berurutan:

1. H2 "BELAJAR YANG BERGERAK" (huruf besar semua) plus 2 paragraf pembuka: belajar aktif langsung, tiga jangkar (berpikir, tujuan, koneksi).
2. H3 "Berpikir yang Bergerak": paragraf pengantar plus 3 kartu H4 (tantang asumsi; beradaptasi dengan gesit; kejar inovasi). Isi kartu memakai contoh SMK (proyek jurusan, pemecahan masalah nyata).
3. H3 "Tujuan yang Bergerak": paragraf pengantar plus 3 kartu H4 (memecahkan masalah dunia nyata; belajar lewat skenario otentik; menghubungkan pembelajaran lintas mapel).
4. H3 "Koneksi yang Bergerak": paragraf pengantar plus 3 kartu H4 (kemitraan dengan industri dan DU/DI; belajar lewat kunjungan industri; menghubungkan pembelajaran dengan dampak).
5. H2 "Belajar yang Bergerak dalam Aksi": paragraf pengantar plus 6 kartu cerita H5 (judul kalimat plus 1 paragraf naratif masing-masing): cerita PKL, proyek jurusan, lomba kompetensi, kunjungan industri, karya siswa, alumni bekerja. Cerita memakai kejadian asli SMK; bila belum ada 6 cerita, tampilkan yang ada saja.
6. H3 "Sorotan Program Unggulan": teaser 2 kalimat tentang program unggulan SMK (kelas industri atau teaching factory bila ada).

Kriteria selesai: struktur 3 pilar kali 3 sub-kartu lengkap; 6 kartu cerita hanya berisi cerita asli.

### 5.4 Kelompok jurusan

#### 5.4.1 `/jurusan` (panel 4 jurusan)

Padanan: `/meet-us/our-schools` (terverifikasi langsung 26 Nov 2026; `/campus-info` adalah alias halaman yang sama).

Seksi berurutan:

1. H2 "Jurusan Kami" plus H2 "Tradisi Unggul dan Kebersamaan": paragraf pengantar plus konsep pemersatu "Satu Al Munawwarah".
2. Pemisah garis.
3. Empat blok jurusan (masing-masing H4 nama jurusan, 2 paragraf naratif, foto, grid statistik mini 4 item dengan H4 angka dan H6 label). Statistik mini per jurusan memakai data asli bila ada (jumlah siswa jurusan, tahun berdiri jurusan, fasilitas terkait, prestasi). Bila datanya tidak ada, cukup narasi plus 1 sampai 2 angka yang terverifikasi, jangan mengarang.
4. Urutan blok: TKJ, TKRO, AKL, TPTL. Tiap blok menaut ke halaman detail jurusan.
5. CTA penutup ke `/spmb`.

Kriteria selesai: 4 blok jurusan lengkap dengan narasi asli dari arsip konten; statistik hanya memakai angka terverifikasi.

#### 5.4.2 `/jurusan/tkj`, `/jurusan/tkro`, `/jurusan/akl`, `/jurusan/tptl` (detail jurusan)

Pola: halaman per jenjang Shady Side (tema H3 plus paragraf, foto ber-caption, nav antar-halaman). Konten dari arsip SMK 24 Nov 2026.

Seksi berurutan tiap halaman:

1. H1 nama jurusan plus deskripsi 1 sampai 2 paragraf dari arsip konten.
2. H3 "Materi Pembelajaran": daftar materi (TKJ 5 butir; TKRO 4 butir; AKL 4 butir; TPTL 4 butir, sesuai arsip).
3. H3 "Praktik dan Fasilitas": fasilitas terkait (TKJ: laboratorium komputer; TKRO: bengkel otomotif; AKL: laboratorium akuntansi; TPTL: workshop ketenagalistrikan) plus foto praktik.
4. H3 "Prospek Lulusan": 1 paragraf (pekerjaan atau studi lanjut yang relevan). Tulis dari pengetahuan umum tentang jurusan tersebut, dan tandai sebagai butuh konfirmasi pemilik bila ada keraguan.
5. Navigasi antar-jurusan (tautan ke 3 jurusan lain).
6. Sidebar CTA "Tertarik Mendaftar? Bergabunglah dengan SMK Al Munawwarah dan raih masa depan gemilang." plus tombol "Daftar PPDB Sekarang" ke Google Form.

Kriteria selesai: materi pembelajaran sama persis dengan arsip; tiap halaman punya foto praktik sendiri (halaman jurusan di situs lama tidak menampilkan foto; di situs baru foto wajib ada).

### 5.5 Kelompok kehidupan siswa (padanan Belong Here)

#### 5.5.1 `/kehidupan-siswa` (hub)

Padanan: `/belong-here` (terverifikasi langsung 26 Nov 2026; `/belong-here/one-shady-side` adalah alias halaman yang sama).

Seksi berurutan:

1. H2 "Komunitas yang Bergerak Bersama": paragraf intro empatik (memilih sekolah itu personal; pertanyaan soal sambutan dan dukungan). Foto hero siswa.
2. Kartu navigasi 2 kolom (H3, deskripsi 1 kalimat, CTA, foto): "Kehidupan Siswa" (tautan ke `/kehidupan-siswa/kegiatan`), "Wali Murid" (tautan ke `/kehidupan-siswa/wali-murid`).
3. Testimoni wali murid (blockquote, nama, peran).
4. Kartu besar H2 "Komunitas dan Kebersamaan" (deskripsi plus CTA "Baca Selengkapnya").
5. Kartu navigasi lanjutan (H3, deskripsi, CTA, foto): "Olahraga dan Ekstrakurikuler" (tautan ke `/kehidupan-siswa/olahraga`), "OSIS dan Ekstrakurikuler" (tautan ke `/kehidupan-siswa/kegiatan`; kartu Boarding Shady Side tidak punya padanan dan diganti kartu ini).
6. Testimoni kepala sekolah atau guru (blockquote, nama, jabatan).
7. H2 "Alumni Al Munawwarah": paragraf ("Sekali Al Munawwarah, tetap Al Munawwarah") plus CTA "Baca Selengkapnya" ke `/alumni`. Bila konten alumni belum ada, seksi ini ditampilkan sebagai teaser singkat dan ditandai untuk diisi nanti, bukan sebagai halaman kosong.

Kriteria selesai: semua kartu menaut benar; kartu Boarding tidak muncul; testimoni memakai nama asli.

#### 5.5.2 `/kehidupan-siswa/kegiatan` (kegiatan siswa)

Padanan: `/belong-here/student-life` (terverifikasi; `/student-activities` adalah alias halaman yang sama).

Seksi berurutan:

1. Hero H2 "Temukan Tempatmu. Jadikan Milikmu." plus paragraf intro dan kalimat ajakan.
2. H2 "Setiap Siswa Adalah Bagian dari Sesuatu yang Lebih Besar": blok tradisi (H4 plus paragraf per tradisi): Long March, pemilihan ketua OSIS, upacara dan penutupan tahun ajaran. Foto per tradisi bila ada.
3. H4 "Kehidupan Siswa dalam Aksi": feed kegiatan terbaru, 10 item (tanggal, ringkasan 1 kalimat, tautan "Baca Selengkapnya"). Item memakai berita dan agenda asli SMK; bila item belum mencapai 10, tampilkan yang ada saja.
4. H4 "Jelajahi Kehidupan Siswa": blok navigasi ke halaman terkait (jurusan, olahraga, wali murid).

Kriteria selesai: tradisi memakai kegiatan asli SMK; feed hanya berisi item asli.

#### 5.5.3 `/kehidupan-siswa/olahraga` (olahraga dan ekstrakurikuler)

Padanan: `/belong-here/athletics` (terverifikasi langsung 26 Nov 2026; `/athletics` adalah alias halaman yang sama).

Seksi berurutan:

1. Hero video atau foto (video hero bila ada; bila tidak ada, foto kegiatan olahraga).
2. H2 "Warisan Kekuatan, Masa Depan yang Bergerak": paragraf sejarah singkat olahraga SMK (bila ada; bila tidak ada sejarah panjang, tulis paragraf singkat tentang olahraga di SMK tanpa mengarang angka tahun). Foto arsip bila ada.
3. H2 "Minggu Ini": seksi jadwal minggu ini (daftar pertandingan atau latihan dengan tanggal). Isi statis dari data asli; bila tidak ada jadwal minggu ini, tampilkan pesan "Belum ada jadwal minggu ini".
4. H2 "Mengapa Olahraga Penting di Dunia Saat Ini": 3 blok paragraf (nilai olahraga, fasilitas, olahraga tertanam di hari sekolah) plus foto.
5. H2 "Al Munawwarah dalam Berita": feed berita olahraga 10 kartu (gambar, tanggal, ringkasan, tautan). Bila berita olahraga belum ada, isi dengan berita prestasi dan kegiatan yang terverifikasi.
6. Kartu per cabang olahraga (H3, foto, paragraf): futsal, voli, dan cabang lain yang benar-benar ada di SMK. Shady Side memakai 3 kartu jenjang; SMK memakai kartu per cabang.
7. H2 "Tim di Balik Tim": grid staf pembina dan pelatih (foto, nama H3, jabatan): pembina OSIS, pelatih futsal, pelatih voli, dan lain-lain sesuai data asli.
8. H2 "Quick Facts": 4 statistik (jumlah ekstrakurikuler, cabang olahraga, pembina atau pelatih, prestasi). Angka asli saja.

Kriteria selesai: cabang olahraga hanya yang benar-benar ada; staf memakai nama asli.

#### 5.5.4 `/kehidupan-siswa/olahraga/jadwal` (jadwal dan hasil)

Padanan: `/belong-here/athletics/schedules-scores` (hampir kosong di teks; konten dimuat via widget dan tidak tertangkap; struktur tidak terverifikasi).

Seksi berurutan:

1. H1 "Jadwal dan Hasil".
2. Daftar jadwal pertandingan dan latihan (tanggal, lawan atau kegiatan, tempat, hasil bila sudah bertanding). Data statis dari sekolah. Bila belum ada data, tampilkan pesan "Belum ada jadwal yang diterbitkan" dan tautan ke `/kehidupan-siswa/olahraga`.
3. Catatan: halaman ini memakai daftar statis, bukan widget pihak ketiga (lihat bagian 3.2).

Kriteria selesai: daftar memakai data asli; bila kosong, pesan kosong tampil.

#### 5.5.5 `/kehidupan-siswa/olahraga/pelatihan` (pelatihan dan kesehatan)

Padanan: `/belong-here/athletics/athletic-performance-training` (terverifikasi).

Seksi berurutan:

1. H2 "Membina Atlet untuk Sukses Seumur Hidup": paragraf intro (pelatihan, pencegahan cedera, peningkatan performa).
2. H2 "Pelatihan dan Pencegahan Cedera": paragraf plus daftar bullet 4 layanan (pencegahan dan asesmen risiko, perawatan darurat, rehabilitasi, administrasi kesehatan). Bila SMK punya mitra kesehatan (mis. puskesmas), sebutkan; bila tidak ada mitra, seksi kemitraan tidak dibuat.
3. H2 "Pelatihan Performa": paragraf plus daftar bullet 3 manfaat (kekuatan, kecepatan, kelincahan; pelatihan individu dan tim). Sesuaikan dengan program pembinaan atlet SMK yang benar-benar ada.
4. Blok catatan biaya: ekstrakurikuler tanpa biaya tambahan (bila benar).
5. H2 "Fasilitas Olahraga dan Latihan": paragraf fasilitas plus CTA "Jelajahi Fasilitas" ke `/tentang-kami/fasilitas`.

Kriteria selesai: layanan dan mitra hanya yang benar-benar ada.

#### 5.5.6 `/kehidupan-siswa/wali-murid` (wali murid)

Padanan: `/belong-here/parent-life` (terverifikasi langsung 26 Nov 2026; `/get-involved` adalah alias halaman yang sama).

Seksi berurutan:

1. H2 "Kamu Tidak Sendiri, Kami Ada untukmu": paragraf empati untuk wali murid baru.
2. H4 "Perjalananmu Dimulai di Sini": paragraf onboarding keluarga baru.
3. H4 "Sambutan Hangat": paragraf sambutan (kopi di pertemuan paguyuban, sorak di pertandingan, cerita saat antar-jemput).
4. H4 "Yang Perlu Diharapkan": paragraf proses sejak penerimaan plus daftar bullet 3 item (Acara, Pendampingan, Sumber Info). Testimoni wali murid (blockquote, nama, kelas atau jurusan anak).
5. H3 "Kami Membuat Hidup Lebih Mudah": paragraf layanan yang memudahkan wali murid (hanya layanan yang benar-benar ada di SMK; layanan antar-jemput, makan siang, dan program musim panas Shady Side tidak punya padanan dan tidak boleh dikarang).
6. H3 "Memperkuat Komunitas": komite atau paguyuban wali murid SMK (struktur per jurusan atau kelas, kegiatan, acara tahunan). Bila belum ada paguyuban formal, tulis pola umumnya dan tandai sebagai butuh konfirmasi pemilik.
7. H4 "Misi Paguyuban": paragraf misi plus struktur organisasi.
8. H4 "Ikut Bersemangat!": paragraf ajakan terlibat.
9. H3 "Dukungan Wali Murid untuk Kegiatan": kelompok pendukung ekstrakurikuler (dukungan lomba, konsumsi acara) plus daftar bullet 5 inisiatif.
10. H3 "Edukasi Wali Murid": paragraf (talk pakar, klub buku, workshop) plus H4 "Wawasan yang Penting, Topik yang Bergerak Bersama Dunia" dan daftar 5 topik (judul plus deskripsi 1 kalimat), disesuaikan dengan kebutuhan wali murid SMK (mendampingi anak SMK, teknologi dan gawai, kesiapan kerja dan magang, kesehatan mental remaja, dan satu topik pilihan pemilik).

Kriteria selesai: layanan hanya yang benar-benar ada; 5 topik edukasi memakai topik yang relevan untuk SMK.

### 5.6 Kelompok tentang kami (padanan Meet Us)

#### 5.6.1 `/tentang-kami` (profil sekolah)

Padanan: `/meet-us` (terverifikasi).

Seksi berurutan:

1. Hero foto (matahari terbenam di kampus atau foto kampus SMK).
2. H2 "Kami Menciptakan Generasi Pemimpin Berikutnya": 2 paragraf (positioning sekolah plus sejarah singkat pendirian).
3. H2 "Quick Facts": grid statistik 11 item (angka besar H4 plus label kecil H6). Angka SMK yang terverifikasi: 1.500+ siswa, 4 jurusan, akreditasi B+, 8 fasilitas, tahun berdiri (bila dikonfirmasi), jumlah guru (hanya bila dikonfirmasi; klaim "100+" tidak boleh dipakai), dan statistik lain yang datanya ada. Bila item belum mencapai 11, tampilkan yang terverifikasi saja.
4. H4 "Misi": pernyataan misi satu kalimat sebagai H2 (visi SMK: "Mewujudkan sumber daya manusia yang berakhlak mulia, mandiri, produktif, kompeten, dan kreatif.").
5. H4 "Prinsip Panduan": 5 nilai (jujur, tanggung jawab, aman, hormat, baik) atau nilai dari visi-misi SMK, plus paragraf riwayat singkatnya.
6. H4 "Visi Strategis": paragraf singkat.
7. Tiga blok nilai (H3, paragraf, gambar cut-out): "Pengajaran Relasional dalam Komunitas yang Kuat", "Wawasan yang Seimbang dan Terinformasi", "Pembelajaran Dunia Nyata". Isi memakai misi SMK 4 butir.

Kriteria selesai: Quick Facts hanya memakai angka terverifikasi; misi memakai teks visi-misi asli.

#### 5.6.2 `/tentang-kami/guru` (guru dan staf)

Padanan: `/meet-us/our-people` (terverifikasi).

Seksi berurutan:

1. H2 "Guru Kami" plus H2 "Kami lebih dari sekadar pendidik": paragraf pengantar (peran ganda guru: mentor, pembimbing).
2. H4 "Kepala Sekolah": fitur kepala sekolah (foto besar Ismaun, S.Sos.S.Pd.M.Pd, plus paragraf bio singkat).
3. H4 "Tim Pimpinan": grid kartu profil 3 orang (foto, nama H3, jabatan): Ismaun (Kepala Sekolah), Fitriani, S.Pd (Waka Kurikulum), Wanto, S.Kom (Operator Sekolah). Deskripsi tiap orang memakai teks arsip (perbaiki ejaan "Sekertaris" menjadi "Sekretaris").
4. H4 "Berita Guru dan Staf": grid 10 kartu berita (gambar, tanggal, teaser 1 kalimat, tautan). Bila berita guru belum ada, seksi ini digabung ke `/berita` dan tidak dibuat terpisah.
5. Catatan: Shady Side memakai 12 kartu pimpinan dan tautan Board of Trustees. SMK memakai 3 kartu dan tidak memakai Board of Trustees.

Kriteria selesai: 3 kartu guru memakai nama, gelar, jabatan, dan deskripsi asli; ejaan diperbaiki.

#### 5.6.3 `/tentang-kami/sambutan-kepala-sekolah`

Padanan: `/meet-us/our-people/from-the-president` (terverifikasi; halaman tipis, tanpa heading terdeteksi di teks).

Seksi berurutan:

1. Paragraf pembuka (visi strategis kepala sekolah).
2. Daftar poin 4 sampai 6 pencapaian atau rencana SMK, tiap poin menyebut program dan tahun (contoh pola: renovasi fasilitas, pengembangan guru, program magang, kerja sama industri). Poin memakai data asli yang dikonfirmasi pemilik.
3. Tanda tangan nama kepala sekolah (Ismaun, S.Sos.S.Pd.M.Pd).

Kriteria selesai: daftar poin memakai program dan tahun asli.

#### 5.6.4 `/tentang-kami/fasilitas` (fasilitas)

Padanan: `/meet-us/our-place` (terverifikasi; peta interaktif plus legenda plus 39 titik lokasi).

Seksi berurutan:

1. H2 "Tempat Komunitas Tinggal": paragraf pengantar (menjelajah fasilitas kampus).
2. Peta atau denah kampus sederhana (gambar denah; peta interaktif penuh seperti Shady Side berlebihan untuk satu kampus SMK; bila denah belum ada, pakai grid kartu fasilitas langsung dan tandai denah sebagai aset yang harus dibuat).
3. H2 "Daftar Fasilitas": 8 fasilitas SMK, masing-masing foto plus nama plus deskripsi 1 sampai 2 kalimat: Gedung Sekolah Representatif, Laboratorium Komputer (TKJ), Bengkel Otomotif (TKRO), Workshop Ketenagalistrikan (TPTL), Laboratorium Akuntansi, Masjid dan Sarana Ibadah, Perpustakaan, Area Parkir Luas.
4. Tiap fasilitas memakai foto sendiri.

Kriteria selesai: 8 fasilitas lengkap dengan foto dan deskripsi; tidak ada peta interaktif yang meniru 39 titik Shady Side.

### 5.7 Kelompok berita dan agenda

#### 5.7.1 `/berita` (indeks berita)

Padanan: `/academy-news` (terverifikasi langsung 26 Nov 2026).

Seksi berurutan:

1. H1 "Berita SMK Al Munawwarah".
2. Toggle Berita dan Agenda (sama seperti di beranda; toggle memakai tab, bukan dua halaman terpisah).
3. Grid kartu berita (pola kartu: gambar, tanggal, teaser 1 kalimat, tautan "Baca Selengkapnya"). Judul artikel tampil jelas sebagai heading kartu (di Shady Side judul tidak tampil sebagai heading di indeks; SMK memperbaiki ini demi keterbacaan). Urutan kronologis menurun. Jumlah kartu mengikuti jumlah artikel yang ada (saat ini 2 berita). Bila artikel bertambah, grid bertambah; pola 15 kartu per halaman Shady Side dipakai sebagai batas atas per halaman.
4. H4 "Cari Berita" di bawah grid plus kolom pencarian (pencarian sisi klien atas judul dan teaser).
5. Agenda tampil di tab kedua dengan pola kartu yang sama (tanggal, judul, deskripsi 1 kalimat).

Kriteria selesai: judul kartu tampil sebagai heading; pencarian berfungsi atas konten yang ada; tidak ada kartu berita palsu.

#### 5.7.2 `/berita/<slug>` (template artikel)

Padanan: `/academy-news/post/~board/academy-news/post/<slug>` (terverifikasi langsung 26 Nov 2026, contoh artikel 20 Nov 2026).

Seksi berurutan:

1. H1 judul artikel plus tanggal ("20 Nov 2026" memakai format Indonesia).
2. Foto utama artikel.
3. Paragraf pembuka (lead) 1 sampai 2 kalimat.
4. Isi artikel (paragraf). Galeri foto inline bila ada (artikel contoh Shady Side memakai 14 foto inline; SMK memakai foto yang tersedia saja).
5. H4 "Berita Terbaru": 3 kartu berita lain (gambar, judul, tanggal, teaser, tautan).
6. Tautan "Kembali ke Berita".
7. Catatan: artikel SMK di situs lama memakai formulir komentar. Di v1 formulir komentar tidak dibangun (tidak ada backend). Bila pemilik meminta komentar nanti, diputuskan terpisah.

Kriteria selesai: 2 artikel awal (Long March; Pemilihan Ketua OSIS) memakai template ini dengan isi penuh dari arsip; tiap artikel punya foto sendiri.

#### 5.7.3 `/kalender` dan `/agenda`

Padanan: `/calendar` (terverifikasi; daftar kronologis tanggal plus nama acara plus label "sepanjang hari").

Seksi berurutan:

1. H1 "Kalender" atau "Agenda Sekolah".
2. Daftar kronologis acara (tanggal, nama acara, keterangan singkat, label "sepanjang hari" bila berlaku). Data dari agenda asli SMK dan kalender akademik yang dikonfirmasi pemilik. Agenda lama bertanggal Januari 2026 tidak boleh tampil sebagai agenda mendatang; tampilkan sebagai arsip bila perlu, dengan label tanggal yang benar.
3. Bila tidak ada acara pada bulan berjalan, tampilkan pesan "Tidak ada acara untuk bulan ini" (pola Shady Side).

Kriteria selesai: daftar memakai tanggal asli; tidak ada agenda kedaluwarsa yang tampil sebagai agenda mendatang.

### 5.8 Kelompok alumni

Padanan: `/alumni` dan sub-halamannya (terverifikasi sebagian; 7 dari 16 halaman kelompok ini gagal dimuat di sesi pekerja dan 5 di antaranya tidak terverifikasi ulang, lihat bagian 13).

#### 5.8.1 `/alumni` (hub alumni)

Seksi berurutan:

1. H1 "Portal Alumni".
2. H2 "Selamat Datang, Alumni SMK Al Munawwarah!": paragraf pembuka (peran pengelola alumni, kenangan, ikatan, koneksi dengan guru dan teman seangkatan).
3. Paragraf layanan: majalah atau buletin alumni (bila ada), acara alumni, reuni, relawan, kirim kabar alumni. Hanya layanan yang benar-benar ada yang ditulis; yang belum ada ditulis sebagai rencana dan ditandai.
4. Tiga hub kartu (H3): "Terlibat", "Terhubung", "Semangat Sekolah". Tiap kartu menaut ke sub-halaman terkait.

Kriteria selesai: hub hanya menaut ke sub-halaman yang dibuat; layanan yang belum ada ditandai sebagai rencana, bukan sebagai layanan berjalan.

#### 5.8.2 `/alumni/dewan`, `/alumni/relawan`, `/alumni/acara`, `/alumni/kabar`

Pola tiap sub-halaman mengikuti padanan Shady Side (dewan: misi plus daftar pengurus per periode plus anggota siswa plus kontak staf plus formulir minat; relawan: daftar peluang H4 plus paragraf; acara: daftar acara mendatang yang boleh kosong; kabar: arsip per tahun plus CTA kirim kabar). Semua sub-halaman ini dibuat sebagai kerangka di v1. Isi lengkap menunggu ikatan alumni dibentuk dan konten dikumpulkan pemilik. Jangan mengarang nama pengurus, acara, atau kabar alumni.

#### 5.8.3 Pola kisah alumni

Padanan: `/forever-ssa` (terverifikasi langsung 26 Nov 2026; `/forever-ssa/blue-gold-legacy` adalah alias halaman yang sama). Pola yang diadopsi: video hero plus manifesto semangat plus grid 8 kartu kisah alumni (foto, tanggal, nama dan tahun lulus, ringkasan 1 kalimat, tautan). Maskot dan perayaan maskot Shady Side tidak punya padanan dan tidak diadopsi. Kisah alumni hanya dibuat bila ada alumni dan cerita asli yang dikonfirmasi. Bila belum ada, pola ini dicatat di sini dan halamannya tidak dibuat.

### 5.9 Halaman utilitas

#### 5.9.1 `/kontak`

Padanan: `/contact-us` (terverifikasi; direktori kontak 4 kampus plus departemen; tidak ada formulir kontak di halaman itu).

Seksi berurutan:

1. H1 "Hubungi Kami".
2. Blok alamat kampus: Jl. Kutilang No. 1 Slarang, Kec. Kesugihan, Kab. Cilacap, Jawa Tengah; telepon (0282) 5263015; email smkalmunawwarahclp@gmail.com.
3. Blok kontak per bagian (nama, jabatan, email, telepon): Tata Usaha, Admin SPMB 1, Admin SPMB 2 (nomor WA yang sudah diperbaiki). Data memakai data footer yang sudah ada.
4. Peta Google Maps tertanam.
5. Tidak ada formulir kontak di v1 (Shady Side juga tidak menampilkan formulir di halaman ini). Bila pemilik meminta formulir, diputuskan terpisah.

#### 5.9.2 `/peta-situs`

Padanan: `/site-map` (terverifikasi sebagian; daftar tautan tidak terekspos di teks, hanya kerangka navigasi).

Seksi: H1 "Peta Situs" plus daftar tautan berkelompok (navigasi utama plus utilitas), 2 kolom pada lebar 600px ke atas. Daftar memakai URL kanonis pada bagian 4.

#### 5.9.3 `/kebijakan-privasi`

Padanan: `/privacy-policy` (terverifikasi; 5 paragraf statis).

Seksi: H1 "Kebijakan Privasi" plus 5 paragraf (data yang diteruskan browser, data formulir hanya dipakai internal dan tidak dijual, tautan ke situs lain, enkripsi data sensitif, perlindungan konten). Sesuaikan dengan SMK: tanpa bagian kartu kredit bila tidak relevan; tambahkan soal data formulir SPMB dan kontak. Tanpa formulir, tanpa CTA.

#### 5.9.4 `/pencarian`

Padanan: `/search-results` (terverifikasi; halaman kosong tanpa query, overlay pencarian dengan tombol tutup, navigasi mobile).

Seksi: H1 "Hasil Pencarian" plus kolom pencarian plus daftar hasil (judul halaman, potongan teks, tautan). Pencarian berjalan sisi klien atas judul dan teaser halaman yang sudah dibangun. Bila query kosong, tampilkan pesan "Masukkan kata kunci pencarian".

---

## 6. Spesifikasi template (dipakai ulang di banyak halaman)

### 6.1 Template kartu berita

Dipakai di: beranda (toggle Berita), `/akademik` (Belajar dalam Aksi), `/akademik/cara-bergerak` (berita olahraga), `/kehidupan-siswa/kegiatan` (feed kegiatan), `/kehidupan-siswa/olahraga` (feed olahraga), `/berita` (indeks), `/tentang-kami/guru` (berita guru), artikel (Berita Terbaru).

Struktur kartu (berurutan dari atas ke bawah): gambar (rasio dan ukuran responsif, lihat design.md bagian 8), tanggal (format "20 Nov 2026"), judul sebagai heading kartu, teaser 1 kalimat, tautan "Baca Selengkapnya". Di indeks Shady Side judul tidak tampil sebagai heading; SMK memakai heading demi keterbacaan. Gambar memakai srcset responsif (lebar 256, 512, 800, 1200, 1600, 2200) mengikuti pola Shady Side.

### 6.2 Template kartu profil orang

Dipakai di: `/tentang-kami/guru`, `/kehidupan-siswa/olahraga` (tim di balik tim).

Struktur kartu: foto potret, nama (H3), jabatan, divisi atau bidang (bila relevan), tag departemen (bila relevan). Urutan alfabetis hanya untuk daftar panjang; untuk 3 guru SMK urutan mengikuti jabatan (Kepala Sekolah, Waka Kurikulum, Operator).

### 6.3 Template kartu tombol-gambar

Dipakai di: `/spmb` (4 kartu langkah), `/spmb/masa-depan` (kartu jurusan), `/kehidupan-siswa` (kartu navigasi), `/alumni` (3 hub).

Struktur kartu: gambar, kata kerja atau judul (H2 atau H3), deskripsi 1 kalimat, tautan "Baca Selengkapnya" atau CTA bernama. Kartu adalah satu tautan besar yang bisa diklik seluruhnya.

### 6.4 Template Quick Facts (statistik)

Dipakai di: beranda, `/tentang-kami`, `/kehidupan-siswa/olahraga`, `/jurusan` (statistik mini per jurusan), `/tentang-kami/guru` (bila ada).

Struktur: angka besar (H4) plus label kecil (H6). Angka berjalan dari 0 ke nilai akhir saat masuk viewport, kecuali bila pengguna mengatur `prefers-reduced-motion` (langsung tampil nilai akhir). Angka harus angka asli sekolah.

### 6.5 Template FAQ akordeon

Dipakai di: `/spmb` (FAQ SPMB), halaman donasi (tidak dibuat di v1, pola dicatat).

Struktur: elemen `details` per pertanyaan, `summary` berisi pertanyaan, isi berisi jawaban. Tidak memakai JavaScript untuk buka tutup. Jawaban singkat dan faktual.

### 6.6 Template testimoni

Dipakai di: `/akademik/cara-bergerak`, `/kehidupan-siswa`, `/kehidupan-siswa/wali-murid`, `/spmb/masa-depan`.

Struktur: `blockquote` berisi kutipan, foto kecil bila ada, nama, peran (contoh: "Wali Murid, Kelas XI TKJ" atau "Kepala Sekolah"). Nama dan peran harus asli.

### 6.7 Template daftar fasilitas dan titik lokasi

Dipakai di: `/tentang-kami/fasilitas`.

Struktur per item: foto, nama lokasi (teks biasa atau heading kecil), deskripsi 1 sampai 2 kalimat (sering menyebut tahun renovasi atau fungsi). Tanpa peta interaktif penuh di v1; peta atau denah sederhana di atas daftar bila asetnya ada.

### 6.8 Template timeline harian

Dipakai di: `/kehidupan-siswa/kegiatan` (pola "Sehari di SMK", diadopsi dari pola boarding Shady Side).

Struktur: daftar berwaktu (12 entri contoh pola: bangun, sarapan, apel pagi, praktik jurusan, istirahat, ekstrakurikuler, pulang), diselingi 2 testimoni siswa (blockquote plus nama plus kelas). Jam dan kegiatan memakai jadwal asli SMK.

---

## 7. Komponen global

Komponen ini tampil di semua halaman, kecuali dinyatakan lain. Spesifikasi visual rinci ada di design.md.

### 7.1 Navigasi utama

Pola Shady Side (terverifikasi dari main.css): satu elemen `<nav>` untuk semua ukuran layar. Di desktop (lebar 1000px ke atas) nav tampil sebagai baris: tautan kiri (Kenali Kami, Jelajahi SPMB, Berpikir Luas), lambang sekolah di tengah, tautan kanan (Hidup di Sini, Kabar Sekolah), lalu tombol "Daftar SPMB". Di layar sempit (di bawah 1000px) nav tampil sebagai baris kompak: lambang di kiri, tombol hamburger di kanan; menu terbuka penuh layar dengan tautan bertumpuk (margin bawah 32px antar item), sub-item berindent.

Ketentuan: tautan halaman aktif memakai `aria-current="page"`. Dropdown sub-menu tampil saat hover atau fokus, latar putih, bayangan lembut, garis atas 1px warna latar. Tautan memakai Geologica 700 kapital 0.875rem. Hover menggeser teks dan menampilkan sorot amber 40%. Logo: 31x30px di mobile, 51x50px di desktop.

### 7.2 Footer

Pola Shady Side (terverifikasi dari main.css dan desain ketiga): pita terang di atas footer; lambang besar di tengah atas; 4 kolom kontak: Kampus Utama (alamat lengkap, telepon, email), Admin SPMB 1 (WA, tautan diperbaiki), Admin SPMB 2 (WA, tautan diperbaiki), Tata Usaha. Antar kolom ada pemisah vertikal 1px warna primer. Judul kolom memakai Fraunces 700 primer dengan garis sorot amber. Baris tautan dan ikon kontak di bawah kolom. Pernyataan penerimaan siswa memakai serif miring di tengah. Baris bawah: tautan (Peta Situs, Kebijakan Privasi, Kontak) dan hak cipta.

Isi kontak memakai data asli: Jl. Kutilang No. 1 Slarang, Kesugihan, Kab. Cilacap; (0282) 5263015; smkalmunawwarahclp@gmail.com; Facebook https://facebook.com/smkalmunawwarahcilacap. Dua ikon media sosial lain di footer situs lama tujuannya belum diketahui; jangan tampilkan tautan yang tujuannya tidak diketahui. Tampilkan hanya Facebook sampai pemilik mengonfirmasi tautan lainnya.

### 7.3 Preloader

Spesifikasi gerak ada di design.md bagian 6.1. Preloader tampil di semua halaman dengan durasi maksimal 2 detik, lalu hilang. Bila `prefers-reduced-motion` aktif, preloader dilewati.

### 7.4 Pencarian

Ikon pencarian di header membuka overlay pencarian (pola Shady Side: overlay dengan kolom pencarian plus tombol tutup). Hasil tampil di `/pencarian`. Pencarian berjalan sisi klien atas judul dan teaser halaman yang sudah dibangun (bukan backend). Bila query kosong, tampilkan pesan "Masukkan kata kunci pencarian".

### 7.5 Peta situs

Halaman `/peta-situs` (lihat bagian 5.9.2) memakai daftar tautan berkelompok, 2 kolom pada lebar 600px ke atas.

### 7.6 Tombol dan CTA

Dua gaya tombol: primer (latar hijau sekunder `#177245`, teks putih) dan sekunder (garis tepi primer, teks primer). Gaya visual rinci ada di design.md bagian 5.4. Tombol utama SPMB selalu bertuliskan "Daftar SPMB" dan menaut ke Google Form pendaftaran.

---

## 8. Konten dan aset

### 8.1 Sumber konten (sudah ada)

- Arsip konten SMK 24 Nov 2026: `~/workspace/user/files/smk-al-munawwarah/scrape-2026-11-24/ARSIP-KONTEN.md` (4 jurusan, SPMB, 3 guru, 2 berita, 2 agenda, kontak, visi-misi, 8 fasilitas, klaim beranda).
- Arsip inspek Shady Side 26 Nov 2026: `~/workspace/user/files/smk-al-munawwarah/scrape-2026-11-26-shady-side/ARSIP-REFERENSI-SHADY-SIDE.md` (8 halaman: beranda, explore-admission, think-expansively, belong-here, meet-us, academics, academy-news, alumni).
- Stylesheet tema Shady Side: `https://www.shadysideacademy.org/uploaded/themes/default_24/main.css` (6.681 baris, dibaca langsung 26 Nov 2026).
- Desain ketiga yang sudah disetujui sebagian: artifact `desain-smk-al-munawwarah-shady-side` (hero, nav, footer, palet Hijau Hutan dan Amber sudah diterapkan di dalamnya).

### 8.2 Konten baru yang dibutuhkan (dari pemilik atau sekolah)

Konten berikut belum ada dan harus disediakan pemilik sebelum halaman terkait dianggap selesai. Agent tidak mengarang isinya:

1. Biaya SPMB dan biaya sekolah (angka, komponen, rencana pembayaran, bantuan atau beasiswa).
2. Tahun ajaran SPMB yang benar (situs lama menulis 2024/2025 di isi halaman dan 2027/2028 di pop-up).
3. Tenggat pendaftaran dan pengumuman (tanggal asli).
4. Jumlah guru resmi dan jumlah siswa resmi (klaim "100+ Guru Terbaik" tidak boleh dipakai; hanya 3 profil guru yang terverifikasi).
5. Data olahraga SMK (cabang, tim, jadwal, pelatih, prestasi).
6. Data alumni (pengurus, acara, kabar, kisah alumni).
7. Data paguyuban wali murid (struktur, kegiatan).
8. Jadwal harian siswa ("Sehari di SMK").
9. Foto asli tiap berita (2 berita saat ini berbagi satu thumbnail di situs lama).
10. Foto praktik tiap jurusan, foto kampus, foto kegiatan, dan video profil (bila ada).

### 8.3 Foto dan media

- Foto memakai aset SMK sendiri. Jangan memakai foto, logo, atau teks asli Shady Side.
- Foto praktik SMK di hero dan kartu jurusan: foto praktik asli tiap jurusan (TKJ di lab komputer, TKRO di bengkel, AKL di lab akuntansi, TPTL di workshop ketenagalistrikan).
- Foto guru: 3 foto profil asli (Ismaun, Fitriani, Wanto). Nama lengkap Fitriani dari URL avatar situs lama: Fitri Nurhidayati. Konfirmasi ejaan nama lengkap sebelum dipakai.
- Foto kegiatan: Long March, Pemilihan Ketua OSIS, dan kegiatan praktik lainnya.
- Video profil: bila ada, dipakai di hero (badge "TONTON VIDEO PROFIL"). Bila belum ada, badge diganti "LIHAT KEGIATAN".
- Gambar responsif: srcset lebar 256, 512, 800, 1200, 1600, 2200 mengikuti pola Shady Side.
- Atribut `alt` wajib di semua gambar yang bermakna; gambar dekoratif memakai `alt=""`.

### 8.4 Inkonsistensi situs lama yang harus diperbaiki (bukan diulang)

Ditemukan di arsip konten SMK 24 Nov 2026 dan wajib diperbaiki di situs baru:

1. Tautan WA Admin rusak (URL relatif `wa.me/...` tanpa `https://` sehingga 404). Perbaiki ke `https://wa.me/6281393162882` (Admin 1 dan 2) dan `https://wa.me/6281802871244` (Admin 3).
2. Admin 1 dan 2 menaut ke nomor yang sama (+6281393162882). Bila itu benar, tampilkan satu nomor saja; bila salah satu nomor berbeda, perbaiki sesuai data asli.
3. Tahun SPMB bertentangan: 2024/2025 (isi halaman) vs 2027/2028 (pop-up). Pakai tahun ajaran berjalan yang dikonfirmasi pemilik.
4. Dua berita berbagi satu thumbnail. Tiap artikel wajib memakai foto sendiri.
5. Ejaan "LKS ITNSA" vs "LKS ITNA" bertentangan. Pakai ejaan yang benar sesuai nama lomba.
6. Agenda bertanggal Januari 2026 tampil sebagai agenda mendatang padahal kalender saat itu sudah November 2026. Agenda kedaluwarsa tidak boleh tampil sebagai agenda mendatang.
7. "Sekertaris" adalah salah eja; yang benar "Sekretaris".
8. Klaim "100+ Guru Terbaik" tidak cocok dengan 3 profil guru yang tampil. Jangan ulangi klaim ini sampai jumlah guru dikonfirmasi.
9. Tujuan tombol "Daftar PPDB Sekarang" belum diketahui; di situs baru tombol itu menaut ke Google Form pendaftaran (URL terverifikasi di arsip).
10. Dua ikon media sosial di footer situs lama tujuannya belum diketahui. Jangan tampilkan tautan yang tujuannya tidak diketahui.

---

## 9. Teknis

### 9.1 Stack dan portabilitas

- Situs dibangun sebagai situs statis (HTML, CSS, JavaScript) di VS Code, mengikuti pola desain ketiga yang sudah ada (artifact `desain-smk-al-munawwarah-shady-side`).
- Target akhir: implementasi di WordPress. Struktur harus mudah dipindah: tiap halaman memakai satu template yang jelas, komponen memakai nama kelas yang konsisten, konten memakai data yang terpisah dari markup sebisa mungkin (daftar berita, agenda, FAQ, dan Quick Facts memakai pola yang bisa diubah menjadi post type atau custom field WordPress).
- Tanpa backend, tanpa database, tanpa framework JavaScript berat. JavaScript hanya untuk: toggle tab Berita dan Agenda, animasi angka Quick Facts, dan pencarian sisi klien.
- Font dari Google Fonts (Anton, Geologica, Fraunces). Bila font gagal dimuat, fallback harus tetap menjaga layout (lihat keputusan terbuka bagian 11.1).

### 9.2 Struktur folder (usulan)

```
smk-al-munawwarah/
  index.html
  spmb/
    index.html
    alur.html
    biaya.html
    kunjungan.html
    acara.html
    masa-depan.html
  akademik/
    index.html
    cara-belajar.html
    cara-bertumbuh.html
    cara-bergerak.html
    pengalaman-khas.html
  jurusan/
    index.html
    tkj.html
    tkro.html
    akl.html
    tptl.html
  kehidupan-siswa/
    index.html
    kegiatan.html
    wali-murid.html
    olahraga/
      index.html
      jadwal.html
      pelatihan.html
  tentang-kami/
    index.html
    guru.html
    sambutan-kepala-sekolah.html
    fasilitas.html
  berita/
    index.html
    <slug>.html
  agenda.html
  kalender.html
  alumni/
    index.html
    dewan.html
    relawan.html
    acara.html
    kabar.html
  kontak.html
  peta-situs.html
  kebijakan-privasi.html
  pencarian.html
  assets/
    css/
    js/
    img/
    video/
```

Nama file boleh disesuaikan dengan konvensi WordPress nanti, asal URL kanonis pada bagian 4 tetap dipakai.

### 9.3 Aturan teknis yang berlaku (modern-web-guidance)

- Satu elemen `<nav>` untuk semua ukuran layar, plus `aria-current="page"` pada tautan halaman aktif.
- Ukuran font memakai `clamp()` dengan nilai maks tidak lebih dari 2,5 kali nilai min.
- Kontras teks minimal 4,5:1 (teks besar dan ikon 3:1).
- Tint dan warna turunan memakai `color-mix()` in oklab.
- `text-wrap: balance` untuk judul, `text-wrap: pretty` untuk paragraf.
- Animasi hanya memakai `opacity` dan `transform`.
- Hormati `prefers-reduced-motion` (preloader dilewati, animasi angka langsung tampil nilai akhir, animasi putar badge dimatikan).
- Tanpa modal pemblokir saat halaman dimuat.
- FAQ memakai elemen `details`.
- Rasio kontras palet SMK yang sudah dihitung (WCAG, 25 Nov 2026): putih di primer 12,50:1; putih di sekunder 5,95:1; primer di latar 11,59:1; netral di latar 4,94:1; primer di aksen 5,56:1; putih di aksen 2,25:1 (gagal, teks di atas amber wajib gelap); putih di netral 5,32:1.

---

## 10. Kriteria penerimaan (keseluruhan)

Situs dianggap selesai bila semua poin berikut terpenuhi:

1. Semua halaman pada bagian 4 ada dan bisa dibuka, memakai URL kanonis, dan memakai alias tidak ada yang hidup (alias lama dialihkan 301).
2. Navigasi utama, footer, dan preloader tampil di semua halaman.
3. Semua tautan internal menaut ke halaman yang ada (tidak ada tautan mati). Tautan WA memakai `https://wa.me/...` dan teruji.
4. Semua gambar memakai aset SMK sendiri dan memiliki `alt` yang bermakna; tidak ada gambar Shady Side.
5. Tidak ada angka, nama, tanggal, atau prestasi yang dikarang; semua konten berasal dari arsip SMK atau dari pemilik.
6. Tidak ada em dash di teks halaman (perintah pemilik 5 Nov 2026).
7. Kontras teks lolos 4,5:1 di semua kombinasi warna yang dipakai; teks di atas amber memakai teks gelap.
8. Layout tidak overflow horizontal di lebar 390px dan 1440px; headline hero dan badge tampil benar (lihat keputusan terbuka bagian 11.1).
9. Toggle Berita dan Agenda berfungsi; FAQ memakai `details` dan bisa dibuka tutup; pencarian sisi klien berfungsi.
10. `prefers-reduced-motion` dihormati (preloader dilewati, angka langsung tampil, badge tidak berputar).
11. Halaman lolos pemeriksaan aksesibilitas dasar: satu H1 per halaman, `aria-current="page"` pada nav aktif, `alt` gambar bermakna, fokus keyboard terlihat.

---

## 11. Keputusan

### 11.1 Ukuran headline hero

Bukti audit 26 Nov 2026: headline "AMBIL LANGKAHMU" pecah dua baris di desktop 1440px saat Google Fonts gagal dimuat di sandbox audit (font fallback lebih lebar dari Anton). CSS-nya `clamp(3.4rem, 12.6vw, 12.5rem)` sama dengan 181px di 1440px. Bukti tambahan dari inspek: hero Shady Side sendiri memakai 10rem tetap (160px), bukan clamp dengan maks 12.5rem.

**DIPUTUSKAN 27 Nov 2026 oleh pemilik: dibuat mirip Shady Side, headline memakai 10rem tetap (160px) seperti aslinya, menggantikan `clamp(3.4rem, 12.6vw, 12.5rem)`.** Berlaku untuk desain, build lokal, dan demo Lovable. Audit ulang sesudah perubahan untuk memastikan headline muat satu baris di 1440px dengan Anton termuat.

### 11.2 Halaman `/kontak` terpisah vs kontak tetap di footer dan peta beranda

Apakah halaman `/kontak` dibuat terpisah, atau kontak cukup di footer dan peta beranda? PRD ini memakai halaman terpisah sebagai asumsi (bagian 5.9.1). Bila pemilik memilih tanpa halaman terpisah, hapus `/kontak` dari IA dan pastikan footer plus peta beranda memuat semua kontak.

**DIPUTUSKAN 30 Nov 2026 oleh pemilik: kontak cukup di footer, tanpa halaman `/kontak` terpisah.**

### 11.3 Konten alumni

Konten alumni (dewan, relawan, kabar, cerita) menunggu konten nyata. Kerangka boleh dibuat, isi menunggu pemilik. Bila ikatan alumni belum dibentuk, sub-halaman alumni boleh ditunda dan hanya hub `/alumni` yang dibuat sebagai teaser.

**DIPUTUSKAN 30 Nov 2026 oleh pemilik: alumni tidak dibuat.**

### 11.4 Konten olahraga SMK

Cabang olahraga, tim, jadwal, dan pelatih belum terdokumentasi. Butuh data asli dari sekolah sebelum halaman `/kehidupan-siswa/olahraga` dan sub-halamannya dianggap selesai.

**DIPUTUSKAN 30 Nov 2026 oleh pemilik: olahraga tidak dibuat.**

### 11.5 Statistik mini per jurusan

Jumlah siswa per jurusan dan fasilitas terkait bila datanya ada; bila tidak ada, cukup narasi plus 1 sampai 2 angka yang terverifikasi.

Jalan aman (PRD-AGY-Build.md): TIDAK dibuat, hanya Quick Facts yang terverifikasi. Menunggu konfirmasi pemilik bila ingin diubah.

### 11.6 Tahun ajaran SPMB dan foto berita

Tahun ajaran SPMB yang benar (2024/2025 vs 2027/2028 di situs lama) dan foto asli tiap berita (saat ini 2 berita berbagi 1 thumbnail).

**DIPUTUSKAN 30 Nov 2026 oleh pemilik: tahun ajaran SPMB 2027/2028; foto berita pakai ilustrasi dulu.**

---

## 12. Hal yang tidak terverifikasi

Daftar ini mencatat batas inspek. Agent di VS Code tidak boleh menganggap daftar ini sebagai fakta yang sudah pasti.

### 12.1 Halaman yang gagal dimuat (5 URL)

1. `/alumni/connect/giving-to-ssa` (gagal dimuat di sesi pekerja).
2. `/forever-ssa/campus-master-plan` (gagal dimuat di sesi pekerja).
3. `/give-now` (403 saat fetch teks; kemungkinan proteksi bot atau pengalihan ke platform donasi; bukan bukti halaman tidak ada). Jangan ulangi fetch ke URL ini tanpa alasan.
4. `/fuelthejourney` (gagal dimuat di sesi pekerja).
5. `/athletics-schedules` (gagal dimuat di sesi pekerja; kemungkinan widget jadwal pihak ketiga, teks pun mungkin kosong).

Dampak: pola donasi dan master plan kampus Shady Side tidak terdokumentasi dari halaman-halaman ini. Pola donasi yang ada di PRD berasal dari `/forever-ssa/giving-ssa` yang berhasil diverifikasi langsung.

### 12.2 Konten dinamis yang tidak tertangkap di teks

1. Daftar acara di `/explore-admission/events` (dimuat dinamis).
2. Isi widget "Coming Up This Week" di hub Athletics.
3. Daftar tim di `/teams` (hanya kerangka yang tertangkap).
4. Detail langkah di `/admission-process` (kemungkinan widget interaktif).
5. Jawaban FAQ donasi di `/forever-ssa/giving-ssa` (akordeon tertutup, isi tidak tampil).
6. Isi daftar tahun di `/class-notes` (filter tampil, isi tidak tampil).
7. Kolom search dan filter di `/directory` (tidak terlihat di teks).
8. Kotak "Search News" di `/alumni-news` dan `/fundraising-news` (tidak ada di fetch langsung, berbeda dengan `/academy-news` yang menampilkannya).
9. Foto dan hero di `/from-the-president` dan `/our-schools` (tidak ada gambar di teks).

Dampak: spesifikasi untuk bagian-bagian ini memakai kerangka umum dan pola yang terlihat, bukan isi aslinya. Verifikasi visual (browser live) disarankan sebelum halaman terkait dijadikan patokan akhir.

### 12.3 Halaman tipis yang perlu verifikasi visual

1. `/how-we-learn` (26 baris teks saja).
2. Halaman jenjang bawah, menengah, dan atas di `/belong-here/student-life/*` (14 sampai 22 baris teks).
3. `/visit` (39 baris teks).
4. `/explore-admission/events` (17 baris teks).
5. `/from-the-president` (tanpa heading terdeteksi di teks).

Kemungkinan besar sebagian konten halaman-halaman ini dimuat via JavaScript dan tidak tertangkap oleh fetch teks.

### 12.4 Hal yang tidak terlihat dari teks halaman

1. Perilaku layar sempit dan animasi tidak terlihat dari teks halaman mana pun. Yang tercatat di design.md berasal dari main.css (breakpoint, transisi, keyframes), bukan dari pengamatan visual. **Perilaku layar sempit kini TERAMATI 27 Nov 2026 (emulator HP ~390px), lihat arsip referensi bagian 7:** hero 2 baris, hamburger kotak emas, kartu jenjang bertumpuk dibuka dengan ketuk, korsel + 3 tile, panel News/Social layar penuh, footer satu kolom; tidak ada overflow horizontal. Animasi/durasi/easing tetap belum teramati.
2. Pendefinisi variabel warna (`:root`) tidak ditemukan di main.css; nilai fallback dipakai sebagai sumber kebenaran.
3. Garis sinar (sunburst) hero tidak ada di CSS; kemungkinan SVG atau gambar.
4. Inkonsistensi kapitalisasi judul di Shady Side (contoh: "joyful and intentional", "solving real-world problems", "exploring Connecting pathways") dicatat sebagai hal yang tidak boleh ditiru, bukan sebagai pola.

---

## 13. Sumber dan bukti inspek

- Inspek total dilakukan 26 Nov 2026 oleh 6 pekerja subagent paralel plus verifikasi langsung oleh koordinator.
- Daftar tugas: 65 URL (64 dari sitemap plus `/explore-admission/tuition` yang ditemukan saat kerja).
- Hasil: 60 URL berhasil dimuat isinya; 5 gagal (lihat bagian 12.1). Setelah alias digabung: 54 halaman berbeda, 49 terverifikasi isinya.
- `/teams` dan `/belong-here/athletics/schedules-scores` hanya mengembalikan kerangka (konten dimuat via JavaScript).
- Arsip scrape 8 halaman (26 Nov 2026): `~/workspace/user/files/smk-al-munawwarah/scrape-2026-11-26-shady-side/ARSIP-REFERENSI-SHADY-SIDE.md`.
- Arsip konten SMK (24 Nov 2026): `~/workspace/user/files/smk-al-munawwarah/scrape-2026-11-24/ARSIP-KONTEN.md`.
- Stylesheet tema: `https://www.shadysideacademy.org/uploaded/themes/default_24/main.css` (6.681 baris, dibaca langsung 26 Nov 2026).
- Sitemap Shady Side: `https://www.shadysideacademy.org/fs/pages/sitemap`.
- Situs Shady Side: `https://www.shadysideacademy.org`.
- Situs SMK Al Munawwarah: `https://smkalmunawwarah.sch.id`.

---

*Dokumen ini ditulis 26 Nov 2026 dari inspek total website Shady Side Academy. Keputusan yang dikunci ada di bagian 2. Keputusan terbuka ada di bagian 11. Hal yang tidak terverifikasi ada di bagian 12.*
