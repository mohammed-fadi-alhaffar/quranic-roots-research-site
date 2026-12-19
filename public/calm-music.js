// Calm music toggle: small circle with a gold musical note, sitting
// with the other header circles (search/globe/sun).
// Off by default, no autoplay, nothing loads until pressed.
// Music: "كل عام وانت بخير حبيبي (محمد فادي الحفار)" by TALA AL on YouTube
// (https://www.youtube.com/watch?v=e4-g3Er7q_g), played through the
// official YouTube embed in a small visible player, on a loop at
// low volume. Credit: TALA AL.
// The label is localized in all site languages (aria-label/title).
(function () {
  "use strict";
  var L = "ar";
  try {
    L = new URLSearchParams(location.search).get("lang") ||
        localStorage.getItem("lang") || document.documentElement.lang || "ar";
  } catch (e) {}
  L = String(L).slice(0, 2).toLowerCase();

  var LABELS = {
    ar: { on: "موسيقى هادئة", off: "إيقاف الموسيقى" },
    en: { on: "Calm music", off: "Stop music" },
    ru: { on: "Спокойная музыка", off: "Выключить музыку" },
    it: { on: "Musica rilassante", off: "Ferma la musica" },
    he: { on: "מוזיקה רגועה", off: "עצירת המוזיקה" },
    de: { on: "Ruhige Musik", off: "Musik stoppen" }
  };
  var label = LABELS[L] || LABELS.ar;
  var VIDEO_ID = "e4-g3Er7q_g";
  var frame = null, box = null, playing = false;

  function command(func, args) {
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage(JSON.stringify({
      event: "command", func: func, args: args || []
    }), "*");
  }

  function buildBox() {
    box = document.createElement("div");
    box.id = "calm-music-player";
    box.style.cssText =
      "position:fixed;inset-inline-end:12px;bottom:12px;z-index:9999;pointer-events:none;opacity:0;transition:opacity .6s ease;" +
      "width:220px;background:rgba(10,20,15,.92);border:1px solid " +
      "rgba(201,162,39,.6);border-radius:12px;padding:6px;overflow:hidden;" +
      "box-shadow:0 8px 28px rgba(0,0,0,.4)";
    frame = document.createElement("iframe");
    frame.width = "208";
    frame.height = "117";
    frame.title = "كل عام وانت بخير حبيبي (محمد فادي الحفار) — TALA AL";
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.setAttribute("allowfullscreen", "");
    frame.style.cssText = "border:0;display:block;pointer-events:none;width:254px;height:143px;margin:-13px -23px;max-width:none";
    // Created inside the click handler so autoplay with sound is allowed.
    frame.src = "https://www.youtube.com/embed/" + VIDEO_ID +
      "?autoplay=1&start=10&loop=1&playlist=" + VIDEO_ID +
      "&controls=0&disablekb=1&modestbranding=1&iv_load_policy=3&fs=0&rel=0&playsinline=1&enablejsapi=1";
    frame.addEventListener("load", function () {
      [400, 1200, 2500].forEach(function (delay) {
        setTimeout(function () { command("setVolume", [35]); command("playVideo"); }, delay);
      });
    });
    box.appendChild(frame);
    var credit = document.createElement("a");
    credit.href = "https://www.youtube.com/watch?v=" + VIDEO_ID;
    credit.target = "_blank";
    credit.rel = "noopener";
    credit.textContent = "♪ كل عام وانت بخير حبيبي (محمد فادي الحفار) — TALA AL";
    credit.style.cssText =
      "display:block;color:#f6e3b4;font-size:12px;line-height:1.5;" +
      "text-align:center;text-decoration:none;padding-top:4px";
    box.appendChild(credit);
    document.body.appendChild(box); setTimeout(function () { if (box && playing) box.style.opacity = "1"; }, 4000);
  }

  function start() {
    playing = true;
    if (!box) { buildBox(); return; }
    box.style.display = "block"; box.style.opacity = "0"; setTimeout(function () { if (box && playing) box.style.opacity = "1"; }, 4000);
    command("setVolume", [35]); command("playVideo");
    command("playVideo");
  }

  function stop() {
    playing = false;
    command("pauseVideo");
    if (box) { box.style.display = "none"; box.style.opacity = "0"; }
  }

  function addButton() {
    if (document.getElementById("calm-music-toggle")) return;
    if (!document.getElementById("calm-music-style")) {
      var style = document.createElement("style");
      style.id = "calm-music-style";
      style.textContent =
        ".calm-music-circle{color:#ffd700;text-shadow:0 0 7px rgba(255,215,0,.95),0 1px 2px rgba(0,0,0,.55);opacity:1;font-size:1.5rem;font-weight:900;" +
        "line-height:1;padding:0}" +
        ".calm-music-circle[aria-pressed='true']{" +
        "background:#f6e3b4;color:#7a5200}";
      document.head.appendChild(style);
    }
    var btn = document.createElement("button");
    btn.id = "calm-music-toggle";
    btn.type = "button";
    btn.className = "top-icon calm-music-circle";
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", label.on + " — TALA AL");
    btn.setAttribute("title", label.on + " — كل عام وانت بخير حبيبي (محمد فادي الحفار) — TALA AL");
    btn.textContent = "♪";
    btn.addEventListener("click", function () {
      if (playing) {
        stop();
        btn.setAttribute("aria-pressed", "false");
        btn.setAttribute("aria-label", label.on + " — TALA AL");
        btn.setAttribute("title", label.on + " — كل عام وانت بخير حبيبي (محمد فادي الحفار) — TALA AL");
      } else {
        start();
        btn.setAttribute("aria-pressed", "true");
        btn.setAttribute("aria-label", label.off + " — TALA AL");
        btn.setAttribute("title", label.off + " — كل عام وانت بخير حبيبي (محمد فادي الحفار) — TALA AL");
      }
    });
    var icons = document.querySelector(".topbar .top-icons");
    if (icons) icons.appendChild(btn);
    else document.body.appendChild(btn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addButton);
  } else { addButton(); }
})();
