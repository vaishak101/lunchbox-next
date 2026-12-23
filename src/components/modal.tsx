"use client";

import { useEffect, useRef } from "react";

/**
 * Native <dialog> (focus trap, Esc to close) styled like the original
 * .menu-edit-modal: white card, 3px salmon border, round close button
 * sitting off the top-right corner.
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
      className="m-auto w-[min(540px,calc(100vw-2.5rem))] overflow-visible bg-transparent p-0 backdrop:bg-black/40 backdrop:backdrop-blur-[3px] open:animate-scale-in"
    >
      <div className="relative max-h-[85dvh] overflow-y-auto rounded-card border-[3px] border-salmon bg-white p-6">
        <h2 id="modal-title" className="mb-5 pr-8 text-lead font-bold">
          {title}
        </h2>
        {children}
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute -top-4 -right-4 grid size-9 place-items-center rounded-full border border-black bg-white text-xl leading-none transition-transform duration-300 ease-spring hover:rotate-90 hover:bg-salmon sm:-top-5 sm:-right-5"
      >
        ×
      </button>
    </dialog>
  );
}
