// واجهة البحث API — Cloudflare Worker، قراءة فقط للزوار.
// GET /api/search?q=عربي  → الجذر، كلماته، إحصاؤه، آياته الموثّقة فقط.
import { getRootByCommand, getWordsByRoot, countOccurrencesByRoot, getVersesByRoot } from "./db.js";
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/search") {
      return new Response(JSON.stringify({ error: "not_found" }), { status: 404, headers: { "content-type": "application/json; charset=utf-8" } });
    }
    const q = (url.searchParams.get("q") || "").trim();
    if (!q) {
      return new Response(JSON.stringify({ error: "missing_q" }), { status: 400, headers: { "content-type": "application/json; charset=utf-8" } });
    }
    // في هذه المرحلة الأولى: البحث بالأمر الكوني مباشرة.
    // ربط الكلمة بأمرها يأتي من جدول words في المراحل التالية.
    const root = await getRootByCommand(env.DB, q);
    if (!root) {
      return new Response(JSON.stringify({ query: q, status: "pending", note: "هذه الكلمة قيد التحقق بعد، ولم تُوثَّق أعدادها أو آياتها في هذه المرحلة." }), { headers: { "content-type": "application/json; charset=utf-8" } });
    }
    const [words, count, verses] = await Promise.all([
      getWordsByRoot(env.DB, root.id),
      countOccurrencesByRoot(env.DB, root.id),
      getVersesByRoot(env.DB, root.id),
    ]);
    return new Response(JSON.stringify({ query: q, root, words, occurrences_verified: count, verses }), { headers: { "content-type": "application/json; charset=utf-8" } });
  },
};
