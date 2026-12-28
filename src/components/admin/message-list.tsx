"use client";

import { useOptimistic, useTransition } from "react";
import { deleteMessage } from "@/actions/admin";
import { useToast } from "@/components/toast";

type Message = { id: number; name: string; email: string; message: string; date: string };

export function MessageList({ messages }: { messages: Message[] }) {
  const toast = useToast();
  const [, startTransition] = useTransition();
  const [visible, removeOptimistic] = useOptimistic(messages, (list, id: number) => list.filter((m) => m.id !== id));

  if (visible.length === 0) {
    return (
      <p className="animate-fade-in rounded-[28px] border border-line bg-surface py-16 text-center text-body text-muted">
        Inbox zero. No messages right now.
      </p>
    );
  }

  return (
    <ul className="stagger space-y-3">
      {visible.map((m, i) => (
        <li key={m.id} style={{ "--i": Math.min(i, 12) } as React.CSSProperties} className="flex flex-col gap-4 rounded-pill border border-line bg-surface p-5 sm:flex-row sm:items-start sm:p-6">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft font-display text-[1.2rem] font-semibold text-accent-ink" aria-hidden>
            {m.name.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="mb-2 flex flex-wrap items-baseline gap-x-3 text-small">
              <span className="font-display text-[1.15rem] font-semibold">{m.name}</span>
              <span className="break-all text-muted">{m.email}</span>
            </p>
            <p className="rounded-card bg-cream px-4 py-3 text-body whitespace-pre-line">{m.message}</p>
            <p className="mt-2 text-xs text-muted">{m.date}</p>
          </div>
          <button
            type="button"
            className="btn-danger shrink-0 px-4 py-2"
            onClick={() => {
              if (!window.confirm(`Delete the message from ${m.name}?`)) return;
              startTransition(async () => {
                removeOptimistic(m.id);
                const res = await deleteMessage(m.id);
                toast(res.message ?? "", res.ok ? "success" : "error");
              });
            }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
