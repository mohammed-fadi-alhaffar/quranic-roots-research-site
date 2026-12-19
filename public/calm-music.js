// Calm music toggle: small circle with a gold musical note, sitting
// with the other header circles (search/globe/sun).
// Off by default, no autoplay: a soft ambient loop (WebAudio, no audio
// file to download) starts only when the visitor presses the button.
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

  var ctx = null, master = null, timer = null, playing = false, chordIndex = 0;
  // Slow, light pad chords: Am9 - Fmaj7 - Cmaj7 - G6 (frequencies in Hz).
  var CHORDS = [
    [220.00, 261.63, 329.63, 493.88],
    [174.61, 220.00, 261.63, 329.63],
    [130.81, 164.81, 196.00, 246.94],
    [196.00, 246.94, 293.66, 329.63]
  ];

  function playChord() {
    if (!playing || !ctx) return;
    var now = ctx.currentTime;
    var notes = CHORDS[chordIndex % CHORDS.length];
    chordIndex++;
    notes.forEach(function (freq, i) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = i === 0 ? "triangle" : "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.16 / notes.length, now + 3);
      gain.gain.setValueAtTime(0.16 / notes.length, now + 6);
      gain.gain.linearRampToValueAtTime(0, now + 10);
      osc.connect(gain).connect(master);
      osc.start(now);
      osc.stop(now + 10.2);
    });
    timer = setTimeout(playChord, 7000);
  }

  function start() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      ctx = new AC();
      var filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 900;
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(filter).connect(ctx.destination);
    }
    ctx.resume();
    playing = true;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1.5);
    playChord();
  }

  function stop() {
    playing = false;
    if (timer) { clearTimeout(timer); timer = null; }
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      var c = ctx;
      setTimeout(function () { if (!playing) c.suspend(); }, 900);
    }
  }

  function addButton() {
    if (document.getElementById("calm-music-toggle")) return;
    if (!document.getElementById("calm-music-style")) {
      var style = document.createElement("style");
      style.id = "calm-music-style";
      style.textContent =
        ".calm-music-circle{color:var(--gold-dark,#a87f14);font-size:1.2rem;" +
        "line-height:1;padding:0}" +
        ".calm-music-circle[aria-pressed='true']{" +
        "background:var(--gold-light,#f7ead0)}";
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
