// src/app/robots.js
// NEW: the rules file search engines read first, at https://goatwatch.app/robots.txt
// It says "you may read the public site", points them to the site map, and keeps them out of private areas.
// (robots.txt is a polite request, not security: private pages are still protected by login.)
import { SITE_URL } from "@/lib/site";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",                                   // every search engine (Google, Bing, ...)
        allow: "/",                                       // the public site is welcome
        disallow: ["/api/", "/admin", "/dashboard", "/notifications", "/reset-password"], // server routes + private pages
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,                   // where the page list lives (made by src/app/sitemap.js)
    host: SITE_URL,                                       // the main address of the site
  };
}
