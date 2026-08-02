/* Root layout #2. Sanity Studio ships its own reset, fonts and full-viewport
   chrome, so it cannot render inside (site)'s header/footer/sticky-bar shell —
   hence a second root layout rather than a nested one.

   Deliberately bare: no globals.css (Tailwind preflight fights Studio's reset),
   no next/font, no metadata. The Studio page re-exports its own metadata and
   viewport from next-sanity/studio.

   Navigating between (site) and (studio) is a full page load, not a client
   transition — that is inherent to multiple root layouts. Nothing links to
   /studio; if that ever changes, use a plain <a>, not <Link>, so Next doesn't
   prefetch a route it cannot soft-navigate to. */

export default function StudioRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
