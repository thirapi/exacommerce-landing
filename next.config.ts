import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Image Docker kecil untuk Railway (lihat Dockerfile).
    output: "standalone",
    poweredByHeader: false,
    // 90 untuk screenshot ExaPOS (teks kecil buram di kualitas 75); foto biasa tetap 75 (bawaan).
    images: { qualities: [75, 90] },
};

export default nextConfig;
