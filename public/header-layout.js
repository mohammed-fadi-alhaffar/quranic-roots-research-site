// Header layout: menu pill + centered circles.
// The hamburger circle becomes a pill button (القائمة / Menu / Меню /
// תפריט / Menü) on the Quran-icon side, same size/style as the
// donate/refresh pills. The search/globe/sun (and music) circles sit
// centered between the menu pill and the refresh pill. The Quran
// icon itself is untouched. Logical properties mirror the layout
// automatically between RTL (ar/he) and LTR (en/ru/it/de).
(function () {
  "use strict"; if (window.__headerLayoutDone) return; window.__headerLayoutDone = true;
  var L = "ar";
  try {
    L = new URLSearchParams(location.search).get("lang") ||
        localStorage.getItem("lang") || document.documentElement.lang || "ar";
  } catch (e) {}
  L = String(L).slice(0, 2).toLowerCase();
  var LABELS = { ar: "القائمة", en: "Menu", ru: "Меню", it: "Menu", he: "תפריט", de: "Menü" };
  var label = LABELS[L] || LABELS.ar;

  var css =
    ".topbar .menu-pill{order:2;flex:0 0 auto;display:inline-flex;align-items:center;" +
    "justify-content:center;width:7rem;height:2.35rem;border-radius:999px;" +
    "border:2px solid var(--gold,#c9a227);background:var(--card,#fff);" +
    "color:var(--green-dark,#14532d);font-weight:800;font-size:.95rem;cursor:pointer;" +
    "text-decoration:none;line-height:1}" +
    ".topbar .top-icons{order:3;flex:1 1 auto;justify-content:center;margin-inline:0}" +
    ".topbar .refresh-wrap{order:4;flex:0 0 auto;margin-inline-start:0}" +
    ".topbar .top-donate{order:5}" +
    "@media (max-width:900px){.topbar .menu-pill{width:6.2rem;height:2.15rem;flex:0 1 6.2rem;min-width:0}" +     ".topbar .top-icons{flex:1 1 0;min-width:0}" +     ".topbar .refresh-wrap{flex:0 1 6.2rem;min-width:0}" +     ".topbar .refresh-btn{width:100%;min-width:0}}" +     "@media (max-width:420px){.topbar .menu-pill{flex-basis:5.4rem;font-size:.9rem}" +     ".topbar .refresh-wrap{flex-basis:5.4rem}" +     ".topbar .top-icons{gap:.2rem}.topbar .top-icon{width:2rem;height:2rem;flex:0 0 auto}}"+"@media (max-width:900px){.topbar{column-gap:.4rem}.topbar .menu-pill{width:5.6rem;height:2.1rem;flex:0 1 5.6rem;font-size:.9rem}.topbar .top-icons{flex:0 1 auto;margin-inline:auto;gap:.25rem}.topbar .top-icon{width:2.05rem;height:2.05rem}.topbar .refresh-wrap{flex:0 1 5.6rem}.topbar .refresh-btn{height:2.1rem}.topbar .top-donate{width:5.6rem;height:2.1rem}}@media (max-width:480px){.topbar{column-gap:.3rem}.topbar .menu-pill{flex-basis:4.7rem;width:4.7rem;font-size:.85rem}.topbar .refresh-wrap{flex-basis:4.7rem}.topbar .top-donate{width:4.7rem}.topbar .top-icons{gap:.2rem}.topbar .top-icon{width:1.8rem;height:1.8rem;font-size:.95rem}}@media (max-width:360px){.topbar .menu-pill{flex-basis:4.3rem;width:4.3rem}.topbar .refresh-wrap{flex-basis:4.3rem}.topbar .top-donate{width:4.3rem}.topbar .top-icons{gap:.15rem}.topbar .top-icon{width:1.65rem;height:1.65rem}}"+".topbar .top-icons .top-icon,.topbar .top-icons summary.top-icon{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;padding:0;line-height:1;flex:0 0 auto}@media (max-width:900px){.topbar{column-gap:.35rem}.topbar .menu-pill{width:5.4rem;flex-basis:5.4rem}.topbar .refresh-wrap{flex-basis:5.4rem}.topbar .top-donate{width:5.4rem}.topbar .top-icons{gap:.3rem}.topbar .top-icons .top-icon{width:2.3rem;height:2.3rem;font-size:1.1rem}}@media (max-width:480px){.topbar{column-gap:.3rem}.topbar .menu-pill{width:4.5rem;flex-basis:4.5rem}.topbar .refresh-wrap{flex-basis:4.5rem}.topbar .top-donate{width:4.5rem}.topbar .top-icons{gap:.25rem}.topbar .top-icons .top-icon{width:2rem;height:2rem;font-size:1rem}}@media (max-width:360px){.topbar .menu-pill{width:4.1rem;flex-basis:4.1rem}.topbar .refresh-wrap{flex-basis:4.1rem}.topbar .top-donate{width:4.1rem}.topbar .top-icons{gap:.2rem}.topbar .top-icons .top-icon{width:1.85rem;height:1.85rem}}"+"#members-online-box{background:var(--green-dark,#14532d)!important;color:#eef6ec!important;border:1px solid var(--green-mid,#2e7d5b)!important}#members-online-box>span,#members-online-box>div:not(#members-public-feed){color:#eef6ec!important}#members-rotator{text-shadow:0 0 8px rgba(255,255,255,.45)}#members-online-box button{background:var(--green,#1e6b4a)!important;color:#fff!important;border:1px solid #7fc8a4!important}";

  // Two-row header (2026-12-23, Mohammed's phone): row 1 = donate pill
  // in the physical top-left opposite his centered name, mushaf right;
  // row 2 = refresh left, five circles (incl. share) centered, menu
  // right (donate above refresh, Mohammed 2026-12-23).
  // Physical sides via direction:ltr on the topbar; children keep direction.
  css +=
    "@media (max-width:900px){" +
    ".topbar{display:grid!important;direction:ltr;grid-template-columns:3.9rem minmax(0,1fr) 3.9rem;" +
    "grid-template-rows:auto auto;column-gap:.25rem;row-gap:.35rem;align-items:center}" +
    ".topbar .brand{grid-column:1/-1;grid-row:1;direction:rtl;min-width:0;position:relative;min-height:3.6rem}" +
    // Name + subtitle exactly centred in the scene (Mohammed,
    // 2026-12-23): brand-text was centred only in the space left by
    // the mushaf icon, shifting it off-centre. Absolute centring on
    // the full-width brand row puts both lines at the true centre,
    // subtitle centred under the name; icons/mushaf untouched.
    ".topbar .brand-text{position:absolute;left:50%;top:50%;" +
    "transform:translate(-50%,-50%);width:max-content;max-width:100%;" +
    "text-align:center!important;margin:0!important}" +
    // Slight right nudge (Mohammed, 2026-12-23): on his phone the
    // Arabic name/subtitle block sat a touch left of true visual
    // centre; shift the whole block .4rem right, lines stay centred
    // on each other. Arabic only.
    "html[lang=\"ar\"] .topbar .brand-text{left:calc(50% + .4rem)}" +
    ".topbar .brand-name,.topbar .brand-sub{text-align:center!important;" +
    "margin-inline:auto!important}" +
    // Name as wide as the five circles (Mohammed, 2026-12-23): circles
    // row = 5*1.85rem + 4*.18rem = 9.97rem; at 1.22rem the Arabic name
    // renders ~10rem wide, centered over the circles, clearing the
    // refresh pill left (3.9rem) and the mushaf right. Arabic only, so
    // longer translated names keep their size.
    "html[lang=\"ar\"] .topbar .brand-name[data-i18n=\"brand_person\"]" +
    "{font-size:1.22rem!important;line-height:1.35;white-space:nowrap}" +
    // Subtitle enlarged to match (Mohammed, 2026-12-23): «المنهج الكوني
    // القرآني» under the name, from ~.75rem to .98rem so it sits in
    // proportion under the 1.22rem name, still narrower than the name.
    "html[lang=\"ar\"] .topbar .brand-sub{font-size:.98rem!important;" +
    "line-height:1.35;white-space:nowrap}" +
    "html[lang=\"ar\"] .topbar .brand-sub a{font-size:inherit!important}" +
    ".topbar .refresh-wrap{grid-column:1;grid-row:2;justify-self:start;align-self:center;" +
    "position:relative;z-index:2;width:3.9rem;margin:0}" +
    ".topbar .refresh-btn{width:3.9rem;height:1.9rem;font-size:.85rem}" +
    // Arrow glyph only bigger (Mohammed, 2026-12-23): the ↻ inside the
    // refresh button was barely visible at .85rem; button size unchanged.
    ".topbar .refresh-btn{font-size:1.4rem!important;line-height:1!important;font-weight:700}" +
    ".topbar .top-donate{grid-column:1;grid-row:1;justify-self:start;align-self:center;" +
    "position:relative!important;z-index:2;" +
    "width:3.9rem;height:1.9rem;font-size:.85rem;display:inline-flex;align-items:center;justify-content:center}" +
    ".topbar .top-icons{grid-column:2;grid-row:2;direction:rtl;display:flex!important;flex-wrap:nowrap!important;" +
    "justify-content:center;align-items:center;margin:0 auto;gap:.18rem!important;min-width:0}" +
    // All five circles exactly one size: search/theme/music/share are
    // .top-icon, but the language globe is summary.lang-menu-btn inside
    // details.lang-menu (not .top-icon), so its green ring kept
    // styles.css 2.15rem and looked bigger (Mohammed, 2026-12-23).
    // Shrink only that ring to 1.85rem like the rest; the globe glyph
    // itself is NOT shrunk (kept at 1.15rem, above its old .95rem).
    ".topbar .top-icons .top-icon,.topbar .top-icons summary.top-icon," +
    ".topbar .top-icons .lang-menu-btn{width:1.85rem!important;height:1.85rem!important;" +
    "min-width:1.85rem!important;max-width:1.85rem!important;" +
    "min-height:1.85rem!important;max-height:1.85rem!important;flex:0 0 1.85rem!important;" +
    "box-sizing:border-box!important;padding:0!important;border-width:2px!important;" +
    "border-radius:50%!important;font-size:1rem!important;line-height:1!important;" +
    "display:inline-flex!important;align-items:center;justify-content:center}" +
    ".topbar .top-icons .lang-menu{flex:0 0 1.85rem!important;width:1.85rem!important;" +
    "height:1.85rem!important;min-width:1.85rem!important;max-width:1.85rem!important;" +
    "min-height:1.85rem!important;max-height:1.85rem!important;display:inline-flex}" +
    ".topbar .top-icons .top-icon svg{width:1rem!important;height:1rem!important;flex:none}" +
    ".topbar .top-icons .lang-menu-btn>span{font-size:1.15rem!important;line-height:1!important;flex:none}" +
    ".topbar .menu-pill{grid-column:3;grid-row:2;width:3.9rem;height:1.9rem;font-size:.85rem;flex:none}" +
    "}" +
    // Equal spacing (Mohammed, 2026-12-23): the gaps menu->search and
    // share->donate were wider than the gaps between circles. Spread
    // the five circles with space-evenly across the centre column and
    // zero column-gap/gap, so all six gaps (pill->circle, the four
    // between circles, circle->pill) are exactly equal. The wider
    // circles span lets the name grow further above it. 1.65rem
    // overlapped the refresh pill on his phone (2026-12-23 photo), so
    // 1.42rem: still wider than before, clearing refresh and mushaf.
    // Subtitle 1.08rem in proportion. Phones only (<=520px); wider keep
    // the centred row.
    "@media (max-width:520px){.topbar{column-gap:0}" +
    ".topbar .top-icons{width:100%;justify-content:space-evenly;margin:0;gap:0!important}" +
    "html[lang=\"ar\"] .topbar .brand-name[data-i18n=\"brand_person\"]{font-size:1.42rem!important}" +
    "html[lang=\"ar\"] .topbar .brand-sub{font-size:1.08rem!important}}" +
    "@media (max-width:360px){.topbar{grid-template-columns:3.6rem minmax(0,1fr) 3.6rem}" +
    // Name 1.18rem here so it also clears refresh at 320px.
    "html[lang=\"ar\"] .topbar .brand-name[data-i18n=\"brand_person\"]{font-size:1.18rem!important}" +
    "html[lang=\"ar\"] .topbar .brand-sub{font-size:.95rem!important}" +
    ".topbar .top-donate,.topbar .refresh-wrap,.topbar .refresh-btn,.topbar .menu-pill{width:3.6rem;height:1.8rem;font-size:.8rem}" +
    ".topbar .refresh-btn{font-size:1.3rem!important;line-height:1!important;font-weight:700}" +
    ".topbar .top-icons{gap:0!important}" +
    ".topbar .top-icons .top-icon,.topbar .top-icons summary.top-icon," +
    ".topbar .top-icons .lang-menu-btn{width:1.6rem!important;height:1.6rem!important;" +
    "min-width:1.6rem!important;max-width:1.6rem!important;" +
    "min-height:1.6rem!important;max-height:1.6rem!important;flex:0 0 1.6rem!important;" +
    "font-size:.9rem!important}" +
    ".topbar .top-icons .lang-menu{flex:0 0 1.6rem!important;width:1.6rem!important;height:1.6rem!important;" +
    "min-width:1.6rem!important;max-width:1.6rem!important;min-height:1.6rem!important;max-height:1.6rem!important}" +
    ".topbar .top-icons .top-icon svg{width:.9rem!important;height:.9rem!important}" +
    ".topbar .top-icons .lang-menu-btn>span{font-size:1.05rem!important}}";
  function findMenu(icons) {
    var el = icons.querySelector('label[for="nav-menu-toggle"], .menu-btn, [data-menu]');
    if (el) return el;
    var candidates = icons.querySelectorAll("button, a, label");
    for (var i = 0; i < candidates.length; i++) {
      var text = (candidates[i].textContent || "").trim();
      var aria = candidates[i].getAttribute("aria-label") || "";
      if (text.indexOf("☰") >= 0 ||
          /القائمة|menu|меню|תפריט|menü/i.test(aria)) return candidates[i];
    }
    return null;
  }

  function apply() {
    var topbar = document.querySelector(".topbar");
    var icons = document.querySelector(".topbar .top-icons");
    if (!topbar || !icons) return;
    if (!document.getElementById("header-layout-style")) {
      var style = document.createElement("style");
      style.id = "header-layout-style";
      style.textContent = css;
      document.head.appendChild(style);
    }
    var menu = findMenu(icons) || topbar.querySelector(".menu-pill");
    if (menu) {
      menu.classList.add("menu-pill");
      menu.classList.remove("top-icon");
      menu.textContent = label;
      menu.setAttribute("aria-label", label);
      menu.setAttribute("title", label);
      if (menu.parentNode !== topbar) topbar.insertBefore(menu, icons);
    }
    var refresh = icons.querySelector(".refresh-wrap") || topbar.querySelector(".refresh-wrap");
    var donate = icons.querySelector(".top-donate") || topbar.querySelector(".top-donate");
    // Direct grid children: donate -> row 1 left, refresh -> row 2 left.
    if (refresh && refresh.parentNode !== topbar) topbar.appendChild(refresh);
    if (donate && donate.parentNode !== topbar) topbar.appendChild(donate); var box = document.getElementById("members-online-box"); function paintBox() { setTimeout(function(){try{var b=document.getElementById("members-online-box");if(!b)return;var n=b.nextElementSibling;for(var i=0;i<4&&n;i++){var cs=getComputedStyle(n);if(cs.backgroundColor&&cs.backgroundColor!=="rgba(0, 0, 0, 0)"&&cs.backgroundColor!=="transparent"){b.style.setProperty("background-color",cs.backgroundColor,"important");b.style.setProperty("background-image",cs.backgroundImage,"important");break;}n=n.nextElementSibling;}}catch(e){}},0); box = document.getElementById("members-online-box"); if (!box) return; box.style.setProperty("background", "#14532d", "important"); box.style.setProperty("color", "#eef6ec", "important"); box.style.setProperty("border-color", "#2e7d5b", "important"); } paintBox(); setInterval(paintBox, 800);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else { apply(); }
})();
