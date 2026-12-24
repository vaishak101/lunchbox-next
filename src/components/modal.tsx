"use client";

import { useEffect, useRef } from "react";

/**
 * Native <dialog> (focus trap, Esc to close): white card with a round
 * close button in the top-right corner.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="modal-title"
      className="m-auto w-[min(540px,calc(100vw-2.5rem))] overflow-visible bg-transparent p-0 backdrop:bg-ink/45 backdrop:backdrop-blur-[3px] open:animate-scale-in"
    >
      <div className="relative max-h-[85dvh] overflow-y-auto rounded-[28px] bg-surface p-6 shadow-[0_40px_80px_-30px_rgb(31_42_31_/_0.6)] sm:p-8">
        <h2 id="modal-title" className="mb-6 pr-10 text-[1.5rem] leading-tight font-semibold">
          {title}
        </h2>
        {children}
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-cream-deep text-xl leading-none transition-[transform,background-color] duration-300 ease-spring hover:rotate-90 hover:bg-accent-soft sm:top-5 sm:right-5"
      >
        ×
      </button>
    </dialog>
  );
}
