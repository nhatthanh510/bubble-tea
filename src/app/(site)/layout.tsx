import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Geist_Mono,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  Quicksand,
} from "next/font/google";
import "../globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyOrderBar } from "@/components/sticky-order-bar";
import { site } from "@/content/site";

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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Bubble Tea & Taiwanese Bites in Launceston`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "bubble tea Launceston",
    "boba Launceston",
    "milk tea Tasmania",
    "Taiwanese snacks Launceston",
    "Boba House",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  category: "food",
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_AU",
    url: site.url,
    title: `${site.name} — Bubble Tea & Taiwanese Bites in Launceston`,
    description: site.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — five signature bubble teas on the counter`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Bubble Tea & Taiwanese Bites in Launceston`,
    description: site.description,
    images: ["/og.jpg"],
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

export const viewport: Viewport = {
  themeColor: "#fff8f6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
      </body>
    </html>
  );
}
