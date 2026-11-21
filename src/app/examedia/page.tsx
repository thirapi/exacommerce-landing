import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContentCalendar } from "@/components/content-calendar";
import { CountShapes } from "@/components/count-shapes";
import { IgProfile, IgSearch, type IgTile } from "@/components/ig";
import { Faq, LetterTop, Paras, Part, Sign, StickyBar, WaButton } from "@/components/letter";
import { Marquee } from "@/components/marquee";
import { Tracker } from "@/components/tracker";
import { PRODUCTS, productHref, productOrigin } from "@/lib/products";
import { rich } from "@/lib/rich";
import { COMPARE, FAQ, FEED, FINAL, HERO, META, MONTH, PACKAGES, PROBLEM, PROFILES, STEPS, STICKY, STORY, WA, WHY } from "./_content";
import "@/styles/letter.css";
import "@/styles/examedia.css";

const product = PRODUCTS.examedia;

export const metadata: Metadata = {
    metadataBase: new URL(productOrigin(product.key)),
    title: META.title,
    description: META.description,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    icons: { icon: "/assets/examedia-mark.svg" },
    // Gambar share dibuat oleh opengraph-image.tsx di folder ini.
    openGraph: { type: "website", locale: "id_ID", title: META.title, description: META.description, url: "/" },
    twitter: { card: "summary_large_image", title: META.title, description: META.description },
};

const [quietShop, busyShop] = STORY.shops;

/** Kisi toko yang jarang posting: postingan tersusun rapat dari kiri atas, sisa slot kosong (putih, seperti di Instagram). */
function quietTiles(): IgTile[] {
    return Array.from({ length: 9 }, (_, i) => FEED.quiet[i] ?? null);
}

/**
 * Satu bagian halaman. Semua bagian memakai wadah yang sama (.ct, selebar kepala halaman)
 * sehingga tepi kiri teks dan visual selalu sejajar. `aside` = visual di kolom kanan (desktop).
 */
function Sec({ id, tint, aside, center, children }: { id?: string; tint?: boolean; aside?: ReactNode; center?: boolean; children: ReactNode }) {
    return (
        <Part id={id} tint={tint}>
            <div className={["ct", aside ? "split" : undefined, center ? "mid" : undefined].filter(Boolean).join(" ")}>
                <div className="txt">{children}</div>
                {aside && <div className="aside">{aside}</div>}
            </div>
        </Part>
    );
}

/** Bagian tanpa visual: judul di kolom kiri, isi di kolom kanan (desktop), supaya lebar terisi tanpa baris teks terlalu panjang. */
function HeadSide({ id, tint, title, children }: { id?: string; tint?: boolean; title: string; children: ReactNode }) {
    return (
        <Part id={id} tint={tint}>
            <div className="ct hs">
                <h2>{title}</h2>
                <div className="hs-body">{children}</div>
            </div>
        </Part>
    );
}

export default function ExaMediaPage() {
    const social = PACKAGES[0];
    return (
        <div className="lp-letter" data-product={product.key}>
            <Tracker event={product.event} />
            <LetterTop name={product.name} logo="/assets/examedia-mark.svg" />

            <main id="top">
                <article>
                    <Sec
                        center
                        aside={
                            <IgProfile data={PROFILES.busy} tiles={FEED.busy} ring animate priority sizes="(min-width: 960px) 140px, 31vw" />
                        }
                    >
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
                    </Sec>

                    <Part tint>
                        <div className="ct">
                            <div className="txt">
                                <h2>{STORY.title}</h2>
                                <Paras items={STORY.paras} />
                            </div>
                            <div className="two-shops">
                                <IgProfile data={PROFILES.quiet} tiles={quietTiles()} note={quietShop.last} faded sizes="(min-width: 720px) 140px, 28vw" />
                                <IgProfile data={PROFILES.busy} tiles={FEED.busy} note={busyShop.last} ring sizes="(min-width: 720px) 140px, 28vw" />
                                <blockquote>{STORY.question}</blockquote>
                            </div>
                        </div>
                    </Part>

                    <Sec
                        aside={
                            <IgSearch
                                query={PROFILES.search}
                                results={[
                                    { handle: PROFILES.busy.handle, name: PROFILES.busy.name, sub: `${PROFILES.busy.category}, ${PROFILES.busy.stats.posts} postingan`, ring: true },
                                    { handle: "tokoketiga", name: "Toko Ketiga", sub: "Toko kue, 97 postingan", ring: true },
                                    { handle: PROFILES.quiet.handle, name: PROFILES.quiet.name, sub: `${PROFILES.quiet.category}, ${PROFILES.quiet.stats.posts} postingan`, dim: true },
                                ]}
                            />
                        }
                    >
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
                    </Sec>

                    <Sec aside={<ContentCalendar legend={{ feed: social.counts[0].what, reel: social.counts[1].what, story: social.counts[2].what }} />}>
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
                    </Sec>

                    <Part>
                        <div className="ct pkgs">
                            {PACKAGES.map((pkg) => (
                                <section className="pkg" id={pkg.id} key={pkg.id} aria-labelledby={`${pkg.id}-t`}>
                                    {/* Paket tanpa label tetap memberi ruang di desktop supaya kedua kotak harga sejajar. */}
                                    <span className={pkg.label ? "pkg-label" : "pkg-label none"}>{pkg.label ?? " "}</span>
                                    <h2 id={`${pkg.id}-t`}>{pkg.title}</h2>
                                    <div className="price">
                                        <p className="amt">
                                            {pkg.amount}
                                            <small>{pkg.unit}</small>
                                        </p>
                                        <p className="per">{rich(pkg.per)}</p>
                                        <ul className="what">
                                            {pkg.counts.map((c) => (
                                                <li key={c.what}>
                                                    <CountShapes
                                                        shape={c.shape}
                                                        n={Number(c.n)}
                                                        photos={c.shape === "wide" ? [FEED.video.main] : c.shape === "short" ? FEED.video.shorts : FEED.pool}
                                                        offset={c.shape === "reel" ? 5 : c.shape === "story" ? 9 : 0}
                                                    />
                                                    <span>
                                                        <b>{c.n}</b> {c.what}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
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
                                </section>
                            ))}
                        </div>
                    </Part>

                    <Part tint>
                        <div className="ct">
                            <div className="txt">
                                <h2>{COMPARE.title}</h2>
                            </div>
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
                            <div className="txt">
                                <p>{rich(COMPARE.closer)}</p>
                            </div>
                        </div>
                    </Part>

                    <Part>
                        <div className="ct">
                            <div className="txt">
                                <h2>{WHY.title}</h2>
                            </div>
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
                        </div>
                    </Part>

                    <Part>
                        <div className="ct">
                            <div className="txt">
                                <h2>{STEPS.title}</h2>
                            </div>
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
                        </div>
                    </Part>

                    <HeadSide id="faq" title={FAQ.title}>
                        <Faq items={FAQ.items} />
                    </HeadSide>

                    <HeadSide tint title={FINAL.title}>
                        <Paras items={FINAL.paras} />
                        <WaButton message={WA.consult} cta="final">
                            {FINAL.cta}
                        </WaButton>
                        <p>
                            <b>{FINAL.urgency}</b>
                        </p>
                        <Sign team={FINAL.team} />
                    </HeadSide>
                </article>
            </main>

            <Marquee text={FINAL.tagline} />
            <StickyBar title={STICKY.title} label={STICKY.label} message={WA.consult} />
        </div>
    );
}
