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

- `src/app/page.tsx`: halaman landing
- `src/landing/content.ts`: semua teks, harga, dan gambar
- `src/landing/landing.tsx`: komponen tampilan
- `src/landing/motion.tsx`: gerak (GSAP, dimuat dinamis)
- `src/styles/exacommerce.css`: gaya (ter-scope di `.ec`)
- `public/assets/exacommerce/`: gambar (tangkapan situs klien asli)

Tracking PostHog opsional: isi `NEXT_PUBLIC_POSTHOG_KEY` (lihat `.env.example`).
