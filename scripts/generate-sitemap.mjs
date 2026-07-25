// scripts/generate-sitemap.mjs
//
// Generates public/sitemap.xml including every real product from Supabase,
// not just the static core pages. Run this before each deploy (or wire it
// into your build command) so new products added via /adminpages/dashboard
// get picked up automatically.
//
// Usage:
//   node scripts/generate-sitemap.mjs
//
// Requires these in your .env (same values you already use for the app):
//   VITE_SUPABASE_URL=...
//   VITE_SUPABASE_PUBLISHABLE_KEY=...

import { createClient } from "@supabase/supabase-js";
import { writeFileSync } from "fs";
import "dotenv/config";

const SITE_URL = "https://www.velroxgear.com";

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY in .env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// category URL segment -> Supabase table name
const CATEGORY_TABLES = {
  gloves: "gloves_products",
  jackets: "jackets_products",
  sportswear: "sportswear_products",
  "pvc-patches": "pvc_patches_products",
};

const STATIC_PAGES = [
  { loc: "/", changefreq: "weekly", priority: "1.0" },
  { loc: "/about", changefreq: "monthly", priority: "0.6" },
  { loc: "/quality", changefreq: "monthly", priority: "0.6" },
  { loc: "/contact", changefreq: "monthly", priority: "0.7" },
  { loc: "/gloves", changefreq: "weekly", priority: "0.9" },
  { loc: "/jackets", changefreq: "weekly", priority: "0.9" },
  { loc: "/sportswear", changefreq: "weekly", priority: "0.9" },
  { loc: "/pvc-patches", changefreq: "weekly", priority: "0.9" },
];

async function fetchProductUrls() {
  const urls = [];

  for (const [category, table] of Object.entries(CATEGORY_TABLES)) {
    const { data, error } = await supabase.from(table).select("slug, created_at");

    if (error) {
      console.error(`Failed to fetch ${table}:`, error.message);
      continue;
    }

    for (const row of data ?? []) {
      if (!row.slug) continue;
      urls.push({
        loc: `/${category}/product/${row.slug}`,
        changefreq: "monthly",
        priority: "0.7",
        lastmod: row.created_at ? row.created_at.slice(0, 10) : undefined,
      });
    }
  }

  return urls;
}

function buildXml(entries) {
  const urlTags = entries
    .map((entry) => {
      const lastmodTag = entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : "";
      return `  <url>
    <loc>${SITE_URL}${entry.loc}</loc>${lastmodTag}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlTags}\n</urlset>\n`;
}

async function main() {
  console.log("Fetching product slugs from Supabase...");
  const productUrls = await fetchProductUrls();
  console.log(`Found ${productUrls.length} products across ${Object.keys(CATEGORY_TABLES).length} categories.`);

  const allEntries = [...STATIC_PAGES, ...productUrls];
  const xml = buildXml(allEntries);

  writeFileSync("public/sitemap.xml", xml, "utf8");
  console.log(`✅ Wrote public/sitemap.xml with ${allEntries.length} total URLs.`);
}

main();
