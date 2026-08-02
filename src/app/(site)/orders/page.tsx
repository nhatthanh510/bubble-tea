import type { Metadata } from "next";
import Image from "next/image";
import { Phone, ShoppingBag } from "lucide-react";
import { AnchorButton } from "@/components/ui/button";
import { IconMedallion } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { contact, openingHours } from "@/content/site";
import {
  callAhead,
  freshnessPromise,
  ordersHero,
  uberEatsSteps,
} from "@/content/ordering";
import { media } from "@/lib/media";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";

const title = "How to Order — Delivery & Pickup in Launceston";
const description =
  "Order Boba House on Uber Eats for delivery or pickup, or call 0481 816 454 during trading hours. Open Mon–Sat 10am–5pm, Sun 11am–4:30pm at 155 Charles Street.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/orders" },
  openGraph: { title, description, url: "/orders", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export default function OrdersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How to Order", path: "/orders" },
        ])}
      />
      <Hero />
      <OrderRoutes />
      <FreshnessPromise />
    </>
  );
}

function Hero() {
  return (
    <section className="bg-canvas py-(--spacing-section)">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <Reveal>
            <h1 className="text-display font-bold text-ink">
              {ordersHero.headline}{" "}
              <span className="text-caramel">{ordersHero.headlineAccent}</span>
            </h1>
          </Reveal>
          <Reveal index={1}>
            <p className="mt-6 max-w-[54ch] text-[1.0625rem] leading-[1.65] text-cocoa">
              {ordersHero.body}
            </p>
          </Reveal>
        </div>

        <Reveal index={2} className="lg:justify-self-end">
          <Image
            src={media.ordersCounter.src}
            alt={media.ordersCounter.alt}
            width={media.ordersCounter.width}
            height={media.ordersCounter.height}
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[4/3] max-h-80 w-full rounded-card bg-band object-cover shadow-[var(--shadow-lift)]"
          />
        </Reveal>
      </div>
    </section>
  );
}

function OrderRoutes() {
  return (
    <section aria-label="Ways to order" className="bg-band py-(--spacing-section)">
      <div className="container-page grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Reveal className="rounded-card border border-hairline bg-card p-8 shadow-[var(--shadow-card)] sm:p-10">
          <p className="text-meta font-medium text-mocha uppercase">
            {uberEatsSteps.eyebrow}
          </p>
          <h2 className="mt-3 text-section font-semibold text-ink">
            {uberEatsSteps.heading}
          </h2>

          <ol className="mt-8 flex flex-col gap-7">
            {uberEatsSteps.steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-caramel-tint font-mono text-[0.875rem] font-medium text-mocha">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-medium text-ink">{step.title}</h3>
                  <p className="mt-1 max-w-[58ch] leading-relaxed text-cocoa">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <AnchorButton
            href={contact.uberEatsHref}
            target="_blank"
            rel="noreferrer"
            className="mt-9"
          >
            <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={1.75} />
            {uberEatsSteps.ctaLabel}
          </AnchorButton>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal
            index={1}
            className="rounded-card border border-hairline bg-card p-8 shadow-[var(--shadow-card)]"
          >
            <h2 className="text-card-title font-semibold text-ink">Store Hours</h2>
            <dl className="mt-5 flex flex-col gap-3">
              {openingHours.map((entry) => (
                <div
                  key={entry.days}
                  className="flex items-baseline justify-between gap-4 border-t border-hairline pt-3 first:border-t-0 first:pt-0"
                >
                  <dt className="text-[0.9375rem] text-cocoa">{entry.days}</dt>
                  <dd className="font-mono text-[0.9375rem] tabular-nums text-ink">
                    {entry.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal
            index={2}
            className="rounded-card border border-hairline bg-card p-8 shadow-[var(--shadow-card)]"
          >
            <h2 className="text-card-title font-semibold text-ink">
              {callAhead.heading}
            </h2>
            <p className="mt-3 leading-relaxed text-cocoa">{callAhead.body}</p>
            <AnchorButton
              href={contact.phoneHref}
              variant="mocha"
              className="mt-6 w-full"
            >
              <Phone aria-hidden="true" className="size-4" strokeWidth={1.75} />
              {callAhead.ctaLabel}
            </AnchorButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* DESIGN.md §8 #2 — Stitch drew this as three equal columns. Rendered as one
   divider row on unequal columns, matching the landing page's values row. The
   staggered top offsets this used to carry just read as broken alignment. */
function FreshnessPromise() {
  return (
    <section
      aria-labelledby="freshness-heading"
      className="bg-canvas py-(--spacing-section)"
    >
      <div className="container-page">
        <SectionHeading
          id="freshness-heading"
          title={freshnessPromise.heading}
          subtitle={freshnessPromise.subheading}
        />

        <div className="mt-12 grid gap-x-10 gap-y-10 border-t border-hairline pt-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-x-16">
          {freshnessPromise.items.map((entry, index) => (
            <Reveal
              key={entry.title}
              index={index}
              className={[
                "flex gap-4",
                index === 2 ? "sm:col-span-2 lg:col-span-1" : undefined,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className="shrink-0">
                <IconMedallion name={entry.icon} />
              </span>
              <div>
                <h3 className="text-card-title font-semibold text-ink">
                  {entry.title}
                </h3>
                <p className="mt-2 max-w-[42ch] leading-[1.6] text-cocoa">
                  {entry.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
