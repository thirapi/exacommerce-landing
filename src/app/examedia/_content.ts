// Copy landing Exa Media (Bahasa Indonesia).
// Format: **tebal**, ==stabilo== (kalimat penting, warna biru-ungu Exantara), _miring_.
//
// Fakta paket: kelola sosmed Rp2 jt/bulan (16 feed, 4 Reels, 12 Story); video company
// profile Rp5 jt/video (1 utama + 3 pendek). Label "Paling dipilih" hanya bila memang
// paket terlaris (SHOW_POPULAR_LABEL). Tidak menjanjikan angka followers/penjualan.

import type { Shape } from "@/components/count-shapes";
import type { Qa } from "@/components/letter";

/** Tampilkan label "Paling dipilih" di paket sosmed. Matikan bila belum ada datanya. */
export const SHOW_POPULAR_LABEL = true;

export const META = {
    title: "Exa Media · Kelola Sosmed & Video Company Profile",
    description:
        "Kelola media sosial 32 konten/bulan mulai Rp2 juta dan video company profile Rp5 juta. Dikerjakan satu tim kreatif lengkap. Konsultasi gratis.",
};

export const WA = {
    consult: "Halo Exa Media, saya mau konsultasi gratis untuk konten bisnis saya.",
    social: "Halo Exa Media, saya tertarik paket kelola sosmed Rp2 juta/bulan.",
    video: "Halo Exa Media, saya tertarik video company profile Rp5 juta.",
};

export const HERO = {
    kicker: "Kelola sosmed & video company profile",
    title: "Produk Anda bagus. Pastikan Instagram Anda juga.",
    lead: "Kelola media sosial dan video company profile untuk bisnis Anda: ==32 konten setiap bulan==, dikerjakan satu tim kreatif lengkap.",
    sub: "Anda fokus jualan, kami yang urus kontennya.",
    cta: "Konsultasi gratis via WhatsApp",
    note: "Kelola sosmed Rp2 juta/bulan, kurang dari Rp67 ribu per hari. Video company profile Rp5 juta/video.",
    noteLink: "Lihat paket",
};

export const STORY = {
    title: "Dua toko. Produk sama bagus. Satu sepi, satu ramai.",
    paras: [
        "Rasa kuenya sama enak. Harganya mirip. Pemiliknya sama-sama kerja keras dari subuh.",
        "Bedanya cuma satu: toko pertama posting di Instagram _kalau sempat_. Toko kedua ==tampil rapi setiap hari==, dengan video yang bikin lapar dan promo yang jelas.",
    ],
    shops: [
        { name: "Toko pertama", last: "Posting terakhir 3 minggu lalu", posted: [true, false, false, false, true, false, false, false, false] },
        { name: "Toko kedua", last: "Posting terakhir hari ini", posted: [true, true, true, true, true, true, true, true, true] },
    ],
    question: "Saat seseorang mencari kue ulang tahun untuk anaknya, toko mana yang dia hubungi?",
};

/**
 * Foto ilustrasi untuk feed "toko kedua" (hero & cerita) dan contoh hasil video di paket.
 * Sementara pakai foto stok Unsplash (lihat public/assets/examedia/CREDITS.md).
 * Ganti file di public/assets/examedia/ dengan konten klien asli begitu ada izinnya.
 */
export type FeedPhoto = { src: string; alt: string; reel?: boolean };

const photo = (n: number, alt: string, reel?: boolean): FeedPhoto => ({ src: `/assets/examedia/feed-${String(n).padStart(2, "0")}.webp`, alt, reel });

export const FEED = {
    /** Sembilan postingan terakhir toko yang rutin posting. `reel` = tampil dengan tanda Reels. */
    busy: [
        photo(1, "Kue ulang tahun dan cupcake warna pastel"),
        photo(2, "Kue cokelat berlapis krim", true),
        photo(3, "Cupcake krim merah muda dengan ceri"),
        photo(4, "Penjual menata roti di etalase toko"),
        photo(5, "Cupcake dengan lilin kembang api", true),
        photo(6, "Croissant dan stroberi di piring"),
        photo(7, "Potongan kue cokelat"),
        photo(8, "Kotak berisi cupcake warna-warni"),
        photo(9, "Roti dan croissant baru matang"),
    ],
    /** Lima postingan toko yang posting "kalau sempat" (Instagram menyusunnya rapat dari kiri atas). */
    quiet: [
        photo(16, "Muffin cokelat di meja"),
        photo(10, "Croissant dan selai madu"),
        photo(17, "Cupcake krim biru"),
        photo(15, "Potongan kue cokelat dengan ceri"),
        photo(18, "Kue di rak saji"),
    ],
    /** Foto untuk gambaran isi paket: 16 feed, 4 Reels, 12 Story (diambil bergiliran dari foto feed). */
    pool: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18].map((n) => photo(n, "")),
    /** Contoh hasil satu kali syuting: satu video utama dan tiga video pendek. */
    video: {
        main: { src: "/assets/examedia/video-wide.webp", alt: "Cuplikan video utama: suasana toko roti" },
        shorts: [photo(12, "Video pendek: croissant di tangan"), photo(13, "Video pendek: cupcake berlilin"), photo(14, "Video pendek: cupcake taburan warna")],
    },
};

/**
 * Isi tiruan layar profil Instagram dua toko fiktif dari cerita. Hanya ilustrasi UI, bukan data klien.
 * Jumlah pengikut sengaja dibuat mirip: bedanya ada di keaktifan posting, bukan janji angka followers.
 */
export const PROFILES = {
    quiet: {
        handle: "tokopertama",
        name: "Toko Pertama",
        category: "Toko kue",
        bio: ["Kue ulang tahun"],
        stats: { posts: "5", followers: "1.204", following: "96" },
        highlights: [] as { label: string; src: string }[],
    },
    busy: {
        handle: "tokokedua",
        name: "Toko Kedua",
        category: "Toko kue",
        bio: ["Kue ulang tahun & hampers", "Pesan H-2 lewat WhatsApp"],
        stats: { posts: "186", followers: "1.312", following: "88" },
        highlights: [
            { label: "Menu", src: FEED.busy[0].src },
            { label: "Testimoni", src: FEED.busy[3].src },
            { label: "Promo", src: FEED.busy[7].src },
            { label: "Lokasi", src: FEED.busy[8].src },
        ],
    },
    /** Pencarian Instagram calon pembeli (bagian "pelanggan yang batal membeli"). */
    search: "kue ulang tahun",
};

export const PROBLEM = {
    title: "Pelanggan yang batal membeli tidak pernah bilang alasannya.",
    body: "Mereka tidak menelepon untuk bilang _“Saya nggak jadi beli karena Instagram Anda sepi.”_ Mereka cukup menutup aplikasi, lalu ==membuka akun kompetitor Anda.==",
    triedLabel: "Mungkin Anda sudah pernah mencoba:",
    tried: [
        "**Posting sendiri:** semangat di minggu pertama, lalu tenggelam oleh kesibukan.",
        "**Minta tolong karyawan:** jalan sebentar, lalu berhenti karena “lagi sibuk”.",
        "**Mau rekrut admin konten:** gajinya jutaan, dan satu orang jarang bisa desain, edit video, dan menulis sekaligus.",
    ],
    closer: "==Bukan karena Anda malas.== Mengurus konten memang pekerjaan penuh waktu, dan Anda sudah punya pekerjaan penuh waktu: menjalankan bisnis.",
};

export const MONTH = {
    title: "Bulan depan, cukup 10 menit untuk urusan konten.",
    steps: [
        { when: "Awal bulan", what: "**Anda setujui.** Kalender konten dikirim ke Anda. Baca, setujui, selesai." },
        { when: "Sepanjang bulan", what: "**Kami jalankan.** Desain, Reels, dan Story tayang rutin. Akun Anda hidup tanpa Anda sentuh." },
        { when: "Akhir bulan", what: "**Anda lihat hasilnya.** Laporan performa: berapa yang melihat, konten mana yang paling disukai, dan apa yang ditingkatkan bulan depan." },
    ],
    closer: "Tidak perlu buka Canva. Tidak perlu begadang edit video. ==Bisnis Anda tetap terlihat seperti brand besar.==",
};

export type Package = {
    id: string;
    label?: string;
    title: string;
    amount: string;
    unit: string;
    per: string;
    /** `shape` = bentuk konten yang digambar di samping angka (lihat components/count-shapes.tsx). */
    counts: { n: string; what: string; shape: Shape }[];
    includes: string[];
    quote?: string;
    excludes: string;
    cta: string;
    wa: string;
    ctaKey: string;
};

export const PACKAGES: Package[] = [
    {
        id: "paket",
        label: SHOW_POPULAR_LABEL ? "Paling dipilih" : undefined,
        title: "Kelola Media Sosial",
        amount: "Rp2 jt",
        unit: "/bulan",
        per: "==Kurang dari Rp67 ribu per hari==, sekitar Rp62 ribu per konten. Dikerjakan satu tim: strategist, desainer, copywriter, video editor.",
        counts: [
            { n: "16", what: "desain feed & carousel", shape: "feed" },
            { n: "4", what: "video Reels", shape: "reel" },
            { n: "12", what: "Instagram Story", shape: "story" },
        ],
        includes: [
            "Strategi & kalender konten bulanan",
            "Caption yang menjual + riset hashtag",
            "Penjadwalan & posting di Instagram, plus repost ke Facebook",
            "Laporan performa bulanan",
            "Revisi hingga 2 kali per konten",
        ],
        excludes: "Belum termasuk biaya iklan berbayar, sesi foto/video di lokasi, dan admin balas DM/komentar.",
        cta: "Mulai kelola sosmed",
        wa: WA.social,
        ctaKey: "social",
    },
    {
        id: "video",
        title: "Video Company Profile",
        amount: "Rp5 jt",
        unit: "/video",
        per: "Satu syuting, empat video. Sekitar Rp1,25 juta per video.",
        counts: [
            { n: "1", what: "video utama 2–3 menit", shape: "wide" },
            { n: "3", what: "video pendek untuk Reels & TikTok (bonus)", shape: "short" },
        ],
        includes: [
            "Konsep & naskah, dibuat bersama Anda",
            "Syuting 1 hari (maks. 8 jam), hingga 2 lokasi dalam kota, 2 kamera",
            "Video Full HD, color grading, teks animasi, logo, dan musik bebas royalti",
            "Revisi hingga 2 kali",
        ],
        quote: "Satu video untuk meyakinkan klien besar. Tiga video pendek untuk menjaring pelanggan baru.",
        excludes: "Belum termasuk drone, talent/model, voice over profesional, sewa lokasi, dan transport/akomodasi luar kota.",
        cta: "Pesan video company profile",
        wa: WA.video,
        ctaKey: "video",
    },
];

export const COMPARE = {
    title: "Hitung sendiri, lalu putuskan.",
    them: {
        title: "Rekrut admin konten sendiri",
        items: ["Gaji bulanan + tunjangan", "Laptop dan software desain/edit", "Waktu Anda untuk melatih dan mengawasi", "Satu orang untuk semua pekerjaan", "Berhenti kerja, konten berhenti"],
    },
    us: {
        title: "Exa Media",
        items: ["**Rp2 juta/bulan**, harga tetap", "Semua alat sudah kami siapkan", "Cukup setujui kalender di awal bulan", "**Satu tim kreatif lengkap**", "Konten tetap jalan setiap bulan"],
    },
    closer: "Pertanyaannya bukan “mahal atau tidak”. ==Berapa nilai satu pelanggan baru yang datang karena melihat konten Anda?==",
};

export const WHY = {
    title: "Kami tidak hanya bikin konten. Kami paham bisnis.",
    // Poin pertama berisi tautan ke produk lain, dirender khusus di page.tsx.
    items: [
        { title: "Strategi dulu", body: "Setiap konten punya tujuan: dikenal, dipercaya, atau dibeli." },
        { title: "Anda yang memegang kendali", body: "Tidak ada konten yang tayang tanpa persetujuan Anda." },
        { title: "Harga jelas", body: "Isi paket tertulis lengkap. Tidak ada biaya tersembunyi." },
    ],
};

export const STEPS = {
    title: "Empat langkah, konten Anda jalan.",
    items: [
        { when: "1. Konsultasi", what: "Gratis. Ceritakan bisnis dan target pelanggan Anda." },
        { when: "2. Strategi", what: "Kalender konten, atau konsep dan naskah video." },
        { when: "3. Produksi", what: "Desain, editing, dan syuting oleh tim kami." },
        { when: "4. Tayang", what: "Konten dipublikasikan, laporan dikirim setiap bulan." },
    ],
    cta: "Mulai dari konsultasi gratis",
};

export const FAQ: { title: string; items: Qa[] } = {
    title: "Yang biasanya ditanyakan sebelum mulai",
    items: [
        { q: "Saya takut buang uang kalau hasilnya nggak kelihatan.", a: "Wajar. Karena itu setiap bulan Anda menerima ==laporan performa==: berapa yang melihat, konten mana yang berhasil, dan apa yang diperbaiki. Anda tahu persis ke mana uang Anda pergi." },
        { q: "Apakah followers dan penjualan dijamin naik?", a: "Kami tidak menjanjikan angka, karena penjualan dipengaruhi banyak hal: produk, harga, pelayanan, dan iklan. Yang kami janjikan dan tulis di depan: ==32 konten sesuai strategi setiap bulan==, dikerjakan dengan serius." },
        { q: "Bisnis saya masih kecil, apa perlu?", a: "Justru bisnis yang sedang tumbuh paling butuh terlihat profesional. Konten yang konsisten membuat bisnis kecil terlihat setara dengan yang besar." },
        { q: "Bagaimana kalau kontennya tidak sesuai keinginan saya?", a: "Kalender konten Anda setujui sebelum tayang, dan ==setiap konten bisa direvisi hingga 2 kali.==" },
        { q: "Saya tidak punya foto produk yang bagus.", a: "Kirim saja yang ada. Tim kami mengolahnya dan melengkapinya dengan desain grafis. Untuk bahan yang lebih profesional, tambahkan video company profile: satu kali syuting, bahannya bisa dipakai berbulan-bulan." },
        { q: "Biaya iklan sudah termasuk?", a: "Belum. Biaya iklan dibayar langsung ke Instagram/Facebook sesuai anggaran Anda." },
        { q: "Bisa syuting di luar kota?", a: "Bisa. Transport dan akomodasi tim dihitung terpisah sesuai lokasi." },
    ],
};

export const FINAL = {
    title: "Mulai dari obrolan 15 menit. Gratis.",
    paras: [
        "Ceritakan bisnis Anda lewat WhatsApp. Kami pelajari akun Anda, lalu kirimkan ==ide konten pertama khusus untuk bisnis Anda==.",
        "Kalau cocok, kita jalan. Kalau belum, Anda tetap membawa pulang ide gratis.",
    ],
    cta: "Konsultasi gratis via WhatsApp",
    urgency: "Setiap bulan tanpa konten yang konsisten adalah bulan di mana kompetitor Anda yang lebih dulu dilihat.",
    team: "Tim Exa Media",
    tagline: "Dilihat. Diingat. Dipilih.",
};

// Rp2 jt/bulan ÷ 30 hari ≈ Rp66.700.
export const STICKY = { title: "Kurang dari Rp67rb\u2011an/hari", label: "Konsultasi gratis" };
