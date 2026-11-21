import Image from "next/image";
import { ReelMark } from "./ig";

// Isi paket Exa Media digambar sebagai potongan konten sungguhan: thumbnail feed 3:4, thumbnail Reels 9:16,
// deretan lingkaran Story, bingkai video utama 16:9. Dekoratif (aria-hidden); angka dan labelnya ditulis di sebelahnya.

export type Shape = "feed" | "reel" | "story" | "wide" | "short";
export type ShapePhoto = { src: string; alt: string };

/** `photos` dipakai bergiliran; `offset` menggeser urutan supaya tiap baris tidak mengulang foto yang sama. */
export function CountShapes({ shape, n, photos, offset = 0 }: { shape: Shape; n: number; photos: ShapePhoto[]; offset?: number }) {
    const reel = shape === "reel" || shape === "short";
    const sizes = shape === "wide" ? "(min-width: 960px) 300px, 80vw" : shape === "story" ? "40px" : "72px";
    return (
        <span className={`shapes s-${shape}`} aria-hidden="true">
            {Array.from({ length: n }, (_, i) => {
                const p = photos.length ? photos[(i + offset) % photos.length] : undefined;
                return (
                    <i key={i}>
                        {p && <Image src={p.src} alt="" fill sizes={sizes} />}
                        {reel && <ReelMark />}
                    </i>
                );
            })}
        </span>
    );
}
