"use client";

import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState, useTransition } from "react";
import { placeOrder } from "@/actions/orders";
import { Spinner } from "@/components/form";
import { useToast } from "@/components/toast";
import { CATEGORY_LABELS, formatPrice } from "@/lib/format";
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

  const categories = ["all", ...(Object.keys(CATEGORY_LABELS) as MenuEntry["category"][])] as const;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div>
        {/* Filters */}
        <div className="mb-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes…"
              aria-label="Search dishes"
              className="min-w-0 flex-1 rounded-card border border-line px-4 py-2.5 text-body transition-[border-color,box-shadow] focus:border-salmon focus:shadow-[0_0_0_4px_var(--color-salmon-soft)] focus:outline-none"
            />
            <label className="flex cursor-pointer items-center gap-2 text-small select-none">
              <span
                className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${vegOnly ? "bg-green-600" : "bg-line"}`}
              >
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={vegOnly}
                  onChange={(e) => setVegOnly(e.target.checked)}
                />
                <span
                  className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform duration-300 ease-spring ${
                    vegOnly ? "translate-x-5" : ""
                  }`}
                />
              </span>
              Veg only
            </label>
          </div>
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-small transition-all duration-300 ${
                  category === c
                    ? "border-brand bg-brand text-white shadow-[0_6px_16px_-8px_rgb(85_26_139_/_0.7)]"
                    : "border-line hover:border-brand/50"
                }`}
              >
                {c === "all" ? "All" : CATEGORY_LABELS[c]}
              </button>
            ))}
          </div>
        </div>

        {/* Items: original .menu-wrap li */}
        {visible.length === 0 ? (
          <p className="animate-fade-in py-16 text-center text-body font-light">No dishes match your filters.</p>
        ) : (
          <ul key={`${category}-${vegOnly}`} className="stagger space-y-2.5">
            {visible.map((m, i) => (
              <li key={m.id} style={{ "--i": Math.min(i, 12) } as React.CSSProperties} className="list-card">
                <div className="min-w-0">
                  <div className="mb-1 flex items-center gap-2">
                    <VegMark veg={m.veg} />
                    <h2 className="text-body-lg font-bold">{m.name}</h2>
                  </div>
                  <p className="text-body font-light">{m.description}</p>
                </div>
                <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end sm:gap-1.5">
                  <p className="text-body font-bold">{formatPrice(m.pricePaise)}</p>
                  {cart[m.id] ? (
                    <QtyStepper qty={cart[m.id]!} onChange={(q) => setQty(m.id, q)} label={m.name} />
                  ) : (
                    <button type="button" className="btn-outline" onClick={() => add(m)}>
                      Add to Cart
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Cart: sticky panel on desktop, slide-up drawer on mobile */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden
      />
      <aside
        aria-label="Your cart"
        className={`fixed inset-x-0 bottom-0 z-50 max-h-[80dvh] overflow-y-auto rounded-t-[24px] border-t-4 border-salmon bg-white p-5 transition-transform duration-500 ease-out-soft lg:sticky lg:top-24 lg:z-auto lg:max-h-[calc(100dvh-8rem)] lg:translate-y-0 lg:self-start lg:rounded-pill lg:border-[3px] ${
          drawerOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-body-lg font-bold">Your Box</h2>
          <span key={bump} className="grid h-7 min-w-7 animate-pop place-items-center rounded-full bg-brand px-2 text-small font-bold text-white">
            {count}
          </span>
        </div>

        {lines.length === 0 ? (
          <p className="py-8 text-center text-small font-light">Your box is empty. Add something tasty!</p>
        ) : (
          <ul className="mb-4 space-y-3">
            {lines.map(({ item, qty }) => (
              <li key={item.id} className="animate-fade-up border-b border-line pb-3 last:border-0">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <p className="text-small font-bold">{item.name}</p>
                  <p className="text-small whitespace-nowrap">{formatPrice(item.pricePaise * qty)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <QtyStepper qty={qty} onChange={(q) => setQty(item.id, q)} label={item.name} small />
                  <button
                    type="button"
                    onClick={() => setQty(item.id, 0)}
                    className="text-xs text-red-600 underline-offset-2 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mb-4 flex items-center justify-between border-t-2 border-dashed border-line pt-4">
          <span className="text-small font-light">Total Price of your Cart</span>
          <span className="text-body-lg font-bold">{formatPrice(total)}</span>
        </div>
        <button type="button" className="btn-cta w-full text-body" disabled={!lines.length || pending} onClick={checkout}>
          {pending && <Spinner />}
          {pending ? "Placing order…" : "Order"}
        </button>
      </aside>

      {/* Mobile cart button */}
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        className={`fixed right-4 bottom-4 z-30 flex items-center gap-3 rounded-full bg-brand py-3 pr-5 pl-4 text-white shadow-xl transition-transform duration-300 ease-spring lg:hidden ${
          count ? "translate-y-0" : "translate-y-24"
        }`}
      >
        <span key={bump} className="grid size-7 animate-pop place-items-center rounded-full bg-white text-small font-bold text-brand">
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
    <div className="flex items-center gap-1 rounded-full border border-salmon p-0.5">
      <button type="button" aria-label={`One less ${label}`} onClick={() => onChange(qty - 1)} className={`${size} grid place-items-center rounded-full transition-colors hover:bg-salmon-soft active:scale-90`}>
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
        className={`${size} grid place-items-center rounded-full transition-colors hover:bg-salmon-soft active:scale-90 disabled:opacity-30`}
      >
        +
      </button>
    </div>
  );
}
