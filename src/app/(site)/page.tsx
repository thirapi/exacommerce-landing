import type { Metadata } from "next";
import Link from "next/link";
import { CLOSE, CONTACT_PAGE, COCO_CASE, HOME, LP_HERO, LP_TEMPLATES, META, PLATFORM, SHOWCASE, SITES, TEMPLATE_NOTE, TPL, WA } from "../_content";
import { ExaCommerceMark, ExantaraLogo, Head, HeroStage, Platform, Showcase, SitesRail, Templates, WaBtn } from "../_landing";
import { Arrow, CtaBand, RowHead, Tiles } from "../_site";
import { kern, rich } from "../_lib/rich";
import { formatWhatsapp, WA_NUMBER } from "../_lib/whatsapp";
import { pageMetadata, platformUrl } from "../_lib/env";
import { HomeJsonLd } from "../_lib/jsonld";

// Beranda (pola expatify.co.id): hero → posisi platform → situs klien terbaru → studi kasus → pintu masuk
// ke halaman lain → contoh desain → ajakan "kebutuhan lain". Harga & tanya jawab lengkap ada di halamannya sendiri.

const wa = WA_NUMBER;

export const metadata: Metadata = {
    ...pageMetadata({ path: "/", title: META.title, description: META.description }),
    title: { absolute: META.title },
};

export default function ExaCommerceHome() {
    return (
        <>
            <HomeJsonLd />
            <section className="ec-hero" data-hero>
                <div className="ec-wrap grid">
                    <div className="copy">
                        <h1>{kern(LP_HERO.title)}</h1>
                        <p className="lead">{rich(LP_HERO.lead)}</p>
                        <p className="price">
                            {/* Harga lama + harga baru tidak boleh terpisah baris (lihat .nw). */}
                            <span className="nw">
                                <del>{LP_HERO.priceWas}</del> <b>{LP_HERO.price}</b>
                            </span>{" "}
                            {rich(LP_HERO.priceNote)}
                        </p>
                        <div className="acts">
                            <WaBtn message={WA.hero} cta="hero" number={wa}>
                                {LP_HERO.cta}
                            </WaBtn>
                            <Link className="ec-link" href="/harga">
                                {HOME.packageLink}
                            </Link>
                        </div>
                    </div>
                    <HeroStage img={LP_HERO.img} alt={LP_HERO.imgAlt} cards={LP_HERO.cards} mark={<ExantaraLogo />} markLabel={LP_HERO.platformLabel} note={LP_HERO.note} />
                    <ul className="checks">
                        {LP_HERO.points.map((p) => (
                            <li key={p}>{p}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="ec-sec">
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

            <section className="ec-sec ec-sites">
                <div className="ec-wrap">
                    <RowHead title={SITES.title} lead={SITES.lead} link={{ href: "/situs-klien", label: HOME.sitesLink }} />
                </div>
                <SitesRail items={SITES.items} />
            </section>

            <section className="ec-sec">
                <div className="ec-wrap">
                    <Head title={SHOWCASE.title} lead={rich(SHOWCASE.lead)} />
                    <Showcase steps={SHOWCASE.steps} />
                    <p className="ec-center">
                        <Link className="ec-more" href={`/studi-kasus/${COCO_CASE.slug}`}>
                            {HOME.caseLink}
                            <Arrow />
                        </Link>
                    </p>
                </div>
            </section>

            <section className="ec-sec">
                <div className="ec-wrap">
                    <Head title={HOME.tilesTitle} lead={HOME.tilesLead} />
                    <Tiles items={HOME.tiles} />
                </div>
            </section>

            <section className="ec-sec">
                <div className="ec-wrap">
                    <Head title={TPL.title} lead={TPL.lead} />
                    <Templates items={LP_TEMPLATES} note={TEMPLATE_NOTE} />
                </div>
            </section>

            <CtaBand
                title={HOME.other.title}
                lead={HOME.other.lead}
                wa={wa}
                waMessage={WA.hero}
                waLabel={CLOSE.cta}
                contactLabel={CLOSE.contactLabel}
                team={CONTACT_PAGE.team}
                number={wa}
                numberLabel={formatWhatsapp(wa)}
                peek={SITES.items[1]}
                secondary={{ href: "/kontak", label: HOME.other.cta }}
            />
        </>
    );
}
