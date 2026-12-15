// تثبيت الموقع على شاشة الهاتف بكبسة واحدة
(function () {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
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
    items.forEach(function (item) {
      if (item.querySelector(".share-row")) return;
      var titleEl = item.querySelector(".post-name, .poem-title, summary");
      var title = titleEl ? titleEl.textContent.trim().replace(/\s+/g, " ") : document.title;
      var url = location.origin + location.pathname + "#" + item.id;
      var text = title + " — محمد فادي الحفار";
      var enc = encodeURIComponent;
      var row = document.createElement("div");
      row.className = "share-row";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "share-btn";
      btn.setAttribute("aria-label", "مشاركة: " + title);
      btn.innerHTML = icon + "<span>مشاركة</span>";
      var menu = document.createElement("div");
      menu.className = "share-menu";
      var links = [
        ["واتساب", "https://wa.me/?text=" + enc(text + "\n" + url)],
        ["تيليغرام", "https://t.me/share/url?url=" + enc(url) + "&text=" + enc(text)],
        ["فيسبوك", "https://www.facebook.com/sharer/sharer.php?u=" + enc(url)],
        ["إكس", "https://twitter.com/intent/tweet?text=" + enc(text) + "&url=" + enc(url)]
      ];
      links.forEach(function (pair) {
        var a = document.createElement("a");
        a.href = pair[1];
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = pair[0];
        menu.appendChild(a);
      });
      var copy = document.createElement("button");
      copy.type = "button";
      copy.textContent = "نسخ الرابط";
      copy.addEventListener("click", function () {
        function done() {
          copy.textContent = "تم النسخ ✓";
          setTimeout(function () { copy.textContent = "نسخ الرابط"; }, 2000);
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
          navigator.share({ title: title, text: text, url: url })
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
    btn.setAttribute("aria-label", "مشاركة الموقع");
    btn.title = "مشاركة الموقع";
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
      '<circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5" r="2.6"/>' +
      '<circle cx="17.5" cy="19" r="2.6"/>' +
      '<path d="M8.3 10.8 15.2 6.4M8.3 13.2l6.9 4.4"/></svg>';
    btn.addEventListener("click", function () {
      var url = location.origin + location.pathname.replace(/[^/]*$/, "");
      var text = "المنهج الكوني القرآني — محمد فادي الحفار";
      if (navigator.share) {
        navigator.share({ title: text, text: text, url: url }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          btn.title = "تم نسخ الرابط ✓";
          setTimeout(function () { btn.title = "مشاركة الموقع"; }, 2000);
        }).catch(function () {});
      }
    });
    var donate = bar.querySelector(".top-donate");
    if (donate) { bar.insertBefore(btn, donate); } else { bar.appendChild(btn); }
  });
})();
