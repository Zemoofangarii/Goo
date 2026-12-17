"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "@/i18n/routing";

/**
 * Global scroll choreography. Mark elements with:
 *   data-reveal            fade + rise on enter (batched, staggered)
 *   data-parallax="-15"    vertical parallax inside its parent
 *   data-count="1200"      count-up number (optional data-suffix="+")
 */
export function Animations() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lang = document.documentElement.lang;
    const fmt = new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US");

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-reveal]", { opacity: 1 });
        document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          el.textContent = fmt.format(Number(el.dataset.count)) + (el.dataset.suffix ?? "");
        });
        return;
      }

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, y: 44 },
            { opacity: 1, y: 0, duration: 0.95, ease: "power3.out", stagger: 0.09, overwrite: true },
          ),
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax) || -10,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        const o = { v: 0 };
        el.textContent = fmt.format(0) + suffix;
        ScrollTrigger.create({
          trigger: el,
          start: "top 95%",
          once: true,
          onEnter: () =>
            gsap.to(o, {
              v: target,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = fmt.format(Math.round(o.v)) + suffix;
              },
            }),
        });
      });
    });

    // Fonts/images shift layout after mount: re-measure whenever the page height changes.
    let timer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
