"use client";

/** Tombol cetak: browser membuka dialog cetak, klien bisa "Simpan sebagai PDF". */
export function PrintButton({ children }: { children: React.ReactNode }) {
    return (
        <button type="button" className="cx-btn ghost cx-print" onClick={() => window.print()}>
            {children}
        </button>
    );
}
