// share-fix.js — تعريف دوال المشاركة المفقودة التي يستدعيها install.js
// (sharePageUrl / shareLabels / shareWhatsAppUrl لم تكن معرّفة في أي ملف،
//  فكان زر مشاركة الموقع وأزرار مشاركة المنشورات/القصائد لا تُرسم أبداً).
// يُحمَّل قبل install.js في index.html وmaqalat.html وqasaid.html. لا يلمس البث.
(function () {
  var BASE = "https://mohammed-fadi-alhaffar.github.io/quranic-roots-research-site/";
  var LANG_PAGES = { en: "en.html", it: "it.html", ru: "ru.html", he: "he.html", de: "de.html" };
  function lang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      return (q || document.documentElement.lang || localStorage.getItem("lang") || "ar").slice(0, 2);
    } catch (e) { return "ar"; }
  }
  // "#post-286" -> share/post-286.html (بطاقة بصورة المنشور واسمه)
  // "#poem-1"   -> share/poem-1.html   (موجودة أصلاً وتعمل)
  // ""          -> الصفحة الرئيسية بلغة الواجهة (بطاقة الموقع كله)
  window.sharePageUrl = function (hash) {
    var m = /^#(post|poem)-(\d+)$/.exec(hash || "");
    if (m) return BASE + "share/" + m[1] + "-" + m[2] + ".html";
    var l = lang();
    return BASE + (LANG_PAGES[l] || "");
  };
  window.shareWhatsAppUrl = function (hash) {
    return "https://wa.me/?text=" + encodeURIComponent(window.sharePageUrl(hash));
  };
  var LABELS = {
    ar: { share: "مشاركة", shareSite: "مشاركة الموقع", author: "محمد فادي الحفار — المنهج الكوني القرآني",
          whatsapp: "واتساب", telegram: "تيليغرام", facebook: "فيسبوك", x: "إكس",
          copy: "نسخ الرابط", copied: "✓ نُسخ الرابط" },
    en: { share: "Share", shareSite: "Share the site", author: "Mohammed Fadi Al-Haffar — Quranic Cosmic Methodology",
          whatsapp: "WhatsApp", telegram: "Telegram", facebook: "Facebook", x: "X",
          copy: "Copy link", copied: "✓ Link copied" }
  };
  window.shareLabels = function () { return LABELS[lang()] || LABELS.ar; };
})();
