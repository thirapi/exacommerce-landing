# Exa Commerce landing (demo)

Demo landing **Exa Commerce**, layanan pembuatan website & toko online dari tim resmi Exantara.
Terbit di GitHub Pages: https://thirapi.github.io/exacommerce-landing/

Landing produksi ada di aplikasi Exantara (`exacommerce.exantara.com`); repo ini hanya untuk pratinjau.

## Jalankan

```bash
npm install
npm run dev        # http://localhost:3000
```

Build statis seperti di GitHub Pages:

```bash
GITHUB_PAGES=true npm run build   # hasil di out/
```

Setiap push ke `main` dibangun dan diterbitkan oleh `.github/workflows/pages.yml`.

## Struktur

Situs multi halaman dengan alur seperti expatify.co.id: beranda → layanan / harga / hasil kerja → kontak (formulir yang membuka WhatsApp).

- `src/app/(site)/`: halaman (`/`, `/layanan`, `/harga`, `/situs-klien`, `/studi-kasus`, `/studi-kasus/coco-katapiang`, `/tentang`, `/tanya-jawab`, `/kontak`) dan `layout.tsx` (header, footer, marquee)
- `src/app/_content.ts`: semua teks, harga, navigasi, dan gambar
- `src/app/_landing.tsx`, `_site.tsx`, `_nav.tsx`, `_contact-form.tsx`: komponen tampilan
- `src/app/_motion/motion.tsx`: gerak (GSAP, dimuat dinamis)
- `src/app/_styles/exacommerce.css`: gaya (ter-scope di `.ec`)
- `public/assets/exacommerce/`: gambar (tangkapan situs klien asli)

Folder `src/app/` dicerminkan dari `src/app/exacommerce/` di exantara-saas. Yang khusus demo hanya
`_lib/env.ts` (metadata, basePath, noindex), `_lib/jsonld.tsx` (kosong), `_lib/whatsapp.ts`, `_lib/base.ts`, dan
`_components/tracker.tsx`. Saat menyalin ulang dari saas, ubah `../../../public/` menjadi `../../public/`.

Tracking PostHog opsional: isi `NEXT_PUBLIC_POSTHOG_KEY` (lihat `.env.example`).
