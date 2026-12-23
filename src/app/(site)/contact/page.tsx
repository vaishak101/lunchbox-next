import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import contact from "@/assets/img/contact.jpg";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  return (
    <section className="py-10 md:py-16">
      <div className="container-lb">
        <h2 className="mb-5 animate-fade-up text-h1 leading-[1.2] font-bold md:text-display">Contact Us</h2>
        <p className="mb-5 animate-fade-up text-body-lg leading-[1.2] font-light [animation-delay:80ms] md:text-lead">
          Send us a message we will contact you!
        </p>

        {/* Original: white→transparent 75° split over contact.jpg, 1px black border, 20px radius */}
        <div className="relative isolate animate-scale-in overflow-hidden rounded-pill border border-black [animation-delay:160ms]">
          <Image
            src={contact}
            alt=""
            fill
            placeholder="blur"
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-white/90 md:bg-[linear-gradient(75deg,rgb(255_255_255_/_0.92)_0%,rgb(255_255_255_/_0.92)_50%,transparent_50%)]" />
          <div className="px-6 py-10 md:px-12">
            <div className="md:max-w-[40%]">
              <ContactForm />
              <p className="mt-6 text-sm font-light">Demo site: messages are visible to demo admins and cleared nightly.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
