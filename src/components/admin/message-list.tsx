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
    return <p className="animate-fade-in py-16 text-center text-body font-light">Inbox zero. No messages right now.</p>;
  }

  return (
    <ul className="stagger space-y-2.5">
      {visible.map((m, i) => (
        <li key={m.id} style={{ "--i": Math.min(i, 12) } as React.CSSProperties} className="list-card sm:items-start">
          <div className="min-w-0 flex-1">
            <p className="mb-1 flex flex-wrap items-baseline gap-x-3 text-small">
              <span className="text-body font-bold">{m.name}</span>
              <span className="font-light break-all text-black/60">{m.email}</span>
            </p>
            <p className="text-body font-light whitespace-pre-line">{m.message}</p>
            <p className="mt-2 text-xs text-black/50">{m.date}</p>
          </div>
          <button
            type="button"
            className="btn-danger shrink-0"
            onClick={() => {
              if (!window.confirm(`Delete the message from ${m.name}?`)) return;
              startTransition(async () => {
                removeOptimistic(m.id);
                const res = await deleteMessage(m.id);
                toast(res.message ?? "", res.ok ? "success" : "error");
              });
            }}
          >
            Delete Message
          </button>
        </li>
      ))}
    </ul>
  );
}
