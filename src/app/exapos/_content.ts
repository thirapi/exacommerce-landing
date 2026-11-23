// Copy landing ExaPOS (Bahasa Indonesia). Format: **tebal**, ==stabilo== (kalimat penting, biru-ungu Exantara), _miring_.
// Gaya bahasa: "Anda" tetap dipakai, kata santai ("nggak", "kulakan", "cuan") sesuai brief copy.
//
// Fakta: Rp5 juta/tahun; kasir + stok + kulakan/utang grosir + kas + untung-rugi + neraca + multi-cabang;
// jalan di browser HP/tablet/laptop; printer thermal 58/80 mm; PPN bisa diatur termasuk 0%.

export const META = {
    title: "ExaPOS · Kasir beres. Pembukuan beres. Hati tenang.",
    description:
        "Aplikasi kasir + pembukuan: setiap barang yang laku langsung mengurangi stok, masuk catatan kas, dan jadi laporan untung-rugi. Rp5 juta setahun, cukup buka di HP, tablet, atau laptop.",
};

export const WA = {
    use: "Halo ExaPOS, saya mau pakai aplikasi kasirnya untuk toko saya.",
    demo: "Halo ExaPOS, saya mau lihat demo dulu untuk toko saya.",
};

export const NAV = [
    { href: "#kasir", label: "Kasir" },
    { href: "#pembukuan", label: "Pembukuan" },
    { href: "#pantau", label: "Pantau toko" },
    { href: "#harga", label: "Harga" },
    { href: "#faq", label: "Tanya jawab" },
];

export const HERO = {
    eyebrow: "Aplikasi kasir + pembukuan dari Exantara",
    title: "Jualan di kasir, pembukuan beres sendiri.",
    lead: "Setiap barang yang laku langsung mengurangi stok, masuk catatan kas, dan ==jadi laporan untung-rugi toko Anda.== Nggak perlu lagi rekap malam-malam di buku atau Excel.",
    audience: "Untuk toko baju, aksesoris, minimarket, toko bangunan, sembako, dan toko apa pun yang pengin tahu **cuan sebenarnya**. Satu toko atau banyak cabang.",
    cta: "Pakai ExaPOS sekarang",
    ctaDemo: "Lihat demo dulu",
    note: "Rp5 juta setahun, ==nggak sampai Rp14 ribu sehari.== Cukup buka di HP, tablet, atau laptop.",
    dashAlt: "Dashboard ExaPOS di laptop: penjualan hari ini, jumlah transaksi, laba kotor, saldo kas, grafik penjualan 7 hari, metode pembayaran, produk terlaris, stok menipis, dan transaksi terakhir",
    kasirAlt: "Layar kasir ExaPOS di HP: keranjang berisi topi dan tote bag, total dengan PPN 11%, dan tombol bayar",
    caption: "Tampilan asli ExaPOS. Dashboard di laptop, kasir di HP.",
};

export const PROBLEM = {
    title: "Omzet ramai, tapi untungnya ke mana?",
    paras: [
        "Hampir semua pemilik toko tahu omzet hari ini. Tapi coba tanya: ==untung bersihnya berapa?== Setelah dipotong modal barang, gaji karyawan, sewa, listrik, iklan, dan utang ke grosir?",
        "Biasanya jawabannya: _“Kira-kira segitu lah.”_ Wajar. Catatannya di mana-mana.",
    ],
    scattered: [
        { what: "Penjualan", where: "di mesin kasir atau buku" },
        { what: "Kulakan", where: "di nota yang numpuk di laci" },
        { what: "Utang ke grosir", where: "cuma diingat-ingat" },
        { what: "Uang laci", where: "sering nggak cocok, entah selisih di mana" },
        { what: "Laporan cabang", where: "dikirim lewat WhatsApp, itu pun telat" },
    ],
    punch: "Akhirnya, ==keputusan penting diambil pakai perasaan==, bukan pakai angka.",
};

export const FLOW = {
    title: "Sekali catat di kasir, semua laporan ikut jalan.",
    intro: "Begitu kasir menyelesaikan transaksi, ExaPOS langsung:",
    steps: ["Kurangi stok", "Tambah kas", "Catat pajak", "Hitung modal & untung", "Update laporan keuangan"],
};

/**
 * Contoh satu transaksi untuk diagram "sekali catat". Sama dengan transaksi di toko contoh yang tampil di screenshot
 * (scripts/exapos-shots/seed.mjs): Transaksi Terakhir INV-261123-0476, Andi Pratama, QRIS, Rp98.790;
 * Kaos Polos Premium Hitam ukuran L, stok 113 → 112, harga modal Rp55.000. `effects` berurutan sama dengan FLOW.steps.
 */
export const RECEIPT = {
    shop: "NAMA TOKO ANDA",
    no: "INV-261123-0476",
    time: "23/11/2026 13.11",
    cashier: "Andi Pratama",
    items: [{ name: "Kaos Polos Premium Hitam / L", qty: "1 x 89.000", total: "89.000" }],
    subtotal: "89.000",
    tax: { label: "PPN 11%", value: "9.790" },
    total: "98.790",
    pay: { label: "QRIS", value: "98.790" },
    thanks: "Terima kasih",
    effects: [
        { detail: "Kaos Polos Premium Hitam, ukuran L", value: "113 → 112 pcs" },
        { detail: "Saldo kas, masuk lewat QRIS", value: "+Rp98.790" },
        { detail: "PPN keluaran tercatat", value: "Rp9.790" },
        { detail: "Modal Rp55.000 (harga modal terakhir)", value: "Untung Rp34.000" },
        { detail: "Laba rugi & neraca hari ini", value: "Sudah ikut" },
    ],
    note: "Contoh transaksi dari toko contoh di ExaPOS.",
};

/** Isi tiruan catatan yang tercecer (bagian "Omzet ramai"). Urutan sama dengan PROBLEM.scattered. Hanya ilustrasi. */
export const SCRAPS = {
    book: ["Kaos htm 2 — 178rb", "Kemeja 1 — 149rb", "Jaket ?? — 2__rb"],
    nota: { from: "UD Maju Jaya", lines: ["Kaos polos 2 lusin", "Jaket denim 6 pcs"], total: "Rp3.250.000" },
    sticky: ["Utang CV Sinar", "2,4 jt?? jatuh", "tempo kapan ya"],
    drawer: { counted: "1.215.000", expected: "1.250.000", diff: "−35.000" },
    chat: { from: "Admin Cabang 2", text: "Bu, rekap cabang 2 nyusul besok ya", time: "22.47" },
};

export const CASHIER = {
    eyebrow: "Kasir beres",
    title: "Kasir tinggal klik. Hitung-hitungan biar sistem yang urus.",
    points: [
        "**Cari barang** pakai nama atau kode, klik, langsung masuk keranjang.",
        "**Kasih diskon** 5%, 10%, 15% cukup sekali klik. PPN dihitung sendiri.",
        "**Terima tunai, QRIS, atau debit.** Kembalian dihitung otomatis. Uang kurang? Transaksi nggak bisa diselesaikan.",
        "**Struk langsung keluar** di printer thermal 58/80 mm, atau dikirim sebagai PDF.",
        "**Barang yang stoknya habis nggak bisa dijual.** Nggak ada lagi cerita “sudah dibayar, ternyata barangnya nggak ada”.",
    ],
    note: "_Kasir baru? Hari pertama sudah bisa langsung jaga kasir._",
    imgAlt: "Layar kasir ExaPOS di tablet: keranjang berisi kaos, jeans, dan topi dengan PPN 11%, total, dan tombol bayar; di sebelahnya kartu produk berfoto dengan harga dan stok",
    imgAltMobile: "Kasir ExaPOS di HP: memilih ukuran Kaos Polos Premium Hitam, stok tiap ukuran terlihat, harga Rp89.000, tombol Tambah ke Pesanan",
};

export const BOOKS = {
    eyebrow: "Pembukuan beres",
    title: "Stok, utang grosir, dan harga modal yang bisa dipercaya.",
    points: [
        "**Stok yang bisa dipercaya.** Stok cuma berubah kalau ada penjualan, kulakan, atau catatan barang rusak/hilang. Semua ada jejaknya: siapa, kapan, berapa. Stock opname langsung ketahuan selisihnya.",
        "**Utang ke grosir nggak ada yang kelewat.** Kulakan tempo, DP, cicilan, semua tercatat. Jatuh tempo terdekat paling atas, yang telat langsung ditandai.",
        "**Harga modal selalu pas.** Dihitung ulang otomatis tiap kali Anda kulakan, jadi untung yang tampil adalah untung beneran.",
        "**Pengeluaran rutin tercatat rapi.** Gaji, sewa, listrik, internet, iklan, sampai ongkir, tinggal pilih kategorinya.",
    ],
    imgAlt: "Halaman Pembelian ExaPOS, tab Utang Supplier: tiga pembelian tempo urut jatuh tempo, satu ditandai lewat jatuh tempo, lengkap dengan total, yang sudah dibayar, dan sisa utang",
};

export const CALM = {
    eyebrow: "Hati tenang",
    title: "Lagi di rumah, lagi di jalan, tetap tahu kondisi toko.",
    intro: "**Satu data untuk semua.** Kasir jualan di tablet, admin nyatat kulakan di laptop, Anda pantau dari HP. Angkanya sama, detik itu juga. Punya cabang? Semua kepantau dari satu akun.",
    points: [
        "**Tiap pagi, cukup buka HP:** omzet hari ini, jumlah transaksi, untung kotor, saldo kas, barang paling laku, dan barang yang harus segera kulakan.",
        "**Dibandingkan dengan kemarin** di jam yang sama, jadi Anda tahu toko lagi naik atau turun.",
        "**Neraca setiap hari,** siap ditunjukkan ke bank kalau mau ajukan pinjaman usaha.",
        "**Unduh PDF atau Excel** sekali klik, lengkap dengan nama toko Anda. Tinggal kirim ke akuntan.",
    ],
    dashAlt: "Dashboard ExaPOS di HP: penjualan hari ini dibandingkan kemarin di jam yang sama, jumlah transaksi, laba kotor, dan saldo kas",
    reportTitle: "Laporan untung-rugi yang gampang dibaca.",
    reportBody: "Ada gambaran **“dari setiap Rp100 penjualan”**: berapa yang balik jadi modal barang, berapa yang habis untuk biaya, dan berapa yang ==benar-benar jadi untung Anda.==",
    rolesTitle: "Kasir nggak bisa macam-macam.",
    rolesBody: "==Setiap transaksi tercatat atas nama kasir== yang melayani. Karyawan resign? Tinggal nonaktifkan akunnya, riwayatnya tetap aman.",
    reportAlt: "Kartu Ke Mana Uang Penjualan di laporan Laba Rugi ExaPOS: dari setiap Rp100 penjualan bersih, Rp53 modal barang, Rp12 biaya operasional, Rp35 laba bersih",
    rolesAlt: "Tabel hak akses per peran di ExaPOS: kasir hanya bisa membuka Kasir dan Riwayat Transaksi; Laba Rugi dan Neraca hanya untuk pemilik",
};

export const VERSUS = {
    title: "Dulu vs sekarang",
    rows: [
        { old: "Omzet tahu, untung bersih nggak tahu", now: "**Untung bersih kelihatan** kapan saja" },
        { old: "Laporan cabang telat, beda-beda formatnya", now: "**Semua cabang kepantau** dari satu akun" },
        { old: "Utang ke grosir diingat-ingat", now: "**Utang tempo tercatat**, jatuh tempo diingatkan" },
        { old: "Stok selisih, nggak tahu kenapa", now: "**Setiap perubahan stok** ada catatannya" },
        { old: "Harga modal kira-kira", now: "**Harga modal dihitung otomatis** tiap kulakan" },
        { old: "Laporan keuangan setahun sekali", now: "**Laporan keuangan tiap hari**" },
        { old: "Kasir bisa lihat semua angka", now: "**Kasir cuma jualan**, laporan cuma untuk pemilik" },
        { old: "Rekap di Excel tiap malam", now: "**Unduh PDF & Excel** sekali klik" },
    ],
};

export const PRICE = {
    amount: "Rp5 jt",
    unit: "/tahun",
    per: "Nggak sampai Rp14 ribu sehari. Lebih murah dari segelas kopi kekinian.",
    includes: "Sudah termasuk kasir, stok, kulakan & utang ke grosir, catatan kas, laporan untung-rugi, neraca, dan pantau semua cabang.",
    cta: "Pakai ExaPOS sekarang",
    argument: "**Coba hitung.** Berapa ruginya kalau **sekali saja** uang laci selisih, stok hilang tanpa ketahuan, atau utang ke grosir telat bayar? Biasanya lebih mahal dari itu.",
    /** Struk harga: isi `includes` dipecah per baris. */
    receipt: {
        head: "EXAPOS",
        sub: "Langganan 1 tahun",
        lines: ["Kasir", "Stok", "Kulakan & utang ke grosir", "Catatan kas", "Laporan untung-rugi", "Neraca", "Pantau semua cabang"],
        lineValue: "termasuk",
        total: "Rp5.000.000",
        perDay: { label: "Per hari", value: "± Rp13.700" },
    },
};

/**
 * Angka sorotan di samping potongan layar (dibuat sebagai teks HTML supaya tajam di HP).
 * Semua angka sama dengan data toko contoh di screenshot (scripts/exapos-shots/seed.mjs).
 */
export const SPOT = {
    hero: { label: "Penjualan hari ini", value: "Rp2.813.850", note: "Naik 36,1% dari kemarin di jam yang sama" },
    kasir: { label: "Stok Kaos Polos Premium Hitam, ukuran L", value: "112 pcs", note: "Ukuran yang stoknya habis tidak bisa dijual" },
    utang: { label: "Sisa utang ke CV Sinar Tekstil", value: "Rp3.515.000", note: "Lewat jatuh tempo, langsung ditandai" },
    kasirAlt: "Panel pesanan di kasir ExaPOS: Kaos Polos Premium Hitam ukuran L, Jeans Slim Fit Biru ukuran 31, dan Topi Baseball Abu, dengan PPN 11% dan total Rp469.530",
    utangAlt: "Daftar utang ke supplier di ExaPOS, urut jatuh tempo: CV Sinar Tekstil ditandai lewat jatuh tempo, lalu UD Maju Jaya dan Toko Grosir Abadi",
};

/** Kepala tiket antrean demo (bagian "Mau lihat dulu?"). Isi langkahnya tetap dari DEMO.steps. */
export const TICKET = {
    head: "ANTREAN DEMO",
    sub: "20 menit\nPakai nama toko Anda",
    foot: "Gratis",
};

export const DEMO = {
    title: "Mau lihat dulu? Cukup 20 menit.",
    body: "Kami tunjukkan langsung, ==pakai nama toko Anda di struknya.==",
    cta: "Jadwalkan demo",
    steps: ["Transaksi di kasir", "Struk keluar", "Stok berkurang", "Kulakan tempo ke grosir", "Muncul di laporan untung-rugi"],
};

export const FAQ = {
    title: "Yang sering ditanyakan",
    items: [
        { q: "Saya nggak ngerti akuntansi.", a: "Nggak masalah. Anda cukup jualan dan nyatat kulakan. ==Laporan untung-rugi dan neraca jadi sendiri==, lengkap dengan penjelasan cara bacanya." },
        { q: "Saya punya beberapa cabang.", a: "Semua cabang bisa dipantau dari satu akun pemilik, dari mana saja." },
        { q: "Bisa dipakai beberapa kasir sekaligus?", a: "Bisa. Semua kasir, admin, dan pemilik pakai data yang sama, jadi stok dan laporan selalu nyambung." },
        { q: "Harga kulakan sering naik.", a: "Tenang, harga modal dihitung ulang otomatis tiap kali kulakan. Untungnya tetap akurat." },
        { q: "Saya sering ambil barang tempo ke grosir.", a: "Bisa dicatat: DP, tanggal jatuh tempo, cicilan pelunasan, dan peringatan kalau sudah telat." },
        { q: "Takut kasir main-main.", a: "Kasir cuma bisa jualan dan lihat transaksinya sendiri. ==Laporan keuangan dan harga modal cuma pemilik yang bisa lihat.==" },
        { q: "Harus beli mesin kasir mahal?", a: "Nggak perlu. Cukup buka lewat browser di HP, tablet, atau laptop yang sudah ada. Printer thermal 58/80 mm juga bisa dipakai." },
        { q: "Toko saya belum PKP.", a: "Gampang, tarif PPN bisa diatur, termasuk 0%." },
    ],
};

export const FINAL = {
    title: "Sudah waktunya berhenti menebak-nebak untung toko sendiri.",
    body: "Mulai hari ini, setiap barang yang laku langsung jadi laporan yang rapi, di semua cabang Anda.",
    cta: "Pakai ExaPOS sekarang",
    ctaDemo: "Lihat demo 20 menit dulu, gratis",
    tagline: "Kasir beres. Pembukuan beres. Hati tenang.",
    note: "Rp5 juta/tahun.",
};

// Rp5 jt/tahun ÷ 365 hari ≈ Rp13.700.
export const STICKY = { title: "Kurang dari Rp14rb\u2011an/hari", label: "Lihat demo" };
