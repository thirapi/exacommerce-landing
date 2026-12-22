import type { Metadata } from "next";
import { Tracker } from "@/components/tracker";
import { Marquee } from "@/components/marquee";
import { PRODUCTS, productOrigin } from "@/lib/products";
import { kern, rich } from "@/lib/rich";
import { Inter } from "next/font/google";
import { formatWhatsapp, WA_NUMBER } from "@/lib/whatsapp";
import { CLOSE, FAQ_HEAD, FOOTER, LP_FAQ, LP_HERO, LP_STICKY, LP_TEMPLATES, META, LP_STEPS, NAV, NEEDS, PLANS, PLATFORM, SHOWCASE, SITES, TEMPLATE_NOTE, TPL, WA } from "./_content";
import { Brand, ExaCommerceMark, ExantaraLogo, Faq, Footer, Head, HeroStage, Plans, Platform, Process, Shot, Showcase, SitesRail, StickyBar, Templates, WaBtn, Window } from "./_landing";
import { Motion } from "./_motion/motion";
import "@/styles/exacommerce.css";

// Landing Exa Commerce. Posisi: tim resmi Exantara (seperti Expatify ke Shopify). Gaya minimal: Fashora
// (thirapi.github.io/fashora-landing). Proposal /penawaran tetap memakai _ui.tsx + commerce.css.

// Inter variabel dengan sumbu optical size: di ukuran judul otomatis jadi potongan "Inter Display" (sama dengan Fashora).
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter", display: "swap" });

// Landing publik mengarah ke tim Exantara (nomor kantor). Nama & nomor sales hanya di proposal /penawaran (dari ref).
const wa = WA_NUMBER;
const product = PRODUCTS.exacommerce;
/** Platform Exantara (demo: exantara.com; di exantara-saas dibaca dari platformUrl). */
const platformUrl = (path: string) => `https://exantara.com${path === "/" ? "" : path}`;
const platformHref = platformUrl("/");

export const metadata: Metadata = {
    metadataBase: new URL(productOrigin(product.key)),
    title: META.title,
    description: META.description,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    icons: { icon: "/assets/exacommerce-mark.svg" },
    openGraph: {
        type: "website",
        locale: "id_ID",
        siteName: "Exa Commerce",
        title: META.title,
        description: META.description,
        url: "/",
        images: [{ url: "/assets/exacommerce/hero.webp", width: 2000, height: 1458 }],
    },
    twitter: {
        card: "summary_large_image",
        title: META.title,
        description: META.description,
        images: ["/assets/exacommerce/hero.webp"],
    },
};

export default function ExaCommercePage() {
    return (
        <div className={`ec ${inter.variable}`} id="top">
            <Tracker event={product.event} />
            <Motion rootId="top" />

            <header className="ec-top" data-top>
                <div className="ec-wrap">
                    <Brand />
                    <nav aria-label="Bagian halaman">
                        {NAV.map((n) => (
                            <a key={n.href} href={n.href}>
                                {n.label}
                            </a>
                        ))}
                    </nav>
                    <WaBtn message={WA.hero} cta="top" number={wa} variant="sm">
                        Chat<span className="wa-word"> WhatsApp</span>
                    </WaBtn>
                </div>
            </header>

            <main>
                <section className="ec-hero" data-hero>
                    <div className="ec-wrap grid">
                        <div className="copy">
                            <h1>{kern(LP_HERO.title)}</h1>
                            <p className="lead">{rich(LP_HERO.lead)}</p>
                            <p className="price">
                                {/* Harga lama + harga baru tidak boleh terpisah baris (lihat .nw). */}
                                <span className="nw">
                                    <del>{LP_HERO.priceWas}</del> <b>{LP_HERO.price}</b>
                                </span>{" "}
                                {rich(LP_HERO.priceNote)}
                            </p>
                            <WaBtn message={WA.hero} cta="hero" number={wa}>
                                {LP_HERO.cta}
                            </WaBtn>
                        </div>
                        <HeroStage img={LP_HERO.img} alt={LP_HERO.imgAlt} cards={LP_HERO.cards} mark={<ExantaraLogo />} markLabel={LP_HERO.platformLabel} note={LP_HERO.note} />
                        <ul className="checks">
                            {LP_HERO.points.map((p) => (
                                <li key={p}>{p}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section id="platform" className="ec-sec">
                    <div className="ec-wrap">
                        <Head title={PLATFORM.title} lead={PLATFORM.lead} />
                        <Platform sides={PLATFORM.sides} marks={[<ExantaraLogo key="x" />, <ExaCommerceMark key="e" />]} />
                        <p className="ec-center">
                            <a className="ec-link" href={platformHref} target="_blank" rel="noopener">
                                {PLATFORM.link}
                            </a>
                        </p>
                    </div>
                </section>

                <section id="klien" className="ec-sec ec-sites">
                    <div className="ec-wrap">
                        <Head title={SITES.title} lead={SITES.lead} />
                    </div>
                    <SitesRail items={SITES.items} />
                </section>

                <section id="etalase" className="ec-sec">
                    <div className="ec-wrap">
                        <Head title={SHOWCASE.title} lead={rich(SHOWCASE.lead)} />
                        <Showcase steps={SHOWCASE.steps} />
                    </div>
                </section>

                <section id="harga" className="ec-sec">
                    <div className="ec-wrap">
                        <Head title={PLANS.title} lead={PLANS.lead} />
                        <Plans name={PLANS.name} years={PLANS.years} includedTitle={PLANS.includedTitle} benefits={PLANS.benefits} cta={PLANS.cta} message={WA.price} number={wa} />
                        <Process title={PLANS.processTitle} steps={LP_STEPS} needsTitle={PLANS.needsTitle} needs={NEEDS} />
                    </div>
                </section>

                <section id="templat" className="ec-sec">
                    <div className="ec-wrap">
                        <Head title={TPL.title} lead={TPL.lead} />
                        <Templates items={LP_TEMPLATES} note={TEMPLATE_NOTE} />
                        <p className="ec-center">
                            <WaBtn message={WA.template} cta="template" number={wa}>
                                Diskusikan desain via WhatsApp
                            </WaBtn>
                        </p>
                    </div>
                </section>

                <section id="tanya" className="ec-sec">
                    <div className="ec-wrap">
                        <Faq
                            title={FAQ_HEAD.title}
                            items={LP_FAQ}
                            aside={
                                <>
                                    <p>{FAQ_HEAD.aside}</p>
                                    <WaBtn message={WA.hero} cta="faq" number={wa} variant="ghost">
                                        {FAQ_HEAD.cta}
                                    </WaBtn>
                                </>
                            }
                        />
                    </div>
                </section>

                <section className="ec-sec ec-close-sec">
                    <div className="ec-wrap">
                        <div className="ec-close">
                            <div className="copy">
                                <h2>{CLOSE.title}</h2>
                                <p className="lead">{CLOSE.lead}</p>
                                <WaBtn message={WA.final} cta="final" number={wa}>
                                    {CLOSE.cta}
                                </WaBtn>
                                <p className="contact">
                                    <small>{CLOSE.contactLabel}</small>
                                    <b>{CLOSE.team}</b>
                                    <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener" data-cta="final-number">
                                        WhatsApp {formatWhatsapp(wa)}
                                    </a>
                                </p>
                            </div>
                            <div className="peek" aria-hidden="true">
                                <Window path={SITES.items[1].domain}>
                                    <Shot src={SITES.items[1].img} alt="" sizes="(min-width: 960px) 560px, 90vw" />
                                </Window>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <div className="ec-end">
                <Marquee text={CLOSE.tagline} mark={<ExaCommerceMark />} />
            </div>
            <Footer
                about={FOOTER.about}
                cols={[
                    { title: FOOTER.navTitle, links: NAV },
                    {
                        title: FOOTER.contactTitle,
                        links: [
                            { href: `https://wa.me/${wa}`, label: formatWhatsapp(wa), external: true, cta: "footer-number" },
                            { href: `https://wa.me/${wa}?text=${encodeURIComponent(WA.hero)}`, label: FOOTER.consult, external: true, cta: "footer-consult" },
                        ],
                    },
                    {
                        title: FOOTER.platformTitle,
                        links: [
                            { href: platformHref, label: PLATFORM.link, external: true },
                            { href: platformUrl("/tema"), label: FOOTER.themes, external: true },
                        ],
                    },
                ]}
                cta={
                    <WaBtn message={WA.hero} cta="footer" number={wa} variant="sm">
                        Chat WhatsApp
                    </WaBtn>
                }
                poweredBy={FOOTER.poweredBy}
                platformHref={platformHref}
                mark={<ExantaraLogo />}
            />
            <StickyBar price={LP_STICKY.title} label={LP_STICKY.label} message={WA.hero} number={wa} />
        </div>
    );
}
