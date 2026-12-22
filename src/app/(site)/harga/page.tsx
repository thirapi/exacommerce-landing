import type { Metadata } from "next";
import { CLOSE, CONTACT_PAGE, FAQ_HEAD, LP_FAQ, LP_STEPS, NEEDS, PLANS, PRICE_PAGE, SITES, WA } from "../../_content";
import { Faq, Plans, Process, WaBtn } from "../../_landing";
import { CtaBand, PageHero } from "../../_site";
import { formatWhatsapp, WA_NUMBER } from "../../_lib/whatsapp";
import { pageMetadata } from "../../_lib/env";

// /harga (padanan /pages/packages Expatify): satu paket → proses → tanya jawab soal biaya → "belum yakin?".

const wa = WA_NUMBER;
/** Tanya jawab yang menyangkut biaya, diambil dari LP_FAQ (teks sama dengan /tanya-jawab). */
const PRICE_QS = ["Ada biaya tersembunyi?", "Apakah toko online sudah termasuk?", "Kami belum punya domain."];

export const metadata: Metadata = pageMetadata({ path: "/harga", title: PLANS.title, description: PRICE_PAGE.metaDescription });

export default function HargaPage() {
    return (
        <>
            <PageHero title={PLANS.title} lead={PLANS.lead} />

            <section className="ec-sec tight">
                <div className="ec-wrap">
                    <Plans name={PLANS.name} years={PLANS.years} includedTitle={PLANS.includedTitle} benefits={PLANS.benefits} cta={PLANS.cta} message={WA.price} number={wa} />
                    <Process title={PLANS.processTitle} steps={LP_STEPS} needsTitle={PLANS.needsTitle} needs={NEEDS} />
                </div>
            </section>

            <section className="ec-sec">
                <div className="ec-wrap">
                    <Faq
                        title={PRICE_PAGE.faqTitle}
                        items={LP_FAQ.filter((f) => PRICE_QS.includes(f.q))}
                        aside={
                            <>
                                <p>{FAQ_HEAD.aside}</p>
                                <WaBtn message={WA.hero} cta="faq-harga" number={wa} variant="ghost">
                                    {FAQ_HEAD.cta}
                                </WaBtn>
                            </>
                        }
                    />
                </div>
            </section>

            <CtaBand
                title={PRICE_PAGE.unsure.title}
                lead={PRICE_PAGE.unsure.lead}
                wa={wa}
                waMessage={WA.hero}
                waLabel={CLOSE.cta}
                contactLabel={CLOSE.contactLabel}
                team={CONTACT_PAGE.team}
                number={wa}
                numberLabel={formatWhatsapp(wa)}
                peek={SITES.items[2]}
                secondary={{ href: "/kontak", label: PRICE_PAGE.unsure.cta }}
            />
        </>
    );
}
