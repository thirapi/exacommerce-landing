import type { ReactNode } from "react";

// Struk printer thermal (ExaPOS): kertas putih, huruf monospace, garis putus-putus, tepi bawah bergerigi.
// Gaya di styles/exapos.css (.rc).

export type ReceiptRow =
    | { kind: "line"; left: ReactNode; right?: ReactNode; sub?: ReactNode }
    | { kind: "rule" }
    | { kind: "total"; left: ReactNode; right: ReactNode }
    | { kind: "center"; text: ReactNode };

export function Receipt({ head, sub, rows, label, className }: { head: string; sub?: string; rows: ReceiptRow[]; label: string; className?: string }) {
    return (
        <figure className={className ? `rc ${className}` : "rc"} aria-label={label}>
            <div className="rc-paper">
                <p className="rc-head">{head}</p>
                {sub && <p className="rc-sub">{sub}</p>}
                {rows.map((r, i) => {
                    if (r.kind === "rule") return <hr key={i} />;
                    if (r.kind === "center")
                        return (
                            <p key={i} className="rc-center">
                                {r.text}
                            </p>
                        );
                    if (r.kind === "total")
                        return (
                            <p key={i} className="rc-row rc-total">
                                <span>{r.left}</span>
                                <span>{r.right}</span>
                            </p>
                        );
                    return (
                        <div key={i} className="rc-line">
                            <p className="rc-row">
                                <span>{r.left}</span>
                                {r.right != null && <span>{r.right}</span>}
                            </p>
                            {r.sub && <p className="rc-row rc-row-sub">{r.sub}</p>}
                        </div>
                    );
                })}
            </div>
        </figure>
    );
}
