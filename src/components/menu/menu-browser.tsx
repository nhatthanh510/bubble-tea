"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { MenuRow } from "@/components/menu/menu-row";
import { SanityImage } from "@/components/sanity-image";
import { AnchorButton } from "@/components/ui/button";
import type {
  FeaturedItemView,
  MenuBrowserCopy,
  MenuCategoryView,
} from "@/components/menu/types";

/* Search state and scroll-spy both need the client, so everything arrives as
   props from the server page — including the section ids, which are already
   stega-cleaned there because they end up as DOM ids and === comparisons. */

const POPULAR_ID = "popular";

export function MenuBrowser({
  categories,
  featured,
  copy,
}: {
  categories: MenuCategoryView[];
  featured: FeaturedItemView[];
  copy: MenuBrowserCopy;
}) {
  const railSections = useMemo(
    () => [
      { id: POPULAR_ID, label: copy.featuredSectionLabel },
      ...categories.map((category) => ({
        id: category.id,
        label: category.label,
      })),
    ],
    [categories, copy.featuredSectionLabel],
  );

  const [query, setQuery] = useState("");
  const [activeSection, setActiveSection] = useState(railSections[0]?.id ?? POPULAR_ID);
  const searchId = "menu-search";

  const normalised = query.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    if (!normalised) return categories;
    return categories
      .map((category) => ({
        ...category,
        // Matching against the GROQ-computed `search` field rather than the
        // displayed strings: those still carry stega characters.
        items: category.items.filter((item) => item.search.includes(normalised)),
      }))
      .filter((category) => category.items.length > 0);
  }, [categories, normalised]);

  const showFeatured =
    !normalised || featured.some((entry) => entry.search.includes(normalised));

  const resultCount =
    visibleCategories.reduce((total, category) => total + category.items.length, 0) +
    (normalised && showFeatured ? featured.length : 0);

  const hasResults = showFeatured || visibleCategories.length > 0;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-16">
      <CategoryRail
        sections={railSections}
        active={activeSection}
        disabled={Boolean(normalised)}
      />

      <div className="min-w-0">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:max-w-sm">
            <label
              htmlFor={searchId}
              className="block text-meta font-medium text-cocoa"
            >
              {copy.searchLabel}
            </label>
            <div className="relative mt-2">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-mocha"
                strokeWidth={1.75}
              />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.searchPlaceholder}
                className="h-12 w-full rounded-field border border-hairline bg-card pr-4 pl-11 text-[0.9375rem] text-ink placeholder:text-cocoa/70"
              />
            </div>
          </div>

          <AnchorButton
            href={copy.uberEatsUrl}
            target="_blank"
            rel="noreferrer"
            variant="outline"
            className="shrink-0"
          >
            {copy.orderCtaLabel}
          </AnchorButton>
        </div>

        <p aria-live="polite" className="sr-only">
          {normalised
            ? `${resultCount} ${resultCount === 1 ? "item" : "items"} match ${query}`
            : ""}
        </p>

        {!hasResults ? (
          <EmptyState
            query={query}
            copy={copy.emptyState}
            onClear={() => setQuery("")}
          />
        ) : (
          <>
            {showFeatured ? (
              <MenuSection
                id={POPULAR_ID}
                label={copy.featuredSectionLabel}
                onActivate={setActiveSection}
              >
                <div className="grid gap-5 md:grid-cols-2">
                  {featured.map((entry) => (
                    <article
                      key={entry.id}
                      className="overflow-hidden rounded-card border border-hairline bg-card shadow-[var(--shadow-card)] transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5"
                    >
                      {entry.image ? (
                        <SanityImage
                          figure={entry.image}
                          sizes="(min-width: 768px) 30vw, 100vw"
                          className="aspect-[4/3] w-full bg-band object-cover"
                        />
                      ) : null}
                      <div className="p-6">
                        <h3 className="text-card-title font-semibold text-ink">
                          {entry.name}
                        </h3>
                        <p className="mt-2 text-[0.9375rem] leading-relaxed text-cocoa">
                          {entry.description}
                        </p>
                        <p className="mt-4 font-mono font-medium tabular-nums text-ink">
                          {entry.price}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </MenuSection>
            ) : null}

            {visibleCategories.map((category) => (
              <MenuSection
                key={category.id}
                id={category.id}
                label={category.label}
                onActivate={setActiveSection}
              >
                <ul className="border-b border-hairline">
                  {category.items.map((item) => (
                    <MenuRow key={item.id} item={item} />
                  ))}
                </ul>
              </MenuSection>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function MenuSection({
  id,
  label,
  onActivate,
  children,
}: {
  id: string;
  label: string;
  onActivate: (id: string) => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onActivate(id);
      },
      // Only the band just under the sticky header counts as "current".
      { rootMargin: "-96px 0px -70% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [id, onActivate]);

  return (
    <section ref={ref} id={id} aria-labelledby={`${id}-heading`} className="mt-14">
      <h2
        id={`${id}-heading`}
        className="text-meta font-medium text-mocha uppercase"
      >
        {label}
      </h2>
      <div
        aria-hidden="true"
        className="mt-3 mb-6 h-0.5 w-10 rounded-full bg-caramel"
      />
      {children}
    </section>
  );
}

function CategoryRail({
  sections,
  active,
  disabled,
}: {
  sections: { id: string; label: string }[];
  active: string;
  disabled: boolean;
}) {
  return (
    <nav
      aria-label="Menu categories"
      /* min-w-0: without it the grid item's auto min-width lets the scroll
         rail's content widen the whole page instead of scrolling. */
      className="min-w-0 lg:sticky lg:top-28 lg:self-start"
    >
      <ul className="-mx-(--spacing-gutter) flex gap-2 overflow-x-auto px-(--spacing-gutter) pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
        {sections.map((section) => {
          const isActive = !disabled && section.id === active;
          return (
            <li key={section.id} className="shrink-0 lg:shrink">
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "true" : undefined}
                className={[
                  "inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] transition-colors duration-200 lg:w-full lg:rounded-field",
                  isActive
                    ? "bg-caramel-tint font-medium text-ink"
                    : "text-cocoa hover:bg-caramel-tint/50 hover:text-ink",
                ].join(" ")}
              >
                {section.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* DESIGN.md §4 — a composed empty state, not bare "No results". */
function EmptyState({
  query,
  copy,
  onClear,
}: {
  query: string;
  copy: MenuBrowserCopy["emptyState"];
  onClear: () => void;
}) {
  return (
    <div className="mt-14 rounded-card border border-hairline bg-card p-10 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-full bg-caramel-tint text-mocha">
        <Search aria-hidden="true" className="size-6" strokeWidth={1.75} />
      </span>
      <h2 className="mt-5 text-card-title font-semibold text-ink">
        {copy.heading.replace("{query}", query)}
      </h2>
      <p className="mx-auto mt-2 max-w-[46ch] text-cocoa">{copy.body}</p>
      <button
        type="button"
        onClick={onClear}
        className="mt-6 inline-flex min-h-11 items-center rounded-full border border-hairline px-5 text-[0.9375rem] font-medium text-ink transition-colors duration-200 hover:bg-caramel-tint/60 active:translate-y-px"
      >
        {copy.clearLabel}
      </button>
    </div>
  );
}
