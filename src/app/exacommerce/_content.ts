// Copy landing Exa Commerce (Bahasa Indonesia).
// Format: **tebal**, ==stabilo== (kalimat penting, warna biru-ungu Exantara), _miring_.
//
// Fakta paket: Rp3 jt tahun pertama, Rp2 jt tahun kedua, termasuk domain .com,
// hosting, maintenance, keamanan; online ±3 minggu. Jangan menambah testimoni,
// angka, atau kelangkaan yang tidak ada datanya.

import type { Qa } from "@/components/letter";

export const META = {
    title: "Exa Commerce · Dicari. Dipercaya. Dihubungi.",
    description:
        "Website resmi yang membuat bisnis Anda ditemukan di Google, terlihat meyakinkan, dan dihubungi pelanggan. Rp3 jt tahun pertama, domain, hosting & maintenance sudah termasuk.",
};

export const WA = {
    hero: "Halo Exa Commerce, saya mau konsultasi website.",
    contact: "Halo Exa Commerce, saya mau website seperti ini.",
    price: "Halo Exa Commerce, saya mau ambil paket website Rp3 jt.",
    final: "WEBSITE",
};

export const HERO = {
    kicker: "Untuk pabrik, toko, jasa, kuliner, distributor, sampai UMKM",
    title: "Dicari. Dipercaya. Dihubungi.",
    lead: "Website resmi yang membuat bisnis Anda ditemukan di Google, terlihat meyakinkan, dan ==dihubungi pelanggan, bahkan saat Anda sedang tidur.==",
    sub: "Kami yang membangun semuanya. Anda tinggal membalas pesan yang masuk.",
    cta: "Konsultasi gratis via WhatsApp",
    note: "Rp3 jt tahun pertama, kurang dari Rp9 ribu per hari. Sudah termasuk domain, hosting, maintenance & keamanan. Online sekitar 3 minggu.",
    imgAlt: "Website Coco Katapiang buatan Exa Commerce, tampil di laptop dan ponsel",
    // Di HP: domain di baris pertama, keterangan di baris kedua (tanpa koma).
    imgCaption: { site: "cocokatapiang.com", text: "website buatan Exa Commerce, rapi di laptop dan di ponsel." },
};

export const PROBLEM = {
    title: "Orang tidak lagi bertanya. Mereka mencari.",
    paras: [
        "Sebelum membeli, memesan, atau datang ke tempat Anda, orang membuka Google. Mereka mengetik nama bisnis Anda dan memutuskan dalam hitungan detik: ==serius atau tidak?==",
        "Kalau yang muncul hanya akun media sosial, katalog PDF, atau tidak ada apa-apa, mereka tidak akan mengirim pesan untuk bertanya. Mereka menutup layar dan memilih yang lain.",
        "==Penjualan itu hilang tanpa suara.== Tidak ada komplain, tidak ada penolakan, tidak ada catatan. Hanya pelanggan yang tidak pernah datang.",
    ],
};

export const FOUND = {
    step: "1. Dicari",
    title: "Muncul saat orang mencari Anda.",
    body: "Website Anda kami siapkan untuk Google sejak hari pertama: SEO dasar, sitemap, dan Google Search Console. Saat orang mengetik nama bisnis atau produk Anda, yang mereka temukan adalah ==Anda, bukan kompetitor Anda.==",
};

export const TRUSTED = {
    step: "2. Dipercaya",
    title: "Terlihat sebesar kualitas bisnis Anda.",
    body: "Kesan pertama terjadi sebelum percakapan pertama. Desain yang dibuat khusus untuk brand Anda, domain .com resmi, tampilan rapi di setiap ponsel, dan dua bahasa (Indonesia & English) membuat bisnis Anda ==terlihat mapan==, siapa pun yang membuka.",
    proofTitle: "Bukti, bukan janji.",
    imgAlt: "Website Java Management buatan Exa Commerce",
    imgCaption: { site: "javamanagement.id", text: "salah satu website yang kami bangun." },
    closer: "Dari panggung event, arang kelapa, ikan koki, sampai furnitur jati. Bidangnya berbeda, hasilnya sama: tampil meyakinkan. **Bisnis Anda berikutnya.**",
    quoteNote: "Kutipan adalah headline asli dari website masing-masing klien.",
};

// quote = headline asli di website klien. Hanya klien yang boleh ditampilkan di landing.
export const CLIENTS = [
    { name: "Java Management", kind: "event organizer", domain: "javamanagement.id", quote: "Mewujudkan Pengalaman yang Menginspirasi." },
    { name: "Coco Katapiang", kind: "arang kelapa", domain: "cocokatapiang.com", quote: "The Value of Coconut, Reimagined." },
    { name: "Kokitopia", kind: "budidaya ikan koki", domain: "kokitopia.com", quote: "Premium Goldfish, Raised with Care." },
    { name: "Hancoco", kind: "kopra, arang & minyak kelapa", domain: "hancoco.exantara.com", quote: "Every Coconut Holds Potential." },
    { name: "SPJ Teak Furniture", kind: "furnitur jati", domain: "spjteakfurniture.com", quote: "Precision-Crafted Teak Furniture for Global Living Spaces." },
];

export const CONTACTED = {
    step: "3. Dihubungi",
    title: "Dari “melihat-lihat” menjadi “chat sekarang”, dalam satu ketukan.",
    body: "Setiap halaman punya satu tujuan: membuat orang menghubungi Anda. Tombol WhatsApp langsung ke Anda, dan form permintaan harga untuk bisnis yang menjual lewat penawaran. ==Website Anda bekerja 24 jam, tanpa gaji, tanpa cuti.==",
    cta: "Saya mau website seperti ini",
};

export const INCLUDED = {
    title: "Anda tidak perlu mengurus apa pun. Serius.",
    rows: [
        { pain: "Sewa domain & hosting sendiri", ours: "**Sudah termasuk** domain .com, hosting & keamanan" },
        { pain: "Mencari desainer", ours: "**Desain sesuai brand Anda**, kami yang buat" },
        { pain: "Menulis konten & upload produk", ours: "**Kami yang mengisi**: teks, foto, produk" },
        { pain: "Website rusak, tidak ada yang urus", ours: "**Maintenance oleh tim kami**" },
        { pain: "Bergantung pada orang IT untuk update", ours: "**Edit sendiri tanpa koding**, Anda kami latih" },
    ],
};

export const PRICE = {
    title: "Berapa harganya?",
    amount: "Rp3 jt",
    per: "Untuk tahun pertama. Setara Rp250 ribu per bulan, ==kurang dari Rp9 ribu per hari.==",
    argument: "Website ini hanya perlu mendatangkan ==satu pelanggan== untuk membayar dirinya sendiri. Setiap pelanggan setelahnya adalah keuntungan, setiap hari, selama setahun penuh.",
    renewalLabel: "Tahun kedua. Domain, hosting, maintenance, dan keamanan tetap aktif.",
    renewal: "Rp2 jt",
    optional: "Ingin pelanggan bisa langsung membeli dan membayar di website? Toko online dengan checkout, transfer bank, QRIS, dan ongkir otomatis tersedia lewat penawaran terpisah.",
    cta: "Ambil paket ini via WhatsApp",
};

export const PROCESS = {
    title: "Kirim 4 hal. Tiga minggu kemudian, Anda online.",
    needs: ["Logo", "Daftar produk/layanan & foto", "Satu penanggung jawab", "2 jam untuk pelatihan"],
    weeks: [
        { when: "Minggu 1", what: "Konsultasi & materi" },
        { when: "Minggu 2", what: "Desain & isi" },
        { when: "Minggu 3", what: "Uji, pelatihan, **online**" },
    ],
};

export const FAQ: { title: string; items: Qa[] } = {
    title: "Masih ragu?",
    items: [
        { q: "Bisnis saya masih kecil.", a: "Justru itu. Website membuat bisnis yang sedang tumbuh terlihat setara dengan yang sudah besar, mulai Rp250 ribu sebulan." },
        { q: "Saya sudah punya Instagram atau marketplace.", a: "Di sana Anda menumpang, dan bersebelahan dengan kompetitor. Website adalah rumah Anda sendiri, yang muncul saat orang mencari nama Anda." },
        { q: "Rp3 juta itu mahal.", a: "Rp250 ribu sebulan, ==kurang dari Rp9 ribu per hari==, semua sudah termasuk. Satu pelanggan baru sudah menutupnya." },
        { q: "Saya tidak sempat.", a: "Anda tidak perlu sempat. ==Kami yang mengerjakan.== Waktu Anda cukup untuk mengirim materi dan 2 jam pelatihan." },
        { q: "Nanti susah update.", a: "Ganti harga atau foto semudah geser dan lepas. ==Tanpa koding.==" },
    ],
};

export const FINAL = {
    title: "Seseorang sedang mencari bisnis seperti milik Anda. Hari ini.",
    lead: "Pastikan yang mereka temukan adalah Anda.",
    body: "Kirim **“WEBSITE”** ke WhatsApp kami. Kami siapkan ==rekomendasi desain gratis== untuk bisnis Anda.",
    cta: "Kirim “WEBSITE” sekarang",
    team: "Tim Exa Commerce",
    tagline: "Dicari. Dipercaya. Dihubungi.",
};

export const STICKY = { title: "Rp3 jt tahun pertama", sub: "Kurang dari Rp9 ribu per hari", label: "Konsultasi gratis" };
