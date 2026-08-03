import { NextStudio } from "next-sanity/studio";
import config from "../../../../../sanity.config";

/* The optional catch-all is what lets the Studio own /studio and every tool
   route beneath it (/studio/structure, /studio/vision, …).

   force-static because the Studio is a client-side application: the server has
   nothing to render per-request, so there is no reason for this route to be
   dynamic. */

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
