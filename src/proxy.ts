import { NextResponse, type NextRequest } from "next/server";
import { productFromHost } from "@/lib/products";

/**
 * Subdomain produk → halaman produk.
 *   exacommerce.exantara.com/        → rewrite ke /exacommerce (query ikut, mis. utm_*)
 *   exacommerce.exantara.com/exacommerce → redirect ke / supaya hanya ada satu URL
 *   exacommerce.exantara.com/penawaran[/KODE] → rewrite ke /exacommerce/penawaran[/KODE] (lihat Product.subpages)
 * Development: exacommerce.localhost:3000.
 * Host lain (localhost, domain Railway) menampilkan app apa adanya: / = halaman ringkasan.
 */
export function proxy(req: NextRequest) {
    const host = req.headers.get("host") ?? "";
    const product = productFromHost(host);
    if (!product) return NextResponse.next();

    const { pathname, search } = req.nextUrl;
    if (pathname === "/") {
        const url = req.nextUrl.clone();
        url.pathname = product.path;
        return NextResponse.rewrite(url);
    }
    // Subhalaman beserta turunannya, mis. /penawaran dan /penawaran/KODE.
    if (product.subpages?.some((sp) => pathname === sp || pathname.startsWith(`${sp}/`))) {
        const url = req.nextUrl.clone();
        url.pathname = `${product.path}${pathname}`;
        return NextResponse.rewrite(url);
    }
    if (pathname === product.path) {
        // Pakai host dari request (bukan req.nextUrl) supaya subdomain tidak hilang di belakang proxy Railway.
        const proto = req.headers.get("x-forwarded-proto") ?? req.nextUrl.protocol.replace(":", "");
        return NextResponse.redirect(new URL(`/${search}`, `${proto}://${host}`), 308);
    }
    return NextResponse.next();
}

export const config = {
    // Lewati aset, file Next, dan file metadata (robots, sitemap, opengraph-image).
    matcher: ["/((?!_next/|assets/|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.[a-z0-9]+$).*)"],
};
