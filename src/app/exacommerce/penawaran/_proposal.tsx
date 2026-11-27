import type { Metadata } from "next";
import { Tracker } from "@/components/tracker";
import { PRODUCTS, productOrigin } from "@/lib/products";
import { rich } from "@/lib/rich";
import { formatWhatsapp } from "@/lib/whatsapp";
import { CLIENTS, FAQ, PRICE, TEMPLATE_NOTE, TEMPLATES } from "../_content";
import { Checks, ClientList, Contact, Defs, FaqGrid, Feats, Head, Needs, PriceCard, Say, Sec, Shot, Steps, Sticky, Templates, TopBar, WaBtn } from "../_ui";
import {
    APPROVAL,
    CHALLENGE,
    COVER,
    FAQ_HEAD,
    FINAL,
    INCLUDED,
    INVEST,
    LEADS,
    LETTER,
    META,
    PORTFOLIO,
    PROCESS,
    RESPONSIVE,
    SECTORS,
    SHOP,
    SUMMARY,
    TERMS,
    TPL,
    WA,
} from "./_content";
import { getProposal } from "./_data";
import { PrintButton } from "./print-button";
import "@/styles/commerce.css";
import "@/styles/penawaran.css";

// Proposal penawaran untuk dikirim sales. Bukan halaman publik: tidak diindeks.
// Data klien & sales nanti dari sistem referral (?ref=…), lihat _data.ts.
// Nomor bagian (01–13) dipertahankan karena S&K dan percakapan sales merujuk ke bagian.

const product = PRODUCTS.exacommerce;

/** Dipakai /penawaran dan /penawaran/[kode]. */
export const proposalMetadata: Metadata = {
    metadataBase: new URL(productOrigin(product.key)),
    title: META.title,
    description: META.description,
    robots: { index: false, follow: false },
    icons: { icon: "/assets/exacommerce-mark.svg" },
    openGraph: {
        type: "website",
        locale: "id_ID",
        title: META.title,
        description: META.description,
        images: [{ url: "/assets/exacommerce/proposal-hero.webp", width: 1141, height: 624 }],
    },
};

/** Proposal penawaran. `code` = kode referral sales (dari path /penawaran/KODE atau ?ref= lama); null = proposal umum. */
export async function Proposal({ code }: { code: string | null }) {
    const p = await getProposal(code);
    const c = p.contact;
    const wa = c.whatsapp;
    const waText = formatWhatsapp(wa);
    const otherClients = CLIENTS.filter((c) => c.domain !== PORTFOLIO.featured.domain);

    return (
        <div className="cx cx-proposal" id="top">
            <Tracker event={product.event} variant="proposal" salesCode={p.referralCode} />
            <TopBar
                right={
                    <WaBtn message={WA.cover} cta="top" number={wa}>
                        Chat {c.name}
                    </WaBtn>
                }
            />

            <main>
                {/* Sampul */}
                <Sec tone="white" className="cx-hero">
                    <div className="cx-cover">
                        <div>
                            <p className="cx-kicker">{COVER.kicker}</p>
                            <Head as="h1" title={COVER.title} lead={COVER.lead} />
                            <p className="cx-hero-price">{rich(COVER.price)}</p>
                        </div>
                        <Shot src={COVER.img} alt={COVER.imgAlt} priority sizes="(min-width: 960px) 620px, 100vw" />
                    </div>
                    <dl className="cx-meta">
                        <div>
                            <dt>{c.isSales ? COVER.salesLabel : COVER.teamLabel}</dt>
                            <dd>{c.name}</dd>
                        </div>
                        <div>
                            <dt>WhatsApp</dt>
                            <dd>{waText}</dd>
                        </div>
                    </dl>
                </Sec>

                {/* Surat pengantar */}
                <Sec tone="white" id="pengantar">
                    <div className="cx-letter">
                        <Head title={LETTER.title} />
                        <p className="to">
                            {LETTER.to}
                            <br />
                            {LETTER.toDefault}
                            <br />
                            {LETTER.place}
                        </p>
                        <p>{LETTER.greeting}</p>
                        {LETTER.paras.map((t) => (
                            <p key={t}>{rich(t)}</p>
                        ))}
                        <p>{LETTER.closing}</p>
                        <p className="sig">
                            <b>{c.name}</b>
                            <span>Exa Commerce</span>
                            <span>WhatsApp {waText}</span>
                        </p>
                    </div>
                </Sec>

                {/* Ringkasan */}
                <Sec tone="mist" id="ringkasan">
                    <Head title={SUMMARY.title} />
                    <Defs items={SUMMARY.cards} />
                    <div className="cx-next">
                        <p>{SUMMARY.next.replace("{sales}", c.name)}</p>
                        <WaBtn message={WA.summary} cta="summary" number={wa}>
                            Kirim “WEBSITE”
                        </WaBtn>
                    </div>
                </Sec>

                <Sec tone="white" id="tantangan">
                    <Head no="01" title={CHALLENGE.title} lead={CHALLENGE.lead} />
                    <Defs items={CHALLENGE.items} />
                    <Say>{CHALLENGE.answer}</Say>
                </Sec>

                <Sec tone="mist" id="isi-paket">
                    <Head no="02" title={INCLUDED.title} />
                    <Defs items={INCLUDED.items} />
                    <Say>{INCLUDED.foot}</Say>
                </Sec>

                <Sec tone="white" id="permintaan-harga">
                    <Head no="03" title={LEADS.title} lead={LEADS.lead} />
                    <Shot src={LEADS.img} alt={LEADS.imgAlt} className="framed" />
                    <Feats items={LEADS.items} />
                </Sec>

                <Sec tone="mist" id="tampilan">
                    <Head no="04" title={RESPONSIVE.title} lead={RESPONSIVE.lead} />
                    <Shot src={RESPONSIVE.img} alt={RESPONSIVE.imgAlt} className="framed" />
                    <p className="cx-note">{rich(RESPONSIVE.lang)}</p>
                </Sec>

                <Sec tone="white" id="sektor">
                    <Head no="05" title={SECTORS.title} lead={SECTORS.lead} />
                    <div className="cx-table">
                        <table>
                            <thead>
                                <tr>
                                    {SECTORS.cols.map((c) => (
                                        <th key={c} scope="col">
                                            {c}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {SECTORS.rows.map((r) => (
                                    <tr key={r[0]}>
                                        <th scope="row">{r[0]}</th>
                                        <td data-label={SECTORS.cols[1]}>{r[1]}</td>
                                        <td data-label={SECTORS.cols[2]}>{r[2]}</td>
                                        <td data-label={SECTORS.cols[3]} className="how">
                                            {r[3]}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="cx-note">{rich(SECTORS.foot)}</p>
                </Sec>

                <Sec tone="mist" id="toko-online">
                    <Head no="06" title={SHOP.title} lead={SHOP.lead} />
                    <Shot src={SHOP.img} alt={SHOP.imgAlt} className="framed" />
                    <Feats items={SHOP.items} cols={4} />
                    <p className="cx-note">{rich(SHOP.foot)}</p>
                </Sec>

                <Sec tone="white" id="portofolio">
                    <Head no="07" title={PORTFOLIO.title} />
                    <div className="cx-featured">
                        <Shot src={PORTFOLIO.featured.img} alt={PORTFOLIO.featured.imgAlt} className="framed" />
                        <div>
                            <b>{PORTFOLIO.featured.name}</b>
                            <p>{PORTFOLIO.featured.d}</p>
                            <a href={`https://${PORTFOLIO.featured.domain}`} target="_blank" rel="noopener" className="cx-link">
                                {PORTFOLIO.featured.domain}
                            </a>
                        </div>
                    </div>
                    <ClientList items={otherClients} />
                </Sec>

                <Sec tone="mist" id="templat">
                    <Head no="08" title={TPL.title} lead={TPL.lead} />
                    <Templates items={TEMPLATES} note={TEMPLATE_NOTE} more />
                    <p className="cx-note">{TPL.callout}</p>
                </Sec>

                <Sec tone="white" id="proses">
                    <Head no="09" title={PROCESS.title} lead={PROCESS.lead} />
                    <Steps steps={PROCESS.steps} />
                    <Needs title={PROCESS.needsTitle} items={PROCESS.needs} />
                    <p className="cx-note">{PROCESS.after}</p>
                </Sec>

                <Sec tone="mist" id="investasi">
                    <Head no="10" title={INVEST.title} lead={INVEST.lead} />
                    <div className="cx-invest">
                        <PriceCard
                            label={`${INVEST.cardTitle}, ${PRICE.first.toLowerCase()}`}
                            amount={PRICE.amount}
                            note={PRICE.perDay}
                            renewalLabel={PRICE.renewalLabel}
                            renewal={PRICE.renewal}
                            renewalNote={PRICE.renewalNote}
                        >
                            <WaBtn message={WA.price} cta="price" number={wa}>
                                Ambil paket ini
                            </WaBtn>
                        </PriceCard>
                        <div className="cx-box">
                            <b>{INVEST.includedLabel}</b>
                            <Checks items={INVEST.included} cols={1} />
                        </div>
                    </div>
                    <p className="cx-note">{INVEST.foot}</p>
                </Sec>

                <Sec tone="white" id="ketentuan">
                    <Head no="11" title={TERMS.title} />
                    <ol className="cx-terms">
                        {TERMS.items.map((t, i) => (
                            <li key={t.t}>
                                <span className="n">{i + 1}</span>
                                <p>
                                    <b>{t.t}.</b> {t.d}
                                </p>
                            </li>
                        ))}
                    </ol>
                </Sec>

                <Sec tone="mist" id="faq">
                    <Head no="12" title={FAQ_HEAD.title} />
                    <FaqGrid items={FAQ} />
                </Sec>

                <Sec tone="white" className="cx-final">
                    <div className="cx-cta">
                        <Head title={FINAL.title} lead={FINAL.lead} />
                        <Contact label={c.isSales ? "Sales Anda" : "Hubungi langsung"} name={c.name} phone={waText}>
                            <WaBtn message={WA.final} cta="final" number={wa}>
                                Chat sekarang
                            </WaBtn>
                        </Contact>
                    </div>
                </Sec>

                <Sec tone="white" id="persetujuan">
                    <Head no="13" title={APPROVAL.title} />
                    <p className="cx-pkg">{rich(APPROVAL.pkg)}</p>
                    <div className="cx-sign">
                        <div>
                            <b>{APPROVAL.client}</b>
                            <dl>
                                <dt>{APPROVAL.fields.name}</dt>
                                <dd />
                                <dt>{APPROVAL.fields.role}</dt>
                                <dd />
                                <dt>{APPROVAL.fields.company}</dt>
                                <dd />
                                <dt>{APPROVAL.fields.date}</dt>
                                <dd />
                            </dl>
                            <small>{APPROVAL.fields.sign}</small>
                            <span className="pad" />
                        </div>
                        <div>
                            <b>{APPROVAL.us}</b>
                            <dl>
                                <dt>{APPROVAL.fields.name}</dt>
                                <dd>{c.isSales ? c.name : null}</dd>
                                <dt>{APPROVAL.fields.role}</dt>
                                <dd />
                                <dt>{APPROVAL.fields.contact}</dt>
                                <dd>{waText}</dd>
                                <dt>{APPROVAL.fields.date}</dt>
                                <dd />
                            </dl>
                            <small>{APPROVAL.fields.sign}</small>
                            <span className="pad" />
                        </div>
                    </div>
                    <PrintButton>{APPROVAL.print}</PrintButton>
                </Sec>
            </main>

            <Sticky title={c.name} sub={c.isSales ? "Sales Exa Commerce Anda" : "Konsultasi gratis"} label="Chat WhatsApp" message={WA.final} number={wa} />
        </div>
    );
}
