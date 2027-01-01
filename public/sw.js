/* live264-domain-share: روابط المشاركة على mohammed-fadi-alhaffar.com */
// المنهج الكوني القرآني — عامل خدمة: الشبكة أولاً دائماً حتى لا يُقدَّم محتوى قديم أبداً
// - الصفحات والسكربتات والأنماط والبيانات: شبكة أولاً مع إعادة تحقّق (no-cache)
//   فتصل النسخة الجديدة فور نشرها (و304 رخيصة إن لم يتغيّر شيء)،
//   ولا تُستعمل النسخة المحفوظة إلا عند انقطاع الشبكة (العمل دون اتصال).
// - صفحات الأعضاء والبثّ وملف التثبيت: no-store، لا ذاكرة HTTP إطلاقاً.
// - الصور والخطوط والوسائط: المحفوظة أولاً مع تحديثها في الخلفية.
// - الروابط القديمة ذات ?v=... تُطابَق دون سلسلة الاستعلام وتُحفَظ أيضاً برابطها النظيف.
// عند نشر يغيّر المحتوى: ارفع رقم الإصدار التالي فيُمسح كل كاش قديم عند التفعيل.
var CACHE = "manhaj-v322-20270101"; /* live213-photo-first: مرسِل الصورة لا يُقدَّم من كاش قديم أبداً */
var NO_STORE = /(?:^|\/)(?:[^/]+\.html|live\.js|live-invite\.js|live-stage-fix\.js|live-receiver\.js|install\.js|like-comment\.js|interact241\.js|share-fix\.js|header-layout\.js|calm-music\.js|i18n\.js|overrides\.js|sahati-members\.js|sahati-menu\.js|invitation-cards\.js|invitation-envelope\.js|page-i18n226\.js|translate229\.js|music228\.js|editor227\.js|members-i18n\.js|sw\.js)$/;
var STATIC = /\.(?:png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|otf|mp3|mp4|webm)$/i;

self.addEventListener("install", function () {
  // تفعيل النسخة الجديدة فوراً دون انتظار إغلاق كل النوافذ
  self.skipWaiting();
});

self.addEventListener("message", function (e) {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function store(request, url, res) {
  if (!res || !res.ok) return;
  var copy = res.clone();
  var clean = url.search ? res.clone() : null;
  caches.open(CACHE).then(function (c) {
    c.put(request, copy).catch(function () {});
    // حتى يعمل الرابط النظيف دون اتصال ولو حُفظ أول مرة برابط قديم ?v=...
    if (clean) c.put(url.origin + url.pathname, clean).catch(function () {});
  }).catch(function () {});
}

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  if (e.request.headers.has("range")) return; // الوسائط المتدفقة: للمتصفح مباشرة
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  if (STATIC.test(url.pathname)) {
    // صور/خطوط: المحفوظة فوراً، وتحديث في الخلفية للزيارة التالية
    var update = fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" })
      .then(function (res) { store(e.request, url, res); return res; });
    e.waitUntil(update.catch(function () {}));
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
        return hit || update;
      })
    );
    return;
  }

  // كل ما عداها (صفحات/سكربتات/أنماط/بيانات): شبكة أولاً دائماً.
  // no-cache = إعادة تحقق قبل أي استعمال لذاكرة HTTP، فلا نسخة قديمة بعد النشر.
  // يُمرَّر الرابط نصاً لأن طلب التنقّل (navigate) لا يمكن إعادة بنائه بـ Request.
  var mode = NO_STORE.test(url.pathname) ? "no-store" : "no-cache";
  var network = fetch(NO_STORE.test(url.pathname) ? url.origin + url.pathname + "?v=" + Date.now() : e.request.url, { cache: mode, credentials: "same-origin" });
  e.respondWith(
    network.then(function (res) {
      store(e.request, url, res);
      return res;
    }).catch(function () {
      // دون اتصال فقط: النسخة المحفوظة، متجاهلين ?v=... في الروابط القديمة
      return caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (e.request.mode === "navigate") {
          return caches.match(new URL("index.html", self.registration.scope).href, { ignoreSearch: true })
            .then(function (home) { return home || Response.error(); });
        }
        return Response.error();
      });
    })
  );
});
