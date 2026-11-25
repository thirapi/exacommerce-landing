import type { Metadata } from "next";
import { Tracker } from "@/components/tracker";
import { PRODUCTS, productHref, productOrigin } from "@/lib/products";
import { rich } from "@/lib/rich";
import { formatWhatsapp } from "@/lib/whatsapp";
import { Schibsted_Grotesk } from "next/font/google";
import {
    CLOSE,
    FAQ,
    FAQ_HEAD,
    LP_HERO,
    META,
    NAV,
    NEEDS,
    OWNER,
    PACKAGE,
    PRICE_SEC,
    SALES,
    SHOWCASE,
    SITES,
    STEPS,
    STICKY,
    TEMPLATE_NOTE,
    TEMPLATES,
    TPL,
    WA,
} from "./_content";
import { Brand, Clock, Faq, OpenSign, Owner, Package, Shot, Showcase, SitesRail, StickyBar, Templates, WaBtn, Weeks, Window } from "./_landing";
import { Motion } from "./_motion/motion";
import "@/styles/exacommerce.css";

// Landing "Etalase 24 Jam". Arah & aturan: docs/exacommerce/01–03. Proposal /penawaran tetap memakai _ui.tsx + commerce.css.
const grotesk = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap" });

const product = PRODUCTS.exacommerce;
const wa = SALES.whatsapp;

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
    twitter: { card: "summary_large_image", title: META.title, description: META.description },
};

export default function ExaCommercePage() {
    return (
        <div className={`ec ${grotesk.variable}`} id="top">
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
                        <div className="copy">
                            <h1>{LP_HERO.title}</h1>
                            <div className="side">
                                <p className="lead">{LP_HERO.lead}</p>
                                <p className="price">
                                    <b>{LP_HERO.price}</b> {LP_HERO.priceNote}
                                </p>
                                <WaBtn message={WA.hero} cta="hero" number={wa}>
                                    {LP_HERO.cta}
                                </WaBtn>
                            </div>
                        </div>
                        <nav className="ec-chips" aria-label="Bagian halaman">
                            {NAV.map((n) => (
                                <a key={n.href} href={n.href}>
                                    {n.label}
                                </a>
                            ))}
                        </nav>
                        <div className="shop">
                            <OpenSign />
                            <Window path={LP_HERO.domain} typing>
                                <Shot src={LP_HERO.img} alt={LP_HERO.imgAlt} priority sizes="(min-width: 1240px) 1160px, 100vw" />
                            </Window>
                            <Clock time={LP_HERO.time} />
                        </div>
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
                    <SitesRail items={SITES.items} />
                    <div className="ec-wrap">
                        <p className="ec-fine">{SITES.note}</p>
                    </div>
                </section>

                <section id="paket" className="ec-sec" data-sky style={{ ["--here" as string]: "var(--sky-senja)" }}>
                    <div className="ec-wrap">
                        <div className="ec-head" data-reveal>
                            <h2>{PACKAGE.title}</h2>
                            <p>{PACKAGE.lead}</p>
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
                        <Templates items={TEMPLATES} note={TEMPLATE_NOTE} />
                        <WaBtn message={WA.template} cta="template" number={wa}>
                            Tanya templat via WhatsApp
                        </WaBtn>
                    </div>
                </section>

                <div className="ec-night" data-night>
                    <section id="harga" className="ec-sec ec-price">
                        <div className="ec-wrap">
                            <div className="amount">
                                <OpenSign className="small" />
                                <h2>{PRICE_SEC.title}</h2>
                                <p className="big">
                                    {PRICE_SEC.amount}
                                    <small>{PRICE_SEC.first}</small>
                                </p>
                                <p>{PRICE_SEC.perMonth}</p>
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
                            <Faq items={FAQ} />
                        </div>
                    </section>

                    <section className="ec-sec ec-close">
                        <div className="ec-wrap">
                            <OpenSign />
                            <h2>{CLOSE.title}</h2>
                            <p>{CLOSE.lead}</p>
                            <div className="contact">
                                <span>
                                    <small>{CLOSE.contactLabel}</small>
                                    <b>{SALES.name}</b>
                                    <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener" data-cta="final-number">
                                        WhatsApp {formatWhatsapp(wa)}
                                    </a>
                                </span>
                                <WaBtn message={WA.final} cta="final" number={wa}>
                                    {CLOSE.cta}
                                </WaBtn>
                            </div>
                        </div>
                    </section>

                    <footer className="ec-foot">
                        <div className="ec-wrap">
                            <span>
                                <b>Exa Commerce</b> by Exantara · <a href="https://exantara.com">exantara.com</a>
                            </span>
                            <span>
                                Juga dari Exantara: <a href={productHref("exapos")}>ExaPOS</a> · <a href={productHref("examedia")}>Exa Media</a>
                            </span>
                        </div>
                    </footer>
                </div>
            </main>

            <StickyBar price={STICKY.title} sub={STICKY.sub} label={STICKY.label} message={WA.hero} number={wa} />
        </div>
    );
}
