"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState, useTransition } from "react";
import { placeOrder } from "@/actions/orders";
import { Spinner } from "@/components/form";
import { useToast } from "@/components/toast";
import { CATEGORY_LABELS, formatPrice } from "@/lib/format";
import { TiffinArt } from "@/components/home/feature-art";
import { CATEGORY_PHOTOS, PHOTO_CREDITS } from "@/lib/menu-photos";
import { VegMark } from "./veg-mark";

export type MenuEntry = {
  id: number;
  name: string;
  description: string;
  category: keyof typeof CATEGORY_LABELS;
  pricePaise: number;
  veg: boolean;
};
type Cart = Record<number, number>; // menu item id -> qty

const CART_KEY = "lb-cart-v1";
const MAX_QTY = 20;

export function MenuBrowser({ menu }: { menu: MenuEntry[] }) {
  const toast = useToast();
  const router = useRouter();
  const [category, setCategory] = useState<MenuEntry["category"] | "all">("all");
  const [vegOnly, setVegOnly] = useState(false);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [cart, setCart] = useState<Cart>({});
  const [loaded, setLoaded] = useState(false);
  const [bump, setBump] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const byId = useMemo(() => new Map(menu.map((m) => [m.id, m])), [menu]);

  // Restore the cart, dropping items no longer on the menu.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) ?? "{}") as Cart;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
      setCart(Object.fromEntries(Object.entries(saved).filter(([id]) => byId.has(Number(id)))));
    } catch {
      /* ignore corrupt storage */
    }
    setLoaded(true);
  }, [byId]);

  useEffect(() => {
    if (loaded) localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, loaded]);

  const visible = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return menu.filter(
      (m) =>
        (category === "all" || m.category === category) &&
        (!vegOnly || m.veg) &&
        (!q || m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)),
    );
  }, [menu, category, vegOnly, deferredQuery]);

  const lines = Object.entries(cart)
    .map(([id, qty]) => ({ item: byId.get(Number(id))!, qty }))
    .filter((l) => l.item);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.item.pricePaise, 0);

  const setQty = (id: number, qty: number) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(MAX_QTY, qty);
      return next;
    });

  const add = (item: MenuEntry) => {
    setQty(item.id, (cart[item.id] ?? 0) + 1);
    setBump((b) => b + 1);
    if (!cart[item.id]) toast(`${item.name} added to your box`, "success");
  };

  const checkout = () =>
    startTransition(async () => {
      const res = await placeOrder({ items: lines.map((l) => ({ id: l.item.id, qty: l.qty })) });
      toast(res.message, res.ok ? "success" : "error");
      if (res.ok) {
        setCart({});
        setDrawerOpen(false);
        router.refresh();
      }
    });

  const categoryKeys = Object.keys(CATEGORY_LABELS) as MenuEntry["category"][];
  const countIn = (c: MenuEntry["category"] | "all") =>
    menu.filter((m) => (c === "all" || m.category === c) && (!vegOnly || m.veg)).length;
  const groups = categoryKeys
    .map((c) => ({ key: c, items: visible.filter((m) => m.category === c) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-w-0">
        {/* Category tiles */}
        <div
          role="group"
          aria-label="Categories"
          className="-mx-1 mb-6 flex snap-x gap-3 overflow-x-auto px-1 pt-1 pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-6 sm:overflow-visible"
        >
          {(["all", ...categoryKeys] as const).map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                onClick={(e) => {
                  setCategory(c);
                  e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
                }}
                aria-pressed={active}
                className={`group relative aspect-[4/5] w-28 shrink-0 snap-start overflow-hidden rounded-card text-left transition-[box-shadow,transform] duration-300 ease-out-soft sm:w-auto ${
                  active
                    ? "shadow-[0_0_0_3px_var(--color-cream),0_0_0_6px_var(--color-primary)]"
                    : "hover:-translate-y-0.5"
                }`}
              >
                <Image
                  src={CATEGORY_PHOTOS[c]}
                  alt=""
                  placeholder="blur"
                  sizes="(min-width: 640px) 160px, 112px"
                  className={`absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-soft ${
                    active ? "scale-110" : "group-hover:scale-105"
                  }`}
                />
                <span
                  className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-300 ${
                    active ? "from-primary-dark/95 via-primary-dark/40" : "from-ink/85 via-ink/25"
                  } to-transparent`}
                  aria-hidden
                />
                <span className="absolute inset-x-0 bottom-0 p-3 text-white">
                  <span className="block font-display text-[1.05rem] leading-tight font-semibold">
                    {c === "all" ? "All dishes" : CATEGORY_LABELS[c]}
                  </span>
                  <span className="text-xs text-white/80">{countIn(c)} dishes</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Search + veg filter */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search dishes</span>
            <svg viewBox="0 0 20 20" aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted">
              <circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M13 13l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search biryani, paneer, naan…"
              className="w-full rounded-full border border-line bg-surface py-3 pr-4 pl-11 text-body transition-[border-color,box-shadow] focus:border-primary focus:shadow-[0_0_0_4px_var(--color-primary-soft)] focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={() => setVegOnly((v) => !v)}
            aria-pressed={vegOnly}
            className={`flex items-center gap-2 rounded-full border px-4 py-3 text-small font-semibold transition-colors duration-300 ${
              vegOnly ? "border-veg bg-veg text-white" : "border-line bg-surface hover:border-veg/60"
            }`}
          >
            <VegMark veg className={vegOnly ? "bg-white" : ""} />
            Veg only
          </button>
        </div>

        {/* Dishes grouped by category */}
        {groups.length === 0 ? (
          <div className="animate-fade-in py-16 text-center">
            <p className="mb-4 text-body-lg">No dishes match your filters.</p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setQuery("");
                setVegOnly(false);
                setCategory("all");
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div key={`${category}-${vegOnly}`} className="space-y-10">
            {groups.map((g) => (
              <section key={g.key} aria-labelledby={`cat-${g.key}`} className="animate-fade-up">
                <header className="mb-4 flex items-center gap-3">
                  <Image
                    src={CATEGORY_PHOTOS[g.key]}
                    alt=""
                    sizes="44px"
                    className="size-11 rounded-full object-cover ring-2 ring-accent-soft"
                  />
                  <h2 id={`cat-${g.key}`} className="text-[1.6rem] leading-none font-semibold">
                    {CATEGORY_LABELS[g.key]}
                  </h2>
                  <span className="mt-1 text-small text-muted">{g.items.length}</span>
                  <span className="mt-1 h-px flex-1 bg-line" aria-hidden />
                </header>
                <ul className="stagger grid gap-4 sm:grid-cols-2">
                  {g.items.map((m, i) => {
                    const qty = cart[m.id];
                    return (
                      <li
                        key={m.id}
                        style={{ "--i": Math.min(i, 12) } as React.CSSProperties}
                        className={`flex flex-col rounded-pill border bg-surface p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-28px_rgb(31_42_31_/_0.5)] ${
                          qty ? "border-primary/40 shadow-[inset_0_0_0_1px_var(--color-primary-soft)]" : "border-line"
                        }`}
                      >
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <VegMark veg={m.veg} />
                          {qty ? (
                            <span className="animate-fade-in rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">
                              In your box
                            </span>
                          ) : null}
                        </div>
                        <h3 className="mb-1.5 text-[1.2rem] leading-snug font-semibold">{m.name}</h3>
                        <p className="mb-5 line-clamp-2 text-small text-muted">{m.description}</p>
                        <div className="mt-auto flex items-center justify-between gap-3">
                          <p className="font-display text-lead font-semibold">{formatPrice(m.pricePaise)}</p>
                          {qty ? (
                            <QtyStepper qty={qty} onChange={(q) => setQty(m.id, q)} label={m.name} />
                          ) : (
                            <button
                              type="button"
                              className="btn-cta px-4 py-2 text-small shadow-none"
                              onClick={() => add(m)}
                            >
                              Add <span aria-hidden>+</span>
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}

        <p className="mt-12 text-xs text-muted">
          Category photos via Wikimedia Commons:{" "}
          {PHOTO_CREDITS.map((c, i) => (
            <span key={c.url}>
              {i > 0 && " · "}
              <a href={c.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-ink">
                {c.what}
              </a>{" "}
              by {c.by} ({c.license})
            </span>
          ))}
        </p>
      </div>

      {/* Cart: sticky panel on desktop, slide-up drawer on mobile */}
      <div
        className={`fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden
      />
      <aside
        aria-label="Your box"
        className={`fixed inset-x-0 bottom-0 z-50 max-h-[80dvh] overflow-y-auto rounded-t-[28px] bg-surface p-6 shadow-[0_-20px_50px_-20px_rgb(31_42_31_/_0.4)] transition-transform duration-500 ease-out-soft lg:sticky lg:top-24 lg:z-auto lg:max-h-[calc(100dvh-8rem)] lg:translate-y-0 lg:self-start lg:rounded-pill lg:border lg:border-line lg:shadow-[0_24px_50px_-36px_rgb(31_42_31_/_0.5)] ${
          drawerOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[1.5rem] leading-none font-semibold">Your box</h2>
          <span
            key={bump}
            className="grid h-7 min-w-7 animate-pop place-items-center rounded-full bg-accent px-2 text-small font-bold text-ink"
          >
            {count}
          </span>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-col items-center py-4 text-center">
            <div className="mb-3 size-28">
              <TiffinArt />
            </div>
            <p className="text-small text-muted">Your box is empty. Pick something tasty from the menu.</p>
          </div>
        ) : (
          <ul className="mb-4 space-y-3">
            {lines.map(({ item, qty }) => (
              <li key={item.id} className="flex animate-fade-up items-center gap-3 border-b border-line pb-3 last:border-0">
                <Image
                  src={CATEGORY_PHOTOS[item.category]}
                  alt=""
                  sizes="40px"
                  className="size-10 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-small font-semibold">{item.name}</p>
                  <p className="text-xs text-muted">{formatPrice(item.pricePaise * qty)}</p>
                </div>
                <QtyStepper qty={qty} onChange={(q) => setQty(item.id, q)} label={item.name} small />
              </li>
            ))}
          </ul>
        )}

        <div className="mt-2 mb-5 flex items-baseline justify-between border-t border-dashed border-line pt-4">
          <span className="text-small text-muted">Total</span>
          <span className="font-display text-[1.6rem] leading-none font-semibold">{formatPrice(total)}</span>
        </div>
        <button type="button" className="btn-cta w-full" disabled={!lines.length || pending} onClick={checkout}>
          {pending && <Spinner />}
          {pending ? "Placing order…" : lines.length ? `Place order · ${formatPrice(total)}` : "Place order"}
        </button>
      </aside>

      {/* Mobile cart button */}
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        className={`fixed right-4 bottom-4 z-30 flex items-center gap-3 rounded-full bg-primary py-3 pr-5 pl-3 font-semibold text-white shadow-xl transition-transform duration-300 ease-spring lg:hidden ${
          count ? "translate-y-0" : "translate-y-24"
        }`}
      >
        <span key={bump} className="grid size-8 animate-pop place-items-center rounded-full bg-accent text-small font-bold text-ink">
          {count}
        </span>
        View box · {formatPrice(total)}
      </button>
    </div>
  );
}

function QtyStepper({
  qty,
  onChange,
  label,
  small,
}: {
  qty: number;
  onChange: (q: number) => void;
  label: string;
  small?: boolean;
}) {
  const size = small ? "size-7 text-small" : "size-9 text-body";
  return (
    <div className="flex items-center gap-1 rounded-full bg-primary p-0.5 text-white">
      <button type="button" aria-label={`One less ${label}`} onClick={() => onChange(qty - 1)} className={`${size} grid place-items-center rounded-full transition-colors hover:bg-white/15 active:scale-90`}>
        −
      </button>
      <span key={qty} aria-live="polite" className="min-w-6 animate-pop text-center text-small font-bold">
        {qty}
      </span>
      <button
        type="button"
        aria-label={`One more ${label}`}
        onClick={() => onChange(qty + 1)}
        disabled={qty >= MAX_QTY}
        className={`${size} grid place-items-center rounded-full transition-colors hover:bg-white/15 active:scale-90 disabled:opacity-30`}
      >
        +
      </button>
    </div>
  );
}
