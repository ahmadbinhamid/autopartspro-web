// src/lib/head.ts
// Builds the <head> tags written into each prerendered page.
import { LEGAL_CONTACT_EMAIL } from "@/constants/legal";
import { MAKER } from "@/constants/paths";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/constants/seo";
import type { PageMeta } from "@/types/marketing";

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const named = (name: string, content: string) => `<meta name="${name}" content="${escape(content)}" />`;
const property = (name: string, content: string) => `<meta property="${name}" content="${escape(content)}" />`;

export const pageUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

function siteSchema() {
  const organization = { "@id": `${SITE_URL}/#organization` };
  return [
    {
      "@type": "Organization",
      ...organization,
      name: SITE_NAME,
      url: pageUrl("/"),
      logo: `${SITE_URL}/branding/logo-mark.png`,
      description: SITE_DESCRIPTION,
      areaServed: { "@type": "Country", name: "Australia" },
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: LEGAL_CONTACT_EMAIL, areaServed: "AU" },
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: pageUrl("/"), inLanguage: "en-AU", publisher: organization },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: pageUrl("/"),
      description: SITE_DESCRIPTION,
      publisher: organization,
      creator: { "@type": "Organization", name: MAKER.name, url: MAKER.url },
    },
  ];
}

function pageSchema({ path, faqs, breadcrumb }: PageMeta) {
  const schema: object[] = [];
  if (faqs) {
    schema.push({
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }
  if (breadcrumb) {
    schema.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: pageUrl("/") },
        { "@type": "ListItem", position: 2, name: breadcrumb, item: pageUrl(path) },
      ],
    });
  }
  return schema;
}

export function renderHead(page: PageMeta) {
  const title = `${page.title} | ${SITE_NAME}`;
  if (page.noIndex) return [`<title>${escape(title)}</title>`, named("robots", "noindex")].join("\n    ");

  const url = pageUrl(page.path);
  const image = `${SITE_URL}/og-image.png`;
  const graph = { "@context": "https://schema.org", "@graph": [...siteSchema(), ...pageSchema(page)] };
  return [
    `<title>${escape(title)}</title>`,
    named("description", page.description),
    named("robots", "index, follow, max-image-preview:large"),
    `<link rel="canonical" href="${url}" />`,
    property("og:type", "website"),
    property("og:site_name", SITE_NAME),
    property("og:locale", "en_AU"),
    property("og:title", title),
    property("og:description", page.description),
    property("og:url", url),
    property("og:image", image),
    property("og:image:width", "1200"),
    property("og:image:height", "630"),
    property("og:image:alt", "A ute pulled apart into parts that are for sale"),
    named("twitter:card", "summary_large_image"),
    // Escaped so text can never close the script tag early.
    `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}

export function renderSitemap(pages: PageMeta[]) {
  const urls = pages.filter((page) => !page.noIndex).map((page) => `  <url><loc>${pageUrl(page.path)}</loc></url>`);
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, "</urlset>", ""].join("\n");
}
