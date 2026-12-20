// src/constants/nav.ts
// Root-relative links, so they also work from /privacy and /terms.

export const NAV_LINKS = [
  { label: "Is it for me?", href: "/#who-its-for" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const DEMO_HREF = "/#demo";

// No self-serve signup on the dashboard, so other CTAs point at the demo.
export const DASHBOARD_LOGIN_URL = "https://app.partsmanager.com.au/login";
