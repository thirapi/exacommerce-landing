import { Proposal, proposalMetadata } from "./_proposal";

// /penawaran: proposal umum (kontak Tim Exantara). Link lama /penawaran?ref=KODE tetap diterima;
// link baru dari Sales Console: /penawaran/KODE (lihat [kode]/page.tsx).
export const metadata = proposalMetadata;

export default async function PenawaranPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
    const { ref } = await searchParams;
    return <Proposal code={typeof ref === "string" ? ref : null} />;
}
