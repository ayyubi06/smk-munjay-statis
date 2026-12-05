/**
 * Data Konten Terverifikasi SMK Al Munawwarah (Fase 1 & Fase 2)
 * Sumber tunggal: scrape-2026-11-24/ARSIP-KONTEN.md & Keputusan Pemilik 30 Nov 2026 (PRD.md Bagian 11)
 * Struktur terpisah dari markup untuk kemudahan migrasi ke WordPress (Post Types / Custom Fields).
 */
window.SMK_DATA = {
  meta: {
    namaSekolah: "SMK Al Munawwarah",
    kota: "Cilacap, Jawa Tengah",
    tagline: "Mewujudkan Generasi Unggul dan Berakhlak Mulia",
    benangMerah: "Belajar yang Bergerak",
    tahunAjaranSpmb: "2027/2028",
    alamat: "Jl. Kutilang No. 1 Slarang, Kec. Kesugihan, Kab. Cilacap, Jawa Tengah",
    telepon: "(0282) 5263015",
    email: "smkalmunawwarahclp@gmail.com",
    facebook: "https://facebook.com/smkalmunawwarahcilacap",
    googleFormSpmb: "https://docs.google.com/forms/d/e/1FAIpQLSf4Uyq5TxrcWQ52YakmIfhNOGhwxOFDWi6KnddnX3sw2JpTtQ/viewform",
    waAdmin1: "https://wa.me/6281393162882",
    waAdmin2: "https://wa.me/6281393162882",
    waAdmin3: "https://wa.me/6281802871244"
  },

  quickFacts: [
    {
      id: "siswa",
      target: 1500,
      suffix: "+",
      displayDefault: "1.500+",
      label: "Siswa Aktif",
      detail: "Belajar lintas 4 program keahlian di kampus Kesugihan, Cilacap"
    },
    {
      id: "jurusan",
      target: 4,
      suffix: "",
      displayDefault: "4",
      label: "Program Keahlian",
      detail: "TKJ, TKRO, AKL, dan TPTL"
    },
    {
      id: "akreditasi",
      target: null,
      suffix: "",
      displayDefault: "B+",
      label: "Akreditasi Sekolah",
      detail: "Standar mutu pendidikan kejuruan nasional"
    },
    {
      id: "fasilitas",
      target: 8,
      suffix: "",
      displayDefault: "8",
      label: "Fasilitas Utama",
      detail: "Gedung, 4 lab dan bengkel praktik, masjid, perpustakaan, area parkir"
    }
  ],

  jurusan: [
    {
      kode: "TKJ",
      slug: "tkj",
      url: "/jurusan/tkj.html",
      kataKerja: "Rakit & Hubungkan",
      kataSifat: "Terhubung dan Adaptif",
      nama: "Teknik Komputer dan Jaringan",
      ringkasan: "Infrastruktur jaringan, administrasi server, keamanan siber, dan teknologi cloud.",
      deskripsi: "Program Keahlian Teknik Komputer Jaringan (TKJ) membekali siswa dengan keterampilan dalam merakit, menginstalasi, dan memperbaiki komputer serta jaringan komputer. Siswa juga diajarkan tentang administrasi server, keamanan jaringan, dan teknologi cloud computing.",
      fasilitas: "Laboratorium Komputer (TKJ)",
      materi: [
        "Perakitan Komputer",
        "Administrasi Sistem Jaringan",
        "Administrasi Infrastruktur Jaringan",
        "Teknologi Layanan Jaringan",
        "Produk Kreatif dan Kewirausahaan"
      ],
      prospek: "Lulusan Teknik Komputer dan Jaringan (TKJ) memiliki peluang berkarier sebagai teknisi jaringan dan komputer, administrator sistem dan server, staf dukungan TI (IT support), wirausaha layanan perangkat keras dan jaringan, maupun melanjutkan pendidikan tinggi di bidang informatika dan ilmu komputer (rincian prospek karir khusus mitra DU/DI menunggu konfirmasi sekolah).",
      gambar: "/assets/img/jurusan-tkj.svg",
      alt: "Ilustrasi kegiatan praktik siswa Teknik Komputer dan Jaringan di laboratorium komputer"
    },
    {
      kode: "TKRO",
      slug: "tkro",
      url: "/jurusan/tkro.html",
      kataKerja: "Rawat & Gerakkan",
      kataSifat: "Presisi dan Tangguh",
      nama: "Teknik Kendaraan Ringan Otomotif",
      ringkasan: "Perawatan mesin otomotif modern, sistem injeksi, kelistrikan bodi, dan chasis.",
      deskripsi: "Program Keahlian Teknik Kendaraan Ringan Otomotif (TKRO) fokus pada kompetensi perawatan dan perbaikan kendaraan ringan (mobil). Siswa akan mempelajari mesin bensin dan diesel, sistem kelistrikan bodi, chasis, dan sistem pemindah tenaga.",
      fasilitas: "Bengkel Otomotif (TKR)",
      materi: [
        "Pemeliharaan Mesin Kendaraan Ringan",
        "Pemeliharaan Sasis dan Pemindah Tenaga",
        "Pemeliharaan Kelistrikan Kendaraan Ringan",
        "Gambar Teknik Otomotif"
      ],
      prospek: "Lulusan Teknik Kendaraan Ringan Otomotif (TKRO) disiapkan untuk bekerja sebagai mekanik dan teknisi perawatan kendaraan ringan di bengkel resmi maupun industri otomotif, teknisi kelistrikan dan sasis mobil, wirausaha bengkel perawatan otomotif mandiri, atau melanjutkan studi di bidang teknik mesin dan otomotif (rincian prospek karir khusus mitra DU/DI menunggu konfirmasi sekolah).",
      gambar: "/assets/img/jurusan-tkro.svg",
      alt: "Ilustrasi kegiatan praktik siswa Teknik Kendaraan Ringan Otomotif di bengkel otomotif"
    },
    {
      kode: "AKL",
      slug: "akl",
      url: "/jurusan/akl.html",
      kataKerja: "Kelola & Hitung",
      kataSifat: "Teliti dan Akuntabel",
      nama: "Akuntansi dan Keuangan Lembaga",
      ringkasan: "Akuntansi digital, perpajakan, perbankan syariah, dan manajemen keuangan.",
      deskripsi: "Program Keahlian Akuntansi dan Keuangan Lembaga (AKL) menyiapkan siswa untuk menjadi tenaga akuntansi yang profesional. Materi meliputi akuntansi dasar, perbankan dasar, aplikasi pengolah angka (spreadsheet), dan akuntansi perusahaan jasa, dagang, dan manufaktur.",
      fasilitas: "Laboratorium Akuntansi",
      materi: [
        "Akuntansi Dasar",
        "Komputer Akuntansi (MYOB/Accurate)",
        "Administrasi Pajak",
        "Praktikum Akuntansi Perusahaan & Instansi"
      ],
      prospek: "Lulusan Akuntansi dan Keuangan Lembaga (AKL) siap berkarier sebagai staf pembukuan dan akuntansi perusahaan jasa, dagang, maupun manufaktur, operator komputer akuntansi (MYOB/Accurate), staf administrasi perpajakan dan keuangan lembaga/perbankan syariah, atau melanjutkan studi di bidang akuntansi dan ekonomi (rincian prospek karir khusus mitra DU/DI menunggu konfirmasi sekolah).",
      gambar: "/assets/img/jurusan-akl.svg",
      alt: "Ilustrasi kegiatan praktik siswa Akuntansi dan Keuangan Lembaga di laboratorium akuntansi"
    },
    {
      kode: "TPTL",
      slug: "tptl",
      url: "/jurusan/tptl.html",
      kataKerja: "Bangkitkan & Salurkan",
      kataSifat: "Inovatif dan Berkelanjutan",
      nama: "Teknik Pembangkit Tenaga Listrik",
      ringkasan: "Instalasi tenaga listrik, panel surya, operasional pembangkit, dan energi terbarukan.",
      deskripsi: "Program Keahlian Teknik Pembangkit Tenaga Listrik (TPTL) mempelajari tentang proses pembangkitan energi listrik, mulai dari sumber energi, konversi energi, hingga operasional mesin pembangkit. Jurusan ini sangat relevan dengan kebutuhan industri energi masa depan.",
      fasilitas: "Workshop Ketenagalistrikan (TPTL)",
      materi: [
        "Mesin Pembangkit Tenaga Listrik",
        "Instalasi Tenaga Listrik",
        "Kontrol Pembangkitan",
        "Perawatan Generator dan Transformator"
      ],
      prospek: "Lulusan Teknik Pembangkit Tenaga Listrik (TPTL) memiliki peluang berkarier sebagai teknisi operasional dan pemeliharaan mesin pembangkit, teknisi instalasi tenaga listrik dan panel surya, teknisi perawatan generator serta transformator di sektor industri energi, maupun melanjutkan pendidikan tinggi di bidang teknik elektro dan ketenagalistrikan (rincian prospek karir khusus mitra DU/DI menunggu konfirmasi sekolah).",
      gambar: "/assets/img/jurusan-tptl.svg",
      alt: "Ilustrasi kegiatan praktik siswa Teknik Pembangkit Tenaga Listrik di workshop ketenagalistrikan"
    }
  ],

  fasilitas: [
    {
      nama: "Gedung Sekolah Representatif",
      kategori: "Kampus Utama",
      deskripsi: "Gedung pembelajaran teori dan ruang administrasi yang nyaman serta kondusif bagi kegiatan akademik harian siswa kelas X hingga XII di Kesugihan, Cilacap.",
      gambar: "/assets/img/fasilitas-gedung.svg"
    },
    {
      nama: "Laboratorium Komputer (TKJ)",
      kategori: "Praktik Kejuruan",
      deskripsi: "Fasilitas praktik perakitan komputer, instalasi sistem operasi, administrasi sistem dan infrastruktur jaringan, keamanan siber, serta teknologi layanan jaringan.",
      gambar: "/assets/img/jurusan-tkj.svg"
    },
    {
      nama: "Bengkel Otomotif (TKR)",
      kategori: "Praktik Kejuruan",
      deskripsi: "Bengkel praktik dengan peralatan lengkap dan memadai untuk pemeliharaan mesin kendaraan ringan bensin dan diesel, sistem injeksi, sasis, pemindah tenaga, serta kelistrikan bodi.",
      gambar: "/assets/img/jurusan-tkro.svg"
    },
    {
      nama: "Workshop Ketenagalistrikan (TPTL)",
      kategori: "Praktik Kejuruan",
      deskripsi: "Ruang kerja praktik mesin pembangkit tenaga listrik, instalasi tenaga listrik, sistem kontrol pembangkitan, panel surya, serta perawatan generator dan transformator.",
      gambar: "/assets/img/jurusan-tptl.svg"
    },
    {
      nama: "Laboratorium Akuntansi",
      kategori: "Praktik Kejuruan",
      deskripsi: "Ruang praktikum akuntansi perusahaan jasa, dagang, dan manufaktur, aplikasi spreadsheet, administrasi perpajakan, serta pengoperasian perangkat lunak MYOB dan Accurate.",
      gambar: "/assets/img/jurusan-akl.svg"
    },
    {
      nama: "Masjid & Sarana Ibadah",
      kategori: "Pembinaan Karakter",
      deskripsi: "Pusat kegiatan ibadah berjamaah dan pembinaan karakter Islami bagi seluruh siswa, guru, dan staf guna mewujudkan generasi yang berakhlak mulia.",
      gambar: "/assets/img/fasilitas-masjid.svg"
    },
    {
      nama: "Perpustakaan",
      kategori: "Literasi & Referensi",
      deskripsi: "Ruang baca dan koleksi buku pelajaran umum maupun referensi kejuruan untuk mendukung budaya literasi dan ketekunan belajar peserta didik.",
      gambar: "/assets/img/fasilitas-perpustakaan.svg"
    },
    {
      nama: "Area Parkir Luas",
      kategori: "Sarana Penunjang",
      deskripsi: "Area parkir kendaraan yang luas, tertib, dan aman di lingkungan Kampus SMK Al Munawwarah Jl. Kutilang No. 1 Slarang, Kesugihan.",
      gambar: "/assets/img/fasilitas-parkir.svg"
    }
  ],

  guru: [
    {
      nomor: "01",
      nama: "Ismaun, S.Sos.S.Pd.M.Pd",
      jabatan: "Kepala Sekolah",
      peranSingkat: "Pimpinan SMK Al Munawwarah Cilacap",
      deskripsi: "Kepala Sekolah di SMK Al Munawwarah Cilacap yang memimpin penyelenggaraan pendidikan kejuruan berbasis kompetensi dan pembinaan karakter Islami.",
      gambar: "/assets/img/guru-ismaun.svg",
      alt: "Ilustrasi profil Ismaun, S.Sos.S.Pd.M.Pd, Kepala Sekolah SMK Al Munawwarah"
    },
    {
      nomor: "02",
      nama: "Fitriani, S.Pd",
      jabatan: "Waka Kurikulum",
      peranSingkat: "Perencanaan & Evaluasi Kurikulum",
      deskripsi: "Waka kurikulum yang bertanggung jawab dalam perencanaan, pelaksanaan, dan evaluasi kegiatan pembelajaran serta pengembangan kurikulum guna meningkatkan mutu pendidikan di sekolah.",
      gambar: "/assets/img/guru-fitriani.svg",
      alt: "Ilustrasi profil Fitriani, S.Pd, Waka Kurikulum SMK Al Munawwarah"
    },
    {
      nomor: "03",
      nama: "Wanto, S.Kom",
      jabatan: "Operator Sekolah",
      peranSingkat: "Sekretaris & Pengelola Data Siswa",
      deskripsi: "Sekretaris sekaligus operator sekolah yang mengurus pengelolaan dan administrasi seluruh data siswa di SMK Al Munawwarah.",
      gambar: "/assets/img/guru-wanto.svg",
      alt: "Ilustrasi profil Wanto, S.Kom, Operator Sekolah SMK Al Munawwarah"
    }
  ],

  berita: [
    {
      id: "long-march",
      slug: "kegiatan-long-march-sebagai-sarana-melatih-ketahanan-fisik-disiplin-dan-kebersamaan-siswa",
      url: "/berita/kegiatan-long-march-sebagai-sarana-melatih-ketahanan-fisik-disiplin-dan-kebersamaan-siswa.html",
      kategori: "UMUM",
      tanggal: "12 Jan 2026",
      penulis: "School Admin",
      judul: "Kegiatan Long March sebagai Sarana Melatih Ketahanan Fisik, Disiplin, dan Kebersamaan Siswa",
      teaser: "Long March merupakan salah satu kegiatan rutin yang dilaksanakan oleh SMK Al Munawwarah Cilacap sebagai sarana untuk melatih ketahanan fisik, disiplin, dan kebersamaan siswa.",
      isiPenuh: [
        "Long March merupakan salah satu kegiatan rutin yang dilaksanakan oleh SMK Al Munawwarah Cilacap sebagai sarana untuk melatih ketahanan fisik, disiplin, dan kebersamaan siswa. Kegiatan ini diikuti oleh seluruh siswa dari berbagai jurusan, didampingi oleh guru dan staf sekolah.",
        "Selama kegiatan long march, siswa berjalan bersama-sama dengan rute yang telah ditentukan, sambil tetap menjaga kerapian barisan dan semangat kebersamaan. Kegiatan ini tidak hanya bermanfaat untuk kesehatan fisik, tetapi juga membangun karakter disiplin, tanggung jawab, dan kekompakan antar siswa.",
        "SMK Al Munawwarah berharap kegiatan seperti ini dapat terus dilaksanakan secara berkala sebagai bagian dari pembinaan karakter siswa, sekaligus mempererat hubungan antara siswa, guru, dan seluruh warga sekolah."
      ],
      gambar: "/assets/img/berita-long-march.svg",
      alt: "Ilustrasi kegiatan Long March siswa lintas jurusan SMK Al Munawwarah Cilacap",
      catatanFoto: "Foto ilustrasi kegiatan (menunggu penggantian dengan foto dokumentasi asli)."
    },
    {
      id: "pemilihan-osis",
      slug: "kokurikuler-pemilihan-ketua-osis-dan-wakil-ketua",
      url: "/berita/kokurikuler-pemilihan-ketua-osis-dan-wakil-ketua.html",
      kategori: "UMUM",
      tanggal: "12 Jan 2026",
      penulis: "School Admin",
      judul: "Kokurikuler Pemilihan Ketua OSIS dan Wakil Ketua",
      teaser: "Sebagai bagian dari kegiatan kokurikuler, SMK Al Munawwarah melaksanakan Pemilihan Ketua dan Wakil Ketua Organisasi Siswa Intra Sekolah (OSIS) sebagai sarana pembelajaran demokrasi bagi siswa.",
      isiPenuh: [
        "Sebagai bagian dari kegiatan kokurikuler, SMK Al Munawwarah melaksanakan Pemilihan Ketua dan Wakil Ketua Organisasi Siswa Intra Sekolah (OSIS) sebagai sarana pembelajaran demokrasi bagi siswa. Kegiatan ini dilaksanakan dengan melibatkan seluruh siswa sebagai pemilih.",
        "Kegiatan ini menjadi sarana bagi siswa untuk belajar berorganisasi, menyampaikan aspirasi, serta memahami proses pemilihan yang demokratis dan bertanggung jawab."
      ],
      gambar: "/assets/img/berita-pemilihan-osis.svg",
      alt: "Ilustrasi kegiatan kokurikuler Pemilihan Ketua dan Wakil Ketua OSIS SMK Al Munawwarah",
      catatanFoto: "Foto ilustrasi kegiatan (menunggu penggantian dengan foto dokumentasi asli)."
    }
  ],

  agenda: [
    {
      id: "uas-genap",
      kategori: "ARSIP AGENDA",
      tanggal: "12 Jan 2026",
      url: "/agenda.html#uas-genap",
      judul: "Ujian Akhir Semester Genap",
      teaser: "Pelaksanaan ujian akhir semester genap tahun ajaran 2025/2026.",
      statusCatatan: "Arsip agenda tercatat (12 Januari 2026)",
      gambar: "/assets/img/agenda-uas-genap.svg",
      alt: "Ilustrasi agenda Ujian Akhir Semester Genap SMK Al Munawwarah"
    },
    {
      id: "rapat-wali-murid",
      kategori: "ARSIP AGENDA",
      tanggal: "12 Jan 2026",
      url: "/agenda.html#rapat-wali-murid",
      judul: "Rapat Wali Murid",
      teaser: "Pengambilan raport semester genap bersama orang tua dan wali murid.",
      statusCatatan: "Arsip agenda tercatat (12 Januari 2026)",
      gambar: "/assets/img/agenda-rapat-wali.svg",
      alt: "Ilustrasi agenda Rapat Wali Murid dan pembagian rapor SMK Al Munawwarah"
    }
  ],

  faqSpmb: [
    {
      tanya: "Apa saja syarat pendaftaran murid baru (SPMB) Tahun Ajaran 2027/2028 di SMK Al Munawwarah?",
      jawab: "Terdapat 5 syarat pendaftaran resmi: (1) Mengisi Formulir Pendaftaran; (2) Fotokopi Ijazah atau Surat Keterangan Lulus sebanyak 2 lembar; (3) Fotokopi Kartu Keluarga dan Akta Kelahiran sebanyak 2 lembar; (4) Pas foto berwarna ukuran 3x4 sebanyak 4 lembar; dan (5) Fotokopi KIP/KPS/PKH jika ada."
    },
    {
      tanya: "Program keahlian (jurusan) apa saja yang dibuka pada SPMB Tahun Ajaran 2027/2028?",
      jawab: "SMK Al Munawwarah membuka pendaftaran untuk 4 kompetensi keahlian: Teknik Komputer dan Jaringan (TKJ), Teknik Kendaraan Ringan Otomotif (TKRO), Akuntansi dan Keuangan Lembaga (AKL), serta Teknik Pembangkit Tenaga Listrik (TPTL)."
    },
    {
      tanya: "Bagaimana cara mendaftar secara daring (online) maupun langsung ke kampus?",
      jawab: "Pendaftaran daring dilakukan melalui tautan Google Form resmi SPMB SMK Al Munawwarah. Pendaftaran langsung dilayani di Kampus SMK Al Munawwarah, Jl. Kutilang No. 1 Slarang, Kec. Kesugihan, Kab. Cilacap, Jawa Tengah."
    },
    {
      tanya: "Ke nomor WhatsApp mana calon siswa atau orang tua dapat bertanya kepada Admin SPMB?",
      jawab: "Anda dapat menghubungi Admin SPMB 1 dan 2 melalui WhatsApp di nomor +62 813-9316-2882 (https://wa.me/6281393162882) atau Admin SPMB 3 di nomor +62 818-0287-1244 (https://wa.me/6281802871244)."
    },
    {
      tanya: "Bagaimana informasi biaya pendaftaran, SPP, dan bantuan biaya pendidikan (KIP/PKH)?",
      jawab: "SMK Al Munawwarah menerima lampiran fotokopi KIP/KPS/PKH bagi calon siswa yang memiliki kartu program bantuan pemerintah. Rincian komponen biaya pendidikan Tahun Ajaran 2027/2028 sedang menunggu konfirmasi resmi dari pihak sekolah; silakan lihat halaman Biaya SPMB atau hubungi WhatsApp Admin SPMB."
    },
    {
      tanya: "Fasilitas belajar dan praktik apa saja yang tersedia bagi siswa?",
      jawab: "SMK Al Munawwarah menyediakan 8 fasilitas penunjang teori dan praktik: Gedung Sekolah Representatif, Laboratorium Komputer (TKJ), Bengkel Otomotif (TKR), Workshop Ketenagalistrikan (TPTL), Laboratorium Akuntansi, Masjid dan Sarana Ibadah, Perpustakaan, serta Area Parkir Luas, ditambah akses internet Wi-Fi pada jam tertentu."
    }
  ],

  indeksPencarian: [
    {
      judul: "Beranda SMK Al Munawwarah Cilacap",
      kategori: "Beranda",
      url: "/index.html",
      cuplikan: "Mewujudkan Generasi Unggul dan Berakhlak Mulia. Ambil Langkahmu bersama 4 program keahlian unggulan di Kesugihan, Cilacap."
    },
    {
      judul: "Jelajahi SPMB Tahun Ajaran 2027/2028 (Hub Penerimaan Murid Baru)",
      kategori: "SPMB",
      url: "/spmb/index.html",
      cuplikan: "Informasi Sistem Penerimaan Murid Baru (SPMB) Tahun Ajaran 2027/2028, 4 langkah pendaftaran, syarat 5 butir, dan FAQ lengkap."
    },
    {
      judul: "Alur & Langkah-Langkah Pendaftaran SPMB 2027/2028",
      kategori: "SPMB",
      url: "/spmb/alur.html",
      cuplikan: "Panduan 4 langkah mendaftar di SMK Al Munawwarah: pengisian Google Form, penyiapan 5 berkas syarat, konfirmasi WA Admin, dan pengumuman."
    },
    {
      judul: "Biaya Pendidikan & Bantuan Biaya SPMB",
      kategori: "SPMB",
      url: "/spmb/biaya.html",
      cuplikan: "Informasi transparansi biaya pendidikan dan dukungan program KIP/KPS/PKH di SMK Al Munawwarah Cilacap."
    },
    {
      judul: "Kunjungan Kampus SMK Al Munawwarah",
      kategori: "SPMB",
      url: "/spmb/kunjungan.html",
      cuplikan: "Jadwalkan kunjungan ke Kampus SMK Al Munawwarah di Jl. Kutilang No. 1 Slarang, Kec. Kesugihan, Kab. Cilacap, Jawa Tengah."
    },
    {
      judul: "Acara & Sosialisasi SPMB",
      kategori: "SPMB",
      url: "/spmb/acara.html",
      cuplikan: "Informasi acara open house, sosialisasi SPMB Tahun Ajaran 2027/2028, dan tur fasilitas praktik sekolah."
    },
    {
      judul: "Masa Depanmu di SMK Al Munawwarah (Kampanye SPMB)",
      kategori: "SPMB",
      url: "/spmb/masa-depan.html",
      cuplikan: "Kami memberi ruang agar kamu bisa ambil langkahmu. Kenali pengalaman unik, 4 program keahlian inti, dan cara kami belajar, bergerak, serta bertumbuh."
    },
    {
      judul: "Berpikir Luas | Belajar yang Bergerak (Hub Akademik)",
      kategori: "Akademik",
      url: "/akademik/index.html",
      cuplikan: "Pendidikan kejuruan yang luas dan menyenangkan: 4 karakter jurusan, Cara Kami Belajar, Cara Kami Bergerak, Cara Kami Bertumbuh, dan Pengalaman Khas."
    },
    {
      judul: "Cara Kami Belajar (Kurikulum Kejuruan 4 Jurusan)",
      kategori: "Akademik",
      url: "/akademik/cara-belajar.html",
      cuplikan: "Kurikulum berbasis kompetensi dan produksi yang memadukan materi pembelajaran TKJ, TKRO, AKL, dan TPTL di laboratorium dan bengkel praktik."
    },
    {
      judul: "Cara Kami Bertumbuh (5 Prinsip Visi & Pembinaan Karakter)",
      kategori: "Akademik",
      url: "/akademik/cara-bertumbuh.html",
      cuplikan: "Lima nilai panduan dari visi SMK Al Munawwarah: berakhlak mulia, mandiri, produktif, kompeten, dan kreatif dari kelas X hingga XII."
    },
    {
      judul: "Cara Kami Bergerak (Ketahanan Fisik, Disiplin & Kebersamaan)",
      kategori: "Akademik",
      url: "/akademik/cara-bergerak.html",
      cuplikan: "Gerak menggerakkan pikiran melalui tradisi Long March lintas jurusan, kegiatan lapangan, dan pembinaan kebugaran siswa."
    },
    {
      judul: "Pengalaman Khas: Belajar yang Bergerak",
      kategori: "Akademik",
      url: "/akademik/pengalaman-khas.html",
      cuplikan: "Tiga jangkar pembelajaran khas SMK Al Munawwarah: Berpikir yang Bergerak, Tujuan yang Bergerak, dan Koneksi yang Bergerak bersama DU/DI."
    },
    {
      judul: "Program Keahlian / Jurusan Kami (Panel 4 Jurusan)",
      kategori: "Jurusan",
      url: "/jurusan/index.html",
      cuplikan: "Tradisi unggul dan kebersamaan Satu Al Munawwarah dalam 4 kompetensi keahlian: TKJ, TKRO, AKL, dan TPTL."
    },
    {
      judul: "Teknik Komputer dan Jaringan (TKJ)",
      kategori: "Jurusan",
      url: "/jurusan/tkj.html",
      cuplikan: "Merakit, menginstalasi, dan memperbaiki komputer serta jaringan, administrasi server, keamanan jaringan, cloud computing, dan kewirausahaan."
    },
    {
      judul: "Teknik Kendaraan Ringan Otomotif (TKRO)",
      kategori: "Jurusan",
      url: "/jurusan/tkro.html",
      cuplikan: "Perawatan dan perbaikan kendaraan ringan bensin dan diesel, sistem kelistrikan bodi, chasis, pemindah tenaga, dan gambar teknik otomotif."
    },
    {
      judul: "Akuntansi dan Keuangan Lembaga (AKL)",
      kategori: "Jurusan",
      url: "/jurusan/akl.html",
      cuplikan: "Akuntansi dasar, komputer akuntansi MYOB/Accurate, administrasi pajak, perbankan dasar, dan praktikum akuntansi perusahaan jasa, dagang, dan manufaktur."
    },
    {
      judul: "Teknik Pembangkit Tenaga Listrik (TPTL)",
      kategori: "Jurusan",
      url: "/jurusan/tptl.html",
      cuplikan: "Proses pembangkitan energi listrik, mesin pembangkit, instalasi tenaga listrik, kontrol pembangkitan, serta perawatan generator dan transformator."
    },
    {
      judul: "Hidup di Sini: Komunitas yang Bergerak Bersama (Hub Kehidupan Siswa)",
      kategori: "Kehidupan Siswa",
      url: "/kehidupan-siswa/index.html",
      cuplikan: "Kehidupan siswa, OSIS dan kokurikuler, kebersamaan lintas jurusan, serta kemitraan hangat dengan orang tua dan wali murid."
    },
    {
      judul: "Kegiatan Siswa, Tradisi Long March & Demokrasi OSIS",
      kategori: "Kehidupan Siswa",
      url: "/kehidupan-siswa/kegiatan.html",
      cuplikan: "Temukan tempatmu melalui tradisi Long March, pemilihan Ketua dan Wakil Ketua OSIS, serta kegiatan pembinaan karakter di kampus."
    },
    {
      judul: "Wali Murid: Sinergi Keluarga dan Sekolah",
      kategori: "Kehidupan Siswa",
      url: "/kehidupan-siswa/wali-murid.html",
      cuplikan: "Pendampingan orang tua/wali murid sejak pendaftaran, rapat wali murid dan pengambilan rapor, serta 5 topik edukasi pendampingan siswa SMK."
    },
    {
      judul: "Kenali Kami: Profil, Visi, Misi & Quick Facts SMK Al Munawwarah",
      kategori: "Tentang Kami",
      url: "/tentang-kami/index.html",
      cuplikan: "Lembaga pendidikan kejuruan swasta di Kesugihan, Cilacap yang mencetak lulusan kompeten di bidang teknis dengan karakter Islami yang kuat."
    },
    {
      judul: "Guru & Staf Kami (Pendidik dan Tenaga Kependidikan)",
      kategori: "Tentang Kami",
      url: "/tentang-kami/guru.html",
      cuplikan: "Profil Kepala Sekolah Ismaun, S.Sos.S.Pd.M.Pd, Waka Kurikulum Fitriani, S.Pd, dan Sekretaris/Operator Sekolah Wanto, S.Kom."
    },
    {
      judul: "Sambutan Kepala Sekolah SMK Al Munawwarah",
      kategori: "Tentang Kami",
      url: "/tentang-kami/sambutan-kepala-sekolah.html",
      cuplikan: "Pesan dan arah strategis Kepala Sekolah Ismaun, S.Sos.S.Pd.M.Pd mengenai integrasi nilai keislaman, kompetensi praktik, dan kemitraan DU/DI."
    },
    {
      judul: "8 Fasilitas Kampus SMK Al Munawwarah",
      kategori: "Tentang Kami",
      url: "/tentang-kami/fasilitas.html",
      cuplikan: "Gedung Sekolah Representatif, Lab Komputer TKJ, Bengkel Otomotif TKR, Workshop Listrik TPTL, Lab Akuntansi, Masjid, Perpustakaan, dan Area Parkir Luas."
    },
    {
      judul: "Berita & Agenda SMK Al Munawwarah (Indeks Kabar Sekolah)",
      kategori: "Berita & Agenda",
      url: "/berita/index.html",
      cuplikan: "Kumpulan berita kegiatan siswa dan agenda akademik SMK Al Munawwarah Cilacap dilengkapi fitur pencarian berita."
    },
    {
      judul: "Kegiatan Long March sebagai Sarana Melatih Ketahanan Fisik, Disiplin, dan Kebersamaan Siswa",
      kategori: "Artikel Berita",
      url: "/berita/kegiatan-long-march-sebagai-sarana-melatih-ketahanan-fisik-disiplin-dan-kebersamaan-siswa.html",
      cuplikan: "Artikel 12 Januari 2026: Kegiatan rutin Long March diikuti seluruh siswa lintas jurusan didampingi guru dan staf sekolah."
    },
    {
      judul: "Kokurikuler Pemilihan Ketua OSIS dan Wakil Ketua",
      kategori: "Artikel Berita",
      url: "/berita/kokurikuler-pemilihan-ketua-osis-dan-wakil-ketua.html",
      cuplikan: "Artikel 12 Januari 2026: Pembelajaran demokrasi dan organisasi melalui pemilihan Ketua dan Wakil Ketua OSIS SMK Al Munawwarah."
    },
    {
      judul: "Agenda Sekolah",
      kategori: "Berita & Agenda",
      url: "/agenda.html",
      cuplikan: "Jadwal kegiatan dan arsip agenda penting sekolah: Ujian Akhir Semester Genap dan Rapat Wali Murid."
    },
    {
      judul: "Kalender Akademik & Daftar Kronologis Acara",
      kategori: "Utilitas",
      url: "/kalender.html",
      cuplikan: "Daftar kronologis agenda akademik SMK Al Munawwarah beserta status acara bulan berjalan dan arsip semester."
    },
    {
      judul: "Peta Situs SMK Al Munawwarah",
      kategori: "Utilitas",
      url: "/peta-situs.html",
      cuplikan: "Daftar lengkap tautan halaman kanonis website SMK Al Munawwarah Cilacap dalam tata letak 2 kolom."
    },
    {
      judul: "Kebijakan Privasi Website SMK Al Munawwarah",
      kategori: "Utilitas",
      url: "/kebijakan-privasi.html",
      cuplikan: "Kebijakan perlindungan data pengunjung, penggunaan internal data pendaftaran SPMB, keamanan tautan eksternal, dan hak cipta konten."
    },
    {
      judul: "Pencarian Situs SMK Al Munawwarah",
      kategori: "Utilitas",
      url: "/pencarian.html",
      cuplikan: "Halaman pencarian sisi klien untuk menemukan informasi jurusan, syarat SPMB, fasilitas, guru, berita, dan agenda sekolah."
    }
  ]
};
