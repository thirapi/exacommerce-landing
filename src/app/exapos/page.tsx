import type { Metadata } from "next";
import Image from "next/image";
import { Caveat } from "next/font/google";
import { Marquee } from "@/components/marquee";
import { Receipt } from "@/components/receipt";
import { Tracker } from "@/components/tracker";
import { WaLink } from "@/components/wa-link";
import { PRODUCTS, productOrigin } from "@/lib/products";
import { kern, rich } from "@/lib/rich";
import { formatWhatsapp } from "@/lib/whatsapp";
// Screenshot asli dari toko contoh (scripts/exapos-shots), resolusi 2-3x.
import dashImg from "../../../public/assets/exapos/dashboard.webp";
import dashHpImg from "../../../public/assets/exapos/dashboard-hp.webp";
import rolesImg from "../../../public/assets/exapos/hak-akses.webp";
import kasirHpImg from "../../../public/assets/exapos/kasir-hp.webp";
import kasirImg from "../../../public/assets/exapos/kasir-tablet.webp";
import kasirVarianImg from "../../../public/assets/exapos/kasir-varian-hp.webp";
import rp100Img from "../../../public/assets/exapos/laba-rugi-rp100.webp";
import debtsImg from "../../../public/assets/exapos/pembelian-utang.webp";
import debtsNarrowImg from "../../../public/assets/exapos/pembelian-utang-sempit.webp";
import { BOOKS, CALM, CASHIER, DEMO, FAQ, FINAL, FLOW, HERO, META, NAV, PRICE, PROBLEM, RECEIPT, SCRAPS, STICKY, VERSUS, WA } from "./_content";
import "@/styles/product.css";
import "@/styles/exapos.css";

// Tulisan tangan untuk tiruan catatan yang tercecer (buku, nota, kertas tempel).
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-hand", display: "swap" });

const product = PRODUCTS.exapos;

export const metadata: Metadata = {
    metadataBase: new URL(productOrigin(product.key)),
    title: META.title,
    description: META.description,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    icons: { icon: "/assets/exapos-icon.png", apple: "/assets/exapos-icon.png" },
    openGraph: {
        type: "website",
        locale: "id_ID",
        title: META.title,
        description: META.description,
        url: "/",
        images: [{ url: "/assets/exapos/og.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: META.title, description: META.description },
};

/** Catatan toko yang tercecer: buku, nota, kertas tempel, hitungan laci, chat cabang. Urutan = PROBLEM.scattered. */
function Scraps() {
    const visuals = [
        <div className="paper book" key="book">
            {SCRAPS.book.map((l) => (
                <span key={l}>{l}</span>
            ))}
        </div>,
        <div className="paper nota" key="nota">
            <b>NOTA</b>
            <small>{SCRAPS.nota.from}</small>
            {SCRAPS.nota.lines.map((l) => (
                <span key={l}>{l}</span>
            ))}
            <span className="sum">{SCRAPS.nota.total}</span>
        </div>,
        <div className="paper sticky-note" key="sticky">
            {SCRAPS.sticky.map((l) => (
                <span key={l}>{l}</span>
            ))}
        </div>,
        <div className="paper drawer" key="drawer">
            <span>
                Hitung laci <b>{SCRAPS.drawer.counted}</b>
            </span>
            <span>
                Seharusnya <b>{SCRAPS.drawer.expected}</b>
            </span>
            <span className="diff">
                Selisih <b>{SCRAPS.drawer.diff}</b>
            </span>
        </div>,
        <div className="paper chat" key="chat">
            <small>{SCRAPS.chat.from}</small>
            <span>
                {SCRAPS.chat.text}
                <i>{SCRAPS.chat.time}</i>
            </span>
        </div>,
    ];
    return (
        <ul className="scraps">
            {PROBLEM.scattered.map((s, i) => (
                <li key={s.what} className={`scrap n${i + 1}`}>
                    <div aria-hidden="true">{visuals[i]}</div>
                    <p>
                        <b>{s.what}</b> {s.where}
                    </p>
                </li>
            ))}
        </ul>
    );
}

function Points({ items }: { items: string[] }) {
    return (
        <ul className="ck">
            {items.map((p) => (
                <li key={p}>{rich(p)}</li>
            ))}
        </ul>
    );
}

export default function ExaPosPage() {
    return (
        <div className={`lp-product ${hand.variable}`}>
            <Tracker event={product.event} />

            <header className="nav">
                <div className="wrap">
                    <a className="logo" href="#top">
                        <Image src="/assets/exapos-icon.png" alt="" width={30} height={30} priority />
                        ExaPOS
                    </a>
                    <nav className="links" aria-label="Halaman">
                        {NAV.map((n) => (
                            <a key={n.href} href={n.href}>
                                {n.label}
                            </a>
                        ))}
                    </nav>
                    <a className="btn btn-p btn-sm" href="#demo">
                        Lihat demo
                    </a>
                </div>
            </header>

            <main id="top">
                <section className="hero">
                    <div className="wrap hero-grid">
                        <div>
                            <p className="ey">{HERO.eyebrow}</p>
                            <h1 style={{ marginTop: 12 }}>{kern(HERO.title)}</h1>
                            <p className="lead">{rich(HERO.lead)}</p>
                            <p className="body">{rich(HERO.audience)}</p>
                            <div className="cta">
                                <WaLink className="btn btn-p" message={WA.use} cta="hero">
                                    {HERO.cta}
                                </WaLink>
                                <a className="btn btn-s" href="#demo">
                                    {HERO.ctaDemo}
                                </a>
                            </div>
                            <p className="note">{rich(HERO.note)}</p>
                        </div>
                        <div>
                            {/* Layar lebar: laptop + HP. Di HP: dua layar HP berdampingan (laptop terlalu kecil untuk layar sempit).
                                `sizes` kecil untuk versi yang tersembunyi supaya HP tidak mengunduh gambar laptop besar, dan sebaliknya. */}
                            <div className="shots on-wide">
                                <div className="browser">
                                    <Image src={dashImg} alt={HERO.dashAlt} priority placeholder="blur" sizes="(min-width: 960px) 820px, (min-width: 720px) 100vw, 16px" />
                                </div>
                                <div className="phone">
                                    <Image src={kasirHpImg} alt={HERO.kasirAlt} priority sizes="(min-width: 960px) 190px, (min-width: 720px) 30vw, 16px" />
                                </div>
                            </div>
                            <div className="duo on-narrow">
                                <div className="device">
                                    <Image src={dashHpImg} alt={CALM.dashAlt} priority sizes="(min-width: 720px) 16px, 56vw" />
                                </div>
                                <div className="device">
                                    <Image src={kasirHpImg} alt={HERO.kasirAlt} priority sizes="(min-width: 720px) 16px, 56vw" />
                                </div>
                            </div>
                            <p className="shot-cap on-wide">{HERO.caption}</p>
                            <p className="shot-cap on-narrow">{HERO.captionMobile}</p>
                        </div>
                    </div>
                </section>

                <section className="soft-bg">
                    <div className="wrap split">
                        <div>
                            <h2>{kern(PROBLEM.title)}</h2>
                            {PROBLEM.paras.map((p) => (
                                <p className="body" key={p}>
                                    {rich(p)}
                                </p>
                            ))}
                        </div>
                        <div>
                            <Scraps />
                            <p className="punch">{rich(PROBLEM.punch)}</p>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="wrap">
                        <h2>{kern(FLOW.title)}</h2>
                        <p className="body">{FLOW.intro}</p>
                        <div className="fmap">
                            <Receipt
                                className="rc-print"
                                head={RECEIPT.shop}
                                sub={`${RECEIPT.no}\n${RECEIPT.time}\nKasir: ${RECEIPT.cashier}`}
                                label={`Contoh struk ${RECEIPT.no}: ${RECEIPT.items[0].name}, total Rp${RECEIPT.total}, dibayar ${RECEIPT.pay.label}`}
                                rows={[
                                    { kind: "rule" },
                                    ...RECEIPT.items.map((it) => ({ kind: "line" as const, left: it.name, sub: <><span>{it.qty}</span><span>{it.total}</span></> })),
                                    { kind: "rule" },
                                    { kind: "line", left: "Subtotal", right: RECEIPT.subtotal },
                                    { kind: "line", left: RECEIPT.tax.label, right: RECEIPT.tax.value },
                                    { kind: "total", left: "TOTAL", right: RECEIPT.total },
                                    { kind: "line", left: RECEIPT.pay.label, right: RECEIPT.pay.value },
                                    { kind: "rule" },
                                    { kind: "center", text: RECEIPT.thanks },
                                ]}
                            />
                            <ol className="fx">
                                {FLOW.steps.map((step, i) => (
                                    <li key={step}>
                                        <span>
                                            <b>{step}</b>
                                            <small>{RECEIPT.effects[i].detail}</small>
                                        </span>
                                        <strong>{RECEIPT.effects[i].value}</strong>
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <p className="note">{RECEIPT.note}</p>
                    </div>
                </section>

                <section className="soft-bg" id="kasir">
                    <div className="wrap">
                        <div className="row">
                            <div>
                                <p className="ey">{CASHIER.eyebrow}</p>
                                <h2 style={{ marginTop: 10 }}>{kern(CASHIER.title)}</h2>
                                <Points items={CASHIER.points} />
                                <p className="body">{rich(CASHIER.note)}</p>
                            </div>
                            {/* Layar lebar: kasir di tablet. HP: dialog pilih varian versi HP, supaya tetap terbaca. */}
                            <div className="device tablet on-wide">
                                <Image src={kasirImg} alt={CASHIER.imgAlt} placeholder="blur" sizes="(min-width: 960px) 600px, 100vw" />
                            </div>
                            <div className="shot card on-narrow">
                                <Image src={kasirVarianImg} alt={CASHIER.imgAltMobile} placeholder="blur" sizes="412px" />
                            </div>
                        </div>
                    </div>
                </section>

                <section id="pembukuan">
                    <div className="wrap">
                        <div className="lead-row">
                            <p className="ey">{BOOKS.eyebrow}</p>
                            <h2 style={{ marginTop: 10 }}>{kern(BOOKS.title)}</h2>
                            <Points items={BOOKS.points} />
                        </div>
                        {/* HP: tabel versi ringkas (semua kolom muat), tampil utuh tanpa digeser */}
                        <div className="shot wide on-wide">
                            <Image src={debtsImg} alt={BOOKS.imgAlt} placeholder="blur" sizes="(min-width: 1260px) 1220px, 100vw" />
                        </div>
                        <div className="shot wide on-narrow">
                            <Image src={debtsNarrowImg} alt={BOOKS.imgAlt} placeholder="blur" sizes="100vw" />
                        </div>
                    </div>
                </section>

                <section className="soft-bg" id="pantau">
                    <div className="wrap">
                        <div className="row">
                            <div>
                                <p className="ey">{CALM.eyebrow}</p>
                                <h2 style={{ marginTop: 10 }}>{kern(CALM.title)}</h2>
                                <p className="body">{rich(CALM.intro)}</p>
                                <Points items={CALM.points} />
                            </div>
                            <div className="device phone-lg">
                                <Image src={dashHpImg} alt={CALM.dashAlt} placeholder="blur" sizes="300px" />
                            </div>
                        </div>
                        <div className="row flip">
                            <div>
                                <h3>{kern(CALM.reportTitle)}</h3>
                                <p className="body">{rich(CALM.reportBody)}</p>
                            </div>
                            <div className="shot card">
                                <Image src={rp100Img} alt={CALM.reportAlt} sizes="368px" />
                            </div>
                        </div>
                        <div className="row">
                            <div>
                                <h3>{kern(CALM.rolesTitle)}</h3>
                                <p className="body">{rich(CALM.rolesBody)}</p>
                            </div>
                            <div className="shot card fade">
                                <Image src={rolesImg} alt={CALM.rolesAlt} sizes="368px" />
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="wrap">
                        <h2>{VERSUS.title}</h2>
                        <table className="vs">
                            <thead>
                                <tr>
                                    <th>Dulu</th>
                                    <th>Pakai ExaPOS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {VERSUS.rows.map((r) => (
                                    <tr key={r.old}>
                                        <td className="old">{r.old}</td>
                                        <td className="new">{rich(r.now)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="dark" id="harga">
                    <div className="wrap price">
                        <div>
                            <p className="mega">
                                {PRICE.amount}
                                <small>{PRICE.unit}</small>
                            </p>
                            <p className="lead" style={{ color: "#fff" }}>
                                {PRICE.per}
                            </p>
                            <p className="box">{rich(PRICE.argument)}</p>
                            <div className="cta">
                                <WaLink className="btn btn-p" message={WA.use} cta="price">
                                    {PRICE.cta}
                                </WaLink>
                            </div>
                        </div>
                        <Receipt
                            className="rc-price"
                            head={PRICE.receipt.head}
                            sub={PRICE.receipt.sub}
                            label={`${PRICE.amount}${PRICE.unit}. ${PRICE.includes}`}
                            rows={[
                                { kind: "rule" },
                                ...PRICE.receipt.lines.map((l) => ({ kind: "line" as const, left: l, right: PRICE.receipt.lineValue })),
                                { kind: "rule" },
                                { kind: "total", left: "TOTAL", right: PRICE.receipt.total },
                                { kind: "line", left: PRICE.receipt.perDay.label, right: PRICE.receipt.perDay.value },
                            ]}
                        />
                    </div>
                </section>

                <section id="demo">
                    <div className="wrap row">
                        <div>
                            <h2>{kern(DEMO.title)}</h2>
                            <p className="body">{rich(DEMO.body)}</p>
                            <div className="cta">
                                <WaLink className="btn btn-p" message={WA.demo} cta="demo">
                                    {DEMO.cta}
                                </WaLink>
                            </div>
                        </div>
                        <ol className="steps">
                            {DEMO.steps.map((s) => (
                                <li key={s}>{s}</li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section className="soft-bg" id="faq">
                    <div className="wrap faq-wrap">
                        <h2>{FAQ.title}</h2>
                        <div className="faq">
                            {FAQ.items.map((item, i) => (
                                <details key={item.q} open={i === 0}>
                                    <summary>&ldquo;{item.q}&rdquo;</summary>
                                    <p>{rich(item.a)}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="dark final">
                    <div className="wrap">
                        <h2>{kern(FINAL.title)}</h2>
                        <p className="body">{FINAL.body}</p>
                        <div className="cta">
                            <WaLink className="btn btn-p" message={WA.use} cta="final">
                                {FINAL.cta}
                            </WaLink>
                            <WaLink className="btn btn-s" message={WA.demo} cta="final_demo">
                                {FINAL.ctaDemo}
                            </WaLink>
                        </div>
                        <p className="note">
                            {FINAL.note} WhatsApp {formatWhatsapp()}
                        </p>
                    </div>
                </section>
            </main>

            <Marquee text={FINAL.tagline} />

            <div className="sticky">
                <span>
                    <b>{STICKY.title}</b>
                </span>
                <WaLink className="btn btn-p" message={WA.demo} cta="sticky">
                    {STICKY.label}
                </WaLink>
            </div>
        </div>
    );
}
