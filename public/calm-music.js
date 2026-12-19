// Calm music toggle: small circle with a gold musical note, sitting
// with the other header circles (search/globe/sun).
// Off by default, no autoplay, nothing is downloaded until pressed.
// The music is a real recorded ney performance, not synthesized:
// "Ankara-110-Amin - Ney" by aliaref, CC0 1.0 (public domain),
// https://freesound.org/people/aliaref/sounds/580759/
// Light file (~334 KB, ~17 s) played on a loop at low volume.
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

  var SRC = "https://cdn.freesound.org/previews/580/580759_13091829-hq.mp3";
  var TARGET_VOLUME = 0.35;
  var audio = null, fadeTimer = null, playing = false;

  function fadeTo(target, done) {
    if (fadeTimer) clearInterval(fadeTimer);
    fadeTimer = setInterval(function () {
      var diff = target - audio.volume;
      if (Math.abs(diff) < 0.02) {
        audio.volume = target;
        clearInterval(fadeTimer);
        fadeTimer = null;
        if (done) done();
      } else {
        audio.volume += diff * 0.12;
      }
    }, 60);
  }

  function start() {
    if (!audio) {
      audio = new Audio(SRC);
      audio.loop = true;
      audio.preload = "auto";
    }
    audio.volume = 0;
    var promise = audio.play();
    if (promise && promise.catch) promise.catch(function () {});
    playing = true;
    fadeTo(TARGET_VOLUME);
  }

  function stop() {
    playing = false;
    if (!audio) return;
    fadeTo(0, function () { if (!playing) audio.pause(); });
  }

  function addButton() {
    if (document.getElementById("calm-music-toggle")) return;
    if (!document.getElementById("calm-music-style")) {
      var style = document.createElement("style");
      style.id = "calm-music-style";
      style.textContent =
        ".calm-music-circle{color:#9a6b00;font-size:1.2rem;font-weight:900;" +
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
    btn.setAttribute("aria-label", label.on);
    btn.setAttribute("title", label.on);
    btn.textContent = "♪";
    btn.addEventListener("click", function () {
      if (playing) {
        stop();
        btn.setAttribute("aria-pressed", "false");
        btn.setAttribute("aria-label", label.on);
        btn.setAttribute("title", label.on);
      } else {
        start();
        btn.setAttribute("aria-pressed", "true");
        btn.setAttribute("aria-label", label.off);
        btn.setAttribute("title", label.off);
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
