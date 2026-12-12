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
  function install() {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; });
    } else {
      alert("لتثبيت الموقع على شاشتك: اكبس النقط الثلاث ⋮ فوق، ثم «التثبيت وإنشاء اختصار»، ثم «إضافة».");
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
