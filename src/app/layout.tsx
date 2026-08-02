import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Outfit } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyOrderBar } from "@/components/sticky-order-bar";
import { site } from "@/content/site";

/* DESIGN.md §3 — Outfit display, Geist body, Geist Mono numerals,
   Instrument Serif for the single editorial italic line. Inter is banned. */

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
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
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AU"
      className={`${outfit.variable} ${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        {/* Runs before first paint. Arms the reveal animations only when
            scripting is actually available — otherwise DESIGN.md §6's
            opacity-0 start state would hide the whole page. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js-reveal")`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-canvas text-ink">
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
