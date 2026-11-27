import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { WaLink } from "@/components/wa-link";
import { rich } from "@/lib/rich";
import type { Qa, ShowStep, SiteCard, Template } from "./_content";

// Komponen landing Exa Commerce "Etalase 24 Jam" (docs/exacommerce/02-prd-design-motion.md).
// Semua kelas di bawah .ec (styles/exacommerce.css). Proposal /penawaran tetap memakai _ui.tsx.
// Semua komponen di sini statis; gerak ditambahkan oleh _motion/* lewat data-attribute.

export function Brand() {
    return (
        <a className="ec-brand" href="#top" aria-label="Exa Commerce, ke atas">
            <Image src="/assets/exacommerce-mark.svg" alt="" width={28} height={28} priority />
            <span translate="no">Exa Commerce</span>
        </a>
    );
}

export function WaBtn({ message, cta, number, children, size }: { message: string; cta: string; number: string; children: ReactNode; size?: "sm" }) {
    return (
        <WaLink className={size ? `ec-btn ${size}` : "ec-btn"} message={message} cta={cta} number={number} icon>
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
                    <svg viewBox="0 0 16 16">
                        <path d="M5 7V5a3 3 0 0 1 6 0v2M4 7h8v6H4z" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                    <span data-path data-typing={typing ? "" : undefined}>
                        {path}
                    </span>
                </span>
            </div>
            <div className="view">{children}</div>
        </div>
    );
}

export function Shot({ src, alt, priority, sizes = "(min-width: 960px) 720px, 100vw" }: { src: StaticImageData; alt: string; priority?: boolean; sizes?: string }) {
    return <Image src={src} alt={alt} priority={priority} sizes={sizes} placeholder="blur" />;
}

/** Akordeon berbingkai untuk HP. `name` membuat hanya satu item terbuka (browser yang belum mendukung: boleh beberapa). */
export function Acc({ items, name, className }: { items: { key: string; head: ReactNode; body: ReactNode }[]; name: string; className?: string }) {
    return (
        <div className={className ? `ec-acc ${className}` : "ec-acc"}>
            {items.map((it, i) => (
                <details key={it.key} open={i === 0} {...{ name }}>
                    <summary>{it.head}</summary>
                    <div className="body">{it.body}</div>
                </details>
            ))}
        </div>
    );
}

/** Etalase Bekerja: langkah di kiri, satu jendela menempel di kanan (desktop). Di HP tiap langkah membawa gambarnya sendiri. */
export function Showcase({ steps, toast }: { steps: ShowStep[]; toast: { title: string; body: string; tag: string } }) {
    return (
        <div className="ec-show" data-showcase>
            <ol className="steps">
                {steps.map((s, i) => (
                    <li key={s.t} data-step={i} data-path={s.path} data-toast-step={s.toast ? "" : undefined} className={i === 0 ? "on" : undefined}>
                        <span className="num" aria-hidden="true">
                            {i + 1}
                        </span>
                        <h3>{s.t}</h3>
                        <p>{rich(s.d)}</p>
                    </li>
                ))}
            </ol>
            {/* HP: akordeon (pola halaman produk Mekari), satu langkah terbuka dengan gambarnya. */}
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
                            {s.t}
                        </>
                    ),
                    body: (
                        <>
                            <p>{rich(s.d)}</p>
                            <Window path={s.path}>
                                <Shot src={s.img} alt={s.alt} sizes="100vw" />
                            </Window>
                        </>
                    ),
                }))}
            />
            <div className="stage">
                <div className="pin">
                    <Window path={steps[0].path}>
                        {steps.map((s, i) => (
                            <div key={s.t} className={i === 0 ? "frame on" : "frame"} data-frame={i}>
                                <Shot src={s.img} alt={i === 0 ? s.alt : ""} sizes="(min-width: 960px) 760px, 1px" />
                            </div>
                        ))}
                        <div className="ec-toast" data-toast>
                            <b>{toast.title}</b>
                            <span>{toast.body}</span>
                            <small>{toast.tag}</small>
                        </div>
                    </Window>
                </div>
            </div>
        </div>
    );
}

export function Owner({ items }: { items: { t: string; d: string; img: StaticImageData; alt: string; note?: string }[] }) {
    return (
        <div className="ec-owner">
            {items.map((it) => (
                <figure key={it.t}>
                    <div className="img">
                        <Image src={it.img} alt={it.alt} sizes="(min-width: 960px) 620px, 100vw" placeholder="blur" />
                    </div>
                    <figcaption>
                        <h3>{it.t}</h3>
                        <p>{it.d}</p>
                        {it.note && <small>{it.note}</small>}
                    </figcaption>
                </figure>
            ))}
        </div>
    );
}

/** Rel situs klien. HP: carousel geser otomatis + titik (motion.tsx); desktop: dipin dan digeser oleh scroll. */
export function SitesRail({ items }: { items: SiteCard[] }) {
    return (
        <>
            <div className="ec-rail" data-rail tabIndex={0} role="region" aria-label="Galeri website klien, geser ke samping">
                <ul className="track" data-track>
                    {items.map((c) => (
                        <li key={c.domain}>
                            <a href={`https://${c.domain}`} target="_blank" rel="noopener">
                                <Window path={c.domain}>
                                    <Image src={c.img} alt={`Beranda website ${c.name}`} sizes="(min-width: 960px) 640px, 84vw" placeholder="blur" />
                                </Window>
                                <span className="meta">
                                    <span>
                                        <b>{c.name}</b>, {c.kind.charAt(0).toLowerCase() + c.kind.slice(1)}.
                                    </span>
                                    <span className="go">{c.domain} ↗</span>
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

/** Isi paket: tiga kartu di desktop, akordeon bercentang di HP. */
export function Package({ groups, total }: { groups: { t: string; items: string[] }[]; total: string }) {
    const list = (items: string[]) => (
        <ul className="ec-checks">
            {items.map((i) => (
                <li key={i}>{i}</li>
            ))}
        </ul>
    );
    return (
        <>
            <div className="ec-pack">
                {groups.map((g) => (
                    <div key={g.t} className="group">
                        <h3>{g.t}</h3>
                        {list(g.items)}
                    </div>
                ))}
            </div>
            <Acc
                className="pack-m"
                name="paket"
                items={groups.map((g) => ({
                    key: g.t,
                    head: (
                        <>
                            {g.t}
                            <small>{g.items.length} termasuk</small>
                        </>
                    ),
                    body: list(g.items),
                }))}
            />
            <p className="ec-pack-total">{total}</p>
        </>
    );
}

export function Templates({ items, note }: { items: Template[]; note: string }) {
    return (
        <>
            <ul className="ec-tpl">
                {items.map((t, i) => (
                    <li key={t.name} className={i === 0 ? "big" : undefined}>
                        <a href={`https://${t.domain}`} target="_blank" rel="noopener">
                            <Image
                                src={t.img}
                                alt={`Templat ${t.name}`}
                                sizes={i === 0 ? "(min-width: 960px) 720px, 100vw" : "(min-width: 960px) 360px, 50vw"}
                                placeholder="blur"
                            />
                            <span className="meta">
                                <b>{t.name}</b>
                                <span>{t.kind}</span>
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
            <p className="ec-fine">{note}</p>
        </>
    );
}

/** Tiga minggu: garis progres diisi oleh motion; tanpa JS garis tampil penuh. */
export function Weeks({ steps }: { steps: { when: string; t: string; d: string }[] }) {
    return (
        <ol className="ec-weeks" data-weeks>
            <span className="rail" aria-hidden="true">
                <span className="fill" data-weeks-fill />
            </span>
            {steps.map((s) => (
                <li key={s.t}>
                    <small>{s.when}</small>
                    <b>{s.t}</b>
                    <p>{s.d}</p>
                </li>
            ))}
        </ol>
    );
}

export function Faq({ items }: { items: Qa[] }) {
    return (
        <div className="ec-faq">
            {items.map((f, i) => (
                <details key={f.q} open={i === 0}>
                    <summary>{f.q}</summary>
                    <p>{rich(f.a)}</p>
                </details>
            ))}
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
