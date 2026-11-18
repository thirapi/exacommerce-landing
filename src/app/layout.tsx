import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";

// Plus Jakarta Sans: teks isi semua landing + judul ExaPOS (sama dengan exantara.com).
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
// Newsreader: judul gaya surat penjualan (Exa Commerce, Exa Media).
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", axes: ["opsz"], display: "swap" });

export const metadata: Metadata = {
    metadataBase: new URL("https://exantara.com"),
    title: "Exantara",
    robots: { index: false, follow: false },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="id" className={`${jakarta.variable} ${newsreader.variable}`}>
            <body>{children}</body>
        </html>
    );
}
