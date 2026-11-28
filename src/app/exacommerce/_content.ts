// Copy Exa Commerce (Bahasa Indonesia), mengikuti Katalog & Proposal Penawaran 2026.
// Format paragraf: **tebal**, ==stabilo==, _miring_. Judul ditulis polos, kecuali judul sampul:
// di sana _miring_ jadi aksen serif (satu-satunya, mengikuti PDF).
//
// Fakta paket: Rp2.999.999 tahun pertama (website + toko online), perpanjangan Rp2.000.000/tahun,
// termasuk domain .com, hosting, pemeliharaan, keamanan; tayang ±3 minggu.
// Jangan menambah testimoni, angka, atau kelangkaan yang tidak ada datanya.

import type { StaticImageData } from "next/image";
import cocoImg from "../../../public/assets/exacommerce/coco.webp";
import dashboardImg from "../../../public/assets/exacommerce/dashboard.webp";
import editorImg from "../../../public/assets/exacommerce/editor.webp";
import heroImg from "../../../public/assets/exacommerce/hero.webp";
import includedImg from "../../../public/assets/exacommerce/included.webp";
import mobileImg from "../../../public/assets/exacommerce/mobile.webp";
import havenImg from "../../../public/assets/exacommerce/tpl-haven.webp";
import kopiteraImg from "../../../public/assets/exacommerce/tpl-kopitera.webp";
import nexusImg from "../../../public/assets/exacommerce/tpl-nexus.webp";
import silkImg from "../../../public/assets/exacommerce/tpl-silkstone.webp";
import eliteImg from "../../../public/assets/exacommerce/tpl-elitebrew.webp";

export type Item = { t: string; d: string };
export type Qa = { q: string; a: string };

/* ───────── Fakta bersama (katalog & proposal) ───────── */

export const PRICE = {
    amount: "Rp2.999.999",
    first: "Tahun pertama",
    /** Harga ditampilkan per hari, bukan per bulan (aturan 19 Nov). Rp2.999.999 / 365 ≈ Rp8.217. */
    perDay: "Kurang dari Rp9 ribu per hari.",
    renewal: "Rp2.000.000",
    renewalLabel: "Perpanjangan tahun berikutnya",
    renewalNote: "Per tahun, kurang dari Rp6 ribu per hari. Domain, hosting, pemeliharaan, dan keamanan tetap aktif.",
};

/** Daftar "sudah termasuk" versi ringkas (centang). */
export const INCLUDED_SHORT = [
    "Desain sesuai merek",
    "Domain .com",
    "Hosting & keamanan",
    "Pemeliharaan",
    "Katalog produk",
    "Toko online & keranjang",
    "Transfer bank & QRIS",
    "Ongkir otomatis",
    "Permintaan harga",
    "Tombol WhatsApp",
    "Indonesia & Inggris",
    "SEO & Search Console",
    "Editor tanpa koding",
    "Dasbor pengunjung",
    "Input konten & pelatihan",
];

export const STEPS = [
    { when: "Minggu 1", t: "Rapat awal", d: "Kami pelajari bisnis, produk, dan pembeli Anda." },
    { when: "Minggu 1", t: "Materi", d: "Anda kirim logo, foto, dan daftar produk." },
    { when: "Minggu 2", t: "Pembangunan", d: "Website dan toko dibangun; Anda meninjau." },
    { when: "Minggu 3", t: "Peluncuran", d: "Uji, pelatihan tim, lalu tayang." },
];

export const NEEDS = ["Logo & materi merek", "Daftar produk, harga & foto", "Satu penanggung jawab", "2 jam pelatihan"];

export type Template = { name: string; kind: string; domain: string; img: StaticImageData };
export const TEMPLATES: Template[] = [
    // Pratinjau langsung ada di exantara.com/tema (subdomain *.exantara.com di PDF tidak aktif / 404).
    { name: "Kopitera", kind: "Komoditas & kopi", domain: "exantara.com/coffee", img: kopiteraImg },
    { name: "Nexus", kind: "Distribusi & grosir", domain: "exantara.com/distribution", img: nexusImg },
    { name: "Silk & Stone", kind: "Tekstil & fesyen", domain: "exantara.com/textile", img: silkImg },
    { name: "Haven", kind: "Ritel & furnitur", domain: "exantara.com/retail", img: havenImg },
];
export const TEMPLATE_NOTE = "Templat memakai merek contoh, bukan klien.";

/** Kontak sales sesuai PDF. Landing publik memakai nomor tim Exantara (WA_NUMBER); proposal memakai sales dari ref (penawaran/_data.ts). */
export const SALES = { name: "Syahrul Hanafi", whatsapp: "6285156497078" };

export type Client = { name: string; kind: string; domain: string };
export const CLIENTS: Client[] = [
    { name: "Coco Katapiang", kind: "Arang & briket kelapa", domain: "cocokatapiang.com" },
    { name: "Hancoco", kind: "Kopra, arang & minyak kelapa", domain: "hancoco.exantara.com" },
    { name: "SPJ Teak Furniture", kind: "Furnitur jati, Kediri", domain: "spjteakfurniture.com" },
    { name: "Kokitopia", kind: "Budidaya ikan koki", domain: "kokitopia.com" },
    { name: "Java Management", kind: "Penyelenggara acara & produksi", domain: "javamanagement.id" },
];

export const FAQ: Qa[] = [
    { q: "Berapa lama sampai tayang?", a: "Sekitar tiga minggu sejak rapat awal, tergantung kelengkapan materi dan jumlah produk." },
    { q: "Bisa kami ubah sendiri nanti?", a: "Bisa. Teks, foto, dan produk diubah lewat editor, tanpa koding. Tim Anda kami latih." },
    { q: "Kami belum punya domain.", a: "Tidak masalah. Domain .com sudah termasuk paket. Kami bantu memilih nama dan mengaktifkannya." },
    { q: "Sebagian pembeli kami dari luar negeri.", a: "Website tampil dalam dua bahasa, Indonesia dan Inggris, sehingga pembeli lokal maupun asing sama-sama nyaman." },
    { q: "Apakah toko online sudah termasuk?", a: "Sudah. Keranjang belanja, pembayaran transfer bank & QRIS, dan ongkir otomatis termasuk dalam paket, tanpa biaya pengembangan tambahan." },
    { q: "Ada biaya tersembunyi?", a: "Tidak ada. Rp2.999.999 di tahun pertama sudah termasuk toko online, domain .com, hosting, pemeliharaan, dan keamanan. Tahun kedua Rp2.000.000." },
    { q: "Produk kami sangat banyak. Bisa?", a: "Bisa. Produk awal kami masukkan sesuai daftar yang disepakati, lalu tim Anda dapat menambah produk berikutnya sendiri lewat editor." },
    { q: "Harga produk boleh tidak ditampilkan?", a: "Boleh. Anda dapat menampilkan harga, atau cukup memakai tombol minta harga agar pembeli menghubungi tim Anda." },
];

/* ───────── Katalog (landing publik) ───────── */

export const META = {
    title: "Exa Commerce · Toko Anda, buka 24 jam.",
    description:
        "Website & toko online untuk bisnis Indonesia. Kami yang membangun, Anda tinggal menerima pesanan. Rp2.999.999 tahun pertama, domain, hosting & pemeliharaan sudah termasuk.",
};

export const WA = {
    hero: "Halo Exa Commerce, saya mau konsultasi website & toko online.",
    price: "Halo Exa Commerce, saya mau ambil paket Rp2.999.999.",
    template: "Halo Exa Commerce, saya tertarik dengan templat website kalian.",
    final: "WEBSITE",
};

export const HERO = {
    title: "Toko Anda, _buka 24 jam._",
    lead: "Website & toko online untuk bisnis Indonesia. Kami yang membangun, Anda tinggal menerima pesanan.",
    price: "**Rp2.999.999** untuk tahun pertama. Domain, hosting, toko online, dan pemeliharaan sudah termasuk.",
    cta: "Konsultasi gratis via WhatsApp",
    img: heroImg,
    imgAlt: "Website Coco Katapiang buatan Exa Commerce di laptop dan ponsel",
};

export const CASE = {
    title: "Coco Katapiang menjual kelapa ke pembeli luar negeri",
    body: "Produsen kopra, arang tempurung, dan briket kelapa dari Padang Pariaman, Sumatera Barat. Websitenya tampil dua bahasa, punya toko, permintaan penawaran, dan tombol WhatsApp di setiap halaman.",
    tags: ["Video di beranda", "Indonesia & Inggris", "Toko & keranjang", "Formulir minta penawaran"],
    link: "cocokatapiang.com",
    img: cocoImg,
    imgAlt: "Beranda website Coco Katapiang dengan video latar pantai",
};

export const EDITOR = {
    title: "Ubah isi website sendiri, tanpa koding",
    lead: "Klik bagian mana pun di halaman, ganti teks, foto, atau video, lalu simpan. Perubahan langsung tayang.",
    img: editorImg,
    imgAlt: "Editor Exa Commerce: panel pengaturan di samping pratinjau halaman",
    items: [
        { t: "Klik, ubah, simpan", d: "Setiap bagian halaman punya panel pengaturan sendiri." },
        { t: "Atur struktur halaman", d: "Tambah, pindahkan, atau sembunyikan bagian dan halaman." },
        { t: "Dua bahasa, satu tombol", d: "Beralih Indonesia dan Inggris langsung dari editor." },
    ] as Item[],
};

export const MOBILE = {
    title: "Kelola toko dari ponsel",
    lead: "Tambah produk, atur kategori, ubah harga dan stok, lalu pantau pengunjung, semuanya dari ponsel.",
    img: mobileImg,
    imgAlt: "Aplikasi pengelola toko di tiga layar ponsel: produk, kategori, dan statistik",
    items: [
        { t: "Kelola produk", d: "Foto, nama, kategori, dan harga." },
        { t: "Kategori rapi", d: "Kelompokkan produk agar mudah dicari." },
        { t: "Pantau kunjungan", d: "Tayangan dan pengunjung setiap hari." },
    ] as Item[],
};

export const DASHBOARD = {
    title: "Lihat halaman yang dibaca pembeli",
    lead: "Tayangan halaman, jumlah pengunjung, tren harian, dan halaman yang paling sering dibuka. Keputusan pemasaran jadi berdasarkan data.",
    img: dashboardImg,
    imgAlt: "Dasbor pengunjung: grafik tren kunjungan dan tabel halaman teratas",
    items: [
        { t: "Tayangan & pengunjung", d: "Dibandingkan otomatis dengan periode sebelumnya." },
        { t: "Tren harian", d: "Lihat hari ketika pembeli paling aktif." },
        { t: "Halaman teratas", d: "Ketahui produk dan cerita yang paling menarik." },
    ] as Item[],
    note: "Tampilan dasbor klien Coco Katapiang, 10–16 November 2026. Pengunjung dihitung dari alamat IP (perkiraan); bot dan perayap tidak dihitung.",
};

export const INCLUDED = {
    title: "Yang sudah termasuk",
    lead: "Tanpa biaya tambahan untuk toko online, domain, hosting, atau pemeliharaan.",
    img: includedImg,
    imgAlt: "Editor website dan aplikasi pengelola produk di ponsel",
};

export const TPL = {
    title: "Mulai dari templat",
    lead: "Kami sesuaikan dengan merek, warna, dan produk Anda. Industri belum ada? Kami rancang khusus.",
};

export const PORTFOLIO = {
    title: "Website yang sudah kami bangun",
    lead: "Kunjungi website mereka dan nilai sendiri hasilnya.",
};

export const PRICING = {
    title: "Rp2.999.999 untuk tahun pertama",
    lead: "Kurang dari Rp9 ribu per hari, untuk semua yang ada di daftar di atas. Tahun berikutnya Rp2.000.000.",
    processTitle: "Tayang dalam sekitar tiga minggu",
    needsTitle: "Yang kami perlukan dari Anda",
    cta: "Ambil paket ini via WhatsApp",
};

export const FAQ_HEAD = { title: "Pertanyaan yang sering muncul" };

export const FINAL = {
    title: "Kirim “WEBSITE” ke WhatsApp kami",
    lead: "Dapatkan rekomendasi desain gratis untuk bisnis Anda.",
    contactLabel: "Hubungi langsung",
    cta: "Chat sekarang",
};

export const STICKY = { title: "Rp2.999.999", sub: "Tahun pertama, semua termasuk", label: "Chat WhatsApp" };

/* ───────── Landing redesain 2026: "Etalase 24 Jam" (docs/exacommerce) ─────────
   Fakta tetap dari konstanta di atas. Aturan sesi 19 Nov tetap berlaku: tanpa "by Exantara" di header,
   tanpa footer (ditutup marquee tagline), harga ditampilkan per hari, stabilo biru-ungu untuk kalimat penting. */

import homeEnImg from "../../../public/assets/exacommerce/live/coco-home-en.webp";
import homeIdImg from "../../../public/assets/exacommerce/live/coco-home-id.webp";
import inquiryImg from "../../../public/assets/exacommerce/live/coco-inquiry.webp";
import productImg from "../../../public/assets/exacommerce/live/coco-product.webp";
import storeImg from "../../../public/assets/exacommerce/live/coco-store.webp";
import siteCocoImg from "../../../public/assets/exacommerce/live/site-coco.webp";
import siteHancocoImg from "../../../public/assets/exacommerce/live/site-hancoco.webp";
import siteJmImg from "../../../public/assets/exacommerce/live/site-jm.webp";
import siteKokitopiaImg from "../../../public/assets/exacommerce/live/site-kokitopia.webp";
import siteSpjImg from "../../../public/assets/exacommerce/live/site-spj.webp";

export const NAV = [
    { href: "#etalase", label: "Cara kerja" },
    { href: "#klien", label: "Situs klien" },
    { href: "#paket", label: "Isi paket" },
    { href: "#harga", label: "Harga" },
    { href: "#tanya", label: "Tanya jawab" },
];

export const LP_HERO = {
    title: "Toko Anda, buka 24 jam.",
    lead: "Website & toko online untuk semua sektor. Kami yang membangun, ==Anda tinggal menerima pesanan.==",
    price: PRICE.amount,
    priceNote: "untuk tahun pertama, ==kurang dari Rp9 ribu per hari==. Domain, hosting, toko online, dan pemeliharaan sudah termasuk.",
    cta: "Konsultasi gratis via WhatsApp",
    /** Poin centang di hero (gaya halaman produk Mekari): semuanya fakta paket. */
    points: ["Domain .com, hosting & pemeliharaan termasuk", "Toko online, transfer bank & QRIS", "Tampil dua bahasa, Indonesia & Inggris", "Tayang dalam sekitar tiga minggu"],
    domain: "cocokatapiang.com",
    img: homeEnImg,
    imgAlt: "Beranda website Coco Katapiang buatan Exa Commerce",
};

export type ShowStep = { t: string; d: string; img: StaticImageData; alt: string; path: string; toast?: boolean };

export const SHOWCASE = {
    title: "Etalase yang bekerja seharian",
    lead: "Ini website asli **Coco Katapiang**, produsen kopra, arang tempurung, dan briket kelapa dari Padang Pariaman. Kami yang membangun; mereka menerima pembeli dari dalam dan luar negeri.",
    steps: [
        {
            t: "Tampil meyakinkan sejak halaman pertama",
            d: "Judul yang jelas, angka usaha yang bisa dipercaya, dan tombol WhatsApp di setiap halaman.",
            img: homeEnImg,
            alt: "Beranda Coco Katapiang dalam bahasa Inggris",
            path: "cocokatapiang.com",
        },
        {
            t: "Dua bahasa, satu tombol",
            d: "Pembeli asing membaca bahasa Inggris, pembeli lokal bahasa Indonesia. Keduanya Anda atur dari editor.",
            img: homeIdImg,
            alt: "Beranda Coco Katapiang dalam bahasa Indonesia",
            path: "cocokatapiang.com",
        },
        {
            t: "Katalog yang mudah dicari",
            d: "Kategori, pencarian, dan urutan produk. Pembeli menemukan yang dicari tanpa harus bertanya dulu.",
            img: storeImg,
            alt: "Halaman toko Coco Katapiang berisi katalog produk",
            path: "cocokatapiang.com/store",
        },
        {
            t: "Harga boleh tidak ditampilkan",
            d: "Produk bisa bertanda “On request”: pembeli memasukkannya ke daftar permintaan, tim Anda yang menjawab.",
            img: productImg,
            alt: "Halaman produk Coconut Briquettes dengan harga on request",
            path: "cocokatapiang.com/store/product",
        },
        {
            t: "Permintaan penawaran masuk saat Anda tidur",
            d: "Formulir minta penawaran terbuka 24 jam. ==Besok pagi Anda tinggal membalas.==",
            img: inquiryImg,
            alt: "Formulir permintaan penawaran di website Coco Katapiang",
            path: "cocokatapiang.com/store/contact",
            toast: true,
        },
    ] as ShowStep[],
    toast: { title: "Permintaan penawaran baru", body: "Coconut Briquettes", tag: "Contoh" },
};

/** Sisi pemilik: judul menyebut hasil (selalu terbaru, tahu yang dicari), bukan tugas ("ubah sendiri", "pantau"). */
export const OWNER = {
    title: "Dari sisi Anda: selalu terbaru, selalu terpantau",
    items: [
        {
            t: "Harga dan foto selalu terbaru",
            d: "Ganti teks, foto, atau harga langsung dari halamannya, tanpa koding dan tanpa menunggu kami. Perubahan langsung tayang.",
            img: editorImg,
            alt: EDITOR.imgAlt,
        },
        {
            t: "Tahu produk mana yang paling dicari",
            d: "Jumlah pengunjung, tren harian, dan halaman yang paling sering dibuka, dari dasbor maupun ponsel. Keputusan pemasaran jadi berdasarkan data.",
            img: dashboardImg,
            alt: DASHBOARD.imgAlt,
            note: DASHBOARD.note,
        },
    ],
};

export type SiteCard = Client & { img: StaticImageData };
export const SITES = {
    title: "Situs yang sudah kami bangun",
    lead: "Kunjungi website mereka dan nilai sendiri hasilnya.",
    items: [
        { ...CLIENTS[0], img: siteCocoImg },
        { ...CLIENTS[1], img: siteHancocoImg },
        { ...CLIENTS[2], img: siteSpjImg },
        { ...CLIENTS[3], img: siteKokitopiaImg },
        { ...CLIENTS[4], img: siteJmImg },
    ] as SiteCard[],
    note: "Tampilan beranda per November 2026.",
};

export const PACKAGE = {
    title: "Satu paket, semua termasuk",
    lead: "==Tanpa biaya tambahan== untuk toko online, domain, hosting, atau pemeliharaan.",
    groups: [
        { t: "Tampil", items: ["Desain sesuai merek", "Domain .com", "Hosting & keamanan", "Pemeliharaan", "Indonesia & Inggris", "SEO & Search Console"] },
        { t: "Jualan", items: ["Katalog produk", "Toko online & keranjang", "Transfer bank & QRIS", "Ongkir otomatis", "Permintaan harga", "Tombol WhatsApp"] },
        { t: "Urus sendiri", items: ["Editor tanpa koding", "Dasbor pengunjung", "Input konten & pelatihan"] },
    ],
    total: `${PRICE.amount} untuk tahun pertama, semua di atas`,
};

export const PRICE_SEC = {
    title: "Harga",
    amount: PRICE.amount,
    first: "tahun pertama",
    perDay: "==Kurang dari Rp9 ribu per hari==, semua sudah termasuk. Satu pelanggan baru sudah menutupnya.",
    renewal: `Tahun berikutnya ${PRICE.renewal}/tahun: domain, hosting, pemeliharaan, dan keamanan tetap aktif.`,
    cta: PRICING.cta,
    processTitle: PRICING.processTitle,
    needsTitle: PRICING.needsTitle,
};

export const CLOSE = {
    title: "Kirim “WEBSITE” ke WhatsApp kami",
    lead: FINAL.lead,
    contactLabel: FINAL.contactLabel,
    team: "Tim Exantara",
    cta: FINAL.cta,
    tagline: "Dicari. Dipercaya. Dihubungi.",
};

/** Templat di landing: 4 templat PDF + Elite Brew dari exantara.com/tema. Proposal tetap 4 (mengikuti PDF). */
export const LP_TEMPLATES: Template[] = [
    ...TEMPLATES,
    { name: "Elite Brew", kind: "Roastery & perlengkapan kopi", domain: "exantara.com/roastery", img: eliteImg },
];

/** Sticky bar HP: harga per hari, sama dengan ExaPOS & Exa Media. */
export const LP_STICKY = { title: "Kurang dari Rp9rb\u2011an/hari", label: "Konsultasi gratis" };

