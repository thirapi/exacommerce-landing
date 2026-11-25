// Daftar produk dan alamatnya. Satu sumber untuk proxy, metadata, footer, dan sitemap.

export const BASE_DOMAIN = "exantara.com";

export type ProductKey = "exacommerce" | "exapos" | "examedia";

export type Product = {
    key: ProductKey;
    /** Nama tampil. */
    name: string;
    /** Path halaman di app ini. Subdomain produk di-rewrite ke sini oleh proxy. */
    path: `/${ProductKey}`;
    /** Prefix event PostHog. exa_commerce sama dengan landing lama di exantara-saas. */
    event: string;
    /** Subhalaman yang juga dilayani di subdomain, mis. "/penawaran" → /exacommerce/penawaran. */
    subpages?: string[];
};

export const PRODUCTS: Record<ProductKey, Product> = {
    exacommerce: { key: "exacommerce", name: "Exa Commerce", path: "/exacommerce", event: "exa_commerce", subpages: ["/penawaran"] },
    exapos: { key: "exapos", name: "ExaPOS", path: "/exapos", event: "exapos" },
    examedia: { key: "examedia", name: "Exa Media", path: "/examedia", event: "exa_media" },
};

export const PRODUCT_LIST: Product[] = Object.values(PRODUCTS);

/** "https://exacommerce.exantara.com" */
export function productOrigin(key: ProductKey): string {
    return `https://${key}.${BASE_DOMAIN}`;
}

/**
 * Produk untuk sebuah host, atau null.
 * Production: exacommerce.exantara.com. Development: exacommerce.localhost[:port].
 */
export function productFromHost(host: string): Product | null {
    const hostname = host.split(":")[0].trim().toLowerCase();
    const suffix = hostname.endsWith(".localhost") ? ".localhost" : `.${BASE_DOMAIN}`;
    if (!hostname.endsWith(suffix)) return null;
    const label = hostname.slice(0, -suffix.length);
    return Object.hasOwn(PRODUCTS, label) ? PRODUCTS[label as ProductKey] : null;
}

/**
 * Link antar-produk (footer, "Satu keluarga Exantara" di Exa Media).
 * Sementara selalu path di domain yang sama (/exapos, ...), belum ke subdomain, karena
 * subdomain produk belum semuanya mengarah ke app ini. Bila sudah, ganti ke productOrigin(key).
 */
export function productHref(key: ProductKey): string {
    return PRODUCTS[key].path;
}
