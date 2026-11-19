import type { Metadata } from "next";
import { FamilyFooter } from "@/components/family-footer";
import { Col, Faq, LetterTop, Paras, Part, Sign, StickyBar, WaButton } from "@/components/letter";
import { Marquee } from "@/components/marquee";
import { Tracker } from "@/components/tracker";
import { PRODUCTS, productHref, productOrigin } from "@/lib/products";
import { rich } from "@/lib/rich";
import { COMPARE, FAQ, FINAL, HERO, META, MONTH, PACKAGES, PROBLEM, STEPS, STICKY, STORY, WA, WHY } from "./_content";
import "@/styles/letter.css";
import "@/styles/examedia.css";

const product = PRODUCTS.examedia;

export const metadata: Metadata = {
    metadataBase: new URL(productOrigin(product.key)),
    title: META.title,
    description: META.description,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    icons: { icon: "/assets/exantara-mark.svg" },
    // Gambar share dibuat oleh opengraph-image.tsx di folder ini.
    openGraph: { type: "website", locale: "id_ID", title: META.title, description: META.description, url: "/" },
    twitter: { card: "summary_large_image", title: META.title, description: META.description },
};

export default function ExaMediaPage() {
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
                            <WaButton message={WA.consult} cta="hero" icon>
                                {HERO.cta}
                            </WaButton>
                            <p className="btn-note">
                                {HERO.note} <a href="#paket">{HERO.noteLink}</a>
                            </p>
                        </Col>
                    </Part>

                    <Part tint>
                        <Col>
                            <h2>{STORY.title}</h2>
                            <Paras items={STORY.paras} />
                            <div className="two-shops" aria-label="Ilustrasi feed Instagram dua toko">
                                {STORY.shops.map((shop, s) => (
                                    <div className={s === 1 ? "shop on" : "shop"} key={shop.name}>
                                        <b>{shop.name}</b>
                                        <small>{shop.last}</small>
                                        <div className="grid9">
                                            {shop.posted.map((on, i) => (
                                                <i key={i} className={on ? undefined : "e"} />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <blockquote>{STORY.question}</blockquote>
                        </Col>
                    </Part>

                    <Part>
                        <Col>
                            <h2>{PROBLEM.title}</h2>
                            <p>{rich(PROBLEM.body)}</p>
                            <p>
                                <b>{PROBLEM.triedLabel}</b>
                            </p>
                            <ul className="x">
                                {PROBLEM.tried.map((t) => (
                                    <li key={t}>{rich(t)}</li>
                                ))}
                            </ul>
                            <p>{rich(PROBLEM.closer)}</p>
                        </Col>
                    </Part>

                    <Part>
                        <Col>
                            <h2>{MONTH.title}</h2>
                            <ol className="month">
                                {MONTH.steps.map((s) => (
                                    <li key={s.when}>
                                        <b>{s.when}</b>
                                        <span>{rich(s.what)}</span>
                                    </li>
                                ))}
                            </ol>
                            <p>{rich(MONTH.closer)}</p>
                        </Col>
                    </Part>

                    {PACKAGES.map((pkg) => (
                        <Part id={pkg.id} key={pkg.id}>
                            <Col>
                                {pkg.label && <span className="pkg-label">{pkg.label}</span>}
                                <h2>{pkg.title}</h2>
                                <div className="price">
                                    <p className="amt">
                                        {pkg.amount}
                                        <small>{pkg.unit}</small>
                                    </p>
                                    <p className="per">{rich(pkg.per)}</p>
                                    <div className={pkg.counts.length === 3 ? "counts c3" : "counts c2"}>
                                        {pkg.counts.map((c) => (
                                            <div key={c.what}>
                                                <b>{c.n}</b>
                                                <span>{c.what}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <ul className="v">
                                        {pkg.includes.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                                {pkg.quote && <blockquote>{pkg.quote}</blockquote>}
                                <p className="fine">{pkg.excludes}</p>
                                <WaButton message={pkg.wa} cta={pkg.ctaKey}>
                                    {pkg.cta}
                                </WaButton>
                            </Col>
                        </Part>
                    ))}

                    <Part tint>
                        <Col>
                            <h2>{COMPARE.title}</h2>
                            <div className="cmp">
                                {[COMPARE.them, COMPARE.us].map((side, i) => (
                                    <div className={i === 0 ? "them" : "us"} key={side.title}>
                                        <h3>{side.title}</h3>
                                        <ul>
                                            {side.items.map((item) => (
                                                <li key={item}>{rich(item)}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                            <p>{rich(COMPARE.closer)}</p>
                        </Col>
                    </Part>

                    <Part>
                        <Col>
                            <h2>{WHY.title}</h2>
                            <div className="why">
                                <div>
                                    <b>Satu keluarga Exantara</b>
                                    <p>
                                        Kami juga membangun website (<a href={productHref("exacommerce")}>Exa Commerce</a>) dan aplikasi kasir (
                                        <a href={productHref("exapos")}>ExaPOS</a>). Konten Anda dibuat dengan cara berpikir bisnis.
                                    </p>
                                </div>
                                {WHY.items.map((w) => (
                                    <div key={w.title}>
                                        <b>{w.title}</b>
                                        <p>{w.body}</p>
                                    </div>
                                ))}
                            </div>
                        </Col>
                    </Part>

                    <Part>
                        <Col>
                            <h2>{STEPS.title}</h2>
                            <ol className="tl">
                                {STEPS.items.map((s) => (
                                    <li key={s.when}>
                                        <b>{s.when}</b>
                                        {s.what}
                                    </li>
                                ))}
                            </ol>
                            <WaButton message={WA.consult} cta="steps">
                                {STEPS.cta}
                            </WaButton>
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
                            <Paras items={FINAL.paras} />
                            <WaButton message={WA.consult} cta="final">
                                {FINAL.cta}
                            </WaButton>
                            <p>
                                <b>{FINAL.urgency}</b>
                            </p>
                            <Sign team={FINAL.team} />
                        </Col>
                    </Part>
                </article>
            </main>

            <Marquee text={FINAL.tagline} />
            <FamilyFooter current={product.key} />
            <StickyBar title={STICKY.title} sub={STICKY.sub} label={STICKY.label} message={WA.consult} />
        </div>
    );
}
