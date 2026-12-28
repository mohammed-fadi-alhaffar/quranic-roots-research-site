/* live264-domain-share: روابط المشاركة على mohammed-fadi-alhaffar.com */
// share125 (2026-12-24): رابط بطاقة المنشور مُصدَّر ?v=20261224 حتى يبني فيسبوك كائناً جديداً ببطاقة المنشور نفسه لا ببطاقة maqalat العامة.
// share-fix.js — تعريف دوال المشاركة المفقودة التي يستدعيها install.js
// (sharePageUrl / shareLabels / shareWhatsAppUrl لم تكن معرّفة في أي ملف،
//  فكان زر مشاركة الموقع وأزرار مشاركة المنشورات/القصائد لا تُرسم أبداً).
// يُحمَّل قبل install.js في index.html وmaqalat.html وqasaid.html. لا يلمس البث.
(function () {
  var BASE = "https://mohammed-fadi-alhaffar.com/";
  var LANG_PAGES = { en: "en.html", it: "it.html", ru: "ru.html", he: "he.html", de: "de.html", fr: "fr.html" };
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
    /* live235-share-lang-topic: محمد 06:31 CET نشر الرابط الإنجليزي
       على فيسبوك وكبس عليه فدخله عربي. رابط المشاركة يحمل اللغة
       والموضوع نفسه، وصفحة المشاركة تمرّر اللغة لصفحة الموضوع. */
    if (m) return BASE + "share/" + m[1] + "-" + m[2] + ".html" +
      (m[1] === "post" ? "?v=20261224&lang=" : "?lang=") + lang();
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
          copy: "Copy link", copied: "✓ Link copied" },
    it: { share: "Condividi", shareSite: "Condividi il sito" },
    ru: { share: "Поделиться", shareSite: "Поделиться сайтом" },
    he: { share: "שיתוף", shareSite: "שתף את האתר" },
    de: { share: "Teilen", shareSite: "Website teilen" },
    fr: { share: "Partager", shareSite: "Partager le site", author: "Mohammed Fadi Al-Haffar — Méthodologie coranique de la Formation (Kun)" } /* live226-french */
  };
  window.shareLabels = function () { return LABELS[lang()] || LABELS.ar; };
})();

// عنصر «مشاركة الموقع» في القائمة الرئيسية، بين «من نحن» و«صفحتي» (2026-12-23).
// يكبس فيشارك الموقع كله ببطاقته مثل أيقونة الترويسة تماماً، والأيقونة باقية.
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else { fn(); }
  }
  ready(function () {
    if (document.querySelector(".share-menu-item")) return;
    /* live237-menu-share-once: بند مشاركة الموقع موجود أصلاً بالقائمة،
       فلا نضيف ثانياً (لقطة محمد 07:45 CET: مرتين) */
    if (document.querySelector(".nav-links [data-share-site222]")) return;
    var about = document.querySelector('.nav-links a[data-i18n="nav_about"]');
    if (!about || !about.parentNode) return;
    var item = document.createElement("a");
    item.href = "#";
    item.className = "share-menu-item";
    item.textContent = "🔗 " + window.shareLabels().shareSite;
    item.addEventListener("click", function (e) {
      e.preventDefault();
      var url = window.sharePageUrl("");
      // الرابط وحده دون نص قبله حتى تظهر بطاقة المعاينة، مثل أيقونة الترويسة.
      if (navigator.share) {
        navigator.share({ url: url }).catch(function () {});
      } else if (window.openWhatsAppAppFirst) {
        window.openWhatsAppAppFirst(url);
      } else {
        window.open(window.shareWhatsAppUrl(""), "_blank", "noopener");
      }
    });
    // بعد «من نحن» مباشرة، أي قبل «صفحتي» التالية لها في القائمة.
    about.parentNode.insertBefore(item, about.nextSibling);
  });
})();
