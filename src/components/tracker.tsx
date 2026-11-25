"use client";

import { useEffect } from "react";

/**
 * Tracking PostHog untuk satu landing: event `<prefix>_view` saat halaman dibuka dan
 * `<prefix>_wa_click` saat tombol WhatsApp (elemen dengan data-cta) diklik.
 * Properti sama dengan landing exa-commerce lama di exantara-saas supaya dashboard tetap nyambung.
 * Tanpa NEXT_PUBLIC_POSTHOG_KEY komponen ini tidak melakukan apa-apa.
 */
export function Tracker({ event, variant = "public", salesCode = null }: { event: string; variant?: string; salesCode?: string | null }) {
    useEffect(() => {
        const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
        if (!key) return;

        let cancelled = false;
        let onClick: ((e: MouseEvent) => void) | undefined;

        // Dimuat terpisah supaya posthog-js tidak memperlambat tampilan pertama.
        import("posthog-js").then(({ default: posthog }) => {
            if (cancelled) return;
            posthog.init(key, {
                api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
                capture_pageview: false,
            });
            const base = { sales_code: salesCode, variant, lang: "id" };
            posthog.capture(`${event}_view`, base);

            onClick = (e) => {
                const el = (e.target as Element | null)?.closest<HTMLElement>("[data-cta]");
                if (el) posthog.capture(`${event}_wa_click`, { ...base, cta: el.dataset.cta });
            };
            document.addEventListener("click", onClick);
        });

        return () => {
            cancelled = true;
            if (onClick) document.removeEventListener("click", onClick);
        };
    }, [event, variant, salesCode]);

    return null;
}
