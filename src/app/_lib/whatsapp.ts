// Nomor WhatsApp kantor Exantara (sama dengan SALES_REFERRAL_FALLBACK_WHATSAPP di exantara-saas).
export const WA_NUMBER = "6282337123533";

/** Tautan wa.me dengan pesan yang sudah terisi. */
export function waHref(message: string, number: string = WA_NUMBER): string {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** "6282337123533" → "+62 823-3712-3533"; nomor non-62 dikembalikan dengan "+". */
export function formatWhatsapp(number: string = WA_NUMBER): string {
    if (!/^62\d{9,12}$/.test(number)) return `+${number}`;
    const local = number.slice(2);
    return `+62 ${local.slice(0, 3)}-${local.slice(3, 7)}-${local.slice(7)}`;
}
