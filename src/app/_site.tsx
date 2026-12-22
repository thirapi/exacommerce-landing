import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Brand, ExantaraLogo, Shot, WaBtn, Window } from "./_landing";
import { MobileMenu, SiteNav } from "./_nav";
import type { Item, NavItem, SiteCard } from "./_content";
import { rich } from "./_lib/rich";

// Bagian situs yang dipakai semua halaman (pola expatify.co.id): header dengan dropdown, kepala halaman dalam,
// pita ajakan penutup, footer berkolom. Gaya di _styles/exacommerce.css (ter-scope .ec).

export function SiteHeader({ nav, wa, waMessage }: { nav: NavItem[]; wa: string; waMessage: string }) {
    return (
        <header className="ec-top" data-top>
            <div className="ec-wrap">
                <Brand />
                <SiteNav items={nav} />
                <div className="end">
                    <WaBtn message={waMessage} cta="top" number={wa} variant="sm">
                        Chat<span className="wa-word"> WhatsApp</span>
                    </WaBtn>
                    <MobileMenu
                        items={nav}
                        cta={
                            <WaBtn message={waMessage} cta="menu" number={wa}>
                                Konsultasi gratis via WhatsApp
                            </WaBtn>
                        }
                    />
                </div>
            </div>
        </header>
    );
}

/** Kepala halaman dalam: judul besar rata kiri + lead, opsional tombol. */
export function PageHero({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }) {
    return (
        <section className="ec-page-hero">
            <div className="ec-wrap">
                <h1>{title}</h1>
                <p className="lead">{lead}</p>
                {children && <div className="acts">{children}</div>}
            </div>
        </section>
    );
}

/** Kepala section rata kiri dengan tautan di kanan (dipakai di beranda untuk "lihat semua"). */
export function RowHead({ title, lead, link }: { title: string; lead?: ReactNode; link?: { href: string; label: string } }) {
    return (
        <div className="ec-rowhead">
            <div>
                <h2>{title}</h2>
                {lead && <p>{lead}</p>}
            </div>
            {link && (
                <Link className="ec-more" href={link.href}>
                    {link.label}
                    <Arrow />
                </Link>
            )}
        </div>
    );
}

export function Arrow() {
    return (
        <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/** Empat pintu masuk (padanan "Why Choose Us?" Expatify): kartu krem dengan judul, kalimat, dan tautan. */
export function Tiles({ items }: { items: { href: string; t: string; d: string; cta: string }[] }) {
    return (
        <ul className="ec-tiles">
            {items.map((it) => (
                <li key={it.href}>
                    <Link href={it.href}>
                        <h3>{it.t}</h3>
                        <p>{it.d}</p>
                        <span className="go">
                            {it.cta}
                            <Arrow />
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}

/** Daftar layanan bernomor dalam grid tiga kolom. */
export function ItemGrid({ items, numbered }: { items: Item[]; numbered?: boolean }) {
    return (
        <ol className={numbered ? "ec-items num" : "ec-items"}>
            {items.map((it, i) => (
                <li key={it.t}>
                    {numbered && (
                        <span className="n" aria-hidden="true">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                    )}
                    <h3>{it.t}</h3>
                    <p>{it.d}</p>
                </li>
            ))}
        </ol>
    );
}

/** Baris fitur: gambar asli di panel lavender + judul, lead, tiga poin. `flip` menukar sisi. */
export function FeatureRow({ title, lead, items, img, alt, note, flip }: { title: string; lead: string; items: Item[]; img: StaticImageData; alt: string; note?: string; flip?: boolean }) {
    return (
        <div className={flip ? "ec-feat flip" : "ec-feat"}>
            <div className="pic">
                <Image src={img} alt={alt} sizes="(min-width: 960px) 600px, 92vw" placeholder="blur" />
            </div>
            <div className="txt">
                <h3>{title}</h3>
                <p className="lead">{lead}</p>
                <ul>
                    {items.map((it) => (
                        <li key={it.t}>
                            <b>{it.t}</b>
                            <span>{it.d}</span>
                        </li>
                    ))}
                </ul>
                {note && <small className="note">{note}</small>}
            </div>
        </div>
    );
}

/** Grid semua situs klien (halaman /situs-klien): kartu tanpa carousel. */
export function SitesGrid({ items }: { items: SiteCard[] }) {
    return (
        <ul className="ec-sitegrid">
            {items.map((c) => (
                <li key={c.domain}>
                    <a className="ec-card" href={`https://${c.domain}`} target="_blank" rel="noopener">
                        <figure>
                            <Image src={c.img} alt={`Beranda website ${c.name}`} sizes="(min-width: 960px) 580px, 92vw" placeholder="blur" />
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
    );
}

/** Kartu studi kasus (gambar + klien + judul + ringkasan + tag). */
export function CaseCard({ href, client, title, body, tags, img, alt, read }: { href: string; client: string; title: string; body: string; tags: string[]; img: StaticImageData; alt: string; read: string }) {
    return (
        <Link className="ec-case" href={href}>
            <figure>
                <Image src={img} alt={alt} sizes="(min-width: 960px) 620px, 92vw" placeholder="blur" />
            </figure>
            <div className="txt">
                <small>{client}</small>
                <h3>{title}</h3>
                <p>{body}</p>
                <ul className="tags">
                    {tags.map((t) => (
                        <li key={t}>{t}</li>
                    ))}
                </ul>
                <span className="go">
                    {read}
                    <Arrow />
                </span>
            </div>
        </Link>
    );
}

/** Pita ajakan penutup (panel krem dua kolom) dengan tombol utama + tautan ke /kontak. */
export function CtaBand({
    title,
    lead,
    wa,
    waMessage,
    waLabel,
    contactLabel,
    team,
    number,
    numberLabel,
    peek,
    secondary,
}: {
    title: string;
    lead: string;
    wa: string;
    waMessage: string;
    waLabel: string;
    contactLabel: string;
    team: string;
    number: string;
    numberLabel: string;
    peek: SiteCard;
    secondary?: { href: string; label: string };
}) {
    return (
        <section className="ec-sec ec-close-sec">
            <div className="ec-wrap">
                <div className="ec-close">
                    <div className="copy">
                        <h2>{title}</h2>
                        <p className="lead">{rich(lead)}</p>
                        <div className="acts">
                            <WaBtn message={waMessage} cta="final" number={wa}>
                                {waLabel}
                            </WaBtn>
                            {secondary && (
                                <Link className="ec-link" href={secondary.href}>
                                    {secondary.label}
                                </Link>
                            )}
                        </div>
                        <p className="contact">
                            <small>{contactLabel}</small>
                            <b>{team}</b>
                            <a href={`https://wa.me/${number}`} target="_blank" rel="noopener" data-cta="final-number">
                                WhatsApp {numberLabel}
                            </a>
                        </p>
                    </div>
                    <div className="peek" aria-hidden="true">
                        <Window path={peek.domain}>
                            <Shot src={peek.img} alt="" sizes="(min-width: 960px) 560px, 90vw" />
                        </Window>
                    </div>
                </div>
            </div>
        </section>
    );
}

type FootCol = { title: string; links: { href: string; label: string; external?: boolean; cta?: string }[] };

/** Footer berkolom: merek + ajakan chat, kolom tautan halaman, kolom kontak & platform, lalu "dibangun di platform Exantara". */
export function SiteFooter({ about, cols, cta, poweredBy, platformHref }: { about: string; cols: FootCol[]; cta: ReactNode; poweredBy: string; platformHref: string }) {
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
                                    <li key={l.href + l.label}>
                                        {l.external ? (
                                            <a href={l.href} target="_blank" rel="noopener" {...(l.cta ? { "data-cta": l.cta } : {})}>
                                                {l.label}
                                            </a>
                                        ) : (
                                            <Link href={l.href}>{l.label}</Link>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>
                <p className="fine">
                    <span>© {new Date().getFullYear()} Exantara</span>
                    <a className="by" href={platformHref} target="_blank" rel="noopener">
                        <ExantaraLogo />
                        {poweredBy}
                    </a>
                </p>
            </div>
        </footer>
    );
}
