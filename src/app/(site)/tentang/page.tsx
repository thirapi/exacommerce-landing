import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT_PAGE, CLOSE, CONTACT_PAGE, PLATFORM, SITES, WA } from "../../_content";
import { ExaCommerceMark, ExantaraLogo, Head, Platform } from "../../_landing";
import { Arrow, CtaBand, ItemGrid, PageHero } from "../../_site";
import { formatWhatsapp, WA_NUMBER } from "../../_lib/whatsapp";
import { pageMetadata, platformUrl } from "../../_lib/env";

// /tentang (padanan /pages/meet-our-team Expatify). Tanpa daftar anggota tim: belum ada data/foto yang boleh ditampilkan.

const wa = WA_NUMBER;

export const metadata: Metadata = pageMetadata({ path: "/tentang", title: ABOUT_PAGE.title, description: ABOUT_PAGE.metaDescription });

export default function TentangPage() {
    return (
        <>
            <PageHero title={ABOUT_PAGE.title} lead={ABOUT_PAGE.lead} />

            <section className="ec-sec tight">
                <div className="ec-wrap">
                    <Head title={PLATFORM.title} lead={PLATFORM.lead} />
                    <Platform sides={PLATFORM.sides} marks={[<ExantaraLogo key="x" />, <ExaCommerceMark key="e" />]} />
                    <p className="ec-center">
                        <a className="ec-link" href={platformUrl("/")} target="_blank" rel="noopener">
                            {PLATFORM.link}
                        </a>
                    </p>
                </div>
            </section>

            <section className="ec-sec">
                <div className="ec-wrap">
                    <h2 className="ec-h2">{ABOUT_PAGE.howTitle}</h2>
                    <ItemGrid items={ABOUT_PAGE.how} />
                    <p className="ec-center">
                        <Link className="ec-more" href="/situs-klien">
                            {ABOUT_PAGE.sitesLink}
                            <Arrow />
                        </Link>
                    </p>
                </div>
            </section>

            <CtaBand
                title={ABOUT_PAGE.cta.title}
                lead={ABOUT_PAGE.cta.lead}
                wa={wa}
                waMessage={WA.hero}
                waLabel={CLOSE.cta}
                contactLabel={CLOSE.contactLabel}
                team={CONTACT_PAGE.team}
                number={wa}
                numberLabel={formatWhatsapp(wa)}
                peek={SITES.items[1]}
                secondary={{ href: "/kontak", label: ABOUT_PAGE.cta.contact }}
            />
        </>
    );
}
