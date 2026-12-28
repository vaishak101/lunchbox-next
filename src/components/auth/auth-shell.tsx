import Image, { type StaticImageData } from "next/image";
import dining from "@/assets/img/home/dining.jpg";

/**
 * Shared frame for the auth pages: form column on the left, a photo panel
 * on the right (large screens). `aside` (the demo buttons) sits above the form.
 */
export function AuthShell({
  title,
  description,
  children,
  aside,
  photo = dining,
  caption = "Cooked to order, every day.",
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
  photo?: StaticImageData;
  caption?: string;
}) {
  return (
    <section className="py-8 md:py-14">
      <div className="container-lb grid items-stretch gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div className="mx-auto w-full max-w-[560px] lg:mx-0 lg:py-6">
          <h1 className="mb-2 animate-fade-up text-[2.25rem] leading-tight font-semibold tracking-[-0.02em] md:text-h1">
            {title}
          </h1>
          <p className="mb-8 animate-fade-up text-body-lg text-muted [animation-delay:80ms]">{description}</p>
          {aside && (
            <div className="mb-8 animate-fade-up [animation-delay:140ms]">
              {aside}
              <p className="mt-8 flex items-center gap-4 text-small text-muted">
                <span className="h-px flex-1 bg-line" aria-hidden />
                or use your email
                <span className="h-px flex-1 bg-line" aria-hidden />
              </p>
            </div>
          )}
          <div className="animate-fade-up [animation-delay:200ms]">{children}</div>
        </div>

        <div className="relative hidden min-h-[560px] animate-fade-in overflow-hidden rounded-[28px] [animation-delay:200ms] lg:block">
          <Image src={photo} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 520px, 0px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/20 to-transparent" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 p-8 text-white">
            <p className="font-display text-[2rem] leading-tight font-semibold">{caption}</p>
            <p className="mt-2 text-small text-white/80">Lunch Box · homestyle Indian lunches</p>
          </div>
        </div>
      </div>
    </section>
  );
}
