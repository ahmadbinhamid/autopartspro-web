// src/constants/faq.ts
// Shown on the page and reused for the FAQ structured data.
import type { FaqItem } from "@/types/marketing";

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Which places can I sell through?",
    answer:
      "eBay, Google Shopping, Facebook and Instagram, your own website and your counter. They all work from the same stock count.",
  },
  {
    question: "How does it stop me selling a part twice?",
    answer:
      "Every sale takes from one stock count. When an eBay, website or counter order comes in, the count drops and Parts Manager updates your other channels, so a part that is gone stops being offered.",
  },
  {
    question: "Can it import my existing eBay listings?",
    answer:
      "Not automatically today. Your eBay orders come in by themselves, but parts are added to Parts Manager and listed from there. Tell us how big your catalogue is and we will plan the move with you.",
  },
  {
    question: "Do I need a separate website?",
    answer:
      "No. You get an online parts store on your own domain. Shoppers can search by vehicle, pay by card and chat with you.",
  },
  {
    question: "Can I control what my staff see?",
    answer:
      "Yes. You decide per role, down to details like who can issue refunds, change prices or see revenue. The activity log shows who did what.",
  },
  {
    question: "Does it work on a phone?",
    answer:
      "Yes. Use it on the web from any device, and use the mobile app in the yard to add parts, scan shelf tags and check stock.",
  },
  {
    question: "What does it cost?",
    answer: "Tell us about your business in the demo request and we will give you a price for it.",
  },
];
