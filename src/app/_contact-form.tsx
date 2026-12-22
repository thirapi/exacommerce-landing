"use client";

import { useState, type FormEvent } from "react";
import { waHref } from "./_lib/whatsapp";

// Formulir kontak (padanan "Submit Inquiry" Expatify) tanpa server: isian disusun jadi pesan WhatsApp,
// lalu wa.me dibuka di tab baru. Tidak ada data yang dikirim ke atau disimpan oleh situs ini.

type Copy = {
    title: string;
    name: string;
    business: string;
    sector: string;
    sectorHint: string;
    need: string;
    needs: string[];
    domain: string;
    domains: string[];
    message: string;
    messageHint: string;
    submit: string;
    note: string;
    required: string;
};

export function ContactForm({ copy, number }: { copy: Copy; number: string }) {
    const [sent, setSent] = useState(false);

    function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const v = (k: string) => String(f.get(k) ?? "").trim();
        const lines = ["Halo Exa Commerce, saya mau konsultasi website & toko online.", "", `Nama: ${v("name")}`, `Usaha: ${v("business")}`];
        if (v("sector")) lines.push(`Bidang usaha: ${v("sector")}`);
        lines.push(`Kebutuhan: ${v("need")}`, `Sudah punya domain: ${v("domain")}`);
        if (v("message")) lines.push("", v("message"));
        const text = lines.join("\n");
        window.open(waHref(text, number), "_blank", "noopener");
        setSent(true);
    }

    return (
        <form className="ec-form" onSubmit={onSubmit} data-cta="contact-form">
            <h2>{copy.title}</h2>
            <div className="row2">
                <label>
                    <span>
                        {copy.name} <i aria-hidden="true">*</i>
                    </span>
                    <input name="name" required autoComplete="name" />
                </label>
                <label>
                    <span>
                        {copy.business} <i aria-hidden="true">*</i>
                    </span>
                    <input name="business" required autoComplete="organization" />
                </label>
            </div>
            <label>
                <span>{copy.sector}</span>
                <input name="sector" placeholder={copy.sectorHint} />
            </label>
            <fieldset>
                <legend>
                    {copy.need} <i aria-hidden="true">*</i>
                </legend>
                <div className="chips">
                    {copy.needs.map((n, i) => (
                        <label key={n} className="chip">
                            <input type="radio" name="need" value={n} defaultChecked={i === 0} required />
                            <span>{n}</span>
                        </label>
                    ))}
                </div>
            </fieldset>
            <fieldset>
                <legend>{copy.domain}</legend>
                <div className="chips">
                    {copy.domains.map((n, i) => (
                        <label key={n} className="chip">
                            <input type="radio" name="domain" value={n} defaultChecked={i === 0} />
                            <span>{n}</span>
                        </label>
                    ))}
                </div>
            </fieldset>
            <label>
                <span>{copy.message}</span>
                <textarea name="message" rows={4} placeholder={copy.messageHint} />
            </label>
            <button type="submit" className="ec-btn" data-cta="contact-submit">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        fill="currentColor"
                        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.53-3.93-4.67-4.11-.13-.18-1.12-1.49-1.12-2.84s.71-2.01.96-2.29c.25-.27.55-.34.73-.34h.52c.17 0 .4-.06.62.47.24.56.8 1.93.87 2.07.07.14.12.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.12.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.6.75 1.87.89.27.14.45.2.52.32.07.11.07.66-.17 1.33Z"
                    />
                </svg>
                {copy.submit}
            </button>
            <p className="fine" aria-live="polite">
                {sent ? "WhatsApp sudah dibuka di tab baru. Tekan kirim di WhatsApp untuk mengirim pesannya." : copy.note}
            </p>
        </form>
    );
}
