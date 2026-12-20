// src/constants/journey.ts
// One part followed from the yard to a returning customer.
import type { JourneyStep } from "@/types/marketing";

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    key: "add",
    title: "Add the part once",
    body: "Take photos, set the price and choose the vehicles it fits. New or used, genuine or aftermarket, with its warranty.",
    points: ["Make, model, model code and years", "On the web or in the mobile app"],
  },
  {
    key: "tag",
    title: "Tag it so anyone can find it",
    body: "Print a shelf tag with a QR code. Scan it later and the part opens on your phone, with its price and stock.",
    points: ["Print one tag or a whole queue", "Your own tag size and layout"],
  },
  {
    key: "list",
    title: "List it everywhere",
    body: "Send the same part to eBay, Google Shopping, Facebook and Instagram, and your own website. No retyping.",
    points: ["A different title, price or photos per channel if you want", "See which listings need fixing, and why"],
  },
  {
    key: "find",
    title: "The right buyer finds it",
    body: "Shoppers choose their make, model and year on your website and see parts that fit. If they are unsure, they ask you in live chat.",
    points: ["Reply with a link to the exact part", "Pages built to be found on Google"],
  },
  {
    key: "sold",
    title: "It sells, and stock updates itself",
    body: "eBay, website and counter sales land in one order list. The stock count drops, and your channels are told.",
    points: ["Card payments, payment links and invoices", "Live freight quotes and tracking numbers"],
  },
  {
    key: "return",
    title: "The customer comes back",
    body: "Follow up after the sale, ask for a review, and send offers to people who have bought from you before.",
    points: ["Emails for abandoned carts", "One-time discount codes for a single customer"],
  },
];
