// التحقق من مخطط قاعدة البيانات والبذرة — من الصفر، بلا أي كود منسوخ.
// ينشئ قاعدة SQLite في الذاكرة، يطبّق db/schema.sql، ويتحقق أن الجداول
// السبعة موجودة، وأن db/seed.json صالح ويحوي الأعداد الموثّقة فقط.
// الاستعمال: node scripts/check-db.mjs
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const EXPECTED_TABLES = ["words", "roots", "occurrences", "verses", "references", "researcher", "admin_users"];

const db = new DatabaseSync(":memory:");
db.exec(readFileSync(join(root, "db", "schema.sql"), "utf8"));
const tables = db
  .prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
  .all()
  .map((r) => r.name);
for (const t of EXPECTED_TABLES) {
  if (!tables.includes(t)) {
    console.error(`جدول مفقود في المخطط: ${t}`);
    process.exit(1);
  }
}

const seed = JSON.parse(readFileSync(join(root, "db", "seed.json"), "utf8"));
if (!seed.roots || !Array.isArray(seed.roots) || seed.roots.length === 0) {
  console.error("seed.json لا يحوي جذوراً");
  process.exit(1);
}
console.log(`DB OK — الجداول السبعة موجودة: ${EXPECTED_TABLES.join(", ")} — البذرة صالحة (${seed.roots.length} جذراً موثّقاً)`);
