import { ClipboardIcon } from "@sanity/icons/Clipboard";
import { CogIcon } from "@sanity/icons/Cog";
import { HomeIcon } from "@sanity/icons/Home";
import { MenuIcon } from "@sanity/icons/Menu";
import { TagIcon } from "@sanity/icons/Tag";
import type { StructureBuilder, StructureResolver } from "sanity/structure";
import { SINGLETON_TYPES } from "./schemaTypes";

/* The Studio sidebar.

   Singletons are pinned to a fixed document id so an editor opens *the* home
   page rather than a list of home pages. Hiding the "create new" affordance
   takes more than this file — see the document.newDocumentOptions and
   document.actions filters in sanity.config.ts. The structure controls what is
   navigable; those control what can be created and deleted. */

const HIDDEN_FROM_ROOT: string[] = [...SINGLETON_TYPES, "menuCategory", "menuItem"];

function singleton(
  S: StructureBuilder,
  type: string,
  title: string,
  icon: React.ComponentType,
) {
  return S.listItem()
    .id(type)
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(type).documentId(type).title(title));
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Boba House")
    .items([
      singleton(S, "siteSettings", "Site settings", CogIcon),
      S.divider(),
      singleton(S, "homePage", "Home page", HomeIcon),
      singleton(S, "menuPage", "Menu page", MenuIcon),
      singleton(S, "ordersPage", "Orders page", ClipboardIcon),
      S.divider(),
      S.listItem()
        .id("menu")
        .title("Menu")
        .icon(TagIcon)
        .child(
          S.list()
            .title("Menu")
            .items([
              S.documentTypeListItem("menuCategory").title("Categories"),
              S.documentTypeListItem("menuItem").title("All items"),
              S.divider(),
              // Because ordering lives on menuCategory.items, an item that is
              // not referenced by any category simply never renders. Without
              // this list that failure is silent.
              S.listItem()
                .id("unassignedItems")
                .title("Unassigned items")
                .icon(TagIcon)
                .child(
                  S.documentTypeList("menuItem")
                    .title("Unassigned items")
                    .filter(
                      '_type == "menuItem" && !(_id in *[_type == "menuCategory"].items[]._ref)',
                    ),
                ),
            ]),
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !HIDDEN_FROM_ROOT.includes(item.getId() ?? ""),
      ),
    ]);
