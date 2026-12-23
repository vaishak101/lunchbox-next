import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Testimonials, type Testimonial } from "@/components/home/testimonials";
import dining from "@/assets/img/home/dining.jpg";
import hero from "@/assets/img/home/hero.png";
import order from "@/assets/img/home/order.jpg";
import user1 from "@/assets/img/home/user1.jpg";
import user2 from "@/assets/img/home/user2.jpg";
import user3 from "@/assets/img/home/user3.jpg";
import user4 from "@/assets/img/home/user4.jpg";
import user5 from "@/assets/img/home/user5.jpg";
import user6 from "@/assets/img/home/user6.jpg";

const features = [
  {
    title: "Fresh Food",
    icon: "/icons/fresh-food.svg",
    iconWidth: 150,
    desc: "Every dish is cooked to order in small batches from ingredients bought that morning: no reheated trays, no shortcuts. Just honest, homestyle food the way it's meant to taste.",
  },
  {
    title: "Fast Delivery",
    icon: "/icons/delivery.svg",
    iconWidth: 150,
    desc: "Orders leave our kitchen in insulated boxes within minutes of being packed, so your lunch arrives hot, on time, and exactly as the chef plated it.",
  },
  {
    title: "Dining Space",
    icon: "/icons/dining.svg",
    iconWidth: 110,
    desc: "Prefer to sit down? Our warm, relaxed dining room seats families, friends and teams. Book a table and we'll have everything ready when you arrive.",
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
      <section className="overflow-hidden pt-6 pb-16 md:pt-10 md:pb-24">
        <div className="container-lb flex flex-col-reverse items-center gap-10 md:flex-row md:justify-between md:gap-16">
          <div className="flex max-w-[600px] flex-col md:-mt-10">
            <h1 className="mb-5 animate-fade-up text-h1 leading-[1.2] font-bold md:text-display">
              Homestyle lunches, <span className="text-brand">delivered warm</span> to your door.
            </h1>
            <p className="mb-6 animate-fade-up text-body-lg leading-[1.2] font-light [animation-delay:120ms] md:text-lead">
              Fresh Indian favourites cooked to order. Browse the menu, fill your box and we&apos;ll handle the rest.
            </p>
            <div className="flex animate-fade-up flex-wrap items-center gap-5 [animation-delay:240ms]">
              <Link href="/signup" className="btn-cta min-w-[260px] py-2.5">
                Start Ordering!
              </Link>
              <Link href="/login" className="group text-body font-light">
                or try the live demo{" "}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
          <div className="w-full max-w-[300px] animate-fade-in [animation-delay:200ms] md:max-w-[400px]">
            <Image src={hero} alt="A Lunch Box meal" priority className="h-auto w-full animate-float" sizes="400px" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 md:py-20">
        <div className="container-lb">
          <Reveal>
            <h2 className="mx-auto mb-10 max-w-[600px] text-center text-[2.5rem] leading-[1.2] font-bold md:text-section">
              Our Features Section! Check it out!
            </h2>
          </Reveal>
          <ul className="grid gap-5 md:grid-cols-3">
            {features.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 120} className="h-full">
                <article className="group flex h-full flex-col items-center justify-between rounded-feature border border-line px-8 py-5 text-center transition-[transform,box-shadow,border-color] duration-500 ease-out-soft hover:-translate-y-2 hover:border-salmon hover:shadow-[0_24px_48px_-28px_rgb(85_26_139_/_0.45)]">
                  <h3 className="mb-2.5 text-lead leading-[1.2] font-bold">{f.title}</h3>
                  <div className="mb-2.5 transition-transform duration-500 ease-spring group-hover:scale-110 group-hover:-rotate-3" style={{ maxWidth: f.iconWidth }}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- static SVG icon */}
                    <img src={f.icon} alt="" width={f.iconWidth} height={f.iconWidth} className="h-auto w-full" />
                  </div>
                  <p className="text-small leading-[1.4] font-light">{f.desc}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* DINING */}
      <section className="py-16 md:py-20">
        <div className="container-lb flex flex-col items-center gap-10 md:flex-row md:gap-20">
          <Reveal className="w-full max-w-[500px] overflow-hidden rounded-pill">
            <Image
              src={dining}
              alt="The Lunch Box dining room"
              placeholder="blur"
              sizes="(min-width: 768px) 500px, 100vw"
              className="h-auto w-full transition-transform duration-[1.2s] ease-out-soft hover:scale-105"
            />
          </Reveal>
          <Reveal delay={150} className="flex max-w-[600px] flex-col">
            <h2 className="mb-2.5 text-[2.5rem] leading-[1.2] font-bold md:text-section">
              Our Dining Space, Elegant and Beautiful
            </h2>
            <p className="mb-5 text-body-lg leading-[1.3] font-light">
              Warm lighting, comfortable seating and the smell of fresh tandoor bread. Bring the family or the whole
              team and make an afternoon of it.
            </p>
            <Link href="/contact" className="btn-cta max-w-[260px] py-2.5">
              Book Now!
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ORDER */}
      <section className="py-16 md:py-20">
        <div className="container-lb flex flex-col-reverse items-center gap-10 md:flex-row md:gap-24">
          <Reveal className="flex max-w-[500px] flex-col md:-mt-10">
            <h2 className="mb-5 text-[2.5rem] leading-[1.2] font-bold md:text-section">
              Get Good Tasting Food Delivered to You!
            </h2>
            <p className="mb-5 text-body-lg leading-[1.3] font-light">
              Build your box from starters, curries, biryanis, breads and desserts, then track every order from your
              dashboard.
            </p>
            <Link href="/login" className="btn-cta max-w-[260px] py-2.5">
              Order Now!
            </Link>
          </Reveal>
          <Reveal delay={150} className="w-full max-w-[560px] overflow-hidden rounded-pill">
            <Image
              src={order}
              alt="A table of freshly cooked dishes"
              placeholder="blur"
              sizes="(min-width: 768px) 560px, 100vw"
              className="h-auto w-full transition-transform duration-[1.2s] ease-out-soft hover:scale-105"
            />
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-20">
        <div className="container-lb">
          <Reveal>
            <h2 className="mx-auto mb-10 max-w-[700px] text-center text-[2.5rem] leading-[1.2] font-bold md:mb-16 md:text-section">
              Here is what our Customers wants to Say!
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Testimonials items={testimonials} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
