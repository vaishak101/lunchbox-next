import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "About" };

const stack = [
  ["Next.js 16", "App Router, Server Components and Server Actions, deployed on Vercel"],
  ["Postgres", "Neon serverless Postgres with Drizzle ORM and SQL migrations"],
  ["Auth", "bcrypt-hashed passwords, signed httpOnly session cookies, role-based access"],
  ["Tailwind CSS 4", "Original Lunch Box design system rebuilt as design tokens"],
  ["Motion", "Pure CSS and the View Transitions API: no animation libraries"],
  ["Supply chain", "pnpm with release-age quarantine, trust policy and blocked install scripts"],
];

const features = [
  "Browse the menu with category and veg filters, build a cart and place orders",
  "Order history and profile management for diners",
  "Admin dashboard: manage menu items, view orders, customers and messages",
  "Trending-dishes chart computed from real order data",
  "Password reset by email with hashed, short-lived tokens",
  "One-click demo accounts with a nightly data reset",
];

export default function AboutPage() {
  return (
    <section className="py-10 md:py-16">
      <div className="container-lb">
        <h1 className="mb-5 animate-fade-up text-h1 leading-[1.2] font-bold md:text-display">About Us</h1>
        <p className="mb-12 max-w-3xl animate-fade-up text-body-lg leading-[1.4] font-light [animation-delay:80ms]">
          Lunch Box is a full-stack food-ordering app designed and developed by{" "}
          <a href="https://vaishak101.netlify.app/" target="_blank" rel="noreferrer" className="font-bold text-brand hover:underline">
            Vaishak Nair
          </a>
          . It started life as a MERN project and was rebuilt from scratch as a modern, serverless Next.js app.
        </p>

        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal className="rounded-feature border border-line p-8">
            <h2 className="mb-6 text-lead font-bold">What you can do</h2>
            <ul className="stagger space-y-3">
              {features.map((f, i) => (
                <li key={f} style={{ "--i": i } as React.CSSProperties} className="flex gap-3 text-body font-light">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-salmon" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="rounded-feature border border-line p-8">
            <h2 className="mb-6 text-lead font-bold">How it&apos;s built</h2>
            <dl className="space-y-4">
              {stack.map(([term, desc]) => (
                <div key={term} className="border-b border-line pb-4 last:border-0 last:pb-0">
                  <dt className="text-body font-bold">{term}</dt>
                  <dd className="text-small font-light">{desc}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="mt-12 flex flex-wrap gap-4">
          <Link href="/login" className="btn-cta">
            Try the live demo
          </Link>
          <a href="https://github.com/vaishak101/lunchbox-next" target="_blank" rel="noreferrer" className="btn-outline py-3 text-body">
            View the source on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}
