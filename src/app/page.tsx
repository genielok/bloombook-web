import Image from "next/image";
import Link from "next/link";
import {
  DEMO_ADMIN_EMAIL,
  DEMO_ADMIN_PASSWORD,
  categories,
  extraFeatures,
  features,
  pricingPlans,
  steps,
} from "./constants/landing";
import { HeaderComponent } from "./client/component/header";
import { FooterComponent } from "./client/component/footer";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80";

function BrowserFrame({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div
      className="overflow-hidden rounded-card border border-bloom-border bg-white"
      style={{ boxShadow: "0 24px 60px rgba(34,30,26,.12)" }}
    >
      <div className="flex items-center gap-[6px] border-b border-bloom-border bg-bloom-soft px-4 py-3">
        <span className="h-[10px] w-[10px] rounded-full bg-[#E5D6C6]" />
        <span className="h-[10px] w-[10px] rounded-full bg-[#E5D6C6]" />
        <span className="h-[10px] w-[10px] rounded-full bg-[#E5D6C6]" />
      </div>
      <Image
        src={src}
        alt={alt}
        width={1440}
        height={900}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-bloom-bg text-bloom-text">
      {/* NAV */}
      <HeaderComponent>
        <nav className="hidden items-center gap-9 text-[15px] text-[#4a4540] md:flex">
          <a href="#features" className="hover:text-bloom-text">
            Features
          </a>
          <a href="#product" className="hover:text-bloom-text">
            Product
          </a>
          <a href="#pricing" className="hover:text-bloom-text">
            Pricing
          </a>
          <a href="#demo" className="hover:text-bloom-text">
            Live demo
          </a>
        </nav>
      </HeaderComponent>

      {/* HERO */}
      <section className="bloom-container grid gap-14 py-14 md:py-[84px] md:pb-[76px] lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
        <div>
          <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.16em] text-bloom-accent-dark">
            Booking software for beauty studios
          </p>
          <h1 className="m-0 font-display text-[48px] font-medium leading-[1.02] tracking-[-0.015em] sm:text-[64px] lg:text-[82px] lg:leading-[1.0]">
            Beautiful bookings,
            <br />
            <span className="font-display-italic font-normal italic">
              effortlessly
            </span>{" "}
            managed.
          </h1>
          <p className="mt-7 max-w-[480px] text-[17px] leading-[1.6] text-bloom-muted md:text-[19px]">
            Clients find your studio, see real-time availability and book in
            seconds. You run services, staff and the whole week from one calm
            dashboard.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/client/explore"
              className="rounded-pill bg-bloom-accent px-7 py-[15px] text-[16px] font-semibold text-bloom-bg transition hover:opacity-90"
            >
              Book an appointment
            </Link>
            <Link
              href="/admin/login"
              className="rounded-pill border border-bloom-border px-6 py-[15px] text-[16px] font-semibold text-bloom-text transition hover:bg-bloom-soft"
            >
              Try the studio dashboard →
            </Link>
          </div>
          <p className="mt-5 text-[14px] text-bloom-subtle">
            Live demo · No signup needed · Sample data resets periodically
          </p>
        </div>

        <div className="relative">
          <div
            className="relative overflow-hidden rounded-card border border-bloom-border"
            style={{ aspectRatio: "4/4.4" }}
          >
            <Image
              src={HERO_IMAGE}
              alt="Stylist finishing a client's hair in a bright studio"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div
            className="absolute bottom-6 left-4 w-[248px] rounded-card border border-bloom-border bg-bloom-bg p-[18px] lg:bottom-[42px] lg:left-[-32px]"
            style={{ boxShadow: "0 18px 40px rgba(34,30,26,.12)" }}
          >
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-bloom-success">
              ● Booking confirmed
            </p>
            <p className="font-display text-[20px]">Signature Haircut</p>
            <p className="mt-1 text-[13px] text-bloom-subtle">
              Fri · 14:30 · with Mara
            </p>
            <div className="my-[14px] border-t border-bloom-border" />
            <div className="flex justify-between text-[13px]">
              <span className="text-bloom-subtle">Bloom &amp; Glow Studio</span>
              <span className="font-semibold">€55</span>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <section className="border-y border-bloom-border bg-bloom-soft">
        <div className="bloom-container flex flex-col gap-4 py-[26px] md:flex-row md:items-center md:justify-between">
          <span className="text-[13px] uppercase tracking-[0.14em] text-bloom-subtle">
            Built for independent studios
          </span>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-display text-[19px] text-[#B9A794] md:gap-[42px] md:text-[21px]">
            {categories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bloom-container py-20 md:py-24 md:pb-[88px]">
        <p className="mb-[18px] text-[13px] font-semibold uppercase tracking-[0.16em] text-bloom-accent-dark">
          What you get
        </p>
        <h2 className="m-0 mb-14 max-w-[720px] font-display text-[38px] font-medium leading-[1.05] tracking-[-0.01em] md:text-[52px]">
          Everything your studio needs, nothing it doesn&apos;t.
        </h2>
        <div className="grid border-t border-bloom-border md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`pb-2 pt-10 ${
                index === 0
                  ? "md:border-r md:border-bloom-border md:pr-9"
                  : index === 1
                    ? "md:border-r md:border-bloom-border md:px-9"
                    : "md:pl-9"
              }`}
            >
              <p className="font-display text-[22px] text-bloom-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mb-3 mt-[18px] font-display text-[28px] font-medium">
                {feature.title}
              </h3>
              <p className="m-0 text-[16px] leading-[1.65] text-bloom-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        <ul className="m-0 mt-14 grid list-none gap-x-9 gap-y-3 p-0 text-[15px] text-[#4a4540] sm:grid-cols-2 lg:grid-cols-3">
          {extraFeatures.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="text-bloom-accent">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* PRODUCT */}
      <section id="product" className="bg-[#F4EBE2]">
        <div className="bloom-container py-20 md:py-[92px]">
          <div className="mb-12 max-w-[640px]">
            <p className="mb-[18px] text-[13px] font-semibold uppercase tracking-[0.16em] text-bloom-accent-dark">
              The product
            </p>
            <h2 className="m-0 font-display text-[38px] font-medium leading-[1.05] tracking-[-0.01em] md:text-[50px]">
              Two sides, one booking.
            </h2>
            <p className="mt-[22px] text-[17px] leading-[1.6] text-bloom-muted">
              Clients get a simple three-step booking flow. Studio owners get a
              dashboard to run the day.
            </p>
          </div>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <BrowserFrame
                src="/landing/booking.png"
                alt="Customer booking flow: choosing a date and an available time slot"
              />
              <p className="mt-5 font-display text-[22px]">For clients</p>
              <p className="mt-1 text-[15px] text-bloom-muted">
                Pick a service, choose a free slot, enter contact details — done.
              </p>
            </div>
            <div>
              <BrowserFrame
                src="/landing/dashboard.png"
                alt="Studio dashboard with revenue chart and today's bookings"
              />
              <p className="mt-5 font-display text-[22px]">For studio owners</p>
              <p className="mt-1 text-[15px] text-bloom-muted">
                Today&apos;s schedule, revenue, calendar, services and staff in one
                place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works">
        <div className="bloom-container grid gap-12 py-20 md:py-[92px] lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
          <div>
            <p className="mb-[18px] text-[13px] font-semibold uppercase tracking-[0.16em] text-bloom-accent-dark">
              How it works
            </p>
            <h2 className="m-0 font-display text-[38px] font-medium leading-[1.05] tracking-[-0.01em] md:text-[50px]">
              Live in an afternoon.
            </h2>
            <p className="mt-[22px] max-w-[340px] text-[17px] leading-[1.6] text-bloom-muted">
              No developers, no setup fees. If you can fill in a form, you can
              run Bloombook.
            </p>
          </div>
          <div className="flex flex-col">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`flex gap-5 border-t border-[#DFD3C6] py-[26px] md:gap-7 ${
                  index === steps.length - 1 ? "border-b border-[#DFD3C6]" : ""
                }`}
              >
                <span className="w-[44px] flex-none font-display text-[40px] leading-none text-bloom-accent md:w-[60px] md:text-[46px]">
                  {step.number}
                </span>
                <div>
                  <h3 className="m-0 mb-2 font-display text-[24px] font-medium md:text-[26px]">
                    {step.title}
                  </h3>
                  <p className="m-0 max-w-[520px] text-[16px] leading-[1.6] text-bloom-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="border-t border-bloom-border bg-bloom-soft">
        <div className="bloom-container py-20 md:py-24 md:pb-[90px]">
          <div className="mb-14 text-center">
            <p className="mb-[18px] text-[13px] font-semibold uppercase tracking-[0.16em] text-bloom-accent-dark">
              Pricing
            </p>
            <h2 className="m-0 font-display text-[38px] font-medium leading-[1.05] tracking-[-0.01em] md:text-[52px]">
              Simple plans that grow with you.
            </h2>
            <p className="mt-4 text-[14px] text-bloom-subtle">
              Concept pricing — billing is not enabled in this demo.
            </p>
          </div>
          <div className="grid items-start gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-card p-8 ${
                  plan.highlighted
                    ? "border-[1.5px] border-bloom-accent bg-bloom-bg"
                    : "border border-bloom-border bg-bloom-bg"
                }`}
                style={
                  plan.highlighted
                    ? { boxShadow: "0 18px 44px rgba(201,149,106,.16)" }
                    : undefined
                }
              >
                {plan.highlighted && (
                  <div className="absolute -top-[13px] left-1/2 -translate-x-1/2 rounded-pill bg-bloom-accent px-[14px] py-[6px] text-[11px] font-bold uppercase tracking-[0.1em] text-bloom-bg">
                    Most popular
                  </div>
                )}
                <p className="font-display text-[24px]">{plan.name}</p>
                <div className="my-4">
                  <span className="font-display text-[54px]">{plan.price}</span>
                  <span className="text-[15px] text-bloom-subtle"> /month</span>
                </div>
                <p className="m-0 mb-6 text-[14px] text-bloom-subtle">
                  {plan.description}
                </p>
                <Link
                  href="/admin/register"
                  className={`block rounded-pill py-[13px] text-center text-[15px] font-semibold transition ${
                    plan.highlighted
                      ? "bg-bloom-accent text-bloom-bg hover:opacity-90"
                      : "border border-bloom-text text-bloom-text hover:opacity-80"
                  }`}
                >
                  Create a studio
                </Link>
                <ul className="m-0 mt-[26px] list-none p-0 text-[15px] text-[#4a4540]">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="border-t border-bloom-border py-[11px]"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE DEMO */}
      <section id="demo" className="bg-bloom-text text-bloom-bg">
        <div className="bloom-container py-20 md:py-24">
          <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.16em] text-bloom-accent">
            Try it yourself
          </p>
          <h2 className="m-0 mb-12 max-w-[720px] font-display text-[38px] font-normal leading-[1.1] tracking-[-0.01em] md:text-[50px]">
            Explore both sides of Bloombook — no signup required.
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-card border border-[#3a342e] p-8">
              <p className="font-display text-[26px]">As a client</p>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#B7A99B]">
                Browse sample studios in Berlin, Munich, Hamburg and more, pick a
                service and book a real time slot as a guest.
              </p>
              <Link
                href="/client/explore"
                className="mt-7 inline-block rounded-pill bg-bloom-accent px-6 py-[13px] text-[15px] font-semibold text-bloom-bg transition hover:opacity-90"
              >
                Explore studios →
              </Link>
            </div>
            <div className="rounded-card border border-[#3a342e] p-8">
              <p className="font-display text-[26px]">As a studio owner</p>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#B7A99B]">
                Open the dashboard with one click, or sign in with the demo
                account:
              </p>
              <p className="mt-3 break-all font-mono text-[14px] text-bloom-bg">
                {DEMO_ADMIN_EMAIL}
                <br />
                {DEMO_ADMIN_PASSWORD}
              </p>
              <Link
                href="/admin/login"
                className="mt-6 inline-block rounded-pill border border-[#6b6157] px-6 py-[13px] text-[15px] font-semibold text-bloom-bg transition hover:bg-[#2f2a25]"
              >
                Open the dashboard →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bloom-container py-20 text-center md:py-[104px]">
        <h2 className="mx-auto m-0 max-w-[820px] font-display text-[42px] font-medium leading-[1.06] tracking-[-0.015em] md:text-[64px]">
          Your studio deserves a{" "}
          <span className="font-display-italic font-normal italic">
            beautiful
          </span>{" "}
          booking page.
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/admin/register"
            className="rounded-pill bg-bloom-accent px-8 py-4 text-[16px] font-semibold text-bloom-bg transition hover:opacity-90"
          >
            Create your studio
          </Link>
          <Link
            href="/client/explore"
            className="rounded-pill border border-bloom-border px-7 py-4 text-[16px] font-semibold text-bloom-text transition hover:bg-bloom-soft"
          >
            See it as a client →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <FooterComponent></FooterComponent>
    </main>
  );
}
