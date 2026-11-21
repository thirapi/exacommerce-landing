import Image from "next/image";
import type { CSSProperties } from "react";

// Tiruan layar Instagram untuk landing Exa Media: profil, pencarian. Ikon digambar sendiri (bukan logo Instagram).
// Semua bersifat ilustrasi; gaya di styles/examedia.css.

export type IgTile = { src: string; alt: string; reel?: boolean } | null;
export type IgProfileData = {
    handle: string;
    name: string;
    category: string;
    bio: string[];
    stats: { posts: string; followers: string; following: string };
    highlights: { label: string; src: string }[];
};

/**
 * Layar profil Instagram. `tiles` = 9 slot kisi (`null` = kosong; untuk akun sepi, letakkan semua `null` di akhir
 * karena Instagram menyusun postingan rapat dari kiri atas).
 * `ring` = ada Story aktif. `animate` = kisi terisi berurutan saat halaman dibuka. `faded` = akun jarang aktif.
 * `note` = keterangan kecil di bawah kisi (mis. "Posting terakhir 3 minggu lalu").
 */
export function IgProfile({
    data,
    tiles,
    note,
    ring,
    animate,
    faded,
    sizes,
    priority,
}: {
    data: IgProfileData;
    tiles: IgTile[];
    note?: string;
    ring?: boolean;
    animate?: boolean;
    faded?: boolean;
    sizes: string;
    priority?: boolean;
}) {
    const cls = ["ig", animate && "anim", faded && "faded"].filter(Boolean).join(" ");
    return (
        <figure className="ig-fig" aria-label={`Contoh profil Instagram ${data.name}${note ? `, ${note.toLowerCase()}` : ""}`}>
            <div className={cls}>
                <div className="ig-bar">
                    <b>{data.handle}</b>
                    <span className="ig-icons" aria-hidden="true">
                        <IconPlus />
                        <IconMenu />
                    </span>
                </div>
                <div className="ig-head">
                    <Avatar name={data.name} ring={ring} size="lg" />
                    <dl className="ig-stats">
                        <div>
                            <dt>postingan</dt>
                            <dd>{data.stats.posts}</dd>
                        </div>
                        <div>
                            <dt>pengikut</dt>
                            <dd>{data.stats.followers}</dd>
                        </div>
                        <div>
                            <dt>mengikuti</dt>
                            <dd>{data.stats.following}</dd>
                        </div>
                    </dl>
                </div>
                <div className="ig-bio">
                    <b>{data.name}</b>
                    <span className="ig-cat">{data.category}</span>
                    {data.bio.map((line) => (
                        <span key={line}>{line}</span>
                    ))}
                </div>
                <div className="ig-btns" aria-hidden="true">
                    <span className="on">Ikuti</span>
                    <span>Kirim pesan</span>
                </div>
                {data.highlights.length > 0 && (
                    <ul className="ig-hl" aria-hidden="true">
                        {data.highlights.map((h) => (
                            <li key={h.label}>
                                <span className="ig-hl-pic">
                                    <Image src={h.src} alt="" fill sizes="64px" />
                                </span>
                                <small>{h.label}</small>
                            </li>
                        ))}
                    </ul>
                )}
                <div className="ig-tabs" aria-hidden="true">
                    <span className="on">
                        <IconGrid />
                    </span>
                    <span>
                        <IconReel />
                    </span>
                    <span>
                        <IconTag />
                    </span>
                </div>
                <ul className="ig-grid">
                    {tiles.map((t, i) => (
                        <li key={i} className={t ? undefined : "e"} style={animate ? ({ "--i": i } as CSSProperties) : undefined}>
                            {t && (
                                <>
                                    <Image src={t.src} alt={t.alt} fill sizes={sizes} priority={priority} />
                                    {t.reel && <ReelMark />}
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
            {/* Keterangan di luar layar: bukan bagian dari tampilan Instagram. */}
            {note && <figcaption className="ig-note">{note}</figcaption>}
        </figure>
    );
}

/** Layar pencarian akun: hasil teratas akun yang aktif, akun yang sepi tenggelam di bawah. */
export function IgSearch({ query, results }: { query: string; results: { handle: string; name: string; sub: string; ring?: boolean; dim?: boolean }[] }) {
    return (
        <figure className="ig ig-search" aria-label={`Contoh pencarian Instagram "${query}"`}>
            <div className="ig-field">
                <IconSearch />
                <span>{query}</span>
            </div>
            <div className="ig-stabs" aria-hidden="true">
                <span>Untuk Anda</span>
                <span className="on">Akun</span>
                <span>Reels</span>
                <span>Tag</span>
            </div>
            <ul className="ig-results">
                {results.map((r) => (
                    <li key={r.handle} className={r.dim ? "dim" : undefined}>
                        <Avatar name={r.name} ring={r.ring} />
                        <span>
                            <b>{r.handle}</b>
                            <small>{r.sub}</small>
                        </span>
                    </li>
                ))}
            </ul>
        </figure>
    );
}

function Avatar({ name, ring, size }: { name: string; ring?: boolean; size?: "lg" }) {
    const initial = name.replace(/^Toko\s+/i, "").charAt(0).toUpperCase();
    return (
        <span className={["ava", ring && "ring", size].filter(Boolean).join(" ")} aria-hidden="true">
            <span>{initial}</span>
        </span>
    );
}

/** Tanda Reels di pojok tile. */
export function ReelMark() {
    return (
        <svg className="reel" viewBox="0 0 24 24" aria-hidden="true">
            <IconReelPath />
        </svg>
    );
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function IconReelPath() {
    return (
        <>
            <rect x="3" y="3" width="18" height="18" rx="5" {...stroke} />
            <path d="M3 8.5h18M9 3l2.5 5.5M14.5 3 17 8.5" {...stroke} />
            <path d="M10.5 12v5l4-2.5z" fill="currentColor" />
        </>
    );
}
function IconReel() {
    return (
        <svg viewBox="0 0 24 24">
            <IconReelPath />
        </svg>
    );
}
function IconGrid() {
    return (
        <svg viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="2" {...stroke} />
            <path d="M9 3v18M15 3v18M3 9h18M3 15h18" {...stroke} />
        </svg>
    );
}
function IconTag() {
    return (
        <svg viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="3" {...stroke} />
            <circle cx="12" cy="10" r="3" {...stroke} />
            <path d="M6.5 19c1-2.6 3-4 5.5-4s4.5 1.4 5.5 4" {...stroke} />
        </svg>
    );
}
function IconPlus() {
    return (
        <svg viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="5" {...stroke} />
            <path d="M12 8v8M8 12h8" {...stroke} />
        </svg>
    );
}
function IconMenu() {
    return (
        <svg viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" {...stroke} />
        </svg>
    );
}
function IconSearch() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" {...stroke} />
            <path d="m16 16 4.5 4.5" {...stroke} />
        </svg>
    );
}
