// src/constants/audiences.ts
// Who the product is for, what changes for them, and who it is not for.
import { LANDING_PATHS } from "@/constants/paths";
import type { Audience } from "@/types/marketing";

export const AUDIENCES: Audience[] = [
  {
    key: "wrecker",
    label: "Wrecking yard",
    intro: "You pull cars apart and sell what comes off them. Most parts are one of a kind.",
    guide: { label: "More for wrecking yards", path: LANDING_PATHS.WRECKERS },
    changes: [
      { today: "Parts live in people's heads and on paper.", after: "Every part has a record, a shelf and a printed tag." },
      { today: "A customer rings and someone walks the yard.", after: "Search by make, model and year while they are on the phone." },
      { today: "Good parts sit unsold because nobody knows you have them.", after: "List them on eBay, Google and your own website from the same record." },
    ],
  },
  {
    key: "shop",
    label: "Parts shop",
    intro: "You sell new, aftermarket or used parts over a counter and want to sell online too.",
    guide: { label: "More on parts inventory", path: LANDING_PATHS.INVENTORY },
    changes: [
      { today: "The till and the website count stock separately.", after: "Counter sales and web orders take from one stock count." },
      { today: "You find out you are low when you run out.", after: "Low stock reports arrive by email before that happens." },
      { today: "Building a website is another project to manage.", after: "Your store on your own domain is part of the system." },
    ],
  },
  {
    key: "online",
    label: "eBay and online seller",
    intro: "You already sell parts online and the admin is eating your day.",
    guide: { label: "More on selling parts on eBay", path: LANDING_PATHS.EBAY },
    changes: [
      { today: "Change a price, then change it again on every channel.", after: "Change it once. Or set a different price for one channel." },
      { today: "Orders sit in several inboxes.", after: "eBay and website orders land in one list." },
      { today: "Everything depends on one marketplace.", after: "Your own website brings buyers straight to you." },
    ],
  },
  {
    key: "trade",
    label: "Trade supplier",
    intro: "Your regulars are workshops and panel shops who order on account.",
    guide: { label: "More on parts inventory", path: LANDING_PATHS.INVENTORY },
    changes: [
      { today: "Quotes and invoices are typed up by hand.", after: "Create the order, email the invoice, send a payment link." },
      { today: "Nobody is sure who still owes you.", after: "Each business account shows its orders and what is unpaid." },
      { today: "Part photos go out from someone's personal phone.", after: "Email the part's details and photos from its own page." },
    ],
  },
];

export const NOT_FOR = [
  "Workshops that mainly need job cards and service bookings",
  "Car yards that sell whole vehicles",
];
