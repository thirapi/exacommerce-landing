import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Image Docker kecil untuk Railway (lihat Dockerfile).
    output: "standalone",
    poweredByHeader: false,
};

export default nextConfig;
