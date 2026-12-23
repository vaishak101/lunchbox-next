import type { Metadata } from "next";
import localFont from "next/font/local";
import { ViewTransition } from "react";
import { ToastProvider } from "@/components/toast";
import "./globals.css";

const rubik = localFont({
  src: [
    { path: "./fonts/Rubik-Light.woff", weight: "300", style: "normal" },
    { path: "./fonts/Rubik-Regular.woff", weight: "400", style: "normal" },
    { path: "./fonts/Rubik-Bold.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lunch Box | Fresh food, delivered",
    template: "%s | Lunch Box",
  },
  description:
    "Lunch Box is a full-stack food ordering demo built with Next.js, Postgres and Drizzle by Vaishak Nair.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={rubik.variable}>
      <body className="flex min-h-dvh flex-col">
        <ToastProvider>
          <ViewTransition>{children}</ViewTransition>
        </ToastProvider>
      </body>
    </html>
  );
}
