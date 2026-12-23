// maqalat-toc.js — فهرس المقالات مغلق، والمنشورات مخفية خارجه
// (2026-12-23). الزائر يرى الفهرس المغلق فقط، يكبس السهم فينفتح،
// يختار منشوراً فيظهر ذلك المنشور وحده مفتوحاً وبتفاعلاته تحته
// (الإعجاب/التعليقات/المشاركة مركّبة داخل المنشور نفسه في
// like-comment.js، والفهرس مجرد فهرس بلا تفاعلات). لا يلمس البث.
//
// الإخفاء نفسه بـCSS في maqalat.html (details.article مخفي إلا
// .maqalat-selected) حتى لا تومض المنشورات قبل تشغيل هذا الملف،
// و!important هناك يغلب display الذي يضعه بحث المقالات على البطاقات،
// فالبحث يفلتر بنود الفهرس فقط ولا يُظهر منشورات.
(function () {
  "use strict";
  function init() {
    var details = document.getElementById("maqalat-toc-details");
    var toc = document.getElementById("maqalat-toc");
    if (!details || !toc) return;
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("details.article"));
    // دفاع إضافي: أي تفاعلات حقنها مكوّن آخر داخل الفهرس تُزال،
    // والإصلاح الأصلي استثناء روابط الفهرس في like-comment.js.
    toc.querySelectorAll(".lc-wrap,.share-row,.share-menu").forEach(function (el) {
      el.remove();
    });

    function scrollTo(el) {
      var go = function () { el.scrollIntoView({ block: "start" }); };
      if (window.requestAnimationFrame) window.requestAnimationFrame(go);
      else setTimeout(go, 0);
    }
    // إظهار منشور واحد وحده مفتوحاً، وإخفاء وإغلاق الباقي.
    function showOnly(id, scroll) {
      var shown = null;
      cards.forEach(function (card) {
        if (card.id === id) {
          card.classList.add("maqalat-selected");
          card.open = true; // يطلق toggle فيُحمَّل جسم المقال (hydrate)
          shown = card;
        } else {
          card.classList.remove("maqalat-selected");
          card.open = false;
        }
      });
      if (shown && scroll) scrollTo(shown);
      return shown;
    }
    function hideAll() {
      cards.forEach(function (card) {
        card.classList.remove("maqalat-selected");
        card.open = false;
      });
    }
    function idFromHash() {
      var id = (location.hash || "").slice(1);
      return /^post-\d+$/.test(id) ? id : null;
    }
    // القدوم برابط مباشر (#post-N من المشاركة/البحث) يُظهر ذلك
    // المنشور وحده؛ بلا رابط يبقى الفهرس المغلق وحده ظاهراً.
    var startId = idFromHash();
    if (startId) showOnly(startId, false); else hideAll();
    window.addEventListener("hashchange", function () {
      var id = idFromHash();
      if (id) showOnly(id, true); else hideAll();
    });
    // كبس بند في الفهرس: hashchange يتكفل غالباً، لكن كبس المنشور
    // نفسه ثانية (الرابط لم يتغير) لا يطلق hashchange، فنُظهره هنا.
    toc.querySelectorAll('a[href^="#post-"]').forEach(function (a) {
      a.addEventListener("click", function () {
        showOnly((a.getAttribute("href") || "").slice(1), true);
      });
    });
    // إغلاق الزائر للمنشور الظاهر من عنوانه يعيده مخفياً ويرجع به
    // إلى الفهرس وحده، ويمسح #post-N من الرابط حتى لا يعود عند التحديث.
    cards.forEach(function (card) {
      card.addEventListener("toggle", function () {
        if (!card.open && card.classList.contains("maqalat-selected")) {
          card.classList.remove("maqalat-selected");
          if (idFromHash() === card.id && window.history && history.replaceState) {
            history.replaceState(null, "", location.pathname + location.search);
          }
          scrollTo(details);
        }
      });
    });
    // البحث يفتح الفهرس حتى يرى الزائر النتائج المفلترة؛ المنشورات
    // تبقى مخفية (CSS) حتى يختار واحداً من الفهرس.
    var input = document.getElementById("maqalat-search");
    if (input) {
      input.addEventListener("input", function () {
        if (input.value.trim()) details.open = true;
      });
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
