import { ImageResponse } from "next/og";

// Gambar share (WhatsApp, Facebook, X) untuk Exa Media, yang belum punya foto/screenshot sendiri.
export const alt = "Exa Media: kelola sosmed 32 konten/bulan dan video company profile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#b0275f";
// Pola feed 3×3 yang sama dengan ilustrasi "toko kedua" di halaman.
const FEED = ["#b0275f", "#f3c9a8", "#7a4a2b", "#7a4a2b", "#e9d7c4", "#b0275f", "#f3c9a8", "#b0275f", "#7a4a2b"];

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", padding: 72, gap: 64, alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ fontSize: 30, fontWeight: 700, color: ACCENT }}>Exa Media by Exantara</div>
                    <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, color: "#1c1a17", marginTop: 20, letterSpacing: -2 }}>
                        Produk Anda bagus. Pastikan Instagram Anda juga.
                    </div>
                    <div style={{ fontSize: 30, color: "#5f5a52", marginTop: 28 }}>Kelola sosmed Rp2 jt/bulan · Video company profile Rp5 jt</div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", width: 330, gap: 8 }}>
                    {FEED.map((c, i) => (
                        <div key={i} style={{ width: 104, height: 104, borderRadius: 8, background: c }} />
                    ))}
                </div>
            </div>
        ),
        size,
    );
}
