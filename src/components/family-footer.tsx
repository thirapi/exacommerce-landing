import { PRODUCT_LIST, productHref, type ProductKey } from "@/lib/products";

/** Footer bersama: nama produk aktif + tautan ke dua produk Exantara lainnya. */
export function FamilyFooter({ current, className }: { current: ProductKey; className?: string }) {
    const name = PRODUCT_LIST.find((p) => p.key === current)?.name;
    return (
        <footer className={className}>
            <div className="in">
                <span>
                    <b>{name}</b> by Exantara, exantara.com
                </span>
                <nav aria-label="Produk Exantara">
                    {PRODUCT_LIST.map((p) => (
                        <a key={p.key} href={productHref(p.key)} aria-current={p.key === current ? "page" : undefined}>
                            {p.name}
                        </a>
                    ))}
                </nav>
            </div>
        </footer>
    );
}
