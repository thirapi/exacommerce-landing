// Isi toko contoh ExaPOS untuk screenshot landing (data fiktif, database uji terpisah).
//
//   EXAPOS_URL=http://localhost:4502 \
//   EXAPOS_DB=postgres://exapos:exapos@localhost:5433/exapos_landing_e2e?sslmode=disable \
//   node scripts/exapos-shots/seed.mjs
//
// EXAPOS_URL = frontend ExaPOS yang meneruskan /api ke backend (lihat README.md di folder ini).
// EXAPOS_DB  = database backend tersebut. Nama wajib memuat "e2e": skrip MENGOSONGKAN database ini.
//
// Semua data dibuat lewat API seperti dipakai sungguhan. Satu-satunya yang diubah langsung di database:
// tanggal transaksi penjualan (API kasir selalu memakai jam sekarang), supaya grafik 7 hari terisi.
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = (process.env.EXAPOS_URL ?? 'http://localhost:4502').replace(/\/+$/, '');
const DB = process.env.EXAPOS_DB ?? 'postgres://exapos:exapos@localhost:5433/exapos_landing_e2e?sslmode=disable';
const HERE = path.dirname(fileURLToPath(import.meta.url));
// "Hari ini" di toko contoh. Penjualan hari ini dibuat sampai pukul 13.15; capture.mjs memotret pada 13.30.
const TODAY = process.env.SHOT_DATE ?? new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' }).format(new Date());

if (!new URL(DB).pathname.includes('e2e')) throw new Error('EXAPOS_DB harus database uji (nama memuat "e2e")');

export const ACCOUNTS = {
    owner: { username: 'owner', password: 'owner12345', name: 'Rina Wijaya', role: 'owner' },
    admin: { username: 'admin', password: 'admin12345', name: 'Budi Santoso', role: 'admin' },
    siti: { username: 'siti', password: 'kasir12345', name: 'Siti Rahma', role: 'kasir' },
    andi: { username: 'andi', password: 'kasir12345', name: 'Andi Pratama', role: 'kasir' },
};

/* ------------------------------ HTTP + sesi ------------------------------ */
class Session {
    cookie = '';
    async req(method, p, body) {
        const headers = { Cookie: this.cookie };
        if (body !== undefined && !(body instanceof FormData)) headers['Content-Type'] = 'application/json';
        if (method === 'POST') headers['Idempotency-Key'] = crypto.randomUUID();
        const res = await fetch(`${BASE}/api/v1${p}`, { method, headers, body: body instanceof FormData ? body : body === undefined ? undefined : JSON.stringify(body) });
        const set = res.headers.getSetCookie?.() ?? [];
        if (set.length) this.cookie = set.map((c) => c.split(';')[0]).join('; ');
        const text = await res.text();
        if (!res.ok) throw new Error(`${method} ${p} → ${res.status} ${text}`);
        return text ? JSON.parse(text) : null;
    }
    async login(a) {
        this.cookie = '';
        await this.req('POST', '/auth/login', { username: a.username, password: a.password });
        return this;
    }
}

// SQL lewat stdin (daftar UPDATE bisa panjang).
const sql = (q) => execFileSync('psql', [DB, '-qAt', '-v', 'ON_ERROR_STOP=1'], { input: q, encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
const day = (offset) => {
    const d = new Date(`${TODAY}T12:00:00+07:00`);
    d.setUTCDate(d.getUTCDate() + offset);
    return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' }).format(d);
};

/* ------------------------------ Katalog ------------------------------ */
// [nama, kategori, foto, harga, modal, varian [warna, ukuran, stok awal]]
const S = (sizes, stocks, color = '') => sizes.map((s, i) => [color, s, stocks[i]]);
const CATALOG = [
    ['Kaos Polos Premium Hitam', 'Kaos', 'kaos-hitam', 89000, 55000, S(['S', 'M', 'L', 'XL'], [14, 22, 48, 16], 'Hitam')],
    ['Kaos Polos Premium Putih', 'Kaos', 'kaos-putih', 89000, 55000, S(['S', 'M', 'L', 'XL'], [12, 20, 26, 12], 'Putih')],
    ['Kaos Oversize Grafis', 'Kaos', 'kaos-grafis', 129000, 68000, S(['M', 'L', 'XL'], [14, 16, 10], 'Hitam')],
    ['Kaos Lengan Panjang', 'Kaos', 'kaos-panjang', 119000, 62000, S(['M', 'L', 'XL'], [8, 10, 6], 'Hitam')],
    ['Kemeja Flanel Kotak', 'Kemeja', 'flanel-kotak', 189000, 95000, S(['M', 'L', 'XL'], [9, 10, 5], 'Hitam')],
    ['Kemeja Flanel Abu', 'Kemeja', 'flanel-abu', 189000, 95000, S(['M', 'L'], [6, 7], 'Abu')],
    ['Polo Shirt Navy', 'Polo', 'polo-navy', 149000, 78000, S(['M', 'L', 'XL'], [10, 12, 6], 'Navy')],
    ['Polo Shirt Putih', 'Polo', 'polo-putih', 149000, 78000, S(['M', 'L'], [9, 9], 'Putih')],
    ['Polo Shirt Motif Biru', 'Polo', 'polo-motif', 159000, 82000, S(['M', 'L'], [7, 6], 'Biru')],
    ['Jeans Slim Fit Biru', 'Celana', 'jeans-slim', 269000, 140000, S(['29', '30', '31', '32', '33'], [5, 8, 8, 7, 4], 'Biru')],
    ['Jeans Light Wash', 'Celana', 'jeans-light', 279000, 145000, S(['30', '32'], [7, 6], 'Biru Muda')],
    ['Jaket Denim Classic', 'Jaket', 'jaket-classic', 349000, 180000, S(['M', 'L', 'XL'], [3, 4, 2], 'Biru')],
    ['Jaket Denim Washed', 'Jaket', 'jaket-washed', 369000, 190000, S(['All Size'], [3], 'Biru Muda')],
    ['Hoodie Grafis Hitam', 'Jaket', 'hoodie', 239000, 120000, S(['M', 'L', 'XL'], [7, 8, 5], 'Hitam')],
    ['Sweater Crewneck Putih', 'Jaket', 'sweater', 199000, 98000, S(['M', 'L'], [7, 7], 'Putih')],
    ['Dress Motif Bunga', 'Pakaian Wanita', 'dress', 219000, 105000, S(['S', 'M', 'L'], [5, 7, 4], 'Krem')],
    ['Topi Baseball Abu', 'Aksesoris', 'topi-abu', 65000, 28000, [['Abu', '', 20]]],
    ['Topi Trucker Putih', 'Aksesoris', 'topi-trucker', 69000, 30000, [['Putih', '', 0]]],
    ['Tote Bag Kanvas', 'Aksesoris', 'tote', 59000, 24000, [['Natural', '', 24]]],
];
const HEX = { Hitam: '#111827', Putih: '#f8fafc', Abu: '#9ca3af', Navy: '#1e3a8a', Biru: '#2563eb', 'Biru Muda': '#93c5fd', Krem: '#e7d8bf', Natural: '#efe6d2' };
const sku = (name, color, size) =>
    [name.split(' ').map((w) => w[0]).join('').toUpperCase(), color.slice(0, 3).toUpperCase(), size.replace(/\s+/g, '')].filter(Boolean).join('-');

/* ------------------------------ Mulai ------------------------------ */
// Pseudo-acak yang tetap (hasil screenshot sama setiap kali dijalankan).
let seed = 20261122;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];

console.log(`[seed] mengosongkan database uji & menyiapkan toko (hari ini = ${TODAY})`);
sql('TRUNCATE stores CASCADE');

const owner = new Session();
await owner.req('POST', '/setup', { storeName: 'Nusantara Fashion', ownerName: ACCOUNTS.owner.name, username: ACCOUNTS.owner.username, password: ACCOUNTS.owner.password });
const st = await owner.req('GET', '/settings');
await owner.req('PUT', '/settings', {
    version: st.version, storeName: 'Nusantara Fashion', tagline: 'Kaos, kemeja & denim harian', address: 'Jl. Merdeka, Bandung',
    taxEnabled: true, taxName: 'PPN', taxPercent: 11, taxIncluded: false, paperWidth: 58, receiptFooter: 'Terima kasih sudah belanja!',
});
for (const k of ['admin', 'siti', 'andi']) {
    const a = ACCOUNTS[k];
    await owner.req('POST', '/users', { name: a.name, username: a.username, password: a.password, role: a.role, phone: '', active: true });
}
await owner.req('POST', '/cash', { type: 'in', category: 'Setoran Modal', amount: 80_000_000, note: 'Modal awal', date: day(-60) });

// Supplier
const sup = {};
for (const name of ['Konveksi Bandung Jaya', 'CV Sinar Tekstil', 'UD Maju Jaya', 'Toko Grosir Abadi']) {
    sup[name] = (await owner.req('POST', '/suppliers', { name, contact: '', phone: '', address: 'Bandung' })).id;
}

// Produk + foto
console.log('[seed] produk & foto');
const variants = []; // { id, model, color, size, price, cost, stock }
for (const [name, category, photo, price, cost, vars] of CATALOG) {
    const created = await owner.req('POST', '/product-models', {
        name, category, emoji: '', unit: 'pcs',
        variants: vars.map(([color, size]) => ({ color, colorHex: HEX[color] ?? '#64748b', size, sku: sku(name, color, size), price, cost, minStock: 3, active: true })),
    });
    const fd = new FormData();
    fd.append('image', new Blob([await readFile(path.join(HERE, 'photos', `${photo}.jpg`))], { type: 'image/jpeg' }), `${photo}.jpg`);
    await owner.req('PUT', `/product-models/${created.id}/image`, fd);
    for (const v of created.variants) {
        const seedVar = vars.find(([c, s]) => sku(name, c, s) === v.sku);
        variants.push({ id: v.id, model: name, color: seedVar[0], size: seedVar[1], price, cost, stock: seedVar[2] });
    }
}

// Stok awal: pembelian lunas dari konveksi (sebagian dicicil dari grosir lain, lihat di bawah).
const lines = (filter, share = 1) =>
    variants.filter(filter).map((v) => ({ productId: v.id, qty: Math.max(1, Math.round(v.stock * share)), cost: v.cost })).filter((l) => l.qty > 0);
const withStock = (v) => v.stock > 0;
const isKaos = (v) => v.model.startsWith('Kaos');
const isKemeja = (v) => v.model.startsWith('Kemeja');
const isJeans = (v) => v.model.startsWith('Jeans');
const isPolo = (v) => v.model.startsWith('Polo');
// Stok awal untuk ±2 bulan penjualan (semua produk, 3x stok rencana).
const p0Items = lines(withStock, 3);
await owner.req('POST', '/purchases', {
    supplierId: sup['Konveksi Bandung Jaya'], invoiceNo: 'KBJ-0930', date: day(-55), note: 'Stok awal',
    items: p0Items, paidNow: p0Items.reduce((s, i) => s + i.qty * i.cost, 0),
});
// Utang tempo ke grosir (nama sama dengan contoh di landing): telat, jatuh tempo dekat, dan cicilan.
const p1 = { supplierId: sup['CV Sinar Tekstil'], invoiceNo: 'CST-0871', date: day(-37), dueDate: day(-6), note: 'Kemeja flanel', items: lines((v) => withStock(v) && isKemeja(v)) };
await owner.req('POST', '/purchases', { ...p1, paidNow: 0 });
const p2 = { supplierId: sup['UD Maju Jaya'], invoiceNo: 'UMJ-2210', date: day(-12), dueDate: day(3), note: 'Jeans', items: lines((v) => withStock(v) && isJeans(v)) };
await owner.req('POST', '/purchases', { ...p2, paidNow: 500_000 });
const p3 = { supplierId: sup['Toko Grosir Abadi'], invoiceNo: 'TGA-5532', date: day(-28), dueDate: day(10), note: 'Polo, cicil 3x', items: lines((v) => withStock(v) && isPolo(v)) };
const p3Total = p3.items.reduce((s, i) => s + i.qty * i.cost, 0);
const third = Math.round(p3Total / 3 / 1000) * 1000;
const purchase3 = await owner.req('POST', '/purchases', { ...p3, paidNow: third });
await owner.req('POST', `/purchases/${purchase3.id}/payments`, { amount: third, date: day(-14), note: 'Cicilan 2 dari 3' });

// Biaya operasional bulanan (Oktober & November sampai hari ini)
const month = (offset) => new Date(new Date(`${TODAY}T12:00:00+07:00`).getTime() + offset * 864e5).toISOString().slice(0, 7);
for (const [d, category, amount, note] of [
    [-50, 'Sewa Toko', 3_500_000, 'Sewa bulan Oktober'],
    [-49, 'Listrik & Air', 610_000, 'Token & PDAM'],
    [-48, 'Internet & Telepon', 350_000, 'Wifi toko'],
    [-44, 'Iklan & Promosi', 600_000, 'Iklan Instagram'],
    [-31, 'Gaji Karyawan', 4_800_000, 'Gaji 2 kasir'],
    [-21, 'Sewa Toko', 3_500_000, 'Sewa bulan November'],
    [-20, 'Listrik & Air', 640_000, 'Token & PDAM'],
    [-19, 'Internet & Telepon', 350_000, 'Wifi toko'],
    [-15, 'Iklan & Promosi', 750_000, 'Iklan Instagram'],
    [-8, 'Perlengkapan Toko', 185_000, 'Kantong belanja & kertas struk'],
]) await owner.req('POST', '/expenses', { date: day(d), category, amount, note });
void month;

// Pelanggan CRM
const customers = [];
for (const [name, phone] of [['Ayu Lestari', '0812-0000-1101'], ['Dimas Saputra', '0812-0000-1102'], ['Nadia Putri', '0812-0000-1103'], ['Reza Firmansyah', '0812-0000-1104']]) {
    customers.push((await owner.req('POST', '/customers', { name, phone })).id);
}

/* ------------------------------ Penjualan 7 hari ------------------------------ */
console.log('[seed] penjualan ±2 bulan');
const kasir = { siti: await new Session().login(ACCOUNTS.siti), andi: await new Session().login(ACCOUNTS.andi) };
// Stok tersedia = pembelian awal (3x) + pembelian tempo (1x untuk kemeja, jeans, polo).
const stock = new Map(variants.map((v) => [v.id, Math.round(v.stock * 3) + (isKemeja(v) || isJeans(v) || isPolo(v) ? v.stock : 0)]));
// Pola: ±52 hari ke belakang, lebih ramai akhir pekan; hari ini diisi terpisah sampai pukul 13.15.
const DAYS_BACK = 52;
const popular = variants.filter((v) => v.stock > 0);
const weights = popular.map((v) => (isKaos(v) ? 5 : v.model.startsWith('Topi') || v.model.startsWith('Tote') ? 3 : isPolo(v) ? 2.5 : 1.5));
const wsum = weights.reduce((a, b) => a + b, 0);
const weighted = () => {
    let r = rnd() * wsum;
    for (let i = 0; i < popular.length; i++) if ((r -= weights[i]) <= 0) return popular[i];
    return popular[0];
};
const plan = []; // { date: 'YYYY-MM-DD', minute, who, method, items, customerId }
const methods = () => { const r = rnd(); return r < 0.4 ? 'tunai' : r < 0.82 ? 'qris' : 'debit'; };
const basket = () => {
    const n = rnd() < 0.55 ? 1 : rnd() < 0.8 ? 2 : 3;
    const out = new Map();
    for (let i = 0; i < n; i++) {
        const v = weighted();
        if ((stock.get(v.id) ?? 0) - (out.get(v.id) ?? 0) > 1) out.set(v.id, (out.get(v.id) ?? 0) + 1);
    }
    for (const [id, qty] of out) stock.set(id, stock.get(id) - qty);
    return [...out].map(([productId, qty]) => ({ productId, qty }));
};
for (let i = DAYS_BACK; i >= 1; i--) {
    const date = day(-i);
    const dow = new Date(`${date}T12:00:00+07:00`).getUTCDay(); // 0 Minggu, 6 Sabtu
    const n = (dow === 0 || dow === 6 ? 10 : 6) + Math.floor(rnd() * 5);
    const minutes = Array.from({ length: n }, () => 600 + Math.floor(rnd() * 600)).sort((a, b) => a - b); // 10.00–20.00
    for (const minute of minutes) plan.push({ date, minute, who: rnd() < 0.55 ? 'siti' : 'andi', method: methods(), items: basket(), customerId: rnd() < 0.25 ? pick(customers) : null });
}
// Hari ini: 09.12–13.05, lalu transaksi contoh di landing (Kaos Polos Premium Hitam L, QRIS) pukul 13.11.
for (const minute of [552, 581, 618, 649, 671, 704, 733, 761, 785]) plan.push({ date: TODAY, minute, who: rnd() < 0.5 ? 'siti' : 'andi', method: methods(), items: basket(), customerId: null });
const kaosHitamL = variants.find((v) => v.model === 'Kaos Polos Premium Hitam' && v.size === 'L');
plan.push({ date: TODAY, minute: 791, who: 'andi', method: 'qris', items: [{ productId: kaosHitamL.id, qty: 1 }], customerId: null, landing: true });

const done = [];
for (const s of plan) {
    if (!s.items.length) continue;
    const res = await kasir[s.who].req('POST', '/sales', {
        items: s.items, discount: 0, method: s.method, paid: s.method === 'tunai' ? 2_000_000 : 0,
        customerId: s.customerId, customerName: '',
    });
    done.push({ ...s, id: res.id ?? res.transaction?.id, invoice: res.invoice ?? res.invoiceNo ?? res.transaction?.invoice });
}

// Dashboard membandingkan "hari ini" dengan "kemarin sampai jam yang sama" memakai jam server sungguhan.
// Bila skrip dijalankan pagi (sebelum 13.00), jendela kemarin itu hampir kosong ("vs kemarin: —"). Pindahkan sebagian
// penjualan kemarin ke jendela itu supaya pembandingnya terisi (hanya mengubah jam, bukan hari).
{
    const nowMin = (() => { const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()).split(':'); return Number(h) * 60 + Number(m); })();
    const yesterday = done.filter((x) => x.date === day(-1)).sort((a, b) => a.minute - b.minute);
    const take = Math.min(yesterday.length, 9);
    if (nowMin > 20 && nowMin < 780) yesterday.slice(0, take).forEach((x, i) => { x.minute = 3 + Math.floor(((nowMin - 8) * i) / take); });
}
// Uang tunai dikembalikan wajar (kembalian dihitung server dari "paid"); geser tanggal penjualan ke rencana.
console.log('[seed] menggeser tanggal penjualan');
let seq = 0;
const updates = [];
for (const s of done) {
    seq += 1;
    const hh = String(Math.floor(s.minute / 60)).padStart(2, '0');
    const mm = String(s.minute % 60).padStart(2, '0');
    const ts = `${s.date} ${hh}:${mm}:${String(Math.floor(rnd() * 59)).padStart(2, '0')}+07`;
    const inv = `INV-${s.date.slice(2).replaceAll('-', '')}-${String(seq).padStart(4, '0')}`;
    updates.push(`UPDATE sales SET occurred_at='${ts}', invoice_no='${inv}' WHERE id='${s.id}';`);
    updates.push(`UPDATE stock_movements SET occurred_at='${ts}' WHERE ref_id='${s.id}';`);
    updates.push(`UPDATE cash_entries SET occurred_at='${ts}' WHERE ref_id='${s.id}';`);
    if (s.landing) s.inv = inv;
}
sql(`BEGIN; ${updates.join(' ')} COMMIT;`);

const landing = done.find((s) => s.landing);
const row = sql(`SELECT invoice_no, subtotal, tax, total, to_char(occurred_at AT TIME ZONE 'Asia/Jakarta','DD/MM/YYYY HH24.MI') FROM sales WHERE id='${landing.id}'`);
const left = sql(`SELECT stock FROM product_variants WHERE id='${kaosHitamL.id}'`);
console.log(`[seed] selesai: ${done.length} penjualan. Transaksi contoh landing: ${row} | stok Kaos Hitam L sekarang ${left}`);
