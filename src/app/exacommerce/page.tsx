import type { Metadata } from "next";
import { Tracker } from "@/components/tracker";
import { Marquee } from "@/components/marquee";
import { PRODUCTS, productOrigin } from "@/lib/products";
import { kern, rich } from "@/lib/rich";
import { formatWhatsapp, WA_NUMBER } from "@/lib/whatsapp";
import { CLOSE, FAQ_HEAD, LP_FAQ, LP_HERO, LP_STICKY, META, NAV, NEEDS, OWNER, PACKAGE, PRICE_SEC, SHOWCASE, SITES, STEPS, LP_TEMPLATES, TEMPLATE_NOTE, TPL, WA } from "./_content";
import { Brand, Faq, Owner, Package, Shot, Showcase, SitesRail, StickyBar, Templates, WaBtn, Weeks, Window } from "./_landing";
import { Motion } from "./_motion/motion";
import "@/styles/exacommerce.css";

// Landing "Etalase 24 Jam". Arah & aturan: docs/exacommerce/01–03. Proposal /penawaran tetap memakai _ui.tsx + commerce.css.

const product = PRODUCTS.exacommerce;
// Landing publik mengarah ke tim Exantara (nomor kantor). Nama & nomor sales hanya di proposal /penawaran (dari ref).
const wa = WA_NUMBER;

export const metadata: Metadata = {
    metadataBase: new URL(productOrigin(product.key)),
    title: META.title,
    description: META.description,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    icons: { icon: "/assets/exantara-mark.svg" },
    openGraph: {
        type: "website",
        locale: "id_ID",
        title: META.title,
        description: META.description,
        url: "/",
        images: [{ url: "/assets/exacommerce/hero.webp", width: 2000, height: 1458 }],
    },
    twitter: {
        card: "summary_large_image",
        title: META.title,
        description: META.description,
    },
};

export default function ExaCommercePage() {
    return (
        <div className="ec" id="top">
            <Tracker event={product.event} />
            <Motion rootId="top" />

            <header className="ec-top">
                <div className="ec-wrap">
                    <Brand />
                    <nav aria-label="Bagian halaman">
                        {NAV.map((n) => (
                            <a key={n.href} href={n.href}>
                                {n.label}
                            </a>
                        ))}
                    </nav>
                    <WaBtn message={WA.hero} cta="top" number={wa} size="sm">
                        Chat WhatsApp
                    </WaBtn>
                </div>
            </header>

            <main>
                <section className="ec-hero" data-hero data-sky style={{ ["--here" as string]: "var(--sky-pagi)" }}>
                    <div className="ec-wrap">
                        <div className="grid">
                            <div className="copy">
                                <h1>{kern(LP_HERO.title)}</h1>
                                <p className="lead">{rich(LP_HERO.lead)}</p>
                                <ul className="ec-checks">
                                    {LP_HERO.points.map((p) => (
                                        <li key={p}>{p}</li>
                                    ))}
                                </ul>
                                <p className="price">
                                    <b>{LP_HERO.price}</b> {rich(LP_HERO.priceNote)}
                                </p>
                                <WaBtn message={WA.hero} cta="hero" number={wa}>
                                    {LP_HERO.cta}
                                </WaBtn>
                            </div>
                            <div className="shop">
                                <Window path={LP_HERO.domain} typing>
                                    <Shot src={LP_HERO.img} alt={LP_HERO.imgAlt} priority sizes="(min-width: 960px) 640px, 100vw" />
                                </Window>
                            </div>
                        </div>
                        <div className="ec-trust">
                            <a href="#klien">{LP_HERO.trust}</a>
                            <ul>
                                {SITES.items.map((c) => (
                                    <li key={c.domain} translate="no">
                                        {c.name}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <nav className="ec-chips" aria-label="Bagian halaman">
                            {NAV.map((n) => (
                                <a key={n.href} href={n.href}>
                                    {n.label}
                                </a>
                            ))}
                        </nav>
                    </div>
                </section>

                <section id="etalase" className="ec-sec" data-sky style={{ ["--here" as string]: "var(--sky-siang)" }}>
                    <div className="ec-wrap">
                        <div className="ec-head" data-reveal>
                            <h2>{SHOWCASE.title}</h2>
                            <p>{rich(SHOWCASE.lead)}</p>
                        </div>
                        <Showcase steps={SHOWCASE.steps} toast={SHOWCASE.toast} />
                        <h3 className="ec-sub">{OWNER.title}</h3>
                        <Owner items={OWNER.items} />
                    </div>
                </section>

                <section id="klien" className="ec-sec ec-sites" data-sky style={{ ["--here" as string]: "var(--sky-sore)" }}>
                    <div className="ec-wrap">
                        <div className="ec-head" data-reveal>
                            <h2>{SITES.title}</h2>
                            <p>{SITES.lead}</p>
                        </div>
                    </div>
                    <div className="ec-wrap">
                        <p className="ec-swipe">{SITES.hint}</p>
                    </div>
                    <SitesRail items={SITES.items} />
                    <div className="ec-wrap">
                        <p className="ec-fine">{SITES.note}</p>
                    </div>
                </section>

                <section id="paket" className="ec-sec" data-sky style={{ ["--here" as string]: "var(--sky-senja)" }}>
                    <div className="ec-wrap">
                        <div className="ec-head" data-reveal>
                            <h2>{PACKAGE.title}</h2>
                            <p>{rich(PACKAGE.lead)}</p>
                        </div>
                        <Package groups={PACKAGE.groups} total={PACKAGE.total} />
                    </div>
                </section>

                <section id="templat" className="ec-sec" data-sky style={{ ["--here" as string]: "var(--sky-petang)" }}>
                    <div className="ec-wrap">
                        <div className="ec-head" data-reveal>
                            <h2>{TPL.title}</h2>
                            <p>{TPL.lead}</p>
                        </div>
                        <Templates items={LP_TEMPLATES} note={TEMPLATE_NOTE} />
                        <WaBtn message={WA.template} cta="template" number={wa}>
                            Tanya templat via WhatsApp
                        </WaBtn>
                    </div>
                </section>

                <div className="ec-night" data-night>
                    <section id="harga" className="ec-sec ec-price">
                        <div className="ec-wrap">
                            <div className="amount">
                                <h2>{PRICE_SEC.title}</h2>
                                <p className="big">
                                    {PRICE_SEC.amount}
                                    <small>{PRICE_SEC.first}</small>
                                </p>
                                <p>{rich(PRICE_SEC.perDay)}</p>
                                <p className="renew">{PRICE_SEC.renewal}</p>
                                <WaBtn message={WA.price} cta="price" number={wa}>
                                    {PRICE_SEC.cta}
                                </WaBtn>
                            </div>
                            <div className="plan">
                                <h3>{PRICE_SEC.processTitle}</h3>
                                <Weeks steps={STEPS} />
                                <h3>{PRICE_SEC.needsTitle}</h3>
                                <ul className="ec-needs">
                                    {NEEDS.map((n) => (
                                        <li key={n}>{n}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>

                    <section id="tanya" className="ec-sec">
                        <div className="ec-wrap ec-faq-wrap">
                            <h2>{FAQ_HEAD.title}</h2>
                            <Faq items={LP_FAQ} />
                        </div>
                    </section>

                    <section className="ec-sec ec-close">
                        <div className="ec-wrap">
                            <div className="card">
                                <h2>{CLOSE.title}</h2>
                                <p className="lead">{CLOSE.lead}</p>
                                <div className="contact">
                                    <span>
                                        <small>{CLOSE.contactLabel}</small>
                                        <b>{CLOSE.team}</b>
                                        <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener" data-cta="final-number">
                                            WhatsApp {formatWhatsapp(wa)}
                                        </a>
                                    </span>
                                    <WaBtn message={WA.final} cta="final" number={wa}>
                                        {CLOSE.cta}
                                    </WaBtn>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <div className="ec-end">
                <Marquee text={CLOSE.tagline} />
            </div>
            <StickyBar price={LP_STICKY.title} label={LP_STICKY.label} message={WA.hero} number={wa} />
        </div>
    );
}
