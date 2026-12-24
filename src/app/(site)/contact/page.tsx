import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import contact from "@/assets/img/contact.jpg";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  return (
    <section className="py-8 md:py-14">
      <div className="container-lb grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h1 className="mb-3 animate-fade-up text-[2.5rem] leading-tight font-semibold tracking-[-0.02em] md:text-section">
            Say hello
          </h1>
          <p className="mb-8 max-w-[34rem] animate-fade-up text-body-lg text-muted [animation-delay:80ms]">
            Booking a table, planning a team lunch or just want to tell us about your favourite dish? Send a note and
            we&apos;ll get back to you.
          </p>
          <div className="relative animate-scale-in [animation-delay:160ms]">
            <div className="absolute -inset-3 rotate-2 rounded-[30px] bg-accent-soft" aria-hidden />
            <div className="relative overflow-hidden rounded-pill">
              <Image
                src={contact}
                alt="Freshly served dishes at Lunch Box"
                placeholder="blur"
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="animate-fade-up rounded-[28px] border border-line bg-surface p-6 shadow-[0_30px_60px_-44px_rgb(31_42_31_/_0.55)] [animation-delay:200ms] sm:p-8 lg:mt-4">
          <h2 className="mb-1 text-[1.5rem] font-semibold">Send us a message</h2>
          <p className="mb-6 text-small text-muted">We usually reply within a day.</p>
          <ContactForm />
          <p className="mt-6 text-xs text-muted">
            Demo site: messages are visible to demo admins and cleared nightly.
          </p>
        </div>
      </div>
    </section>
  );
}
