"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Word-by-word mask reveal. Splits on words, so it is safe for Arabic joining. */
export function SplitHeading({
  text,
  className = "",
  wordClassName = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const words = ref.current?.querySelectorAll(".split-word");
    if (!words?.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(words, { autoAlpha: 1, yPercent: 0 });
      return;
    }
    const tween = gsap.fromTo(
      words,
      { yPercent: 115, autoAlpha: 0, rotate: 3 },
      { yPercent: 0, autoAlpha: 1, rotate: 0, duration: 1.1, ease: "power4.out", stagger: 0.07, delay },
    );
    return () => {
      tween.kill();
    };
  }, [text, delay]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <span className={`split-word inline-block ${wordClassName}`}>{w}</span>
          {"\u00A0"}
        </span>
      ))}
    </span>
  );
}
