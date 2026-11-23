# Screenshot ExaPOS untuk landing

Gambar di `public/assets/exapos/` dipotret dari **aplikasi ExaPOS asli** yang dijalankan di lokal dengan
**toko contoh fiktif** ("Nusantara Fashion") di database uji terpisah. Tidak ada data toko/pelanggan sungguhan,
tidak ada banner demo. Jalankan ulang setiap kali tampilan aplikasi berubah.

Butuh: checkout `exapos-app` dan `exapos-backend` bersebelahan dengan repo ini, Go, Node 22, PostgreSQL,
ImageMagick (`magick`), dan Chromium Playwright (`npx playwright install chromium` di exapos-app).

## 1. Jalankan backend + frontend ExaPOS (terminal terpisah)

```bash
cd ../exapos-app && npm ci
# Database uji: nama WAJIB memuat "e2e" — skrip seed mengosongkannya.
E2E_DATABASE_URL="postgres://exapos:exapos@localhost:5433/exapos_landing_e2e?sslmode=disable" \
  node scripts/e2e-backend.mjs 4503          # backend Go + penyimpanan foto tiruan
npx astro build --outDir /tmp/exapos-dist && node scripts/serve-static.mjs /tmp/exapos-dist 4502 http://localhost:4503
```

## 2. Isi toko contoh

```bash
EXAPOS_URL=http://localhost:4502 \
EXAPOS_DB="postgres://exapos:exapos@localhost:5433/exapos_landing_e2e?sslmode=disable" \
node scripts/exapos-shots/seed.mjs
```

19 produk berfoto (`photos/`, lihat `CREDITS.md`), ±460 penjualan 1 Okt – hari ini, 3 utang tempo ke grosir,
biaya bulanan. Transaksi contoh di diagram struk landing (`RECEIPT` di `src/app/exapos/_content.ts`) dibuat
paling akhir hari ini pukul 13.11; skrip mencetak nomor invoice-nya — samakan bila berubah.

Dashboard membandingkan "hari ini" dengan "kemarin sampai jam yang sama" memakai jam server. Jalankan seed &
capture berdekatan (sebelum pukul 13.00 skrip menyesuaikan jam penjualan kemarin agar pembandingnya terisi).

## 3. Potret

```bash
EXAPOS_URL=http://localhost:4502 node scripts/exapos-shots/capture.mjs
# hanya sebagian: ONLY=kasir-varian-hp,pembelian-utang-sempit EXAPOS_URL=... node scripts/exapos-shots/capture.mjs
```

Foto produk disimpan di memori backend uji: setiap backend dinyalakan ulang, jalankan seed lagi (atau unggah ulang
fotonya) sebelum memotret, kalau tidak produk tampil sebagai inisial.

| File | Isi | Resolusi |
|---|---|---|
| `dashboard.webp` | Dashboard pemilik (layar penuh) — sumber `og.jpg` | 1440×1180 @2x |
| `dashboard-laptop.webp` | Dashboard di layar laptop 16:10 — isi bingkai laptop di hero | 1280×800 @2x |
| `dashboard-hp.webp` | Dashboard pemilik di HP | 412×892 @3x |
| `kasir-tablet.webp` | Kasir tablet, keranjang terisi | 1180×820 @2x |
| `kasir-hp.webp` | Kasir di HP (tanpa bar atas, lihat catatan) | 412 lebar @3x |
| `pembelian-utang.webp` | Pembelian → Utang Supplier | kartu @2x |
| `pembelian-utang-sempit.webp` | Utang Supplier di lebar 940px (semua kolom muat) — dipakai landing di HP | kartu @2x |
| `kasir-varian-hp.webp` | Dialog pilih ukuran di Kasir HP — dipakai landing di HP | dialog @3x |
| `laba-rugi-rp100.webp` | "Ke mana uang penjualan" (dari setiap Rp100) | kartu @2x |
| `laba-rugi.webp` | Laporan Laba Rugi (cadangan) | @2x |
| `hak-akses.webp` | Hak akses per peran | kartu @2x |

`og.jpg` (gambar share 1200×630) dipotong dari `dashboard.webp`:
`magick public/assets/exapos/dashboard.webp -resize 1200x -gravity north -crop 1200x630+0+0 +repage -quality 85 public/assets/exapos/og.jpg`

Catatan: di lebar HP, bar atas halaman Kasir di exapos-app meluber (logo terpotong), jadi `kasir-hp` dipotret
mulai di bawah bar itu.
