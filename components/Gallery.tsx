"use client";
import { useState } from "react";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return <div className="card aspect-[16/10] bg-surface-2" />;
  return (
    <div data-reveal>
      <div className="card relative aspect-[16/10] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={images[i]} src={images[i]} alt={alt} className="size-full animate-[fade_0.6s_ease] object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.slice(0, 8).map((src, n) => (
            <button
              key={src + n}
              onClick={() => setI(n)}
              aria-label={`${alt} ${n + 1}`}
              className={`aspect-[4/3] overflow-hidden rounded-2xl border-2 transition ${
                n === i ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
