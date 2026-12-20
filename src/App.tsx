import { LANDING_PAGES } from "@/constants/landingPages";
import { PRIVACY_PATH, TERMS_PATH } from "@/constants/paths";
import { HomePage } from "@/pages/HomePage";
import { LandingPage } from "@/pages/LandingPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { TermsPage } from "@/pages/TermsPage";
import { Footer } from "@/sections/Footer";
import { Navbar } from "@/sections/Navbar";

// No router: every page is its own prerendered file and a full page load.
function renderPage(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return <HomePage />;
  if (path === PRIVACY_PATH) return <PrivacyPolicyPage />;
  if (path === TERMS_PATH) return <TermsPage />;
  const landing = LANDING_PAGES.find((page) => page.path === path);
  return landing ? <LandingPage page={landing} /> : <NotFoundPage />;
}

export default function App({ path }: { path: string }) {
  return (
    <>
      <Navbar />
      <main>{renderPage(path)}</main>
      <Footer />
    </>
  );
}
