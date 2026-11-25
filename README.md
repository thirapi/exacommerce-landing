# Landing produk Exantara

Landing page untuk tiga produk, terpisah dari `exantara-saas`:

| Produk | Domain | Gaya | Halaman |
|---|---|---|---|
| Exa Commerce | exacommerce.exantara.com | Etalase 24 Jam (lihat `docs/exacommerce/`) | `src/app/exacommerce` |
| ExaPOS | exapos.exantara.com | Produk di depan | `src/app/exapos` |
| Exa Media | examedia.exantara.com | Surat penjualan | `src/app/examedia` |

Next.js 16, semua halaman statis. Mockup HTML yang disetujui ada di `design/` (acuan tampilan).

## Menjalankan

```bash
npm install
npm run dev            # http://localhost:3000 (halaman ringkasan)
```

Buka per produk lewat subdomain lokal, sama seperti di production:

- http://exacommerce.localhost:3000
- http://exapos.localhost:3000
- http://examedia.localhost:3000

Atau langsung lewat path: `/exacommerce`, `/exapos`, `/examedia`.

```bash
npm run lint
npm run typecheck
npm run build && npm start
```

## Struktur

```
src/
  proxy.ts                 subdomain produk → halaman produk; /<produk> di subdomain-nya → redirect ke /
  lib/products.ts          daftar produk, domain, prefix event PostHog
  lib/whatsapp.ts          nomor WhatsApp kantor + waHref()
  lib/rich.tsx             format copy (**tebal**, ==stabilo==, _miring_) dan kern() untuk judul ExaPOS
  components/              letter.tsx (gaya surat), wa-link, family-footer, tracker (PostHog)
  styles/                  letter.css, examedia.css, product.css (ter-scope di .lp-letter / .lp-product)
  app/<produk>/_content.ts semua teks halaman
  app/<produk>/page.tsx    susunan halaman + metadata
```

**Mengubah teks:** edit `_content.ts` produk terkait. Tanda `==...==` (stabilo) dipakai satu kali per halaman.

**Label "Paling dipilih"** di Exa Media: `SHOW_POPULAR_LABEL` di `src/app/examedia/_content.ts`.

## Tracking

Isi `NEXT_PUBLIC_POSTHOG_KEY` (dan opsional `NEXT_PUBLIC_POSTHOG_HOST`), lihat `.env.example`. Kosong = tracking mati.

Event: `<prefix>_view` dan `<prefix>_wa_click` (properti `cta`, `variant`, `lang`, `sales_code`). Prefix: `exa_commerce` (sama dengan landing lama di exantara-saas), `exapos`, `exa_media`. Setiap tombol WhatsApp punya `data-cta` sesuai posisinya (hero, price, final, sticky, ...).

## Deploy (Railway)

`Dockerfile` membangun output standalone Next.js (port 3000). Pasang tiga custom domain ke service yang sama; `proxy.ts` memilih halaman berdasarkan host. Host lain (mis. domain `*.up.railway.app`) menampilkan halaman ringkasan dan `robots.txt` menolak semua crawler di sana.

Variabel `NEXT_PUBLIC_POSTHOG_*` dibaca saat build, jadi set sebagai build variable.

## Belum selesai

- **Domain ExaPOS:** `exapos.exantara.com` dan `*.exapos.exantara.com` saat ini dipakai aplikasi ExaPOS. Perlu keputusan sebelum domain itu diarahkan ke sini.
- **Screenshot ExaPOS** (`public/assets/dashboard-wide.jpg`, `kasir-mobile.jpg`) masih menampilkan strip "Mode Demo". Ganti dengan screenshot tanpa strip, ukuran sama.
- **Landing Exa Commerce lama** di `exantara-saas/src/app/exa-commerce` (dengan versi sales `?ref=`) masih aktif dan masih memegang `exacommerce.exantara.com` lewat `PRODUCT_LANDING_SUBDOMAINS`.
- Versi bahasa Inggris belum ada.
