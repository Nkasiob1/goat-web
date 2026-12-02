// src/app/sitemap.js
// NEW: the site map Google reads at https://goatwatch.app/sitemap.xml
// It lists GOAT's public pages so Google finds them (the About page included) without waiting to stumble on links.
// Next.js turns this list into the XML file automatically. Private pages (dashboard, admin, login) are left out on purpose.
import { SITE_URL } from "@/lib/site";                    // "https://goatwatch.app", kept in one place

// Each page: its path, how often it changes, and how important it is compared with the others (0 to 1)
const PAGES = [
  { path: "", changeFrequency: "daily", priority: 1.0 },            // home page
  { path: "/vet", changeFrequency: "daily", priority: 0.9 },        // coin check
  { path: "/radar", changeFrequency: "hourly", priority: 0.8 },     // new coins, updated all day
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },    // who runs GOAT (founder, CAC number)
  { path: "/markets", changeFrequency: "hourly", priority: 0.6 },
  { path: "/news", changeFrequency: "hourly", priority: 0.6 },
  { path: "/risk", changeFrequency: "weekly", priority: 0.5 },
  { path: "/charts", changeFrequency: "daily", priority: 0.5 },
  { path: "/community", changeFrequency: "daily", priority: 0.5 },
  { path: "/download", changeFrequency: "monthly", priority: 0.5 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/refunds", changeFrequency: "yearly", priority: 0.3 },     // refund policy
];

export default function sitemap() {
  const now = new Date();                                 // "last changed" date Google sees (the day of the build)
  return PAGES.map((p) => ({
    url: `${SITE_URL}${p.path}`,                          // full address, e.g. https://goatwatch.app/about
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
