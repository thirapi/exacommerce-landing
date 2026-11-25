import type { Metadata } from "next";
import { Tracker } from "@/components/tracker";
import { PRODUCTS, productOrigin } from "@/lib/products";
import { rich } from "@/lib/rich";
import { formatWhatsapp } from "@/lib/whatsapp";
import {
    CASE,
    CLIENTS,
    DASHBOARD,
    EDITOR,
    FAQ,
    FAQ_HEAD,
    FINAL,
    HERO,
    INCLUDED,
    INCLUDED_SHORT,
    META,
    MOBILE,
    NEEDS,
    PORTFOLIO,
    PRICING,
    SALES,
    STEPS,
    STICKY,
    TEMPLATE_NOTE,
    TEMPLATES,
    TPL,
    WA,
} from "./_content";
import { Checks, ClientList, Contact, FaqGrid, Feats, Footer, Head, Needs, Sec, Shot, Steps, Sticky, Templates, TopBar, WaBtn } from "./_ui";
import "@/styles/commerce.css";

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
        <div className="cx" id="top">
            <Tracker event={product.event} />
            <TopBar
                right={
                    <WaBtn message={WA.hero} cta="top" number={wa} ghost>
                        Chat WhatsApp
                    </WaBtn>
                }
            />

            <main>
                <Sec tone="navy" className="cx-hero">
                    <Head as="h1" title={HERO.title} lead={HERO.lead} />
                    <div className="cx-actions">
                        <WaBtn message={WA.hero} cta="hero" number={wa}>
                            {HERO.cta}
                        </WaBtn>
                        <p>{rich(HERO.price)}</p>
                    </div>
                    <Shot src={HERO.img} alt={HERO.imgAlt} priority className="bleed-m" />
                </Sec>

                <Sec id="studi-kasus" tone="brown">
                    <Shot src={CASE.img} alt={CASE.imgAlt} className="framed" />
                    <Head title={CASE.title} lead={CASE.body} />
                    <ul className="cx-tags">
                        {CASE.tags.map((t) => (
                            <li key={t}>{t}</li>
                        ))}
                    </ul>
                    <a className="cx-link" href={`https://${CASE.link}`} target="_blank" rel="noopener">
                        Buka {CASE.link}
                    </a>
                </Sec>

                <Sec id="editor" tone="mist">
                    <Head title={EDITOR.title} lead={EDITOR.lead} />
                    <Shot src={EDITOR.img} alt={EDITOR.imgAlt} className="bleed" />
                    <Feats items={EDITOR.items} />
                </Sec>

                <Sec id="ponsel" tone="blue">
                    <Head title={MOBILE.title} lead={MOBILE.lead} />
                    <Shot src={MOBILE.img} alt={MOBILE.imgAlt} className="bleed" />
                    <Feats items={MOBILE.items} />
                </Sec>

                <Sec id="dasbor" tone="white">
                    <Head title={DASHBOARD.title} lead={DASHBOARD.lead} />
                    <Shot src={DASHBOARD.img} alt={DASHBOARD.imgAlt} className="bleed" />
                    <Feats items={DASHBOARD.items} />
                    <p className="cx-fine">{DASHBOARD.note}</p>
                </Sec>

                <Sec id="paket" tone="navy">
                    <Head title={INCLUDED.title} lead={INCLUDED.lead} />
                    <Shot src={INCLUDED.img} alt={INCLUDED.imgAlt} className="bleed-m" />
                    <Checks items={INCLUDED_SHORT} />
                </Sec>

                <Sec id="templat" tone="mist">
                    <Head title={TPL.title} lead={TPL.lead} />
                    <Templates items={TEMPLATES} note={TEMPLATE_NOTE} />
                </Sec>

                <Sec id="portofolio" tone="white">
                    <Head title={PORTFOLIO.title} lead={PORTFOLIO.lead} />
                    <ClientList items={CLIENTS} />
                </Sec>

                <Sec id="harga" tone="mist">
                    <Head title={PRICING.title} lead={PRICING.lead} />
                    <WaBtn message={WA.price} cta="price" number={wa}>
                        {PRICING.cta}
                    </WaBtn>
                    <h3>{PRICING.processTitle}</h3>
                    <Steps steps={STEPS} />
                    <Needs title={PRICING.needsTitle} items={NEEDS} />
                </Sec>

                <Sec id="faq" tone="white">
                    <Head title={FAQ_HEAD.title} />
                    <FaqGrid items={FAQ} />
                </Sec>

                <Sec tone="navy" className="cx-final">
                    <Head title={FINAL.title} lead={FINAL.lead} />
                    <Contact label={FINAL.contactLabel} name={SALES.name} phone={formatWhatsapp(wa)}>
                        <WaBtn message={WA.final} cta="final" number={wa}>
                            {FINAL.cta}
                        </WaBtn>
                    </Contact>
                </Sec>
            </main>

            <Footer right={<span>exacommerce.exantara.com</span>} />
            <Sticky title={STICKY.title} sub={STICKY.sub} label={STICKY.label} message={WA.hero} number={wa} />
        </div>
    );
}
