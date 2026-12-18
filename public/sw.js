// المنهج الكوني القرآني — عامل خدمة بسيط: الشبكة أولاً حتى لا يقدّم المحتوى أبداً
// صفحة ساحتي وسكريبتات البثّ (بما فيها live-fix.js): شبكة أولاً دائماً مع تجاوز كاش HTTP (no-store)،
// حتى يصل أحدث إصدار فوراً رغم أي نسخة قديمة محفوظة في الهاتف.
var CACHE = "manhaj-v62";
var FRESH = /(?:^|\/)(?:sahati\.html|live\.js|live-invite\.js|live-fix\.js)$/;
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  var fresh = FRESH.test(url.pathname);
  // no-store: لا قراءة من كاش HTTP ولا كتابة فيه لهذه الملفات؛
  // الكاش الاحتياطي أدناه لا يُستخدم إلا عند فشل الشبكة (انقطاع الاتصال).
  // يُمرَّر الرابط نصاً لأن طلب التنقّل (navigate) لا يمكن إعادة بنائه بـ Request.
  var network = fresh
    ? fetch(e.request.url, { cache: "no-store", credentials: "same-origin" })
    : fetch(e.request);
  e.respondWith(
    network.then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () { return caches.match(e.request); })
  );
});
