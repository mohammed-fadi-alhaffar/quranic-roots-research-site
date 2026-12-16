/* تصحيحات الباحث الفورية: تُجلب من خادم Cloudflare الصغير وتُعرض
   فوق نصوص القصائد والمقالات فوراً، بلا إعادة نشر الموقع.
   إذا تعذّر الوصول إلى الخادم تبقى النصوص الأصلية كما هي، بصمت. */
(function () {
  "use strict";

  // ⚠️ بعد نشر الخادم: ضع هنا رابط workers.dev نفسه الموجود في admin-edit.js
  var WORKER_URL = "https://corrections.mohammed-fadi-alhaffar.workers.dev";

  window.CORRECTION_OVERRIDES = window.CORRECTION_OVERRIDES || {};

  function currentLang() {
    // نفس قاعدة i18n.js: لغة الموقع الحالية أولاً، ثم اختيار الزائر
    // المحفوظ، وإلا لغة الموبايل تلقائياً في أول زيارة.
    var current = window.currentLang;
    if (current === "ar" || current === "en" || current === "it" ||
        current === "ru" || current === "he") return current;
    try {
      var saved = window.localStorage.getItem("lang");
      if (saved === "ar" || saved === "en" || saved === "it" ||
          saved === "ru" || saved === "he") return saved;
    } catch (e) {}
    var langs = (navigator.languages && navigator.languages.length)
      ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < langs.length; i++) {
      var code = String(langs[i] || "").toLowerCase().split("-")[0];
      if (code === "iw") code = "he";
      if (code === "ar" || code === "en" || code === "it" ||
          code === "ru" || code === "he") return code;
    }
    return "ar";
  }

  function applyPoem(card, text) {
    // النص العربي الأصلي يُصحَّح دائماً، حتى لو كانت الترجمة ظاهرة:
    // زر «النص العربي الأصلي» سيُظهر النص المصحح.
    var original = card.querySelector(".poem-original");
    if (original) original.textContent = text;
    // النص الرئيسي يُصحَّح فقط في العربية؛ أي ترجمة أخرى
    // تبقى كما هي ولا تُستبدل بنص عربي.
    if (currentLang() === "ar") {
      var poemText = card.querySelector(".poem-text");
      if (poemText) poemText.textContent = text;
    }
  }

  function applyArticle(card, text) {
    var body = card.querySelector(".article-body");
    if (!body) return;
    body.textContent = "";
    text.split(/\n{2,}/).forEach(function (paragraph) {
      var p = document.createElement("p");
      paragraph.split("\n").forEach(function (line, i) {
        if (i > 0) p.appendChild(document.createElement("br"));
        p.appendChild(document.createTextNode(line));
      });
      body.appendChild(p);
    });
  }

  // تُستعمل أيضاً من admin-edit.js بعد الحفظ، ليرى الباحث تصحيحه فوراً.
  window.applyCorrectionOverride = function (anchor, kind, text) {
    window.CORRECTION_OVERRIDES[anchor] = { kind: kind, text: text };
    var card = document.getElementById(anchor);
    if (!card || typeof text !== "string") return;    if (text.trim() === "[[محذوف]]") { card.style.display = "none"; return; }
    if (kind === "قصيدة" || card.classList.contains("poem")) {
      applyPoem(card, text);
    } else {
      applyArticle(card, text);
    }
  };

  function loadOverrides() {
    if (WORKER_URL.indexOf("REPLACE-ME") !== -1) return; // الخادم لم يُنشر بعد
    fetch(WORKER_URL + "/overrides", { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("overrides " + res.status);
        return res.json();
      })
      .then(function (overrides) {
        Object.keys(overrides || {}).forEach(function (anchor) {
          var item = overrides[anchor] || {};
          if (typeof item.text === "string" && item.text) {
            window.applyCorrectionOverride(anchor, item.kind, item.text);
          }
        });
      })
      .catch(function () {
        // بصمت: النصوص الأصلية المنشورة تبقى ظاهرة.
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadOverrides);
  } else {
    loadOverrides();
  }
})();
