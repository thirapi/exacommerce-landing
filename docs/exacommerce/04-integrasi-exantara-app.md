# 04: Memindahkan Exa Commerce ke exantara-app

**Tujuan:** landing `exacommerce.exantara.com` dan proposal `exacommerce.exantara.com/penawaran/KODE` hidup di exantara-app (frontend), memakai fitur sales yang **sudah ada** di exantara-backend. Repo ini (exantara-product-landings) menjadi acuan tampilan.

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

**Wajib server-side:** endpoint butuh `x-api-key`. Panggil dari server component / server action lewat `backendApi` yang sudah ada (`src/lib/infrastructure/services/backend-api.service.ts`), jangan dari browser. Pratinjau di repo ini: `/penawaran/CONTOH`. Route: `penawaran/page.tsx` (umum, juga menerima `?ref=` lama) dan `penawaran/[kode]/page.tsx`, keduanya merender `_proposal.tsx`.

## 2. Sales membuat link penawaran

Data yang dibutuhkan sudah ada (kode referral sales di `/v1/sales/me`). Tambahkan di Sales Console exantara-app (`src/app/sales/page.tsx`): kartu **"Link penawaran Exa Commerce"** berisi `https://exacommerce.exantara.com/penawaran/<referral_code>` + tombol salin. Tidak perlu tabel atau endpoint baru.

## 3. Feature flag `sales`

Flag dievaluasi per organisasi aktif; pengunjung proposal tidak punya organisasi. Karena itu **proposal tidak memeriksa flag**. Keamanannya tetap dari backend: kode milik sales nonaktif → 404 → proposal umum. Kartu link penawaran di Sales Console (poin 2) ikut aturan flag seperti UI sales lainnya.

## 4. Closing lewat invoice manual (di dalam app, bayar transfer bank)

Invoice dibuat dan dicatat **di exantara-app**, pembayarannya transfer bank ke rekening Exantara (bukan payment gateway):
1. Admin membuat invoice manual di `/admin/sales/invoices`: pilih sales, pembeli, **paket**, nominal, jatuh tempo (default/maks dari app settings).
2. Sales meneruskan invoice ke klien (cetak di `/sales-invoice-print/[id]`), lalu mengunggah bukti transfer di `/sales/manual-invoices`.
3. Admin memverifikasi. Jika PAID **dan** sudah terhubung ke organisasi klien, backend membuat invoice PAID + langganan + transaksi, dan mengunci organisasi ke sales.

Aturan backend yang menentukan pilihan paket (`internal/usecase/sales/manual_invoice.go`):
- Nominal **bebas** (tidak harus sama dengan harga paket).
- Masa langganan mengikuti interval paket: `ANNUALLY` → 1 tahun, selain itu → 1 bulan.

Paket yang ada: Free, **Pro (Rp1,8 jt / tahun, termasuk Commerce Builder)**, Enterprise (harga khusus, pay as you go).
- **Rekomendasi: Exa Commerce = paket Pro tahunan + invoice manual nominal Rp2.999.999.** Klien mendapat langganan Pro 1 tahun (website + toko online); selisih di atas harga Pro adalah jasa (desain, pembangunan, input konten, pelatihan, domain). Tidak perlu paket baru.
- Bukan Enterprise: "harga khusus / pay as you go" bukan tahunan, sehingga langganan hanya 1 bulan.
- Perpanjangan: otomatis oleh app (job H-7, invoice seharga paket Pro, dibayar lewat payment gateway). Landing & proposal menulis "mengikuti harga paket Pro yang berlaku", bukan angka tetap. Perpanjangan otomatis tidak dihitung sebagai performa sales.
- Klien harus punya akun & organisasi Exantara (daftar Free dulu) agar invoice bisa dihubungkan dan diaktifkan.

**Diputuskan (27 Nov 2026):** S&K proposal mengikuti `Panduan-Pengguna-Fitur-Sales-Exantara.pdf` (kemampuan app): pasal 4 dibayar penuh lewat invoice resmi ke rekening Exantara (tanpa termin 50/50), pasal 13 tanpa masa tenggang (backend tidak punya), pasal 16 batas bayar = jatuh tempo invoice. Perpanjangan di app: job H-7 menerbitkan invoice otomatis seharga `plan.Price` (Pro Rp1,8 jt), dibayar lewat payment gateway.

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
- [ ] `/penawaran/<kode aktif>` (dan `?ref=` lama) → nama & WhatsApp sales; kode salah / nonaktif → Tim Exantara.
- [ ] Panggilan referral hanya di server (tidak ada `x-api-key` di bundle browser).
- [ ] Sales Console: link penawaran bisa disalin (di balik flag `sales`).
- [ ] Invoice manual Exa Commerce memakai paket Pro tahunan, nominal Rp2.999.999 (perpanjangan otomatis seharga paket Pro).
- [ ] Event PostHog `exa_commerce_view` / `exa_commerce_wa_click` (+ `sales_code`) masih terkirim.
