import type { Metadata } from "next";
import Link from "next/link";
import { CLOSE, CONTACT_PAGE, DASHBOARD, EDITOR, LP_STEPS, MOBILE, NEEDS, PLANS, SERVICES_PAGE, SITES, WA } from "../../_content";
import { Head, Process, WaBtn } from "../../_landing";
import { CtaBand, FeatureRow, ItemGrid, PageHero } from "../../_site";
import { formatWhatsapp, WA_NUMBER } from "../../_lib/whatsapp";
import { pageMetadata } from "../../_lib/env";

// /layanan (padanan /pages/services Expatify): yang kami kerjakan → alat setelah tayang → proses → ajakan.

const wa = WA_NUMBER;

export const metadata: Metadata = pageMetadata({ path: "/layanan", title: SERVICES_PAGE.title, description: SERVICES_PAGE.metaDescription });

export default function LayananPage() {
    return (
        <>
            <PageHero title={SERVICES_PAGE.title} lead={SERVICES_PAGE.lead}>
                <WaBtn message={WA.hero} cta="page-layanan" number={wa}>
                    {SERVICES_PAGE.consult}
                </WaBtn>
                <Link className="ec-link" href="/harga">
                    {SERVICES_PAGE.priceLink}
                </Link>
            </PageHero>

            <section className="ec-sec tight">
                <div className="ec-wrap">
                    <h2 className="ec-h2">{SERVICES_PAGE.listTitle}</h2>
                    <ItemGrid items={SERVICES_PAGE.list} numbered />
                </div>
            </section>

            <section className="ec-sec">
                <div className="ec-wrap">
                    <Head title={SERVICES_PAGE.afterTitle} lead={SERVICES_PAGE.afterLead} />
                    <div className="ec-feats">
                        <FeatureRow title={EDITOR.title} lead={EDITOR.lead} items={EDITOR.items} img={EDITOR.img} alt={EDITOR.imgAlt} />
                        <FeatureRow title={DASHBOARD.title} lead={DASHBOARD.lead} items={DASHBOARD.items} img={DASHBOARD.img} alt={DASHBOARD.imgAlt} note={DASHBOARD.note} flip />
                        <FeatureRow title={MOBILE.title} lead={MOBILE.lead} items={MOBILE.items} img={MOBILE.img} alt={MOBILE.imgAlt} />
                    </div>
                </div>
            </section>

            <section className="ec-sec tight">
                <div className="ec-wrap">
                    <Process title={PLANS.processTitle} steps={LP_STEPS} needsTitle={PLANS.needsTitle} needs={NEEDS} />
                </div>
            </section>

            <CtaBand
                title={SERVICES_PAGE.ctaTitle}
                lead={SERVICES_PAGE.ctaLead}
                wa={wa}
                waMessage={WA.hero}
                waLabel={CLOSE.cta}
                contactLabel={CLOSE.contactLabel}
                team={CONTACT_PAGE.team}
                number={wa}
                numberLabel={formatWhatsapp(wa)}
                peek={SITES.items[0]}
                secondary={{ href: "/harga", label: SERVICES_PAGE.priceLink }}
            />
        </>
    );
}
