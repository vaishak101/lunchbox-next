import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "About" };

const stack = [
  ["Next.js 16", "App Router, Server Components and Server Actions, deployed on Vercel"],
  ["Postgres", "Neon serverless Postgres with Drizzle ORM and SQL migrations"],
  ["Auth", "bcrypt-hashed passwords, signed httpOnly session cookies, role-based access"],
  ["Tailwind CSS 4", "Saffron Kitchen design tokens: Fraunces and DM Sans, curry-leaf green and saffron"],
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
    <>
      <section className="pt-8 pb-14 md:pt-14 md:pb-20">
        <div className="container-lb max-w-[860px]">
          <h1 className="mb-5 animate-fade-up text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.03em] md:text-display">
            A small lunch kitchen, rebuilt for the web.
          </h1>
          <p className="animate-fade-up text-lead text-muted [animation-delay:80ms]">
            Lunch Box is a full-stack food-ordering app designed and developed by{" "}
            <a href="https://vaishak101.netlify.app/" target="_blank" rel="noreferrer" className="font-semibold text-primary underline underline-offset-4">
              Vaishak Nair
            </a>
            . It started life as a MERN project and was rebuilt from scratch as a modern, serverless Next.js app.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="container-lb grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-[28px] bg-cream p-8 md:p-10">
            <h2 className="mb-6 text-[1.75rem] font-semibold">What you can do</h2>
            <ul className="stagger space-y-4">
              {features.map((f, i) => (
                <li key={f} style={{ "--i": i } as React.CSSProperties} className="flex gap-3 text-body">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs text-white" aria-hidden>
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="rounded-[28px] bg-primary p-8 text-cream md:p-10">
            <h2 className="mb-6 text-[1.75rem] font-semibold text-white">How it&apos;s built</h2>
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {stack.map(([term, desc]) => (
                <div key={term}>
                  <dt className="mb-1 font-semibold text-accent">{term}</dt>
                  <dd className="text-small text-cream/80">{desc}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <Reveal className="container-lb flex flex-col items-center text-center">
          <h2 className="mb-6 text-[2rem] font-semibold md:text-section">See it in action</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/login" className="btn-cta">
              Try the live demo
            </Link>
            <a href="https://github.com/vaishak101/lunchbox-next" target="_blank" rel="noreferrer" className="btn-outline px-6 py-3.5 text-cta">
              View the source on GitHub
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
