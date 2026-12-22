import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CLOSE, CONTACT_PAGE, COCO_CASE, DASHBOARD, SHOWCASE, SITES, WA } from "../../../_content";
import { Head, Showcase } from "../../../_landing";
import { CtaBand, FeatureRow } from "../../../_site";
import { rich } from "../../../_lib/rich";
import { formatWhatsapp, WA_NUMBER } from "../../../_lib/whatsapp";
import { pageMetadata } from "../../../_lib/env";

// Detail studi kasus Coco Katapiang (padanan /blogs/case-studies/<slug> Expatify): klien & kebutuhan →
// yang kami kerjakan → yang bisa dilakukan pembeli (langkah studi kasus) → dasbor → ajakan.
// Tanpa angka hasil yang tidak ada datanya; angka dasbor diberi tanggal & catatan cara hitung.

const wa = WA_NUMBER;

export const metadata: Metadata = pageMetadata({ path: `/studi-kasus/${COCO_CASE.slug}`, title: `Studi kasus ${COCO_CASE.client}`, description: COCO_CASE.metaDescription });

export default function CocoCasePage() {
    return (
        <>
            <section className="ec-page-hero case">
                <div className="ec-wrap">
                    <p className="crumb">
                        <Link href="/studi-kasus">Studi kasus</Link> <span aria-hidden="true">/</span> {COCO_CASE.client}
                    </p>
                    <h1>{COCO_CASE.title}</h1>
                    <p className="lead">{COCO_CASE.body}</p>
                    <div className="acts">
                        <a className="ec-link" href={`https://${COCO_CASE.domain}`} target="_blank" rel="noopener">
                            {COCO_CASE.visit} ↗
                        </a>
                    </div>
                    <figure className="case-shot">
                        <Image src={COCO_CASE.img} alt={COCO_CASE.imgAlt} sizes="(min-width: 1240px) 1200px, 94vw" placeholder="blur" preload />
                    </figure>
                    <div className="case-did">
                        <h2>{COCO_CASE.servicesTitle}</h2>
                        <ul className="tags">
                            {COCO_CASE.tags.map((t) => (
                                <li key={t}>{t}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="ec-sec">
                <div className="ec-wrap">
                    <Head title={COCO_CASE.stepsTitle} lead={rich(SHOWCASE.lead)} />
                    <Showcase steps={SHOWCASE.steps} />
                </div>
            </section>

            <section className="ec-sec tight">
                <div className="ec-wrap">
                    <FeatureRow title={DASHBOARD.title} lead={DASHBOARD.lead} items={DASHBOARD.items} img={DASHBOARD.img} alt={DASHBOARD.imgAlt} note={DASHBOARD.note} />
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
                peek={SITES.items[0]}
                secondary={{ href: "/kontak", label: COCO_CASE.contact }}
            />
        </>
    );
}
