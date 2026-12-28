import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { DiningArt, FreshBowlArt, TiffinArt } from "@/components/home/feature-art";
import { Testimonials, type Testimonial } from "@/components/home/testimonials";
import dining from "@/assets/img/home/dining.jpg";
import thali from "@/assets/img/home/thali.jpg";
import order from "@/assets/img/home/order.jpg";
import user1 from "@/assets/img/home/user1.jpg";
import user2 from "@/assets/img/home/user2.jpg";
import user3 from "@/assets/img/home/user3.jpg";
import user4 from "@/assets/img/home/user4.jpg";
import user5 from "@/assets/img/home/user5.jpg";
import user6 from "@/assets/img/home/user6.jpg";

const features = [
  {
    title: "Fresh, never reheated",
    Art: FreshBowlArt,
    desc: "Every dish is cooked to order in small batches from ingredients bought that morning. Honest, homestyle food the way it's meant to taste.",
  },
  {
    title: "Hot at your door",
    Art: TiffinArt,
    desc: "Orders leave the kitchen in insulated tiffins minutes after packing, so lunch arrives hot, on time and exactly as the chef plated it.",
  },
  {
    title: "A table waiting",
    Art: DiningArt,
    desc: "Prefer to sit down? Our warm dining room seats families, friends and teams. Book ahead and we'll have everything ready.",
  },
];

const testimonials: Testimonial[] = [
  { name: "Audrey Romero", photo: user1, quote: "The butter chicken tastes like it came from my grandmother's kitchen. Lunch Box is now a fixture of my work week." },
  { name: "Brennan Moore", photo: user2, quote: "Ordering takes thirty seconds and the food is always hot when it arrives. The biryani alone is worth it." },
  { name: "Andrea Neal", photo: user3, quote: "We booked the dining space for a team lunch. Lovely room, great service, and everyone left very happy." },
  { name: "Austin Montgomery", photo: user4, quote: "Finally a lunch service with real vegetarian variety. The dal makhani and garlic naan are perfect together." },
  { name: "Lily Hansen", photo: user5, quote: "Portions are generous, prices are fair, and the gulab jamun is dangerously good. Highly recommend!" },
  { name: "Justin Fleming", photo: user6, quote: "Clean, simple and fast. I can see my past orders and reorder my favourites in a couple of clicks." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-8 pb-20 md:pt-14 md:pb-28">
        <div className="container-lb grid items-center gap-14 md:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col">
            <span className="eyebrow mb-6 animate-fade-up">
              <span className="size-2 rounded-full bg-accent" aria-hidden /> Fresh Indian lunches · cooked to order
            </span>
            <h1 className="mb-6 animate-fade-up text-[2.75rem] leading-[1.04] font-semibold tracking-[-0.03em] [animation-delay:80ms] md:text-display">
              Homestyle lunches, delivered <em className="text-accent-ink">warm.</em>
            </h1>
            <p className="mb-8 max-w-[34rem] animate-fade-up text-lead text-muted [animation-delay:160ms]">
              Curries, biryanis, breads and desserts from one small kitchen. Fill your box in a minute and we&apos;ll
              handle the rest.
            </p>
            <div className="flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:240ms]">
              <Link href="/signup" className="btn-cta">
                Start ordering
              </Link>
              <Link href="/login" className="btn-outline px-6 py-3.5 text-cta">
                Try the live demo
              </Link>
            </div>
            <dl className="mt-10 flex animate-fade-up gap-8 text-small text-muted [animation-delay:320ms]">
              {[
                ["18", "dishes on the menu"],
                ["5", "categories"],
                ["30 min", "kitchen to door"],
              ].map(([n, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd>
                    <span className="block font-display text-[1.75rem] leading-none font-semibold text-ink">{n}</span>
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Plate visual */}
          <div className="relative mx-auto aspect-square w-full max-w-[460px] animate-fade-in [animation-delay:200ms]">
            <div className="absolute inset-[6%] rounded-full bg-accent-soft" aria-hidden />
            <div
              className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-accent/50"
              aria-hidden
            />
            <div className="absolute inset-[9%] animate-float overflow-hidden rounded-full shadow-[0_30px_60px_-20px_rgb(31_42_31_/_0.45)] ring-8 ring-surface">
              <Image
                src={thali}
                alt="A thali with biryani, dal, curries, raita and gulab jamun, with a basket of rotis and puris"
                priority
                placeholder="blur"
                sizes="(min-width: 768px) 380px, 75vw"
                className="size-full object-cover object-[50%_72%]"
              />
            </div>
            <span className="absolute top-[8%] -left-2 animate-fade-up rounded-full bg-surface px-4 py-2 text-small font-semibold shadow-[0_12px_30px_-12px_rgb(31_42_31_/_0.35)] [animation-delay:500ms] md:-left-6">
              <span className="text-accent" aria-hidden>●</span> Cooked to order
            </span>
            <span className="absolute right-0 bottom-[12%] animate-fade-up rounded-full bg-primary px-4 py-2 text-small font-semibold text-white shadow-[0_12px_30px_-12px_rgb(31_77_58_/_0.6)] [animation-delay:650ms] md:-right-4">
              Hot in 30 min
            </span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-lb">
          <Reveal className="mx-auto mb-14 max-w-[640px] text-center">
            <p className="mb-3 text-small font-semibold tracking-[0.14em] text-accent-ink uppercase">Why Lunch Box</p>
            <h2 className="text-[2.25rem] font-semibold md:text-section">Good food, without the fuss</h2>
          </Reveal>
          <ul className="grid gap-6 md:grid-cols-3">
            {features.map(({ title, Art, desc }, i) => (
              <Reveal as="li" key={title} delay={i * 120} className="h-full">
                <article className="group flex h-full flex-col rounded-pill border border-line bg-cream p-4 pb-7 transition-[transform,box-shadow] duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-30px_rgb(31_42_31_/_0.45)]">
                  <div className="mb-6 grid h-52 place-items-center rounded-card bg-surface">
                    <div className="size-44 transition-transform duration-500 ease-spring group-hover:scale-110 group-hover:-rotate-2">
                      <Art />
                    </div>
                  </div>
                  <h3 className="mb-2 px-3 text-[1.5rem] leading-tight font-semibold">{title}</h3>
                  <p className="px-3 text-body text-muted">{desc}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* DINING */}
      <section className="py-20 md:py-28">
        <div className="container-lb grid items-center gap-12 md:grid-cols-2 md:gap-20">
          <Reveal className="relative">
            <div className="absolute -inset-3 -rotate-2 rounded-[28px] bg-primary-soft" aria-hidden />
            <div className="relative overflow-hidden rounded-pill">
              <Image
                src={dining}
                alt="The Lunch Box dining room"
                placeholder="blur"
                sizes="(min-width: 768px) 560px, 100vw"
                className="h-auto w-full transition-transform duration-[1.2s] ease-out-soft hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal delay={150} className="flex flex-col">
            <p className="mb-3 text-small font-semibold tracking-[0.14em] text-accent-ink uppercase">Dine in</p>
            <h2 className="mb-4 text-[2.25rem] font-semibold md:text-section">A warm room for long lunches</h2>
            <p className="mb-8 text-body-lg text-muted">
              Soft lighting, comfortable seating and the smell of fresh tandoor bread. Bring the family or the whole
              team and make an afternoon of it.
            </p>
            <Link href="/contact" className="btn-cta self-start">
              Book a table
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ORDER */}
      <section className="pb-20 md:pb-28">
        <div className="container-lb">
          <div className="grid items-center gap-12 overflow-hidden rounded-[32px] bg-primary p-8 text-cream md:grid-cols-2 md:gap-16 md:p-14">
            <Reveal className="flex flex-col">
              <p className="mb-3 text-small font-semibold tracking-[0.14em] text-accent uppercase">Order in</p>
              <h2 className="mb-4 text-[2.25rem] font-semibold text-white md:text-section">
                Build your box. Track every order.
              </h2>
              <p className="mb-8 text-body-lg text-cream/80">
                Pick from starters, curries, biryanis, breads and desserts, check out in one tap, and see your full
                order history on your dashboard.
              </p>
              <Link
                href="/login"
                className="btn-cta self-start bg-accent text-ink shadow-none hover:bg-accent-soft"
              >
                Order now
              </Link>
            </Reveal>
            <Reveal delay={150} className="overflow-hidden rounded-pill">
              <Image
                src={order}
                alt="A table of freshly cooked dishes"
                placeholder="blur"
                sizes="(min-width: 768px) 520px, 100vw"
                className="h-auto w-full transition-transform duration-[1.2s] ease-out-soft hover:scale-105"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="pb-20 md:pb-28">
        <div className="container-lb">
          <Reveal className="mx-auto mb-6 max-w-[640px] text-center">
            <p className="mb-3 text-small font-semibold tracking-[0.14em] text-accent-ink uppercase">Regulars</p>
            <h2 className="text-[2.25rem] font-semibold md:text-section">What our diners say</h2>
          </Reveal>
          <Reveal delay={100}>
            <Testimonials items={testimonials} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
