import type { Metadata } from "next";
import { FAQ_HEAD, FAQ_PAGE, LP_FAQ, WA } from "../../_content";
import { Faq, WaBtn } from "../../_landing";
import { PageHero } from "../../_site";
import { WA_NUMBER } from "../../_lib/whatsapp";
import { pageMetadata } from "../../_lib/env";
import { FaqJsonLd } from "../../_lib/jsonld";
import Link from "next/link";

// /tanya-jawab (padanan /pages/shopify-faq Expatify). FAQPage JSON-LD = isi yang tampil (LP_FAQ).

const wa = WA_NUMBER;

export const metadata: Metadata = pageMetadata({ path: "/tanya-jawab", title: FAQ_PAGE.title, description: FAQ_PAGE.metaDescription });

export default function TanyaJawabPage() {
    return (
        <>
            <FaqJsonLd />
            <PageHero title={FAQ_PAGE.title} lead={FAQ_PAGE.lead} />
            <section className="ec-sec tight">
                <div className="ec-wrap">
                    <Faq
                        items={LP_FAQ}
                        aside={
                            <>
                                <p>{FAQ_HEAD.aside}</p>
                                <div className="acts">
                                    <WaBtn message={WA.hero} cta="faq" number={wa} variant="ghost">
                                        {FAQ_HEAD.cta}
                                    </WaBtn>
                                    <Link className="ec-link" href="/kontak">
                                        {FAQ_PAGE.form}
                                    </Link>
                                </div>
                            </>
                        }
                    />
                </div>
            </section>
        </>
    );
}
