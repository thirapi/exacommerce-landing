# Workflow Development: Redesain Landing Exa Commerce

**Versi:** 0.1 · **Dokumen terkait:** `01-prd-landing.md`, `02-prd-design-motion.md`

---

## 1. Stack

| Alat | Peran |
|---|---|
| Next.js 16 (App Router, halaman statis) | Sudah ada. Baca `node_modules/next/dist/docs/` sebelum memakai API baru (lihat `AGENTS.md`). |
| CSS biasa, ter-scope di `.cx` (`src/styles/commerce.css`) | Sudah ada. Token baru di `:root` scope halaman, bukan global. |
| `next/font/google` | Schibsted Grotesk, dimuat hanya di `src/app/exacommerce/page.tsx` (pola sama dengan Caveat di ExaPOS). |
| **GSAP + ScrollTrigger** (`gsap@3.15.x`, dependensi baru satu-satunya) | Semua animasi terikat scroll: pin, scrub, langit, garis waktu. |
| CSS transition | Hover, fokus, accordion FAQ (`<details>`), interaksi kecil lain. Tanpa Framer Motion. |

Tidak memakai Lenis (scroll tetap native, ringan di HP Android).

---

## 2. Aturan GSAP di React

- GSAP hanya hidup di **client component kecil per efek** (`"use client"`); `page.tsx` tetap server component dan HTML-nya lengkap tanpa JS.
- Satu modul `src/app/exacommerce/_motion/gsap.ts` yang melakukan `gsap.registerPlugin(ScrollTrigger)` sekali.
- Setiap efek dibungkus `gsap.matchMedia()` supaya cabang **desktop**, **HP**, dan **reduced motion** jelas, dan otomatis dibersihkan:

```ts
useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
        {
            desktop: "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
            mobile: "(max-width: 959px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
            const { desktop } = ctx.conditions!;
            // tween & ScrollTrigger untuk efek ini
        },
        rootRef,
    );
    return () => mm.revert();
}, []);
```

- Reduced motion = tidak ada cabang yang cocok, jadi tidak ada animasi. CSS dasar harus sudah menampilkan versi statis yang benar.
- Panggil `ScrollTrigger.refresh()` setelah gambar di bingkai pin selesai dimuat.
- Tidak pernah ada CSS transition dan GSAP pada properti yang sama di elemen yang sama.

---

## 3. Struktur file

```
src/app/exacommerce/
  page.tsx               susunan 8 section (server)
  _content.ts            copy & fakta (tetap satu sumber; tambah key baru, jangan ubah fakta)
  _ui.tsx                komponen statis (tombol, jendela, struk paket, FAQ, footer)
  _motion/
    gsap.ts              registerPlugin
    sky.tsx              Langit Jam (scrub --sky)
    showcase.tsx         Etalase Bekerja (pin + langkah aktif)
    clients-rail.tsx     galeri horizontal Situs Klien
    weeks.tsx            garis 3 minggu
    open-sign.tsx        papan BUKA (ayun sekali)
src/styles/commerce.css  ditulis ulang untuk sistem baru
public/assets/exacommerce/  aset; tambah tangkapan layar klien yang kurang
```

---

## 4. Fase

| Fase | Isi | Selesai bila |
|---|---|---|
| **0. Persiapan** | Pasang `gsap`; ambil tangkapan layar Hancoco, SPJ Teak, Kokitopia; catat baseline PostHog | aset lengkap, `npm run build` hijau |
| **1. Statis dulu** | Bangun 8 section tanpa JS sesuai 01 & 02: layout, token, tipografi, konten, footer | halaman lengkap dan rapi dengan JS dimatikan; HP ≤ 8 layar |
| **2. Signature** | Jendela Etalase, Langit Jam, papan BUKA, pesanan contoh | momen hero dan section 02 bekerja di desktop dan HP |
| **3. Motion sisanya** | Galeri klien, garis 3 minggu, reveal ringan | semua cabang reduced motion statis dan benar |
| **4. Periksa** | `/impeccable critique` + `web-design-guidelines` pada halaman; screenshot 390/768/1440; Lighthouse HP | tidak ada temuan P0/P1; CWV sesuai target 01 §1.4 |
| **5. Rilis** | lint, typecheck, build; commit & push ke `main` | live di exacommerce.exantara.com |

Setiap fase di-commit terpisah supaya mudah di-review dan di-revert.

---

## 5. Checklist sebelum rilis
- [ ] Semua fakta cocok dengan `_content.ts` / PDF 2026; tidak ada klaim baru.
- [ ] Semua ilustrasi (jam kota pembeli, pesanan masuk) berlabel.
- [ ] Event `exa_commerce_view` dan `exa_commerce_wa_click` (dengan `cta`) masih terkirim.
- [ ] Kontras AA di langit pagi, senja, dan malam.
- [ ] Tidak ada scroll horizontal halaman di 390 px.
- [ ] Reduced motion: halaman lengkap, tanpa pin.
- [ ] ExaPOS & Exa Media tidak ikut memuat GSAP (cek bundle).
