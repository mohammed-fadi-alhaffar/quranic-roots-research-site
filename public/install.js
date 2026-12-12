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
