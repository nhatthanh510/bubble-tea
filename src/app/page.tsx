import type { ReactNode } from "react";
import { ArrowRight, Clock, Mail, MapPin, Phone, ShoppingBag } from "lucide-react";
import { AnchorButton } from "@/components/ui/button";
import { IconMedallion } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { contact, location, openingHours, site } from "@/content/site";
import { gallery, hero, values, visit, whyBobaHouse } from "@/content/landing";
import {
  CupRowScene,
  DrinkArt,
  IngredientsScene,
  InteriorScene,
  MapArt,
  SnackScene,
} from "@/lib/artwork";

/** Scene key → component, so content stays data and rendering stays here. */
const scenes = {
  ingredients: IngredientsScene,
  snacks: SnackScene,
  interior: InteriorScene,
} as const;

export default function LandingPage() {
  return (
    <>
      <Hero />
      <WhyBobaHouse />
      <ShopGallery />
      <Values />
      <VisitOurHouse />
    </>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────────────
   DESIGN.md §5 — asymmetric split, copy column narrower than the image.
   DESIGN.md §8 #5 — inline image typography inside the headline.            */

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

          <Reveal index={1}>
            <h1 className="mt-6 text-display font-bold text-ink">
              Boba
              <span className="mx-3 hidden align-middle md:inline-block">
                <DrinkArt
                  name="brown sugar"
                  vessel="milk"
                  className="size-[0.78em] rounded-[0.28em] align-middle"
                />
              </span>
              &amp; Bites:
              <br />
              <span className="font-editorial font-normal text-mocha">
                {hero.headlineEditorial}
              </span>
            </h1>
          </Reveal>

          {/* Under 768px the inline image drops below the headline. */}
          <Reveal index={2} className="mt-5 md:hidden">
            <DrinkArt
              name="brown sugar"
              vessel="milk"
              className="size-16 rounded-2xl"
            />
          </Reveal>

          <Reveal index={3}>
            <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-cocoa">
              {hero.body}
            </p>
          </Reveal>

          <Reveal index={4}>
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
            <CupRowScene className="aspect-[4/3] w-full rounded-card shadow-[var(--shadow-lift)]" />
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

        <div className="mt-14 flex flex-col gap-14 lg:gap-16">
          {whyBobaHouse.map((entry, index) => {
            const Scene = scenes[entry.scene];
            return (
              <Reveal
                key={entry.title}
                index={index}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <div className={entry.side === "left" ? "lg:order-2" : undefined}>
                  <IconMedallion name={entry.icon} />
                  <h3 className="mt-5 text-card-title font-semibold text-ink">
                    {entry.title}
                  </h3>
                  <p className="mt-3 max-w-[52ch] leading-[1.65] text-cocoa">
                    {entry.body}
                  </p>
                </div>

                <Scene
                  className={[
                    "aspect-[16/10] max-h-80 w-full rounded-card",
                    entry.side === "left" ? "lg:order-1" : undefined,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                />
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
            <CupRowScene className="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
            {/* §4 — caption chip sits inside the padding box, not over the subject. */}
            <span className="absolute bottom-4 left-4 rounded-full bg-card/95 px-3 py-1.5 text-[0.875rem] font-medium text-ink">
              {gallery.featureCaption}
            </span>
          </Reveal>

          <div className="grid gap-5 lg:h-full lg:grid-rows-2">
            {[SnackScene, InteriorScene].map((Scene, index) => (
              <Reveal
                key={index}
                index={index + 1}
                className="overflow-hidden rounded-card lg:min-h-0"
              >
                <Scene className="aspect-[8/5] w-full lg:aspect-auto lg:h-full" />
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
  const offsets = ["lg:mt-0", "lg:mt-12", "lg:mt-24"];

  return (
    <section
      aria-label="What we stand for"
      className="bg-band py-(--spacing-section)"
    >
      <div className="container-page grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {values.map((value, index) => (
          <Reveal
            key={value.title}
            index={index}
            className={[
              "border-t border-hairline pt-8",
              offsets[index],
              index === 2 ? "md:col-span-2 lg:col-span-1" : undefined,
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <IconMedallion name={value.icon} />
            <h3 className="mt-5 text-card-title font-semibold text-ink">
              {value.title}
            </h3>
            <p className="mt-3 max-w-[46ch] leading-[1.65] text-cocoa">
              {value.body}
            </p>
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
            </div>

            <MapArt className="h-full min-h-64 w-full" />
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
