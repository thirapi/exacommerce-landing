import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { productFromHost, productOrigin } from "@/lib/products";

// Hanya subdomain produk yang boleh diindeks. Host lain (domain Railway, localhost) ditolak
// supaya tidak muncul duplikat di Google.
export default async function robots(): Promise<MetadataRoute.Robots> {
    const product = productFromHost((await headers()).get("host") ?? "");
    if (!product) return { rules: { userAgent: "*", disallow: "/" } };
    return {
        rules: { userAgent: "*", allow: "/" },
        sitemap: `${productOrigin(product.key)}/sitemap.xml`,
    };
}
