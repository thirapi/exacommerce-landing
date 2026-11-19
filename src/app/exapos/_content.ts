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
    dashAlt: "Dashboard ExaPOS: penjualan hari ini, jumlah transaksi, laba kotor, saldo kas, grafik penjualan, dan metode pembayaran",
    kasirAlt: "Layar kasir ExaPOS di HP",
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
    imgAlt: "Layar kasir ExaPOS: cari produk, filter kategori, kartu produk dengan harga dan stok",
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
    // Contoh tampilan (bukan data asli). Ganti dengan screenshot halaman Pembelian bila sudah ada.
    debts: {
        title: "Utang ke grosir (contoh)",
        rows: [
            { name: "CV Sinar Tekstil", detail: "Jatuh tempo 12 Nov, sisa Rp2.400.000", status: "Telat 6 hari", tone: "late" },
            { name: "UD Maju Jaya", detail: "Jatuh tempo 21 Nov, DP Rp500.000", status: "3 hari lagi", tone: "soon" },
            { name: "Toko Grosir Abadi", detail: "Cicilan 2 dari 3", status: "Lancar", tone: "ok" },
        ],
        totalLabel: "Total utang",
        total: "Rp6.150.000",
    },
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
    dashAlt: "Ringkasan harian di dashboard ExaPOS",
    reportTitle: "Laporan untung-rugi yang gampang dibaca.",
    reportBody: "Ada gambaran **“dari setiap Rp100 penjualan”**: berapa yang balik jadi modal barang, berapa yang habis untuk biaya, dan berapa yang ==benar-benar jadi untung Anda.==",
    rolesTitle: "Kasir nggak bisa macam-macam.",
    rolesBody: "==Setiap transaksi tercatat atas nama kasir== yang melayani. Karyawan resign? Tinggal nonaktifkan akunnya, riwayatnya tetap aman.",
    per100Title: "Dari setiap Rp100 penjualan (contoh)",
    per100: { modal: 62, biaya: 23, untung: 15 },
    roles: [
        { role: "Kasir", can: "Cuma jualan dan lihat transaksinya sendiri." },
        { role: "Admin", can: "Ngurus stok, kulakan, dan pengeluaran." },
        { role: "Pemilik", can: "Satu-satunya yang bisa lihat untung-rugi.", own: true },
    ],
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
