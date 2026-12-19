// Calm music toggle: small circle with a gold musical note, sitting
// with the other header circles (search/globe/sun).
// Off by default, no autoplay, nothing loads until pressed.
// Music: "محمد فادي الحفار رجل السلام" by TALA AL on YouTube
// (https://www.youtube.com/watch?v=x6nNjQjDCYY), played through the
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
  var VIDEO_ID = "x6nNjQjDCYY";
  var player = null, box = null, playing = false, apiLoading = false;

  function buildBox() {
    box = document.createElement("div");
    box.id = "calm-music-player";
    box.style.cssText =
      "position:fixed;inset-inline-end:12px;bottom:12px;z-index:9999;" +
      "width:220px;background:rgba(10,20,15,.92);border:1px solid " +
      "rgba(201,162,39,.6);border-radius:12px;padding:6px;" +
      "box-shadow:0 8px 28px rgba(0,0,0,.4)";
    var holder = document.createElement("div");
    holder.id = "calm-music-frame";
    box.appendChild(holder);
    var credit = document.createElement("a");
    credit.href = "https://www.youtube.com/watch?v=" + VIDEO_ID;
    credit.target = "_blank";
    credit.rel = "noopener";
    credit.textContent = "♪ محمد فادي الحفار رجل السلام — TALA AL";
    credit.style.cssText =
      "display:block;color:#f6e3b4;font-size:12px;line-height:1.5;" +
      "text-align:center;text-decoration:none;padding-top:4px";
    box.appendChild(credit);
    box.style.display = "none";
    document.body.appendChild(box);
  }

  function createPlayer() {
    player = new window.YT.Player("calm-music-frame", {
      width: "208",
      height: "117",
      videoId: VIDEO_ID,
      playerVars: {
        autoplay: 1, loop: 1, playlist: VIDEO_ID,
        controls: 1, rel: 0, playsinline: 1
      },
      events: {
        onReady: function (event) {
          event.target.setVolume(35);
          if (playing) event.target.playVideo();
        },
        onStateChange: function (event) {
          if (event.data === window.YT.PlayerState.ENDED && playing) {
            event.target.seekTo(0);
            event.target.playVideo();
          }
        }
      }
    });
  }

  function start() {
    playing = true;
    if (!box) buildBox();
    box.style.display = "block";
    if (player && player.playVideo) {
      player.setVolume(35);
      player.playVideo();
      return;
    }
    if (window.YT && window.YT.Player) { createPlayer(); return; }
    if (apiLoading) return;
    apiLoading = true;
    var previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (previous) previous();
      createPlayer();
    };
    var script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(script);
  }

  function stop() {
    playing = false;
    if (player && player.pauseVideo) player.pauseVideo();
    if (box) box.style.display = "none";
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
    btn.setAttribute("aria-label", label.on + " — TALA AL");
    btn.setAttribute("title", label.on + " — محمد فادي الحفار رجل السلام — TALA AL");
    btn.textContent = "♪";
    btn.addEventListener("click", function () {
      if (playing) {
        stop();
        btn.setAttribute("aria-pressed", "false");
        btn.setAttribute("aria-label", label.on + " — TALA AL");
        btn.setAttribute("title", label.on + " — محمد فادي الحفار رجل السلام — TALA AL");
      } else {
        start();
        btn.setAttribute("aria-pressed", "true");
        btn.setAttribute("aria-label", label.off + " — TALA AL");
        btn.setAttribute("title", label.off + " — محمد فادي الحفار رجل السلام — TALA AL");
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
