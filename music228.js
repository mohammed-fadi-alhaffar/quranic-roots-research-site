/* live229-music-hidden: المشغل مخفي تماماً عند فتح الموقع، لا يظهر إلا بكبس زر الموسيقى فوق (محمد 27 كانون الأول 03:19 CET)، وكبسة ثانية أو زر الإغلاق يخفيه ويوقف الصوت. live228-music-player + live228-lang-dropdown
   Mohammed 27 Dec 2026 02:40 CET: the small floating video card becomes
   the music player. Approved full orchestral works only, free recordings:
   - Blue Danube (Strauss II): Musopen/European Archive via Wikimedia
     Commons, CC0 1.0.
   - Waltz of the Flowers (Tchaikovsky): United States Air Force Band,
     Concert Band & Singing Sergeants, "Christmas on Stage and Screen"
     (1996), U.S. federal recording, tagged Free.
   - Radetzky March (Strauss I): United States Marine Band, "Sound Off!"
     (1992), U.S. federal recording via Wikimedia Commons, public domain.
   - We Wish You a Merry Christmas: USAF Band of Mid-America (Starlifter /
     Roots in Blue), "Spirit of the Season" (2020), U.S. federal, Free.
   No autoplay with sound. Tap opens track choices; small icons only:
   play/pause, volume up, volume down, fullscreen. Nothing more.
   Language selector: vertical dropdown, every language with its flag. */
(function () {
  "use strict";
  if (window.__music228) return; window.__music228 = true;

  /* ---------- language dropdown: vertical, flags, close on select/outside ---------- */
  var FLAGS = { ar: "🇸🇦", en: "🇬🇧", it: "🇮🇹", ru: "🇷🇺", he: "🇮🇱", de: "🇩🇪", fr: "🇫🇷" };
  function langCss() {
    if (document.getElementById("lang228-css")) return;
    var st = document.createElement("style"); st.id = "lang228-css";
    st.textContent =
      ".lang-menu .lang-switch{flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch!important;" +
      "width:max-content!important;min-width:11rem;max-width:min(15rem,92vw)!important;margin:0 auto;padding:.45rem;" +
      "background:var(--card,#fff8e6);border:2px solid #d4af37;border-radius:1rem;box-shadow:0 10px 30px rgba(0,0,0,.35)}" +
      ".lang-menu .lang-btn{display:flex!important;align-items:center;gap:.55rem;width:100%;text-align:start;" +
      "justify-content:flex-start;padding:.5rem .9rem;font-size:1.02rem}" +
      ".lang-menu .lang-btn .flag228{font-size:1.25rem;line-height:1;flex:none}";
    (document.head || document.documentElement).appendChild(st);
  }
  function fixLang() {
    langCss();
    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (b) {
      var f = FLAGS[b.getAttribute("data-lang")];
      if (!f || b.querySelector(".flag228")) return;
      b.textContent = b.textContent.replace(/[\u{1F1E6}-\u{1F1FF}]{2}\s*/u, "").trim();
      var s = document.createElement("span"); s.className = "flag228"; s.textContent = f;
      b.insertBefore(s, b.firstChild);
    });
    document.querySelectorAll("details.lang-menu").forEach(function (d) {
      if (d.__lang228) return; d.__lang228 = true;
      d.addEventListener("click", function (e) {
        if (e.target.closest(".lang-btn")) setTimeout(function () { d.open = false; }, 60);
      });
    });
  }
  document.addEventListener("click", function (e) {
    document.querySelectorAll("details.lang-menu[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.open = false;
    });
  }, true);

  /* ---------- music player ---------- */
  var TRACKS = [
    { id: "danube", file: "music/danube.mp3", ar: "الدانوب الأزرق — شتراوس", en: "The Blue Danube — Strauss",
      scene: "linear-gradient(180deg,#0b3d66 0%,#14608f 45%,#2e8fb8 70%,#0a2e4a 100%)", icon: "🌊" },
    { id: "flowers", file: "music/flowers.mp3", ar: "فالس الزهور — تشايكوفسكي", en: "Waltz of the Flowers — Tchaikovsky",
      scene: "linear-gradient(180deg,#3d1452 0%,#7a2a6e 45%,#c25e8a 75%,#2a0e3a 100%)", icon: "🌸" },
    { id: "radetzky", file: "music/radetzky.mp3", ar: "مسيرة راديتسكي — شتراوس", en: "Radetzky March — Strauss",
      scene: "linear-gradient(180deg,#5a3a08 0%,#a06a14 45%,#d4af37 75%,#3d2705 100%)", icon: "🎺" },
    { id: "merry", file: "music/merry.mp3", ar: "We Wish You a Merry Christmas", en: "We Wish You a Merry Christmas",
      scene: "linear-gradient(180deg,#0a2e1a 0%,#14532d 45%,#1e7d46 75%,#06200f 100%)", icon: "🎄" }
  ];
  var audio = new Audio(); audio.preload = "none"; audio.volume = 0.7; audio.loop = true;
  var current = null, box = null, sceneEl = null, titleEl = null, playBtn = null, listEl = null;

  function css() {
    if (document.getElementById("music228-css")) return;
    var st = document.createElement("style"); st.id = "music228-css";
    st.textContent =
      "#music228{display:none}#music228.open229{display:block}"+
      "#music228 .close229{position:absolute;top:6px;inset-inline-end:6px;z-index:3;width:28px;height:28px;border-radius:50%;border:1px solid #d4af37;background:rgba(6,24,15,.85);color:#fff;font-size:.9rem;cursor:pointer;padding:0;line-height:1}"+
      ".music229-circle{color:#ffd700;text-shadow:0 0 7px rgba(255,215,0,.95),0 1px 2px rgba(0,0,0,.55);opacity:1;font-size:1.5rem;font-weight:900;line-height:1;padding:0}"+
      ".music229-circle[aria-pressed='true']{background:#f6e3b4;color:#7a5200}"+
      "#music228{position:fixed;left:50%;transform:translateX(-50%);bottom:12px;z-index:9999;width:208px;height:173px;" +
      "border:2px solid #0b6b3a;outline:2px solid #d4af37;border-radius:12px;overflow:hidden;box-sizing:border-box;" +
      "box-shadow:0 8px 28px rgba(0,0,0,.4);background:#0a2015;color:#fff;font-family:inherit}" +
      "#music228 .scene228{position:absolute;inset:0;background-size:200% 200%;animation:scene228 14s ease-in-out infinite alternate}" +
      "@keyframes scene228{from{background-position:0% 0%}to{background-position:100% 100%}}" +
      "#music228 .icon228{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:3.4rem;" +
      "text-shadow:0 4px 18px rgba(0,0,0,.55);pointer-events:none}" +
      "#music228.playing .icon228{animation:pulse228 2.6s ease-in-out infinite}" +
      "@keyframes pulse228{0%,100%{transform:scale(1)}50%{transform:scale(1.09)}}" +
      "#music228 .title228{position:absolute;left:0;right:0;bottom:34px;text-align:center;font-size:.82rem;font-weight:700;" +
      "padding:0 .4rem;text-shadow:0 2px 8px rgba(0,0,0,.8);pointer-events:none}" +
      "#music228 .bar228{position:absolute;left:0;right:0;bottom:0;height:32px;display:flex;align-items:center;" +
      "justify-content:center;gap:.35rem;background:rgba(6,24,15,.82)}" +
      "#music228 .bar228 button{width:30px;height:26px;border-radius:999px;border:1px solid #d4af37;background:rgba(20,83,45,.9);" +
      "color:#fff;font-size:.85rem;cursor:pointer;padding:0;line-height:1}" +
      "#music228 .list228{position:absolute;inset:0;background:rgba(6,24,15,.96);display:none;flex-direction:column;" +
      "justify-content:center;gap:.35rem;padding:.5rem}" +
      "#music228 .list228.open{display:flex}" +
      "#music228 .list228 button{border:1px solid #d4af37;border-radius:999px;background:rgba(20,83,45,.92);color:#fff;" +
      "font:inherit;font-size:.85rem;font-weight:700;padding:.42rem .6rem;cursor:pointer;text-align:center}" +
      "#music228 .list228 button.cur{background:#d4af37;color:#17301f}" +
      "#music228:fullscreen{width:100%;height:100%;border:0;outline:0;border-radius:0;left:0;transform:none}" +
      "#music228:fullscreen .icon228{font-size:9rem}" +
      "#music228:fullscreen .title228{font-size:1.5rem;bottom:64px}" +
      "#music228:fullscreen .bar228{height:52px}#music228:fullscreen .bar228 button{width:48px;height:40px;font-size:1.2rem}";
    (document.head || document.documentElement).appendChild(st);
  }

  function setTrack(t, play) {
    current = t;
    sceneEl.style.background = t.scene;
    titleEl.textContent = t.icon + " " + t.ar;
    box.querySelector(".icon228").textContent = t.icon;
    listEl.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("cur", b.getAttribute("data-track") === t.id);
    });
    if (audio.getAttribute("data-track") !== t.id) {
      audio.src = t.file; audio.setAttribute("data-track", t.id);
    }
    if (play) audio.play().catch(function () {});
  }
  function syncPlay() {
    var on = !audio.paused;
    playBtn.textContent = on ? "⏸" : "▶";
    box.classList.toggle("playing", on);
  }

  function build() {
    if (box || !document.body) return;
    css();
    box = document.createElement("div"); box.id = "music228";
    box.setAttribute("role", "region"); box.setAttribute("aria-label", "مشغل الموسيقى");
    box.innerHTML =
      '<button type="button" class="close229" data-act="close" aria-label="إغلاق المشغل">✕</button><div class="scene228"></div><div class="icon228">🎵</div>' +
      '<div class="title228"></div>' +
      '<div class="list228"></div>' +
      '<div class="bar228">' +
      '<button type="button" data-act="vol-down" aria-label="توطاية الصوت">🔉</button>' +
      '<button type="button" data-act="play" aria-label="تشغيل / إيقاف">▶</button>' +
      '<button type="button" data-act="vol-up" aria-label="تعلاية الصوت">🔊</button>' +
      '<button type="button" data-act="full" aria-label="ملء الشاشة">⛶</button>' +
      "</div>";
    document.body.appendChild(box);
    sceneEl = box.querySelector(".scene228");
    titleEl = box.querySelector(".title228");
    playBtn = box.querySelector('[data-act="play"]');
    listEl = box.querySelector(".list228");
    TRACKS.forEach(function (t) {
      var b = document.createElement("button"); b.type = "button";
      b.setAttribute("data-track", t.id); b.textContent = t.icon + " " + t.ar;
      b.addEventListener("click", function (e) {
        e.stopPropagation(); setTrack(t, true); listEl.classList.remove("open");
      });
      listEl.appendChild(b);
    });
    box.addEventListener("click", function (e) {
      if (e.target.closest(".bar228") || e.target.closest(".list228")) return;
      listEl.classList.toggle("open");
    });
    box.querySelector(".bar228").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var act = b.getAttribute("data-act");
      if (act === "play") { if (audio.paused) audio.play().catch(function () {}); else audio.pause(); }
      if (act === "vol-up") audio.volume = Math.min(1, Math.round((audio.volume + 0.1) * 10) / 10);
      if (act === "vol-down") audio.volume = Math.max(0, Math.round((audio.volume - 0.1) * 10) / 10);
      if (act === "full") {
        if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
        else if (box.requestFullscreen) box.requestFullscreen().catch(function () {});
      }
    });
    audio.addEventListener("play", syncPlay);
    audio.addEventListener("pause", syncPlay);
    setTrack(TRACKS[0], false); syncPlay();
    window.__music228Audio = audio;
    box.querySelector('[data-act="close"]').addEventListener("click", function (e) {
      e.stopPropagation(); hidePlayer();
    });
    addTopButton();
  }
  var topBtn = null;
  function showPlayer() {
    if (!box) build();
    box.classList.add("open229");
    if (topBtn) topBtn.setAttribute("aria-pressed", "true");
  }
  function hidePlayer() {
    if (box) box.classList.remove("open229");
    audio.pause(); syncPlay();
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    if (topBtn) topBtn.setAttribute("aria-pressed", "false");
  }
  function addTopButton() {
    if (document.getElementById("music229-toggle")) { topBtn = document.getElementById("music229-toggle"); return; }
    topBtn = document.createElement("button");
    topBtn.id = "music229-toggle"; topBtn.type = "button";
    topBtn.className = "top-icon music229-circle";
    topBtn.setAttribute("aria-pressed", "false");
    topBtn.setAttribute("aria-label", "الموسيقى");
    topBtn.setAttribute("title", "الموسيقى");
    topBtn.textContent = "♪";
    topBtn.addEventListener("click", function () {
      if (box && box.classList.contains("open229")) hidePlayer(); else showPlayer();
    });
    var icons = document.querySelector(".topbar .top-icons");
    if (icons) icons.appendChild(topBtn); else document.body.appendChild(topBtn);
  }

  function init() {
    fixLang();
    if (/(^|\/)(index\.html|root\.html)?$/.test(location.pathname)) build();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  new MutationObserver(function () { fixLang(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
