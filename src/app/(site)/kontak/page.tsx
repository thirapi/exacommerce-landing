import type { Metadata } from "next";
import { CONTACT_PAGE } from "../../_content";
import { ContactForm } from "../../_contact-form";
import { PageHero } from "../../_site";
import { formatWhatsapp, WA_NUMBER } from "../../_lib/whatsapp";
import { pageMetadata } from "../../_lib/env";

// /kontak (padanan /pages/contact Expatify): info kontak + alur setelah mengirim di kiri, formulir di kanan.
// Formulir membuka WhatsApp dengan pesan terisi (lihat _contact-form.tsx), tanpa server.

const wa = WA_NUMBER;

export const metadata: Metadata = pageMetadata({ path: "/kontak", title: CONTACT_PAGE.title, description: CONTACT_PAGE.metaDescription });

export default function KontakPage() {
    return (
        <>
            <PageHero title={CONTACT_PAGE.title} lead={CONTACT_PAGE.lead} />
            <section className="ec-sec tight" data-no-sticky>
                <div className="ec-wrap ec-contact">
                    <div className="info">
                        <div className="direct">
                            <small>{CONTACT_PAGE.direct}</small>
                            <b>{CONTACT_PAGE.team}</b>
                            <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener" data-cta="contact-number">
                                WhatsApp <span className="nw">{formatWhatsapp(wa)}</span>
                            </a>
                        </div>
                        <h2>{CONTACT_PAGE.nextTitle}</h2>
                        <ol className="next">
                            {CONTACT_PAGE.next.map((n, i) => (
                                <li key={n.t}>
                                    <span className="n" aria-hidden="true">
                                        {i + 1}
                                    </span>
                                    <b>{n.t}</b>
                                    <span>{n.d}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <ContactForm copy={CONTACT_PAGE.form} number={wa} />
                </div>
            </section>
        </>
    );
}
