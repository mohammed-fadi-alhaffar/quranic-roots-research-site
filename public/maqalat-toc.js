// maqalat-toc.js — فهرس المقالات مغلق افتراضياً (2026-12-23).
// الفهرس مجرد فهرس: لا إعجاب ولا تعليقات ولا مشاركة داخله؛
// هذه تبقى تحت المنشور نفسه. لا يلمس البث.
(function () {
  "use strict";
  function init() {
    var details = document.getElementById("maqalat-toc-details");
    var toc = document.getElementById("maqalat-toc");
    if (!details || !toc) return;
    // دفاع إضافي: أي تفاعلات حقنها مكوّن آخر داخل الفهرس تُزال،
    // والإصلاح الأصلي استثناء روابط الفهرس في like-comment.js.
    toc.querySelectorAll(".lc-wrap,.share-row,.share-menu").forEach(function (el) {
      el.remove();
    });
    // البحث يفتح الفهرس حتى يرى الزائر النتائج المفلترة.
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
