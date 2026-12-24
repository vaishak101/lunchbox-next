"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

export type Testimonial = { name: string; quote: string; photo: StaticImageData };

/**
 * CSS scroll-snap carousel replacing react-slick, keeping the original look:
 * centred card scaled up (1.1), neighbours faded to 50%.
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { root, threshold: 0.6 },
    );
    root.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const go = (index: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    track.current?.children[clamped]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <div className="relative">
      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-0 overflow-x-auto scroll-smooth py-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Customer testimonials"
      >
        {/* Spacers let the first and last cards reach the centre */}
        <li aria-hidden className="w-[calc(50%-min(250px,45vw))] shrink-0" data-index={-1} />
        {items.map((t, i) => (
          <li
            key={t.name}
            data-index={i}
            className={`w-[min(500px,90vw)] shrink-0 snap-center px-5 transition-[opacity,transform] duration-500 ease-in-out ${
              active === i ? "scale-110 opacity-100" : "scale-100 opacity-50"
            }`}
          >
            <figure className="flex flex-col items-center rounded-pill border border-line bg-surface p-7 text-center shadow-[0_20px_40px_-32px_rgb(31_42_31_/_0.5)]">
              <figcaption className="order-2 mt-5 font-display text-body-lg font-semibold leading-tight">{t.name}</figcaption>
              <div className="order-0 mb-5 w-[96px] overflow-hidden rounded-full ring-4 ring-accent-soft ring-offset-2 ring-offset-surface">
                <Image src={t.photo} alt="" className="aspect-square w-full object-cover" sizes="96px" />
              </div>
              <blockquote className="order-1 text-body leading-relaxed text-muted">“{t.quote}”</blockquote>
            </figure>
          </li>
        ))}
        <li aria-hidden className="w-[calc(50%-min(250px,45vw))] shrink-0" data-index={-1} />
      </ul>

      <div className="mt-2 flex items-center justify-center gap-6">
        <ArrowButton dir="prev" disabled={active <= 0} onClick={() => go(active - 1)} />
        <div className="flex gap-2">
          {items.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-label={`Show testimonial from ${t.name}`}
              onClick={() => go(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${active === i ? "w-7 bg-accent" : "w-2.5 bg-line hover:bg-accent/60"}`}
            />
          ))}
        </div>
        <ArrowButton dir="next" disabled={active >= items.length - 1} onClick={() => go(active + 1)} />
      </div>
    </div>
  );
}

function ArrowButton({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous testimonial" : "Next testimonial"}
      className="grid size-11 place-items-center rounded-full border border-ink transition-[transform,background-color,opacity] duration-200 hover:scale-110 hover:bg-accent disabled:pointer-events-none disabled:opacity-30"
    >
      <svg viewBox="0 0 30 30" className={`size-4 ${dir === "next" ? "rotate-180" : ""}`} aria-hidden>
        <path
          d="M22.4 1.9c0 .5-.2 1-.55 1.3l-9.6 9.6a3.1 3.1 0 0 0 0 4.4l9.6 9.6a1.88 1.88 0 0 1-2.65 2.65l-9.6-9.6a6.9 6.9 0 0 1 0-9.7L19.2.55A1.88 1.88 0 0 1 22.4 1.9Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}
