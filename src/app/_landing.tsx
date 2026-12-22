import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import { WaLink } from "./_components/wa-link";
import { rich } from "./_lib/rich";
import markImg from "../../public/assets/exacommerce-mark.svg";
import type { Qa, ShowStep, SiteCard, Template } from "./_content";

// Komponen landing Exa Commerce, sistem visual mengikuti Fashora (thirapi.github.io/fashora-landing):
// putih + panel abu-kebiruan bersudut besar, judul Inter 500 rapat, satu aksen biru Exantara, tombol pil.
// Semua kelas di bawah .ec (styles/exacommerce.css). Proposal /penawaran tetap memakai _ui.tsx.
// Semua komponen di sini statis; gerak ditambahkan oleh _motion/* lewat data-attribute.
// Import relatif (bukan @/app/exacommerce/...) supaya folder ini bisa disalin utuh ke repo demo (exacommerce-landing).

export function Brand() {
    return (
        <Link className="ec-brand" href="/" aria-label="Exa Commerce, beranda">
            <Image src={markImg} alt="" width={28} height={28} />
            <span translate="no">Exa Commerce</span>
        </Link>
    );
}

/** Tanda Exa Commerce putih (huruf E + titik dari exacommerce-mark.svg, tanpa kotak biru) untuk marquee. */
export function ExaCommerceMark() {
    return (
        <svg className="mq-ec" viewBox="14 11 40 42" aria-hidden="true">
            <rect x="17" y="14" width="9" height="36" rx="2.5" />
            <rect x="17" y="14" width="30" height="9" rx="2.5" />
            <rect x="17" y="27.5" width="17" height="9" rx="2.5" />
            <rect x="17" y="41" width="30" height="9" rx="2.5" />
            <circle cx="45.5" cy="32" r="5" opacity="0.6" />
        </svg>
    );
}

/** Tanda Exantara asli (public/brand/exantara-mark.svg), mewarisi currentColor. */
export function ExantaraLogo({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="42 38 66 73" aria-hidden="true">
            <path d="M47 38H106.5Q108 38 108 39.5V54Q108 55.5 106.5 55.5H54.5L65.6 64H106.5Q108 64 108 65.5V80Q108 81.5 106.5 81.5H61.5L44.2 68.3Q42 66.6 42 64V43Q42 38 47 38Z" />
            <path d="M43.6 85.7L53.1 93H106.5Q108 93 108 94.5V109.5Q108 111 106.5 111H46.5Q42 111 42 106.5V86.5Q42 84.6 43.6 85.7Z" />
        </svg>
    );
}

function Check() {
    return (
        <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 10.5l3.2 3.2L15 6.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function Plus() {
    return (
        <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

export function WaBtn({ message, cta, number, children, variant }: { message: string; cta: string; number: string; children: ReactNode; variant?: "sm" | "light" | "ghost" }) {
    return (
        <WaLink className={variant ? `ec-btn ${variant}` : "ec-btn"} message={message} cta={cta} number={number} icon>
            {children}
        </WaLink>
    );
}

/** Bingkai browser polos (tanpa perangkat palsu) berisi tangkapan layar asli. */
export function Window({ path, children, typing, className }: { path: string; children: ReactNode; typing?: boolean; className?: string }) {
    return (
        <div className={className ? `ec-win ${className}` : "ec-win"}>
            <div className="bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="url" translate="no">
                    <span data-path data-typing={typing ? "" : undefined}>
                        {path}
                    </span>
                </span>
            </div>
            <div className="view">{children}</div>
        </div>
    );
}

export function Shot({ src, alt, preload, sizes = "(min-width: 960px) 720px, 100vw" }: { src: StaticImageData; alt: string; preload?: boolean; sizes?: string }) {
    return <Image src={src} alt={alt} preload={preload} sizes={sizes} placeholder="blur" />;
}

type HeroCard = { key: string; img: StaticImageData; alt: string; m: boolean };

/**
 * Visual hero (pola Expatify): lingkaran lavender dengan tanda Exantara, jendela situs klien (kemiringan sudah di dalam
 * gambar), dan tiga potongan UI asli yang "keluar" dari layar. Tanpa transform CSS pada gambar supaya tetap tajam.
 * `sizes` = lebar tampil sebenarnya, jadi browser memilih file srcset yang cukup untuk layar 2–3×.
 */
export function HeroStage({ img, alt, cards, mark, markLabel, note }: { img: StaticImageData; alt: string; cards: HeroCard[]; mark: ReactNode; markLabel: string; note: string }) {
    const cardSizes: Record<string, string> = {
        produk: "(min-width: 960px) 300px, 50vw",
        kartu: "(min-width: 960px) 140px, 1px",
        minta: "(min-width: 960px) 220px, 44vw",
    };
    return (
        <figure className="stage">
            <div className="scene">
                <span className="disc" aria-hidden="true" />
                <span className="badge" title={markLabel}>
                    {mark}
                    <span className="sr">{markLabel}</span>
                </span>
                <div className="screen">
                    <Image src={img} alt={alt} preload quality={90} sizes="(min-width: 960px) 560px, 80vw" />
                </div>
                {cards.map((c) => (
                    <span key={c.key} className={c.m ? `pop ${c.key}` : `pop ${c.key} desk-only`} data-pop>
                        <Image src={c.img} alt={c.alt} quality={90} sizes={cardSizes[c.key] ?? "240px"} />
                    </span>
                ))}
            </div>
            <figcaption>{note}</figcaption>
        </figure>
    );
}

/** Kepala section rata tengah (pola Fashora). */
export function Head({ title, lead }: { title: string; lead?: ReactNode }) {
    return (
        <div className="ec-head">
            <h2>{title}</h2>
            {lead && <p>{lead}</p>}
        </div>
    );
}

/** Akordeon untuk HP. `name` membuat hanya satu item terbuka (browser yang belum mendukung: boleh beberapa). */
function Acc({ items, name, className }: { items: { key: string; head: ReactNode; body: ReactNode }[]; name: string; className?: string }) {
    return (
        <div className={className ? `ec-acc ${className}` : "ec-acc"}>
            {items.map((it, i) => (
                <details key={it.key} open={i === 0} {...{ name }}>
                    <summary>
                        {it.head}
                        <Plus />
                    </summary>
                    <div className="body">{it.body}</div>
                </details>
            ))}
        </div>
    );
}

/**
 * Studi kasus (signature): langkah di kiri, gambar menempel di panel kanan dan berganti mengikuti scroll (desktop);
 * akordeon di HP. Gambar sudah berupa komposisi bingkai browser, jadi tidak dibungkus Window lagi.
 */
export function Showcase({ steps }: { steps: ShowStep[] }) {
    return (
        <div className="ec-show" data-showcase>
            <ol className="steps">
                {/* Satu garis utuh di belakang nomor; isinya memanjang mengikuti scroll (motion.tsx). */}
                <span className="rail" aria-hidden="true">
                    <i data-rail-fill />
                </span>
                {steps.map((s, i) => (
                    <li key={s.t} data-step={i} className={i === 0 ? "on" : undefined}>
                        <span className="num" aria-hidden="true">
                            {i + 1}
                        </span>
                        <h3>{s.t}</h3>
                        <p>{rich(s.d)}</p>
                        {s.note && <small className="note">{s.note}</small>}
                    </li>
                ))}
            </ol>
            <Acc
                className="show-m"
                name="etalase"
                items={steps.map((s, i) => ({
                    key: s.t,
                    head: (
                        <>
                            <span className="num" aria-hidden="true">
                                {i + 1}
                            </span>
                            <span className="t">{s.t}</span>
                        </>
                    ),
                    body: (
                        <>
                            <div className="shot">
                                <Shot src={s.img} alt={s.alt} sizes="100vw" />
                            </div>
                            <p>{rich(s.d)}</p>
                            {s.note && <small className="note">{s.note}</small>}
                        </>
                    ),
                }))}
            />
            <div className="stage">
                <div className="pin">
                    {steps.map((s, i) => (
                        <div key={s.t} className={i === 0 ? "frame on" : "frame"} data-frame={i}>
                            <Shot src={s.img} alt={i === 0 ? s.alt : ""} sizes="(min-width: 960px) 680px, 1px" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

/** Situs klien. HP: carousel geser (+ titik, motion.tsx); desktop: grid kartu ala "latest launches". */
export function SitesRail({ items }: { items: SiteCard[] }) {
    return (
        <>
            <div className="ec-rail" data-rail tabIndex={0} role="region" aria-label="Galeri website klien, geser ke samping">
                <ul className="track" data-track>
                    {items.map((c) => (
                        <li key={c.domain}>
                            <a className="ec-card" href={`https://${c.domain}`} target="_blank" rel="noopener">
                                <figure>
                                    <Image src={c.img} alt={`Beranda website ${c.name}`} sizes="(min-width: 960px) 560px, 84vw" placeholder="blur" />
                                </figure>
                                <span className="cap">
                                    <b>{c.name}</b>
                                    <span>{c.kind}</span>
                                    <em translate="no">{c.domain} ↗</em>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="ec-dots" data-dots>
                {items.map((c, i) => (
                    <button key={c.domain} type="button" aria-label={`Tampilkan ${c.name}`} aria-current={i === 0 ? "true" : undefined} />
                ))}
            </div>
        </>
    );
}

/** Posisi terhadap Exantara (pola Expatify ke Shopify): dua panel, "platformnya" dan "timnya". */
export function Platform({ sides, marks }: { sides: { t: string; d: string }[]; marks: ReactNode[] }) {
    return (
        <ul className="ec-plat">
            {sides.map((s, i) => (
                <li key={s.t}>
                    <span className="mark" aria-hidden="true">
                        {marks[i]}
                    </span>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                </li>
            ))}
        </ul>
    );
}

type Year = { label: string; was?: string; amount: string; unit: string; d: string };

/**
 * Harga: SATU paket. Kartu biru berisi biaya tahun pertama dan tahun berikutnya berdampingan (bukan dua paket),
 * daftar "sudah termasuk" per kelompok, dan satu tombol.
 */
type Benefit = { i: string; t: string; d: string };

/** Ikon garis sederhana untuk daftar manfaat (24×24, stroke currentColor). */
const ICONS: Record<string, ReactNode> = {
    brush: (
        <>
            <path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-.9 2-2 0-1-1-1.4-1-2.4 0-.9.8-1.6 1.8-1.6H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z" />
            <circle cx="7.5" cy="11" r="1" />
            <circle cx="10.5" cy="7" r="1" />
            <circle cx="15" cy="7.5" r="1" />
        </>
    ),
    globe: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </>
    ),
    shield: <path d="M12 3l8 3v6c0 4.8-3.4 8-8 9-4.6-1-8-4.2-8-9V6l8-3zM8.8 12l2.2 2.2 4.2-4.4" />,
    cart: (
        <>
            <path d="M3 4h2.2l2.3 11h10.8l2-7.6H6.3" />
            <circle cx="9.5" cy="19.5" r="1.3" />
            <circle cx="17" cy="19.5" r="1.3" />
        </>
    ),
    card: (
        <>
            <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
            <path d="M3 10h18M7 14.5h4" />
        </>
    ),
    chat: <path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5l1.4-4.5A8.4 8.4 0 1 1 20.5 11.6z" />,
    lang: <path d="M4 6h9M8.5 4v2M6 6c.9 3.6 3.3 6.2 6 7.4M11 6c-.9 3.8-3.2 6.8-6.4 8.4M13 20l4-9 4 9M14.4 17h5.2" />,
    search: (
        <>
            <circle cx="11" cy="11" r="6.5" />
            <path d="M20 20l-4.3-4.3" />
        </>
    ),
    edit: <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4zM13.5 6.5l4 4" />,
    chart: <path d="M4 4v16h16M8 15l3.5-3.5 3 3L20 9" />,
    teach: <path d="M2.5 9 12 4l9.5 5L12 14 2.5 9zM6.5 11.2v4.6c3.3 2.3 7.7 2.3 11 0v-4.6M21.5 9v5" />,
};

function Icon({ name }: { name: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ICONS[name]}
        </svg>
    );
}

export function Plans({
    name,
    years,
    includedTitle,
    benefits,
    cta,
    message,
    number,
}: {
    name: string;
    years: Year[];
    includedTitle: string;
    benefits: Benefit[];
    cta: string;
    message: string;
    number: string;
}) {
    return (
        <div className="ec-plan">
            <h3 className="name">{name}</h3>
            <ol className="years">
                {years.map((y) => (
                    <li key={y.label}>
                        <small>{y.label}</small>
                        <p className="price">
                            {y.was && <del>{y.was}</del>}
                            <span className="now">{y.amount}</span>
                            {y.unit && <span className="unit">{y.unit}</span>}
                        </p>
                        <p className="d">{y.d}</p>
                    </li>
                ))}
            </ol>
            <h4>{includedTitle}</h4>
            {/* Pola halaman paket premium (Telegram/X Premium): ikon, judul jelas, satu kalimat awam. */}
            <ul className="benefits">
                {benefits.map((b) => (
                    <li key={b.t}>
                        <span className="ic">
                            <Icon name={b.i} />
                        </span>
                        <span>
                            <b>{b.t}</b>
                            <span>{b.d}</span>
                        </span>
                    </li>
                ))}
            </ul>
            <WaBtn message={message} cta="price" number={number} variant="light">
                {cta}
            </WaBtn>
        </div>
    );
}

/** Proses tiga minggu: garis waktu mendatar yang bersambung + strip "yang perlu disiapkan" selebar konten. */
export function Process({ title, steps, needsTitle, needs }: { title: string; steps: { when: string; t: string; d: string }[]; needsTitle: string; needs: string[] }) {
    return (
        <div className="ec-process">
            <h3>{title}</h3>
            <ol className="weeks">
                {steps.map((s, i) => (
                    <li key={s.t}>
                        <span className="n" aria-hidden="true">
                            {i + 1}
                        </span>
                        <small>{s.when}</small>
                        <b>{s.t}</b>
                        <p>{s.d}</p>
                    </li>
                ))}
            </ol>
            <div className="needs">
                <h4>{needsTitle}</h4>
                <ul>
                    {needs.map((n) => (
                        <li key={n}>
                            <Check />
                            {n}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export function Templates({ items, note }: { items: Template[]; note: string }) {
    return (
        <>
            <ul className="ec-tpl">
                {items.map((t) => (
                    <li key={t.name}>
                        <a className="ec-card" href={`https://${t.domain}`} target="_blank" rel="noopener">
                            <figure>
                                <Image src={t.img} alt={`Contoh desain ${t.name}`} sizes="(min-width: 960px) 360px, 84vw" placeholder="blur" />
                            </figure>
                            <span className="cap">
                                <b>{t.name}</b>
                                <span>{t.kind}</span>
                                <em>Buka contoh ↗</em>
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
            <p className="ec-fine">{note}</p>
        </>
    );
}

/** Tanya jawab: judul + ajakan chat di kiri (menempel), daftar di kanan. `name` = hanya satu jawaban terbuka. */
export function Faq({ title, items, aside }: { title?: string; items: Qa[]; aside: ReactNode }) {
    return (
        <div className="ec-faq-wrap">
            <div className="side">
                {title && <h2>{title}</h2>}
                {aside}
            </div>
            <div className="ec-faq">
                {items.map((f, i) => (
                    <details key={f.q} open={i === 0} {...{ name: "tanya" }}>
                        <summary>
                            {f.q}
                            <Plus />
                        </summary>
                        <p>{rich(f.a)}</p>
                    </details>
                ))}
            </div>
        </div>
    );
}

export function StickyBar({ price, label, message, number }: { price: string; label: string; message: string; number: string }) {
    return (
        <div className="ec-sticky" data-sticky>
            <b>{price}</b>
            <WaLink className="ec-btn sm" message={message} cta="sticky" number={number}>
                {label}
            </WaLink>
        </div>
    );
}

type FootCol = { title: string; links: { href: string; label: string; external?: boolean; cta?: string }[] };

/** Footer terang berkolom: merek + ajakan chat di kiri, tiga kolom tautan bertajuk, lalu baris "dibangun di platform Exantara". */
export function Footer({ about, cols, cta, poweredBy, platformHref, mark }: { about: string; cols: FootCol[]; cta: ReactNode; poweredBy: string; platformHref: string; mark: ReactNode }) {
    return (
        <footer className="ec-foot">
            <div className="ec-wrap">
                <div className="row">
                    <div className="about">
                        <Brand />
                        <p>{about}</p>
                        {cta}
                    </div>
                    {cols.map((c) => (
                        <nav key={c.title} aria-label={c.title}>
                            <h3>{c.title}</h3>
                            <ul>
                                {c.links.map((l) => (
                                    <li key={l.label}>
                                        <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})} {...(l.cta ? { "data-cta": l.cta } : {})}>
                                            {l.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>
                <p className="fine">
                    <span>© {new Date().getFullYear()} Exantara</span>
                    <a className="by" href={platformHref} target="_blank" rel="noopener">
                        {mark}
                        {poweredBy}
                    </a>
                </p>
            </div>
        </footer>
    );
}
