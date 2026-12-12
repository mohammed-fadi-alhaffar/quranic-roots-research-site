/* تصحيحات الباحث الفورية: تُجلب من خادم Cloudflare الصغير وتُعرض
   فوق نصوص القصائد والمقالات فوراً، بلا إعادة نشر الموقع.
   إذا تعذّر الوصول إلى الخادم تبقى النصوص الأصلية كما هي، بصمت. */
(function () {
  "use strict";

  // ⚠️ بعد نشر الخادم: ضع هنا رابط workers.dev نفسه الموجود في admin-edit.js
  var WORKER_URL = "https://corrections.mohammed-fadi-alhaffar.workers.dev";

  window.CORRECTION_OVERRIDES = window.CORRECTION_OVERRIDES || {};

  function currentLang() {
    try {
      return window.localStorage.getItem("lang") || "ar";
    } catch (e) {
      return "ar";
    }
  }

  function applyPoem(card, text) {
    // النص العربي الأصلي يُصحَّح دائماً، حتى لو كانت الترجمة ظاهرة:
    // زر «النص العربي الأصلي» سيُظهر النص المصحح.
    var original = card.querySelector(".poem-original");
    if (original) original.textContent = text;
    // النص الرئيسي يُصحَّح فقط في العربية؛ الترجمة الإنجليزية/الإيطالية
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
    if (!card || typeof text !== "string") return;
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
