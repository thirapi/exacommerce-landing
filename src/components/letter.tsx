import Image from "next/image";
import type { ReactNode } from "react";
import { rich } from "@/lib/rich";
import { formatWhatsapp } from "@/lib/whatsapp";
import { WaLink } from "./wa-link";

// Komponen gaya "surat penjualan" (Exa Commerce, Exa Media). Kelas CSS ada di styles/letter.css.

export type Qa = { q: string; a: string };

export function LetterTop({ name }: { name: string }) {
    return (
        <header className="top">
            <div className="in">
                <a className="brand" href="#top">
                    <Image src="/assets/exantara-mark.svg" alt="" width={28} height={28} priority />
                    <b>{name}</b>
                </a>
                <span className="wa-txt">
                    WhatsApp <b>{formatWhatsapp()}</b>
                </span>
            </div>
        </header>
    );
}

/** Satu bagian surat. `tint` = latar krem (dipakai hemat: harga dan penutup). */
export function Part({ id, tint, children }: { id?: string; tint?: boolean; children: ReactNode }) {
    return (
        <div className={tint ? "part tint" : "part"} id={id}>
            {children}
        </div>
    );
}

export function Col({ children }: { children: ReactNode }) {
    return <div className="col">{children}</div>;
}

/** Paragraf-paragraf dari _content.ts (mendukung **tebal**, ==stabilo==, _miring_). */
export function Paras({ items }: { items: string[] }) {
    return (
        <>
            {items.map((p) => (
                <p key={p}>{rich(p)}</p>
            ))}
        </>
    );
}

export function WaButton({ message, cta, icon, children }: { message: string; cta: string; icon?: boolean; children: ReactNode }) {
    return (
        <WaLink className="btn" message={message} cta={cta} icon={icon}>
            {children}
        </WaLink>
    );
}

export function Faq({ items }: { items: Qa[] }) {
    return (
        <div className="faq">
            {items.map((item, i) => (
                <details key={item.q} open={i === 0}>
                    <summary>&ldquo;{item.q}&rdquo;</summary>
                    <p>{rich(item.a)}</p>
                </details>
            ))}
        </div>
    );
}

export function Sign({ team, tagline }: { team: string; tagline?: string }) {
    return (
        <>
            <p className="sign">
                Salam,<b>{team}</b>
            </p>
            {tagline && <p className="tagline">{tagline}</p>}
        </>
    );
}

/** Keterangan gambar "domain, teks". Di HP domain dan teks jadi dua baris, komanya hilang (lihat .cap-site di CSS). */
export function Caption({ site, text }: { site: string; text: string }) {
    return (
        <figcaption>
            <span className="cap-site">{site}</span>
            <span className="cap-sep">, </span>
            {text}
        </figcaption>
    );
}

/** Marquee tagline lebar penuh di atas footer, gaya footer cocokatapiang.com. Isinya diulang dua grup agar putarannya mulus. */
export function Marquee({ text }: { text: string }) {
    const group = (hidden: boolean) => (
        <div className="mq-group" aria-hidden={hidden || undefined}>
            {Array.from({ length: 4 }, (_, i) => (
                <span className="mq-item" key={i}>
                    <span>{text}</span>
                    <svg viewBox="27 41 96 64" aria-hidden="true">
                        <path d="M27.5 41.5H67.5L81.25 55.25L72.5 64L64 55.5H41.5Z" />
                        <path d="M106 41.5H122.5L85 79H68.5Z" />
                        <path d="M41.5 91.5H72.5L59 105H27.5Z" />
                        <path d="M96 79L122 105H106L88 87Z" />
                        <path d="M68.5 79H85L72.5 91.5H56Z" opacity="0.6" />
                    </svg>
                </span>
            ))}
        </div>
    );
    return (
        <div className="marquee">
            <p className="sr-only">{text}</p>
            <div className="mq-track" aria-hidden="true">
                {group(false)}
                {group(true)}
            </div>
        </div>
    );
}

/** Bar WhatsApp yang menempel di bawah layar HP (disembunyikan di ≥720px lewat CSS). */
export function StickyBar({ title, sub, label, message }: { title: string; sub: string; label: string; message: string }) {
    return (
        <div className="sticky">
            <span>
                <b>{title}</b>
                {sub}
            </span>
            <WaLink message={message} cta="sticky">
                {label}
            </WaLink>
        </div>
    );
}
