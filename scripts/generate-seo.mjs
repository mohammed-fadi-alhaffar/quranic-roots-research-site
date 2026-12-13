// توليد ملفات SEO من الدومين المهيأ — من الصفر، بلا أي كود منسوخ.
// يقرأ PUBLIC_SITE_URL من متغير البيئة، وإلا من wrangler.toml [vars]،
// وإلا يستعمل الدومين المجاني المؤقت الافتراضي.
// الاستعمال:
//   node scripts/generate-seo.mjs            يكتب sitemap وrobots ويضبط canonical الصفحة الرئيسية
//   node scripts/generate-seo.mjs --check    يتحقق فقط أن الكل مطابق للدومين المهيأ
// القاعدة: الدومين يُغيَّر في سطر واحد فقط (PUBLIC_SITE_URL في wrangler.toml)،
// وهذا السكربت ينسخ التغيير إلى sitemap وrobots تلقائياً.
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

const pages = ["", "search.html", "ask.html", "root.html?root=ربي", "root.html?root=ضد", "researcher.html", "about.html", "donate.html", "manhaj.html", "jadwal.html", "maqalat.html", "qasaid.html", "videos.html", "privacy.html"];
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
const indexPath = join(root, "public", "index.html");
// canonical وog:url للصفحة الرئيسية يجب أن يطابقا أول رابط في sitemap تماماً
const homeUrl = `${siteUrl}/`;
const canonicalTag = `<link rel="canonical" href="${homeUrl}">`;
const ogUrlTag = `<meta property="og:url" content="${homeUrl}">`;
function fixedIndex(html) {
  let out = html.replace(/<link rel="canonical"[^>]*>\n?/g, "");
  out = out.replace(/<meta property="og:url"[^>]*>\n?/g, "");
  return out.replace(/(<meta property="og:type"[^>]*>\n?)/, `$1${canonicalTag}\n${ogUrlTag}\n`);
}
const indexHtml = readFileSync(indexPath, "utf8");
if (check) {
  const ok =
    readFileSync(sitemapPath, "utf8") === sitemap &&
    readFileSync(robotsPath, "utf8") === robots &&
    indexHtml.includes(canonicalTag) &&
    indexHtml.includes(ogUrlTag);
  if (ok) {
    console.log(`SEO OK — sitemap وrobots وcanonical يطابقان الدومين: ${siteUrl}`);
  } else {
    console.error(`SEO غير مطابق للدومين ${siteUrl} — شغّل: npm run build`);
    process.exit(1);
  }
} else {
  writeFileSync(sitemapPath, sitemap);
  writeFileSync(robotsPath, robots);
  writeFileSync(indexPath, fixedIndex(indexHtml));
  console.log(`SEO مولَّد للدومين: ${siteUrl}`);
}
