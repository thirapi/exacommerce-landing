import { Proposal, proposalMetadata } from "../_proposal";

// /penawaran/KODE: proposal dengan kontak sales pemilik kode referral (exantara-backend GET /v1/sales/referral/:code).
// Kode salah / sales nonaktif → proposal umum (kontak Tim Exantara), bukan 404.
export const metadata = proposalMetadata;

export default async function PenawaranSalesPage({ params }: { params: Promise<{ kode: string }> }) {
    const { kode } = await params;
    return <Proposal code={decodeURIComponent(kode)} />;
}
