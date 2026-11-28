# PRD 02: Design System & Motion, Exa Commerce

**Versi:** 0.1 (draf untuk review) · **Dokumen terkait:** `01-prd-landing.md`, `03-workflow.md`


> **Revisi 27 Nov 2026 (menggantikan bagian yang bertentangan di bawah).** Aturan sesi penyesuaian 19 Nov tetap berlaku untuk landing:
> - **Tanpa jam** (WIB/CET, kota pembeli) dan **tanpa papan BUKA/OPEN**. Langkah Etalase diberi nomor 1–5, bukan jam.
> - **Warna keluarga Exantara**, bukan langit pagi–senja hangat: kabut biru `#EEF0F6` → lavender `#E1DDF7` → navy `#0E1438`; aksen biru `#3346E6`; stabilo biru-ungu (`#B9C4FF` → `#D4C2FF`) untuk kalimat penting; tombol hijau WhatsApp `#25D366` dengan teks `#062512` (sama dengan ExaPOS & Exa Media). Tidak ada merah.
> - Header hanya "Exa Commerce" (**tanpa "by Exantara"**). **Tanpa footer**; halaman ditutup marquee "Dicari. Dipercaya. Dihubungi." (gradasi biru tua → ungu → pink, komponen `Marquee` bersama). Di desktop tidak ada ruang di bawah marquee.
> - Harga ditampilkan per hari: "kurang dari Rp9 ribu per hari"; sticky bar HP "Kurang dari Rp9rb‑an/hari" + "Konsultasi gratis".
> - "Untuk semua sektor"; tanpa "seret-dan-lepas"/"geser-dan-lepas"; tanpa "tanpa komitmen apa pun"; tombol "Konsultasi gratis via WhatsApp" satu baris.
> - Klien: "**Nama**, jenis usaha." lalu domain di baris berikutnya.
> - Jarak header ke konten di HP rapat; section di HP 40 px atas-bawah.
>
> **Revisi 27 Nov 2026 (2): gaya profesional ala halaman produk Mekari (mekari.com/produk/desty), tanpa melanggar aturan di atas.**
> - Font Plus Jakarta Sans (sama dengan ExaPOS & Exa Media), skala judul kalem: H1 32–48 px tebal 700, H2 26–36 px.
> - Hero dua kolom: judul, lead, 4 poin centang biru (fakta paket), harga, tombol di kiri; jendela situs Coco Katapiang di kanan; baris "Website klien kami" (nama klien, tanpa angka).
> - Latar mendekati putih (`#F7F8FC` → `#FFFFFF` → `#EFEDFB`) lalu navy; isi paket jadi tiga kartu putih berbingkai tipis; penutup jadi kotak CTA biru tua → ungu di dalam bagian navy.
> - HP mengikuti pola yang sama: Etalase Bekerja dan Isi Paket jadi akordeon berbingkai (satu terbuka, daftar bercentang). Galeri klien di HP digeser manual dengan petunjuk "Geser ke samping…"; scroll ter-pin hanya di desktop.
> - Etalase Bekerja = 5 gambar komposisi UI asli (bingkai browser + panel diperbesar, gaya `editor.webp`; tidak memakai ilustrasi 3D / gambar AI): 1 dua bahasa, 2 katalog & "On request", 3 permintaan penawaran (notifikasi berlabel "Contoh"), 4 editor, 5 dasbor. Gambar 1: perbandingan ID ⇄ EN berdampingan (desain dari tim, 28 Nov 2026); sumber komposisi 2–3: tangkapan cocokatapiang.com (28 Nov 2026), di `public/assets/exacommerce/etalase/`. Sub-bagian "Dari sisi Anda" dilebur ke langkah 4–5.

---

## 1. Filosofi

Pembeli Exa Commerce adalah produsen dan eksportir yang ingin **tampil kredibel di depan pembeli yang belum pernah mereka temui**, sering di zona waktu lain. Janji produknya ada di judul: **"Toko Anda, buka 24 jam."** Desainnya tidak boleh terasa seperti templat jasa website (mockup laptop di atas gradasi, enam kartu fitur sejajar, logo klien abu-abu).

Dua referensi disatukan:
- **Ketenangan dokumen dagang**: tipografi lugas, angka presisi, tidak berlebihan. Pembeli B2B membaca, bukan terhibur.
- **Etalase toko yang lampunya tetap menyala**: papan "BUKA" yang digantung di pintu toko-toko Indonesia, langit yang berganti dari siang ke malam, tetapi tokonya tetap melayani.

**Kata kunci:** *Kredibel. Selalu buka. Terbukti. Lugas.*

---

## 2. Signature move: "Etalase 24 Jam"

Ide besarnya: **pengunjung menggulir waktu.** Saat scroll, hari berjalan dari pagi di Padang sampai malam, tetapi etalase (situs klien asli) tetap buka dan terus menerima pembeli dari kota lain. Elemen-elemennya reusable dan muncul berulang:

### 2.1 Jendela Etalase
- Satu bingkai browser sederhana (bar alamat berisi domain asli, tanpa perangkat laptop atau HP palsu) yang memuat **tangkapan layar situs klien asli**.
- Di section 02 (Etalase Bekerja) bingkai ini **ter-pin** dan isinya berganti per langkah: beranda → ID/EN → katalog & keranjang → minta penawaran → editor → dasbor.
- Bar alamat mengetik domain saat bingkai pertama kali muncul (sekali, bukan berulang).

### 2.2 Langit Jam (warna mengikuti waktu)
- Latar halaman adalah **langit yang berubah sesuai posisi scroll**: pagi (terang) di hero → senja di tengah → malam di Harga & Penutup.
- Diimplementasikan sebagai interpolasi CSS variable `--sky` yang di-scrub GSAP; di `prefers-reduced-motion` tiap section memakai warna tetapnya tanpa transisi.
- Ada **jam kecil di pojok bingkai**: "09.10 WIB · Padang" dan satu kota pembeli (ilustrasi: "03.10 CET · Rotterdam"), dengan label *ilustrasi zona waktu*.

### 2.3 Papan "BUKA"
- Papan gantung "BUKA / OPEN" khas toko, merah dengan huruf putih, dipakai sebagai **penanda status dan aksen tunggal**: di hero menempel di bingkai etalase, di Harga jadi label paket, di Penutup berayun sekali saat masuk viewport.
- Di HP tetap ada tetapi statis.

### 2.4 Pesanan masuk (ilustrasi)
- Notifikasi kecil yang muncul di sisi bingkai saat malam tiba ("Permintaan penawaran: 2 ton briket, Rotterdam"), memperagakan formulir minta penawaran yang bekerja saat pemilik tidur.
- **Wajib** berlabel "contoh"; tidak menyebut nama pembeli nyata atau angka penjualan.

**Kenapa signature:** jendela, langit, papan BUKA, dan pesanan contoh muncul di beberapa titik, sehingga terasa sebagai bahasa desain, bukan efek tempelan.

---

## 3. Aturan layout: tidak ada baris kartu seragam

| Section | Pola generik (dihindari) | Pola terpilih |
|---|---|---|
| 01 Hero | Teks kiri + mockup laptop/HP kanan di atas gradasi | Judul besar di atas, Jendela Etalase lebar di bawahnya dengan papan BUKA dan jam; langit pagi sebagai latar |
| 02 Etalase Bekerja | Empat section terpisah (studi kasus, editor, ponsel, dasbor) masing-masing gambar besar + 3 kolom teks | **Split-scroll**: bingkai ter-pin di kanan, 5 langkah bergulir di kiri; langkah aktif menyala |
| 03 Situs Klien | List teks nama + tautan | **Galeri horizontal ter-pin** berisi jendela-jendela kecil situs asli, domain bisa diklik |
| 04 Isi Paket | Grid centang 3×5 | **Struk/faktur paket**: 3 kelompok (Tampil, Jualan, Urus sendiri) sebagai baris rincian dengan total "Rp2.999.999 · semua termasuk" |
| 05 Templat | 4 kartu sama besar | 1 templat besar + 3 kecil (bento asimetris), label "merek contoh" |
| 06 Harga & Tiga Minggu | Angka besar + timeline 4 titik terpisah | Satu blok malam: harga di kiri, **garis waktu 3 minggu** yang terisi saat scroll di kanan, tombol di bawah harga |
| 07 Tanya Jawab | Kartu accordion 2 kolom | List minimal satu kolom, garis tipis, plus berputar |
| 08 Penutup | Blok navy + kartu kontak | Malam penuh, papan BUKA, "Kirim "WEBSITE" ke WhatsApp kami", kontak sales, footer |

---

## 4. Sistem visual

### 4.1 Warna (usulan, divalidasi kontras saat build)
| Token | Nilai | Pemakaian |
|---|---|---|
| `--sky-pagi` | `#E9F0F3` | latar hero (siang) |
| `--sky-senja` | `#F3C9A8` | latar tengah (transisi) |
| `--sky-malam` | `#0F1A2B` | latar Harga, Penutup |
| `--ink` | `#111A24` | teks utama di latar terang |
| `--paper` | `#F4F6F8` | teks utama di latar malam |
| `--muted` | `#4E5B68` (terang) / `#A9B6C3` (malam) | teks sekunder, wajib ≥ 4,5:1 |
| `--buka` | `#D7352B` | papan BUKA, tombol utama, garis waktu aktif. **Satu-satunya warna panas.** |
| `--frame` | `#FFFFFF` + garis `#D5DCE2` | Jendela Etalase |

Tidak ada gradasi dekoratif selain langit yang memang bermakna (waktu).

### 4.2 Tipografi
- **Satu keluarga:** *Schibsted Grotesk* (Google Fonts, dibuat untuk koran: lugas dan tegas). Display 700–800, body 400–500.
- Skala: H1 56–96 px desktop / 40–48 px HP; H2 36–56 / 28–34; body 18 / 17; caption 14 (minimum, tidak ada teks informasi di bawah 14 px).
- Angka harga, jam, dan domain memakai `font-variant-numeric: tabular-nums`.
- Tidak memakai Plus Jakarta Sans (sudah dipakai ExaPOS) supaya tiap produk punya suara sendiri.

### 4.3 Komponen
- **Tombol utama:** `--buka`, ikon WhatsApp di kiri, label yang jujur ("Konsultasi gratis via WhatsApp"), tinggi ≥ 48 px.
- **Jendela Etalase:** radius 12 px, bar alamat 36 px dengan domain, bayangan lembut satu tingkat.
- **Garis pemisah** 1 px; tidak ada kartu berbingkai tebal.

---

## 5. Motion

### 5.1 Prinsip
- **Motion menjelaskan, bukan menghias.** Setiap animasi memperagakan sesuatu yang benar tentang produk (waktu berjalan, situs berganti halaman, pesanan masuk, minggu terisi).
- Maksimal **satu momen besar per layar**. Selebihnya cukup *reveal* pendek.
- Easing: `power3.out` untuk masuk (500–700 ms), `none` untuk scrub. Tidak memakai `ease-in` untuk masuk.
- Hanya menganimasikan `transform`, `opacity`, `clip-path`, dan CSS variable warna. Tidak menganimasikan width, height, atau top.

### 5.2 Peta motion
| Momen | Teknik | HP | Reduced motion |
|---|---|---|---|
| Langit Jam | ScrollTrigger `scrub` pada `--sky` di `<body>` | sama, lebih sedikit titik warna | warna tetap per section |
| Bar alamat mengetik | timeline sekali `onEnter` | sama | langsung tampil |
| Etalase Bekerja | `pin` + `scrub`, crossfade gambar + langkah aktif | **tanpa pin**: 5 kartu bertumpuk biasa | statis bertumpuk |
| Pesanan masuk | `onEnter` slide + fade, sekali | sama | statis |
| Galeri Situs Klien | `pin` horizontal + `scrub` | geser native (`scroll-snap`) | geser native |
| Garis 3 minggu | `scrub` progres garis | sama | terisi penuh |
| Papan BUKA berayun | `rotation` sekali, 600 ms | tidak berayun | statis |

### 5.3 Anggaran performa
- GSAP + ScrollTrigger ≈ 45 KB gzip, dimuat dinamis hanya di `/exacommerce`.
- Tidak memakai smooth-scroll (Lenis); scroll tetap native.
- Tidak ada animasi saat halaman pertama dimuat yang menunda konten: teks hero terlihat tanpa JS.
