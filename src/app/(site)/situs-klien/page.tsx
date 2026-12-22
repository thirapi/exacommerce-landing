import type { Metadata } from "next";
import { CLOSE, CONTACT_PAGE, LP_TEMPLATES, SITES, SITES_PAGE, TEMPLATE_NOTE, TPL, WA } from "../../_content";
import { Head, Templates } from "../../_landing";
import { CtaBand, PageHero, SitesGrid } from "../../_site";
import { formatWhatsapp, WA_NUMBER } from "../../_lib/whatsapp";
import { pageMetadata } from "../../_lib/env";

// /situs-klien (padanan "Built by expatify"): semua situs klien, lalu contoh arah desain (merek fiktif, diberi label).

const wa = WA_NUMBER;

export const metadata: Metadata = pageMetadata({ path: "/situs-klien", title: SITES_PAGE.title, description: SITES_PAGE.metaDescription });

export default function SitusKlienPage() {
    return (
        <>
            <PageHero title={SITES_PAGE.title} lead={SITES_PAGE.lead} />

            <section className="ec-sec tight">
                <div className="ec-wrap">
                    <SitesGrid items={SITES.items} />
                </div>
            </section>

            <section className="ec-sec" id="contoh-desain">
                <div className="ec-wrap">
                    <Head title={TPL.title} lead={TPL.lead} />
                    <Templates items={LP_TEMPLATES} note={TEMPLATE_NOTE} />
                </div>
            </section>

            <CtaBand
                title={SITES_PAGE.cta.title}
                lead={SITES_PAGE.cta.lead}
                wa={wa}
                waMessage={WA.template}
                waLabel={SITES_PAGE.cta.wa}
                contactLabel={CLOSE.contactLabel}
                team={CONTACT_PAGE.team}
                number={wa}
                numberLabel={formatWhatsapp(wa)}
                peek={SITES.items[3]}
                secondary={{ href: "/kontak", label: SITES_PAGE.cta.contact }}
            />
        </>
    );
}
