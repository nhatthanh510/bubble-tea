import type { ReactNode } from "react";
import { stegaClean } from "@sanity/client/stega";
import { Clock, Mail, MapPin, Phone, ShoppingBag } from "lucide-react";
import { AnchorButton } from "@/components/ui/button";
import { IconMedallion } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { SanityImage } from "@/components/sanity-image";
import { SectionHeading } from "@/components/section-heading";
import { ExternalLinks } from "@/components/external-links";
import { StoreMap } from "@/components/store-map";
import { formatAddressLines } from "@/lib/address";
import { formatHoursRow } from "@/lib/hours";
import { JsonLd, breadcrumbJsonLd, restaurantJsonLd } from "@/lib/structured-data";
import { resolveFigure, urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY, MENU_PAGE_QUERY } from "@/sanity/lib/queries";
import {
  emailHref,
  getSiteSettings,
  phoneHref,
} from "@/sanity/lib/settings";

/* The only thing that propagates published edits: there is no revalidation
   webhook, so a change goes live within the hour rather than on publish. */
export const revalidate = 3600;

async function getPage() {
  const { data } = await sanityFetch({ query: HOME_PAGE_QUERY });
  if (!data) throw new Error("No homePage document found. Run `npm run seed`.");
  return data;
}

export default async function LandingPage() {
  const [page, settings] = await Promise.all([getPage(), getSiteSettings()]);

  // The Restaurant markup embeds the full menu, and JSON-LD must never carry
  // stega characters — a crawler reads them as data.
  const { data: menu } = await sanityFetch({
    query: MENU_PAGE_QUERY,
    stega: false,
  });

  const restaurant = restaurantJsonLd(
    {
      name: settings.name,
      description: settings.description,
      priceRange: settings.priceRange,
      cuisine: settings.cuisine,
      contact: settings.contact,
      address: settings.address,
      openingHours: settings.openingHours,
      rating: settings.rating,
      ogImageUrl: settings.ogImage?.asset
        ? urlFor(settings.ogImage).width(1200).height(630).fit("crop").url()
        : null,
    },
    menu?.categories ?? [],
  );

  return (
    <>
      <JsonLd data={restaurant} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: page.breadcrumbLabel ?? "Home", path: "/" },
        ])}
      />
      <Hero page={page} settings={settings} />
      <WhyBobaHouse page={page} />
      <ShopGallery page={page} />
      <Values page={page} />
      <VisitOurHouse page={page} settings={settings} />
    </>
  );
}

type Page = Awaited<ReturnType<typeof getPage>>;
type Settings = Awaited<ReturnType<typeof getSiteSettings>>;

/* ── Hero ─────────────────────────────────────────────────────────────────
   DESIGN.md §5 — asymmetric split, copy column narrower than the image.      */

function Hero({ page, settings }: { page: Page; settings: Settings }) {
  const image = resolveFigure(page.hero?.image, { width: 1440, height: 810 });

  return (
    <section className="bg-canvas py-(--spacing-section)">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <Reveal>
            <p className="inline-flex items-center rounded-full bg-caramel-tint px-4 py-2 text-meta font-medium text-mocha">
              {settings.provenance}
            </p>
          </Reveal>

          {/* DESIGN.md §8 #5 reversed: the inline headline image pushed
              "& Bites:" onto its own line at most widths, so the headline read
              as three ragged lines. Two clean lines beat the flourish. */}
          <Reveal index={1}>
            <h1 className="mt-6 text-display font-bold text-balance text-ink">
              {page.hero?.headline}
              <br />
              <span className="font-editorial font-normal text-mocha">
                {page.hero?.headlineEditorial}
              </span>
            </h1>
          </Reveal>

          <Reveal index={2}>
            <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-cocoa">
              {page.hero?.body}
            </p>
          </Reveal>

          <Reveal index={3}>
            <div className="mt-9 flex flex-wrap gap-3">
              <AnchorButton
                href={settings.contact?.uberEatsUrl ?? ""}
                target="_blank"
                rel="noreferrer"
              >
                <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={1.75} />
                {settings.orderCtaLabel}
              </AnchorButton>
              <AnchorButton href={phoneHref(settings)} variant="outline">
                <Phone aria-hidden="true" className="size-4" strokeWidth={1.75} />
                Call {settings.contact?.phoneDisplay}
              </AnchorButton>
            </div>
          </Reveal>
        </div>

        {image ? (
          <Reveal index={2} className="lg:justify-self-end">
            {/* §6 — the single perpetual micro-loop on the page. */}
            <div className="hero-drift">
              <SanityImage
                figure={image}
                // LCP image. `preload` replaces the deprecated `priority` prop.
                preload
                blur
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="aspect-video w-full rounded-card bg-band object-cover shadow-[var(--shadow-lift)]"
              />
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

/* ── Why Boba House ───────────────────────────────────────────────────────
   DESIGN.md §8 #1 — Stitch used three equal columns; rendered as a two-column
   zig-zag with the image alternating sides.                                  */

function WhyBobaHouse({ page }: { page: Page }) {
  return (
    <section
      aria-labelledby="why-heading"
      className="bg-band py-(--spacing-section)"
    >
      <div className="container-page">
        <SectionHeading id="why-heading" title={page.whySection?.heading ?? ""} />

        <div className="mt-12 flex flex-col gap-12 lg:gap-14">
          {(page.whySection?.panels ?? []).map((entry, index) => {
            const shot = resolveFigure(entry.image, { width: 1200, height: 750 });
            // stegaClean before comparing: invisible click-to-edit characters
            // would make this === fail and silently flip the layout.
            const onLeft = stegaClean(entry.imageSide) === "left";

            return (
              <Reveal
                key={entry._key}
                index={index}
                className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14"
              >
                <div className={onLeft ? "lg:order-2 lg:pl-4" : "lg:pr-4"}>
                  <IconMedallion name={stegaClean(entry.icon)} />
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
                    onLeft ? "lg:order-1" : undefined,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {shot ? (
                    <SanityImage
                      figure={shot}
                      blur
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="aspect-[3/2] max-h-72 w-full bg-band object-cover transition-transform duration-500 ease-[var(--ease-spring)] hover:scale-[1.03]"
                    />
                  ) : null}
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

function ShopGallery({ page }: { page: Page }) {
  const feature = resolveFigure(page.gallery?.feature, {
    width: 1200,
    height: 900,
  });
  const supporting = (page.gallery?.supporting ?? []).map((shot) => ({
    key: shot._key,
    figure: resolveFigure(shot, { width: 960, height: 600 }),
  }));

  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-canvas py-(--spacing-section)"
    >
      <div className="container-page">
        <SectionHeading
          id="gallery-heading"
          title={page.gallery?.heading ?? ""}
          subtitle={page.gallery?.subheading ?? undefined}
        />

        {/* Fixed band height on desktop keeps the feature image from stretching
            to the combined height of the two stacked images. grid-rows-1 is
            load-bearing: without an explicit track the row auto-sizes to the
            feature image's 4/3 ratio, h-full resolves against that instead of
            the band, and the images overflow into the section below. */}
        <div className="mt-12 grid gap-5 lg:h-[32rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-1">
          <Reveal className="relative overflow-hidden rounded-card lg:h-full">
            {feature ? (
              <SanityImage
                figure={feature}
                blur
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="aspect-[4/3] w-full bg-band object-cover lg:h-full"
              />
            ) : null}
            {/* §4 — caption chip sits inside the padding box, not over the subject. */}
            <span className="absolute bottom-4 left-4 rounded-full bg-card/95 px-3 py-1.5 text-[0.875rem] font-medium text-ink">
              {page.gallery?.featureCaption}
            </span>
          </Reveal>

          <div className="grid gap-5 lg:h-full lg:grid-rows-2">
            {supporting.map((shot, index) =>
              shot.figure ? (
                <Reveal
                  key={shot.key}
                  index={index + 1}
                  className="overflow-hidden rounded-card lg:min-h-0"
                >
                  <SanityImage
                    figure={shot.figure}
                    blur
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="aspect-[8/5] w-full bg-band object-cover transition-transform duration-500 ease-[var(--ease-spring)] hover:scale-[1.03] lg:h-full"
                  />
                </Reveal>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Values ───────────────────────────────────────────────────────────────
   DESIGN.md §8 #2 — three equal columns in Stitch; rendered as an offset row
   so it reads differently from the zig-zag above.                            */

function Values({ page }: { page: Page }) {
  return (
    <section
      aria-label="What we stand for"
      className="bg-canvas pb-(--spacing-section)"
    >
      {/* Unequal columns keep this off the banned three-equal-card grid without
          the staircase offsets, which just read as broken alignment. */}
      <div className="container-page grid gap-x-10 gap-y-10 pt-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-x-16">
        {(page.values ?? []).map((value, index) => (
          <Reveal
            key={value._key}
            index={index}
            className={[
              "flex gap-4",
              index === 2 ? "sm:col-span-2 lg:col-span-1" : undefined,
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <span className="shrink-0">
              <IconMedallion name={stegaClean(value.icon)} />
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

function VisitOurHouse({ page, settings }: { page: Page; settings: Settings }) {
  const address = settings.address;
  const [street, cityLine] = address
    ? formatAddressLines(address)
    : ["", ""];
  const hours = (settings.openingHours ?? []).map(formatHoursRow);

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
                {page.visit?.heading}
              </h2>

              <dl className="mt-8 flex flex-col gap-7">
                <DetailRow
                  icon={<MapPin aria-hidden="true" className="size-5" strokeWidth={1.75} />}
                  term={page.visit?.locationLabel ?? "Our Location"}
                >
                  <span className="block font-mono text-[0.9375rem] leading-relaxed text-cocoa">
                    {street}
                    <br />
                    {cityLine}
                  </span>
                </DetailRow>

                <DetailRow
                  icon={<Clock aria-hidden="true" className="size-5" strokeWidth={1.75} />}
                  term={page.visit?.hoursLabel ?? "Opening Hours"}
                >
                  <span className="block font-mono text-[0.9375rem] leading-relaxed text-cocoa">
                    {hours.map((entry) => (
                      <span key={entry.days} className="block">
                        {entry.days}: {entry.hours}
                      </span>
                    ))}
                  </span>
                </DetailRow>

                <DetailRow
                  icon={<Mail aria-hidden="true" className="size-5" strokeWidth={1.75} />}
                  term={page.visit?.contactLabel ?? "Contact Us"}
                >
                  <span className="flex flex-col font-mono text-[0.9375rem] leading-relaxed">
                    <a
                      href={emailHref(settings)}
                      className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline"
                    >
                      {settings.contact?.email}
                    </a>
                    <a
                      href={phoneHref(settings)}
                      className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline"
                    >
                      {settings.contact?.phoneDisplay}
                    </a>
                  </span>
                </DetailRow>
              </dl>

              {/* Get Directions leads. The three destinations stack beneath it
                  at a wider interval than they sit from each other, so the
                  primary action reads as its own step. */}
              <div className="mt-10 flex flex-col items-start">
                <AnchorButton
                  href={address?.directionsUrl ?? ""}
                  target="_blank"
                  rel="noreferrer"
                  variant="mocha"
                >
                  {page.visit?.ctaLabel}
                </AnchorButton>

                <ExternalLinks
                  links={settings.externalLinks ?? []}
                  className="mt-7"
                />
              </div>
            </div>

            {address ? (
              <StoreMap
                address={address}
                mapImage={address.mapImage}
                className="min-h-72 w-full lg:h-full"
              />
            ) : null}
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
