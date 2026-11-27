# PRD 01: Landing Page Exa Commerce (redesain)

**Versi:** 0.1 (draf untuk review) · **Dokumen terkait:** `02-prd-design-motion.md`, `03-workflow.md`, `PRODUCT.md`
**Halaman:** `src/app/exacommerce/page.tsx` · domain `exacommerce.exantara.com`
**Di luar lingkup:** halaman proposal `/exacommerce/penawaran` (tidak disentuh).


> **Revisi 27 Nov 2026 (lihat juga `02-prd-design-motion.md`; menggantikan bagian yang bertentangan di bawah).** Aturan sesi penyesuaian 19 Nov tetap berlaku untuk landing:
> - **Tanpa jam** (WIB/CET, kota pembeli) dan **tanpa papan BUKA/OPEN**. Langkah Etalase diberi nomor 1–5, bukan jam.
> - **Warna keluarga Exantara**, bukan langit pagi–senja hangat: kabut biru `#EEF0F6` → lavender `#E1DDF7` → navy `#0E1438`; aksen biru `#3346E6`; stabilo biru-ungu (`#B9C4FF` → `#D4C2FF`) untuk kalimat penting; tombol hijau WhatsApp `#25D366` dengan teks `#062512` (sama dengan ExaPOS & Exa Media). Tidak ada merah.
> - Header hanya "Exa Commerce" (**tanpa "by Exantara"**). **Tanpa footer**; halaman ditutup marquee "Dicari. Dipercaya. Dihubungi." (gradasi biru tua → ungu → pink, komponen `Marquee` bersama). Di desktop tidak ada ruang di bawah marquee.
> - Harga ditampilkan per hari: "kurang dari Rp9 ribu per hari"; sticky bar HP "Kurang dari Rp9rb‑an/hari" + "Konsultasi gratis".
> - "Untuk semua sektor"; tanpa "seret-dan-lepas"/"geser-dan-lepas"; tanpa "tanpa komitmen apa pun"; tombol "Konsultasi gratis via WhatsApp" satu baris.
> - Klien: "**Nama**, jenis usaha." lalu domain di baris berikutnya.
> - Jarak header ke konten di HP rapat; section di HP 40 px atas-bawah.

---

## 1. Ringkasan

### 1.1 Latar belakang
Landing sekarang benar secara isi (mengikuti Katalog & Proposal PDF 2026) tetapi terasa seperti templat jasa website: mockup laptop di atas gradasi, blok warna berganti-ganti (navy, cokelat, biru elektrik) tanpa sistem, gambar besar yang banyak ruang kosong, panjang ±12.000 px, dan harga baru muncul jauh di bawah. Tidak ada satu momen yang diingat pengunjung.

### 1.2 Tujuan
1. Pengunjung paham dalam satu layar: **apa yang dibeli, berapa harganya, dan apa langkah berikutnya**.
2. **Membuktikan, bukan mengklaim**: situs klien asli diperagakan bekerja (katalog, keranjang, minta penawaran, dua bahasa), bukan sekadar daftar fitur.
3. Halaman punya identitas sendiri dalam keluarga Exantara, tidak bisa tertukar dengan landing jasa website lain.

### 1.3 Pembeli (dari `PRODUCT.md`)
| Persona | Kebutuhan utama | Section kunci |
|---|---|---|
| **Pemilik usaha produksi / eksportir** (kopra, arang briket, furnitur jati, budidaya), 35–55 th, datang dari chat sales WA | Tampil kredibel di depan pembeli yang belum pernah bertemu, termasuk pembeli luar negeri; terima permintaan penawaran | Hero, Etalase Bekerja, Situs Klien, Harga |
| **Staf / anak pemilik yang disuruh "cek dulu"** | Rincian paket, apa yang perlu disiapkan, berapa lama | Isi Paket, Tiga Minggu, FAQ |
| **Pemilik yang ragu "bisa saya urus sendiri?"** | Kepastian bisa mengubah isi tanpa koding | Editor, FAQ |

### 1.4 Metrik (event PostHog yang sudah ada, prefix `exa_commerce`)
| Metrik | Target awal |
|---|---|
| `exa_commerce_wa_click` / `exa_commerce_view` | naik dari baseline saat ini (catat baseline 2 minggu sebelum rilis) |
| Klik WA dari section Harga (`cta=price`) | jadi sumber klik terbesar kedua setelah hero |
| Panjang halaman di HP | ≤ 8 layar (sekarang ±16) · hasil build pertama ±12 layar; **revisi 27 Nov: ±9,6 layar (8.070 px di 390×844) setelah akordeon HP**, sisa pemangkasan menunggu data scroll depth |
| Core Web Vitals (HP) | LCP < 2,5 s · INP < 200 ms · CLS < 0,1 |

---

## 2. Aturan isi (tidak boleh dilanggar)
- Semua fakta mengikuti `src/app/exacommerce/_content.ts` / PDF 2026: Rp2.999.999 tahun pertama (kurang dari Rp9 ribu per hari), perpanjangan mengikuti harga paket Pro di app (invoice otomatis H-7), daftar "sudah termasuk", 4 langkah ±3 minggu, kebutuhan dari klien, 5 klien, 4 templat (merek contoh), FAQ.
- **Tidak ada** testimoni, angka pelanggan, rating, kelangkaan, atau jam layanan yang tidak ada datanya.
- Contoh/ilustrasi (rute pembeli, jam dunia, pesanan contoh) **diberi label "ilustrasi"**.
- Setiap tombol WA tetap memakai `WaLink` dengan `data-cta` (hero, price, template, final, sticky) dan pesan WA yang sama.

---

## 3. Navigasi
- **Desktop:** wordmark Exa Commerce · Situs klien · Isi paket · Harga · Tanya jawab · tombol "Chat WhatsApp" (ikon WA).
- **HP:** wordmark + tombol WA kecil; tautan section lewat baris chip yang bisa digeser di bawah hero (bukan hamburger).
- **Bar bawah (HP):** muncul setelah hero lewat: "Rp2.999.999 · tahun pertama, semua termasuk" + "Chat WhatsApp".

---

## 4. Spesifikasi section (urutan baru, 8 section)

### 01. Hero: "Toko Anda, buka 24 jam."
- **Tujuan:** tawaran + harga + aksi dalam layar pertama, dan janji "buka 24 jam" langsung diperagakan.
- **Isi:** judul, lead ("Kami yang membangun, Anda tinggal menerima pesanan."), harga Rp2.999.999 dengan "domain, hosting, toko online, pemeliharaan sudah termasuk", tombol "Konsultasi gratis via WhatsApp" (ikon WA).
- **Visual:** awal dari *Etalase 24 Jam* (lihat 02 §2): jendela browser berisi situs Coco Katapiang asli, dengan langit/latar yang mengikuti jam (siang di Padang, malam di kota pembeli).
- **Diterima bila:** harga dan tombol WA terlihat tanpa scroll di 390×844 dan 1440×900.

### 02. Etalase Bekerja (pengganti Studi kasus + Editor + Ponsel + Dasbor)
- **Tujuan:** memperagakan situs klien bekerja dari sisi pembeli dan pemilik dalam satu alur.
- **Isi (berurutan, satu jendela yang berubah saat scroll):**
  1. Beranda Coco Katapiang (video beranda, dua bahasa): satu klik ID ↔ EN.
  2. Katalog & keranjang, transfer bank & QRIS, ongkir otomatis (`shop.webp`).
  3. Formulir minta penawaran (`rfq.webp`).
  4. Pemilik mengubah teks/foto lewat editor (`editor.webp`).
  5. Pemilik memantau dari ponsel dan dasbor pengunjung (`mobile.webp`, `dashboard.webp`, catatan "dasbor klien Coco Katapiang, 10–16 Nov 2026").
- **Diterima bila:** tiap langkah punya satu kalimat judul + maksimal satu kalimat penjelas; di HP menjadi 5 kartu bertumpuk (bukan pin).

### 03. Situs Klien
- **Tujuan:** bukti yang bisa dikunjungi.
- **Isi:** 5 klien dengan nama, jenis usaha, domain (tautan keluar), dan tangkapan layar.
- **Kebutuhan aset:** tangkapan layar Hancoco, SPJ Teak Furniture, Kokitopia (belum ada di repo; Coco Katapiang dan Java Management sudah ada).
- **Layout:** galeri horizontal ter-pin di desktop, geser native di HP.

### 04. Isi Paket
- **Tujuan:** "semua termasuk" terasa konkret.
- **Isi:** 15 butir `INCLUDED_SHORT`, dikelompokkan jadi 3: *Tampil* (desain, domain, hosting & keamanan, pemeliharaan, dua bahasa, SEO), *Jualan* (katalog, toko & keranjang, transfer & QRIS, ongkir, minta harga, tombol WA), *Urus sendiri* (editor, dasbor, input konten & pelatihan).
- **Layout:** bukan grid centang 3×5; lihat 02 §3.

### 05. Mulai dari Templat
- 4 templat dengan label "Templat memakai merek contoh, bukan klien." + CTA template.

### 06. Harga & Tiga Minggu
- **Isi:** Rp2.999.999 tahun pertama (kurang dari Rp9 ribu per hari), perpanjangan mengikuti harga paket Pro di app (invoice otomatis H-7); 4 langkah Minggu 1–3; "Yang kami perlukan dari Anda"; tombol "Ambil paket ini via WhatsApp" (`cta=price`).
- **Diterima bila:** harga, langkah, dan tombol muat dalam satu layar desktop.

### 07. Tanya Jawab
- 8 FAQ yang ada; list minimal dengan garis tipis, ikon plus berputar, satu terbuka.

### 08. Penutup + Footer
- "Kirim "WEBSITE" ke WhatsApp kami" + kontak sales (Syahrul Hanafi) + tombol.
- **Footer dikembalikan:** Exa Commerce by Exantara · exantara.com · tautan ke ExaPOS & Exa Media.

---

## 5. Kebutuhan non-fungsional
| Kategori | Kebutuhan |
|---|---|
| Performa | Halaman tetap statis (SSG). GSAP dimuat hanya di halaman ini (client component), tidak di ExaPOS/Exa Media. Gambar `next/image` dengan ukuran eksplisit. |
| Aksesibilitas | Kontras AA untuk semua teks berisi informasi; `prefers-reduced-motion` mematikan pin/scrub dan menampilkan versi statis; semua kontrol bisa dipakai keyboard. |
| Responsif | Diuji di 390×844, 768×1024, 1440×900. Tidak ada scroll horizontal halaman. |
| SEO | Satu `h1` di hero; metadata `META` yang ada dipertahankan. |

## 6. Pertanyaan terbuka
1. Boleh minta tangkapan layar terbaru ke klien Hancoco, SPJ Teak, Kokitopia? (atau saya ambil sendiri dari situs publiknya)
2. Video beranda Coco Katapiang boleh dipakai sebagai video di hero (dengan poster statis)?
