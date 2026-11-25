"use client";

import { useEffect } from "react";
import { awayTime } from "./time";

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
            if (sticky && hero) {
                sticky.classList.add("hide");
                ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom 30%", onToggle: (s) => sticky.classList.toggle("hide", s.isActive) });
            }

            /* Bar atas berganti gelap saat memasuki bagian malam. */
            const night = root.querySelector<HTMLElement>("[data-night]");
            if (night)
                ScrollTrigger.create({
                    trigger: night,
                    start: "top 64px",
                    onEnter: () => root.classList.add("is-night"),
                    onLeaveBack: () => root.classList.remove("is-night"),
                });

            /* Etalase Bekerja (desktop): langkah aktif mengganti isi jendela, jam, dan alamat. Status, jadi juga jalan di reduced motion. */
            mm.add(DESK, () => {
                const show = root.querySelector<HTMLElement>("[data-showcase]");
                if (!show) return;
                const steps = Array.from(show.querySelectorAll<HTMLElement>("[data-step]"));
                const frames = Array.from(show.querySelectorAll<HTMLElement>("[data-frame]"));
                const path = show.querySelector<HTMLElement>(".stage [data-path]");
                const home = show.querySelector<HTMLElement>("[data-clock-home]");
                const away = show.querySelector<HTMLElement>("[data-clock-away]");
                const toast = show.querySelector<HTMLElement>("[data-toast]");
                const set = (i: number) => {
                    steps.forEach((s, k) => s.classList.toggle("on", k === i));
                    frames.forEach((f, k) => f.classList.toggle("on", k === i));
                    const st = steps[i];
                    if (path) path.textContent = st.dataset.path ?? "";
                    if (home && st.dataset.time) home.textContent = st.dataset.time;
                    if (away && st.dataset.time) away.textContent = awayTime(st.dataset.time);
                    toast?.classList.toggle("on", st.hasAttribute("data-toast-step"));
                };
                steps.forEach((s, i) =>
                    ScrollTrigger.create({ trigger: s, start: "top 60%", end: "bottom 60%", onToggle: (self) => self.isActive && set(i) }),
                );
                return () => set(0);
            });

            mm.add({ desk: `${DESK} and ${MOTION}`, mob: `(max-width: 959px) and ${MOTION}` }, (ctx) => {
                const { desk } = ctx.conditions as { desk: boolean; mob: boolean };

                /* Langit Jam: warna latar halaman bergeser mengikuti section (pagi → senja). */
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

                /* Papan BUKA berayun sekali saat terlihat. */
                $<HTMLElement>("[data-sign]").forEach((el) =>
                    gsap.fromTo(
                        el,
                        { rotation: -12 },
                        { rotation: 0, ease: "elastic.out(1, 0.32)", duration: 1.8, scrollTrigger: { trigger: el, start: "top 90%", once: true } },
                    ),
                );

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
                mm.revert();
                root.classList.remove("sky-on");
                sticky?.classList.remove("hide");
                root.classList.remove("is-night");
                ScrollTrigger.getAll().forEach((t) => t.kill());
            };
        })();

        return () => {
            cancelled = true;
            cleanup();
        };
    }, [rootId]);

    return null;
}
