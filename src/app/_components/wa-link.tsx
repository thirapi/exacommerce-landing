import type { ReactNode } from "react";
import { waHref } from "../_lib/whatsapp";

/**
 * Tautan WhatsApp dengan pesan terisi. `cta` menandai posisi tombol untuk tracking
 * (dibaca Tracker lewat data-cta).
 */
export function WaLink({
    message,
    cta,
    className,
    icon = false,
    number,
    children,
}: {
    message: string;
    /** Nomor tujuan (62…). Default: WhatsApp kantor. Dipakai proposal untuk nomor sales. */
    number?: string;
    cta: string;
    className?: string;
    icon?: boolean;
    children: ReactNode;
}) {
    return (
        <a className={className} href={waHref(message, number)} target="_blank" rel="noopener" data-cta={cta}>
            {icon && <WaIcon />}
            {children}
        </a>
    );
}

export function WaIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.1c-.24.68-1.4 1.3-1.93 1.35-.5.05-1.12.2-3.78-.82-3.18-1.25-5.2-4.5-5.36-4.71-.16-.21-1.28-1.7-1.28-3.25 0-1.54.81-2.3 1.1-2.61.28-.31.62-.39.82-.39h.59c.19 0 .45-.07.7.53.24.6.83 2.07.9 2.22.07.15.12.33.02.53-.1.21-.15.33-.3.51-.15.18-.31.4-.45.54-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.07.13.07.73-.17 1.41z" />
        </svg>
    );
}
