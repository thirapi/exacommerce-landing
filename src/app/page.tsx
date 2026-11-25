import type { Metadata } from "next";
import { PRODUCT_LIST, productOrigin } from "@/lib/products";

// Halaman ringkasan untuk review internal (host tanpa subdomain produk, mis. localhost atau domain Railway).
// Tidak diindeks: robots.ts menolak semua crawler di host selain subdomain produk.
export const metadata: Metadata = { title: "Landing produk Exantara", robots: { index: false, follow: false } };

const NOTES: Record<string, string> = {
    exacommerce: "Katalog. Website + toko online Rp2.999.999 tahun pertama. Proposal sales: /exacommerce/penawaran.",
    exapos: "Produk di depan. Kasir + pembukuan, Rp5 jt/tahun.",
    examedia: "Surat penjualan. Kelola sosmed Rp2 jt/bulan, video company profile Rp5 jt.",
};

export default function Home() {
    return (
        <main style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif", maxWidth: 760, margin: "0 auto", padding: "56px 20px", color: "#16181c", lineHeight: 1.6 }}>
            <h1 style={{ fontSize: 32, letterSpacing: "-0.02em" }}>Landing produk Exantara</h1>
            <p style={{ color: "#5d636e", marginTop: 8 }}>
                Di production setiap landing dilayani dari subdomain-nya sendiri. Saat development, buka path di bawah atau{" "}
                <code>exacommerce.localhost:3000</code>.
            </p>
            <ul style={{ listStyle: "none", padding: 0, marginTop: 28, borderTop: "2px solid #16181c" }}>
                {PRODUCT_LIST.map((p) => (
                    <li key={p.key} style={{ padding: "16px 0", borderBottom: "1px solid #dde1e6" }}>
                        <a href={p.path} style={{ fontSize: 20, fontWeight: 700, color: "#16181c" }}>
                            {p.name}
                        </a>
                        <div style={{ color: "#5d636e", fontSize: 15 }}>{NOTES[p.key]}</div>
                        <div style={{ color: "#8a909a", fontSize: 13 }}>{productOrigin(p.key)}</div>
                    </li>
                ))}
            </ul>
        </main>
    );
}
