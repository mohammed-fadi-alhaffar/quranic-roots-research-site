// Calm music toggle: small circle with a gold musical note, sitting
// with the other header circles (search/globe/sun).
// Off by default, no autoplay. Pressing it plays a light, breathy
// flute/ney loop at low volume (WebAudio, no audio file to download):
// one soft note at a time, with rests between phrases.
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

  var ctx = null, master = null, timer = null, playing = false, step = 0;
  var noiseBuffer = null;
  // Sparse ney-like phrase: [frequency Hz, seconds]. Long soft tones
  // around D4-A4 with a rest after each note; the phrase loops.
  var PHRASE = [
    [293.66, 3.4], [349.23, 2.8], [392.00, 3.6], [440.00, 4.4],
    [392.00, 2.8], [349.23, 3.2], [329.63, 2.6], [293.66, 5.0]
  ];

  function breath(now, freq, dur) {
    if (!noiseBuffer) {
      noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      var data = noiseBuffer.getChannelData(0);
      for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    var band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = freq * 2;
    band.Q.value = 1.2;
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.012, now + 0.8);
    gain.gain.setValueAtTime(0.012, now + Math.max(0.8, dur - 1));
    gain.gain.linearRampToValueAtTime(0, now + dur);
    src.connect(band).connect(gain).connect(master);
    src.start(now);
    src.stop(now + dur + 0.1);
  }

  function playNote() {
    if (!playing || !ctx) return;
    var note = PHRASE[step % PHRASE.length];
    step++;
    var freq = note[0], dur = note[1], now = ctx.currentTime;
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.7);
    gain.gain.setValueAtTime(0.32, now + Math.max(0.7, dur - 1.1));
    gain.gain.linearRampToValueAtTime(0, now + dur);
    gain.connect(master);
    [[1, 1], [2, 0.12], [3, 0.03]].forEach(function (part) {
      var osc = ctx.createOscillator();
      var partGain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq * part[0];
      partGain.gain.value = part[1];
      osc.connect(partGain).connect(gain);
      osc.start(now);
      osc.stop(now + dur + 0.1);
      if (part[0] === 1) {
        var vib = ctx.createOscillator();
        var vibGain = ctx.createGain();
        vib.frequency.value = 4.8;
        vibGain.gain.setValueAtTime(0, now);
        vibGain.gain.linearRampToValueAtTime(freq * 0.004, now + 1.6);
        vib.connect(vibGain).connect(osc.frequency);
        vib.start(now);
        vib.stop(now + dur + 0.1);
      }
    });
    breath(now, freq, dur);
    timer = setTimeout(playNote, (dur + 0.9) * 1000);
  }

  function start() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      ctx = new AC();
      var filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1400;
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(filter).connect(ctx.destination);
    }
    ctx.resume();
    playing = true;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 2);
    playNote();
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
