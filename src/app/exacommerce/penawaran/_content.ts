// Copy Proposal Penawaran Exa Commerce 2026 (sumber: Proposal_Penawaran_Exa_Commerce_by_Exantara.pdf).
// S&K yang menyangkut pembayaran & masa aktif (pasal 4, 13, 16) mengikuti Panduan-Pengguna-Fitur-Sales-Exantara.pdf
// dan perilaku exantara-backend: invoice manual dibayar penuh, perpanjangan otomatis H-7, tanpa masa tenggang.
// Format sama dengan ../_content.ts. Data per klien/sales ada di _data.ts.

import jmImg from "../../../../public/assets/exacommerce/jm.webp";
import heroImg from "../../../../public/assets/exacommerce/proposal-hero.webp";
import responsiveImg from "../../../../public/assets/exacommerce/responsive.webp";
import rfqImg from "../../../../public/assets/exacommerce/rfq.webp";
import shopImg from "../../../../public/assets/exacommerce/shop.webp";
import type { Item } from "../_content";

export const META = {
    title: "Proposal Penawaran · Exa Commerce",
    description: "Proposal penawaran website & toko online Exa Commerce.",
};

export const WA = {
    cover: "Halo, saya sudah membaca proposal Exa Commerce dan ingin bertanya.",
    summary: "WEBSITE",
    price: "Halo, saya mau ambil paket Website + Toko Online Rp2.999.999.",
    final: "WEBSITE",
};

export const COVER = {
    kicker: "Proposal penawaran 2026",
    title: "Website yang membuat pembeli _percaya_ sebelum menelepon.",
    lead: "Satu paket website & toko online untuk produsen, distributor, grosir, pemasok, dan pelaku usaha di berbagai sektor. Kami yang membangun, Anda tinggal menerima pesanan.",
    price: "**Rp2.999.999** untuk tahun pertama, semua termasuk.",
    img: heroImg,
    imgAlt: "Templat Kopitera di laptop dan ponsel",
    salesLabel: "Sales Anda",
    teamLabel: "Hubungi",
};

export const LETTER = {
    title: "Terima kasih atas waktu Anda.",
    to: "Kepada Yth.",
    toDefault: "Bapak/Ibu Pimpinan",
    place: "di tempat",
    greeting: "Dengan hormat,",
    paras: [
        "Hari ini, sebelum mengirim satu pesan pun, calon pembeli Anda mencari pemasok di Google. Manajer pengadaan, pemilik toko, dan kontraktor menilai perusahaan dari apa yang mereka temukan di sana. Jika yang muncul justru pesaing, ==peluang hilang tanpa pernah Anda ketahui.==",
        "Melalui proposal ini, Exa Commerce menawarkan satu paket lengkap: website resmi yang bekerja sebagai tenaga penjual, katalog, dan kartu nama perusahaan Anda, sekaligus toko online tempat pembeli memesan dan membayar langsung. Buka 24 jam, siap menerima permintaan harga, dan terhubung ke WhatsApp tim Anda.",
        "Investasinya **Rp2.999.999 untuk tahun pertama**, sudah termasuk toko online, domain .com, hosting, pemeliharaan, dan keamanan. Website Anda dapat tayang dalam sekitar tiga minggu sejak rapat awal.",
        "Kami menantikan kesempatan untuk membantu perusahaan Anda tampil semeyakinkan kualitas produknya.",
    ],
    closing: "Hormat kami,",
};

export const SUMMARY = {
    title: "Ringkasan",
    cards: [
        { t: "Masalah", d: "Pembeli menilai pemasok lewat Google sebelum menghubungi. Katalog PDF di WhatsApp mudah tenggelam, perusahaan terlihat lebih kecil dari kenyataan, dan permintaan harga tercecer." },
        { t: "Solusi", d: "Website resmi dengan katalog produk, toko online (transfer bank, QRIS, ongkir otomatis), formulir permintaan harga, tombol WhatsApp, tampilan 2 bahasa, dan SEO dasar." },
        { t: "Investasi", d: "Rp2.999.999 untuk tahun pertama, satu paket semua termasuk. Perpanjangan mengikuti harga paket Pro yang berlaku. Tanpa biaya tersembunyi." },
        { t: "Waktu", d: "Sekitar tiga minggu dari rapat awal sampai website tayang. Anda cukup menyiapkan materi; sisanya kami kerjakan." },
    ] as Item[],
    nextTitle: "Langkah berikutnya",
    next: "Kirim pesan “WEBSITE” ke WhatsApp {sales} untuk mendapatkan rekomendasi desain gratis sesuai bisnis Anda.",
};

export const CHALLENGE = {
    title: "Tantangan",
    lead: "Manajer pengadaan, pemilik toko, dan kontraktor mencari pemasok di internet sebelum mengirim satu pesan pun. Empat hal ini membuat mereka pergi tanpa pamit.",
    items: [
        { t: "Katalog masih PDF di WhatsApp", d: "Tenggelam di antara ratusan chat, cepat usang, dan sulit diteruskan pembeli ke atasannya." },
        { t: "Terlihat lebih kecil dari kenyataan", d: "Tanpa website resmi, perusahaan mapan pun terlihat seperti usaha rumahan." },
        { t: "Tidak ditemukan di Google", d: "Pembeli yang mencari produk Anda justru menemukan pesaing." },
        { t: "Calon pembeli tercecer", d: "Permintaan harga datang dari mana-mana; sebagian terlewat tanpa jawaban." },
    ] as Item[],
    answer: "Jawabannya: satu website resmi yang bekerja sebagai tenaga penjual, katalog, dan kartu nama Anda, buka 24 jam."
};

export const INCLUDED = {
    title: "Isi paket",
    items: [
        { t: "Desain sesuai merek", d: "Logo, warna, dan karakter perusahaan Anda. Bukan templat mentah." },
        { t: "Domain .com", d: "Alamat resmi perusahaan Anda, tanpa biaya tambahan." },
        { t: "Hosting & keamanan", d: "Tanpa sewa server. Dijaga dan diperbarui oleh tim kami." },
        { t: "Katalog produk", d: "Spesifikasi, satuan, dan foto. Rapi dan mudah dibagikan." },
        { t: "Permintaan harga", d: "Pembeli mengirim permintaan langsung dari halaman produk." },
        { t: "Tombol WhatsApp", d: "Satu ketukan, pembeli terhubung ke tim penjualan Anda." },
        { t: "Muncul di Google", d: "SEO dasar, peta situs, dan Google Search Console kami siapkan." },
        { t: "Kami isi kontennya", d: "Teks, foto, dan produk Anda kami masukkan dan rapikan." },
        { t: "Bisa diedit sendiri", d: "Ubah harga atau foto lewat editor, tanpa koding. Tim Anda kami latih." },
        { t: "Toko online", d: "Keranjang belanja; pembeli memesan dan menyelesaikan pembelian sendiri." },
        { t: "Transfer bank & QRIS", d: "Metode pembayaran yang paling akrab bagi pembeli Indonesia." },
        { t: "Ongkir otomatis", d: "Biaya kirim dihitung otomatis sesuai alamat tujuan pembeli." },
    ] as Item[],
    foot: "Semua di atas: Rp2.999.999 untuk tahun pertama, tanpa tambahan apa pun.",
};

export const LEADS = {
    title: "Permintaan harga & WhatsApp",
    lead: "Setiap halaman produk mengajak pembeli bertindak: minta harga, atau mengobrol langsung dengan tim Anda.",
    img: rfqImg,
    imgAlt: "Formulir permintaan harga dan tombol WhatsApp di ponsel",
    items: [
        { t: "Formulir permintaan harga", d: "Pembeli menulis produk, jumlah, dan kontaknya dalam satu formulir." },
        { t: "WhatsApp satu ketukan", d: "Pembeli yang ingin cepat langsung terhubung ke tim penjualan Anda." },
        { t: "Tidak ada yang terlewat", d: "Setiap permintaan tercatat rapi, siap ditindaklanjuti tim Anda." },
    ] as Item[],
};

export const RESPONSIVE = {
    title: "Tampilan di ponsel & laptop",
    lead: "Kebanyakan pembeli pertama kali membuka website Anda dari ponsel. Karena itu setiap halaman kami rancang untuk layar kecil lebih dulu, lalu kami sempurnakan untuk tablet dan laptop.",
    img: responsiveImg,
    imgAlt: "Templat Kopitera di monitor, laptop, tablet, dan ponsel",
    lang: "**Bahasa: Indonesia & Inggris.** Satu website untuk pembeli lokal dan pembeli luar negeri, tanpa perlu dua website terpisah. Penting bagi eksportir dan pemasok yang melayani pembeli asing.",
};

export const SECTORS = {
    title: "Penyesuaian per sektor",
    lead: "Paketnya satu, tetapi setiap sektor punya pembeli dengan pertanyaan yang berbeda. Kami menyusun halaman dan cara pesan yang paling sesuai: minta harga, beli langsung, atau keduanya.",
    cols: ["Sektor", "Yang dicari pembeli", "Yang kami tonjolkan", "Cara pesan utama"],
    rows: [
        ["Manufaktur / pabrik", "Kapasitas produksi, standar mutu, spesifikasi teknis", "Halaman kapasitas & sertifikasi, katalog spesifikasi + minimum pemesanan", "Permintaan harga"],
        ["Distributor & grosir", "Daftar produk lengkap, harga volume, ketersediaan stok", "Katalog besar, permintaan harga banyak produk, WhatsApp per wilayah", "Permintaan harga + toko untuk agen"],
        ["Komoditas & ekspor", "Legalitas, asal-usul, mutu barang", "2 bahasa, halaman asal & proses, spesifikasi mutu", "Permintaan harga"],
        ["Tekstil & fesyen", "Bahan, warna, minimum pemesanan", "Galeri bahan, katalog varian, permintaan sampel", "Keduanya"],
        ["Furnitur & interior", "Hasil akhir, ukuran, proyek terpasang", "Katalog foto besar, ukuran, portofolio proyek", "Keduanya"],
        ["Konstruksi & bahan bangunan", "Harga cepat & bukti proyek", "Permintaan harga dengan volume, daftar proyek, area layanan", "Permintaan harga"],
        ["Makanan, minuman & produk kemasan", "Bisa pesan dan bayar langsung", "Katalog + pembayaran QRIS, ongkir otomatis", "Beli langsung"],
        ["Pertanian & perikanan", "Kualitas barang & cara pengiriman", "Galeri produk, info pengiriman, WhatsApp", "Keduanya"],
        ["Suplemen & kesehatan", "Izin edar & komposisi", "Halaman legalitas, detail komposisi, tanya jawab", "Keduanya"],
        ["Jasa, acara & konsultan", "Bukti karya & kredibilitas", "Portofolio visual, daftar layanan, formulir konsultasi", "Permintaan harga"],
        ["Ritel & UMKM", "Bayar langsung dengan mudah", "Toko online, QRIS, ongkir otomatis", "Beli langsung"],
    ],
    foot: "**Sektor Anda belum ada?** Apa pun bisnisnya, kami rancang tampilan yang pas untuk pembeli Anda.",
};

export const SHOP = {
    title: "Toko online",
    lead: "Pembeli tidak perlu menunggu balasan. Mereka bisa memilih produk, membayar, dan melacak pesanan langsung dari website Anda, tanpa biaya pengembangan tambahan.",
    img: shopImg,
    imgAlt: "Alur belanja di ponsel: produk, keranjang, pembayaran, status pesanan",
    items: [
        { t: "Keranjang & pembayaran", d: "Pembeli memilih produk dan menyelesaikan pesanan sendiri." },
        { t: "Transfer bank & QRIS", d: "Metode pembayaran yang paling akrab bagi pembeli Indonesia." },
        { t: "Ongkir otomatis", d: "Biaya kirim dihitung otomatis sesuai tujuan pembeli." },
        { t: "Satu tempat", d: "Katalog, toko, dan permintaan harga dalam satu website." },
    ] as Item[],
    foot: "**Anda yang menentukan.** Produk berharga tetap bisa dibeli langsung, sementara produk yang perlu negosiasi atau pesanan dalam jumlah besar cukup memakai tombol minta harga. Keduanya berjalan berdampingan di website yang sama.",
};

export const PORTFOLIO = {
    title: "Portofolio",
    featured: {
        domain: "javamanagement.id",
        name: "Java Management",
        d: "Penyelenggara acara & rumah produksi. Website yang memamerkan layanan dan portofolio acara dengan visual yang berani.",
        img: jmImg,
        imgAlt: "Website Java Management di monitor",
    },
};

export const TPL = {
    title: "Templat",
    lead: "Pilih templat yang paling dekat dengan bisnis Anda. Kami sesuaikan dengan merek, warna, dan produk Anda.",
    callout: "Industri Anda belum ada? Manufaktur, suplemen, konstruksi: apa pun bisnisnya, kami rancang tampilan yang pas untuk pembeli Anda.",
};

export const PROCESS = {
    title: "Proses",
    lead: "Sekitar tiga minggu dari rapat awal sampai tayang. Anda cukup menyiapkan materi; sisanya kami kerjakan.",
    steps: [
        { when: "Minggu 1", t: "Konsultasi & rapat awal", d: "Kami pelajari bisnis, produk, dan pembeli Anda, lalu sepakati struktur halaman dan desain." },
        { when: "Minggu 1", t: "Pengumpulan materi", d: "Anda kirim logo, foto, dan daftar produk. Kami bantu menulis teks yang menjual." },
        { when: "Minggu 2", t: "Desain & pembangunan", d: "Website dibangun dan diisi. Anda meninjau dan meminta revisi." },
        { when: "Minggu 3", t: "Uji, pelatihan & peluncuran", d: "Kami uji semua halaman dan formulir, melatih tim Anda, lalu website resmi tayang." },
    ],
    needsTitle: "Yang kami perlukan dari Anda",
    needs: ["Logo & materi merek", "Daftar produk & foto", "Satu penanggung jawab proyek", "2 jam untuk pelatihan"],
    after: "Setelah tayang, hosting, pemeliharaan, dan keamanan berjalan sepanjang masa paket, dan tim Anda sudah kami latih untuk mengelola konten sendiri.",
};

export const INVEST = {
    title: "Investasi",
    lead: "Tanpa biaya tersembunyi. Tanpa tagihan tambahan untuk domain, hosting, atau pemeliharaan.",
    cardLabel: "Paket lengkap",
    cardTitle: "Website + Toko Online",
    includedLabel: "Termasuk dalam paket",
    included: [
        "Desain sesuai merek",
        "Domain .com",
        "Hosting",
        "Pemeliharaan",
        "Keamanan website",
        "Katalog produk",
        "Toko online & keranjang belanja",
        "Pembayaran transfer bank & QRIS",
        "Ongkir otomatis",
        "Formulir permintaan harga",
        "Tombol WhatsApp",
        "Tampilan 2 bahasa",
        "SEO dasar & Search Console",
        "Input konten & pelatihan tim",
    ],
    foot: "Tidak ada biaya pengembangan toko online terpisah. Tidak ada tagihan tambahan untuk domain, hosting, atau pemeliharaan.",
};

export const TERMS = {
    title: "Syarat & ketentuan",
    items: [
        { t: "Ruang lingkup", d: "Satu paket yang mencakup website profil perusahaan, katalog produk, dan toko online (keranjang belanja, pembayaran transfer bank & QRIS, ongkir otomatis), beserta seluruh komponen pada bagian Investasi." },
        { t: "Harga", d: "Rp2.999.999 untuk tahun pertama. Perpanjangan mengikuti harga paket Pro yang berlaku di aplikasi Exantara saat invoice perpanjangan diterbitkan." },
        { t: "Biaya pihak ketiga", d: "Biaya transaksi dari penyedia pembayaran dan ongkos kirim dari jasa ekspedisi mengikuti tarif masing-masing penyedia dan tidak termasuk harga paket." },
        { t: "Pembayaran", d: "Dibayar penuh melalui invoice resmi Exantara: transfer ke rekening Exantara yang tercantum di invoice, dengan nominal dan nomor invoice yang sama. Pembayaran tidak pernah dilakukan ke rekening pribadi sales. Invoice perpanjangan dikirim otomatis lewat email 7 hari sebelum masa aktif berakhir dan dibayar langsung di aplikasi Exantara." },
        { t: "Waktu pengerjaan", d: "Sekitar 3 minggu sejak rapat awal, bergantung pada kelengkapan materi dan jumlah produk. Keterlambatan materi akan menggeser jadwal secara proporsional." },
        { t: "Kewajiban klien", d: "Menyediakan logo dan materi merek, daftar produk dan foto, satu penanggung jawab proyek, serta 2 jam untuk pelatihan." },
        { t: "Revisi", d: "Termasuk 2 putaran revisi desain pada tahap pembangunan. Perubahan struktur setelah desain disetujui dapat dikenakan biaya tambahan sesuai kesepakatan." },
        { t: "Konten & produk", d: "Kami memasukkan dan merapikan teks, foto, dan produk sesuai daftar yang disepakati saat rapat awal. Produk berikutnya dapat ditambahkan tim Anda melalui editor." },
        { t: "Bahasa", d: "Website tampil dalam 2 bahasa, Indonesia dan Inggris. Kami membantu menyiapkan teks kedua bahasa berdasarkan materi dari Anda." },
        { t: "Domain", d: "Satu domain .com termasuk paket. Kami membantu memilih nama dan mengaktifkannya atas nama perusahaan Anda." },
        { t: "Kepemilikan", d: "Konten, logo, foto, dan data produk tetap menjadi milik klien sepenuhnya." },
        { t: "Layanan purnajual", d: "Hosting, pemeliharaan, dan keamanan berjalan selama masa paket aktif." },
        { t: "Masa aktif", d: "Paket aktif 1 tahun setelah pembayaran diverifikasi dan akun Exantara perusahaan Anda terhubung. Bayar invoice perpanjangan sebelum masa aktif berakhir agar layanan tidak terputus." },
        { t: "Di luar lingkup", d: "Fotografi produk, iklan berbayar, integrasi dengan sistem internal perusahaan, dan fitur khusus lainnya dapat ditawarkan secara terpisah." },
        { t: "Portofolio", d: "Exa Commerce dapat menampilkan website klien sebagai portofolio, kecuali klien menyatakan keberatan secara tertulis." },
        { t: "Masa berlaku", d: "Harga dalam proposal ini dikunci melalui invoice. Batas pembayaran mengikuti jatuh tempo yang tercantum di invoice. Pekerjaan dimulai setelah pembayaran diverifikasi Exantara." },
    ] as Item[],
};

export const FAQ_HEAD = { title: "Tanya jawab" };

export const FINAL = {
    title: "Kirim “WEBSITE” ke WhatsApp kami",
    lead: "Dapatkan rekomendasi desain gratis untuk bisnis Anda. Atau isi persetujuan di bawah ini untuk memulai.",
};

export const APPROVAL = {
    title: "Persetujuan penawaran",
    pkg: "Paket **Website + Toko Online**: Rp2.999.999 untuk tahun pertama, perpanjangan mengikuti harga paket Pro yang berlaku.",
    client: "Pihak Klien",
    us: "Exa Commerce",
    fields: { name: "Nama", role: "Jabatan", company: "Perusahaan", contact: "Kontak", date: "Tanggal", sign: "Tanda tangan & cap" },
    print: "Cetak / simpan PDF",
};
