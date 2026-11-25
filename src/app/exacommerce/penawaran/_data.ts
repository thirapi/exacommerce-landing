// Data yang berbeda per proposal. Nanti diisi sistem referral (ref → sales + calon klien), dikerjakan terpisah.
// Sekarang getProposal() selalu mengembalikan contoh supaya tampilannya bisa ditinjau.

import { SALES } from "../_content";

export type Sales = {
    name: string;
    /** Nomor WhatsApp format 62… (tanpa +). */
    whatsapp: string;
};

export type Proposal = {
    ref: string | null;
    /** "Disiapkan untuk": nama perusahaan calon klien. null = baris kosong untuk diisi tangan. */
    company: string | null;
    /** Penerima surat pengantar, mis. "Bapak Andi Saputra". null = "Pimpinan ____". */
    recipient: string | null;
    issuedAt: Date;
    /** Penawaran berlaku 14 hari (S&K nomor 16). */
    validUntil: Date;
    sales: Sales;
};

const VALID_DAYS = 14;

const SAMPLE_SALES: Sales = SALES;

export async function getProposal(ref: string | null): Promise<Proposal> {
    // TODO(referral): cari ref di sistem referral; ref tidak dikenal → notFound() atau proposal umum.
    const issuedAt = new Date();
    return {
        ref,
        company: null,
        recipient: null,
        issuedAt,
        validUntil: new Date(issuedAt.getTime() + VALID_DAYS * 86_400_000),
        sales: SAMPLE_SALES,
    };
}

/** "23 November 2026" (zona waktu Jakarta). */
export function formatDate(d: Date): string {
    return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(d);
}

/** "Syahrul Hanafi" → "SH" */
export function initials(name: string): string {
    return name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]!.toUpperCase())
        .join("");
}
