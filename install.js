/* live234-share-card-lang live234-share-card-clean */ (function(){try{if(window.__shareCard234||document.querySelector('script[src*="share-card234.js"]'))return;var s=document.createElement('script');s.src='share-card234.js?v=20261229live288';s.defer=true;(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/* live229-article-translate live229-icon-above-label */ (function(){try{if(window.__translate229||document.querySelector('script[src*="translate229.js"]'))return;var s=document.createElement('script');s.src='translate229.js?v=20261229live288';s.defer=true;(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/* live228-music-player live228-lang-dropdown */ (function(){try{if(window.__music228||document.querySelector('script[src*="music228.js"]'))return;var s=document.createElement('script');s.src='music228.js?v=20261229live288';s.defer=true;(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/* live227-article-editor */ (function(){try{if(window.__editor227||document.querySelector('script[src*="editor227.js"]'))return;var s=document.createElement('script');s.src='editor227.js?v=20261229live288';s.defer=true;(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/* live226-page-i18n */ (function(){try{if(window.__pageI18n226||document.querySelector('script[src*="page-i18n226.js"]'))return;window.__pageI18n226=1;var s=document.createElement('script');s.src='page-i18n226.js?v=20261229live288';s.defer=true;(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/* live118: حمّل مستقبِل دعوة البث في كل صفحة تحمّل install.js */
(function(){try{if(window.__sahatiInviteReceiver118||document.querySelector('script[src*="live-receiver.js"]'))return;var s=document.createElement('script');s.src='live-receiver.js?v=20261229live288';s.defer=true;(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/* تثبيت الموقع على شاشة الهاتف بكبسة واحدة */ try { var ql = new URLSearchParams(location.search).get("lang"); if (["ar", "en", "it", "ru", "he", "de", "fr"] /* live226-french */.indexOf(ql) >= 0) localStorage.setItem("lang", ql); } catch (e) {}
(function () {
  try{if(/sahati\.html/.test(location.pathname)&&!localStorage.getItem("swPurge20261229live288")){localStorage.setItem("swPurge20261229live288","1");Promise.all([("serviceWorker" in navigator?navigator.serviceWorker.getRegistrations():Promise.resolve([])),(window.caches?caches.keys():Promise.resolve([]))]).then(function(a){var rs=a[0]||[],ks=a[1]||[];var old=ks.filter(function(k){return k!=="manhaj-v206-live176";});if(!rs.length&&!old.length)return;return Promise.all(rs.map(function(r){return r.unregister();}).concat(old.map(function(k){return caches.delete(k);}))).then(function(){location.reload();});}).catch(function(){});}}catch(e){} /* swPurge20261229live288 live151-force-fresh-sahati */ try{if(!window.__sahatiInviteReceiver&&!document.querySelector('script[src*="live-receiver"]')){var rs126=document.createElement("script");rs126.src="live-receiver.js?v=20261229live288";rs126.defer=true;(document.head||document.documentElement).appendChild(rs126);}}catch(e){} if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(function(r){r.update();setInterval(function(){r.update();},3600000);document.addEventListener("visibilitychange",function(){if(!document.hidden)r.update();});}).catch(function(){});var __hadController=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",function(){if(!__hadController)return;if(document.getElementById("live-stage"))return;try{if(sessionStorage.getItem("swReloaded"))return;sessionStorage.setItem("swReloaded","1");}catch(e){}location.reload();});
    });
  }
  // قائمة ☰: عند فتحها من أي موضع تمرير، ارجع لأعلى الصفحة حتى تظهر القائمة أمام المستخدم فورًا (الإغلاق يبقى كما هو)
  function loadApprovedHeader(){try{if(/sahati\.html|admin\.html/.test(location.pathname))return;if(!document.querySelector('.topbar .brand'))return;[['header-layout.js?v=23','header-layout']].forEach(function(p){if(document.querySelector('script[src*="'+p[1]+'"]'))return;var s=document.createElement('script');s.src=p[0];s.defer=true;(document.body||document.head).appendChild(s);});}catch(e){}} if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',loadApprovedHeader);else loadApprovedHeader(); function bindMenuScrollTop() {
    var toggle = document.getElementById("nav-menu-toggle");
    if (!toggle || toggle.dataset.scrollTopBound) return;
    toggle.dataset.scrollTopBound = "1";
    toggle.addEventListener("change", function () {
      if (toggle.checked) window.scrollTo(0, 0);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindMenuScrollTop);
  else bindMenuScrollTop(); function fixDateTimeInputs() { document.querySelectorAll('input[type="date"],input[type="time"],input[type="datetime-local"]').forEach(function (i) { if(i.dir!=='ltr')i.dir='ltr'; if(i.lang!=='en-GB')i.lang='en-GB'; if(i.style.direction!=='ltr')i.style.direction='ltr'; if(i.style.unicodeBidi!=='isolate')i.style.unicodeBidi='isolate'; }); } /* live243-no-shake */ if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixDateTimeInputs); else fixDateTimeInputs(); new MutationObserver(fixDateTimeInputs).observe(document.documentElement, { childList: true, subtree: true });
  var deferred = null;
  var triggers = [];
  function showTriggers() {
    triggers.forEach(function (el) { el.style.display = ""; });
  }
  function hideTriggers() {
    triggers.forEach(function (el) { el.style.display = "none"; });
  }

  // تعليمات بسيطة حسب متصفح الزائر نفسه
  function fallbackText() {
    var ua = navigator.userAgent || "";
    var isIOS = /iPhone|iPad|iPod/i.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var isAndroid = /Android/i.test(ua);
    var inApp = /FBAN|FBAV|Instagram|TikTok|musical_ly|Bytedance|Line\/|MicroMessenger|Snapchat|Twitter/i.test(ua);
    if (inApp) {
      return "أنت داخل تطبيق الآن. افتح الموقع في متصفح Chrome أولاً، ثم أضفه لشاشتك من هناك.";
    }
    if (isIOS) {
      return "اكبس زر المشاركة ⬆ تحت، ثم «إضافة إلى الشاشة الرئيسية».";
    }
    if (/SamsungBrowser/i.test(ua)) {
      return "اكبس زر القائمة ☰ تحت، ثم «إضافة الصفحة إلى»، ثم «الشاشة الرئيسية».";
    }
    if (isAndroid && /Firefox|FxiOS/i.test(ua)) {
      return "اكبس النقط الثلاث ⋮، ثم «تثبيت» أو «إضافة إلى الشاشة الرئيسية».";
    }
    if (isAndroid && /Chrome|CriOS|EdgA/i.test(ua)) {
      return "اكبس النقط الثلاث ⋮ فوق، ثم «التثبيت وإنشاء اختصار»، ثم «تثبيت».";
    }
    if (!isAndroid && !isIOS) {
      return "اكبس أيقونة التثبيت في شريط العنوان أو من قائمة المتصفح، ثم «تثبيت».";
    }
    return "افتح الموقع في متصفح Chrome أولاً، ثم أضفه لشاشتك من هناك.";
  }

  function showHelp() {
    var old = document.getElementById("install-help");
    if (old) old.remove();
    var box = document.createElement("div");
    box.id = "install-help";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "أضف الموقع إلى هاتفك");
    box.style.cssText =
      "position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;" +
      "background:rgba(0,0,0,.45);padding:1rem;box-sizing:border-box;";
    var card = document.createElement("div");
    card.style.cssText =
      "background:var(--card,#fff);color:var(--ink,#14261c);border-radius:16px;max-width:420px;width:100%;" +
      "padding:1.4rem;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.3);font:inherit;";
    var title = document.createElement("div");
    title.textContent = "📱 أضف الموقع إلى هاتفك";
    title.style.cssText = "font-size:1.25rem;font-weight:800;color:var(--green-dark,#14532d);margin-bottom:.7rem;";
    var body = document.createElement("div");
    body.textContent = fallbackText();
    body.style.cssText = "font-size:1.1rem;line-height:1.9;margin-bottom:1.1rem;";
    var ok = document.createElement("button");
    ok.type = "button";
    ok.textContent = "تمام";
    ok.style.cssText =
      "background:var(--green,#1e6b4a);color:#fff;border:none;border-radius:10px;cursor:pointer;" +
      "font:inherit;font-weight:800;font-size:1.05rem;padding:.65rem 2.4rem;";
    ok.addEventListener("click", function () { box.remove(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.remove(); });
    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(ok);
    box.appendChild(card);
    document.body.appendChild(box);
    ok.focus();
  }

  function install() {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; });
    } else {
      showHelp();
    }
  }
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    showTriggers();
  });
  window.addEventListener("appinstalled", function () {
    deferred = null;
    hideTriggers();
  });
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("install-btn");
    if (btn) triggers.push(btn);
    document.querySelectorAll(".install-menu-item").forEach(function (el) {
      triggers.push(el);
    });
    if (!triggers.length) return;
    if (window.matchMedia("(display-mode: standalone)").matches) { hideTriggers(); return; }
    showTriggers();
    triggers.forEach(function (el) { el.addEventListener("click", install); });
  });
})();

// زر مشاركة تحت كل مقال وقصيدة — روابط عادية بلا أي تتبّع
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else { fn(); }
  }
  ready(function () {
    var items = document.querySelectorAll(
      "details.card.article[id], section.card.poem[id]"
    );
    if (!items.length) return;
    var style = document.createElement("style");
    style.textContent =
      ".share-row{margin:1rem 0 .25rem;text-align:center}" +
      ".share-btn{display:inline-flex;align-items:center;gap:.55rem;" +
      "background:#e3eefc;color:#14261c;border:none;border-radius:999px;" +
      "cursor:pointer;font:inherit;font-weight:800;font-size:1.15rem;" +
      "padding:.55rem 2.2rem}" +
      ".share-btn:hover{background:#d3e4fa}" +
      ".share-btn svg{width:1.25rem;height:1.25rem;flex:none}" +
      ".share-menu{display:none;flex-wrap:wrap;gap:.5rem;justify-content:center;margin-top:.7rem}" +
      ".share-menu.open{display:flex}" +
      ".share-menu a,.share-menu button{background:#eef4fc;color:#14532d;" +
      "border:1px solid #c9dcf5;border-radius:999px;cursor:pointer;font:inherit;" +
      "font-weight:700;font-size:.98rem;padding:.4rem 1.1rem;text-decoration:none}";
    document.head.appendChild(style);
    var icon =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
      '<circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5" r="2.6"/>' +
      '<circle cx="17.5" cy="19" r="2.6"/>' +
      '<path d="M8.3 10.8 15.2 6.4M8.3 13.2l6.9 4.4"/></svg>';
    window.openWhatsAppAppFirst = function (pageUrl) { try { var u = new URL(pageUrl, location.href); if (!u.searchParams.get("lang")) u.searchParams.set("lang", document.documentElement.lang || localStorage.getItem("lang") || "ar"); pageUrl = u.toString(); } catch (e) {} var enc = encodeURIComponent(pageUrl); var opened = false; function onVis() { if (document.hidden) opened = true; } document.addEventListener('visibilitychange', onVis); window.location.href = 'whatsapp://send?text=' + enc; setTimeout(function () { document.removeEventListener('visibilitychange', onVis); if (!opened && !document.hidden) window.open('https://wa.me/?text=' + enc, '_blank', 'noopener'); }, 1600); };     window.shareTikTokPromo = function (videoUrl, title, text, pageUrl) { var caption = text + ' ' + pageUrl; function fallback() { var a = document.createElement('a'); a.href = videoUrl; a.download = videoUrl.split('/').pop(); document.body.appendChild(a); a.click(); a.remove(); if (navigator.clipboard) navigator.clipboard.writeText(caption).catch(function () {}); alert('نُزّل الفيديو ونُسخ النص والرابط. افتح TikTok وارفع الفيديو من هاتفك ثم الصق النص.'); } if (!navigator.share) { fallback(); return; } fetch(videoUrl).then(function (r) { return r.blob(); }).then(function (blob) { var file = new File([blob], videoUrl.split('/').pop(), { type: blob.type || 'video/mp4' }); if (navigator.canShare && !navigator.canShare({ files: [file] })) { fallback(); return; } return navigator.share({ files: [file], title: title, text: caption }); }).catch(function (e) { if (!e || e.name !== 'AbortError') fallback(); }); };     items.forEach(function (item) {
      if (item.querySelector(".share-row")) return;
      var titleEl = item.querySelector(".post-name, .poem-title, summary");
      var title = titleEl ? titleEl.textContent.trim().replace(/\s+/g, " ") : document.title;
      var url = sharePageUrl("#" + item.id); var labels = shareLabels();
      var text = title + " — " + labels.author;
      var enc = encodeURIComponent;
      var row = document.createElement("div");
      row.className = "share-row";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "share-btn";
      btn.setAttribute("aria-label", labels.share + ": " + title);
      btn.innerHTML = icon + "<span>" + labels.share + "</span>";
      var menu = document.createElement("div");
      menu.className = "share-menu";
      var links = [
        [labels.whatsapp, shareWhatsAppUrl("#" + item.id)],
        [labels.telegram, "https://t.me/share/url?url=" + enc(url) + "&text=" + enc(text)],
        [labels.facebook, "https://www.facebook.com/sharer/sharer.php?u=" + enc(url)],
        [labels.x, "https://twitter.com/intent/tweet?text=" + enc(text) + "&url=" + enc(url)]
      ];
      links.forEach(function (pair) {
        var a = document.createElement("a");
        a.href = pair[1];
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = pair[0]; if (pair[0] === labels.whatsapp) a.addEventListener("click", function (e) { e.preventDefault(); window.openWhatsAppAppFirst(url); });
        menu.appendChild(a);
      });
      var tiktok = document.createElement("button"); tiktok.type = "button"; tiktok.textContent = "TikTok"; tiktok.addEventListener("click", function () { window.shareTikTokPromo("videos/video-promo-manhaj-2026-12-17-v2.mp4", title, text, url); }); menu.appendChild(tiktok);       var copy = document.createElement("button");
      copy.type = "button";
      copy.textContent = labels.copy;
      copy.addEventListener("click", function () {
        function done() {
          copy.textContent = labels.copied;
          setTimeout(function () { copy.textContent = labels.copy; }, 2000);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done).catch(function () {});
        } else {
          var ta = document.createElement("textarea");
          ta.value = url;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (e) {}
          ta.remove();
        }
      });
      menu.appendChild(copy);
      btn.addEventListener("click", function () {
        if (navigator.share) {
          navigator.share({ url: url })
            .catch(function (err) {
              if (err && err.name !== "AbortError") menu.classList.toggle("open");
            });
        } else {
          menu.classList.toggle("open");
        }
      });
      row.appendChild(btn);
      row.appendChild(menu);
      item.appendChild(row);
    });
  });
})();

// live222-site-share-visible: «مشاركة الموقع» ظاهرة بالرئيسية والقائمة والدائرة.
// السبب: الرئيسية لا تحمّل share-fix.js، فكان shareLabels() يرمي خطأ ويموت
// زر المشاركة قبل ظهوره (صورة محمد 26 كانون الأول 18:58: أربع دوائر بلا مشاركة).
function shareSiteLabel222() {
  try { if (typeof shareLabels === "function") return shareLabels().shareSite; } catch (e) {}
  return "مشاركة الموقع";
}
function shareSiteUrl222() {
  try { if (typeof sharePageUrl === "function") return sharePageUrl(""); } catch (e) {}
  return location.origin + location.pathname.replace(/[^/]*$/, "");
}
function shareWholeSite222() {
  var url = shareSiteUrl222();
  if (navigator.share) { navigator.share({ url: url }).catch(function () {}); }
  else if (window.openWhatsAppAppFirst) { window.openWhatsAppAppFirst(url); }
  else { window.open("https://wa.me/?text=" + encodeURIComponent(url), "_blank", "noopener"); }
}
window.shareWholeSite222 = shareWholeSite222;
(function () {
  function ready222(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }
  ready222(function () {
    // الزر المكتوب الواضح بالرئيسية + أي عنصر مشاركة موقع
    document.querySelectorAll("[data-share-site222]").forEach(function (el) {
      el.addEventListener("click", function (ev) { ev.preventDefault(); shareWholeSite222(); });
    });
    // بند «مشاركة الموقع» بالقائمة الرئيسية إن غاب (بالنهاية قبل صفحتي، live223)
    var nav = document.querySelector(".nav-links");
    if (nav && !nav.querySelector("[data-share-site222]")) {
      var a = document.createElement("a");
      a.href = "#"; a.setAttribute("data-share-site222", "");
      a.innerHTML = "🔗 <span>" + shareSiteLabel222() + "</span>";
      a.addEventListener("click", function (ev) { ev.preventDefault(); shareWholeSite222(); });
      var mine223 = nav.querySelector('a[href="sahati.html"]');
      var members223 = nav.querySelector('a[href="member.html"]');
      if (mine223) nav.insertBefore(a, mine223);
      else if (members223 && members223.nextSibling) nav.insertBefore(a, members223.nextSibling);
      else nav.appendChild(a);
    }
  });
})();

// أيقونة مشاركة الموقع في الشريط العلوي
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else { fn(); }
  }
  ready(function () {
    var bar = document.querySelector(".top-icons");
    if (!bar || bar.querySelector(".site-share-btn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "top-icon site-share-btn";
    btn.setAttribute("aria-label", shareSiteLabel222());
    btn.title = shareSiteLabel222();
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
      '<circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5" r="2.6"/>' +
      '<circle cx="17.5" cy="19" r="2.6"/>' +
      '<path d="M8.3 10.8 15.2 6.4M8.3 13.2l6.9 4.4"/></svg>';
    btn.addEventListener("click", function () { shareWholeSite222(); });
    var donate = bar.querySelector(".top-donate");
    if (donate) { bar.insertBefore(btn, donate); } else { bar.appendChild(btn); }
  });
})();

// صندوق التبرع — أخضر داكن وإطار ذهبي، بدل بطاقة شارك (2026-12-16): شارة PayPal فقط وزر ذهبي إلى donate.html
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else { fn(); }
  }
  ready(function () {
    /* live152-no-donate-overlay: صندوق التبرع للرئيسية/صفحة التبرع فقط، لا صفحتي/الساحة/البث/المعاينة أبداً */
    if (/(?:sahati|arena)\.html$/.test(location.pathname) || document.body.hasAttribute('data-sahati-view') || document.getElementById('live-shape-picker')) {
      document.querySelectorAll('.donate-card,.donate-box').forEach(function(e){e.remove();});
      return;
    }
    try{var _l=(new URLSearchParams(location.search).get("lang")||document.documentElement.lang||"ar").slice(0,2);var _t={ar:["التبرع مفعّل عبر PayPal وMastercard وVisa وAmex — اختر المبلغ (EUR)","تبرع"],de:["Spenden ist aktiv über PayPal, Mastercard, Visa und Amex — Betrag wählen (EUR)","Spenden"],en:["Donations are active via PayPal, Mastercard, Visa and Amex — choose your amount (EUR)","Donate"],it:["Le donazioni sono attive tramite PayPal, Mastercard, Visa e Amex — scegli l'importo (EUR)","Dona"],es:["Las donaciones están activas mediante PayPal, Mastercard, Visa y Amex — elige el importe (EUR)","Donar"],ru:["Пожертвования активны через PayPal, Mastercard, Visa и Amex — выберите сумму (EUR)","Пожертвовать"],he:["התרומות פעילות באמצעות PayPal, Mastercard, Visa ו-Amex — בחרו סכום (EUR)","תרמו"]};var _x=_t[_l]||_t.en;document.querySelectorAll(".donate-box-title").forEach(function(e){e.textContent=_x[0];e.dir=(_l==="ar"||_l==="he")?"rtl":"ltr";});document.querySelectorAll(".donate-box-button").forEach(function(e){e.textContent=_x[1];});}catch(e){} if (document.querySelector(".donate-card") || document.querySelector(".donate-box")) return;
    var badge = document.createElement("div");
    badge.setAttribute("dir", "ltr");
    badge.style.cssText = "background:#fff;border-radius:10px;padding:12px;margin-bottom:16px;font-family:Arial,Helvetica,sans-serif;font-size:30px;font-weight:bold;font-style:italic;line-height:1.2";
    var pay = document.createElement("span");
    pay.textContent = "Pay";
    pay.style.color = "#003087";
    var pal = document.createElement("span");
    pal.textContent = "Pal"; pal.style.color = "#0079c1";
    // ];
    var card = document.createElement("section");
    card.className = "donate-card";
    card.setAttribute("aria-label", "التبرع لدعم الموقع");
    card.style.cssText = "max-width:560px;margin:28px auto;padding:22px 18px;background:#ffffff;" +
      "border:1px solid #e5e7eb;border-radius:18px;text-align:center;color:#111827;box-shadow:0 10px 30px rgba(0,0,0,.12)";
    badge.appendChild(pay);
    badge.innerHTML = '<span style="display:inline-flex;align-items:center;justify-content:center;min-width:0;height:38px;padding:0 10px;border:1px solid #e5e7eb;border-radius:10px;background:linear-gradient(180deg,#ffffff,#f8fafc);box-shadow:0 2px 8px rgba(15,23,42,.08);font-size:13px;font-weight:800;font-style:italic;color:#003087">PayPal</span><span style="display:inline-flex;align-items:center;justify-content:center;min-width:0;height:38px;padding:0 10px;border:1px solid #e5e7eb;border-radius:10px;background:linear-gradient(180deg,#ffffff,#f8fafc);box-shadow:0 2px 8px rgba(15,23,42,.08);font-size:13px;font-weight:800;font-style:italic;letter-spacing:.04em;color:#1a1f71">VISA</span><span style="display:inline-flex;align-items:center;justify-content:center;min-width:0;height:38px;padding:0 10px;border:1px solid #e5e7eb;border-radius:10px;background:linear-gradient(180deg,#ffffff,#f8fafc);box-shadow:0 2px 8px rgba(15,23,42,.08);font-size:13px;font-weight:700;color:#111827"><span style="color:#eb001b;font-size:15px">●</span><span style="color:#f79e1b;font-size:15px;margin-left:-6px;margin-right:4px">●</span>Mastercard</span><span style="display:inline-flex;align-items:center;justify-content:center;min-width:0;height:38px;padding:0 10px;border:1px solid #e5e7eb;border-radius:10px;background:linear-gradient(180deg,#ffffff,#f8fafc);box-shadow:0 2px 8px rgba(15,23,42,.08);font-size:13px;font-weight:800;letter-spacing:.03em;color:#2e77bc">AMEX</span>'; badge.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 16px;background:transparent;padding:0";
    var _title=document.createElement("p");_title.className="donate-box-title";_title.dir=(typeof _l!=="undefined"&&(_l==="ar"||_l==="he"))?"rtl":"ltr";_title.textContent=(typeof _x!=="undefined"?_x[0]:"التبرع مفعّل عبر PayPal وMastercard وVisa وAmex — اختر المبلغ (EUR)");_title.style.cssText="margin:0 0 14px;font-weight:700;font-size:15px;color:#111827;text-align:center";card.appendChild(_title);card.appendChild(badge);
    var topDonate = document.querySelector(".top-donate");
    var btn = document.createElement("a");
    btn.href = "https://www.paypal.com/ncp/payment/845Z82U52QG8J";
    btn.className = "donate-box-button"; btn.textContent = (typeof _x !== "undefined" ? _x[1] : "تبرع");
      btn.style.cssText = "display:block;width:100%;box-sizing:border-box;padding:14px 18px;border:none;border-radius:999px;background:linear-gradient(180deg,#f6c453,#d4a017);color:#111827;font-weight:800;font-size:17px;text-decoration:none;box-shadow:0 6px 16px rgba(212,160,23,.35)"; //:#c9a227;color:#0b2e21;font-size:18px;font-weight:bold;text-decoration:none;box-sizing:border-box";
    card.appendChild(btn);
    var footer = document.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(card, footer);
    } else {
      document.body.appendChild(card);
    }
  });
})();

// شريط الجذور المتحرك — الصفحة الرئيسية
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else { fn(); }
  }
  ready(function () {
    var path = location.pathname;
    if (!/\/(index\.html|jadwal\.html)?$/.test(location.pathname)) return;
    new MutationObserver(function () { var l = document.documentElement.lang, el = document.querySelector(".roots-ticker"); if (el) el.style.display = (!l || l.toLowerCase().indexOf("ar") === 0) ? "" : "none"; }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); if (document.documentElement.lang && document.documentElement.lang.toLowerCase().indexOf("ar") !== 0) return; if (document.querySelector(".roots-ticker")) return;
    var items = [
      ["عد • عاد • عود • عيد", "تفيد العودة", "عد"],
      ["صد • صاد • صود • صيد", "تفيد الصد والصدود", "صد"],
      ["حم • حام • حوم • حيم", "تفيد الحماية", "حم"],
      ["نم • نام • نوم • نيم", "تفيد النماء", "نم"],
      ["صل • صال • صول • صيل", "تفيد الوصل والتواصل", "صل"],
      ["در • دار • دور • دير", "تفيد الإدارة", "در"],
      ["قل • قال • قول • قيل", "تفيد النقل", "قل"],
      ["مد • ماد • مود • ميد", "تفيد المدد", "مد"],
      ["جد • جاد • جود • جيد", "تفيد الجدية", "جد"],
      ["رد • راد • رود • ريد", "تفيد المردود", "رد"],
      ["صم • صام • صوم • صيم", "تفيد التصميم", "صم"],
      ["سد • ساد • سود • سيد", "تفيد السيادة", "سد"],
      ["رب • راب • روب • ريب", "تفيد التربية", "رب"]
    ];
    var style = document.createElement("style");
    style.textContent =
      ".roots-ticker{overflow:hidden;background:#0b2e21;border-top:2px solid #c9a227;" +
      "border-bottom:2px solid #c9a227;padding:10px 0;direction:rtl}" +
      ".roots-ticker-track{display:flex;gap:0;width:max-content;animation:roots-scroll 90s linear infinite}" +
      ".roots-ticker:hover .roots-ticker-track,.roots-ticker:active .roots-ticker-track{animation-play-state:paused}" +
      "@keyframes roots-scroll{from{transform:translateX(0)}to{transform:translateX(50%)}}" +
      ".roots-ticker a{color:#fff;text-decoration:none;white-space:nowrap;padding:0 14px;font-size:17px}" +
      ".roots-ticker b{color:#e8c766}" +
      ".roots-ticker .sep{color:#c9a227;align-self:center}";
    document.head.appendChild(style);
    var bar = document.createElement("div");
    bar.className = "roots-ticker";
    bar.setAttribute("aria-label", "أمثلة الجذور القرآنية ودلالاتها");
    var track = document.createElement("div");
    track.className = "roots-ticker-track";
    function fill() {
      items.forEach(function (it) {
        var a = document.createElement("a");
        a.href = "search.html?q=" + encodeURIComponent(it[2]);
        a.innerHTML = "<b></b> — ";
        a.querySelector("b").textContent = it[0];
        a.appendChild(document.createTextNode(it[1]));
        track.appendChild(a);
        var s = document.createElement("span");
        s.className = "sep";
        s.textContent = "◆";
        track.appendChild(s);
      });
    }
    fill(); fill();
    bar.appendChild(track);
    var nav = document.querySelector("nav");
    if (nav && nav.parentNode) {
      nav.parentNode.insertBefore(bar, nav.nextSibling);
    } else {
      document.body.insertBefore(bar, document.body.firstChild);
    }
  });
})();


// صندوق أصل الكلمة — الصفحة الرئيسية تحت الشريط
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else { fn(); }
  }
  ready(function () {
    if (!/\/jadwal\.html$/.test(location.pathname)) return;
    new MutationObserver(function () { var l = document.documentElement.lang, el = document.querySelector(".root-box"); if (el) el.style.display = (!l || l.toLowerCase().indexOf("ar") === 0) ? "" : "none"; }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); if (document.documentElement.lang && document.documentElement.lang.toLowerCase().indexOf("ar") !== 0) return; if (document.querySelector(".root-box")) return;
    var style = document.createElement("style");
    style.textContent =
      ".root-box{background:#0b2e21;border:2px solid #c9a227;border-radius:18px;" +
      "margin:8px auto;max-width:760px;padding:8px 12px;color:#fff;direction:rtl;text-align:center}" +
      ".root-box h3{color:#e8c766;margin:0 0 6px;font-size:17px}" +
      ".root-box form{display:flex;gap:8px;justify-content:center}" +
      ".root-box input{flex:1;max-width:420px;padding:8px;border-radius:999px;border:2px solid #c9a227;" +
      "font-size:16px;text-align:center;background:#fff;color:#0b2e21}" +
      ".root-box button{padding:8px 18px;border-radius:999px;border:none;background:#c9a227;" +
      "color:#0b2e21;font-size:16px;font-weight:bold;cursor:pointer}" +
      ".root-forms{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px}" +
      ".root-forms a{text-decoration:none;background:#123f2c;border:1px solid #c9a227;border-radius:14px;" +
      "padding:10px 18px;color:#fff;min-width:96px}" +
      ".root-forms small{display:block;color:#e8c766;font-size:14px}" +
      ".root-forms b{font-size:26px}";
    document.head.appendChild(style);
    var box = document.createElement("section");
    box.className = "root-box";
    box.innerHTML =
      "<h3>أصل الكلمة</h3>" +
      "<form><input type='text' placeholder='اكتب الأمر الكوني، مثال: عد' aria-label='أصل الكلمة'>" +
      "<button type='submit'>بحث</button></form><div class='root-forms'></div>";
    var ticker = document.querySelector(".roots-ticker");
    if (ticker && ticker.parentNode) {
      ticker.parentNode.insertBefore(box, ticker.nextSibling);
    } else {
      document.body.insertBefore(box, document.body.firstChild);
    }
    var form = box.querySelector("form");
    var input = box.querySelector("input");
    var out = box.querySelector(".root-forms");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var w = input.value.trim().replace(/[ً-ٰٟ]/g, "");
      if (w.length > 2) w = w.replace(/[اوي]/g, "").slice(0, 2);
      if (w.length !== 2) {
        out.innerHTML = "<p>اكتب حرفين، مثال: عد</p>";
        return;
      }
      var a = w[0], b = w[1];
      var forms = [
        ["الأصل الثنائي", a + b],
        ["الفاعل", a + "ا" + b],
        ["المفعول به", a + "ي" + b],
        ["الصفة", a + "و" + b]
      ];
      out.innerHTML = "";
      forms.forEach(function (f) {
        var link = document.createElement("a");
        link.href = "search.html?q=" + encodeURIComponent(w);
        link.innerHTML = "<small></small><b></b>";
        link.querySelector("small").textContent = f[0];
        link.querySelector("b").textContent = f[1];
        out.appendChild(link);
      });
    });
  });
})();
// زر اقرأ المنشور بعد نتائج البحث
(function(){
  var TITLES=[[276,"معنى مصطلح النساء"],[285,"معنى اسم الله"],[44,"معنى مصطلح كلام"],[195,"معنى اسم السامري"],[231,"معنى لقب فرعون"],[241,"معنى مصطلح الليل القرآني"],[270,"معنى مصطلح الكهف القرآني"],[275,"معنى اسم البادية"],[26,"الذكر"],[50,"العنكبوت"],[68,"الخرطوم"],[97,"مريم ابنة عمران"],[108,"جبريل"],[145,"جهنم القرآن"],[172,"شهر رمضان"],[286,"آيات الله"]];
  function norm(s){return (s||"").replace(/[ً-ٰٟ]/g,"").replace(/إ|أ|آ/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").trim();}
  function stripAl(w){return w.indexOf("ال")===0?w.slice(2):w;}
  function check(){
    var out=document.getElementById("search-result");
    if(!out||out.querySelector(".read-post-btn"))return;
    var m=out.textContent.match(/آيات أسرة «([^»]+)»/)||out.textContent.match(/«([^»]+)»/);
    if(!m)return;
    var word=norm(m[1]), bare=stripAl(word);
    var hit=null;
    for(var i=0;i<TITLES.length;i++){
      var t=norm(TITLES[i][1]);
      var words=t.split(/\s+/).map(stripAl);
      if(words.indexOf(bare)>-1||t.indexOf(word)>-1){hit=TITLES[i];break;}
    }
    if(!hit)return;
    var a=document.createElement("a");
    a.className="read-post-btn";
    a.href="maqalat.html#post-"+hit[0];
    a.textContent="اقرأ المنشور: "+hit[1];
    a.style.cssText="display:inline-block;margin:12px 0;padding:10px 22px;background:#0b2e21;color:#e8c766;border:2px solid #c9a227;border-radius:999px;text-decoration:none;font-weight:bold";
    var h=out.querySelector("h2,h3");
    if(h&&h.parentNode){h.parentNode.insertBefore(a,h.nextSibling);}else{out.insertBefore(a,out.firstChild);}
  }
  document.addEventListener("DOMContentLoaded",function(){
    var out=document.getElementById("search-result");
    if(!out)return;
    new MutationObserver(check).observe(out,{childList:true,subtree:true});
    check();
  });
})();


// زر ابحث في صفحة المقالات
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else { fn(); }
  }
  ready(function () {
    if (!/\/maqalat\.html$/.test(location.pathname)) return;
    var input = document.getElementById("maqalat-search");
    if (!input || document.querySelector(".maqalat-go")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "maqalat-go";
    btn.textContent = "ابحث";
    btn.style.cssText = "display:block;margin:12px auto 4px;padding:8px 30px;border-radius:999px;" +
      "border:2px solid #c9a227;background:#c9a227;color:#0b2e21;font-size:17px;font-weight:bold;cursor:pointer";
    input.parentNode.insertBefore(btn, input.nextSibling);
    function norm(s) {
      return (s || "").replace(/[ً-ٰٟ]/g, "").replace(/إ|أ|آ/g, "ا")
        .replace(/ى/g, "ي").replace(/ة/g, "ه").trim();
    }
    btn.addEventListener("click", function () {
      var q = norm(input.value);
      if (!q) return;
      var posts = document.querySelectorAll("[id^='post-'][data-search]");
      var hit = null;
      var kw = { "ارهاب": "post-11", "الارهاب": "post-11", "رهاب": "post-11", "الرهاب": "post-11", "نساء": "post-276", "النساء": "post-276", "نسوه": "post-276", "النسوه": "post-276", "عباد": "post-249", "العباد": "post-249", "عياد": "post-249", "العياد": "post-249", "سراط": "post-81", "السراط": "post-81", "صراط": "post-81", "الصراط": "post-81" }; if (kw[q]) { hit = document.getElementById(kw[q]); } for (var i = 0; !hit && i < posts.length; i++) {
        if (norm(posts[i].getAttribute("data-search")).indexOf(q) > -1) { hit = posts[i]; break; }
      }
if(!hit) { var a = document.querySelectorAll("[id^='post-']"); for (var j = 0; j < a.length; j++) { if (a[j].offsetParent !== null && getComputedStyle(a[j]).display !== "none") { hit = a[j]; break; } } }     if (hit) {
        hit.style.scrollMarginTop = "90px"; hit.scrollIntoView({ behavior: "smooth", block: "start" });
        hit.style.outline = "3px solid #c9a227";
        setTimeout(function () { hit.style.outline = ""; }, 2500);
      }
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); btn.click(); }
    });
  });
})();

// install-help-i18n: prompt follows page language
(function () {
  var T = {
    en: ["📱 Add this site to your phone", "Tap the Share button ⬆ below, then “Add to Home Screen”.", "OK"],
    ru: ["📱 Добавьте сайт на телефон", "Нажмите кнопку «Поделиться» ⬆ внизу, затем «На экран Домой».", "Хорошо"],
    it: ["📱 Aggiungi il sito al telefono", "Tocca il pulsante Condividi ⬆ in basso, poi «Aggiungi alla schermata Home».", "OK"]
  };
  function lang() {
    var l = (document.documentElement.lang || "").slice(0, 2).toLowerCase();
    return T[l] ? l : null;
  }
  function fix() {
    var l = lang(); if (!l) return;
    var box = document.getElementById("install-help"); if (!box) return;
    var card = box.firstElementChild; if (!card) return;
    if (card.children[0]) card.children[0].textContent = T[l][0];
    if (card.children[1]) card.children[1].textContent = T[l][1];
    if (card.children[2]) card.children[2].textContent = T[l][2];
    box.setAttribute("aria-label", T[l][0]);
  }
  document.addEventListener("DOMContentLoaded", function () {
    new MutationObserver(fix).observe(document.body, { childList: true });
  });
})();


// live221-unified-colors: الألوان موحّدة عند الجميع؛ الافتراضي النهاري الكريمي الأخضر،
// ومن فُرض عليه الليلي افتراضياً قبلاً يُصحَّح مرة واحدة، وبعدها زر الوضع الليلي وحده يبدّل.
(function () {
  try {
    if (localStorage.getItem("themeUnified224") !== "1" || localStorage.getItem("themeDaytime277") !== "1" || localStorage.getItem("themeDaytime284") !== "1") { /* live284-back-preview: النهاري افتراضياً، والليلي فقط إن اختاره بعدها بزر القمر */
      localStorage.setItem("themeUnified224", "1");
      localStorage.setItem("themeUnified221", "1");
      localStorage.setItem("themeDaytime277", "1"); /* live277-daytime: تصحيح مرة واحدة، وبعدها زر الليلي وحده */
      localStorage.setItem("themeDaytime284", "1"); /* live284-back-preview */
      localStorage.setItem("theme", "light");
    }
    var savedTheme = localStorage.getItem("theme");
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
    document.documentElement.classList.toggle("light", savedTheme !== "dark");
    document.documentElement.setAttribute("data-theme", savedTheme === "dark" ? "dark" : "light"); /* live224-unified-colors */
  } catch (e) {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
  }
})();
// صفحتي في قائمة الهامبرغر للأعضاء، قبل تبرع
(function(){
function isMember(){return false;
 try{
  if(/sahati\.html/.test(location.pathname))return true;
  for(var i=0;i<localStorage.length;i++){
   var k=localStorage.key(i)||'';
   if(/sahati|member|identity|profile|arena/i.test(k)&&localStorage.getItem(k))return true;
  }
 }catch(e){}
 return false;
}
function add(){
 if(!isMember()||document.getElementById("my-page-link")||document.querySelector('.nav-links a[href="sahati.html"]'))return;
 var donate=null;
 document.querySelectorAll('nav a[href*="donate.html"]').forEach(function(a){
  if(!donate&&!a.classList.contains('top-donate'))donate=a;
 });
 if(!donate)return;
 var a=document.createElement('a');
 a.id='my-page-link';a.href='sahati.html';a.textContent='👤 صفحتي';
 a.className=donate.className;
 donate.parentNode.insertBefore(a,donate);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
setTimeout(add,800);
})();
// صفحتي دائماً في القائمة قبل تبرع (الأعضاء يصلون لصفحتهم مباشرة)
(function(){
function add(){
 if(document.getElementById('my-page-link'))return;
 var donate=null;
 document.querySelectorAll('nav a[href*="donate.html"]').forEach(function(a){
  if(!donate&&!a.classList.contains('top-donate'))donate=a;
 });
 if(!donate)return;
 var a=document.createElement('a');
 a.id='my-page-link';a.href='sahati.html';a.textContent='👤 صفحتي';
 a.className=donate.className;
 donate.parentNode.insertBefore(a,donate);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
setTimeout(add,800);
})();
// نقل صفحتي إلى قبل تبرع وتسميتها صفحتي
(function(){
function move(){
 var donate=null, mine=null;
 document.querySelectorAll('nav a').forEach(function(a){
  var t=String(a.textContent||'').trim();
  if(!donate&&/donate\.html/.test(a.getAttribute('href')||'')&&!a.classList.contains('top-donate'))donate=a;
  if(!mine&&(t==='👤 صفحتي'||t==='صفحتي'||t==='👤 صفحتي'||a.id==='my-page-link'))mine=a;
 });
 if(!donate)return;
 if(!mine){mine=document.createElement('a');mine.id='my-page-link';mine.href='sahati.html';mine.className=donate.className;}
 mine.textContent='👤 صفحتي';
 donate.parentNode.insertBefore(mine,donate);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',move);else move();
setTimeout(move,800);
})();

/* بند قائمة: مسلسل الأطفال بدء التكوين */
(function () {
  function addSeriesMenuItem() {
    var nav = document.querySelector('.nav-links');
    if (!nav || nav.querySelector('a[href="bada-al-takwin.html"]')) return;
    var a = document.createElement('a');
    a.href = 'bada-al-takwin.html';
    a.textContent = 'مسلسل الأطفال بدء التكوين';
    if (/bada-al-takwin\.html$/.test(location.pathname)) a.className = 'active';
    var v = nav.querySelector('a[href="videos.html"]');
    if (v && v.nextSibling) nav.insertBefore(a, v.nextSibling);
    else nav.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addSeriesMenuItem);
  else addSeriesMenuItem();
})();

/* تحديث تلقائي للتطبيق المثبّت والروابط القديمة:
   فحص نسخة جديدة من عامل الخدمة عند كل فتح/عودة للتطبيق وكل ساعة،
   وإعادة تحميل واحدة عند تولّي عامل جديد حتى لا تبقى واجهة قديمة.
   إعادة التسجيل بنفس الرابط لا تنشئ عاملاً ثانياً، بل تعيد التسجيل نفسه
   مع updateViaCache:none فيُفحص sw.js من الشبكة دائماً لا من ذاكرة HTTP. */
(function () {
  if (!("serviceWorker" in navigator)) return;
  var hadController = !!navigator.serviceWorker.controller;
  var reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (!hadController || reloading) return; // أول تثبيت: لا إعادة تحميل
    var a = document.activeElement;
    var editing = a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" ||
      a.tagName === "SELECT" || a.isContentEditable);
    // لا نقطع كتابة المستخدم؛ التنقّل التالي سيأتي بالنسخة الجديدة أصلاً
    if (editing && document.visibilityState === "visible") return;
    reloading = true;
    window.location.reload();
  });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
    .then(function (reg) {
      function check() { reg.update().catch(function () {}); }
      check();
      setInterval(check, 60 * 60 * 1000);
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") check();
      });
      window.addEventListener("focus", check);
      reg.addEventListener("updatefound", function () {
        var worker = reg.installing;
        if (!worker) return;
        worker.addEventListener("statechange", function () {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            worker.postMessage({ type: "SKIP_WAITING" });
          }
        });
      });
    })
    .catch(function () {});
})();

/* مراقب دعوات عام في كل صفحات الموقع */
/* مستقبِل الدعوة القديم عُطّل في live118: live-receiver.js يحل محله في كل الصفحات */
(function(){return;var FB='https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/presence.json';function identity(){if(location.hash==='#invite-test')return 'live88guest';if(location.hash==='#invite-test-ihab')return 'ihab-omar';try{var all='';for(var i=0;i<localStorage.length;i++)all+=' '+(localStorage.getItem(localStorage.key(i))||'');var own='';try{own=(localStorage.getItem('sahatiMemberId')||'')+' '+(localStorage.getItem('sahatiMemberName')||'')+' '+(localStorage.getItem('memberId')||'')+' '+(localStorage.getItem('memberName')||'');}catch(e){}if(/ehab|ihab|إيهاب|ايهاب/i.test(own))return 'ehab';if(/ehab|ihab|إيهاب|ايهاب/i.test(all)&&!/sahatiMemberId[^ ]*mohammed/i.test(all))return 'ehab';if(/mohammed-fadi|محمد فادي/.test(all))return 'mohammed-fadi-alhaffar';return (localStorage.getItem('sahatiMemberId')||'').toLowerCase();}catch(e){return '';}}function poll(){var me=identity();if(!me)return;fetch(FB+'?x='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(d){if(!d)return;for(var k in d){var v=d[k];if(!v||!v.id||String(v.id).indexOf('invite')!==0)continue;if(v.fromId===me)continue;if(Date.now()-(v.ts||0)>300000)continue;try{if(sessionStorage.getItem('dismissedInvite')===v.id)continue;}catch(e){}var m=String(v.id).slice(6).match(/^(.*?)(visual|audio)(\d+)/);if(!m)continue;var target=m[1],mine=target===me.replace(/-/g,'')||me.replace(/-/g,'').indexOf(target)>=0||target.indexOf(me.replace(/-/g,''))>=0||(target==='ehab'&&/ehab|ihab/.test(me))||(location.hash==='#invite-test-ihab'&&target==='live88guest');if(!mine)continue;if(document.getElementById('global-invite-bar'))return;var bar=document.createElement('div');bar.id='global-invite-bar';bar.style.cssText='position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#c0392b;color:#fff;padding:14px;text-align:center;font-weight:700;font-size:16px';bar.innerHTML='📺 جاك دعوة بث مباشر من '+(v.from||'المضيف')+' <button id="gi-accept" style="background:#fff;color:#c0392b;border:0;border-radius:8px;padding:8px 14px;font-weight:700;margin:0 6px">قبول</button><button id="gi-reject" style="background:transparent;color:#fff;border:1px solid #fff;border-radius:8px;padding:8px 14px">رفض</button>';document.body.appendChild(bar);document.getElementById('gi-reject').onclick=function(){try{sessionStorage.setItem('dismissedInvite',v.id);}catch(e){}bar.remove();};document.getElementById('gi-accept').onclick=function(){try{sessionStorage.setItem('dismissedInvite',v.id);sessionStorage.setItem('liveGuestAccept','1');localStorage.setItem('liveChosenShape',m[3]);}catch(e){}location.href='sahati.html#view-live';};return;}}).catch(function(){});}setInterval(poll,1500);poll();})();

/* live212-my-page-members-only: «صفحتي» بالقائمة للعضو فقط وتأخذه لصفحته هو؛ الزائر من برا لا يراها أصلاً */
(function(){
function isMember212(){
  try{
    var n=(localStorage.getItem('sahatiName')||localStorage.getItem('arenaName')||localStorage.getItem('sahatiMember')||'').trim();
    var id=(localStorage.getItem('sahatiMemberId')||'').trim();
    return !!(n||id);
  }catch(e){return false;}
}
function apply212(){
  if(isMember212())return;
  document.querySelectorAll('nav a, header a, .nav-links a, #my-page-link').forEach(function(a){
    var t=String(a.textContent||'').trim();
    if(a.id==='my-page-link'||t==='صفحتي'||t==='👤 صفحتي'||t==='⭐ صفحتي')a.remove();
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply212);else apply212();
[300,900,1800,3500].forEach(function(ms){setTimeout(apply212,ms);});
})();

/* live212-nav-members: بعد «من نحن» يأتي «الأعضاء» للكل، وتحت منها «صفحتي» للعضو فقط */
(function(){
function applyNav212(){
  document.querySelectorAll('.nav-links, nav').forEach(function(nav){
    var about=null,members=null,mine=null;
    nav.querySelectorAll('a').forEach(function(a){
      var t=String(a.textContent||'').trim();
      if(!about&&/about\.html/.test(a.getAttribute('href')||''))about=a;
      if(!members&&t==='الأعضاء'&&/member\.html/.test(a.getAttribute('href')||''))members=a;
      if(!mine&&(t==='صفحتي'||t==='👤 صفحتي'||a.id==='my-page-link'))mine=a;
    });
    if(!about)return;
    if(!members){
      members=document.createElement('a');members.href='member.html';members.textContent='الأعضاء';
      if(about.className)members.className=about.className.replace('active','').trim();
    }
    if(about.nextSibling!==members)about.parentNode.insertBefore(members,about.nextSibling);
    /* live223-share-before-my-page: «مشاركة الموقع» بالنهاية قبل «صفحتي»
       (محمد 26 كانون الأول 19:03) — بعد «الأعضاء» للزائر، وقبل «صفحتي» للعضو. */
    var share223=nav.querySelector('[data-share-site222]');
    if(share223&&members.nextSibling!==share223)members.parentNode.insertBefore(share223,members.nextSibling);
    var anchor223=share223||members;
    if(mine&&anchor223.nextSibling!==mine)anchor223.parentNode.insertBefore(mine,anchor223.nextSibling);
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',applyNav212);else applyNav212();
[300,900,1800,3500].forEach(function(ms){setTimeout(applyNav212,ms);});
})();

/* live230-menu-fixes: لقطة هاتف محمد بالروسية 27 كانون الأول 03:31 CET:
   مسلسل الأطفال مترجم بكل اللغات، «الأعضاء» مرة واحدة ثم مشاركة الموقع
   ثم صفحتي للعضو، زر التبرع كامل الكلمة بكل اللغات، دائرة موسيقى واحدة. */
(function () {
  var SERIES = {
    ar: "مسلسل الأطفال بدء التكوين",
    en: "Children's series: The Beginning of Creation",
    it: "Serie per bambini: L’inizio della creazione",
    ru: "Детский сериал: Начало творения",
    he: "סדרת ילדים: תחילת הבריאה",
    de: "Kinderserie: Der Beginn der Schöpfung",
    fr: "Série pour enfants : Le commencement de la création",
    uk: "Дитячий серіал: Початок творіння"
  };
  function lang() {
    var L = "ar";
    try { L = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang") || document.documentElement.lang || "ar"; } catch (e) {}
    L = String(L).slice(0, 2).toLowerCase();
    return SERIES[L] ? L : "ar";
  }
  function donateCss() {
    if (document.getElementById("donate230-css")) return;
    var st = document.createElement("style"); st.id = "donate230-css";
    st.textContent =
      ".top-donate{width:auto!important;min-width:7rem;max-width:none;padding-inline:.9rem;" +
      "font-size:.85rem;white-space:nowrap;overflow:visible;text-overflow:clip}" +
      "@media(max-width:560px){.top-donate{font-size:.78rem;padding-inline:.7rem;min-width:6.2rem}}";
    (document.head || document.documentElement).appendChild(st);
  }
  function fix() {
    donateCss();
    var L = lang();
    document.querySelectorAll('a[href="bada-al-takwin.html"]').forEach(function (a) {
      if (a.closest(".nav-links,nav") && a.textContent.trim() !== SERIES[L]) a.textContent = SERIES[L];
    });
    document.querySelectorAll(".nav-links").forEach(function (nav) {
      var members = null;
      nav.querySelectorAll('a[href="member.html"]').forEach(function (a) {
        if (!members) members = a; else a.remove();
      });
      ["sahati.html"].forEach(function (h) {
        var seen = false;
        nav.querySelectorAll('a[href="' + h + '"]').forEach(function (a) {
          if (!seen) seen = true; else a.remove();
        });
      });
      var seenDonate = false;
      nav.querySelectorAll('a[href*="paypal.com/ncp"]').forEach(function (a) {
        if (!seenDonate) seenDonate = true; else a.remove();
      });
      if (!members) return;
      var share = nav.querySelector("[data-share-site222]");
      var mine = nav.querySelector('#my-page-link, a[href="sahati.html"]');
      if (share && members.nextSibling !== share) members.parentNode.insertBefore(share, members.nextSibling);
      if (mine && share && share.nextSibling !== mine) share.parentNode.insertBefore(mine, share.nextSibling);
      else if (mine && !share && members.nextSibling !== mine) members.parentNode.insertBefore(mine, members.nextSibling);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix);
  else fix();
  [300, 900, 1800, 3500, 6000].forEach(function (ms) { setTimeout(fix, ms); });
})();

/* live231-refresh-gap live231-donate-big: أيقونة التحديث كانت ملزوقة
   بالكلمة (لقطة صفحتي بالإيطالية Aggiorna، محمد 27 كانون الأول
   03:33 CET) فمسافة جميلة بين الأيقونة والكلمة بكل اللغات؛ وزر
   «تبرع» فوق أكبر وأوضح بكل اللغات دون كسر الشريط العلوي (03:46 CET). */
(function () {
  function css231() {
    if (document.getElementById("live231-css")) return;
    var st = document.createElement("style"); st.id = "live231-css";
    st.textContent =
      "#sahati-refresh{display:inline-flex!important;align-items:center;gap:.55rem!important}" +
      "#sahati-refresh .refresh-icon231{font-size:1.05em;line-height:1;flex:none}" +
      ".refresh-wrap{display:inline-flex;align-items:center;gap:.45rem;margin-top:.55rem}" +
      ".top-donate{font-size:1.05rem!important;font-weight:900!important;" +
      "padding:.32rem 1.15rem!important;min-height:2.5rem;height:auto!important;" +
      "border:3px solid #d4af37!important;box-shadow:0 3px 12px rgba(0,0,0,.3);" +
      "display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box}" +
      "@media(max-width:560px){.top-donate{font-size:1rem!important;padding:.3rem 1rem!important;min-height:2.45rem}}";
    (document.head || document.documentElement).appendChild(st);
  }
  function fix231() {
    css231();
    document.querySelectorAll("#sahati-refresh").forEach(function (b) {
      if (b.querySelector(".refresh-icon231")) return;
      var t = b.textContent.trim();
      var m = t.match(/^(\S+)\s+(.+)$/);
      if (!m) return;
      b.textContent = "";
      var i = document.createElement("span"); i.className = "refresh-icon231";
      i.setAttribute("aria-hidden", "true"); i.textContent = m[1];
      var w = document.createElement("span"); w.className = "refresh-word231";
      w.textContent = m[2];
      b.appendChild(i); b.appendChild(w);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix231);
  else fix231();
  [300, 900, 1800, 3500, 6000].forEach(function (ms) { setTimeout(fix231, ms); });
})();

/* live232-donate-refresh-size: محمد 27 كانون الأول 04:06 CET — زر
   «تبرع» صار ضخماً ويغطي اسم «محمد فادي الحفار» فوق. أيقونة التبرع
   قد أيقونة التحديث بالضبط، نفس المقاس لا أكبر ولا مختلف، بكل
   اللغات والوضعين النهاري والليلي، ولا تغطي الاسم ولا الشريط. */
(function () {
  function css232() {
    if (document.getElementById("live232-css")) return;
    var st = document.createElement("style"); st.id = "live232-css";
    st.textContent =
      ".topbar .top-donate{box-sizing:border-box!important;display:inline-flex!important;" +
      "align-items:center!important;justify-content:center!important;padding:0!important;" +
      "font-size:.95rem!important;font-weight:800!important;line-height:1!important;" +
      "border-width:2px!important;box-shadow:none!important;min-height:0!important;" +
      "height:2.1rem!important;width:5.4rem!important;flex:0 1 5.4rem!important;min-width:0!important;max-width:5.4rem!important;position:static!important;" +
      "align-self:center!important;white-space:nowrap!important;overflow:hidden!important}" +
      "@media(max-width:480px){.topbar .top-donate{width:4.5rem!important;flex-basis:4.5rem!important;max-width:4.5rem!important}}" +
      "@media(max-width:360px){.topbar .top-donate{width:4.1rem!important;flex-basis:4.1rem!important;max-width:4.1rem!important}}";
    (document.head || document.documentElement).appendChild(st);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", css232);
  else css232();
  [300, 900, 1800].forEach(function (ms) { setTimeout(css232, ms); });
})();

/* live233-brand-fit + live233-donate-refresh-equal: محمد 27 كانون
   الأول 05:14-05:16 CET — عنوان المنهج بالروسية طويل وينزل فوق
   دوائر الأيقونات بالرأس، والتبرع بكل اللغات أكبر من أيقونة
   التحديث تحته وبنفس المقاس الشكل أحلى. العنوان يصغر خطه ويلتف
   ضمن عموده باللغات الطويلة فلا يغطي الدوائر، والتبرع والتحديث
   بنفس المقاس حرفياً بكل اللغات السبع والوضعين. */
(function () {
  function css233() {
    if (document.getElementById("live233-css")) return;
    var st = document.createElement("style"); st.id = "live233-css";
    st.textContent =
      ".topbar .brand-text{min-width:0!important;max-width:100%!important;overflow:hidden!important}" +
      ".topbar .brand-name,.topbar .brand-sub{white-space:normal!important;overflow-wrap:break-word!important;text-wrap:balance}" +
      "@media(max-width:600px){.topbar .brand .brand-name{font-size:clamp(.78rem,3.4vw,1rem)!important;line-height:1.3!important}" +
      ".topbar .brand .brand-sub{font-size:clamp(.58rem,2.5vw,.78rem)!important;line-height:1.3!important}}" +
      ".topbar .top-donate,.topbar .refresh-wrap{box-sizing:border-box!important;width:5.4rem!important;flex:0 1 5.4rem!important;max-width:5.4rem!important}" +
      ".topbar .top-donate,.topbar .refresh-btn{height:2.1rem!important;min-height:2.1rem!important;max-height:2.1rem!important}" +
      ".topbar .refresh-btn{width:100%!important}" +
      "@media(max-width:480px){.topbar .top-donate,.topbar .refresh-wrap{width:4.5rem!important;flex-basis:4.5rem!important;max-width:4.5rem!important}}" +
      "@media(max-width:360px){.topbar .top-donate,.topbar .refresh-wrap{width:4.1rem!important;flex-basis:4.1rem!important;max-width:4.1rem!important}}";
    (document.head || document.documentElement).appendChild(st);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", css233);
  else css233();
  [300, 900, 1800].forEach(function (ms) { setTimeout(css233, ms); });
})();

/* live235-ru-fit: محمد 27 كانون الأول 06:15-06:17 CET — بكل اللغات
   المقاييس ممتازة إلا الروسية: كلام العنوان لازق بالأيقونات،
   وأيقونة التحديث لازقة بكلمة القائمة بالروسية بصفحتي. خط العنوان
   الروسي أصغر وعموده أضيق بمسافة عن الدوائر، وزر التحديث بصفحتي
   أصغر وأبعد عن كلمة القائمة. */
(function () {
  function css235() {
    if (document.getElementById("live235-css")) return;
    var st = document.createElement("style"); st.id = "live235-css";
    st.textContent =
      "html[lang=ru] .topbar{gap:.7rem!important}" +
      "html[lang=ru] .topbar .brand{flex:1 1 auto!important;min-width:0!important}" +
      "html[lang=ru] .topbar .brand-text{max-width:calc(100vw - 190px)!important;padding-inline-end:.6rem!important}" +
      "@media(max-width:600px){html[lang=ru] .topbar .brand .brand-name{font-size:clamp(.68rem,2.9vw,.88rem)!important;line-height:1.25!important}" +
      "html[lang=ru] .topbar .brand .brand-sub{font-size:clamp(.52rem,2.2vw,.68rem)!important;line-height:1.25!important}}" +
      "html[lang=ru] #sahati-inline-menu>button{padding-left:132px!important;padding-right:132px!important}" +
      "html[lang=ru] #sahati-inline-menu>#sahati-refresh{left:10px!important;font-size:13px!important;padding:6px 10px!important;max-width:112px!important;white-space:normal!important;text-align:center!important}" +
      /* live235-actions-fit: أيقونات انشر مقال/فيديو/بث داخل حدودها بكل اللغات (06:35) */
      /* live243-no-shake: تثبيت التمرير فلا تقفز الصفحة كلما وصل
         محتوى فوق موضع القراءة، وشريط تمرير ثابت العرض */
      "html,body{overflow-anchor:none!important}" +
      "html{scrollbar-gutter:stable}" +
      ".live224-actions>*{min-width:0!important;max-width:100%!important;overflow:hidden!important}" +
      ".live224-actions .profile-btn{white-space:normal!important;overflow-wrap:anywhere!important}" +
      ".live224-actions .tr229-lb{font-size:clamp(.76rem,3.3vw,.95rem)!important;overflow-wrap:anywhere!important;text-align:center!important}" +
      /* live235-brand-raise: محمد 06:59 CET «المنهج الكوني القرآني»
         ملتصق بالأيقونات تحته؛ كلمة القرآني تصعد سطراً فوق مع بقية
         العنوان بسطر واحد، ومسافة واضحة قبل صف الأيقونات بكل اللغات */
      ".topbar{row-gap:.6rem!important}" +
      ".topbar .brand-text{margin-bottom:.3rem!important}" +
      "@media(max-width:600px){.topbar .brand .brand-name{white-space:nowrap!important}" +
      ".topbar .brand .brand-sub{white-space:nowrap!important;font-size:clamp(.6rem,2.8vw,.8rem)!important}" +
      "html[lang=ru] .topbar .brand .brand-sub{white-space:normal!important}" +
      "html[lang=de] .topbar .brand .brand-sub,html[lang=fr] .topbar .brand .brand-sub,html[lang=it] .topbar .brand .brand-sub,html[lang=en] .topbar .brand .brand-sub{font-size:clamp(.52rem,2.4vw,.72rem)!important}}";
    (document.head || document.documentElement).appendChild(st);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", css235);
  else css235();
  [300, 900, 1800].forEach(function (ms) { setTimeout(css235, ms); });
})();

/* live237-menu-order + live237-brand-donate-fit: محمد 27 كانون الأول
   07:45-07:47 CET — «مشاركة الموقع» مرتين بالقائمة الإنجليزية و
   «الأعضاء» عربي بينهما، واسمه داخل تحت Donate. القائمة: الأعضاء
   ثم مشاركة الموقع مرة واحدة ثم صفحتي، بكل اللغات السبع؛ والاسم
   كاملاً ظاهر بلا تغطية، والتبرع بمقاس التحديث حرفياً. */
(function () {
  var LBL237 = {
    ar: ["الأعضاء", "🔗 مشاركة الموقع", "صفحتي"],
    en: ["Members", "🔗 Share the site", "My Page"],
    it: ["Membri", "🔗 Condividi il sito", "La mia pagina"],
    ru: ["Участники", "🔗 Поделиться сайтом", "Моя страница"],
    he: ["חברים", "🔗 שתף את האתר", "הדף שלי"],
    de: ["Mitglieder", "🔗 Website teilen", "Meine Seite"],
    fr: ["Membres", "🔗 Partager le site", "Ma page"],
    uk: ["Учасники", "🔗 Поділитися сайтом", "Моя сторінка"]
  };
  function lang237() {
    var L = "ar";
    try { L = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang") || document.documentElement.lang || "ar"; } catch (e) {}
    L = String(L).slice(0, 2).toLowerCase();
    return LBL237[L] ? L : "ar";
  }
  function css237() {
    if (document.getElementById("live237-css")) return;
    var st = document.createElement("style"); st.id = "live237-css";
    st.textContent =
      /* الاسم كاملاً بلا تغطية: يلتف ضمن عموده ولا يدخل تحت التبرع */
      ".topbar .brand>div{padding-inline-start:3.4rem!important;padding-inline-end:5.4rem!important;box-sizing:border-box!important;min-width:0!important}" +
      ".topbar .brand .brand-name{white-space:normal!important;overflow-wrap:break-word!important;text-wrap:balance;font-size:clamp(.8rem,4vw,1.05rem)!important;line-height:1.3!important}" +
      ".topbar .brand .brand-sub{white-space:normal!important;overflow-wrap:break-word!important;text-wrap:balance}" +
      /* التبرع بمقاس التحديث حرفياً بكل اللغات */
      ".topbar .top-donate,.topbar .refresh-wrap{box-sizing:border-box!important;width:5.4rem!important;flex:0 0 5.4rem!important;max-width:5.4rem!important;min-width:0!important}" +
      ".topbar .top-donate,.topbar .refresh-btn{box-sizing:border-box!important;height:2.1rem!important;min-height:2.1rem!important;max-height:2.1rem!important}" +
      ".topbar .refresh-btn{width:100%!important}" +
      ".topbar .top-donate{font-size:.82rem!important;padding:0 .2rem!important;white-space:nowrap!important;overflow:hidden!important}" +
      "html[lang=ru] .topbar .top-donate{font-size:.52rem!important;letter-spacing:-.03em!important}" +
      "html[lang=fr] .topbar .top-donate{font-size:.56rem!important;letter-spacing:-.02em!important}" +
      "@media(max-width:480px){.topbar .top-donate,.topbar .refresh-wrap{width:4.5rem!important;flex-basis:4.5rem!important;max-width:4.5rem!important}" +
      ".topbar .brand>div{padding-inline-end:5rem!important}}" +
      "@media(max-width:360px){.topbar .top-donate,.topbar .refresh-wrap{width:4.1rem!important;flex-basis:4.1rem!important;max-width:4.1rem!important}" +
      ".topbar .brand>div{padding-inline-start:3rem!important;padding-inline-end:4.6rem!important}}";
    (document.head || document.documentElement).appendChild(st);
  }
  function fix237() {
    css237();
    var L = lang237(), t = LBL237[L];
    document.querySelectorAll(".nav-links").forEach(function (nav) {
      /* مشاركة الموقع مرة واحدة: نحذف أي بند زائد */
      var shares = nav.querySelectorAll("[data-share-site222], .share-menu-item");
      var share = null;
      shares.forEach(function (a) {
        if (!share && a.hasAttribute("data-share-site222")) share = a;
        else if (a !== share) a.remove();
      });
      if (!share && shares.length) share = shares[0];
      var members = null, mine = null;
      nav.querySelectorAll('a[href="member.html"]').forEach(function (a) {
        if (!members) members = a; else a.remove();
      });
      nav.querySelectorAll('#my-page-link, a[href="sahati.html"]').forEach(function (a) {
        if (!mine) mine = a; else if (a.id === "my-page-link") a.remove();
      });
      if (members && members.textContent.trim() !== t[0]) members.textContent = t[0];
      if (share) {
        var sp = share.querySelector("span");
        if (sp) { if (sp.textContent.trim() !== t[1].replace("🔗 ", "")) sp.textContent = t[1].replace("🔗 ", ""); }
        else if (share.textContent.trim() !== t[1]) share.textContent = t[1];
      }
      if (mine && !/⭐|👤/.test(mine.textContent) && mine.textContent.trim() !== t[2]) mine.textContent = t[2];
      /* الترتيب: الأعضاء ثم مشاركة الموقع ثم صفحتي */
      if (members && share && members.nextSibling !== share) members.parentNode.insertBefore(share, members.nextSibling);
      var anchor = share || members;
      if (mine && anchor && anchor.nextSibling !== mine) anchor.parentNode.insertBefore(mine, anchor.nextSibling);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix237);
  else fix237();
  [300, 900, 1800, 3500, 6000].forEach(function (ms) { setTimeout(fix237, ms); });
})();

/* live242-opening-menu: محمد 27 كانون الأول 09:14-09:15 CET —
   «افتتاح الموقع» بالقائمة الرئيسية بلغته الحالية، تفتح صفحة
   الافتتاح بنفس اللغة: حوّل الموقع روسي يلاقيها بالروسي
   ويفتحها روسي. */
(function () {
  var LBL242 = {
    ar: "🎆 افتتاح الموقع",
    en: "🎆 Website Opening",
    it: "🎆 Apertura del sito",
    ru: "🎆 Открытие сайта",
    he: "🎆 פתיחת האתר",
    de: "🎆 Website-Eröffnung",
    fr: "🎆 Ouverture du site",
    uk: "🎆 Відкриття сайту"
  };
  function lang242() {
    var L = "ar";
    try { L = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang") || document.documentElement.lang || "ar"; } catch (e) {}
    L = String(L).slice(0, 2).toLowerCase();
    return LBL242[L] ? L : "ar";
  }
  function fix242() {
    if (/opening(-[a-z]{2})?\.html$/.test(location.pathname)) return;
    var L = lang242();
    document.querySelectorAll(".nav-links").forEach(function (nav) {
      var a = nav.querySelector("[data-opening242]");
      if (!a) {
        a = document.createElement("a");
        a.setAttribute("data-opening242", "1");
        nav.appendChild(a);
      }
      var href = "opening-" + L + ".html"; /* live275-opening-lang-link */
      if (a.getAttribute("href") !== href) a.setAttribute("href", href);
      if (a.textContent.trim() !== LBL242[L]) a.textContent = LBL242[L];
      /* بعد مشاركة الموقع وقبل صفحتي إن وجدتا */
      var share = nav.querySelector("[data-share-site222]");
      var mine = nav.querySelector('#my-page-link, a[href="sahati.html"]');
      if (mine && a.nextSibling !== mine) nav.insertBefore(a, mine);
      else if (!mine && share && share.nextSibling !== a) nav.insertBefore(a, share.nextSibling);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix242);
  else fix242();
  [300, 900, 1800, 3500, 6000, 8000].forEach(function (ms) { setTimeout(fix242, ms); });
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest(".lang-btn")) {
      [100, 600, 1500].forEach(function (ms) { setTimeout(fix242, ms); });
    }
  });
})();

/* live246-header-name-one-line: محمد 27 كانون الأول 10:51 CET —
   الاسم صار عموداً كلمة فوق كلمة بالنص والمنهج تحته عموداً
   والأيقونات تزاحمت مع التحديث والقائمة. السبب حشوة قديمة
   (.brand>div) ضغطت عمود النص. التصحيح: الاسم بسطر واحد
   متوسط بالنص والمنهج بسطر واحد تحته (تصغير تلقائي للخط
   حتى يسع السطر بكل لغة)، والصف الثاني قائمة وأيقونات
   وتحديث بلا تزاحم، والتبرع فوق يساراً والتحديث تحته
   والقائمة يميناً تحت القرآن كما ذكّر محمد. مقاسات بالبكسل
   حتى لا يكبّرها خط الهاتف. بكل اللغات السبع والنهار والليل. */
(function () {
  function fit246(el, base) {
    if (!el) return;
    var size = base;
    el.style.setProperty("font-size", size + "px", "important");
    while (size > 8 && el.scrollWidth > el.clientWidth + 1) {
      size -= 0.5;
      el.style.setProperty("font-size", size + "px", "important");
    }
  }
  function css246() {
    if (!document.getElementById("live246-css")) {
      var st = document.createElement("style"); st.id = "live246-css";
      st.textContent =
        "@media(max-width:900px){" +
        "header{padding-inline:6px!important}" +
        ".topbar{display:grid!important;grid-template-columns:72px minmax(0,1fr) 72px!important;grid-template-rows:auto auto!important;row-gap:7px!important;column-gap:4px!important;align-items:center!important;max-width:100%!important}" +
        ".topbar .brand{display:contents!important}" +
        ".topbar .brand-icon{grid-column:1!important;grid-row:1!important;position:static!important;transform:none!important;justify-self:center!important;align-self:center!important}" +
        ".topbar .brand-icon svg{max-width:52px!important;height:auto!important}" +
        ".topbar .brand>div.brand-text{grid-column:2!important;grid-row:1!important;width:100%!important;max-width:none!important;justify-self:stretch!important;text-align:center!important;min-width:0!important;padding:0!important;margin:0!important;overflow:hidden!important}" +
        "html[lang] .topbar .brand .brand-name,html[lang] .topbar .brand .brand-sub{text-align:center!important;white-space:nowrap!important;overflow:hidden!important;overflow-wrap:normal!important;text-wrap:nowrap!important;padding:0!important;margin:0!important;line-height:1.35!important}" +
        ".topbar .brand .brand-name{font-size:16px!important}" +
        ".topbar .brand .brand-sub{font-size:12.5px!important}" +
        ".topbar .top-donate{grid-column:3!important;grid-row:1!important;box-sizing:border-box!important;position:static!important;width:72px!important;min-width:72px!important;max-width:72px!important;height:34px!important;min-height:34px!important;max-height:34px!important;font-size:12.5px!important;padding:0!important;white-space:nowrap!important;align-self:center!important;justify-self:center!important}" +
        ".topbar .menu-pill{grid-column:1!important;grid-row:2!important;box-sizing:border-box!important;width:72px!important;min-width:72px!important;max-width:72px!important;height:34px!important;min-height:34px!important;max-height:34px!important;font-size:13.5px!important;padding:0!important;white-space:nowrap!important;align-self:center!important;justify-self:center!important}" +
        ".topbar .top-icons{grid-column:2!important;grid-row:2!important;justify-content:center!important;flex-wrap:nowrap!important;gap:3px!important;margin-inline:0!important;min-width:0!important;align-self:center!important}" +
        ".topbar .top-icons .top-icon,.topbar .top-icons summary.top-icon,.topbar .top-icons .lang-menu-btn{box-sizing:border-box!important;width:31px!important;height:31px!important;flex:0 0 31px!important;font-size:15px!important}" +
        ".topbar .refresh-wrap{grid-column:3!important;grid-row:2!important;width:72px!important;min-width:72px!important;max-width:72px!important;margin-inline-start:0!important;align-self:center!important;justify-self:center!important}" +
        ".topbar .refresh-btn{box-sizing:border-box!important;width:100%!important;height:34px!important;min-height:34px!important;max-height:34px!important}" +
        ".topbar .refresh-label{display:none!important}" +
        "}" +
        "@media(max-width:380px){.topbar .top-icons{gap:2px!important}.topbar .top-icons .top-icon,.topbar .top-icons summary.top-icon,.topbar .top-icons .lang-menu-btn{width:27px!important;height:27px!important;flex:0 0 27px!important;font-size:13px!important}}" +
        "@media(max-width:340px){.topbar .top-icons .top-icon,.topbar .top-icons summary.top-icon,.topbar .top-icons .lang-menu-btn{width:24px!important;height:24px!important;flex:0 0 24px!important;font-size:12px!important}}";
      (document.head || document.documentElement).appendChild(st);
    }
    var topbar = document.querySelector(".topbar");
    if (!topbar) return;
    [".top-donate", ".refresh-wrap", ".menu-pill"].forEach(function (sel) {
      var el = topbar.querySelector(sel);
      if (el && el.parentNode !== topbar) topbar.appendChild(el);
    });
    fit246(topbar.querySelector(".brand-name"), 16);
    fit246(topbar.querySelector(".brand-sub"), 12.5);
    var bt = topbar.querySelector(".brand-text");
    if (bt && !bt.__fit246) {
      bt.__fit246 = 1;
      var t = null;
      new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(function () {
          fit246(topbar.querySelector(".brand-name"), 16);
          fit246(topbar.querySelector(".brand-sub"), 12.5);
        }, 60);
      }).observe(bt, { characterData: true, childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", css246);
  else css246();
  [300, 900, 1800, 3500].forEach(function (ms) { setTimeout(css246, ms); });
  window.addEventListener("resize", css246);
})();

/* live248-icons-one-level: محمد 27 كانون الأول 11:13 CET —
   الأيقونات المدورة مو متساوية المستوى طالعة ونازلة، وفيه
   مسافة صغيرة بين القائمة والتحديث نكبّر الأيقونات شوي
   مستفيدين منها، وعلامة الموسيقى داخل أيقونتها صغيرة كتير
   نكبّرها ونعرّضها أوضح. الأيقونات الخمس بمستوى واحد تماماً
   (صف مرن محاذاة وسط، بلا هوامش ولا خط أساس) وأكبر شوي
   (31 إلى 36px)، وعلامة ♪ أكبر وأعرض وأثقل. بلا تغيير شكل
   الترويسة المعتمد، بكل اللغات السبع والنهار والليل. */
(function () {
  function css248() {
    if (!document.getElementById("live248-css")) {
      var st = document.createElement("style"); st.id = "live248-css";
      st.textContent =
        "@media(max-width:900px){" +
        ".topbar .top-icons{display:flex!important;align-items:center!important;justify-content:center!important;flex-wrap:nowrap!important;gap:5px!important;line-height:1!important}" +
        ".topbar .top-icons>*{margin:0!important;padding:0!important;vertical-align:middle!important;align-self:center!important}" +
        ".topbar .top-icons .lang-menu{display:flex!important;align-items:center!important;height:36px!important}" +
        ".topbar .top-icons .top-icon,.topbar .top-icons summary.top-icon,.topbar .top-icons .lang-menu-btn{box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;width:36px!important;height:36px!important;min-width:36px!important;min-height:36px!important;flex:0 0 36px!important;font-size:17px!important;line-height:1!important;margin:0!important;padding:0!important}" +
        ".topbar .top-icons .music229-circle{font-size:25px!important;font-weight:700!important}" +
        ".topbar .top-icons .music229-circle .note248{display:inline-block!important;transform:scale(1.35,1.15)!important;line-height:1!important}" +
        "}" +
        "@media(max-width:380px){.topbar .top-icons{gap:4px!important}.topbar .top-icons .lang-menu{height:32px!important}.topbar .top-icons .top-icon,.topbar .top-icons summary.top-icon,.topbar .top-icons .lang-menu-btn{width:32px!important;height:32px!important;min-width:32px!important;min-height:32px!important;flex:0 0 32px!important;font-size:15px!important}.topbar .top-icons .music229-circle{font-size:22px!important}}" +
        "@media(max-width:340px){.topbar .top-icons{gap:3px!important}.topbar .top-icons .lang-menu{height:28px!important}.topbar .top-icons .top-icon,.topbar .top-icons summary.top-icon,.topbar .top-icons .lang-menu-btn{width:28px!important;height:28px!important;min-width:28px!important;min-height:28px!important;flex:0 0 28px!important;font-size:13px!important}.topbar .top-icons .music229-circle{font-size:20px!important}}";
      (document.head || document.documentElement).appendChild(st);
    }
    var note = document.querySelector(".topbar .music229-circle");
    if (note && !note.querySelector(".note248")) {
      note.innerHTML = '<span class="note248" aria-hidden="true">♪</span>';
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", css248);
  else css248();
  [300, 900, 1800, 3500].forEach(function (ms) { setTimeout(css248, ms); });
  window.addEventListener("resize", css248);
})();

/* live258-menu-refresh-fit: محمد بصور هاتفه 27 كانون الأول 23:34 CET —
   بصفحتي بالإيطالي زر التحديث Aggiorna داخل مع كلمة Menu فوق
   ومتداخلان. زر التحديث مطلق على اليسار ويتمدد بنصه الطويل فوق
   كلمة القائمة الوسطى، وكان الإصلاح للروسية وحدها. الآن بكل
   اللغات الثماني: مسافة محجوزة للقائمة من الطرفين وزر التحديث
   أصغر وبحد أقصى لعرضه فلا يصل لكلمة القائمة، بلا كسر شكل
   الترويسة المعتمد ولا الأيقونات بمكانها. */
(function () {
  function css258() {
    /* زر التحديث تُضبط مواضعه inline من سكربت قديم كل نصف ثانية،
       فتُعاد كتابتها هنا: بالنص تماماً وأصغر شوي */
    var r258 = document.getElementById("sahati-refresh");
    if (r258 && r258.parentNode && r258.parentNode.id === "sahati-inline-menu") {
      var apply258 = function () {
        var btn258 = document.querySelector("#sahati-inline-menu>button");
        var op258 = r258.offsetParent;
        if (!btn258 || !op258) return;
        var top258 = Math.round(btn258.getBoundingClientRect().top - op258.getBoundingClientRect().top + btn258.getBoundingClientRect().height / 2) + "px";
        var left258 = Math.round(btn258.getBoundingClientRect().left - op258.getBoundingClientRect().left + 10) + "px";
        var want258 = [["left",left258],["top",top258],["transform","translateY(-50%)"],
          ["height","38px"],["min-height","38px"],["max-height","38px"],
          ["max-width","126px"],["font-size","12.5px"],["padding","5px 10px"]];
        want258.forEach(function (kv) {
          if (r258.style.getPropertyValue(kv[0]) !== kv[1])
            r258.style.setProperty(kv[0], kv[1], "important");
        });
      };
      apply258();
      if (!r258.dataset.obs258) {
        r258.dataset.obs258 = "1";
        new MutationObserver(apply258).observe(r258, { attributes: true, attributeFilter: ["style"] });
      }
    }
    if (document.getElementById("live258-css")) return;
    var st = document.createElement("style"); st.id = "live258-css";
    st.textContent =
      "#sahati-inline-menu>button{padding-left:142px!important;padding-right:142px!important}" +
      "#sahati-inline-menu>#sahati-refresh{left:10px!important;top:50%!important;transform:translateY(-50%)!important;height:38px!important;min-height:38px!important;max-height:38px!important;max-width:126px!important;font-size:12.5px!important;padding:5px 10px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}" +
      "@media(max-width:480px){#sahati-inline-menu>button{padding-left:128px!important;padding-right:128px!important}" +
      "#sahati-inline-menu>#sahati-refresh{left:8px!important;max-width:116px!important;font-size:12px!important;padding:5px 8px!important}}" +
      "@media(max-width:380px){#sahati-inline-menu>button{padding-left:122px!important;padding-right:122px!important}" +
      "#sahati-inline-menu>#sahati-refresh{max-width:110px!important;font-size:12px!important}}" +
      ".topbar .menu-pill,.topbar .refresh-btn{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;min-width:0!important}";
    (document.head || document.documentElement).appendChild(st);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", css258);
  else css258();
  [300, 900, 1800, 3500].forEach(function (ms) { setTimeout(css258, ms); });
  setInterval(css258, 400);
})();

/* live271-menu-no-donate: إخفاء صندوق التبرع الكبير والقائمة مفتوحة */
(function(){function sync271(){try{var t=document.getElementById('nav-menu-toggle');document.body.classList.toggle('menu-open271',!!(t&&t.checked));}catch(e){}}
document.addEventListener('change',function(e){if(e.target&&e.target.id==='nav-menu-toggle')sync271();});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sync271);else sync271();})();

/* live276-menu-i18n: لقطة هاتف محمد بالأوكرانية 28 كانون الأول 17:05 CET —
   «مسلسل الأطفال بدء التكوين» عربي بالقائمة لأن SERIES وLBL237 بلا uk
   فترجع للعربي، و«Статистика» أوكرانية أصلاً (نفس رسم الروسية) نثبّتها.
   فحص كل بنود القائمة باللغات الثماني: أي بند بلا ترجمة (دعاية الموقع،
   المقالات، المنهج الكوني، صفحتي، تبرع) يُترجم هنا برابطه، فلا عربي
   بقائمة غير عربية إلا القرآن نفسه. */
(function () {
  var M276 = {
    "index.html": {ar:"الرئيسية",en:"Home",it:"Home",ru:"Главная",he:"דף הבית",de:"🏠 Startseite",fr:"Accueil",uk:"Головна"},
    "search.html": {ar:"البحث",en:"Search",it:"Ricerca",ru:"Поиск",he:"חיפוש",de:"🔎 Wortsuche",fr:"Recherche",uk:"Пошук"},
    "jadwal.html": {ar:"جدول الأوامر الكونية (كن)",en:"Table of Cosmic Commands (Kun)",it:"Tabella dei Comandi Cosmici (Kun)",ru:"Таблица космических повелений (Кун)",he:"טבלת ציוויי ההתהוות (כּוּן)",de:"🗓️ Wurzeltafel",fr:"Tableau des commandements cosmiques (Kun)",uk:"Таблиця космічних велінь (Кун)"},
    "qasaid.html": {ar:"قصائد محمد فادي الحفار",en:"Poems of Mohammed Fadi Al-Haffar",it:"Poesie di Mohammed Fadi Al-Haffar",ru:"Стихи Мухаммеда Фади аль-Хаффара",he:"שירי מוחמד פאדי אל-חפאר",de:"✒️ Gedichte",fr:"Poèmes de Mohammed Fadi Al-Haffar",uk:"Вірші Мохаммеда Фаді Аль-Хаффара"},
    "videos.html": {ar:"فيديوهات محمد فادي",en:"Videos of Mohammed Fadi",it:"Video di Mohammed Fadi",ru:"Видео Мухаммеда Фади",he:"סרטוני מוחמד פאדי",de:"🎬 Videos",fr:"Vidéos de Mohammed Fadi",uk:"Відео Мохаммеда Фаді"},
    "researcher.html": {ar:"حول الباحث",en:"About the Researcher",it:"Il ricercatore",ru:"Об исследователе",he:"על החוקר",de:"👤 Der Forscher",fr:"À propos du chercheur",uk:"Про дослідника"},
    "about.html": {ar:"من نحن",en:"About Us",it:"Chi siamo",ru:"О нас",he:"עלינו",de:"ℹ️ Über die Methodik",fr:"À propos de nous",uk:"Про нас"},
    "donate.html": {ar:"تبرع",en:"Donate",it:"Dona",ru:"Пожертвовать",he:"תרומה",de:"💚 Spenden",fr:"Faire un don",uk:"Донат"},
    "bada-al-takwin.html": {ar:"مسلسل الأطفال بدء التكوين",en:"Children's series: The Beginning of Creation",it:"Serie per bambini: L’inizio della creazione",ru:"Детский сериал: Начало творения",he:"סדרת ילדים: תחילת הבריאה",de:"Kinderserie: Der Beginn der Schöpfung",fr:"Série pour enfants : Le commencement de la création",uk:"Дитячий серіал: Початок творіння"},
    "promo.html": {ar:"📣 دعاية الموقع",en:"📣 Site promo",it:"📣 Promo del sito",ru:"📣 Реклама сайта",he:"📣 קידום האתר",de:"📣 Website-Werbung",fr:"📣 Promo du site",uk:"📣 Реклама сайту"},
    "maqalat.html": {ar:"المقالات",en:"Articles by Mohammed Fadi Al-Haffar",it:"Articoli di Mohammed Fadi Al-Haffar",ru:"Статьи Мухаммеда Фади аль-Хаффара",he:"מאמרי מוחמד פאדי אל-חפאר",de:"Artikel von Mohammed Fadi Al-Haffar",fr:"Articles de Mohammed Fadi Al-Haffar",uk:"Статті Мохаммеда Фаді Аль-Хаффара"},
    "manhaj.html": {ar:"المنهج الكوني",en:"The Cosmic Methodology",it:"La metodologia cosmica",ru:"Космическая методология",he:"המתודולוגיה הקוסמית",de:"Die kosmische Methodik",fr:"La méthodologie cosmique",uk:"Космічна методологія"},
    "stats.html": {ar:"الإحصائيات",en:"Statistics",it:"Statistiche",ru:"Статистика",he:"סטטיסטיקה",de:"📊 Koranstatistik",fr:"Statistiques",uk:"Статистика"},
    "member.html": {ar:"الأعضاء",en:"Members",it:"Membri",ru:"Участники",he:"חברים",de:"Mitglieder",fr:"Membres",uk:"Учасники"},
    "sahati.html": {ar:"صفحتي",en:"My Page",it:"La mia pagina",ru:"Моя страница",he:"הדף שלי",de:"Meine Seite",fr:"Ma page",uk:"Моя сторінка"}
  };
  var SHARE276 = {ar:"مشاركة الموقع",en:"Share the site",it:"Condividi il sito",ru:"Поделиться сайтом",he:"שתף את האתר",de:"Website teilen",fr:"Partager le site",uk:"Поділитися сайтом"};
  function lang276() {
    var L = "ar";
    try { L = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang") || document.documentElement.lang || "ar"; } catch (e) {}
    L = String(L).slice(0, 2).toLowerCase();
    return SHARE276[L] ? L : "ar";
  }
  function fix276() {
    var L = lang276();
    document.querySelectorAll(".nav-links a, nav a").forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("?")[0].split("#")[0];
      var key = href.substring(href.lastIndexOf("/") + 1);
      if (a.hasAttribute("data-share-site222")) {
        var sp = a.querySelector("span");
        if (sp && sp.textContent.trim() !== SHARE276[L]) sp.textContent = SHARE276[L];
        return;
      }
      var dict = M276[key];
      if (!dict) return;
      /* صفحتي للعضو قد تحمل 👤/⭐ — نحافظ على الرمز ونترجم الكلمة */
      var icon = (a.textContent.match(/👤|⭐/) || [""])[0];
      var want = (icon && key === "sahati.html" ? icon + " " : "") + dict[L];
      if (a.textContent.trim() !== want) a.textContent = want;
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix276);
  else fix276();
  [300, 900, 1800, 3500, 6000].forEach(function (ms) { setTimeout(fix276, ms); });
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest(".lang-btn")) {
      [100, 600, 1500].forEach(function (ms) { setTimeout(fix276, ms); });
    }
  });
})();

/* live277-daytime-sync: body.night مرآة زر الوضع الليلي وحده */
(function () {
  function sync277() {
    if (document.body) document.body.classList.toggle("night", document.documentElement.classList.contains("dark"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sync277);
  else sync277();
  try { new MutationObserver(sync277).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] }); } catch (e) {}
})();

/* live284-back-preview: سلسلة رجوع خطوة خطوة — كل رجوع للصفحة اللي
   قبلها مباشرة، بلا قفز لبداية الموقع أبداً؛ الرئيسية فقط إن اختارها
   هو من القائمة الرئيسية. السلسلة محفوظة بالجلسة عبر الصفحات. */
(function () {
  if (window.__live284Chain) return; window.__live284Chain = true;
  function rel284() {
    var page = location.pathname.split('/').pop() || 'index.html';
    var q = location.search.replace(/([?&])back284=\d+&?/, '$1').replace(/[?&]$/, '');
    return page + q + location.hash;
  }
  function isHome284(u) { return /^index\.html(\?[^#]*)?(#.*)?$/.test(u || ''); }
  function load284() { try { return JSON.parse(sessionStorage.getItem('live284Chain') || '[]'); } catch (e) { return []; } }
  function save284(a) { try { sessionStorage.setItem('live284Chain', JSON.stringify(a.slice(-30))); } catch (e) {} window.__live284ChainList = a; }
  function record284() {
    var cur = rel284();
    if (isHome284(cur)) { save284([]); return; } /* اختار الرئيسية من القائمة: بداية جديدة */
    var a = load284();
    if (a[a.length - 1] !== cur) { a.push(cur); save284(a); } else window.__live284ChainList = a;
  }
  window.__live284Back = function () {
    var a = load284(), cur = rel284();
    while (a.length && (a[a.length - 1] === cur || isHome284(a[a.length - 1]))) a.pop();
    var prev = a[a.length - 1];
    save284(a);
    window.__live284WentTo = prev || '';
    if (prev) { location.href = prev; return true; }
    return false; /* أول السلسلة: يبقى مكانه، لا قفز للرئيسية */
  };
  /* أزرار الرجوع القديمة (صفحتي/فيديوهاتي) تمشي بالسلسلة نفسها */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#live174-back') : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    if (!window.__live284Back()) location.hash = 'view-profile';
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', record284);
  else record284();
  window.addEventListener('hashchange', record284);
})();

/* live290 daytime cream-green always on open, night dark-green no brown, animated left arrow enter button both sites */
(function(){try{var r=document.documentElement;r.classList.remove('dark');r.classList.add('light');r.setAttribute('data-theme','light');if(document.body)document.body.classList.remove('night');localStorage.setItem('theme','light');localStorage.setItem('themeDaytime290','1');}catch(e){}var css='html:not(.dark){color-scheme:light!important;background:#fff8e7!important}html:not(.dark) body{background:#fff8e7!important;color:#14261c!important}html:not(.dark) main,html:not(.dark) section,html:not(.dark) article{background-color:#fff8e7!important;background-image:none!important;color:#14261c!important;border-color:#2f7d5b!important}html:not(.dark) .card,html:not(.dark) [class*=card],html:not(.dark) [class*=panel],html:not(.dark) [class*=box]{background-color:#fffdf4!important;background-image:none!important;color:#14261c!important;border-color:#2f7d5b!important}html:not(.dark) h1,html:not(.dark) h2,html:not(.dark) h3,html:not(.dark) h4{color:#14532d!important}html:not(.dark) p,html:not(.dark) li{color:#24382c!important}html:not(.dark) header,html:not(.dark) nav,html:not(.dark) .topbar{background-color:#0b3d2e!important;background-image:none!important;color:#fff8e7!important;border-color:#2f7d5b!important}html:not(.dark) header a,html:not(.dark) nav a,html:not(.dark) header button{color:#fff8e7!important}html:not(.dark) #splash{background:linear-gradient(160deg,#fff8e7,#eef7ee 55%,#d9ecd9)!important;color:#0b4a34!important}html.dark{color-scheme:dark!important;background:#06281c!important}html.dark body{background:#06281c!important;color:#eaf7ee!important}html.dark main,html.dark section,html.dark article{background-color:#06281c!important;background-image:none!important;color:#eaf7ee!important;border-color:#2f7d5b!important}html.dark .card,html.dark [class*=card],html.dark [class*=panel],html.dark [class*=box]{background-color:#0a3527!important;background-image:none!important;color:#eaf7ee!important;border-color:#2f7d5b!important}html.dark h1,html.dark h2,html.dark h3,html.dark h4{color:#b7e4c7!important}html.dark p,html.dark li,html.dark span,html.dark div{color:#eaf7ee!important}html.dark a{color:#95d5b2!important}html.dark header,html.dark nav,html.dark .topbar{background-color:#04241c!important;background-image:none!important;color:#eaf7ee!important;border-color:#2f7d5b!important}html.dark #splash{background:linear-gradient(160deg,#06281c,#0a3527 60%,#0b3d2e)!important;color:#eaf7ee!important}html.dark input,html.dark textarea,html.dark select{background:#0a3527!important;color:#eaf7ee!important;border-color:#2f7d5b!important}.live290-arrow{display:inline-block;margin-inline-start:10px;font-weight:900;animation:live290Arrow 1s ease-in-out infinite}@keyframes live290Arrow{0%,100%{transform:translateX(0)}50%{transform:translateX(-9px)}}';function run290(){if(!document.getElementById('live290-style')){var s=document.createElement('style');s.id='live290-style';s.textContent=css;(document.head||document.documentElement).appendChild(s);}var els=document.querySelectorAll('#splash button,#splash a,button,a');for(var i=0;i<els.length;i++){if((els[i].textContent||'').indexOf('اذهب إلى الموقع')>-1&&!els[i].querySelector('.live290-arrow')){var a=document.createElement('span');a.className='live290-arrow';a.setAttribute('aria-hidden','true');a.textContent='\u2190';els[i].appendChild(a);}}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run290);else run290();[300,900,1800].forEach(function(ms){setTimeout(run290,ms);});try{if(localStorage.getItem('live290Purge')!=='1'){localStorage.setItem('live290Purge','1');if(window.caches&&caches.keys)caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k);}));}).then(function(){location.reload();});}}catch(e){}})();

/* live291 shrink header like methodology, white header, ticker below white header, both sites */
(function(){var css='html:not(.dark) header,html:not(.dark) .topbar{background:#fffdf4!important;background-image:none!important;color:#14532d!important;border-bottom:2px solid #2f7d5b!important;padding:6px 10px!important;min-height:0!important}html:not(.dark) header *,html:not(.dark) .topbar *{color:#14532d!important}html:not(.dark) header a,html:not(.dark) header button{background-color:transparent!important;border-color:#2f7d5b!important;padding:4px 8px!important;font-size:14px!important;line-height:1.3!important}header img{width:36px!important;height:36px!important;object-fit:cover!important}header h1,header h2{font-size:19px!important;margin:0!important;line-height:1.3!important}html:not(.dark) nav{background:#fff8e7!important;background-image:none!important;padding:4px 8px!important}html:not(.dark) nav a{color:#14532d!important;padding:4px 8px!important;font-size:14px!important}.roots-ticker{background:#0b3d2e!important;color:#fff8e7!important;border-color:#2f7d5b!important;padding:5px 10px!important;margin:0!important;font-size:14px!important}.roots-ticker *{color:#fff8e7!important}html.dark header,html.dark .topbar{background:#04241c!important;color:#eaf7ee!important;padding:6px 10px!important;min-height:0!important}html.dark header *,html.dark .topbar *{color:#eaf7ee!important}';function run291(){if(!document.getElementById('live291-style')){var s=document.createElement('style');s.id='live291-style';s.textContent=css;(document.head||document.documentElement).appendChild(s);}var t=document.querySelector('.roots-ticker');var h=document.querySelector('header');if(t&&h&&h.nextElementSibling!==t)h.insertAdjacentElement('afterend',t);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run291);else run291();[300,900,1800].forEach(function(ms){setTimeout(run291,ms);});})();

/* live292 no gold/brown borders, purge cache */
(function(){var css='button,a,.btn{border-color:#2f7d5b!important}.roots-ticker b,.roots-ticker span{color:#fff8e7!important}html:not(.dark) button,html:not(.dark) .btn{background-color:#14532d!important;color:#fff8e7!important}html:not(.dark) header button,html:not(.dark) header a{background-color:transparent!important;color:#14532d!important}';function r292(){if(!document.getElementById('live292-style')){var s=document.createElement('style');s.id='live292-style';s.textContent=css;(document.head||document.documentElement).appendChild(s);}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',r292);else r292();try{if(localStorage.getItem('live292Purge')!=='1'){localStorage.setItem('live292Purge','1');if(window.caches&&caches.keys)caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k);}));}).then(function(){location.reload();});}}catch(e){}})();
/* live293 restore full-width header, remove white frame, no icon overlap on 412px phones */
(function(){var css='header,.topbar{width:100%!important;max-width:none!important;margin:0!important;border-radius:0!important;box-sizing:border-box!important}'+'html:not(.dark) header,html:not(.dark) .topbar{background:linear-gradient(135deg,#0d3d2e,#145843)!important;color:#f4fff8!important;box-shadow:none!important}'+'.topbar{display:grid!important;grid-template-columns:68px minmax(0,1fr) 68px!important;column-gap:6px!important;padding:8px 10px!important;overflow:visible!important}'+'.topbar>*{min-width:0!important}'+'.brand,.brand-text,.top-icons{transform:none!important}'+'.brand{min-width:0!important;overflow:hidden!important}'+'.brand-text{min-width:0!important}'+'.top-icons{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:center!important;gap:4px!important;min-width:0!important;max-width:100%!important;overflow:visible!important}'+'.top-icons>*{flex:0 0 auto!important}'+'.top-icons button,.top-icons a,.icon-btn{width:34px!important;height:34px!important;min-width:34px!important;padding:0!important}'+'#menu-btn,#donate-btn,#refresh-btn{width:68px!important;max-width:68px!important;box-sizing:border-box!important}'+'@media(max-width:480px){.topbar{grid-template-columns:64px minmax(0,1fr) 64px!important;padding:7px 8px!important;column-gap:4px!important}#menu-btn,#donate-btn,#refresh-btn{width:64px!important;max-width:64px!important;font-size:.78rem!important}.top-icons{gap:3px!important}.top-icons button,.top-icons a,.icon-btn{width:32px!important;height:32px!important;min-width:32px!important}}';var s=document.createElement('style');s.id='live293-header-fullwidth';s.textContent=css;(document.head||document.documentElement).appendChild(s);})();
(function(){var s=document.createElement('style');s.textContent='html:not(.dark) header,html:not(.dark) .topbar{background:#fffdf4!important;border:0!important;box-shadow:none!important}';document.head.appendChild(s);})();
(function(){var s=document.createElement('style');s.textContent='.brand{justify-self:center!important;align-self:center!important;display:flex!important;justify-content:center!important;align-items:center!important;text-align:center!important;margin-left:auto!important;margin-right:auto!important}.brand-text,.brand-name{text-align:center!important;margin-left:auto!important;margin-right:auto!important}.brand img,.brand svg,.logo{margin-left:auto!important;margin-right:auto!important}';document.head.appendChild(s);})();
/* live294 logo exactly centered */
(function(){var s=document.createElement('style');s.textContent='@media(max-width:900px){.topbar{grid-template-columns:64px minmax(0,1fr) 64px!important}.brand-icon{grid-column:2!important;grid-row:1!important;justify-self:center!important;align-self:center!important;margin:0 auto!important}.brand-text{grid-column:1/4!important;grid-row:2!important;justify-self:center!important;text-align:center!important}#donate-btn{grid-column:3!important;grid-row:1!important;justify-self:end!important}#menu-btn{grid-column:1!important;grid-row:3!important}.top-icons{grid-column:2!important;grid-row:3!important;justify-self:center!important}#refresh-btn{grid-column:3!important;grid-row:3!important;justify-self:end!important}}';document.head.appendChild(s);})();
/* live295 final header */
(function(){function add(){var s=document.createElement('style');s.textContent='html body header,html body header .topbar{width:100%!important;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;box-sizing:border-box!important}html:not(.dark) body header,html:not(.dark) body header .topbar{background:#fffdf4!important}html body header .topbar{display:grid!important;grid-template-columns:64px minmax(0,1fr) 64px!important;column-gap:4px!important;padding:7px 8px!important}html body header .topbar .brand-icon{grid-column:2!important;grid-row:1!important;justify-self:center!important;align-self:center!important;margin:0 auto!important;transform:none!important}html body header .topbar .brand-text{grid-column:1/4!important;grid-row:2!important;justify-self:center!important;text-align:center!important;transform:none!important}html body header .topbar #donate-btn{grid-column:3!important;grid-row:1!important;justify-self:end!important;width:64px!important}html body header .topbar #menu-btn{grid-column:1!important;grid-row:3!important;width:64px!important}html body header .topbar .top-icons{grid-column:2!important;grid-row:3!important;justify-self:center!important;display:flex!important;flex-wrap:nowrap!important;gap:3px!important;transform:none!important}html body header .topbar #refresh-btn{grid-column:3!important;grid-row:3!important;justify-self:end!important;width:64px!important}html body header .topbar .top-icons>*{flex:0 0 auto!important}html body header .topbar .top-icons button,html body header .topbar .top-icons a{width:32px!important;height:32px!important;min-width:32px!important;padding:0!important}';document.head.appendChild(s);}add();window.addEventListener('load',function(){setTimeout(add,50);setTimeout(add,600);});})();
/* live296 topbar selector fix */
(function(){function add(){var s=document.createElement('style');s.textContent='html body .topbar{width:100%!important;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;display:grid!important;grid-template-columns:64px minmax(0,1fr) 64px!important;column-gap:4px!important;padding:7px 8px!important;box-sizing:border-box!important}html body .topbar .brand-icon{grid-column:2!important;grid-row:1!important;justify-self:center!important;margin:0 auto!important;transform:none!important}html body .topbar .brand-text{grid-column:1/4!important;grid-row:2!important;justify-self:center!important;text-align:center!important;transform:none!important}html body .topbar #donate-btn{grid-column:3!important;grid-row:1!important;justify-self:end!important}html body .topbar #menu-btn{grid-column:1!important;grid-row:3!important}html body .topbar .top-icons{grid-column:2!important;grid-row:3!important;justify-self:center!important;flex-wrap:nowrap!important;gap:3px!important;transform:none!important}html body .topbar #refresh-btn{grid-column:3!important;grid-row:3!important;justify-self:end!important}';document.head.appendChild(s);}add();window.addEventListener('load',function(){setTimeout(add,80);setTimeout(add,700);setTimeout(add,1600);});})();
/* live297 brand contents */
(function(){function add(){var s=document.createElement('style');s.textContent='html body .topbar .brand{display:contents!important}html body .topbar .brand-icon{grid-column:2!important;grid-row:1!important;justify-self:center!important}html body .topbar .brand-text{grid-column:1/4!important;grid-row:2!important;justify-self:center!important;text-align:center!important}';document.head.appendChild(s);}add();window.addEventListener('load',function(){setTimeout(add,90);setTimeout(add,800);setTimeout(add,1800);});})();
