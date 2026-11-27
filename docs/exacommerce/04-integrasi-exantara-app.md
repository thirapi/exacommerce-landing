# 04: Memindahkan Exa Commerce ke exantara-app

**Tujuan:** landing `exacommerce.exantara.com` dan proposal `/penawaran?ref=KODE` hidup di exantara-app (frontend), memakai fitur sales yang **sudah ada** di exantara-backend. Repo ini (exantara-product-landings) menjadi acuan tampilan.

**Prinsip:** halaman hanya menampilkan data yang disediakan backend. Yang tidak didukung backend sudah dihapus dari proposal (nama perusahaan "Disiapkan untuk", penerima surat, tanggal terbit, "berlaku hingga", footer masa berlaku). Kolom perusahaan/tanggal di kotak persetujuan tetap kosong untuk diisi tangan saat dicetak.

---

## 1. Data proposal = profil sales dari kode referral

| Kebutuhan | Sumber di exantara-backend | Catatan |
|---|---|---|
| Nama & WhatsApp sales | `GET /v1/sales/referral/:code` → `domain.SalesReferralProfile` (`referral_code`, `name`, `email`, `phone`, `image`) | Kode tidak peka huruf besar/kecil |
| Kode salah / sales nonaktif / user diblokir | Endpoint yang sama → 404 | Tampilkan proposal umum, kontak **Tim Exantara** (nomor kantor `WA_NUMBER`) |
| HP sales kosong (`phone: null`) | — | Nama sales tetap tampil, WhatsApp jatuh ke nomor kantor |
| Tracking | PostHog `exa_commerce_*`, `variant: "proposal"`, `sales_code` | Hanya kode yang valid dari backend |

Kontrak dan fallback sudah ditulis di `src/app/exacommerce/penawaran/_data.ts` (`SalesReferralProfile`, `getProposal`). Di exantara-app, ganti `findReferral()` dengan panggilan backend.

**Wajib server-side:** endpoint butuh `x-api-key`. Panggil dari server component / server action lewat `backendApi` yang sudah ada (`src/lib/infrastructure/services/backend-api.service.ts`), jangan dari browser. Pratinjau di repo ini: `?ref=CONTOH`.

## 2. Sales membuat link penawaran

Data yang dibutuhkan sudah ada (kode referral sales di `/v1/sales/me`). Tambahkan di Sales Console exantara-app (`src/app/sales/page.tsx`): kartu **"Link penawaran Exa Commerce"** berisi `https://exacommerce.exantara.com/penawaran?ref=<referral_code>` + tombol salin. Tidak perlu tabel atau endpoint baru.

## 3. Feature flag `sales`

Flag dievaluasi per organisasi aktif; pengunjung proposal tidak punya organisasi. Karena itu **proposal tidak memeriksa flag**. Keamanannya tetap dari backend: kode milik sales nonaktif → 404 → proposal umum. Kartu link penawaran di Sales Console (poin 2) ikut aturan flag seperti UI sales lainnya.

## 4. Closing lewat invoice manual

Alur yang ada: admin membuat invoice manual di `/admin/sales/invoices`, sales meneruskan & mengunggah bukti transfer, admin memverifikasi. Invoice manual **wajib memilih paket (`plan_id`)**, dan aktivasi membuat langganan sesuai interval paket.
- **Cek di Admin:** paket untuk Exa Commerce (Rp2.999.999, 1 tahun) harus ada di tabel plans. Jika belum, buat lewat pengelolaan paket yang ada; jangan hardcode harga di app.
- Perpanjangan Rp2.000.000/tahun mengikuti aturan langganan yang ada (renewal tidak dihitung ke sales).

## 5. Subdomain `exacommerce.exantara.com`

Di exantara-app, `src/proxy.ts` memperlakukan semua host di luar `FORBIDDEN_SUBDOMAIN` / `PLATFORM_HOSTS` (`src/lib/config/domain.config.ts`, saat ini hanya apex & `www`) sebagai **website tenant**. Tanpa perubahan, subdomain ini akan dicari sebagai situs klien.
1. Tambah host produk (mis. `PRODUCT_HOSTS = ["exacommerce.<PLATFORM_BASE_DOMAIN>"]`) dan cek **sebelum** `checkIsTenantAccess`.
2. Rewrite `/` → route landing dan `/penawaran` → route proposal (pola sama dengan `src/proxy.ts` repo ini: `productFromHost`, `subpages`). Dev: `exacommerce.localhost`.
3. Pastikan tidak ada tenant yang sudah memakai subdomain `exacommerce` (reserved).

## 6. File yang dipindahkan

| Dari repo ini | Isi |
|---|---|
| `src/app/exacommerce/{page.tsx,_landing.tsx,_content.ts,_motion/}` | Landing |
| `src/app/exacommerce/penawaran/*`, `_ui.tsx` | Proposal |
| `src/styles/{exacommerce,commerce,penawaran}.css`, `marquee.css` + `src/components/{marquee,wa-link,tracker}.tsx`, `src/lib/{rich,whatsapp}.ts` | Gaya & komponen pendukung |
| `public/assets/exacommerce/**`, `public/assets/exacommerce-mark.svg` | Aset |
| dependensi `gsap@3.15.1` | Hanya dimuat di landing (dynamic import) |

`commerce.css` + `penawaran.css` bisa digabung saat pindah (penawaran.css adalah lapisan gaya yang menyamakan proposal dengan landing).

## Checklist
- [ ] `exacommerce.exantara.com` → landing, `/penawaran` → proposal; subdomain tidak jatuh ke tenant.
- [ ] `/penawaran?ref=<kode aktif>` → nama & WhatsApp sales; kode salah / nonaktif → Tim Exantara.
- [ ] Panggilan referral hanya di server (tidak ada `x-api-key` di bundle browser).
- [ ] Sales Console: link penawaran bisa disalin (di balik flag `sales`).
- [ ] Paket Exa Commerce 1 tahun ada di tabel plans untuk invoice manual.
- [ ] Event PostHog `exa_commerce_view` / `exa_commerce_wa_click` (+ `sales_code`) masih terkirim.
