import type { Metadata } from "next";
import { Phone, ShoppingBag } from "lucide-react";
import { AnchorButton } from "@/components/ui/button";
import { IconMedallion } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { SanityImage } from "@/components/sanity-image";
import { SectionHeading } from "@/components/section-heading";
import { formatHoursRow } from "@/lib/hours";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { resolveFigure } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { ORDERS_PAGE_QUERY } from "@/sanity/lib/queries";
import { getSiteSettings, phoneHref } from "@/sanity/lib/settings";

/* The only thing that propagates published edits: there is no revalidation
   webhook, so a change goes live within the hour rather than on publish. */
export const revalidate = 3600;

async function getPage() {
  const { data } = await sanityFetch({ query: ORDERS_PAGE_QUERY });
  if (!data) throw new Error("No ordersPage document found. Run `npm run seed`.");
  return data;
}

export async function generateMetadata(): Promise<Metadata> {
  // stega off: invisible characters in <head> wreck the markup they land in.
  const { data } = await sanityFetch({ query: ORDERS_PAGE_QUERY, stega: false });
  const title = data?.seo?.title ?? "How to Order";
  const description = data?.seo?.description ?? "";

  return {
    title,
    description,
    alternates: { canonical: "/orders" },
    openGraph: { title, description, url: "/orders" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function OrdersPage() {
  const [page, settings] = await Promise.all([getPage(), getSiteSettings()]);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: page.breadcrumbLabel ?? "How to Order", path: "/orders" },
        ])}
      />
      <Hero page={page} />
      <OrderRoutes page={page} settings={settings} />
      <FreshnessPromise page={page} />
    </>
  );
}

type Page = Awaited<ReturnType<typeof getPage>>;
type Settings = Awaited<ReturnType<typeof getSiteSettings>>;

function Hero({ page }: { page: Page }) {
  const image = resolveFigure(page.hero?.image, { width: 1200, height: 900 });

  return (
    <section className="bg-canvas py-(--spacing-section)">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <Reveal>
            <h1 className="text-display font-bold text-ink">
              {page.hero?.headline}{" "}
              <span className="text-caramel">{page.hero?.headlineAccent}</span>
            </h1>
          </Reveal>
          <Reveal index={1}>
            <p className="mt-6 max-w-[54ch] text-[1.0625rem] leading-[1.65] text-cocoa">
              {page.hero?.body}
            </p>
          </Reveal>
        </div>

        {image ? (
          <Reveal index={2} className="lg:justify-self-end">
            <SanityImage
              figure={image}
              // This is the LCP image. `preload` replaces the deprecated
              // `priority` prop, and only one image per viewport should have it.
              preload
              blur
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/3] max-h-80 w-full rounded-card bg-band object-cover shadow-[var(--shadow-lift)]"
            />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

function OrderRoutes({ page, settings }: { page: Page; settings: Settings }) {
  const hours = (settings.openingHours ?? []).map(formatHoursRow);

  return (
    <section aria-label="Ways to order" className="bg-band py-(--spacing-section)">
      <div className="container-page grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Reveal className="rounded-card border border-hairline bg-card p-8 shadow-[var(--shadow-card)] sm:p-10">
          <p className="text-meta font-medium text-mocha uppercase">
            {page.uberEatsSection?.eyebrow}
          </p>
          <h2 className="mt-3 text-section font-semibold text-ink">
            {page.uberEatsSection?.heading}
          </h2>

          <ol className="mt-8 flex flex-col gap-7">
            {(page.uberEatsSection?.steps ?? []).map((step, index) => (
              <li key={step._key} className="flex gap-4">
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
            href={settings.contact?.uberEatsUrl ?? ""}
            target="_blank"
            rel="noreferrer"
            className="mt-9"
          >
            <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={1.75} />
            {page.uberEatsSection?.ctaLabel}
          </AnchorButton>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal
            index={1}
            className="rounded-card border border-hairline bg-card p-8 shadow-[var(--shadow-card)]"
          >
            <h2 className="text-card-title font-semibold text-ink">
              {page.hoursHeading}
            </h2>
            <dl className="mt-5 flex flex-col gap-3">
              {hours.map((entry) => (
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
              {page.callAhead?.heading}
            </h2>
            <p className="mt-3 leading-relaxed text-cocoa">{page.callAhead?.body}</p>
            <AnchorButton
              href={phoneHref(settings)}
              variant="mocha"
              className="mt-6 w-full"
            >
              <Phone aria-hidden="true" className="size-4" strokeWidth={1.75} />
              {page.callAhead?.ctaLabel}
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
function FreshnessPromise({ page }: { page: Page }) {
  return (
    <section
      aria-labelledby="freshness-heading"
      className="bg-canvas py-(--spacing-section)"
    >
      <div className="container-page">
        <SectionHeading
          id="freshness-heading"
          title={page.freshness?.heading ?? ""}
          subtitle={page.freshness?.subheading ?? undefined}
        />

        <div className="mt-12 grid gap-x-10 gap-y-10 border-t border-hairline pt-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-x-16">
          {(page.freshness?.items ?? []).map((entry, index) => (
            <Reveal
              key={entry._key}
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
