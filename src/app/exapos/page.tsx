import type { Metadata } from "next";
import Image from "next/image";
import { FamilyFooter } from "@/components/family-footer";
import { Marquee } from "@/components/marquee";
import { Tracker } from "@/components/tracker";
import { WaLink } from "@/components/wa-link";
import { PRODUCTS, productOrigin } from "@/lib/products";
import { kern, rich } from "@/lib/rich";
import { formatWhatsapp } from "@/lib/whatsapp";
import dashImg from "../../../public/assets/dashboard-wide.jpg";
import kasirImg from "../../../public/assets/kasir-mobile.jpg";
import { BOOKS, CALM, CASHIER, DEMO, FAQ, FINAL, FLOW, HERO, META, NAV, PRICE, PROBLEM, STICKY, VERSUS, WA } from "./_content";
import "@/styles/product.css";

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
        images: [{ url: "/assets/dashboard-wide.jpg", width: 1440, height: 900 }],
    },
    twitter: { card: "summary_large_image", title: META.title, description: META.description },
};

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
    const { modal, biaya, untung } = CALM.per100;

    return (
        <div className="lp-product">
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
                            <div className="shots">
                                <div className="browser">
                                    <Image src={dashImg} alt={HERO.dashAlt} priority sizes="(min-width: 960px) 680px, 100vw" />
                                </div>
                                <div className="phone">
                                    <Image src={kasirImg} alt={HERO.kasirAlt} priority sizes="170px" />
                                </div>
                            </div>
                            <p className="shot-cap">{HERO.caption}</p>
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
                            <ul className="scatter">
                                {PROBLEM.scattered.map((s) => (
                                    <li key={s.what}>
                                        <b>{s.what}</b>
                                        {s.where}
                                    </li>
                                ))}
                            </ul>
                            <p className="punch">{rich(PROBLEM.punch)}</p>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="wrap">
                        <h2>{kern(FLOW.title)}</h2>
                        <p className="body">{FLOW.intro}</p>
                        <ol className="flow">
                            {FLOW.steps.map((s) => (
                                <li key={s}>{s}</li>
                            ))}
                        </ol>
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
                            <div className="frame tall">
                                <Image src={kasirImg} alt={CASHIER.imgAlt} sizes="300px" />
                            </div>
                        </div>
                    </div>
                </section>

                <section id="pembukuan">
                    <div className="wrap">
                        <div className="row flip">
                            <div>
                                <p className="ey">{BOOKS.eyebrow}</p>
                                <h2 style={{ marginTop: 10 }}>{kern(BOOKS.title)}</h2>
                                <Points items={BOOKS.points} />
                            </div>
                            <div className="frame">
                                <div className="ui" aria-label={BOOKS.debts.title}>
                                    <p className="t">{BOOKS.debts.title}</p>
                                    {BOOKS.debts.rows.map((r) => (
                                        <div className="item" key={r.name}>
                                            <span>
                                                {r.name}
                                                <small>{r.detail}</small>
                                            </span>
                                            <span className={`pill ${r.tone}`}>{r.status}</span>
                                        </div>
                                    ))}
                                    <div className="item">
                                        <span>
                                            <b>{BOOKS.debts.totalLabel}</b>
                                        </span>
                                        <span className="amt">{BOOKS.debts.total}</span>
                                    </div>
                                </div>
                            </div>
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
                            <div className="frame crop">
                                <Image src={dashImg} alt={CALM.dashAlt} sizes="(min-width: 960px) 560px, 100vw" />
                            </div>
                        </div>
                        <div className="row flip">
                            <div>
                                <h3>{kern(CALM.reportTitle)}</h3>
                                <p className="body">{rich(CALM.reportBody)}</p>
                                <h3 style={{ marginTop: 32 }}>{kern(CALM.rolesTitle)}</h3>
                                <p className="body">{rich(CALM.rolesBody)}</p>
                            </div>
                            <div className="frame" style={{ background: "#fff" }}>
                                <div className="ui">
                                    <p className="t">{CALM.per100Title}</p>
                                    <div className="per100" aria-label={`Modal barang Rp${modal}, biaya Rp${biaya}, untung Rp${untung}`}>
                                        <span className="m" style={{ flexBasis: `${modal}%` }}>
                                            Rp{modal}
                                        </span>
                                        <span className="b" style={{ flexBasis: `${biaya}%` }}>
                                            Rp{biaya}
                                        </span>
                                        <span className="u" style={{ flexBasis: `${untung}%` }}>
                                            Rp{untung}
                                        </span>
                                    </div>
                                    <p className="legend">
                                        <span>Modal barang</span>
                                        <span>Biaya</span>
                                        <span style={{ color: "var(--a)", fontWeight: 700 }}>Untung Anda</span>
                                    </p>
                                    <p className="t" style={{ marginTop: 10 }}>
                                        Hak akses
                                    </p>
                                    <ul className="roles">
                                        {CALM.roles.map((r) => (
                                            <li key={r.role} className={r.own ? "own" : undefined}>
                                                <b>{r.role}</b>
                                                {r.can}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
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
                            <p className="incl">{PRICE.includes}</p>
                            <div className="cta">
                                <WaLink className="btn btn-p" message={WA.use} cta="price">
                                    {PRICE.cta}
                                </WaLink>
                            </div>
                        </div>
                        <p className="box">{rich(PRICE.argument)}</p>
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
            <FamilyFooter current={product.key} />

            <div className="sticky">
                <span>
                    <b>{STICKY.title}</b>
                    {STICKY.sub}
                </span>
                <WaLink className="btn btn-p" message={WA.demo} cta="sticky">
                    {STICKY.label}
                </WaLink>
            </div>
        </div>
    );
}
