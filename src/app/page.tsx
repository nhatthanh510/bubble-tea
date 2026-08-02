import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, Clock, Mail, MapPin, Phone, ShoppingBag } from "lucide-react";
import { AnchorButton } from "@/components/ui/button";
import { IconMedallion } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ExternalLinks } from "@/components/external-links";
import { StoreMap } from "@/components/store-map";
import { contact, location, openingHours, site } from "@/content/site";
import { gallery, hero, values, visit, whyBobaHouse } from "@/content/landing";
import { media } from "@/lib/media";
import { JsonLd, breadcrumbJsonLd, restaurantJsonLd } from "@/lib/structured-data";

/** Scene key → photograph, so content stays data and rendering stays here. */
const scenePhotos = {
  ingredients: media.whyIngredients,
  snacks: media.whySnacks,
  interior: media.whyCommunity,
} as const;

export default function LandingPage() {
  return (
    <>
      <JsonLd data={restaurantJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />
      <Hero />
      <WhyBobaHouse />
      <ShopGallery />
      <Values />
      <VisitOurHouse />
    </>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────────────
   DESIGN.md §5 — asymmetric split, copy column narrower than the image.      */

function Hero() {
  return (
    <section className="bg-canvas py-(--spacing-section)">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <Reveal>
            <p className="inline-flex items-center rounded-full bg-caramel-tint px-4 py-2 text-meta font-medium text-mocha">
              {site.provenance}
            </p>
          </Reveal>

          {/* DESIGN.md §8 #5 reversed: the inline headline image pushed
              "& Bites:" onto its own line at most widths, so the headline read
              as three ragged lines. Two clean lines beat the flourish. */}
          <Reveal index={1}>
            <h1 className="mt-6 text-display font-bold text-balance text-ink">
              {hero.headline}
              <br />
              <span className="font-editorial font-normal text-mocha">
                {hero.headlineEditorial}
              </span>
            </h1>
          </Reveal>

          <Reveal index={2}>
            <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-cocoa">
              {hero.body}
            </p>
          </Reveal>

          <Reveal index={3}>
            <div className="mt-9 flex flex-wrap gap-3">
              <AnchorButton
                href={contact.uberEatsHref}
                target="_blank"
                rel="noreferrer"
              >
                <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={1.75} />
                Order on Uber Eats
              </AnchorButton>
              <AnchorButton href={contact.phoneHref} variant="outline">
                <Phone aria-hidden="true" className="size-4" strokeWidth={1.75} />
                Call {contact.phoneDisplay}
              </AnchorButton>
            </div>
          </Reveal>
        </div>

        <Reveal index={2} className="lg:justify-self-end">
          {/* §6 — the single perpetual micro-loop on the page. */}
          <div className="hero-drift">
            <Image
              src={media.heroCups.src}
              alt={media.heroCups.alt}
              width={media.heroCups.width}
              height={media.heroCups.height}
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="aspect-video w-full rounded-card bg-band object-cover shadow-[var(--shadow-lift)]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Why Boba House ───────────────────────────────────────────────────────
   DESIGN.md §8 #1 — Stitch used three equal columns; rendered as a two-column
   zig-zag with the image alternating sides.                                  */

function WhyBobaHouse() {
  return (
    <section
      aria-labelledby="why-heading"
      className="bg-band py-(--spacing-section)"
    >
      <div className="container-page">
        <SectionHeading id="why-heading" title="Why Boba House?" />

        <div className="mt-12 flex flex-col gap-12 lg:gap-14">
          {whyBobaHouse.map((entry, index) => {
            const shot = scenePhotos[entry.scene];
            return (
              <Reveal
                key={entry.title}
                index={index}
                className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14"
              >
                <div
                  className={
                    entry.side === "left" ? "lg:order-2 lg:pl-4" : "lg:pr-4"
                  }
                >
                  <IconMedallion name={entry.icon} />
                  <h3 className="mt-4 text-card-title font-semibold text-ink">
                    {entry.title}
                  </h3>
                  <p className="mt-2 max-w-[46ch] leading-[1.6] text-cocoa">
                    {entry.body}
                  </p>
                </div>

                <div
                  className={[
                    "overflow-hidden rounded-card",
                    entry.side === "left" ? "lg:order-1" : undefined,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="aspect-[3/2] max-h-72 w-full bg-band object-cover transition-transform duration-500 ease-[var(--ease-spring)] hover:scale-[1.03]"
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Shop Gallery ─────────────────────────────────────────────────────────
   Asymmetric grid straight from the mockup: one tall feature, two stacked.   */

function ShopGallery() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-canvas py-(--spacing-section)"
    >
      <div className="container-page">
        <SectionHeading
          id="gallery-heading"
          title={gallery.heading}
          subtitle={gallery.subheading}
          action={
            <a
              href={contact.uberEatsHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-ink underline-offset-4 hover:underline"
            >
              {gallery.ctaLabel}
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </a>
          }
        />

        {/* Fixed band height on desktop keeps the feature image from stretching
            to the combined height of the two stacked images. */}
        <div className="mt-12 grid gap-5 lg:h-[32rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal className="relative overflow-hidden rounded-card lg:h-full">
            <Image
              src={media.galleryFeature.src}
              alt={media.galleryFeature.alt}
              width={media.galleryFeature.width}
              height={media.galleryFeature.height}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="aspect-[4/3] w-full bg-band object-cover lg:h-full"
            />
            {/* §4 — caption chip sits inside the padding box, not over the subject. */}
            <span className="absolute bottom-4 left-4 rounded-full bg-card/95 px-3 py-1.5 text-[0.875rem] font-medium text-ink">
              {gallery.featureCaption}
            </span>
          </Reveal>

          <div className="grid gap-5 lg:h-full lg:grid-rows-2">
            {[media.gallerySnacks, media.galleryInterior].map((shot, index) => (
              <Reveal
                key={shot.src}
                index={index + 1}
                className="overflow-hidden rounded-card lg:min-h-0"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[8/5] w-full bg-band object-cover transition-transform duration-500 ease-[var(--ease-spring)] hover:scale-[1.03] lg:h-full"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Values ───────────────────────────────────────────────────────────────
   DESIGN.md §8 #2 — three equal columns in Stitch; rendered as an offset row
   on border-top dividers so it reads differently from the zig-zag above.     */

function Values() {
  return (
    <section
      aria-label="What we stand for"
      className="bg-band pb-(--spacing-section)"
    >
      {/* Unequal columns keep this off the banned three-equal-card grid without
          the staircase offsets, which just read as broken alignment. */}
      <div className="container-page grid gap-x-10 gap-y-10 border-t border-hairline pt-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-x-16">
        {values.map((value, index) => (
          <Reveal
            key={value.title}
            index={index}
            className={[
              "flex gap-4",
              index === 2 ? "sm:col-span-2 lg:col-span-1" : undefined,
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <span className="shrink-0">
              <IconMedallion name={value.icon} />
            </span>
            <div>
              <h3 className="text-card-title font-semibold text-ink">
                {value.title}
              </h3>
              <p className="mt-2 max-w-[42ch] leading-[1.6] text-cocoa">
                {value.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Visit Our House ──────────────────────────────────────────────────────── */

function VisitOurHouse() {
  return (
    <section
      aria-labelledby="visit-heading"
      className="bg-canvas py-(--spacing-section)"
    >
      <div className="container-page">
        <Reveal className="overflow-hidden rounded-card border border-hairline bg-card shadow-[var(--shadow-card)]">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <h2 id="visit-heading" className="text-section font-semibold text-ink">
                {visit.heading}
              </h2>

              <dl className="mt-8 flex flex-col gap-7">
                <DetailRow
                  icon={<MapPin aria-hidden="true" className="size-5" strokeWidth={1.75} />}
                  term="Our Location"
                >
                  <span className="block font-mono text-[0.9375rem] leading-relaxed text-cocoa">
                    {location.street}
                    <br />
                    {location.cityLine}
                  </span>
                </DetailRow>

                <DetailRow
                  icon={<Clock aria-hidden="true" className="size-5" strokeWidth={1.75} />}
                  term="Opening Hours"
                >
                  <span className="block font-mono text-[0.9375rem] leading-relaxed text-cocoa">
                    {openingHours.map((entry) => (
                      <span key={entry.days} className="block">
                        {entry.days}: {entry.hours}
                      </span>
                    ))}
                  </span>
                </DetailRow>

                <DetailRow
                  icon={<Mail aria-hidden="true" className="size-5" strokeWidth={1.75} />}
                  term="Contact Us"
                >
                  <span className="flex flex-col font-mono text-[0.9375rem] leading-relaxed">
                    <a
                      href={contact.emailHref}
                      className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline"
                    >
                      {contact.email}
                    </a>
                    <a
                      href={contact.phoneHref}
                      className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </span>
                </DetailRow>
              </dl>

              <AnchorButton
                href={location.directionsHref}
                target="_blank"
                rel="noreferrer"
                variant="mocha"
                className="mt-10"
              >
                {visit.ctaLabel}
              </AnchorButton>

              {/* Same three destinations as the footer, reachable without
                  scrolling to the bottom of the page. */}
              <div className="mt-8 border-t border-hairline pt-6">
                <h3 className="text-meta font-medium text-cocoa uppercase">
                  Find us elsewhere
                </h3>
                <ExternalLinks tone="card" className="mt-3" />
              </div>
            </div>

            <StoreMap className="min-h-72 w-full lg:h-full" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DetailRow({
  icon,
  term,
  children,
}: {
  icon: ReactNode;
  term: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 shrink-0 text-mocha">{icon}</span>
      <div>
        <dt className="font-medium text-ink">{term}</dt>
        <dd className="mt-1">{children}</dd>
      </div>
    </div>
  );
}
