// src/entry-server.tsx
// Build-time rendering, so search engines get full pages without JS.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "@/App";
import { PAGES } from "@/constants/seo";
import { renderHead, renderSitemap } from "@/lib/head";

export const pages = PAGES.map((page) => ({
  path: page.path,
  head: renderHead(page),
  render: () =>
    renderToString(
      <StrictMode>
        <App path={page.path} />
      </StrictMode>,
    ),
}));

export const sitemap = renderSitemap(PAGES);
