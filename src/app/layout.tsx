import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { ViewTransition } from "react";
import { ToastProvider } from "@/components/toast";
import "./globals.css";

// Self-hosted at build time by next/font: no request to Google from visitors.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lunch Box | Homestyle lunches, delivered warm",
    template: "%s | Lunch Box",
  },
  description:
    "Lunch Box is a full-stack food ordering demo built with Next.js, Postgres and Drizzle by Vaishak Nair.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <ToastProvider>
          <ViewTransition>{children}</ViewTransition>
        </ToastProvider>
      </body>
    </html>
  );
}
