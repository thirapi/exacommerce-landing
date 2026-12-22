import type { Metadata } from "next";
import { BASE_PATH, SITE_URL } from "./base";

// Adapter lingkungan landing Exa Commerce — versi DEMO (GitHub Pages, thirapi.github.io/exacommerce-landing).
// Di exantara-saas file ini membaca platformUrl & origin produksi. Hanya file ini (plus _lib/whatsapp.ts,
// _lib/jsonld.tsx, _components/tracker.tsx) yang berbeda dari exantara-saas; sisanya disalin apa adanya.

/** Platform Exantara (demo: exantara.com; di exantara-saas dibaca dari PLATFORM_BASE_DOMAIN). */
export const platformUrl = (path: string = "/") => `https://exantara.com${path === "/" ? "" : path}`;

/** Prefix event PostHog (sama dengan produksi supaya dashboard nyambung; tanpa key tidak mengirim apa-apa). */
export const TRACK_EVENT = "exa_commerce";

/** Metadata dasar semua halaman. Demo tidak diindeks (situs produksi: exacommerce.exantara.com). */
export const siteMetadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    robots: { index: false, follow: false },
    icons: { icon: `${BASE_PATH}/assets/exacommerce-mark.svg` },
};

/** Metadata satu halaman: judul, deskripsi, canonical, dan Open Graph (jalur manual diberi basePath). */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
    const url = `${BASE_PATH}${path === "/" ? "/" : `${path}/`}`;
    const image = `${BASE_PATH}/assets/exacommerce/hero.webp`;
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { type: "website", locale: "id_ID", siteName: "Exa Commerce", title, description, url, images: [{ url: image, width: 2000, height: 1458 }] },
        twitter: { card: "summary_large_image", title, description, images: [image] },
    };
}
