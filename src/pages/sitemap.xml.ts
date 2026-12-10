import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const routes = Object.keys(import.meta.glob("./**/index.astro"))
    .map((path) => path.replace(/^\./, "").replace(/index\.astro$/, "").replace(/\/$/, "") || "/")
    .sort();
  const urls = routes.map((route) => `  <url><loc>${new URL(route, site).href}</loc></url>`);

  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
  ].join("\n"), { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
