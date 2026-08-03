import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Geist_Mono,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  Quicksand,
} from "next/font/google";
import "../globals.css";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyOrderBar } from "@/components/sticky-order-bar";
import { DisableDraftMode } from "@/components/disable-draft-mode";
import { SanityLive } from "@/sanity/lib/live";
import { getSiteSettings } from "@/sanity/lib/settings";
import { urlFor } from "@/sanity/lib/image";
import { siteUrl } from "@/lib/site-url";

/* DESIGN.md §3 — Quicksand display and Plus Jakarta Sans body, matching the
   Stitch "Earth & Boba" system. Geist Mono carries prices and hours;
   Instrument Serif is reserved for the single editorial italic line. */

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const name = settings.name ?? "Boba House";
  const title = settings.defaultTitle ?? name;
  const description = settings.description ?? "";
  const ogImage = settings.ogImage?.asset
    ? urlFor(settings.ogImage).width(1200).height(630).fit("crop").url()
    : "/og.jpg";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: settings.titleTemplate ?? `%s — ${name}`,
    },
    description,
    applicationName: name,
    keywords: settings.keywords ?? undefined,
    authors: [{ name, url: siteUrl }],
    creator: name,
    publisher: name,
    alternates: { canonical: "/" },
    category: "food",
    formatDetection: { telephone: true, address: true, email: true },
    openGraph: {
      type: "website",
      siteName: name,
      locale: "en_AU",
      url: siteUrl,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: settings.ogImage?.alt ?? `${name} — ${settings.tagline ?? ""}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.png", type: "image/png", sizes: "32x32" },
        { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    },
    manifest: "/site.webmanifest",
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#fff8f6",
  colorScheme: "light",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Async because draftMode() is async in Next 16 — synchronous access was
  // removed, not just deprecated. Reading it does not de-optimise the
  // prerender: the page is built with isEnabled false, and the
  // __prerender_bypass cookie forces the dynamic path only for editors.
  const { isEnabled: isDraft } = await draftMode();

  return (
    // suppressHydrationWarning: the pre-paint script below sets data-js-reveal
    // on <html>, and extensions routinely stamp attributes on <body>. Both are
    // expected server/client differences on these two elements only.
    <html
      lang="en-AU"
      suppressHydrationWarning
      className={`${quicksand.variable} ${jakarta.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-canvas text-ink"
      >
        {/* Runs before first paint. Arms the reveal animations only when
            scripting is actually available — otherwise DESIGN.md §6's
            opacity-0 start state would hide the whole page. A data attribute,
            not a class: React owns <html class> and mutating it before
            hydration is a mismatch. A raw <script> element is a React error in
            Next 16, so this goes through next/script. */}
        <Script id="js-reveal" strategy="beforeInteractive">
          {`document.documentElement.setAttribute("data-js-reveal","")`}
        </Script>
        {/* Parked off-screen with a transform rather than sr-only, whose
            width/height/padding resets fight the focus-visible sizing. */}
        <a
          href="#main"
          className="fixed top-4 left-4 z-50 inline-flex min-h-11 -translate-y-24 items-center rounded-field bg-ink px-5 py-3 text-canvas transition-transform duration-200 ease-[var(--ease-spring)] focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <StickyOrderBar />

        {/* Deliberately gated to draft mode rather than rendered site-wide.
            Sanity's own Next 16 advisory documents SanityLive causing roughly
            4x (worst case 7-10x) request amplification through the
            interaction between Next 16 prefetching and its revalidateTag
            calls. Editors lose nothing: inside Presentation, draft mode is on,
            so live updates and click-to-edit behave normally. */}
        {isDraft ? (
          <>
            <SanityLive />
            <VisualEditing />
            <DisableDraftMode />
          </>
        ) : null}
      </body>
    </html>
  );
}
