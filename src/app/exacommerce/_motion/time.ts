/** Waktu WIB → jam kota pembeli (CET = WIB − 6, November). "09.10" → "03.10". Ilustrasi zona waktu. */
export function awayTime(wib: string): string {
    const [h, m] = wib.split(".").map(Number);
    return `${String((h + 18) % 24).padStart(2, "0")}.${String(m).padStart(2, "0")}`;
}
