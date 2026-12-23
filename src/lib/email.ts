import "server-only";
import { env } from "./env";

type Mail = { to: string; subject: string; text: string };

export const emailConfigured = () => Boolean(env.RESEND_API_KEY && env.EMAIL_FROM);

/** Sends via Resend's REST API (no SDK). Returns false if not configured or on failure. */
export async function sendEmail(mail: Mail): Promise<boolean> {
  if (!emailConfigured()) {
    if (env.NODE_ENV !== "production") {
      console.info(`\n[email:dev] To: ${mail.to}\nSubject: ${mail.subject}\n${mail.text}\n`);
      return true;
    }
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.EMAIL_FROM, to: mail.to, subject: mail.subject, text: mail.text }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Resend error", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("Email send failed", err);
    return false;
  }
}
