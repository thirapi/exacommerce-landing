import Image, { type StaticImageData } from "next/image";
import { Fragment, type ReactNode } from "react";
import { WaLink } from "@/components/wa-link";
import { kern, rich } from "@/lib/rich";
import type { Client, Item, Qa, Template } from "./_content";

// Komponen tampilan Exa Commerce (katalog & proposal). Kelas CSS di styles/commerce.css, semua di bawah .cx.
// Prinsip: judul polos yang menyebut isinya, nomor hanya untuk urutan nyata, screenshot jadi bintangnya.

export type Tone = "navy" | "mist" | "white" | "blue" | "brown";

/** Logo: tanda Exantara + nama produk. */
export function Brand({ href = "#top" }: { href?: string }) {
    return (
        <a className="cx-brand" href={href}>
            <Image src="/assets/exacommerce-mark.svg" alt="" width={30} height={30} priority />
            <span>
                <b>Exa Commerce</b>
                <small>by Exantara</small>
            </span>
        </a>
    );
}

export function TopBar({ right }: { right?: ReactNode }) {
    return (
        <header className="cx-top">
            <div className="cx-wrap">
                <Brand />
                {right}
            </div>
        </header>
    );
}

export function Sec({ id, tone = "white", className, children }: { id?: string; tone?: Tone; className?: string; children: ReactNode }) {
    return (
        <section id={id} className={className ? `cx-sec ${className}` : "cx-sec"} data-tone={tone}>
            <div className="cx-wrap">{children}</div>
        </section>
    );
}

/** Judul sampul: _miring_ jadi aksen serif. Hanya dipakai di h1 supaya aksennya tetap istimewa. */
function accent(text: string): ReactNode {
    return text.split(/(_[^_]+_)/g).map((part, i) =>
        part.length > 2 && part.startsWith("_") && part.endsWith("_") ? <i key={i}>{part.slice(1, -1)}</i> : <Fragment key={i}>{kern(part)}</Fragment>,
    );
}

/** Judul bagian. `no` = nomor bagian dokumen (hanya di proposal), tampil menyatu di depan judul. */
export function Head({ no, title, lead, as = "h2" }: { no?: string; title: string; lead?: string; as?: "h1" | "h2" }) {
    const H = as;
    return (
        <div className="cx-head">
            <H>
                {no && <span className="no">{no}</span>}
                {as === "h1" ? accent(title) : kern(title)}
            </H>
            {lead && <p className="cx-lead">{rich(lead)}</p>}
        </div>
    );
}

export function Shot({ src, alt, priority, className, sizes = "(min-width: 1160px) 1120px, 100vw" }: { src: StaticImageData; alt: string; priority?: boolean; className?: string; sizes?: string }) {
    return (
        <figure className={className ? `cx-shot ${className}` : "cx-shot"}>
            <Image src={src} alt={alt} priority={priority} sizes={sizes} placeholder="blur" />
        </figure>
    );
}

/** Fitur berdampingan: judul tebal + satu kalimat. Tanpa nomor (bukan urutan). */
export function Feats({ items, cols }: { items: Item[]; cols?: 2 | 3 | 4 }) {
    return (
        <ul className="cx-feats" data-cols={cols ?? Math.min(items.length, 3)}>
            {items.map((it) => (
                <li key={it.t}>
                    <b>{it.t}</b>
                    <p>{rich(it.d)}</p>
                </li>
            ))}
        </ul>
    );
}

/** Daftar dua kolom: istilah di kiri, penjelasan di kanan (ringkasan, isi paket, tantangan). */
export function Defs({ items }: { items: Item[] }) {
    return (
        <dl className="cx-defs">
            {items.map((it) => (
                <div key={it.t}>
                    <dt>{it.t}</dt>
                    <dd>{rich(it.d)}</dd>
                </div>
            ))}
        </dl>
    );
}

export function Checks({ items, cols = 3 }: { items: string[]; cols?: 1 | 2 | 3 }) {
    return (
        <ul className="cx-checks" data-cols={cols}>
            {items.map((t) => (
                <li key={t}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {t}
                </li>
            ))}
        </ul>
    );
}

/** Tombol WhatsApp hijau. `number` = nomor tujuan (default kantor). */
export function WaBtn({ message, cta, number, children, ghost }: { message: string; cta: string; number?: string; children: ReactNode; ghost?: boolean }) {
    return (
        <WaLink className={ghost ? "cx-btn ghost" : "cx-btn"} message={message} cta={cta} number={number} icon={!ghost}>
            {children}
        </WaLink>
    );
}

/** Satu kalimat penegas di akhir bagian. */
export function Say({ children }: { children: ReactNode }) {
    return <p className="cx-say">{children}</p>;
}

export function Steps({ steps }: { steps: { when: string; t: string; d: string }[] }) {
    return (
        <ol className="cx-steps">
            {steps.map((s, i) => (
                <li key={s.t}>
                    <span className="dot">{i + 1}</span>
                    <small>{s.when}</small>
                    <b>{s.t}</b>
                    <p>{rich(s.d)}</p>
                </li>
            ))}
        </ol>
    );
}

export function Needs({ title, items }: { title: string; items: string[] }) {
    return (
        <div className="cx-needs">
            <b>{title}</b>
            <ul>
                {items.map((n) => (
                    <li key={n}>{n}</li>
                ))}
            </ul>
        </div>
    );
}

export function Templates({ items, note, more }: { items: Template[]; note: string; more?: boolean }) {
    return (
        <>
            <ul className="cx-tpl">
                {items.map((t) => (
                    <li key={t.name}>
                        <a href={`https://${t.domain}`} target="_blank" rel="noopener">
                            <Image src={t.img} alt={`Templat ${t.name}`} sizes="(min-width: 720px) 540px, 100vw" placeholder="blur" />
                            <span className="meta">
                                <b>{t.name}</b>
                                <span>{t.kind}</span>
                            </span>
                            <span className="url">{t.domain}</span>
                        </a>
                    </li>
                ))}
            </ul>
            <p className="cx-fine">
                {note}
                {more && (
                    <>
                        {" "}
                        Lihat selengkapnya di{" "}
                        <a href="https://exacommerce.exantara.com" target="_blank" rel="noopener">
                            exacommerce.exantara.com
                        </a>
                        .
                    </>
                )}
            </p>
        </>
    );
}

export function ClientList({ items }: { items: Client[] }) {
    return (
        <ul className="cx-clients">
            {items.map((c) => (
                <li key={c.domain}>
                    <span className="who">
                        <b>{c.name}</b>
                        <small>{c.kind}</small>
                    </span>
                    <a href={`https://${c.domain}`} target="_blank" rel="noopener">
                        {c.domain}
                    </a>
                </li>
            ))}
        </ul>
    );
}

export function FaqGrid({ items }: { items: Qa[] }) {
    return (
        <dl className="cx-faq">
            {items.map((f) => (
                <div key={f.q}>
                    <dt>{f.q}</dt>
                    <dd>{rich(f.a)}</dd>
                </div>
            ))}
        </dl>
    );
}

export function PriceCard({
    label,
    amount,
    note,
    renewalLabel,
    renewal,
    renewalNote,
    children,
}: {
    label: string;
    amount: string;
    note: string;
    renewalLabel: string;
    renewal: string;
    renewalNote?: string;
    children?: ReactNode;
}) {
    return (
        <div className="cx-price">
            <p className="label">{label}</p>
            <p className="amt">{amount}</p>
            <p className="note">{note}</p>
            <div className="renew">
                <span>{renewalLabel}</span>
                <b>{renewal}</b>
                {renewalNote && <small>{renewalNote}</small>}
            </div>
            {children}
        </div>
    );
}

export function Contact({ label, name, phone, children }: { label: string; name: string; phone: string; children: ReactNode }) {
    return (
        <div className="cx-contact">
            <span className="who">
                <small>{label}</small>
                <b>{name}</b>
                <span>WhatsApp {phone}</span>
            </span>
            {children}
        </div>
    );
}

export function Footer({ right }: { right?: ReactNode }) {
    return (
        <footer className="cx-foot">
            <div className="cx-wrap">
                <span>Exa Commerce by Exantara</span>
                {right}
            </div>
        </footer>
    );
}

/** Bar WhatsApp menempel di bawah layar HP (disembunyikan ≥720px). */
export function Sticky({ title, sub, label, message, number }: { title: string; sub?: string; label: string; message: string; number?: string }) {
    return (
        <div className="cx-sticky">
            <span>
                <b>{title}</b>
                {sub}
            </span>
            <WaLink message={message} cta="sticky" number={number}>
                {label}
            </WaLink>
        </div>
    );
}
