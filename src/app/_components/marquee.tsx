import type { ReactNode } from "react";
import "../_styles/marquee.css";

/** Tanda Exantara (putih) sebagai pemisah default. */
export function ExantaraMark() {
    return (
        <svg viewBox="27 41 96 64" aria-hidden="true">
            <path d="M27.5 41.5H67.5L81.25 55.25L72.5 64L64 55.5H41.5Z" />
            <path d="M106 41.5H122.5L85 79H68.5Z" />
            <path d="M41.5 91.5H72.5L59 105H27.5Z" />
            <path d="M96 79L122 105H106L88 87Z" />
            <path d="M68.5 79H85L72.5 91.5H56Z" opacity="0.6" />
        </svg>
    );
}

/**
 * Marquee tagline lebar penuh di akhir halaman, gaya footer cocokatapiang.com. Isinya diulang dua grup agar putarannya mulus.
 * `mark` = logo pemisah produk (default tanda Exantara), digambar putih oleh marquee.css.
 */
export function Marquee({ text, mark = <ExantaraMark /> }: { text: string; mark?: ReactNode }) {
    const group = (hidden: boolean) => (
        <div className="mq-group" aria-hidden={hidden || undefined}>
            {Array.from({ length: 4 }, (_, i) => (
                <span className="mq-item" key={i}>
                    <span>{text}</span>
                    {mark}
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
