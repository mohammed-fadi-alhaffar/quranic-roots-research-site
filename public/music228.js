/* live231-next-track live231-volume-pair: زر «اللي بعدها» انتقال حر بين
   الأغاني الخمس بيد المشاهد بلا رجوع للقائمة ويدور من الأخيرة للأولى،
   وسماعتا تعلاية/توطاية الصوت جنب بعض (محمد 27 كانون الأول 03:42-03:43 CET).
   live230-music-choice live230-menu-fixes: زر الموسيقى ♪ يفتح خيارين (محمد 27 كانون الأول
   03:21-03:27 CET): «شاهد الفيديوهات مع الموسيقى» وفي قائمتها أغنية
   السلام التي وضعها محمد (فيديو تالا «كل عام وانت بخير حبيبي» من
   calm-music.js، يوتيوب e4-g3Er7q_g)، أو «اسمع موسيقى فقط» بلا فتح
   فيديو. لا يتعارضان ولا يشتغلان معاً: تشغيل أي واحد يوقف الآخر فوراً.
   أغنية السلام مضافة إلى قائمة المقطوعات نفسها، زر إغلاق ✕ واضح
   يغلقها كلها ويوقف الصوت، وعناوين المقطوعات بلغة الموقع كلها.
   يبقى المشغل مخفياً عند فتح الموقع (live229-music-hidden)، الأيقونات
   صغيرة: تعلاية/توطاية وملء الشاشة فقط.
   live228-music-player + live228-lang-dropdown: approved full orchestral
   works, free recordings: Blue Danube CC0 (Musopen/Wikimedia Commons);
   Waltz of the Flowers and Merry Christmas: United States Air Force Band
   federal recordings; Radetzky: United States Marine Band, public domain. No autoplay with sound.
   Language selector: vertical dropdown, every language with its flag. */
(function () {
  "use strict";
  if (window.__music228) return; window.__music228 = true;

  function siteLang() {
    var L = "ar";
    try {
      L = new URLSearchParams(location.search).get("lang") ||
        localStorage.getItem("lang") || document.documentElement.lang || "ar";
    } catch (e) {}
    L = String(L).slice(0, 2).toLowerCase();
    return ["ar", "en", "it", "ru", "he", "de", "fr", "uk"].indexOf(L) >= 0 ? L : "ar"; /* live253-ukrainian */
  }
  var LANG = siteLang();

  /* ---------- language dropdown: vertical, flags, close on select/outside ---------- */
  var FLAGS = { ar: "🇸🇦", en: "🇬🇧", it: "🇮🇹", ru: "🇷🇺", he: "🇮🇱", de: "🇩🇪", fr: "🇫🇷", uk: "🇺🇦" }; /* live253-ukrainian */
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

  /* ---------- music player: watch / listen choice (live230) ---------- */
  var UI = {
    ar: { watch: "🎬 شاهد الفيديوهات مع الموسيقى", listen: "🎵 اسمع موسيقى فقط", music: "الموسيقى", close: "إغلاق المشغل", play: "تشغيل / إيقاف", up: "تعلاية الصوت", down: "توطاية الصوت", full: "ملء الشاشة", next: "اللي بعدها" },
    en: { watch: "🎬 Watch the videos with music", listen: "🎵 Listen to music only", music: "Music", close: "Close player", play: "Play / pause", up: "Volume up", down: "Volume down", full: "Fullscreen", next: "Next song" },
    it: { watch: "🎬 Guarda i video con la musica", listen: "🎵 Ascolta solo la musica", music: "Musica", close: "Chiudi il lettore", play: "Riproduci / pausa", up: "Alza il volume", down: "Abbassa il volume", full: "Schermo intero", next: "Brano successivo" },
    ru: { watch: "🎬 Смотреть видео с музыкой", listen: "🎵 Слушать только музыку", music: "Музыка", close: "Закрыть плеер", play: "Играть / пауза", up: "Громче", down: "Тише", full: "Во весь экран", next: "Следующая песня" },
    he: { watch: "🎬 לצפות בסרטונים עם מוזיקה", listen: "🎵 להאזין למוזיקה בלבד", music: "מוזיקה", close: "סגירת הנגן", play: "נגן / השהה", up: "הגברת עוצמה", down: "הנמכת עוצמה", full: "מסך מלא", next: "השיר הבא" },
    de: { watch: "🎬 Videos mit Musik ansehen", listen: "🎵 Nur Musik hören", music: "Musik", close: "Player schließen", play: "Abspielen / Pause", up: "Lauter", down: "Leiser", full: "Vollbild", next: "Nächstes Lied" },
    fr: { watch: "🎬 Regarder les vidéos avec musique", listen: "🎵 Écouter la musique seulement", music: "Musique", close: "Fermer le lecteur", play: "Lecture / pause", up: "Monter le son", down: "Baisser le son", full: "Plein écran", next: "Chanson suivante" },
    uk: { watch: "🎬 Дивитися відео з музикою", listen: "🎵 Слухати тільки музику", music: "Музика", close: "Закрити плеєр", play: "Грати / пауза", up: "Гучніше", down: "Тихіше", full: "На весь екран", next: "Наступна пісня", openYt: "▶ Відкрити на YouTube" }
  }; /* live253-ukrainian */
  var ui = UI[LANG] || UI.ar;
  var TRACKS = [
    { id: "stop-war", video: "H7098tJ6pKM", start: 0, icon: "🇺🇦", /* live254-stop-war-first: الأغنية الأوكرانية افتراضية أولى بالمشغل (محمد 27 كانون الأول 22:00 CET)، أغنية السلام بعدها. live253-stop-war-song: «ЗУПИНІТЬ ВІЙНУ» Antigrav، تشغيل من يوتيوب الرسمي عند أصحابها، بلا نسخ على الموقع (محمد 27 كانون الأول 21:43 CET) */
      scene: "linear-gradient(180deg,#1a4a8a 0%,#2e7dc2 45%,#f2c94c 90%,#8a6a14 100%)",
      t: { ar: "أوقفوا الحرب — بالأوكرانية 🇺🇦", en: "Stop the War — in Ukrainian 🇺🇦", it: "Fermate la guerra — in ucraino 🇺🇦", ru: "Остановите войну — на украинском 🇺🇦", he: "עצרו את המלחמה — באוקראינית 🇺🇦", de: "Stoppt den Krieg — auf Ukrainisch 🇺🇦", fr: "Arrêtez la guerre — en ukrainien 🇺🇦", uk: "ЗУПИНІТЬ ВІЙНУ — Antigrav 🇺🇦" } },
    { id: "peace", video: "e4-g3Er7q_g", icon: "🕊️",
      scene: "linear-gradient(180deg,#0a2e4a 0%,#14532d 50%,#d4af37 130%)",
      t: { ar: "أغنية السلام — تالا", en: "Song of Peace — Tala", it: "Canzone della pace — Tala", ru: "Песня мира — Тала", he: "שיר השלום — טאלה", de: "Friedenslied — Tala", fr: "Chanson de la paix — Tala", uk: "Пісня миру — Тала" } },
    { id: "bach-air", file: "music/bach-air.mp3", icon: "🎻", /* live237-new-tracks: باخ آريا على وتر صول، Air Force Strings، ملك عام */
      scene: "linear-gradient(180deg,#1a2e4a 0%,#2e5a7d 45%,#d4af37 110%)",
      t: { ar: "آريا على وتر صول — باخ", en: "Air on the G String — Bach", it: "Aria sulla quarta corda — Bach", ru: "Ария на струне соль — Бах", he: "אריה על מיתר סול — באך", de: "Air auf der G-Saite — Bach", fr: "Air sur la corde de sol — Bach", uk: "Арія на струні соль — Бах" } },
    { id: "pachelbel", file: "music/pachelbel.mp3", icon: "🕊️", /* live237-new-tracks: كانون باخلبيل، Strolling Strings، ملك عام */
      scene: "linear-gradient(180deg,#0a2e2a 0%,#14665a 45%,#7dc2a8 80%,#06201c 100%)",
      t: { ar: "كانون — باخلبيل", en: "Canon — Pachelbel", it: "Canone — Pachelbel", ru: "Канон — Пахельбель", he: "קנון — פכלבל", de: "Kanon — Pachelbel", fr: "Canon — Pachelbel", uk: "Канон — Пахельбель" } },
    { id: "danube", file: "music/danube.mp3", icon: "🌊",
      scene: "linear-gradient(180deg,#0b3d66 0%,#14608f 45%,#2e8fb8 70%,#0a2e4a 100%)",
      t: { ar: "الدانوب الأزرق — شتراوس", en: "The Blue Danube — Strauss", it: "Il bel Danubio blu — Strauss", ru: "Голубой Дунай — Штраус", he: "הדנובה הכחולה — שטראוס", de: "An der schönen blauen Donau — Strauss", fr: "Le Beau Danube bleu — Strauss", uk: "Блакитний Дунай — Штраус" } },
    { id: "flowers", file: "music/flowers.mp3", icon: "🌸",
      scene: "linear-gradient(180deg,#3d1452 0%,#7a2a6e 45%,#c25e8a 75%,#2a0e3a 100%)",
      t: { ar: "فالس الزهور — تشايكوفسكي", en: "Waltz of the Flowers — Tchaikovsky", it: "Valzer dei fiori — Čajkovskij", ru: "Вальс цветов — Чайковский", he: "ואלס הפרחים — צ'ייקובסקי", de: "Blumenwalzer — Tschaikowski", fr: "Valse des fleurs — Tchaïkovski", uk: "Вальс квітів — Чайковський" } },
    { id: "radetzky", file: "music/radetzky.mp3", icon: "🎺",
      scene: "linear-gradient(180deg,#5a3a08 0%,#a06a14 45%,#d4af37 75%,#3d2705 100%)",
      t: { ar: "مسيرة راديتسكي — شتراوس", en: "Radetzky March — Strauss", it: "Marcia di Radetzky — Strauss", ru: "Марш Радецкого — Штраус", he: "מארש רדצקי — שטראוס", de: "Radetzky-Marsch — Strauss", fr: "Marche de Radetzky — Strauss", uk: "Марш Радецького — Штраус" } },
    { id: "merry", file: "music/merry.mp3", icon: "🎄",
      scene: "linear-gradient(180deg,#0a2e1a 0%,#14532d 45%,#1e7d46 75%,#06200f 100%)",
      t: { ar: "نتمنى لك عاماً سعيداً", en: "We Wish You a Merry Christmas", it: "Ti auguriamo un buon Natale", ru: "Желаем вам счастливого Рождества", he: "אנו מאחלים לך חג מולד שמח", de: "Wir wünschen frohe Weihnachten", fr: "Nous vous souhaitons un joyeux Noël", uk: "Бажаємо вам щасливого Різдва" } },
    { id: "new-year-ru", mp4: "music/new-year-2027-ru.mp4", icon: "🎆", /* live287-music-video: فيديو تهنئة رأس السنة بالروسية (بابا نويل/ديد موروز وعربة الخيول وثلج)، 2:08، 7.1MB، مستضاف على الموقع نفسه ضمن حد المستودع */
      scene: "linear-gradient(180deg,#0a2a5a 0%,#14532d 55%,#d4af37 130%)",
      t: { ar: "تهنئة رأس السنة — بالروسية 🎆", en: "New Year Greeting — in Russian 🎆", it: "Auguri di Capodanno — in russo 🎆", ru: "С Новым годом! — поздравление 🎆", he: "ברכת ראש השנה — ברוסית 🎆", de: "Neujahrsgruß — auf Russisch 🎆", fr: "Vœux du Nouvel An — en russe 🎆", uk: "Новорічне привітання — російською 🎆" } }
  ];
  function title(t) { return t.t[LANG] || t.t.ar; }

  var audio = new Audio(); audio.preload = "none"; audio.volume = 0.7; audio.loop = true;
  var current = null, mode = null, box = null, sceneEl = null, titleEl = null,
      playBtn = null, listEl = null, choiceEl = null, frame = null, videoOn = false, localVid = null;

  function css() {
    if (document.getElementById("music228-css")) return;
    var st = document.createElement("style"); st.id = "music228-css";
    st.textContent =
      "#music228{display:none}#music228.open229{display:block}" +
      "#music228 .close229{position:absolute;top:6px;inset-inline-end:6px;z-index:6;width:34px;height:34px;border-radius:50%;border:2px solid #d4af37;background:rgba(6,24,15,.92);color:#fff;font-size:1.05rem;font-weight:900;cursor:pointer;padding:0;line-height:1}" +
      ".music229-circle{color:#ffd700;text-shadow:0 0 7px rgba(255,215,0,.95),0 1px 2px rgba(0,0,0,.55);opacity:1;font-size:1.5rem;font-weight:900;line-height:1;padding:0}" +
      ".music229-circle[aria-pressed='true']{background:#f6e3b4;color:#7a5200}" +
      "#music228{position:fixed;left:50%;transform:translateX(-50%);bottom:12px;z-index:9999;width:208px;height:173px;" +
      "border:2px solid #0b6b3a;outline:2px solid #d4af37;border-radius:12px;overflow:hidden;box-sizing:border-box;" +
      "box-shadow:0 8px 28px rgba(0,0,0,.4);background:#0a2015;color:#fff;font-family:inherit}" +
      "#music228 .scene228{position:absolute;inset:0;background-size:200% 200%;animation:scene228 14s ease-in-out infinite alternate}" +
      "@keyframes scene228{from{background-position:0% 0%}to{background-position:100% 100%}}" +
      "#music228 iframe.vid230,#music228 video.vid287{position:absolute;inset:0;width:100%;height:100%;border:0;display:none;object-fit:cover;background:#000}" +
      "#music228.watch230 iframe.vid230,#music228.watch230 video.vid287{display:block}" +
      "#music228 .icon228{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:3.4rem;" +
      "text-shadow:0 4px 18px rgba(0,0,0,.55);pointer-events:none}" +
      "#music228.watch230 .icon228{display:none}" +
      "#music228.playing .icon228{animation:pulse228 2.6s ease-in-out infinite}" +
      "@keyframes pulse228{0%,100%{transform:scale(1)}50%{transform:scale(1.09)}}" +
      "#music228 .title228{position:absolute;left:0;right:0;bottom:34px;z-index:4;text-align:center;font-size:.82rem;font-weight:700;" +
      "padding:0 .4rem;text-shadow:0 2px 8px rgba(0,0,0,.8);pointer-events:none}" +
      "#music228 .bar228{position:absolute;left:0;right:0;bottom:0;height:32px;z-index:5;display:flex;align-items:center;" +
      "justify-content:center;gap:.35rem;background:rgba(6,24,15,.82)}" +
      "#music228 .bar228 button{width:30px;height:26px;border-radius:999px;border:1px solid #d4af37;background:rgba(20,83,45,.9);" +
      "color:#fff;font-size:.85rem;cursor:pointer;padding:0;line-height:1}" +
      "#music228 .list228,#music228 .choice230{position:absolute;inset:0;z-index:5;background:rgba(6,24,15,.96);display:none;flex-direction:column;" +
      "justify-content:center;gap:.35rem;padding:.5rem}" +
      "#music228 .list228.open,#music228 .choice230.open{display:flex}" +
      "#music228 .list228{overflow-y:auto;justify-content:flex-start;padding-top:.45rem}" + /* live237-new-tracks: سبع مقطوعات */
      "#music228 .list228 button{font-size:.78rem!important;padding:.3rem .5rem!important;flex:none}" +
      "#music228 .list228 button,#music228 .choice230 button{border:1px solid #d4af37;border-radius:999px;background:rgba(20,83,45,.92);color:#fff;" +
      "font:inherit;font-size:.85rem;font-weight:700;padding:.42rem .6rem;cursor:pointer;text-align:center}" +
      "#music228 .choice230 button{font-size:.95rem;padding:.7rem .6rem}" +
      "#music228 .list228 button.cur{background:#d4af37;color:#17301f}" +
      "#music228:fullscreen{width:100%;height:100%;border:0;outline:0;border-radius:0;left:0;transform:none}" +
      "#music228:fullscreen .icon228{font-size:9rem}" +
      "#music228:fullscreen .title228{font-size:1.5rem;bottom:64px}" +
      "#music228:fullscreen .bar228{height:52px}#music228:fullscreen .bar228 button{width:48px;height:40px;font-size:1.2rem}" +
      "#music228:fullscreen .list228 button,#music228:fullscreen .choice230 button{font-size:1.2rem;padding:.8rem 1rem}";
    (document.head || document.documentElement).appendChild(st);
  }

  function ytCommand(func, args) {
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: func, args: args || [] }), "*");
  }
  var OPENYT = { ar: "▶ افتحها على يوتيوب", en: "▶ Open on YouTube", it: "▶ Apri su YouTube", ru: "▶ Открыть на YouTube", he: "▶ לפתוח ביוטיוב", de: "▶ Auf YouTube öffnen", fr: "▶ Ouvrir sur YouTube", uk: "▶ Відкрити на YouTube" };
  function ytFallback(t) { /* live253-stop-war-song: إن منع يوتيوب التضمين، رابط يفتحه عند أصحابه */
    if (!box || !t || !t.video) return;
    stopVideo();
    var a = box.querySelector(".ytlink253");
    if (!a) {
      a = document.createElement("a"); a.className = "ytlink253";
      a.target = "_blank"; a.rel = "noopener";
      a.style.cssText = "position:absolute;inset:0;z-index:4;display:flex;align-items:center;justify-content:center;" +
        "background:rgba(6,24,15,.88);color:#ffd700;font-weight:900;font-size:1rem;text-decoration:none;text-align:center;padding:1rem";
      box.appendChild(a);
    }
    a.href = "https://www.youtube.com/watch?v=" + t.video;
    a.textContent = OPENYT[LANG] || OPENYT.ar;
    a.style.display = "flex";
    syncPlay();
  }
  window.addEventListener("message", function (e) {
    if (!/youtube(-nocookie)?\.com$/.test(String(e.origin || "").replace(/^https?:\/\//, ""))) return;
    var d = e.data;
    try { if (typeof d === "string") d = JSON.parse(d); } catch (err) { return; }
    if (d && d.event === "onError" && current && current.video) ytFallback(current);
  });
  function stopVideo() {
    if (!videoOn && !frame && !localVid) return;
    ytCommand("pauseVideo"); videoOn = false;
    if (frame) { frame.remove(); frame = null; }
    if (localVid) { try { localVid.pause(); } catch (e) {} localVid.remove(); localVid = null; }
    box.classList.remove("watch230");
  }
  function startLocal(t) { /* live287-music-video: فيديو محلي على الموقع، صورة وصوت معاً، ولا يشتغل مع غيره */
    audio.pause();
    stopVideo();
    localVid = document.createElement("video");
    localVid.className = "vid287";
    localVid.src = t.mp4;
    localVid.loop = true; localVid.playsInline = true;
    localVid.setAttribute("playsinline", "");
    localVid.volume = audio.volume;
    localVid.title = title(t);
    localVid.addEventListener("play", syncPlay);
    localVid.addEventListener("pause", syncPlay);
    var oldLink = box.querySelector(".ytlink253");
    if (oldLink) oldLink.style.display = "none";
    box.insertBefore(localVid, sceneEl.nextSibling);
    videoOn = true;
    if (mode === "watch") box.classList.add("watch230");
    var pr = localVid.play(); if (pr && pr.catch) pr.catch(function () {});
    syncPlay();
  }
  function startVideo(t) {
    audio.pause(); /* never both at once */
    stopVideo();
    frame = document.createElement("iframe");
    frame.className = "vid230";
    frame.title = title(t);
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.setAttribute("allowfullscreen", "");
    frame.src = "https://www.youtube.com/embed/" + t.video +
      "?autoplay=1&start=" + (t.start != null ? t.start : 10) + "&loop=1&playlist=" + t.video +
      "&controls=0&disablekb=1&modestbranding=1&iv_load_policy=3&fs=0&rel=0&playsinline=1&enablejsapi=1";
    var oldLink = box.querySelector(".ytlink253");
    if (oldLink) oldLink.style.display = "none";
    frame.addEventListener("load", function () {
      try { frame.contentWindow.postMessage('{"event":"listening","id":253}', "*"); } catch (e) {}
      [400, 1200, 2500].forEach(function (d) {
        setTimeout(function () {
          if (videoOn) { ytCommand("setVolume", [Math.round(audio.volume * 100)]);
        if (localVid) localVid.volume = audio.volume; ytCommand("playVideo"); }
        }, d);
      });
    });
    box.insertBefore(frame, sceneEl.nextSibling);
    videoOn = true;
    if (mode === "watch") box.classList.add("watch230");
    syncPlay();
  }
  function setTrack(t, play) {
    current = t;
    sceneEl.style.background = t.scene;
    titleEl.textContent = t.icon + " " + title(t);
    box.querySelector(".icon228").textContent = t.icon;
    listEl.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("cur", b.getAttribute("data-track") === t.id);
    });
    if (!play) { syncPlay(); return; }
    if (t.mp4) { startLocal(t); return; }
    if (t.video) { startVideo(t); return; }
    stopVideo(); /* never both at once */
    if (audio.getAttribute("data-track") !== t.id) {
      audio.src = t.file; audio.setAttribute("data-track", t.id);
    }
    audio.play().catch(function () {});
    syncPlay();
  }
  function nextTrack() { /* live231-next-track: free move, wraps last->first */
    var i = current ? TRACKS.indexOf(current) : -1;
    if (!mode) mode = "listen";
    choiceEl.classList.remove("open"); listEl.classList.remove("open");
    setTrack(TRACKS[(i + 1) % TRACKS.length], true);
    if (mode === "listen") hideBox237(); /* live237-listen-hide */
  }
  function isPlaying() { return videoOn || !audio.paused; }
  function syncPlay() {
    if (!playBtn) return;
    playBtn.textContent = isPlaying() ? "⏸" : "▶";
    box.classList.toggle("playing", isPlaying());
  }
  function stopAll() { audio.pause(); stopVideo(); syncPlay(); }

  function buildList() {
    listEl.innerHTML = "";
    TRACKS.forEach(function (t) {
      var b = document.createElement("button"); b.type = "button";
      b.setAttribute("data-track", t.id); b.textContent = t.icon + " " + title(t);
      if (current && current.id === t.id) b.className = "cur";
      b.addEventListener("click", function (e) {
        e.stopPropagation(); setTrack(t, true); listEl.classList.remove("open");
        /* live237-listen-hide: بوضع «اسمع موسيقى فقط» المربع يختفي فوراً
           ليتصفح محمد الموقع وهو يسمع (07:36 CET)؛ المشاهدة تبقى كما هي */
        if (mode === "listen") hideBox237();
      });
      listEl.appendChild(b);
    });
  }
  function choose(m) {
    mode = m;
    choiceEl.classList.remove("open");
    if (m === "watch") box.classList.toggle("watch230", videoOn);
    else box.classList.remove("watch230");
    buildList();
    listEl.classList.add("open");
  }

  function build() {
    if (box || !document.body) return;
    css();
    box = document.createElement("div"); box.id = "music228";
    box.setAttribute("role", "region"); box.setAttribute("aria-label", ui.music);
    box.innerHTML =
      '<button type="button" class="close229" data-act="close" aria-label="' + ui.close + '" title="' + ui.close + '">✕</button>' +
      '<div class="scene228"></div><div class="icon228">🎵</div>' +
      '<div class="title228"></div>' +
      '<div class="choice230">' +
      '<button type="button" data-choice="watch">' + ui.watch + "</button>" +
      '<button type="button" data-choice="listen">' + ui.listen + "</button>" +
      "</div>" +
      '<div class="list228"></div>' +
      '<div class="bar228">' +
      '<button type="button" data-act="play" aria-label="' + ui.play + '">▶</button>' +
      '<button type="button" data-act="next" aria-label="' + ui.next + '" title="' + ui.next + '">⏭</button>' +
      '<button type="button" data-act="vol-down" aria-label="' + ui.down + '">🔉</button>' +
      '<button type="button" data-act="vol-up" aria-label="' + ui.up + '">🔊</button>' +
      '<button type="button" data-act="full" aria-label="' + ui.full + '">⛶</button>' +
      "</div>";
    document.body.appendChild(box);
    sceneEl = box.querySelector(".scene228");
    titleEl = box.querySelector(".title228");
    playBtn = box.querySelector('[data-act="play"]');
    listEl = box.querySelector(".list228");
    choiceEl = box.querySelector(".choice230");
    buildList();
    choiceEl.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-choice]"); if (!b) return;
      e.stopPropagation(); choose(b.getAttribute("data-choice"));
    });
    box.addEventListener("click", function (e) {
      if (e.target.closest(".bar228") || e.target.closest(".list228") ||
          e.target.closest(".choice230") || e.target.closest(".close229")) return;
      if (!mode) { choiceEl.classList.add("open"); return; }
      buildList(); listEl.classList.toggle("open");
    });
    box.querySelector(".bar228").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var act = b.getAttribute("data-act");
      if (act === "play") {
        if (isPlaying()) stopAll();
        else if (current) setTrack(current, true);
      }
      if (act === "next") nextTrack();
      if (act === "vol-up" || act === "vol-down") {
        audio.volume = Math.max(0, Math.min(1,
          Math.round((audio.volume + (act === "vol-up" ? 0.1 : -0.1)) * 10) / 10));
        ytCommand("setVolume", [Math.round(audio.volume * 100)]);
        if (localVid) localVid.volume = audio.volume;
      }
      if (act === "full") {
        if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
        else if (box.requestFullscreen) box.requestFullscreen().catch(function () {});
      }
    });
    audio.addEventListener("play", syncPlay);
    audio.addEventListener("pause", syncPlay);
    setTrack(TRACKS[0], false) /* live254-stop-war-first: الافتراضية عند فتح المشغل */; syncPlay();
    window.__music228Audio = audio;
    window.__music231 = window.__music230 = {
      get mode() { return mode; },
      get current() { return current && current.id; },
      get videoOn() { return videoOn; },
      get localSrc() { return localVid ? localVid.getAttribute("src") : null; },
      get tracks() { return TRACKS.map(function (t) { return t.id; }); },
      get audioPaused() { return audio.paused; },
      get playing() { return isPlaying(); }
    };
    box.querySelector('[data-act="close"]').addEventListener("click", function (e) {
      e.stopPropagation(); hidePlayer();
    });
    addTopButton();
  }
  var topBtn = null;
  function showPlayer() {
    if (!box) build();
    box.classList.add("open229");
    listEl.classList.remove("open");
    choiceEl.classList.add("open"); /* ♪ always opens the two choices first */
    if (topBtn) topBtn.setAttribute("aria-pressed", "true");
  }
  function hideBox237() { /* live237-listen-hide: إخفاء المربع فقط، الصوت يكمل */
    if (box) box.classList.remove("open229");
    if (topBtn) topBtn.setAttribute("aria-pressed", "true");
  }
  function hidePlayer() {
    if (box) box.classList.remove("open229");
    stopAll();
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    if (topBtn) topBtn.setAttribute("aria-pressed", "false");
  }
  function addTopButton() {
    if (document.getElementById("music229-toggle")) { topBtn = document.getElementById("music229-toggle"); return; }
    topBtn = document.createElement("button");
    topBtn.id = "music229-toggle"; topBtn.type = "button";
    topBtn.className = "top-icon music229-circle";
    topBtn.setAttribute("aria-pressed", "false");
    topBtn.setAttribute("aria-label", ui.music);
    topBtn.setAttribute("title", ui.music);
    topBtn.textContent = "♪";
    topBtn.addEventListener("click", function () {
      /* live237-listen-hide: كبسة الأيقونة فوق تطفئها كلها، حتى والمربع
         مخفي والموسيقى شغالة بوضع «اسمع فقط» (07:36 CET) */
      if ((box && box.classList.contains("open229")) || isPlaying()) hidePlayer();
      else showPlayer();
    });
    var icons = document.querySelector(".topbar .top-icons");
    if (icons) icons.appendChild(topBtn); else document.body.appendChild(topBtn);
  }

  function killCalm() {
    document.querySelectorAll("#calm-music-toggle,#calm-music-player").forEach(function (e) { e.remove(); });
  }
  function init() {
    fixLang(); killCalm();
    if (/(^|\/)(index\.html|root\.html)?$/.test(location.pathname)) build();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  new MutationObserver(function () { fixLang(); killCalm(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
