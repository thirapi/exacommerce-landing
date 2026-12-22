import type { NextConfig } from "next";

// GITHUB_PAGES=true: situs dibangun jadi file statis (folder out/) untuk GitHub Pages di
// https://thirapi.github.io/exacommerce-landing/. Tanpa variabel itu, build biasa (npm run dev / build lokal).
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/exacommerce-landing" : "";

const nextConfig: NextConfig = {
    poweredByHeader: false,
    env: { NEXT_PUBLIC_BASE_PATH: basePath },
    ...(isPages
        ? {
              output: "export",
              basePath,
              trailingSlash: true,
              // GitHub Pages tidak punya server pengolah gambar: file asli (tangkapan 2-3x) dikirim apa adanya, tetap tajam.
              images: { unoptimized: true, qualities: [75, 90] },
          }
        : {
              // 90 untuk screenshot UI berteks (teks kecil buram di kualitas 75).
              images: { qualities: [75, 90] },
          }),
};

export default nextConfig;
