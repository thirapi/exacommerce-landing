# Product

<!-- impeccable:product-schema 1 -->

Scope: this record covers **Exa Commerce** (landing katalog di `src/app/exacommerce`, domain exacommerce.exantara.com). ExaPOS and Exa Media share this repo but are separate products, not yet recorded here.

## Platform

web

## Users

Primary buyer: owners and decision-makers of Indonesian **producers and exporters** (komoditas, kelapa/arang, furnitur jati, budidaya, dan sejenisnya) who sell to larger buyers or buyers abroad. They need to look credible to a buyer who has never met them, show products in Indonesian and English, and receive requests for quotation, without having an in-house web team. They usually arrive via WhatsApp/sales outreach and decide after a conversation with Exantara's sales.

## Product Purpose

Exa Commerce is a done-for-you website + online store service by Exantara. Exantara builds the site; the client only receives orders and inquiries. Success: the client's site goes live in about three weeks and becomes a credible storefront that brings buyer inquiries (WhatsApp, permintaan penawaran, toko).

## Positioning

One yearly package that includes everything a producer needs to sell online: design to brand, domain .com, hosting, security, maintenance, catalog, store with cart, bank transfer & QRIS, automatic shipping cost, request-for-quote, WhatsApp button, Indonesian & English, SEO & Search Console, no-code editor, visitor dashboard, content input and training. Built by a team, not a DIY builder; editable by the client afterwards.

## Operating Context

- Sales happen through WhatsApp (catalog contact: Syahrul Hanafi). The final CTA asks visitors to send "WEBSITE" to WhatsApp for a free design recommendation.
- A printed/PDF **Katalog & Proposal Penawaran 2026** exists; the proposal page lives at `/exacommerce/penawaran` (out of scope for the current redesign).
- Delivery process: Minggu 1 rapat awal + materi, Minggu 2 pembangunan, Minggu 3 peluncuran. Client provides logo & brand material, product list/prices/photos, one person in charge, 2 hours of training.

## Capabilities and Constraints

- Price: **Rp2.999.999** first year (shown per day: kurang dari Rp9 ribu per hari, never per month); renewal follows the app's Pro plan price (auto invoice H-7), never a fixed number. No hidden costs.
- Content facts (price, inclusions, steps, needs, clients, FAQ) must match the 2026 PDF catalog. **Visual presentation is free to change**; the PDF does not bind the look.
- Copy lives in `src/app/exacommerce/_content.ts`; Bahasa Indonesia, formal "Anda".
- Next.js 16, static pages, plain CSS (no Tailwind/shadcn). PostHog events `exa_commerce_*` with `data-cta` per button must keep working.

## Brand Commitments

- Part of the Exantara family (alongside ExaPOS and Exa Media).
- Name written "Exa Commerce".

## Evidence on Hand

- Real client sites: Coco Katapiang (cocokatapiang.com), Hancoco, SPJ Teak Furniture (Kediri), Kokitopia, Java Management. Screenshots in `public/assets/exacommerce/` (coco, jm, hero, shop, rfq, responsive, editor, mobile, dashboard, included).
- Real dashboard capture from Coco Katapiang, 10–16 November 2026.
- Four templates (Kopitera, Nexus, Silk & Stone, Haven) use **fictional brands**, must be labelled as such.
- **No testimonials, no customer counts, no conversion numbers.** Do not invent testimonials, numbers, or scarcity.

## Product Principles

1. Prove with real client sites, not claims: the buyer can visit them.
2. Everything included, stated plainly: price and inclusions are the reassurance.
3. Speak to producers who sell to discerning buyers, including abroad.
4. WhatsApp is the conversion path; every CTA leads to a human conversation.
