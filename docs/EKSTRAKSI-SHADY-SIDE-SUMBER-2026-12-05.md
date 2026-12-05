# Ekstraksi Gaya Desain Shady Side Academy — Level Sumber

Tanggal: 5 Desember 2026
Situs: https://www.shadysideacademy.org/
Metode: unduh HTML + CSS asli. Situs langsung dilindungi Cloudflare (403 "Just a moment..."), jadi aset diambil dari snapshot Wayback Machine 4 Nov 2026 (format mentah `id_`), lalu didekompresi.
Berkas sumber yang berhasil diambil:
- `main.css` tema (default_24): 928.962 byte
- `application-902929cf...css` (bundle framework): 413.653 byte
- HTML beranda: 147.012 byte

## Token desain terukur

### Warna dominan (frekuensi kemunculan di main.css)
- Navy `#041e42` — 708 kali (warna utama)
- Emas `#ffb81c` — 314 kali (aksen utama)
- `#f2f3ee` — 53 kali (latar terang)
- `#656263`, `#373535`, `#636363` — abu teks
- Sisanya warna-warna kecil untuk ikon dan penanda (bukan token utama)

### Tipografi (dari @import Google Fonts + font-family)
- Anton — headline display
- Fraunces (variable, opsz 9..144, wght 100..900) — serif aksen
- Geologica (wght 100..900) — isi dan navigasi
- IcoMoon — ikon

### Gerak (yang kemarin tidak didapatkan)
- Transisi dominan: `all .5s` (244 kali), `.3s` (190+123 kali), `.7s` (102 kali), `all 1s` (28 kali). Tanpa kurva easing khusus pada mayoritas aturan, artinya easing bawaan browser.
- Keyframes: `marquee` (teks berjalan, 20s linear infinite), `rotate` dan `infinite-spinning` (putaran lambat 30s dan 50s linear infinite, dipakai elemen segel berputar).
- Segel preloader (`.preloader .ssa_seal`): diposisikan tepat di tengah layar (`left:50%; top:50%; translate(-50%,-50%)`), mulai `opacity:0` dan `scale(0)`, lalu membesar ke `scale(1)` dengan transisi transform 1s saat kelas `.animate` aktif. Ini segel layar pemuatan, bukan badge hero.
- Badge hero (`.circular-button`): `position:relative` di dalam aliran layout hero, ukuran 91px, 129px (800px ke atas), 160px (1000px ke atas). Cincin teksnya berputar `infinite-spinning` 30s linear infinite; ikon tengahnya bertransisi `all 1s`. Posisinya di hero hasil layout, bukan top persen; angka persen hasil ukur visual adalah posisi render-nya.
- Hero: video asli dengan atribut `autoplay loop muted playsinline`, sumber DASH (.mpd) dengan cadangan MP4 1080p, poster JPG. Terkonfirmasi dari tag `<video>`, bukan tebakan.

### Breakpoint (dari @media)
600, 800, 900, 1000, 1200, 1400, 1440 px. Ambang 800px yang dipakai spek penyamaan SMK terkonfirmasi sebagai breakpoint asli situs ini.

### Hero
`.hero` memakai padding horizontal bertingkat: 20px (dasar), 40px, lalu 60px pada layar lebar, margin-top mengikuti 20/40/60px.

## Koreksi terhadap inspeksi visual sebelumnya

1. Posisi badge: perkiraan visual kemarin menyebut pusat badge sekitar 13% dari atas video (22% pada lebar 691px). Sumber menunjukkan badge hero adalah `.circular-button` yang duduk di aliran layout hero, bukan diposisikan dengan top persen; angka persen kemarin mengukur hasil render-nya dan tetap menjadi target visual yang wajar. Segel yang dipusatkan di tengah layar adalah segel preloader, komponen berbeda.
2. Durasi animasi: kemarin tidak diketahui sama sekali. Sumber: .3s, .5s, .7s, 1s, easing bawaan.
3. Hero video: kemarin disimpulkan dari pengamatan layar. Sumber mengonfirmasi autoplay + loop + muted + playsinline dengan DASH/MP4.
4. Warna: kemarin disebut biru-emas secara umum. Sumber: navy #041e42 dan emas #ffb81c. (SMK tetap memakai palet hijaunya sendiri sesuai PRD; yang ditiru adalah peran warnanya, bukan nilainya.)

## Batas

Ekstraksi ini menyalin sistem gaya sebagai referensi desain. Foto, video, teks, dan aset Shady Side tidak dipakai ulang.
