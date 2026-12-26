// src/constants/paths.ts
// Page addresses and the maker link, shared by navigation and content.

export const PRIVACY_PATH = "/privacy";
export const TERMS_PATH = "/terms";

export const LANDING_PATHS = {
  WRECKERS: "/wrecking-yard-software",
  INVENTORY: "/car-parts-inventory-software",
  EBAY: "/sell-car-parts-on-ebay",
  WEBSITE: "/car-parts-website",
  POS: "/car-parts-pos-system",
  GOOGLE: "/sell-car-parts-on-google-shopping",
  META: "/sell-car-parts-on-facebook-instagram",
} as const;

export const MAKER = { name: "SoftwareTech", url: "https://softwaretech.com.au/" } as const;
