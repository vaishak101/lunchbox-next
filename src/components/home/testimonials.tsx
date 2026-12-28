"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

export type Testimonial = { name: string; quote: string; photo: StaticImageData };

/**
 * Scroll-snap carousel: the card nearest the centre of the track is active
 * (scaled up, full opacity); arrows and dots scroll a card to the centre.
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  // Active = the card whose centre is closest to the track's centre.
  useEffect(() => {
    const root = track.current;
    if (!root) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const mid = root.scrollLeft + root.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        cards.current.forEach((el, i) => {
          if (!el) return;
          const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        });
        setActive(best);
      });
    };
    update();
    root.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (index: number) => {
    const root = track.current;
    const el = cards.current[Math.max(0, Math.min(items.length - 1, index))];
    if (!root || !el) return;
    root.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - root.clientWidth / 2, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <ul
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          go(e.key === "ArrowRight" ? active + 1 : active - 1);
        }}
        // Side padding lets the first and last cards reach the centre.
        style={{ paddingInline: "calc(50% - min(250px, 45vw))" }}
        className="relative flex snap-x snap-mandatory overflow-x-auto py-10 [scrollbar-width:none] focus-visible:outline-offset-4 [&::-webkit-scrollbar]:hidden"
        aria-label="Customer testimonials"
      >
        {items.map((t, i) => (
          <li
            key={t.name}
            ref={(el) => {
              cards.current[i] = el;
            }}
            aria-current={active === i ? "true" : undefined}
            className={`w-[min(500px,90vw)] shrink-0 snap-center px-5 transition-[opacity,transform] duration-500 ease-out-soft ${
              active === i ? "z-10 scale-105 opacity-100" : "scale-95 opacity-45"
            }`}
          >
            <figure
              className={`flex flex-col items-center rounded-pill border bg-surface p-7 text-center transition-shadow duration-500 ${
                active === i
                  ? "border-accent/40 shadow-[0_30px_60px_-34px_rgb(31_42_31_/_0.55)]"
                  : "border-line shadow-none"
              }`}
            >
              <figcaption className="order-2 mt-5 font-display text-body-lg font-semibold leading-tight">{t.name}</figcaption>
              <div className="order-0 mb-5 w-[96px] overflow-hidden rounded-full ring-4 ring-accent-soft ring-offset-2 ring-offset-surface">
                <Image src={t.photo} alt="" className="aspect-square w-full object-cover" sizes="96px" />
              </div>
              <blockquote className="order-1 text-body leading-relaxed text-muted">“{t.quote}”</blockquote>
            </figure>
          </li>
        ))}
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
