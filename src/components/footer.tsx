import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line py-8">
      <div className="container-lb flex flex-col items-center justify-between gap-4 sm:flex-row">
        <Link href="/" className="font-display text-[1.75rem] font-semibold tracking-tight">
          Lunch <span className="text-accent-ink">Box</span>
        </Link>
        <div className="text-center text-small text-muted sm:text-right">
          <p>
            Designed and developed by{" "}
            <a
              href="https://vaishak101.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-ink underline-offset-4 hover:underline"
            >
              Vaishak Nair
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
