import type { Metadata } from "next";
import Image from "next/image";
import { FamilyFooter } from "@/components/family-footer";
import { Caption, Col, Faq, LetterTop, Paras, Part, Sign, StickyBar, WaButton } from "@/components/letter";
import { Marquee } from "@/components/marquee";
import { Tracker } from "@/components/tracker";
import { PRODUCTS, productOrigin } from "@/lib/products";
import { rich } from "@/lib/rich";
import { formatWhatsapp } from "@/lib/whatsapp";
import heroImg from "../../../public/assets/commerce-coco.webp";
import jmImg from "../../../public/assets/commerce-jm.webp";
import { CLIENTS, CONTACTED, FAQ, FINAL, FOUND, HERO, INCLUDED, META, PRICE, PROBLEM, PROCESS, STICKY, TRUSTED, WA } from "./_content";
import "@/styles/letter.css";

const product = PRODUCTS.exacommerce;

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
        images: [{ url: "/assets/commerce-coco.webp", width: 1600, height: 1000 }],
    },
    twitter: { card: "summary_large_image", title: META.title, description: META.description },
};

export default function ExaCommercePage() {
    return (
        <div className="lp-letter" data-product={product.key}>
            <Tracker event={product.event} />
            <LetterTop name={product.name} />

            <main id="top">
                <article>
                    <Part>
                        <Col>
                            <p className="kick">{HERO.kicker}</p>
                            <h1>{HERO.title}</h1>
                            <p className="lead">{rich(HERO.lead)}</p>
                            <p>{HERO.sub}</p>
                            <WaButton message={WA.hero} cta="hero" icon>
                                {HERO.cta}
                            </WaButton>
                            <p className="btn-note">{HERO.note}</p>
                        </Col>
                        <figure className="wide">
                            <Image src={heroImg} alt={HERO.imgAlt} priority sizes="(min-width: 1120px) 1080px, 100vw" />
                            <Caption {...HERO.imgCaption} />
                        </figure>
                    </Part>

                    <Part>
                        <Col>
                            <h2>{PROBLEM.title}</h2>
                            <Paras items={PROBLEM.paras} />
                        </Col>
                    </Part>

                    <Part id="dicari">
                        <Col>
                            <p className="step">{FOUND.step}</p>
                            <h2>{FOUND.title}</h2>
                            <p>{rich(FOUND.body)}</p>
                        </Col>
                    </Part>

                    <Part id="dipercaya">
                        <Col>
                            <p className="step">{TRUSTED.step}</p>
                            <h2>{TRUSTED.title}</h2>
                            <p>{rich(TRUSTED.body)}</p>
                            <h3>{TRUSTED.proofTitle}</h3>
                        </Col>
                        <figure className="wide">
                            <Image src={jmImg} alt={TRUSTED.imgAlt} sizes="(min-width: 1120px) 1080px, 100vw" />
                            <Caption {...TRUSTED.imgCaption} />
                        </figure>
                        <Col>
                            <ul className="clients">
                                {CLIENTS.map((c) => (
                                    <li key={c.domain}>
                                        <q>{c.quote}</q>
                                        <span>
                                            <b>{c.name}</b>, {c.kind}.{" "}
                                            <a href={`https://${c.domain}`} target="_blank" rel="noopener">
                                                {c.domain}
                                            </a>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            <p>{rich(TRUSTED.closer)}</p>
                            <p className="fine">{TRUSTED.quoteNote}</p>
                        </Col>
                    </Part>

                    <Part id="dihubungi">
                        <Col>
                            <p className="step">{CONTACTED.step}</p>
                            <h2>{CONTACTED.title}</h2>
                            <p>{rich(CONTACTED.body)}</p>
                            <WaButton message={WA.contact} cta="contact">
                                {CONTACTED.cta}
                            </WaButton>
                        </Col>
                    </Part>

                    <Part>
                        <Col>
                            <h2>{INCLUDED.title}</h2>
                            <ul className="vs">
                                {INCLUDED.rows.map((r) => (
                                    <li key={r.pain}>
                                        <s>{r.pain}</s>
                                        <span>{rich(r.ours)}</span>
                                    </li>
                                ))}
                            </ul>
                        </Col>
                    </Part>

                    <Part id="harga" tint>
                        <Col>
                            <h2>{PRICE.title}</h2>
                            <div className="price">
                                <p className="amt">{PRICE.amount}</p>
                                <p className="per">{rich(PRICE.per)}</p>
                                <p>{rich(PRICE.argument)}</p>
                                <div className="row">
                                    <span>{PRICE.renewalLabel}</span>
                                    <b>{PRICE.renewal}</b>
                                </div>
                            </div>
                            <p className="fine">{PRICE.optional}</p>
                            <WaButton message={WA.price} cta="price">
                                {PRICE.cta}
                            </WaButton>
                        </Col>
                    </Part>

                    <Part>
                        <Col>
                            <h2>{PROCESS.title}</h2>
                            <ol className="need">
                                {PROCESS.needs.map((n) => (
                                    <li key={n}>{n}</li>
                                ))}
                            </ol>
                            <ol className="tl">
                                {PROCESS.weeks.map((w) => (
                                    <li key={w.when}>
                                        <b>{w.when}</b>
                                        <span>{rich(w.what)}</span>
                                    </li>
                                ))}
                            </ol>
                        </Col>
                    </Part>

                    <Part id="faq">
                        <Col>
                            <h2>{FAQ.title}</h2>
                            <Faq items={FAQ.items} />
                        </Col>
                    </Part>

                    <Part tint>
                        <Col>
                            <h2>{FINAL.title}</h2>
                            <p className="lead">{FINAL.lead}</p>
                            <p>{rich(FINAL.body)}</p>
                            <WaButton message={WA.final} cta="final">
                                {FINAL.cta}
                            </WaButton>
                            <p className="btn-note">WhatsApp {formatWhatsapp()}</p>
                            <Sign team={FINAL.team} />
                        </Col>
                    </Part>
                </article>
            </main>

            <Marquee text={FINAL.tagline} />
            <FamilyFooter current={product.key} />
            <StickyBar title={STICKY.title} sub={STICKY.sub} label={STICKY.label} message={WA.hero} />
        </div>
    );
}
