"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import type { NavItem, NavLink } from "./_content";

// Navigasi situs (pola header expatify.co.id): tautan langsung + dropdown "Hasil kerja" dan "Tentang".
// Desktop: dropdown terbuka saat hover/fokus (CSS). HP: satu panel menu di balik tombol "Menu".
// Client component hanya untuk penanda halaman aktif dan menutup menu setelah pindah halaman.

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

function isActive(pathname: string, href: string) {
    const p = norm(pathname);
    return p === href || p.startsWith(`${href}/`);
}

function Item({ link, pathname, withDesc }: { link: NavLink; pathname: string; withDesc?: boolean }) {
    const active = isActive(pathname, link.href);
    return (
        <Link href={link.href} aria-current={active ? "page" : undefined}>
            <b>{link.label}</b>
            {withDesc && link.d && <span>{link.d}</span>}
        </Link>
    );
}

export function SiteNav({ items }: { items: NavItem[] }) {
    const pathname = usePathname() ?? "/";
    return (
        <nav className="ec-nav" aria-label="Menu utama">
            <ul>
                {items.map((it) =>
                    "children" in it ? (
                        <li key={it.label} className="has-sub">
                            <button type="button" aria-haspopup="true" className={it.children.some((c) => isActive(pathname, c.href)) ? "on" : undefined}>
                                {it.label}
                                <svg viewBox="0 0 12 12" aria-hidden="true">
                                    <path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <ul className="sub">
                                {it.children.map((c) => (
                                    <li key={c.href}>
                                        <Item link={c} pathname={pathname} withDesc />
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ) : (
                        <li key={it.href}>
                            <Item link={it} pathname={pathname} />
                        </li>
                    ),
                )}
            </ul>
        </nav>
    );
}

export function MobileMenu({ items, cta }: { items: NavItem[]; cta: ReactNode }) {
    const pathname = usePathname() ?? "/";
    const ref = useRef<HTMLDetailsElement>(null);
    // Tutup panel setelah pindah halaman.
    useEffect(() => {
        if (ref.current) ref.current.open = false;
    }, [pathname]);
    return (
        <details className="ec-mmenu" ref={ref}>
            <summary aria-label="Buka menu">
                <span className="bars" aria-hidden="true" />
                <span className="lbl">Menu</span>
            </summary>
            <div className="panel">
                <ul>
                    {items.flatMap((it) =>
                        "children" in it
                            ? [
                                  <li key={it.label} className="grp">
                                      {it.label}
                                  </li>,
                                  ...it.children.map((c) => (
                                      <li key={c.href} className="child">
                                          <Item link={c} pathname={pathname} />
                                      </li>
                                  )),
                              ]
                            : [
                                  <li key={it.href}>
                                      <Item link={it} pathname={pathname} />
                                  </li>,
                              ],
                    )}
                </ul>
                {cta}
            </div>
        </details>
    );
}

/** Kembali ke atas setiap pindah halaman (Next hanya menggulir sampai segmen baru terlihat, bukan ke paling atas).
 *  Render pertama dilewati supaya tautan bertanda #anchor dan pemulihan posisi saat "Kembali" tetap jalan. */
export function ScrollToTop() {
    const pathname = usePathname();
    const first = useRef(true);
    useEffect(() => {
        if (first.current) {
            first.current = false;
            return;
        }
        if (window.location.hash) return;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [pathname]);
    return null;
}
