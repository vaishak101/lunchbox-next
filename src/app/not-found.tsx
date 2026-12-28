import Link from "next/link";
import { FreshBowlArt } from "@/components/home/feature-art";

export default function NotFound() {
  return (
    <main className="container-lb flex flex-1 flex-col items-center justify-center py-20 text-center">
      <div className="mb-6 size-40 animate-fade-up">
        <FreshBowlArt />
      </div>
      <p className="mb-2 animate-fade-up font-display text-[1.25rem] font-semibold text-accent-ink [animation-delay:60ms]">404</p>
      <h1 className="mb-3 animate-fade-up text-[2.5rem] leading-tight font-semibold tracking-[-0.02em] [animation-delay:100ms] md:text-h1">
        This plate is empty
      </h1>
      <p className="mb-8 max-w-md animate-fade-up text-body-lg text-muted [animation-delay:160ms]">
        The page you&apos;re looking for isn&apos;t on the menu. Let&apos;s get you back to the good stuff.
      </p>
      <Link href="/" className="btn-cta animate-fade-up [animation-delay:220ms]">
        Back to home
      </Link>
    </main>
  );
}
