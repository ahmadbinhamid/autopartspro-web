import { Logo } from "@/components/marketing/Logo";
import { Container } from "@/components/ui/container";
import { NAV_LINKS } from "@/constants/nav";
import { LANDING_PAGES } from "@/constants/landingPages";
import { LEGAL_CONTACT_EMAIL } from "@/constants/legal";
import { MAKER, PRIVACY_PATH, TERMS_PATH } from "@/constants/paths";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [...NAV_LINKS],
  },
  {
    title: "Solutions",
    links: LANDING_PAGES.map((page) => ({ label: page.navLabel, href: page.path })),
  },
  {
    title: "Company",
    links: [
      { label: "Contact", href: `mailto:${LEGAL_CONTACT_EMAIL}` },
      { label: "Terms of Service", href: TERMS_PATH },
      { label: "Privacy Policy", href: PRIVACY_PATH },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-base leading-relaxed text-fg-muted">
              Software for wreckers and car parts sellers. One stock count for eBay, Google, your website and your counter.
            </p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-base font-bold text-fg">{column.title}</h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-base text-fg-muted transition-colors hover:text-accent-strong">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-fg-muted">© {new Date().getFullYear()} Parts Manager. All rights reserved.</p>
          <p className="text-sm text-fg-muted">
            A product by{" "}
            <a href={MAKER.url} target="_blank" rel="noopener" className="font-semibold text-fg underline underline-offset-4 hover:text-accent-strong">
              {MAKER.name}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
