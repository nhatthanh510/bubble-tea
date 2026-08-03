"use client";

/* 'use client' is load-bearing: without it Next tries to render the Studio
   configuration on the server and the Studio fails to mount. */

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { presentationTool } from "sanity/presentation";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId, studioUrl } from "@/sanity/env";
import { schemaTypes, SINGLETON_TYPES } from "@/sanity/schemaTypes";
import { structure } from "@/sanity/structure";
import { resolve } from "@/sanity/presentation/resolve";

const singletons: readonly string[] = SINGLETON_TYPES;

export default defineConfig({
  name: "boba-house",
  title: "Boba House",
  basePath: studioUrl,
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({ structure }),
    // No previewUrl.origin: the Studio is embedded, so it shares the site's
    // origin and same-origin framing just works.
    presentationTool({
      resolve,
      previewUrl: { previewMode: { enable: "/api/draft-mode/enable" } },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  document: {
    // The structure hides singletons from the sidebar, but the global "create"
    // button reads this list — without the filter an editor can still make a
    // second homePage that nothing renders.
    newDocumentOptions: (prev) =>
      prev.filter((template) => !singletons.includes(template.templateId)),
    // And without this, Delete/Duplicate/Unpublish are still offered on the
    // singletons themselves, which would orphan the fixed _id the site reads.
    actions: (prev, { schemaType }) =>
      singletons.includes(schemaType)
        ? prev.filter(({ action }) =>
            ["publish", "discardChanges", "restore"].includes(action ?? ""),
          )
        : prev,
  },
});
