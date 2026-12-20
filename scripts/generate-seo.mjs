// توليد ملفات SEO من الدومين المهيأ — من الصفر، بلا أي كود منسوخ.
// يقرأ PUBLIC_SITE_URL من متغير البيئة، وإلا من wrangler.toml [vars]،
// وإلا يستعمل الدومين المجاني المؤقت الافتراضي.
// الاستعمال:
//   node scripts/generate-seo.mjs            يكتب sitemap وrobots ويضبط canonical وog:url لكل صفحة ثابتة
//   node scripts/generate-seo.mjs --check    يتحقق فقط أن الكل مطابق للدومين المهيأ
// القاعدة: الدومين يُغيَّر في سطر واحد فقط (PUBLIC_SITE_URL في wrangler.toml)،
// وهذا السكربت ينسخ التغيير إلى sitemap وrobots وcanonical وog:url تلقائياً.
// الدومين الحي الحالي هو github.io؛ أي canonical قديم على دومين آخر
// يُستبدل هنا ولا يبقى مخالفاً لروابط sitemap.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_URL = "https://mohammed-fadi-alhaffar.github.io/quranic-roots-research-site";

function readSiteUrl() {
  if (process.env.PUBLIC_SITE_URL) return process.env.PUBLIC_SITE_URL.trim();
  const toml = readFileSync(join(root, "wrangler.toml"), "utf8");
  const m = toml.match(/^\s*PUBLIC_SITE_URL\s*=\s*"([^"]+)"/m);
  if (m) return m[1].trim();
  return DEFAULT_URL;
}

const siteUrl = readSiteUrl().replace(/\/+$/, "");
if (!/^https:\/\/[A-Za-z0-9.-]+(\/[A-Za-z0-9._~-]+)*$/.test(siteUrl)) {
  console.error(`PUBLIC_SITE_URL غير صالح: ${siteUrl}`);
  process.exit(1);
}

const pages = ["", "search.html", "ask.html", "root.html?root=ربي", "root.html?root=ضد", "researcher.html", "about.html", "donate.html", "manhaj.html", "jadwal.html", "maqalat.html", "qasaid.html", "videos.html", "bada-al-takwin.html", "stats.html", "privacy.html", "arena.html","de.html"];
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map((p) => `  <url><loc>${siteUrl}/${p}</loc></url>`).join("\n") +
  `\n</urlset>\n`;
const robots =
  `User-agent: *\n` +
  `Allow: /\n` +
  `Disallow: /admin.html\n` +
  `Sitemap: ${siteUrl}/sitemap.xml\n`;

const check = process.argv.includes("--check");
const sitemapPath = join(root, "public", "sitemap.xml");
const robotsPath = join(root, "public", "robots.txt");

// canonical وog:url لكل صفحة ثابتة يجب أن يطابقا رابطها في sitemap تماماً.
// صفحة root.html ديناميكية بحسب ?root=، فلا نثبّت لها canonical واحداً
// يدمج الجذور المختلفة؛ نزيل منها أي canonical/og:url قديم فقط.
const canonicalPages = [...new Set(pages.map((p) => p.split("?")[0]))];
function pageUrl(page) {
  return page ? `${siteUrl}/${page}` : `${siteUrl}/`;
}
function stripSeoUrlTags(html) {
  return html
    .replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>\n?/gi, "")
    .replace(/<meta\b[^>]*\bproperty=["']og:url["'][^>]*>\n?/gi, "");
}
function fixedPage(html, page) {
  const out = stripSeoUrlTags(html);
  if (page === "root.html") return out;
  const url = pageUrl(page);
  const tags =
    `<link rel="canonical" href="${url}">\n` +
    `<meta property="og:url" content="${url}">\n`;
  if (/<meta\b[^>]*\bproperty=["']og:type["'][^>]*>/i.test(out)) {
    return out.replace(
      /(<meta\b[^>]*\bproperty=["']og:type["'][^>]*>\n?)/i,
      `$1${tags}`,
    );
  }
  return out.replace(/<\/head>/i, `${tags}</head>`);
}
const pageFiles = canonicalPages.map((page) => {
  const file = page || "index.html";
  const path = join(root, "public", file);
  const html = readFileSync(path, "utf8");
  return { page, file, path, html, fixed: fixedPage(html, page) };
});

if (check) {
  const mismatched = pageFiles
    .filter(({ html, fixed }) => html !== fixed)
    .map(({ file }) => file);
  const ok =
    readFileSync(sitemapPath, "utf8") === sitemap &&
    readFileSync(robotsPath, "utf8") === robots &&
    mismatched.length === 0;
  if (ok) {
    console.log(`SEO OK — sitemap وrobots وcanonical وog:url يطابقان الدومين: ${siteUrl}`);
  } else {
    const where = mismatched.length ? ` — الصفحات المخالفة: ${mismatched.join(", ")}` : "";
    console.error(`SEO غير مطابق للدومين ${siteUrl}${where} — شغّل: npm run build`);
    process.exit(1);
  }
} else {
  writeFileSync(sitemapPath, sitemap);
  writeFileSync(robotsPath, robots);
  for (const { path, html, fixed } of pageFiles) {
    if (html !== fixed) writeFileSync(path, fixed);
  }
  console.log(`SEO مولَّد للدومين: ${siteUrl}`);
}
