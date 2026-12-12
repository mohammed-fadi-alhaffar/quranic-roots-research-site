// تثبيت الموقع على شاشة الهاتف بكبسة واحدة
(function () {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
  var deferred = null;
  var btn = null;
  function showBtn() { if (btn) btn.style.display = ""; }
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    showBtn();
  });
  window.addEventListener("appinstalled", function () {
    deferred = null;
    if (btn) btn.style.display = "none";
  });
  document.addEventListener("DOMContentLoaded", function () {
    btn = document.getElementById("install-btn");
    if (!btn) return;
    if (window.matchMedia("(display-mode: standalone)").matches) { btn.style.display = "none"; return; }
    showBtn();
    btn.addEventListener("click", function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; });
      } else {
        alert("لتثبيت الموقع على شاشتك: اكبس النقط الثلاث ⋮ فوق، ثم «التثبيت وإنشاء اختصار»، ثم «إضافة».");
      }
    });
  });
})();
