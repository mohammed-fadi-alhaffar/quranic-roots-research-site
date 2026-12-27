// Members box translations (ru/en/it/he/de).
// Arabic UI strings inside #members-online-box / #members-public-feed are
// replaced in place. Member names and post titles/excerpts (authored
// content) are left untouched.
(function () {
  "use strict";
  var L = "ar";
  try {
    L = new URLSearchParams(location.search).get("lang") ||
        localStorage.getItem("lang") || document.documentElement.lang || "ar";
  } catch (e) {}
  L = String(L).slice(0, 2).toLowerCase();

  var T = {
    uk: { /* live253-ukrainian */
      aria: "Учасники зараз онлайн — дописи учасників відкриті для всіх, а публікація та приєднання — лише для схвалених учасників",
      online: "🟢 Учасники зараз онлайн", onlineNow: "🟢 Учасники зараз онлайн",
      posts: "Дописи учасників — читати можуть усі, публікувати — лише схвалені учасники",
      live: "Прямий ефір: приєднання — лише для схвалених учасників",
      readNo: "Читати без членства й входу",
      readAll: "Читання — для всіх, публікація — лише для схвалених учасників (VIP).",
      show: "Читати дописи учасників зараз →", hide: "Сховати дописи учасників ↑",
      feed: "Публічні дописи учасників", carousel: "Карусель дописів учасників",
      viewer: "Переглядач допису", card: "Картка допису", memberPost: "Допис учасника", member: "Учасник",
      readPost: "Читати допис →", watch: "Дивитися відео ▶", video: "Відео",
      thumb: "Мініатюра відео допису", prev: "Попередній допис", next: "Наступний допис",
      pause: "Призупинити автоматичний рух", resume: "Відновити автоматичний рух", post: "Допис",
      spaceOf: "Простір", photoOf: "Фото", approved: "Визначний учасник ⭐⭐⭐⭐⭐",
      presenceOn: "🟢 Зараз онлайн", presenceOff: "⚪ Не в мережі",
      closed: "закрита читацька спільнота", readAllShort: "читання для всіх без членства",
      months: ["січня","лютого","березня","квітня","травня","червня","липня","серпня","вересня","жовтня","листопада","грудня"]
    },
    fr: {
      aria: "Membres actuellement en ligne — les posts des membres sont ouverts à tous, tandis que publier et rejoindre sont réservés aux membres approuvés",
      online: "🟢 Membres actuellement en ligne", onlineNow: "🟢 Membres actuellement en ligne",
      posts: "Posts des membres — tout le monde peut lire, publier est réservé aux membres approuvés",
      live: "Diffusion en direct : rejoindre est réservé aux membres approuvés",
      readNo: "Lire sans adhésion ni connexion",
      readAll: "La lecture est pour tous, publier est réservé aux membres approuvés (VIP).",
      show: "Lire les posts des membres maintenant →", hide: "Masquer les posts des membres ↑",
      feed: "Posts publics des membres", carousel: "Carrousel des posts des membres",
      viewer: "Visionneuse de post", card: "Carte du post", memberPost: "Post de membre", member: "Membre",
      readPost: "Lire le post →", watch: "Regarder la vidéo ▶", video: "Vidéo",
      thumb: "Miniature vidéo du post", prev: "Post précédent", next: "Post suivant",
      pause: "Mettre le mouvement automatique en pause", resume: "Reprendre le mouvement automatique", post: "Post",
      spaceOf: "Espace de", photoOf: "Photo de", approved: "Membre distingué ⭐⭐⭐⭐⭐",
      presenceOn: "🟢 En ligne maintenant", presenceOff: "⚪ Hors ligne",
      closed: "une communauté de lecture fermée", readAllShort: "lecture pour tous sans adhésion",
      months: ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"]
    },
    en: {
      aria: "Members currently online — members’ posts are open to everyone, while posting and joining are for approved members",
      online: "🟢 Members currently online", onlineNow: "🟢 Members currently online",
      posts: "Members’ posts — everyone can read, posting is for approved members only",
      live: "Live broadcast: joining is for approved members",
      readNo: "Read without membership or signing in",
      readAll: "Reading is for everyone, posting is for approved members (VIP) only.",
      show: "Read members’ posts now →", hide: "Hide members’ posts ↑",
      feed: "Members’ public posts", carousel: "Members’ posts carousel",
      viewer: "Post viewer", card: "Post card", memberPost: "Member post", member: "Member",
      readPost: "Read the post →", watch: "Watch the video ▶", video: "Video",
      thumb: "Post video thumbnail", prev: "Previous post", next: "Next post",
      pause: "Pause auto motion", resume: "Resume auto motion", post: "Post",
      spaceOf: "Space of", photoOf: "Photo of", approved: "Distinguished member ⭐⭐⭐⭐⭐",
      presenceOn: "🟢 Online now", presenceOff: "⚪ Offline",
      closed: "a closed reading community", readAllShort: "reading for everyone without membership",
      months: ["January","February","March","April","May","June","July","August","September","October","November","December"]
    },
    ru: {
      aria: "Участники сейчас в сети — публикации участников открыты для всех, а публикация и участие — только для подтверждённых участников",
      online: "🟢 Участники в сети", onlineNow: "🟢 Участники сейчас в сети",
      posts: "Публикации участников — читать могут все, публиковать — только подтверждённые участники",
      live: "Прямой эфир: присоединиться могут подтверждённые участники",
      readNo: "Читайте без членства и входа в аккаунт",
      readAll: "Читать могут все, участвовать — только подтверждённые участники (VIP).",
      show: "Читать публикации участников сейчас →", hide: "Скрыть публикации участников ↑",
      feed: "Публичные публикации участников", carousel: "Карусель публикаций участников",
      viewer: "Просмотр публикаций", card: "Карточка публикации",
      memberPost: "Публикация участника", member: "Участник",
      readPost: "Читать публикацию →", watch: "Смотреть видео ▶", video: "Видео",
      thumb: "Миниатюра видео публикации", prev: "Предыдущая публикация", next: "Следующая публикация",
      pause: "Остановить автоматическое движение", resume: "Включить автоматическое движение",
      post: "Публикация", spaceOf: "Пространство:", photoOf: "Фото:",
      approved: "Выдающийся участник ⭐⭐⭐⭐⭐",
      presenceOn: "🟢 Сейчас в сети", presenceOff: "⚪ Не в сети",
      closed: "закрытое читательское сообщество", readAllShort: "чтение для всех без членства",
      months: ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"]
    },
    it: {
      aria: "Membri attualmente online — i post dei membri sono aperti a tutti, mentre pubblicare e partecipare è riservato ai membri approvati",
      online: "🟢 Membri online", onlineNow: "🟢 Membri attualmente online",
      posts: "Post dei membri — tutti possono leggere, pubblicare è riservato ai membri approvati",
      live: "Diretta: la partecipazione è riservata ai membri approvati",
      readNo: "Leggi senza iscrizione né accesso",
      readAll: "La lettura è per tutti, la partecipazione è riservata ai membri approvati (VIP).",
      show: "Leggi ora i post dei membri →", hide: "Nascondi i post dei membri ↑",
      feed: "Post pubblici dei membri", carousel: "Carosello dei post dei membri",
      viewer: "Visualizzatore di post", card: "Scheda del post",
      memberPost: "Post di un membro", member: "Membro",
      readPost: "Leggi il post →", watch: "Guarda il video ▶", video: "Video",
      thumb: "Miniatura del video del post", prev: "Post precedente", next: "Post successivo",
      pause: "Metti in pausa il movimento automatico", resume: "Riprendi il movimento automatico",
      post: "Post", spaceOf: "Spazio di", photoOf: "Foto di", approved: "Membro distinto ⭐⭐⭐⭐⭐",
      presenceOn: "🟢 Online ora", presenceOff: "⚪ Offline",
      closed: "una comunità di lettura chiusa", readAllShort: "lettura per tutti senza iscrizione",
      months: ["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"]
    },
    he: {
      aria: "חברים מחוברים כעת — הפוסטים של החברים פתוחים לכולם, והפרסום וההשתתפות לחברים מאושרים בלבד",
      online: "🟢 חברים מחוברים", onlineNow: "🟢 חברים מחוברים כעת",
      posts: "פוסטים של חברים — כולם יכולים לקרוא, הפרסום לחברים מאושרים בלבד",
      live: "שידור חי: ההצטרפות לחברים מאושרים",
      readNo: "קריאה ללא חברות וללא התחברות",
      readAll: "הקריאה לכולם, ההשתתפות לחברים מאושרים (VIP) בלבד.",
      show: "קראו עכשיו את הפוסטים של החברים ←", hide: "הסתרת הפוסטים של החברים ↑",
      feed: "פוסטים ציבוריים של חברים", carousel: "קרוסלת הפוסטים של החברים",
      viewer: "מציג פוסטים", card: "כרטיס פוסט", memberPost: "פוסט של חבר", member: "חבר",
      readPost: "קראו את הפוסט ←", watch: "צפייה בסרטון ▶", video: "וידאו",
      thumb: "תמונה ממוזערת של סרטון הפוסט", prev: "הפוסט הקודם", next: "הפוסט הבא",
      pause: "עצירת התנועה האוטומטית", resume: "הפעלת התנועה האוטומטית", post: "פוסט",
      spaceOf: "המרחב של", photoOf: "תמונה של", approved: "חבר מצטיין ⭐⭐⭐⭐⭐",
      presenceOn: "🟢 מחובר כעת", presenceOff: "⚪ לא מחובר",
      closed: "קהילת קריאה סגורה", readAllShort: "קריאה לכולם ללא חברות",
      months: ["בינואר","בפברואר","במרץ","באפריל","במאי","ביוני","ביולי","באוגוסט","בספטמבר","באוקטובר","בנובמבר","בדצמבר"]
    },
    de: {
      aria: "Mitglieder, die jetzt anwesend und online sind — Beiträge der Mitglieder für alle und Teilnahme für genehmigte Mitglieder",
      online: "🟢 Mitglieder, die jetzt anwesend und online sind",
      onlineNow: "🟢 Mitglieder, die jetzt anwesend und online sind",
      posts: "Beiträge der Mitglieder — alle dürfen lesen, Teilnahme nur für genehmigte Mitglieder",
      live: "Live-Übertragung: Teilnahme nur für genehmigte Mitglieder",
      readNo: "Lesen ohne Mitgliedschaft und ohne Anmeldung",
      readAll: "Lesen für alle, Teilnahme nur für genehmigte Mitglieder (VIP).",
      show: "Jetzt Beiträge der Mitglieder lesen →", hide: "Beiträge der Mitglieder ausblenden ↑",
      feed: "Öffentliche Beiträge der Mitglieder", carousel: "Karussell der Mitgliederbeiträge",
      viewer: "Beitragsansicht", card: "Beitragskarte", memberPost: "Mitgliederbeitrag", member: "Mitglied",
      readPost: "Beitrag lesen →", watch: "Video ansehen ▶", video: "Video",
      thumb: "Vorschaubild des Beitragsvideos", prev: "Vorheriger Beitrag", next: "Nächster Beitrag",
      pause: "Automatische Bewegung pausieren", resume: "Automatische Bewegung fortsetzen",
      post: "Beitrag", spaceOf: "Bereich von", photoOf: "Foto von", approved: "Ausgezeichnetes Mitglied ⭐⭐⭐⭐⭐",
      presenceOn: "🟢 Jetzt online", presenceOff: "⚪ Offline",
      closed: "eine geschlossene Lesegemeinschaft", readAllShort: "Lesen für alle ohne Mitgliedschaft",
      months: ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"]
    }
  };
  if (!T[L]) return;
  var t = T[L];

  var PAIRS = [
    ["🟢 الأعضاء المتصلون", "online"],
    ["🟢 الأعضاء المتصلون الآن", "onlineNow"],
    ["الأعضاء المتصلون", "online"],
    ["منشورات الأعضاء — للجميع أن يقرأ، والمشاركة للأعضاء المعتمدين فقط", "posts"],
    ["البث المباشر: الانضمام للأعضاء المعتمدين", "live"],
    ["القراءة دون عضوية ولا تسجيل دخول", "readNo"],
    ["القراءة للجميع، والمشاركة للأعضاء المعتمدين (VIP) فقط.", "readAll"],
    ["اقرأ منشورات الأعضاء الآن ←", "show"],
    ["إخفاء منشورات الأعضاء ↑", "hide"],
    ["منشورات الأعضاء العامة", "feed"],
    ["منشورات الأعضاء المتحركة", "carousel"],
    ["عارض المنشورات", "viewer"],
    ["بطاقة منشور", "card"],
    ["منشور عضو", "memberPost"],
    ["عضو", "member"],
    ["اقرأ المنشور ←", "readPost"],
    ["شاهد الفيديو ▶", "watch"],
    ["فيديو", "video"],
    ["صورة مصغرة لفيديو المنشور", "thumb"],
    ["المنشور السابق", "prev"],
    ["المنشور التالي", "next"],
    ["إيقاف الحركة التلقائية", "pause"],
    ["تشغيل الحركة التلقائية", "resume"],
    ["عضو مميز ⭐⭐⭐⭐⭐", "approved"],
    ["عضو مميز", "approved"],
    ["🟢 متصل الآن", "presenceOn"],
    ["⚪ غير متصل الآن", "presenceOff"],
    ["⚪ غير متصل", "presenceOff"]
  ];
  var M = {};
  PAIRS.forEach(function (p) { M[p[0]] = t[p[1]]; });
  M["المشاركة للأعضاء المعتمدين فقط"] = {     en: "Posting is for approved members only",     ru: "Участие — только для подтверждённых участников",     it: "La partecipazione è riservata ai membri approvati",     he: "ההשתתפות לחברים מאושרים בלבד",     de: "Teilnahme nur für genehmigte Mitglieder", fr: "La participation est réservée aux membres approuvés", uk: "Участь — лише для схвалених учасників" /* live253-ukrainian */   }[L];   if (L === "de") {
    // Variants left behind when de.js translates part of a string first.
    M["إخفاء Beiträge der Mitglieder ↑"] = t.hide;
    M["Lesen دون عضوية ولا تسجيل دخول"] = t.readNo;
    M["Beiträge der Mitglieder العامة"] = t.feed;
    M["Beiträge der Mitglieder المتحركة"] = t.carousel;
  }

  var AR_MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function digits(s) {
    return s.replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 1632); });
  }
  function tr(raw) {
    if (!raw) return raw;
    var s = raw.trim();
    if (M[s]) return M[s];
    if (s.indexOf("منشورات الأعضاء —") === 0) return t.posts;     if (s.indexOf("البث المباشر") === 0) return t.live;     if (s.indexOf("القراءة دون عضوية") === 0) return t.readNo;     var m = s.match(/^(?:المنشور|منشور)\s+([٠-٩0-9]+)$/);
    if (m) return t.post + " " + digits(m[1]);
    m = s.match(/^ساحة\s+(.+)$/);
    if (m) return t.spaceOf + " " + m[1];
    m = s.match(/^صورة\s+(.+)$/);
    if (m) return t.photoOf + " " + m[1];
    m = s.match(/^([٠-٩0-9]{1,2})\s+(\S+)\s+([٠-٩0-9]{4})$/);
    if (m) {
      var i = AR_MONTHS.indexOf(m[2]);
      if (i >= 0) return digits(m[1]) + " " + t.months[i] + " " + digits(m[3]);
    }
    m = s.match(/^([٠-٩0-9]+)\s*\/\s*([٠-٩0-9]+)$/);
    if (m) return digits(m[1]) + "/" + digits(m[2]);
    if (s.indexOf("مجتمع قراءة مغلق") >= 0) {
      return s.replace("🟢 الأعضاء المتصلون الآن", t.onlineNow)
              .replace("مجتمع قراءة مغلق", t.closed)
              .replace("القراءة للجميع دون عضوية", t.readAllShort);
    }
    return raw;
  }

  var busy = false;
  function apply() {
    if (busy) return;
    busy = true;
    try {
      ["members-online-box", "members-public-feed"].forEach(function (id) {
        var root = document.getElementById(id);
        if (!root) return;
        if (id === "members-online-box" && root.getAttribute("aria-label") !== t.aria) root.setAttribute("aria-label", t.aria); /* live243-no-shake */
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) {
          var v = tr(n.nodeValue);
          if (v !== n.nodeValue) n.nodeValue = v;
        }
        root.querySelectorAll("[aria-label],[title],[alt],[aria-roledescription]")
          .forEach(function (el) {
            ["aria-label", "title", "alt", "aria-roledescription"].forEach(function (a) {
              if (el.hasAttribute(a)) {
                var v = tr(el.getAttribute(a));
                if (v !== el.getAttribute(a)) el.setAttribute(a, v);
              }
            });
          });
      });
    } finally { busy = false; }
  }

  function start() {
    apply(); /* live243-no-shake: المراقب يكفي، لا دورة كل 400ms */
    if (window.MutationObserver) {
      new MutationObserver(apply).observe(document.documentElement, {
        childList: true, subtree: true, characterData: true
      });
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else { start(); }
})();
