// src/constants/featureGroups.ts
// Everything the product does today, grouped by the job it helps with.
import type { FeatureGroup } from "@/types/marketing";

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    title: "Know what you have",
    summary: "Stock you can trust without walking the yard.",
    features: [
      { name: "Parts catalogue", detail: "Photos, condition, warranty, fitment and notes for your team." },
      { name: "Stock history", detail: "See every sale, restock and write-off, and who made it." },
      { name: "Shelf tags", detail: "Print QR tags and scan them with the mobile app." },
      { name: "Low stock reports", detail: "Emailed daily, weekly or monthly." },
    ],
  },
  {
    title: "Sell in more places",
    summary: "One catalogue feeds every channel.",
    features: [
      { name: "eBay", detail: "Publish listings and bring eBay orders in." },
      { name: "Google Shopping", detail: "Show your parts when people search for them." },
      { name: "Facebook and Instagram", detail: "Keep your Meta catalogue up to date." },
      { name: "Your own website", detail: "A full parts store on your own domain." },
    ],
  },
  {
    title: "Get paid and get it out",
    summary: "From order to delivered in one place.",
    features: [
      { name: "One order list", detail: "eBay, website and counter sales together." },
      { name: "Invoices and payment links", detail: "Email either one straight from the order." },
      { name: "Refunds", detail: "Full or partial, tied to the original order." },
      { name: "Freight", detail: "Calculated shipping rates through Transdirect." },
    ],
  },
  {
    title: "Look after customers",
    summary: "Know who they are and what they bought.",
    features: [
      { name: "Live chat", detail: "Share stock, assign chats and leave notes for your team." },
      { name: "Customer records", detail: "Orders, invoices and anything still owing." },
      { name: "Trade accounts", detail: "Business customers with their own people and terms." },
      { name: "Follow-ups", detail: "Ask how it went and collect feedback." },
    ],
  },
  {
    title: "Bring in more buyers",
    summary: "Marketing that knows your stock.",
    features: [
      { name: "Email campaigns", detail: "Design, schedule and see who opened." },
      { name: "Discounts", detail: "Codes, automatic deals, flash sales and one-time offers." },
      { name: "Search tools", detail: "Fix page titles, write articles, redirect old links." },
      { name: "Abandoned carts", detail: "Remind shoppers about what they left behind." },
    ],
  },
  {
    title: "Run the team",
    summary: "Everyone sees what they need, nothing more.",
    features: [
      { name: "Roles and permissions", detail: "Choose who can refund, edit prices or see revenue." },
      { name: "Activity log", detail: "Who changed what, and when." },
      { name: "Reports", detail: "Revenue, profit and which stock is moving." },
      { name: "Home screen", detail: "Orders, stock and channel health at a glance." },
    ],
  },
];
