"use client";

import { useEffect } from "react";

// Semua gerak landing Exa Commerce (docs/exacommerce/02-prd-design-motion.md §5).
// - GSAP + ScrollTrigger dimuat dinamis, jadi tidak masuk bundle awal dan tidak ikut ke ExaPOS/Exa Media.
// - HTML statis sudah lengkap tanpa JS; komponen ini hanya menambah gerak dan status.
// - gsap.matchMedia memisahkan desktop / HP / reduced motion dan membersihkan semuanya saat unmount.

const DESK = "(min-width: 960px)";
const MOTION = "(prefers-reduced-motion: no-preference)";

export function Motion({ rootId }: { rootId: string }) {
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
            const $ = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T & Element>(sel)) as T[];

            /* Bar bawah HP: sembunyi selama hero masih terlihat (status, bukan animasi). */
            const sticky = root.querySelector<HTMLElement>("[data-sticky]");
            const hero = root.querySelector<HTMLElement>("[data-hero]");
            // IntersectionObserver, bukan ScrollTrigger: trigger ini tidak lepas di mode reduced motion sehingga bar tak pernah muncul.
            // Area pengamatan = 70% bawah layar; bar sembunyi selama bagian bawah hero masih di bawah 30% tinggi layar.
            let io: IntersectionObserver | undefined;
            if (sticky && hero) {
                sticky.classList.add("hide");
                io = new IntersectionObserver(([e]) => sticky.classList.toggle("hide", e.isIntersecting), { rootMargin: "-30% 0px 0px 0px" });
                io.observe(hero);
            }

            /* Bar atas berganti gelap saat memasuki bagian malam. */
            const night = root.querySelector<HTMLElement>("[data-night]");
            if (night)
                ScrollTrigger.create({
                    trigger: night,
                    start: "top 64px",
                    // Dihitung setelah pin galeri klien (dibuat belakangan) supaya posisinya ikut bergeser.
                    refreshPriority: -1,
                    onEnter: () => root.classList.add("is-night"),
                    onLeaveBack: () => root.classList.remove("is-night"),
                });

            /* Etalase Bekerja (desktop): langkah aktif mengganti isi jendela dan alamat. Status, jadi juga jalan di reduced motion. */
            mm.add(DESK, () => {
                const show = root.querySelector<HTMLElement>("[data-showcase]");
                if (!show) return;
                const steps = Array.from(show.querySelectorAll<HTMLElement>("[data-step]"));
                const frames = Array.from(show.querySelectorAll<HTMLElement>("[data-frame]"));
                const path = show.querySelector<HTMLElement>(".stage [data-path]");
                const toast = show.querySelector<HTMLElement>("[data-toast]");
                const set = (i: number) => {
                    steps.forEach((s, k) => s.classList.toggle("on", k === i));
                    frames.forEach((f, k) => f.classList.toggle("on", k === i));
                    const st = steps[i];
                    if (path) path.textContent = st.dataset.path ?? "";
                    toast?.classList.toggle("on", st.hasAttribute("data-toast-step"));
                };
                steps.forEach((s, i) =>
                    ScrollTrigger.create({ trigger: s, start: "top 60%", end: "bottom 60%", onToggle: (self) => self.isActive && set(i) }),
                );
                return () => set(0);
            });

            mm.add({ desk: `${DESK} and ${MOTION}`, mob: `(max-width: 959px) and ${MOTION}` }, (ctx) => {
                const { desk } = ctx.conditions as { desk: boolean; mob: boolean };

                /* Latar halaman bergeser halus mengikuti section (kabut biru → lavender Exantara). */
                root.classList.add("sky-on");
                const skies = $<HTMLElement>("[data-sky]");
                skies.forEach((sec) => {
                    const color = getComputedStyle(sec).getPropertyValue("--here").trim();
                    if (!color) return;
                    gsap.to(root, { "--sky": color, ease: "none", scrollTrigger: { trigger: sec, start: "top 85%", end: "top 35%", scrub: true } });
                });

                /* Alamat mengetik sekali di hero. */
                $<HTMLElement>("[data-typing]").forEach((el) => {
                    const n = (el.textContent ?? "").length || 10;
                    gsap.fromTo(el, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: `steps(${n})`, duration: 1.1, delay: 0.5 });
                });

                /* Muncul ringan untuk judul section. */
                $<HTMLElement>("[data-reveal]").forEach((el) =>
                    gsap.from(el, { y: 28, opacity: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } }),
                );

                /* Garis tiga minggu terisi mengikuti scroll. */
                const fill = root.querySelector<HTMLElement>("[data-weeks-fill]");
                const weeks = root.querySelector<HTMLElement>("[data-weeks]");
                if (fill && weeks) gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: weeks, start: "top 75%", end: "bottom 55%", scrub: true } });

                if (!desk) return;

                /* Rel situs klien: scroll vertikal menggeser rel ke samping. */
                const rail = root.querySelector<HTMLElement>("[data-rail]");
                const track = root.querySelector<HTMLElement>("[data-track]");
                if (rail && track) {
                    rail.classList.add("pinned");
                    const dist = () => Math.max(0, track.scrollWidth - rail.clientWidth);
                    gsap.to(track, {
                        x: () => -dist(),
                        ease: "none",
                        scrollTrigger: { trigger: rail, start: "center 55%", end: () => `+=${dist()}`, pin: rail.closest("section") ?? rail, scrub: 0.6, invalidateOnRefresh: true },
                    });
                    return () => rail.classList.remove("pinned");
                }
            });

            const refresh = () => ScrollTrigger.refresh();
            if (document.readyState === "complete") refresh();
            else window.addEventListener("load", refresh, { once: true });

            cleanup = () => {
                window.removeEventListener("load", refresh);
                io?.disconnect();
                mm.revert();
                root.classList.remove("sky-on");
                sticky?.classList.remove("hide");
                root.classList.remove("is-night");
                ScrollTrigger.getAll().forEach((t) => t.kill());
            };
        })();

        return () => {
            cancelled = true;
            stopCarousel();
            cleanup();
        };
    }, [rootId]);

    return null;
}

/**
 * Carousel situs klien di HP: geser otomatis tiap 4 detik dan kembali ke awal setelah yang terakhir,
 * titik indikator bisa diketuk, tetap bisa digeser jari. Berhenti saat disentuh/difokus (lanjut 8 detik kemudian),
 * saat galeri tidak terlihat, dan tidak berjalan otomatis bila reduced motion. Desktop tidak memakai ini (dipin GSAP).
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
