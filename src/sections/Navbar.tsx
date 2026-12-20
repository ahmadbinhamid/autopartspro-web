import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/marketing/Logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { NAV_LINKS, DASHBOARD_LOGIN_URL, DEMO_HREF } from "@/constants/nav";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // The sheet covers the viewport, so lock body scroll while it's open.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg">
      <Container className="flex h-18 items-center justify-between">
        <a href="/" className="shrink-0">
          <Logo />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-base font-medium text-fg-muted hover:text-fg">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href={DASHBOARD_LOGIN_URL} variant="ghost" size="sm">
            Sign in
          </ButtonLink>
          <ButtonLink href={DEMO_HREF} size="sm">
            Request a demo
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-bg-2 text-fg"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </Container>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-bg transition-all duration-300 lg:hidden",
          mobileOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <Container className="flex h-18 items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-bg-2 text-fg"
          >
            <X className="h-5 w-5" />
          </button>
        </Container>
        <nav className="flex flex-col gap-1 px-5 pt-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-3.5 text-lg font-semibold text-fg hover:bg-bg-2"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-3 px-5">
          <ButtonLink href={DASHBOARD_LOGIN_URL} variant="secondary" size="lg" className="w-full justify-center">
            Sign in
          </ButtonLink>
          <ButtonLink href={DEMO_HREF} size="lg" className="w-full justify-center" onClick={() => setMobileOpen(false)}>
            Request a demo
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
