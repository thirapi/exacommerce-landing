// Data proposal = hanya yang disediakan fitur sales exantara-backend. Tidak ada data per proposal
// (perusahaan, penerima, tanggal terbit, masa berlaku) karena backend tidak menyimpannya.
// Panduan pindah ke exantara-app: docs/exacommerce/04-integrasi-exantara-app.md.

import { WA_NUMBER } from "@/lib/whatsapp";
import { SALES } from "../_content";

/** Sama persis dengan exantara-backend domain.SalesReferralProfile (GET /v1/sales/referral/:code). */
export type SalesReferralProfile = {
    referral_code: string;
    name: string | null;
    email: string | null;
    /** Dinormalisasi backend ke 62xxxxxxxx; null = belum diisi. */
    phone: string | null;
    image: string | null;
};

/** Kontak yang tampil di proposal: sales pemilik kode, atau Tim Exantara bila kode tidak valid / data kosong. */
export type ProposalContact = { name: string; whatsapp: string; isSales: boolean };

export type Proposal = {
    /** Kode referral yang valid (dari backend), untuk tracking. null = proposal umum. */
    referralCode: string | null;
    contact: ProposalContact;
};

const TEAM: ProposalContact = { name: "Tim Exantara", whatsapp: WA_NUMBER, isSales: false };

/**
 * Pratinjau di repo ini: `?ref=CONTOH` menampilkan sales contoh; tanpa ref / kode lain = proposal umum.
 * Di exantara-app: ganti dengan panggilan server-side ke GET /v1/sales/referral/:code (butuh x-api-key,
 * jangan dari browser). 404 (kode tidak ada / sales nonaktif) → null.
 */
async function findReferral(code: string): Promise<SalesReferralProfile | null> {
    if (code.toUpperCase() !== "CONTOH") return null;
    return { referral_code: "CONTOH", name: SALES.name, email: null, phone: SALES.whatsapp, image: null };
}

export async function getProposal(ref: string | null): Promise<Proposal> {
    const code = ref?.trim();
    const sales = code ? await findReferral(code) : null;
    if (!sales) return { referralCode: null, contact: TEAM };
    return {
        referralCode: sales.referral_code,
        // HP sales boleh kosong di backend → WhatsApp jatuh ke nomor tim, nama sales tetap tampil.
        contact: { name: sales.name?.trim() || TEAM.name, whatsapp: sales.phone || TEAM.whatsapp, isSales: true },
    };
}
