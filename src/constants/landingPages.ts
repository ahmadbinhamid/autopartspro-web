// src/constants/landingPages.ts
// One page per thing parts sellers search for; claims match the product.
import { LANDING_PATHS } from "@/constants/paths";
import type { LandingPageContent } from "@/types/marketing";

export const LANDING_PAGES: LandingPageContent[] = [
  {
    path: LANDING_PATHS.WRECKERS,
    navLabel: "Wrecking yard software",
    title: "Wrecking Yard Software for Auto Wreckers",
    description:
      "Wrecking yard software that records every part you pull, prints QR shelf tags and lists your parts on eBay, Google Shopping and your own website.",
    heading: "Wrecking yard software that knows where every part is",
    intro:
      "Every car you pull apart turns into dozens of parts. Parts Manager gives each one a record, a shelf and a tag, then puts it in front of buyers.",
    scene: "tag",
    sections: [
      {
        heading: "Record parts as they come off the car",
        body: [
          "Add the part with its photos, price, condition and warranty. Choose the make, model, model code and years it fits, so it turns up when someone searches for their vehicle.",
          "Use the mobile app while you are standing in the yard, or the web when you are back at the desk.",
        ],
        points: ["New or used, genuine or aftermarket", "Notes only your team can see"],
        scene: "add",
      },
      {
        heading: "Answer the phone without walking the yard",
        body: [
          "When a customer rings about a door for their ute, search by vehicle and see what you have, what it costs and which shelf it is on.",
          "Every part can have a printed tag with a QR code. Scan it and the part opens with its price and stock.",
        ],
      },
      {
        heading: "Sell parts that would have sat there for years",
        body: [
          "A used part is usually one of a kind, and the right buyer may be in another state. List it on eBay, Google Shopping, Facebook and Instagram, and your own website from the same record.",
          "When it sells in one place, the stock count drops and the other channels are updated, so you are not selling the same gearbox twice.",
        ],
        scene: "list",
      },
    ],
    faqs: [
      {
        question: "What is wrecking yard software?",
        answer:
          "It is a system that keeps track of the parts taken from dismantled vehicles: what each part is, what it fits, where it is stored, what it costs and whether it has sold. Parts Manager also lists those parts online and handles the orders.",
      },
      {
        question: "Can my team use it out in the yard?",
        answer: "Yes. The mobile app lets your team add parts, scan shelf tags and check stock without going back to the office.",
      },
      {
        question: "Can I keep selling over the counter?",
        answer: "Yes. Counter sales take from the same stock count as eBay and your website, and you can give the customer an invoice.",
      },
    ],
  },
  {
    path: LANDING_PATHS.INVENTORY,
    navLabel: "Parts inventory software",
    title: "Car Parts Inventory Software",
    description:
      "Car parts inventory software with one stock count for your counter, website and eBay. Search by vehicle, print tags and get low stock reports by email.",
    heading: "Car parts inventory software with one stock count",
    intro:
      "Spreadsheets do not know that a part sold on eBay an hour ago. Parts Manager keeps one count for every place you sell, and shows you what changed.",
    scene: "sold",
    sections: [
      {
        heading: "Find a part the way customers ask for it",
        body: [
          "Customers do not ask for a SKU. They ask for a headlight for a 2017 Hilux. Each part stores the makes, models, model codes and years it fits, so you can search either way.",
        ],
        points: ["Filter by make, model, code and year", "Organise parts into your own categories"],
        scene: "find",
      },
      {
        heading: "See why the count changed",
        body: [
          "Every sale, restock, correction and damaged item is kept in the part's stock history with the person who made the change. If the shelf and the screen disagree, you can see where it went wrong.",
        ],
      },
      {
        heading: "Know before you run out",
        body: [
          "Low stock reports arrive by email daily, weekly or monthly. Reports show your revenue, your profit and which stock is moving, so you buy more of what sells.",
        ],
        points: ["Print QR shelf tags one at a time or in a batch", "Choose who can adjust stock and who can only view it"],
        scene: "tag",
      },
    ],
    faqs: [
      {
        question: "How is this different from general inventory software?",
        answer:
          "General tools track a product and a quantity. Parts Manager also understands which vehicles a part fits, whether it is used or new, genuine or aftermarket, and its warranty, and sends those details to your sales channels.",
      },
      {
        question: "Can I move over from a spreadsheet?",
        answer: "Yes. Tell us how many parts you have and how you keep them today, and we will plan the move with you before you start.",
      },
      {
        question: "Can I use it on the web and on mobile?",
        answer: "Yes. Run the business on the web, and use the mobile app to add parts, scan tags and check stock where the parts are.",
      },
    ],
  },
  {
    path: LANDING_PATHS.EBAY,
    navLabel: "Sell car parts on eBay",
    title: "Sell Car Parts on eBay Without Overselling",
    description:
      "List car parts on eBay from your own stock, bring eBay orders in automatically and keep your website and counter in step so you do not sell a part twice.",
    heading: "Sell car parts on eBay without selling them twice",
    intro:
      "eBay brings the buyers. Parts Manager makes sure the part is still on the shelf, the order reaches you and everywhere else knows it is gone.",
    scene: "list",
    sections: [
      {
        heading: "List from the stock you already have",
        body: [
          "Tick eBay on a part and it is listed using the details you have already entered: title, photos, price, condition and the vehicles it fits. Your eBay categories and business policies are filled in for you once they are set.",
          "If eBay needs something else, the missing field is highlighted so you can fix it.",
        ],
        points: ["Use a different title, price or photos just for eBay", "See which listings are live and which need attention"],
      },
      {
        heading: "eBay orders come to you",
        body: [
          "Orders from eBay land in the same list as website and counter sales. The stock count drops and your other channels are updated.",
        ],
        scene: "sold",
      },
      {
        heading: "Do not depend on one marketplace",
        body: [
          "The same part can also be on Google Shopping, Facebook and Instagram, and your own website, where the customer buys directly from you. You keep one catalogue and choose where each part is sold.",
        ],
        scene: "return",
      },
    ],
    faqs: [
      {
        question: "How do I stop overselling car parts on eBay?",
        answer:
          "Keep one stock count that every sales channel uses. With Parts Manager, an eBay order takes the part out of stock and your website, Google and Meta listings are updated to match. A counter or website sale updates eBay the same way.",
      },
      {
        question: "Which eBay sites does it work with?",
        answer: "eBay Australia, eBay United States and eBay United Kingdom.",
      },
      {
        question: "Will it import the listings I already have?",
        answer: "Not automatically today. Parts are added to Parts Manager and listed from there. We will help you plan the move based on the size of your catalogue.",
      },
    ],
  },
  {
    path: LANDING_PATHS.WEBSITE,
    navLabel: "Car parts website",
    title: "Car Parts Website with Vehicle Search",
    description:
      "Get a car parts website on your own domain, with search by make, model and year, card payments, live chat and the same stock you sell on eBay.",
    heading: "A car parts website that runs on your real stock",
    intro:
      "Shoppers pick their vehicle and see parts that fit. You manage it from the same place as your stock, eBay listings and orders.",
    scene: "find",
    sections: [
      {
        heading: "Built for how people buy parts",
        body: [
          "A normal online store makes shoppers guess. Yours lets them choose make, model and year first. Each part page shows its photos, condition, warranty and the vehicles it fits.",
        ],
        points: ["Your own domain, logo and banners", "Card payments, with delivery or pickup"],
      },
      {
        heading: "Made to be found on Google",
        body: [
          "Your parts get their own pages, and so do the makes and models you stock. You can write articles, edit page titles and descriptions, and redirect old links if you are moving from another website.",
        ],
        points: ["Parts can also appear in Google Shopping", "Sitemap created for you"],
        scene: "list",
      },
      {
        heading: "Turn visitors into regulars",
        body: [
          "Answer questions in live chat and send a link to the exact part. Remind people about a cart they left behind, run discounts and follow up after the sale.",
        ],
        scene: "return",
      },
    ],
    faqs: [
      {
        question: "Can I use my own domain?",
        answer: "Yes. Connect the domain you already own and your store runs on it.",
      },
      {
        question: "Do I have to update stock on the website separately?",
        answer: "No. The website uses the same stock count as your counter and your other channels.",
      },
      {
        question: "How do shoppers pay and get their parts?",
        answer: "They pay by card at checkout and choose delivery or pickup. Calculated freight rates are available through Transdirect.",
      },
    ],
  },
];
