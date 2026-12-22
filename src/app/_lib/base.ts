// GitHub Pages menyajikan situs di subfolder (https://thirapi.github.io/exacommerce-landing/).
// next.config.ts mengisi NEXT_PUBLIC_BASE_PATH; jalur manual (ikon, gambar OG) perlu awalan ini.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SITE_URL = "https://thirapi.github.io";
