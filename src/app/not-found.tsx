import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-lb flex flex-1 flex-col items-center justify-center gap-8 py-24 text-center">
      <p className="animate-fade-up text-[7rem] leading-none font-bold text-brand">404</p>
      <h1 className="animate-fade-up text-h1 font-bold [animation-delay:80ms]">Page Not Found</h1>
      <p className="animate-fade-up text-body-lg font-light [animation-delay:160ms]">
        This plate is empty. Let&apos;s get you back to the good stuff.
      </p>
      {/* Original .page-404 a: salmon border pill, fills on hover */}
      <Link
        href="/"
        className="animate-fade-up rounded-pill border border-salmon px-5 py-5 text-small font-bold transition-colors duration-200 [animation-delay:240ms] hover:bg-salmon"
      >
        Go to HomePage
      </Link>
    </main>
  );
}
