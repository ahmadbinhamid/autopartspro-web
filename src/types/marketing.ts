// src/types/marketing.ts
// Shapes of the content the landing page renders.

export type SalesChannelKey = "ebay" | "google" | "meta" | "website" | "counter";

export type UtePartId =
  | "tray"
  | "tailLight"
  | "rearDoor"
  | "frontDoor"
  | "engine"
  | "bonnet"
  | "guard"
  | "headlight"
  | "bumper"
  | "rearWheel"
  | "frontWheel";

export interface UtePart {
  id: UtePartId;
  name: string;
  fits: string;
  price: string;
  shelf: string;
  /** Where the part moves to when the ute is pulled apart, in SVG units. */
  offset: readonly [number, number];
}

export type SaleMode = "separate" | "together";

export interface SaleModeOption {
  value: SaleMode;
  label: string;
  /** Whether this ending is the good one, for its colour. */
  ok: boolean;
}
export type SaleLaneState = "listed" | "sold" | "soldTwice" | "outOfStock";

export interface SaleStep {
  caption: string;
  lanes: Record<"ebay" | "website" | "counter", SaleLaneState>;
}

export type AudienceKey = "wrecker" | "shop" | "online" | "trade";

export interface Audience {
  key: AudienceKey;
  label: string;
  intro: string;
  changes: { today: string; after: string }[];
  /** The page that goes deeper for this business. */
  guide: { label: string; path: string };
}

export type JourneyKey = "add" | "tag" | "list" | "find" | "sold" | "return";

export interface JourneyStep {
  key: JourneyKey;
  title: string;
  body: string;
  points: string[];
}

export interface FeatureGroup {
  title: string;
  summary: string;
  features: { name: string; detail: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LandingSection {
  heading: string;
  body: string[];
  points?: string[];
  scene?: JourneyKey;
}

export interface LandingPageContent {
  path: string;
  navLabel: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  scene: JourneyKey;
  sections: LandingSection[];
  faqs: FaqItem[];
}

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Kept out of search results and the sitemap. */
  noIndex?: boolean;
  faqs?: FaqItem[];
  breadcrumb?: string;
}
