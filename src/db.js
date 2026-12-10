// وصول Worker إلى D1 — قراءة الصفوف الموثّقة فقط.
// لا يُرجع أي صف بحالة pending إلى الزوار أبداً.
export async function getRootByCommand(db, command) {
  const r = await db.prepare(
    "SELECT id, root_letters, command, balance_1, balance_2, balance_3, method_note FROM roots WHERE command = ? AND status = 'verified'"
  ).bind(command).first();
  return r || null;
}
export async function getWordsByRoot(db, rootId) {
  const { results } = await db.prepare(
    "SELECT id, word, form, meaning_method FROM words WHERE root_id = ? AND status = 'verified'"
  ).bind(rootId).all();
  return results || [];
}
export async function countOccurrencesByRoot(db, rootId) {
  const r = await db.prepare(
    "SELECT COUNT(*) AS n FROM occurrences WHERE root_id = ? AND status = 'verified'"
  ).bind(rootId).first();
  return r ? r.n : 0;
}
export async function getVersesByRoot(db, rootId) {
  const { results } = await db.prepare(
    "SELECT v.surah_number, v.ayah_number, v.surah_name, v.text FROM occurrences o JOIN verses v ON v.surah_number = o.surah_number AND v.ayah_number = o.ayah_number WHERE o.root_id = ? AND o.status = 'verified' AND v.status = 'verified' ORDER BY v.surah_number, v.ayah_number"
  ).bind(rootId).all();
  return results || [];
}
