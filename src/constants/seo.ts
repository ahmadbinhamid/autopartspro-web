// src/constants/seo.ts
// Title, description and search settings for every page on the site.
import { FAQ_ITEMS } from "@/constants/faq";
import { LANDING_PAGES } from "@/constants/landingPages";
import { PRIVACY_POLICY, TERMS_OF_SERVICE } from "@/constants/legal";
import type { PageMeta } from "@/types/marketing";

export const SITE_URL = "https://partsmanager.com.au";
export const SITE_NAME = "Parts Manager";
export const SITE_DESCRIPTION =
  "Software for wreckers and car parts sellers. Keep one stock count and sell every part on eBay, Google, your own website and over the counter.";
export const NOT_FOUND_PATH = "/404";

export const PAGES: PageMeta[] = [
  { path: "/", title: "Car Parts Software for Wreckers and Sellers", description: SITE_DESCRIPTION, faqs: FAQ_ITEMS },
  ...LANDING_PAGES.map(({ path, title, description, faqs, navLabel }) => ({ path, title, description, faqs, breadcrumb: navLabel })),
  ...[PRIVACY_POLICY, TERMS_OF_SERVICE].map(({ path, title, metaDescription }) => ({ path, title, description: metaDescription })),
  { path: NOT_FOUND_PATH, title: "Page not found", description: "This page does not exist.", noIndex: true },
];
