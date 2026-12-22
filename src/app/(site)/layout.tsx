import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { Tracker } from "../_components/tracker";
import { Marquee } from "../_components/marquee";
import { CLOSE, FOOTER, LP_STICKY, PLATFORM, SITE_FOOTER, SITE_NAV, WA } from "../_content";
import { ExaCommerceMark, StickyBar, WaBtn } from "../_landing";
import { SiteFooter, SiteHeader } from "../_site";
import { Motion } from "../_motion/motion";
import { platformUrl, siteMetadata, TRACK_EVENT } from "../_lib/env";
import { formatWhatsapp, WA_NUMBER } from "../_lib/whatsapp";
import "../_styles/exacommerce.css";

// Kerangka semua halaman situs Exa Commerce (pola expatify.co.id): header dengan dropdown, isi halaman,
// marquee, footer berkolom, dan bar bawah HP. Proposal /penawaran berada di luar grup ini.

// Inter variabel dengan sumbu optical size: di ukuran judul otomatis jadi potongan "Inter Display" (sama dengan Fashora).
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter", display: "swap" });

const wa = WA_NUMBER;

export const metadata: Metadata = {
    ...siteMetadata,
    title: { default: "Exa Commerce", template: "%s · Exa Commerce" },
};

export default function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <div className={`ec ${inter.variable}`} id="top">
            <Tracker event={TRACK_EVENT} />
            <Motion rootId="top" />
            <SiteHeader nav={SITE_NAV} wa={wa} waMessage={WA.hero} />
            <main>{children}</main>
            <div className="ec-end">
                <Marquee text={CLOSE.tagline} mark={<ExaCommerceMark />} />
            </div>
            <SiteFooter
                about={FOOTER.about}
                cols={[
                    ...SITE_FOOTER.cols,
                    {
                        title: FOOTER.contactTitle,
                        links: [
                            { href: `https://wa.me/${wa}`, label: formatWhatsapp(wa), external: true, cta: "footer-number" },
                            { href: "/kontak", label: FOOTER.consult },
                            { href: platformUrl("/"), label: PLATFORM.link, external: true },
                        ],
                    },
                ]}
                cta={
                    <WaBtn message={WA.hero} cta="footer" number={wa} variant="sm">
                        Chat WhatsApp
                    </WaBtn>
                }
                poweredBy={FOOTER.poweredBy}
                platformHref={platformUrl("/")}
            />
            <StickyBar price={LP_STICKY.title} label={LP_STICKY.label} message={WA.hero} number={wa} />
        </div>
    );
}
