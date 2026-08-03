import type { SchemaTypeDefinition } from "sanity";

import { figure } from "./objects/figure";
import {
  aggregateRating,
  externalLink,
  externalLinkKey,
  iconFeature,
  iconName,
  navLink,
  orderStep,
  seo,
} from "./objects/primitives";
import {
  contactDetails,
  openingHoursRow,
  postalAddress,
} from "./objects/store-details";
import {
  emptyState,
  featuredMenuItem,
  galleryBlock,
  storyPanel,
} from "./objects/sections";
import { menuCategory, menuItem } from "./documents/menu";
import { siteSettings } from "./documents/siteSettings";
import { homePage, menuPage, ordersPage } from "./documents/pages";

/** Document types edited as exactly one document, addressed by a fixed _id. */
export const SINGLETON_TYPES = [
  "siteSettings",
  "homePage",
  "menuPage",
  "ordersPage",
] as const;

export type SingletonType = (typeof SINGLETON_TYPES)[number];

export const schemaTypes: SchemaTypeDefinition[] = [
  // Objects
  figure,
  iconName,
  externalLinkKey,
  iconFeature,
  orderStep,
  navLink,
  externalLink,
  aggregateRating,
  seo,
  openingHoursRow,
  postalAddress,
  contactDetails,
  storyPanel,
  galleryBlock,
  featuredMenuItem,
  emptyState,
  // Documents
  siteSettings,
  homePage,
  menuPage,
  ordersPage,
  menuCategory,
  menuItem,
];
