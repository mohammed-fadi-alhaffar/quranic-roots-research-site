// واجهة البحث — من الصفر، بلا أي كود منسوخ.
// البحث يكون بالأمر الكوني الثنائي، فيعرض كل ما أتى على ذلك الأمر.
// البيانات الموثّقة فقط هي التي تظهر؛ أي بيان «قيد التحقق» لا يُعرض.
const VERIFIED = {
  "عربي": { command: "ربي", balance: "راب، روب، ريب", count: "أسرة رب: 980 مرة في 871 آية — أسرة عربي: 22 مرة في 22 آية", source: "Quranic Arabic Corpus" },
  "عضد": { command: "ضد", balance: "ضاد، دود، ضيد", count: "آيتان موثّقتان: القصص 35، الكهف 51 — العدد الكامل قيد التحقق", source: "النص القرآني الموثّق" }
};
function searchWord(q) {
  q = (q || "").trim();
  if (!q) return null;
  if (VERIFIED[q]) return { word: q, ...VERIFIED[q] };
  return { word: q, status: "pending", note: "هذه الكلمة قيد التحقق بعد، ولم تُوثَّق أعدادها أو آياتها في هذه المرحلة." };
}
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  const out = document.getElementById("search-result");
  if (!form || !input || !out) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = searchWord(input.value);
    if (!r) { out.textContent = ""; return; }
    if (r.status === "pending") {
      out.innerHTML = "<div class='card'><strong>" + r.word + "</strong><p>" + r.note + "</p></div>";
    } else {
      out.innerHTML = "<div class='card'><h2>" + r.word + "</h2><p>الأمر الكوني: <span class='cmd'>" + r.command + "</span></p><p>الميزان: " + r.balance + "</p><p>" + r.count + "</p><p class='muted'>المصدر: " + r.source + "</p></div>";
    }
  });
});
