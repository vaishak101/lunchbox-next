import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line py-5">
      <div className="container-lb flex flex-col items-center justify-between gap-3 sm:flex-row">
        <Link href="/">
          <h2 className="text-[2rem] font-bold">
            Lunch <span className="text-brand">Box</span>
          </h2>
        </Link>
        <p className="text-center text-[0.875rem] leading-tight font-light">
          This project is designed and developed by{" "}
          <a
            href="https://vaishak101.netlify.app/"
            target="_blank"
            rel="noreferrer"
            className="text-[1rem] font-bold underline-offset-4 hover:underline"
          >
            Vaishak Nair!
          </a>
        </p>
      </div>
    </footer>
  );
}
