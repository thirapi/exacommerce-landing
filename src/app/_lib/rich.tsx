import { Fragment, type ReactNode } from "react";

/**
 * Format ringan untuk copy di _content.ts, supaya tim bisa mengubah teks tanpa menyentuh JSX:
 *   **tebal**   → <b>
 *   ==stabilo== → <mark>  (kalimat penting; pakai secukupnya)
 *   _miring_    → <i>
 */
export function rich(text: string): ReactNode {
    const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==|_[^_]+_)/g);
    return parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) return <b key={i}>{part.slice(2, -2)}</b>;
        if (part.startsWith("==") && part.endsWith("==")) return <mark key={i}>{part.slice(2, -2)}</mark>;
        if (part.length > 2 && part.startsWith("_") && part.endsWith("_")) return <i key={i}>{part.slice(1, -1)}</i>;
        return <Fragment key={i}>{part}</Fragment>;
    });
}

/**
 * Plus Jakarta Sans tebal memberi jarak lebar sebelum titik, koma, dan tanda tanya,
 * sehingga judul terlihat seperti "toko ." Tarik tanda baca itu sedikit ke kiri (class .kp).
 * Sama dengan kernDots di landing exa-commerce lama, ditambah koma dan tanda tanya.
 */
export function kern(text: string): ReactNode {
    return text.split(/(?<=\p{L})([.,?])/u).map((part, i) =>
        i % 2 === 1 ? (
            <span className="kp" key={i}>
                {part}
            </span>
        ) : (
            <Fragment key={i}>{part}</Fragment>
        ),
    );
}
