"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { deleteMenuItem, saveMenuItem, toggleMenuItem } from "@/actions/admin";
import { Field, SubmitButton, useActionToast } from "@/components/form";
import { VegMark } from "@/components/menu/veg-mark";
import { Modal } from "@/components/modal";
import { useToast } from "@/components/toast";
import { CATEGORY_LABELS, formatPrice } from "@/lib/format";
import type { FormState } from "@/lib/validation";

export type AdminMenuItem = {
  id: number;
  name: string;
  description: string;
  category: keyof typeof CATEGORY_LABELS;
  pricePaise: number;
  veg: boolean;
  available: boolean;
};

export function MenuManager({ items }: { items: AdminMenuItem[] }) {
  const toast = useToast();
  const [editing, setEditing] = useState<AdminMenuItem | "new" | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [, startTransition] = useTransition();

  const run = (id: number, fn: () => Promise<FormState>) => {
    setBusyId(id);
    startTransition(async () => {
      const res = await fn();
      if (res.message) toast(res.message, res.ok ? "success" : "error");
      setBusyId(null);
    });
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-page leading-tight font-bold">Manage Menu</h2>
          <p className="text-body font-light">
            {items.length} items · {items.filter((i) => !i.available).length} hidden
          </p>
        </div>
        <button type="button" className="btn-cta text-body" onClick={() => setEditing("new")}>
          + Add Item
        </button>
      </div>

      <ul className="stagger space-y-2.5">
        {items.map((m, i) => (
          <li
            key={m.id}
            style={{ "--i": Math.min(i, 12) } as React.CSSProperties}
            className={`list-card ${busyId === m.id ? "opacity-50" : ""} ${m.available ? "" : "bg-black/[0.02]"}`}
          >
            <div className="min-w-0">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <VegMark veg={m.veg} />
                <h3 className={`text-body-lg font-bold ${m.available ? "" : "text-black/40 line-through"}`}>{m.name}</h3>
                <span className="rounded-full bg-salmon-soft px-2.5 py-0.5 text-xs">{CATEGORY_LABELS[m.category]}</span>
                {!m.available && <span className="rounded-full bg-black/10 px-2.5 py-0.5 text-xs">Hidden</span>}
              </div>
              <p className="text-small font-light">{m.description}</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <p className="mr-2 text-body font-bold">{formatPrice(m.pricePaise)}</p>
              <button type="button" className="btn-outline" onClick={() => setEditing(m)}>
                Edit
              </button>
              <button type="button" className="btn-outline" onClick={() => run(m.id, () => toggleMenuItem(m.id))}>
                {m.available ? "Hide" : "Show"}
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => {
                  if (window.confirm(`Delete ${m.name}? Past orders keep their copy of the item.`)) {
                    run(m.id, () => deleteMenuItem(m.id));
                  }
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === "new" ? "Add Item" : "Edit Item"}>
        {editing !== null && (
          <MenuItemForm key={editing === "new" ? "new" : editing.id} item={editing === "new" ? null : editing} onDone={() => setEditing(null)} />
        )}
      </Modal>
    </div>
  );
}

function MenuItemForm({ item, onDone }: { item: AdminMenuItem | null; onDone: () => void }) {
  const [state, action] = useActionState(saveMenuItem, {} as FormState);
  useActionToast(state);
  useEffect(() => {
    if (state.ok) onDone();
  }, [state, onDone]);

  const v = state.values;
  return (
    <form action={action} noValidate className="space-y-5">
      {item && <input type="hidden" name="id" value={item.id} />}
      <Field name="name" label="Item Name" defaultValue={item?.name} state={state} />
      <Field name="description" label="Item Description" defaultValue={item?.description} textarea state={state} className="[&_textarea]:min-h-24" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="category" label="Category" defaultValue={item?.category ?? ""} state={state}>
          <option value="" disabled>
            Pick one…
          </option>
          {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Field>
        <Field
          name="price"
          label="Price (₹)"
          type="number"
          defaultValue={item ? String(item.pricePaise / 100) : undefined}
          state={state}
        />
      </div>
      <div className="flex flex-wrap gap-6">
        <Checkbox name="veg" label="Vegetarian" defaultChecked={v ? v.veg === "on" : (item?.veg ?? true)} />
        <Checkbox name="available" label="Show on menu" defaultChecked={v ? v.available === "on" : (item?.available ?? true)} />
      </div>
      <SubmitButton className="btn-cta w-full text-body" pendingText="Saving…">
        {item ? "Update Item" : "Add Item"}
      </SubmitButton>
    </form>
  );
}

function Checkbox({ name, label, defaultChecked }: { name: string; label: string; defaultChecked: boolean }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-body select-none">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-5 accent-brand" />
      {label}
    </label>
  );
}
