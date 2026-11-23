// Potret layar ExaPOS dari toko contoh (setelah seed.mjs) dalam resolusi tinggi, lalu simpan sebagai WebP
// ke public/assets/exapos/.
//
//   EXAPOS_URL=http://localhost:4502 EXAPOS_APP_DIR=../exapos-app node scripts/exapos-shots/capture.mjs
//
// Playwright diambil dari node_modules exapos-app (tidak menambah dependensi landing). Browser: Chromium
// bawaan Playwright (~/.cache/ms-playwright) atau CHROME_PATH. Butuh ImageMagick (`magick`) untuk WebP.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const BASE = (process.env.EXAPOS_URL ?? 'http://localhost:4502').replace(/\/+$/, '');
const APP_DIR = path.resolve(process.env.EXAPOS_APP_DIR ?? path.join(ROOT, '../exapos-app'));
const OUT = path.join(ROOT, 'public/assets/exapos');
const TMP = path.join(os.tmpdir(), 'exapos-shots');
// Jam yang tampil di aplikasi (chip tanggal & jam). Penjualan contoh hari ini berakhir 13.11.
const SHOT_DATE = process.env.SHOT_DATE ?? new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' }).format(new Date());
const CLOCK = new Date(`${SHOT_DATE}T13:30:00+07:00`);

const { chromium } = createRequire(path.join(APP_DIR, 'package.json'))('playwright-core');
const chromePath = () => {
    if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
    const dir = path.join(os.homedir(), '.cache/ms-playwright');
    const v = readdirSync(dir).filter((d) => /^chromium-\d+$/.test(d)).sort().pop();
    return path.join(dir, v, 'chrome-linux64/chrome');
};

mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });
const browser = await chromium.launch({ executablePath: chromePath() });

const USERS = { owner: 'owner12345', andi: 'kasir12345', siti: 'kasir12345' };
async function open(user, viewport, dpr) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: dpr, serviceWorkers: 'block', locale: 'id-ID', timezoneId: 'Asia/Jakarta' });
    const page = await ctx.newPage();
    await page.clock.setFixedTime(CLOCK);
    await page.goto(`${BASE}/login`);
    await page.fill('#username', user);
    await page.fill('#password', USERS[user]);
    await page.click('#login-btn');
    await page.waitForURL((u) => !u.pathname.startsWith('/login'));
    return page;
}
async function settle(page) {
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
    // Tunggu semua foto produk termuat.
    await page.waitForFunction(() =>
        [...document.images].every((i) => {
            const r = i.getBoundingClientRect();
            const visible = r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
            return !visible || (i.complete && i.naturalWidth > 0);
        }),
    );
    await page.waitForTimeout(500);
}
/** Simpan sebagai WebP. `clip` dalam piksel CSS (opsional). */
// ONLY=nama1,nama2 → hanya simpan gambar itu (yang lain tetap dibuka tapi tidak ditimpa).
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
async function shot(page, name, clip) {
    if (ONLY && !ONLY.has(name)) return;
    const png = path.join(TMP, `${name}.png`);
    await page.screenshot({ path: png, clip, animations: 'disabled', caret: 'hide' });
    const out = path.join(OUT, `${name}.webp`);
    execFileSync('magick', [png, '-strip', '-quality', '88', '-define', 'webp:method=6', out]);
    const size = execFileSync('magick', ['identify', '-format', '%wx%h', out], { encoding: 'utf8' });
    console.log(`[capture] ${name}.webp ${size}`);
}
/** Kotak (CSS px) dari kartu terdekat yang memuat teks `text`, dengan tepi `pad`. */
async function cardBox(page, text, { pad = 0, until } = {}) {
    return page.evaluate(
        ({ text, pad, until }) => {
            const el = [...document.querySelectorAll('h1,h2,h3,h4,p,div,span')].find((e) => e.childElementCount === 0 && e.textContent.trim() === text);
            if (!el) throw new Error(`teks tidak ditemukan: ${text}`);
            let card = el;
            while (card.parentElement && !['card', 'panel'].some((c) => card.classList.contains(c))) card = card.parentElement;
            const r = card.getBoundingClientRect();
            let bottom = r.bottom;
            if (until) {
                const u = [...card.querySelectorAll('*')].find((e) => e.childElementCount === 0 && e.textContent.trim().startsWith(until));
                if (u) bottom = u.getBoundingClientRect().bottom + 20;
            }
            return { x: r.left - pad, y: r.top + scrollY - pad, width: r.width + pad * 2, height: bottom - r.top + pad * 2 };
        },
        { text, pad, until },
    );
}

/** Kotak (CSS px) leluhur terdekat dari teks `text` yang tingginya ≥ minH (untuk panel tanpa kelas card/panel). */
async function panelBox(page, text, minH) {
    return page.evaluate(
        ({ text, minH }) => {
            // Cari node teks persis (judul bisa bersebelahan dengan elemen lain, mis. "Pesanan" + "3 item").
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            let node = null;
            while (walker.nextNode()) if (walker.currentNode.nodeValue.trim() === text) { node = walker.currentNode; break; }
            if (!node) throw new Error(`teks tidak ditemukan: ${text}`);
            let p = node.parentElement;
            while (p.parentElement && p.getBoundingClientRect().height < minH) p = p.parentElement;
            const r = p.getBoundingClientRect();
            return { x: r.left, y: r.top + scrollY, width: r.width, height: r.height };
        },
        { text, minH },
    );
}

// ---- Crop "satu pekerjaan" untuk bab-bab landing (tajam & terbaca juga di HP) ----
{
    // Kasir: panel keranjang berisi 3 barang (tablet)
    const p = await open('andi', { width: 1180, height: 820 }, 3);
    await settle(p);
    for (const [name, size] of [['Kaos Polos Premium Hitam', 'L'], ['Jeans Slim Fit Biru', '31'], ['Topi Baseball Abu']]) {
        await p.getByText(name, { exact: true }).first().click();
        const dialog = p.locator('dialog[open]');
        if (await dialog.count()) {
            if (size) await dialog.getByRole('button', { name: new RegExp(`^${size}\\b`) }).first().click();
            await dialog.getByRole('button', { name: /Tambah ke Pesanan/ }).click();
            await dialog.waitFor({ state: 'detached' }).catch(() => p.waitForTimeout(300));
        }
        await p.waitForTimeout(250);
    }
    await settle(p);
    await shot(p, 'kasir-keranjang', await panelBox(p, 'Pesanan', 600));
    await p.context().close();
}
{
    // Pembukuan: tiga baris utang, kolom No pembelian s.d. Jatuh tempo (sisa utang ditulis sebagai sorotan HTML di landing)
    const p = await open('owner', { width: 1440, height: 900 }, 3);
    await p.goto(`${BASE}/pembelian`);
    await settle(p);
    await p.getByRole('button', { name: /Utang Supplier/ }).or(p.getByRole('tab', { name: /Utang Supplier/ })).first().click();
    await settle(p);
    const box = await p.evaluate(() => {
        const t = [...document.querySelectorAll('table')].find((x) => x.offsetParent);
        const r = t.getBoundingClientRect();
        const th = [...t.querySelectorAll('th')];
        const total = th.find((h) => /total/i.test(h.textContent));
        return { x: r.left, y: r.top + scrollY, width: total.getBoundingClientRect().left - r.left - 8, height: r.height };
    });
    await shot(p, 'utang-baris', box);
    // Hati tenang: enam baris pertama tabel hak akses
    await p.goto(`${BASE}/pengguna`);
    await settle(p);
    await shot(p, 'hak-akses-atas', await cardBox(p, 'Hak Akses per Peran', { until: 'Mutasi Stok' }));
    await p.context().close();
}

// 1. Dashboard pemilik — hero & "Hati tenang"
{
    const p = await open('owner', { width: 1440, height: 1180 }, 2);
    await p.goto(`${BASE}/`);
    await settle(p);
    await shot(p, 'dashboard');
    await p.context().close();
}

// 1b. Dashboard di layar laptop (1280×800, 16:10) — isi bingkai laptop di hero landing. Viewport lebih kecil dari
//     1440 supaya tulisan tampil lebih besar saat gambar diperkecil ke lebar halaman.
{
    const p = await open('owner', { width: 1280, height: 800 }, 2);
    await p.goto(`${BASE}/`);
    await settle(p);
    await shot(p, 'dashboard-laptop');
    await p.context().close();
}
{
    const p = await open('owner', { width: 1440, height: 1180 }, 2);
    // 2. Pembelian → utang ke supplier (grosir)
    await p.goto(`${BASE}/pembelian`);
    await settle(p);
    await p.getByRole('button', { name: /Utang Supplier/ }).or(p.getByRole('tab', { name: /Utang Supplier/ })).first().click();
    await settle(p);
    await shot(p, 'pembelian-utang', await cardBox(p, 'Utang ke Supplier', { pad: 16 }));
    // 3. Laba rugi → "Ke mana uang penjualan" (dari setiap Rp100)
    await p.goto(`${BASE}/laba-rugi`);
    await settle(p);
    await shot(p, 'laba-rugi-rp100', await cardBox(p, 'Ke Mana Uang Penjualan?', { until: 'Penjualan bersih' }));
    await shot(p, 'laba-rugi', { x: 260, y: 0, width: 1180, height: 900 });
    // 4. Pengguna → hak akses per peran
    await p.goto(`${BASE}/pengguna`);
    await settle(p);
    await shot(p, 'hak-akses', await cardBox(p, 'Hak Akses per Peran'));
    await p.context().close();
}

// Isi keranjang kasir: produk dengan varian lewat dialog, produk tanpa varian langsung masuk.
async function addToCart(page, name, size) {
    await page.getByText(name, { exact: true }).first().click();
    const dialog = page.locator('dialog[open]');
    if (await dialog.count()) {
        if (size) await dialog.getByRole('button', { name: new RegExp(`^${size}\\b`) }).first().click();
        await dialog.getByRole('button', { name: /Tambah ke Pesanan/ }).click();
        await dialog.waitFor({ state: 'detached' }).catch(() => page.waitForTimeout(300));
    }
    await page.waitForTimeout(250);
}

// 5. Kasir di tablet (landscape) dengan keranjang terisi
{
    const p = await open('andi', { width: 1180, height: 820 }, 2);
    await settle(p);
    await addToCart(p, 'Kaos Polos Premium Hitam', 'L');
    await addToCart(p, 'Jeans Slim Fit Biru', '31');
    await addToCart(p, 'Topi Baseball Abu');
    await p.evaluate(() => document.querySelectorAll('*').forEach((e) => e.scrollHeight > e.clientHeight && (e.scrollTop = 0)));
    await settle(p);
    await shot(p, 'kasir-tablet');
    await p.context().close();
}

// 6. Kasir di HP
{
    const p = await open('siti', { width: 412, height: 892 }, 3);
    await settle(p);
    await addToCart(p, 'Topi Baseball Abu');
    await addToCart(p, 'Tote Bag Kanvas');
    await p.evaluate(() => scrollTo(0, 0));
    await settle(p);
    // Bar atas aplikasi meluber di lebar HP (masalah di exapos-app); mulai potret di bawahnya.
    const top = await p.evaluate(() => Math.ceil(document.querySelector('header')?.getBoundingClientRect().bottom ?? 0));
    await shot(p, 'kasir-hp', { x: 0, y: top, width: 412, height: 892 - top });
    await p.context().close();
}

// 2b. Utang Supplier versi ringkas untuk landing di HP: lebar 940px adalah lebar tersempit di mana semua kolom
//     tabel muat tanpa digeser (di bawahnya tabel aplikasi perlu digeser; di atas 1000px sidebar muncul).
{
    const p = await open('owner', { width: 940, height: 900 }, 2);
    await p.goto(`${BASE}/pembelian`);
    await settle(p);
    await p.getByRole('button', { name: /Utang Supplier/ }).or(p.getByRole('tab', { name: /Utang Supplier/ })).first().click();
    await settle(p);
    await shot(p, 'pembelian-utang-sempit', await cardBox(p, 'Utang ke Supplier'));
    await p.context().close();
}

// 6b. Kasir di HP: dialog pilih varian (warna & ukuran) — dipakai bagian "Kasir beres" di layar HP
{
    const p = await open('andi', { width: 412, height: 892 }, 3);
    await settle(p);
    await p.getByText('Kaos Polos Premium Hitam', { exact: true }).first().click();
    const dialog = p.locator('dialog[open]');
    await dialog.getByRole('button', { name: /^L\b/ }).first().click();
    await p.waitForTimeout(400);
    const box = await dialog.boundingBox();
    // Pas di tepi dialog (tanpa latar redup & label produk di belakangnya); sudut dibulatkan lewat CSS landing
    await shot(p, 'kasir-varian-hp', { x: box.x, y: box.y, width: box.width, height: box.height });
    await p.context().close();
}

// 7. Dashboard pemilik di HP ("Anda pantau dari HP")
{
    const p = await open('owner', { width: 412, height: 892 }, 3);
    await p.goto(`${BASE}/`);
    await settle(p);
    await shot(p, 'dashboard-hp');
    await p.context().close();
}

await browser.close();
