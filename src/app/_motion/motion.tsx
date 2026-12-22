"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Semua gerak landing Exa Commerce. Pola Fashora: satu sekuens masuk di hero, sisanya statis (plus status: studi kasus, bar, carousel HP).
// - GSAP + ScrollTrigger dimuat dinamis, jadi tidak masuk bundle awal dan tidak ikut ke ExaPOS/Exa Media.
// - HTML statis sudah lengkap tanpa JS; komponen ini hanya menambah gerak dan status.
// - gsap.matchMedia memisahkan desktop / HP / reduced motion dan membersihkan semuanya saat unmount.

const DESK = "(min-width: 960px)";
const MOTION = "(prefers-reduced-motion: no-preference)";

export function Motion({ rootId }: { rootId: string }) {
    // Dipasang di layout situs (multi halaman): semua pengikat dibuat ulang setiap kali pindah halaman.
    const pathname = usePathname();
    useEffect(() => {
        const root = document.getElementById(rootId);
        if (!root) return;
        let cleanup = () => {};
        let cancelled = false;
        const stopCarousel = carousel(root);

        (async () => {
            const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
            if (cancelled) return;
            gsap.registerPlugin(ScrollTrigger);
            ScrollTrigger.config({ ignoreMobileResize: true });

            const mm = gsap.matchMedia(root);

            /* Bar bawah HP: sembunyi selama kepala halaman masih terlihat (status, bukan animasi). Berlaku di semua halaman:
               beranda memakai hero ([data-hero]), halaman lain kepala halaman (.ec-page-hero). Halaman yang sudah punya
               ajakan WhatsApp sendiri sepanjang layar (formulir /kontak, [data-no-sticky]) tidak menampilkan bar sama sekali. */
            const sticky = root.querySelector<HTMLElement>("[data-sticky]");
            const hero = root.querySelector<HTMLElement>("[data-hero], .ec-page-hero");
            const noSticky = !!root.querySelector("[data-no-sticky]");
            // IntersectionObserver, bukan ScrollTrigger: trigger ini tidak lepas di mode reduced motion sehingga bar tak pernah muncul.
            // Area pengamatan = 70% bawah layar; bar sembunyi selama bagian bawah kepala halaman masih di bawah 30% tinggi layar.
            let io: IntersectionObserver | undefined;
            if (sticky && noSticky) {
                sticky.classList.add("hide");
            } else if (sticky && hero) {
                sticky.classList.add("hide");
                io = new IntersectionObserver(([e]) => sticky.classList.toggle("hide", e.isIntersecting), { rootMargin: "-30% 0px 0px 0px" });
                io.observe(hero);
            }

            /* Bar atas: garis & bayangan tipis setelah halaman digulir (status, bukan animasi). */
            const top = root.querySelector<HTMLElement>("[data-top]");
            const onScroll = () => top?.classList.toggle("scrolled", window.scrollY > 8);
            onScroll();
            window.addEventListener("scroll", onScroll, { passive: true });

            /* Etalase Bekerja (desktop): langkah aktif mengganti gambar. Status, jadi juga jalan di reduced motion. */
            mm.add(DESK, () => {
                const show = root.querySelector<HTMLElement>("[data-showcase]");
                if (!show) return;
                const steps = Array.from(show.querySelectorAll<HTMLElement>("[data-step]"));
                const frames = Array.from(show.querySelectorAll<HTMLElement>("[data-frame]"));
                const set = (i: number) => {
                    steps.forEach((s, k) => {
                        s.classList.toggle("on", k === i);
                        s.classList.toggle("past", k < i);
                    });
                    frames.forEach((f, k) => f.classList.toggle("on", k === i));
                };
                steps.forEach((s, i) =>
                    ScrollTrigger.create({ trigger: s, start: "top 60%", end: "bottom 60%", onToggle: (self) => self.isActive && set(i) }),
                );
                /* Garis utuh: isian biru memanjang dari nomor pertama sampai nomor terakhir, sejalan dengan scroll.
                   Mulai & selesai di titik yang sama dengan pergantian langkah (nomor melewati 60% tinggi layar). */
                const rail = show.querySelector<HTMLElement>(".rail");
                const fill = show.querySelector<HTMLElement>("[data-rail-fill]");
                const fillTween = rail && fill ? gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: rail, start: "top 60%", end: "bottom 60%", scrub: true } }) : null;
                return () => {
                    fillTween?.scrollTrigger?.kill();
                    fillTween?.kill();
                    set(0);
                };
            });

            /* Satu momen gerak (pola Fashora): hero masuk berurutan saat halaman dibuka. Bagian bawah statis. */
            mm.add(MOTION, () => {
                // Hanya beranda yang punya hero; halaman lain tidak dianimasikan (pola Fashora: satu momen gerak).
                if (!root.querySelector("[data-hero]")) {
                    root.classList.add("js-motion");
                    return () => root.classList.remove("js-motion");
                }
                const h1 = root.querySelector<HTMLElement>("[data-hero] h1");
                const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
                tl.from("[data-top]", { y: -24, opacity: 0, duration: 0.8 }, 0);
                if (h1) tl.from(h1, { y: 28, opacity: 0, filter: "blur(8px)", duration: 1 }, 0.1);
                tl.from("[data-hero] .lead, [data-hero] .price, [data-hero] .copy > .ec-btn", { y: 18, opacity: 0, duration: 0.9, stagger: 0.07 }, 0.3);
                tl.from("[data-hero] .disc", { scale: 0.86, opacity: 0, duration: 1.4 }, 0.2);
                tl.from("[data-hero] .badge", { scale: 0.6, opacity: 0, duration: 1, ease: "back.out(1.6)" }, 0.6);
                tl.from("[data-hero] .screen", { y: 48, opacity: 0, duration: 1.4 }, 0.4);
                tl.from("[data-pop]", { y: 26, scale: 0.94, opacity: 0, duration: 1, stagger: 0.12, ease: "back.out(1.4)" }, 0.85);
                tl.from("[data-hero] .checks li", { y: 10, opacity: 0, duration: 0.7, stagger: 0.05 }, 0.7);
                root.classList.add("js-motion");

                /* Alamat mengetik sekali di hero. */
                root.querySelectorAll<HTMLElement>("[data-typing]").forEach((el) => {
                    const n = (el.textContent ?? "").length;
                    gsap.fromTo(el, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: `steps(${n})`, duration: 1.1, delay: 0.9 });
                });
                return () => root.classList.remove("js-motion");
            });

            const refresh = () => ScrollTrigger.refresh();
            if (document.readyState === "complete") refresh();
            else window.addEventListener("load", refresh, { once: true });

            cleanup = () => {
                window.removeEventListener("load", refresh);
                io?.disconnect();
                mm.revert();
                sticky?.classList.remove("hide");
                window.removeEventListener("scroll", onScroll);
                ScrollTrigger.getAll().forEach((t) => t.kill());
            };
        })();

        return () => {
            cancelled = true;
            stopCarousel();
            cleanup();
        };
    }, [rootId, pathname]);

    return null;
}

/**
 * Carousel situs klien di HP: geser otomatis tiap 4 detik dan kembali ke awal setelah yang terakhir,
 * titik indikator bisa diketuk, tetap bisa digeser jari. Berhenti saat disentuh/difokus (lanjut 8 detik kemudian),
 * saat galeri tidak terlihat, dan tidak berjalan otomatis bila reduced motion. Desktop tidak memakai ini (grid statis).
 */
function carousel(root: HTMLElement) {
    const rail = root.querySelector<HTMLElement>("[data-rail]");
    const dots = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-dots] button"));
    const cards = rail ? Array.from(rail.querySelectorAll<HTMLElement>("[data-track] > li")) : [];
    if (!rail || !cards.length) return () => {};
    const mobile = window.matchMedia("(max-width: 959px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = 0;
    let visible = false;
    let holdUntil = 0;

    const mark = (i: number) => {
        active = i;
        dots.forEach((d, k) => (k === i ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
    };
    const go = (i: number) => {
        const c = cards[i].getBoundingClientRect();
        const r = rail.getBoundingClientRect();
        rail.scrollBy({ left: c.left + c.width / 2 - (r.left + r.width / 2), behavior: reduce.matches ? "auto" : "smooth" });
    };
    const hold = () => (holdUntil = Date.now() + 8000);

    // Kartu yang paling tengah = aktif.
    const cardIo = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && mark(cards.indexOf(e.target as HTMLElement))),
        { root: rail, threshold: 0.6 },
    );
    cards.forEach((c) => cardIo.observe(c));
    const railIo = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    railIo.observe(rail);

    const onDot = (e: Event) => {
        const i = dots.indexOf(e.currentTarget as HTMLButtonElement);
        hold();
        go(i);
    };
    dots.forEach((d) => d.addEventListener("click", onDot));
    const events = ["pointerdown", "touchstart", "wheel", "focusin"] as const;
    events.forEach((ev) => rail.addEventListener(ev, hold, { passive: true }));

    const timer = window.setInterval(() => {
        if (!mobile.matches || reduce.matches || !visible || document.hidden || Date.now() < holdUntil) return;
        go((active + 1) % cards.length);
    }, 4000);

    return () => {
        window.clearInterval(timer);
        cardIo.disconnect();
        railIo.disconnect();
        dots.forEach((d) => d.removeEventListener("click", onDot));
        events.forEach((ev) => rail.removeEventListener(ev, hold));
    };
}
