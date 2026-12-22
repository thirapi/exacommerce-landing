import type { Metadata } from "next";
import { CASES_PAGE, CLOSE, CONTACT_PAGE, COCO_CASE, SITES, WA } from "../../_content";
import { CaseCard, CtaBand, PageHero } from "../../_site";
import { formatWhatsapp, WA_NUMBER } from "../../_lib/whatsapp";
import { pageMetadata } from "../../_lib/env";

// /studi-kasus (padanan /blogs/case-studies Expatify). Baru satu studi kasus yang datanya lengkap (Coco Katapiang).

const wa = WA_NUMBER;

export const metadata: Metadata = pageMetadata({ path: "/studi-kasus", title: CASES_PAGE.title, description: CASES_PAGE.metaDescription });

export default function StudiKasusPage() {
    return (
        <>
            <PageHero title={CASES_PAGE.title} lead={CASES_PAGE.lead} />
            <section className="ec-sec tight">
                <div className="ec-wrap">
                    <CaseCard
                        href={`/studi-kasus/${COCO_CASE.slug}`}
                        client={COCO_CASE.client}
                        title={COCO_CASE.title}
                        body={COCO_CASE.body}
                        tags={COCO_CASE.tags}
                        img={COCO_CASE.img}
                        alt={COCO_CASE.imgAlt}
                        read={CASES_PAGE.read}
                    />
                </div>
            </section>
            <CtaBand
                title={COCO_CASE.ctaTitle}
                lead={COCO_CASE.ctaLead}
                wa={wa}
                waMessage={WA.hero}
                waLabel={CLOSE.cta}
                contactLabel={CLOSE.contactLabel}
                team={CONTACT_PAGE.team}
                number={wa}
                numberLabel={formatWhatsapp(wa)}
                peek={SITES.items[4]}
                secondary={{ href: "/situs-klien", label: CASES_PAGE.sitesLink }}
            />
        </>
    );
}
