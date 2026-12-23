/* تصحيحات الباحث الفورية: تُجلب من خادم Cloudflare الصغير وتُعرض
   فوق نصوص القصائد والمقالات فوراً، بلا إعادة نشر الموقع.
   إذا تعذّر الوصول إلى الخادم تبقى النصوص الأصلية كما هي، بصمت. */
(function () {
  "use strict";

  // ⚠️ بعد نشر الخادم: ضع هنا رابط workers.dev نفسه الموجود في admin-edit.js
  var WORKER_URL = "https://corrections.mohammed-fadi-alhaffar.workers.dev";

  window.CORRECTION_OVERRIDES = window.CORRECTION_OVERRIDES || {}; if (document.querySelector('[id^="post-"],[data-like-comment]') && !document.querySelector('script[src*="like-comment.js"]')) { var lc = document.createElement('script'); lc.src = 'like-comment.js?v=20261223'; lc.defer = true; document.body.appendChild(lc); }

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

  function initMaqalatTitleOrder() {
    var input = document.getElementById("maqalat-search");
    if (!input || input.dataset.titleOrder) return;
    input.dataset.titleOrder = "1";
    var toc = document.getElementById("maqalat-toc");
    var rows = toc ? Array.prototype.slice.call(toc.querySelectorAll("li")) : [];
    var cards = Array.prototype.slice.call(document.querySelectorAll("details.article"));
    var cardParent = cards.length ? cards[0].parentNode : null;
    var MAP = {"أ":"ا","إ":"ا","آ":"ا","ٱ":"ا","ؤ":"و","ئ":"ي","ة":"ه","ى":"ي","ء":"","٠":"0","١":"1","٢":"2","٣":"3","٤":"4","٥":"5","٦":"6","٧":"7","٨":"8","٩":"9","۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9"};
    function norm(x) { return String(x || "").toLowerCase().replace(/[\u064b-\u065f\u0670\u0640\u06d6-\u06edأإآٱؤئةىء٠-٩۰-۹]/g, function (c) { return MAP[c] !== undefined ? MAP[c] : ""; }); }
    function titleHit(el, tokens) { var hay = norm(el.tagName === "DETAILS" ? ((el.querySelector("summary") || {}).textContent || "") : (el.getAttribute("data-search") || "")); return tokens.every(function (t) { return hay.indexOf(t) !== -1; }); }
    function reorder(list, parent, tokens) {
      if (!parent || !list.length) return;
      var visible = list.filter(function (el) { return el.style.display !== "none"; });
      var hidden = list.filter(function (el) { return el.style.display === "none"; });
      var ordered = !tokens.length ? list.slice() : visible.filter(function (el) { return titleHit(el, tokens); }).concat(visible.filter(function (el) { return !titleHit(el, tokens); })).concat(hidden);
      ordered.forEach(function (el) { parent.appendChild(el); });
    }
    input.addEventListener("input", function () {
      var q = norm(input.value.trim());
      var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
      setTimeout(function () { reorder(rows, toc, tokens); reorder(cards, cardParent, tokens); }, 0);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initMaqalatTitleOrder); else initMaqalatTitleOrder();

})();
