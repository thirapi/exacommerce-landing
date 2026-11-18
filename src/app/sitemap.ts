import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { productFromHost, productOrigin } from "@/lib/products";

// Satu URL per subdomain: halaman produk ada di root host-nya.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const product = productFromHost((await headers()).get("host") ?? "");
    if (!product) return [];
    return [{ url: `${productOrigin(product.key)}/`, changeFrequency: "monthly", priority: 1 }];
}
