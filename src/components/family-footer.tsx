import { PRODUCTS, type ProductKey } from "@/lib/products";

/** Footer bersama: nama produk aktif + exantara.com. Link ke produk lain sengaja tidak ditampilkan. */
export function FamilyFooter({ current, className }: { current: ProductKey; className?: string }) {
    return (
        <footer className={className}>
            <div className="in">
                <span>
                    <b>{PRODUCTS[current].name}</b> by Exantara, exantara.com
                </span>
            </div>
        </footer>
    );
}
