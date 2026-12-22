// Copy Exa Commerce (Bahasa Indonesia), mengikuti Katalog & Proposal Penawaran 2026.
// Format paragraf: **tebal**, ==stabilo==, _miring_. Judul ditulis polos, kecuali judul sampul:
// di sana _miring_ jadi aksen serif (satu-satunya, mengikuti PDF).
//
// Fakta paket: Rp2.999.999 tahun pertama (website + toko online), perpanjangan Rp2.000.000/tahun,
// termasuk domain .com, hosting, pemeliharaan, keamanan; tayang ±3 minggu.
// Jangan menambah testimoni, angka, atau kelangkaan yang tidak ada datanya.

import type { StaticImageData } from "next/image";
import cocoImg from "../../public/assets/exacommerce/coco.webp";
import dashboardImg from "../../public/assets/exacommerce/dashboard.webp";
import editorImg from "../../public/assets/exacommerce/editor.webp";
import heroImg from "../../public/assets/exacommerce/hero.webp";
import includedImg from "../../public/assets/exacommerce/included.webp";
import mobileImg from "../../public/assets/exacommerce/mobile.webp";
import havenImg from "../../public/assets/exacommerce/tpl-haven.webp";
import kopiteraImg from "../../public/assets/exacommerce/tpl-kopitera.webp";
import nexusImg from "../../public/assets/exacommerce/tpl-nexus.webp";
import silkImg from "../../public/assets/exacommerce/tpl-silkstone.webp";
import eliteImg from "../../public/assets/exacommerce/tpl-elitebrew.webp";

export type Item = { t: string; d: string };
export type Qa = { q: string; a: string };

/* ───────── Fakta bersama (katalog & proposal) ───────── */

export const PRICE = {
    amount: "Rp2.999.999",
    /** Harga normal yang dicoret di landing (permintaan 8 Des 2026). */
    original: "Rp5.000.000",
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
/** Catatan di bawah contoh desain (landing & proposal). */
export const TEMPLATE_NOTE = "Contoh memakai merek fiktif, bukan klien.";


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
    title: "Exa Commerce · Tinggal terima pesanan, sisanya kami urus",
    description:
        "Website & toko online untuk bisnis Indonesia. Kami yang membangun, Anda tinggal menerima pesanan. Rp2.999.999 tahun pertama, domain, hosting & pemeliharaan sudah termasuk.",
};

export const WA = {
    hero: "Halo Exa Commerce, saya mau konsultasi website & toko online.",
    price: "Halo Exa Commerce, saya mau ambil paket Rp2.999.999.",
    template: "Halo Exa Commerce, saya mau diskusi desain website untuk usaha saya.",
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
    title: "Contoh arah desain",
    lead: "Lima contoh arah desain untuk industri berbeda. Website Anda tetap disesuaikan dengan logo, warna, foto, dan produk Anda sendiri, bukan templat mentah. Industri belum ada? Kami rancang khusus.",
};

export const PORTFOLIO = {
    title: "Website yang sudah kami bangun",
    lead: "Kunjungi website kelima klien kami dan nilai sendiri hasilnya.",
};

export const PRICING = {
    title: "Rp2.999.999 untuk tahun pertama",
    lead: "Kurang dari Rp9 ribu per hari, untuk seluruh isi paket. Tahun berikutnya Rp2.000.000.",
    processTitle: "Tayang dalam sekitar tiga minggu",
    needsTitle: "Yang kami perlukan dari Anda",
    cta: "Ambil paket via WhatsApp",
};

export const FAQ_HEAD = { title: "Pertanyaan yang sering muncul", aside: "Belum menemukan jawabannya? Tanyakan langsung, kami balas lewat WhatsApp.", cta: "Tanya via WhatsApp" };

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

import heroMiringImg from "../../public/assets/exacommerce/hero/beranda-miring.webp";
import heroKartuImg from "../../public/assets/exacommerce/hero/kartu.webp";
import heroMintaImg from "../../public/assets/exacommerce/hero/minta.webp";
import heroProdukImg from "../../public/assets/exacommerce/hero/produk.webp";
import etalaseBahasaImg from "../../public/assets/exacommerce/etalase/1-dua-bahasa.webp";
import etalaseKatalogImg from "../../public/assets/exacommerce/etalase/2-katalog.webp";
import etalasePermintaanImg from "../../public/assets/exacommerce/etalase/3-permintaan.webp";
import siteCocoImg from "../../public/assets/exacommerce/live/site-coco.webp";
import siteHancocoImg from "../../public/assets/exacommerce/live/site-hancoco.webp";
import siteJmImg from "../../public/assets/exacommerce/live/site-jm.webp";
import siteKokitopiaImg from "../../public/assets/exacommerce/live/site-kokitopia.webp";
import siteSpjImg from "../../public/assets/exacommerce/live/site-spj.webp";

export const NAV = [
    { href: "#platform", label: "Platform" },
    { href: "#klien", label: "Situs klien" },
    { href: "#etalase", label: "Studi kasus" },
    { href: "#harga", label: "Harga" },
    { href: "#tanya", label: "Tanya jawab" },
];

export const LP_HERO = {
    title: "Tinggal terima pesanan, sisanya kami urus",
    /** Posisi ala Expatify ke Shopify: Exa Commerce = tim pengerja, Exantara = platformnya. Header tetap "Exa Commerce". */
    lead: "Kami **tim resmi Exantara** yang membangun website & toko online untuk usaha di semua sektor, dari desain, domain, dan input produk sampai pelatihan tim Anda.",
    price: PRICE.amount,
    priceWas: PRICE.original,
    priceNote: "untuk tahun pertama, ==kurang dari Rp9 ribu per hari==. Domain, hosting, toko online, dan pemeliharaan sudah termasuk.",
    cta: "Konsultasi gratis via WhatsApp",
    /** Poin centang di hero (gaya halaman produk Mekari): semuanya fakta paket. */
    /** Bahasa awam, tanpa istilah teknis (hosting, domain) di poin pertama. 10 bahasa = SUPPORTED_LOCALES (src/constants/locales.ts). */
    points: ["Alamat website .com, server, dan perawatan sudah termasuk", "Toko online yang menerima transfer bank & QRIS", "Bisa tampil dalam 10 bahasa, termasuk Indonesia & Inggris", "Siap dipakai dalam sekitar tiga minggu"],
    domain: "cocokatapiang.com",
    /**
     * Gambar hero tajam di semua ukuran: semua tangkapan diambil langsung dari cocokatapiang.com (22 Des 2026) per elemen
     * dengan deviceScaleFactor 2–3, disajikan next/image (srcset, kualitas 90). Kemiringan jendela di-render KE DALAM gambar
     * (browser headless 3×, latar transparan), bukan transform CSS, supaya tidak di-resample jadi buram.
     */
    img: heroMiringImg,
    imgAlt: "Beranda website Coco Katapiang buatan Exa Commerce, dalam jendela browser",
    /** Panel yang "keluar" dari layar (pola hero Expatify). `m: false` = disembunyikan di HP supaya dua panel lain cukup besar. */
    cards: [
        { key: "produk", img: heroProdukImg, alt: "Halaman produk Copra Regular Grade dengan harga on request dan tombol Add to Inquiry", m: true },
        { key: "kartu", img: heroKartuImg, alt: "Kartu produk Coconut Briquettes di katalog, dengan tombol Add to Inquiry", m: false },
        { key: "minta", img: heroMintaImg, alt: "Formulir permintaan penawaran untuk pembeli", m: true },
    ],
    /** Tanda platform di lingkaran (padanan logo Shopify di hero Expatify). */
    platformLabel: "Dibangun di platform Exantara",
    note: "Tangkapan layar cocokatapiang.com, Desember 2026.",
};

/** Satu langkah Etalase: gambar komposisi UI asli (bingkai browser + panel diperbesar, tanpa ilustrasi buatan). */
export type ShowStep = { t: string; d: string; img: StaticImageData; alt: string; /** Keterangan kecil, mis. penanda contoh. */ note?: string };

export const SHOWCASE = {
    title: "Dari kunjungan pertama sampai permintaan penawaran",
    lead: "Contoh pada langkah 1–5 berasal dari website asli **Coco Katapiang**, produsen kopra, arang tempurung, dan briket kelapa dari Padang Pariaman. Exa Commerce membangun website Coco Katapiang, yang kini menerima pembeli dari dalam dan luar negeri.",
    // 1–3 dari sisi pembeli, 4–5 dari sisi pemilik. Judul menyebut hasil, bukan tugas.
    steps: [
        {
            t: "Satu website, dua bahasa",
            d: "Pembeli asing membaca bahasa Inggris, pembeli lokal bahasa Indonesia, dengan foto dan cerita usaha yang sama. Pindah bahasa cukup satu klik.",
            img: etalaseBahasaImg,
            alt: "Website Coco Katapiang berdampingan dalam bahasa Indonesia dan bahasa Inggris, dengan pilihan bahasa",
        },
        {
            t: "Katalog yang mudah dicari",
            d: "Kategori dan pencarian membantu pembeli menemukan produk sendiri. Harga boleh ditampilkan, atau ditandai “On request”.",
            img: etalaseKatalogImg,
            alt: "Katalog Coco Katapiang dengan filter kategori dan pencarian, hasil pencarian copra, dan halaman produk dengan harga on request",
        },
        {
            t: "Permintaan penawaran masuk saat Anda tidur",
            d: "Formulir minta penawaran terbuka 24 jam, dan setiap permintaan masuk sebagai notifikasi. ==Besok pagi Anda tinggal membalas.==",
            img: etalasePermintaanImg,
            alt: "Formulir permintaan penawaran Coco Katapiang dan daftar notifikasi permintaan baru yang masuk dini hari",
            note: "Nama dan jam pada notifikasi adalah contoh.",
        },
        {
            t: "Harga dan foto selalu terbaru",
            d: "Ganti teks, foto, atau harga langsung dari halamannya, tanpa koding dan tanpa menunggu kami. Perubahan langsung tayang.",
            img: editorImg,
            alt: EDITOR.imgAlt,
        },
        {
            t: "Tahu produk mana yang paling dicari",
            d: "Jumlah pengunjung, tren harian, dan halaman yang paling sering dibuka. Keputusan pemasaran jadi berdasarkan data.",
            img: dashboardImg,
            alt: DASHBOARD.imgAlt,
        },
    ] as ShowStep[],
};

export type SiteCard = Client & { img: StaticImageData };
export const SITES = {
    title: "Situs yang sudah kami bangun",
    lead: "Semuanya berjalan di platform Exantara. Kunjungi website kelima klien kami dan nilai sendiri hasilnya.",
    items: [
        { ...CLIENTS[0], img: siteCocoImg },
        { ...CLIENTS[1], img: siteHancocoImg },
        { ...CLIENTS[2], img: siteSpjImg },
        { ...CLIENTS[3], img: siteKokitopiaImg },
        { ...CLIENTS[4], img: siteJmImg },
    ] as SiteCard[],
};

export const PACKAGE = {
    title: "Satu paket, semua termasuk",
    lead: "==Tanpa biaya tambahan== untuk toko online, domain, hosting, atau pemeliharaan.",
    groups: [
        { t: "Tampil", items: ["Desain sesuai merek", "Domain .com", "Hosting & keamanan", "Pemeliharaan", "Indonesia & Inggris", "SEO & Search Console"] },
        { t: "Jualan", items: ["Katalog produk", "Toko online & keranjang", "Transfer bank & QRIS", "Ongkir otomatis", "Permintaan harga", "Tombol WhatsApp"] },
        { t: "Untuk tim Anda", items: ["Editor tanpa koding", "Dasbor pengunjung", "Input konten & pelatihan"] },
    ],
    total: `${PRICE.amount} untuk tahun pertama, sudah termasuk semua isi Tampil, Jualan, dan Untuk tim Anda.`,
};

export const PRICE_SEC = {
    title: "Harga",
    amount: PRICE.amount,
    was: PRICE.original,
    first: "tahun pertama",
    perDay: "==Kurang dari Rp9 ribu per hari==, semua sudah termasuk. Satu pelanggan baru sudah menutupnya.",
    renewal: `Tahun berikutnya ${PRICE.renewal}/tahun: domain, hosting, pemeliharaan, dan keamanan tetap aktif.`,
    cta: PRICING.cta,
    processTitle: PRICING.processTitle,
    needsTitle: "Yang perlu Anda siapkan",
};

export const CLOSE = {
    title: "Kirim “WEBSITE” ke WhatsApp kami",
    lead: FINAL.lead,
    contactLabel: FINAL.contactLabel,
    team: "Tim Exantara",
    cta: FINAL.cta,
    tagline: "Dicari. Dipercaya. Dihubungi.",
};

/**
 * Contoh arah desain di landing: 4 templat PDF + Elite Brew dari exantara.com/tema. Proposal tetap 4 (mengikuti PDF).
 * Di landing tidak disebut "templat" supaya tidak terkesan website jadi-jadian: tiap website disesuaikan dengan merek klien.
 */
export const LP_TEMPLATES: Template[] = [
    ...TEMPLATES,
    { name: "Elite Brew", kind: "Roastery & perlengkapan kopi", domain: "exantara.com/roastery", img: eliteImg },
];

/* ───────── Posisi terhadap Exantara (pola Expatify ke Shopify) ───────── */

/** Section "Platform": membedakan apa yang disediakan platform dan apa yang dikerjakan tim. */
export const PLATFORM = {
    title: "Platformnya Exantara, pengerjaannya kami",
    lead: "Exantara adalah platform website dan toko online untuk usaha Indonesia, yang bisa dipakai sendiri mulai dari paket gratis. Exa Commerce adalah tim Exantara yang mengerjakannya untuk Anda.",
    sides: [
        {
            t: "Exantara, platformnya",
            d: "Editor tanpa koding, toko online dengan keranjang, pembayaran transfer bank & QRIS, ongkir otomatis, dua bahasa, dan dasbor pengunjung.",
        },
        {
            t: "Exa Commerce, timnya",
            d: "Kami merancang sesuai merek, memasang domain .com, memasukkan produk awal, melatih tim Anda, lalu merawat situsnya setelah tayang.",
        },
    ] as Item[],
    link: "Kenali platform Exantara",
};

/** FAQ landing = FAQ bersama + pertanyaan posisi. Proposal tetap memakai FAQ. JSON-LD & llms.txt mengikuti LP_FAQ. */
export const LP_FAQ: Qa[] = [
    ...FAQ.slice(0, 2),
    {
        q: "Apa bedanya dengan daftar sendiri di Exantara?",
        a: "Di Exantara Anda bisa membuat website sendiri, mulai dari paket gratis. Dengan Exa Commerce, tim kami yang mengerjakan desain, domain, input produk, dan pelatihan, lalu merawat situsnya setelah tayang.",
    },
    ...FAQ.slice(2).map((f) =>
        f.q === "Sebagian pembeli kami dari luar negeri."
            ? { q: "Pembeli kami ada yang dari luar negeri. Bisa?", a: "Bisa. Website dapat tampil dalam beberapa bahasa sekaligus, misalnya Indonesia dan Inggris, dengan pilihan hingga 10 bahasa. Pembeli tinggal memilih bahasanya." }
            : f,
    ),
];

/** Proses landing: tiga minggu, satu langkah per tahap (tanpa "Minggu 1" ganda). */
export const LP_STEPS = [
    { when: "Minggu 1", t: "Kenalan & kumpulkan materi", d: "Kami pelajari usaha, produk, dan pembeli Anda. Anda kirim logo, foto, dan daftar produk." },
    { when: "Minggu 2", t: "Kami bangun, Anda tinjau", d: "Website dan toko dibangun. Anda melihat hasilnya dan memberi masukan." },
    { when: "Minggu 3", t: "Uji, latih, tayang", d: "Semua diuji, tim Anda dilatih sekitar 2 jam, lalu website tayang." },
];

export const FOOTER = {
    about: "Layanan pembuatan website & toko online dari Exantara, untuk usaha di semua sektor.",
    navTitle: "Halaman",
    contactTitle: "Hubungi",
    platformTitle: "Platform",
    poweredBy: "Dibangun di platform Exantara",
    consult: "Konsultasi gratis",
    themes: "Lihat contoh tema",
};

/** Harga: SATU paket, dijelaskan per tahun (tahun pertama vs tahun berikutnya), satu tombol. */
export const PLANS = {
    title: "Harga",
    lead: "Satu paket, semua termasuk. Tanpa biaya tambahan untuk toko online, domain, hosting, atau pemeliharaan.",
    name: "Website & toko online",
    years: [
        { label: "Tahun pertama", was: PRICE.original, amount: PRICE.amount, unit: "", d: "Kurang dari Rp9 ribu per hari. Termasuk desain, pembangunan, input konten, dan pelatihan." },
        { label: "Tahun berikutnya", amount: PRICE.renewal, unit: "per tahun", d: "Domain, hosting, pemeliharaan, dan keamanan tetap aktif." },
    ],
    includedTitle: "Yang Anda dapatkan",
    /**
     * Manfaat ala halaman paket premium (Telegram Premium, X Premium): judul jelas + satu kalimat awam, tanpa kelompok.
     * Isinya sama dengan PACKAGE.groups (fakta paket), hanya ditulis ulang. `i` = ikon.
     */
    benefits: [
        { i: "brush", t: "Desain sesuai merek Anda", d: "Dibuat dari logo, warna, dan foto usaha Anda." },
        { i: "globe", t: "Alamat website .com sendiri", d: "Nama domain .com untuk usaha Anda, sudah termasuk." },
        { i: "shield", t: "Selalu online, aman, dan dirawat", d: "Server, keamanan, dan perawatan kami yang urus." },
        { i: "cart", t: "Toko online lengkap", d: "Katalog produk, keranjang belanja, dan ongkir yang dihitung otomatis." },
        { i: "card", t: "Terima transfer bank & QRIS", d: "Pembeli bisa langsung membayar pesanannya." },
        { i: "chat", t: "Minta harga & chat WhatsApp", d: "Pembeli bisa minta penawaran atau menghubungi Anda dari setiap halaman." },
        { i: "lang", t: "Tampil dalam banyak bahasa", d: "Pilih hingga 10 bahasa, termasuk Indonesia & Inggris." },
        { i: "search", t: "Mudah ditemukan di Google", d: "Pengaturan SEO dasar dan terhubung ke Google Search Console." },
        { i: "edit", t: "Ubah sendiri tanpa koding", d: "Ganti teks, foto, dan harga lewat editor kapan saja." },
        { i: "chart", t: "Lihat jumlah pengunjung", d: "Dasbor berisi jumlah kunjungan dan halaman yang paling sering dibuka." },
        { i: "teach", t: "Kami isi & ajari tim Anda", d: "Produk awal kami masukkan, lalu tim Anda dilatih sampai bisa." },
    ],
    cta: "Ambil paket via WhatsApp",
    processTitle: PRICING.processTitle,
    needsTitle: "Yang perlu Anda siapkan",
};

/** Sticky bar HP: harga per hari, sama dengan ExaPOS & Exa Media. */
export const LP_STICKY = { title: "Kurang dari Rp9rb\u2011an/hari", label: "Konsultasi gratis" };


/* ───────── Situs multi halaman (pola expatify.co.id) ─────────
   Header: Layanan, Harga, Hasil kerja ▾, Tentang ▾, Kontak + tombol WhatsApp. Setiap halaman berakhir dengan ajakan
   ke /kontak atau WhatsApp. Isi halaman memakai fakta yang sudah ada di file ini; jangan menambah klaim tanpa data. */

export type NavLink = { href: string; label: string; d?: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

export const SITE_NAV: NavItem[] = [
    { href: "/layanan", label: "Layanan" },
    { href: "/harga", label: "Harga" },
    {
        label: "Hasil kerja",
        children: [
            { href: "/situs-klien", label: "Situs klien", d: "Lima website klien yang sudah tayang" },
            { href: "/studi-kasus", label: "Studi kasus", d: "Cara kami membangun website klien" },
        ],
    },
    {
        label: "Tentang",
        children: [
            { href: "/tentang", label: "Tentang kami", d: "Tim resmi Exantara" },
            { href: "/tanya-jawab", label: "Tanya jawab", d: "Jawaban untuk pertanyaan umum" },
        ],
    },
    { href: "/kontak", label: "Kontak" },
];

/** Beranda: empat pintu masuk (padanan "Why Choose Us?" Expatify), lalu ajakan "kebutuhan lain". */
export const HOME = {
    tilesTitle: "Mulai dari mana?",
    tilesLead: "Pilih yang paling sesuai dengan kebutuhan Anda sekarang.",
    tiles: [
        { href: "/layanan", t: "Website & toko online baru", d: "Desain, domain, toko, input produk, dan pelatihan. Kami yang kerjakan.", cta: "Lihat layanan" },
        { href: "/harga", t: "Satu paket, harga jelas", d: `${PRICE.amount} untuk tahun pertama, ${PRICE.renewal} per tahun berikutnya.`, cta: "Lihat harga" },
        { href: "/situs-klien", t: "Lihat hasil kerja kami", d: "Kunjungi website klien yang sudah tayang dan nilai sendiri hasilnya.", cta: "Lihat situs klien" },
        { href: "/tanya-jawab", t: "Masih ada pertanyaan?", d: "Lama pengerjaan, domain, biaya, dan hal lain yang sering ditanyakan.", cta: "Baca tanya jawab" },
    ],
    caseLink: "Baca studi kasus lengkap",
    sitesLink: "Lihat semua situs klien",
    packageLink: "Lihat isi paket",
    other: { title: "Kebutuhan Anda berbeda?", lead: "Ceritakan usaha dan kebutuhan Anda. Kami bantu cari jalan yang paling pas.", cta: "Ceritakan kebutuhan Anda" },
};

/** /layanan */
export const SERVICES_PAGE = {
    title: "Layanan Exa Commerce",
    lead: "Kami membangun website dan toko online usaha Anda di platform Exantara, lalu merawatnya setelah tayang. Anda cukup menyiapkan materi.",
    metaDescription: "Jasa pembuatan website & toko online dari tim resmi Exantara: desain sesuai merek, toko online, domain .com, hosting, input produk, pelatihan, dan perawatan.",
    listTitle: "Yang kami kerjakan",
    list: [
        { t: "Desain sesuai merek", d: "Halaman dirancang dari logo, warna, foto, dan produk Anda, bukan templat mentah." },
        { t: "Website & toko online", d: "Katalog produk, keranjang belanja, transfer bank & QRIS, dan ongkir yang dihitung otomatis." },
        { t: "Domain, hosting & keamanan", d: "Domain .com, server, dan keamanan kami pasang lalu kami rawat." },
        { t: "Banyak bahasa & mudah dicari", d: "Tampil hingga 10 bahasa, dengan SEO dasar dan Google Search Console." },
        { t: "Input konten & pelatihan", d: "Produk awal kami masukkan, lalu tim Anda dilatih sekitar 2 jam." },
        { t: "Perawatan setelah tayang", d: "Situs tetap kami rawat. Anda tinggal fokus menerima pesanan." },
    ] as Item[],
    afterTitle: "Setelah tayang, Anda yang pegang kendali",
    afterLead: "Semua alat di bawah ini sudah termasuk paket, dan bisa dipakai tim Anda sendiri.",
    ctaTitle: "Siap mulai?",
    ctaLead: "Lihat harga paket, atau ceritakan kebutuhan Anda lebih dulu.",
    consult: "Konsultasi gratis via WhatsApp",
    priceLink: "Lihat harga paket",
};

/** /harga */
export const PRICE_PAGE = {
    metaDescription: `Satu paket website & toko online: ${PRICE.amount} untuk tahun pertama (kurang dari Rp9 ribu per hari), ${PRICE.renewal} per tahun berikutnya. Domain, hosting, dan pemeliharaan sudah termasuk.`,
    faqTitle: "Soal biaya",
    unsure: { title: "Belum yakin paket ini cocok?", lead: "Ceritakan usaha Anda. Kami bantu menilai apakah paket ini pas, tanpa kewajiban.", cta: "Konsultasi dulu" },
};

/** /situs-klien (padanan "Built by expatify") */
export const SITES_PAGE = {
    title: "Situs klien",
    lead: "Website yang sudah kami bangun dan sedang dipakai klien. Semuanya berjalan di platform Exantara; kunjungi dan nilai sendiri hasilnya.",
    metaDescription: "Website klien yang dibangun Exa Commerce: Coco Katapiang, Hancoco, SPJ Teak Furniture, Kokitopia, dan Java Management.",
    cta: { title: "Website Anda berikutnya?", lead: "Ceritakan usaha Anda, kami rekomendasikan arah desain yang paling pas.", wa: "Diskusikan desain", contact: "Ceritakan kebutuhan Anda" },
};

/** /studi-kasus */
export const CASES_PAGE = {
    title: "Studi kasus",
    lead: "Cara kami membangun website klien, dari kebutuhan usahanya sampai yang bisa dilakukan pembelinya sekarang.",
    metaDescription: "Studi kasus Exa Commerce: bagaimana website dan toko online klien dibangun di platform Exantara.",
    read: "Baca studi kasus",
    sitesLink: "Lihat semua situs klien",
};

/** /studi-kasus/coco-katapiang */
export const COCO_CASE = {
    slug: "coco-katapiang",
    client: "Coco Katapiang",
    title: CASE.title,
    body: CASE.body,
    tags: CASE.tags,
    domain: CASE.link,
    img: CASE.img,
    imgAlt: CASE.imgAlt,
    metaDescription: "Studi kasus Exa Commerce: website dua bahasa Coco Katapiang dengan toko, permintaan penawaran, dan dasbor pengunjung.",
    servicesTitle: "Yang kami kerjakan",
    visit: "Kunjungi cocokatapiang.com",
    stepsTitle: "Yang bisa dilakukan pembeli sekarang",
    ctaTitle: "Ingin website seperti ini?",
    ctaLead: "Ceritakan usaha Anda. Kami tunjukkan bagaimana website Anda bisa bekerja.",
    contact: "Ceritakan kebutuhan Anda",
};

/** /tentang (padanan "Meet Our Team"; tanpa daftar tim karena belum ada data yang boleh ditampilkan) */
export const ABOUT_PAGE = {
    title: "Tentang Exa Commerce",
    lead: "Exa Commerce adalah tim resmi Exantara yang mengerjakan website & toko online untuk usaha di semua sektor, dari desain sampai perawatan setelah tayang.",
    metaDescription: "Exa Commerce adalah tim resmi Exantara yang membangun dan merawat website & toko online untuk usaha Indonesia.",
    howTitle: "Cara kami bekerja",
    how: [
        { t: "Satu paket, harga jelas", d: `${PRICE.amount} untuk tahun pertama, sudah termasuk toko online, domain, hosting, dan pemeliharaan. Tidak ada biaya tersembunyi.` },
        { t: "Di platform kami sendiri", d: "Website dibangun di Exantara, platform yang kami kembangkan, jadi perbaikan dan pembaruan tidak bergantung pada pihak lain." },
        { t: "Mendampingi setelah tayang", d: "Tim Anda kami latih sampai bisa mengubah isi sendiri, dan situsnya tetap kami rawat." },
    ] as Item[],
    sitesLink: "Lihat website yang sudah kami bangun",
    cta: { title: "Mari bekerja sama", lead: "Ceritakan usaha Anda. Konsultasi pertama gratis, tanpa kewajiban.", contact: "Ke halaman kontak" },
};

/** /tanya-jawab */
export const FAQ_PAGE = {
    title: "Tanya jawab",
    lead: "Jawaban untuk pertanyaan yang paling sering kami terima. Belum terjawab? Tanyakan langsung lewat WhatsApp.",
    metaDescription: "Tanya jawab seputar jasa pembuatan website & toko online Exa Commerce: lama pengerjaan, domain, biaya, bahasa, dan toko online.",
    form: "Isi formulir kontak",
};

/** /kontak: formulir yang membuka WhatsApp dengan pesan terisi (tanpa server, tidak ada data yang disimpan). */
export const CONTACT_PAGE = {
    title: "Kontak",
    lead: "Ceritakan usaha dan kebutuhan Anda. Formulir ini membuka WhatsApp dengan pesan yang sudah terisi, jadi tim kami bisa langsung membalas.",
    metaDescription: "Hubungi tim Exa Commerce lewat WhatsApp untuk konsultasi gratis pembuatan website & toko online.",
    direct: "Hubungi langsung",
    team: "Tim Exantara",
    nextTitle: "Setelah Anda mengirim",
    next: [
        { t: "WhatsApp terbuka", d: "Pesan berisi data dari formulir sudah terisi. Tinggal tekan kirim." },
        { t: "Tim kami membalas", d: "Kami pelajari usaha dan kebutuhan Anda." },
        { t: "Konsultasi gratis", d: "Kami rekomendasikan desain dan langkah berikutnya, tanpa kewajiban." },
    ] as Item[],
    form: {
        title: "Mulai percakapan",
        name: "Nama Anda",
        business: "Nama usaha",
        sector: "Bidang usaha",
        sectorHint: "Misalnya kopi, furnitur, fesyen",
        need: "Yang Anda butuhkan",
        needs: ["Website & toko online baru", "Memperbarui website yang sudah ada", "Tanya harga & paket", "Lainnya"],
        domain: "Sudah punya domain?",
        domains: ["Belum", "Sudah"],
        message: "Ceritakan sedikit tentang kebutuhan Anda",
        messageHint: "Produk yang dijual, target pembeli, atau tenggat waktu",
        submit: "Kirim lewat WhatsApp",
        note: "Tidak ada data yang disimpan di halaman ini. Pesan dikirim dari WhatsApp Anda sendiri.",
        required: "Wajib diisi",
    },
};

export const SITE_FOOTER = {
    cols: [
        { title: "Layanan", links: [{ href: "/layanan", label: "Layanan" }, { href: "/harga", label: "Harga" }, { href: "/situs-klien", label: "Contoh desain" }] },
        { title: "Hasil kerja", links: [{ href: "/situs-klien", label: "Situs klien" }, { href: "/studi-kasus", label: "Studi kasus" }] },
        { title: "Perusahaan", links: [{ href: "/tentang", label: "Tentang kami" }, { href: "/tanya-jawab", label: "Tanya jawab" }, { href: "/kontak", label: "Kontak" }] },
    ],
};
