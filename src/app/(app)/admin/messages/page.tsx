import type { Metadata } from "next";
import { MessageList } from "@/components/admin/message-list";
import { messages } from "@/lib/admin-queries";
import { requireUser } from "@/lib/auth/dal";
import { formatDateTime, maskEmail } from "@/lib/format";

export const metadata: Metadata = { title: "Admin · Messages" };

const isSample = (email: string) => email.endsWith("@example.com");

export default async function AdminMessagesPage() {
  const admin = await requireUser("admin");
  const list = await messages();
  return (
    <div>
      <h2 className="mb-5 text-page leading-tight font-bold">Manage Contact Messages</h2>
      <MessageList
        messages={list.map((m) => ({
          id: m.id,
          name: m.name,
          email: admin.isDemo && !isSample(m.email) ? maskEmail(m.email) : m.email,
          message: m.message,
          date: formatDateTime(m.createdAt),
        }))}
      />
    </div>
  );
}
