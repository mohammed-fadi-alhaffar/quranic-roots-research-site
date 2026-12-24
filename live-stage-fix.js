/* live120: إخفاء + عن المقاعد المشغولة (كان يبقى فوق وجه الضيف).
   live111: طبقة بث واحدة نظيفة بدل الطبقات المتراكمة.
   - مقعد المضيف الأول يساراً: إطار دفع VDO نفسه ظاهر فيه (معاينة الكاميرا الحية)،
     ولا تفتح الصفحة الأم الكاميرا أبداً فلا تنافس على الكاميرا.
   - إطار المشهد خلف الشبكة بمقاعد الشكل المختار، فيجلس الضيف في المقعد الثاني.
   - زر كاميرا أحمر واحد تحت المنصة، بلا وميض.
   - دعوة واحدة: كتابة presence مرمزة + شريط أحمر عام، وقبول واحد يزيل كل البنرات. */
(function () {
  'use strict';
  if (window.__sahatiLive120) return;
  window.__sahatiLive120 = true;
  var FB = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/presence';
  var DIMS = { 'solo': [1, 1], '4': [2, 2], 'duo': [4, 4], '9': [4, 4], '16': [4, 4] }; /* solo: بث أحادي، صورة المضيف وحدها تملأ المسرح المربع، بلا مقاعد + ولا دعوات */

  var st = document.createElement('style');
  st.textContent =
    '#live88-cam-btn,[id*="invite-banner"],#global-invite-bar{animation:none!important;transition:none!important;filter:none!important}' +
    '#live77-invite-banner,#live99-invite-bar{display:none!important}' +
    'body[data-sahati-view="live"]{background:#06281c!important}' +
    '#live-grid{pointer-events:none!important}#live-grid .live-fix-plus{pointer-events:auto!important}#live-grid .live-fix-plus[aria-hidden="true"]{pointer-events:none!important}' +
    '#live-stage #live-push-frame{position:absolute!important;left:0!important;top:0!important;width:50%!important;height:50%!important;z-index:9!important;opacity:1!important;pointer-events:auto!important;clip-path:none!important;border:0!important;background:#000!important}' +
    '#live-stage #live-push-frame[src*="push=guest-"]{position:absolute!important;left:50%!important;top:0!important;width:50%!important;height:50%!important;z-index:9!important;opacity:1!important;pointer-events:auto!important;clip-path:none!important;border:0!important;background:#000!important}' +
    'body[data-live-mode="audio"] #live-stage iframe[src*="push="]{opacity:.01!important;pointer-events:none!important}' +
    '#live88-cam-btn{animation:none!important;transition:none!important;transform:none!important}' +
    'body[data-live-shape="solo"] #live-stage #live-push-frame{left:0!important;top:0!important;width:100%!important;height:100%!important}' +
    '#live-shape-picker .shape-solo{grid-template-columns:1fr!important;grid-template-rows:1fr!important}' +
    /* شكل المضيف نصف الشاشة (16): المضيف يساراً من فوق لتحت، وثمانية مقاعد
       ضيوف في النصف الثاني. طبقة sahati كانت تكبّر الطفل الثاني وتخفي من
       العاشر، فظهرت سبعة مقاعد ونقص مقعد الزاوية تحت يمين. */
    'body[data-live-shape="16"] #live-grid>*:nth-child(1){grid-column:1/span 2!important;grid-row:1/span 4!important}' +
    'body[data-live-shape="16"] #live-grid>*:nth-child(2){grid-column:auto!important;grid-row:auto!important}' +
    'body[data-live-shape="16"] #live-grid>*:nth-child(n+10){display:none!important}' +
    'body[data-live-shape="16"] #live-stage #live-push-frame:not([src*="push=guest-"]){left:0!important;top:0!important;width:50%!important;height:100%!important}';
  (document.head || document.documentElement).appendChild(st);

  function shape() {
    var s = document.body.dataset.liveShape || '';
    try {
      if (sessionStorage.getItem('liveGuestStarted') === '1') {
        var chosen = localStorage.getItem('liveChosenShape') || '4';
        if (DIMS[chosen]) { document.body.dataset.liveShape = chosen; return chosen; }
      }
    } catch (e) {}
    if (!DIMS[s]) {
      try { s = localStorage.getItem('liveChosenShape') || '4'; } catch (e) { s = '4'; }
      if (!DIMS[s]) s = '4';
      document.body.dataset.liveShape = s;
    }
    return s;
  }
  function myId() { try { return localStorage.getItem('sahatiMemberId') || ''; } catch (e) { return ''; } }
  function myName() { try { return localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || ''; } catch (e) { return ''; } }
  function audioMode() { var m = window.__liveMode || window.liveMode || document.body.dataset.liveMode; return m === 'audio'; } /* وضع النافذة هو الحقيقة: dataset قديم/من دعوة كان يقلب مقاعد المرئي دوائر */

  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button[data-shape]') : null;
    if (b) {
      var s = b.getAttribute('data-shape');
      if (DIMS[s]) {
        document.body.dataset.liveShape = s;
        try { localStorage.setItem('liveChosenShape', s); } catch (err) {}
        setTimeout(ensure, 60);
      }
    }
    var t = e.target && e.target.closest ? e.target.closest('button') : null;
    var txt = t ? (t.textContent || '') : '';
    if (/بث مباشر مرئي/.test(txt)) document.body.dataset.liveMode = 'visual';
    if (/بث مباشر صوتي/.test(txt)) document.body.dataset.liveMode = 'audio';
  }, true);

  function setCss(el, css) { if (el.dataset.fixCss !== css) { el.dataset.fixCss = css; el.style.cssText = css; } }
  var lastEnsureSig = '';
  function ensure() {
    var stage = document.getElementById('live-stage');
    var grid = document.getElementById('live-grid');
    if (!stage || !grid || stage.getBoundingClientRect().width < 80) return;
    var frameSig = '';
    stage.querySelectorAll('iframe').forEach(function (f) { frameSig += (f.getAttribute('src') || '') + ';'; });
    var stageGuests120 = (window.__sahatiStageGuests || '').split(',').filter(Boolean);
    var isGuest120 = false;
    try { isGuest120 = sessionStorage.getItem('liveGuestStarted') === '1'; } catch (e) {}
    var occupied120 = stageGuests120.length + (isGuest120 ? 1 : 0);
    var ensureSig = shape() + '|' + (audioMode() ? 'a' : 'v') + '|' + occupied120 + '|' + frameSig + '|' +
      (document.getElementById('live88-cam-btn') ? 'b' : '') + '|' +
      (document.getElementById('live-fix-host') ? 'h' : '');
    if (ensureSig === lastEnsureSig) return;
    lastEnsureSig = ensureSig;
    var s = shape(), d = DIMS[s], cols = d[0], rows = d[1], total = cols * rows;
    if (!stage.dataset.fixStyled) { stage.dataset.fixStyled = '1'; stage.style.cssText += ';position:relative!important;direction:ltr!important;width:min(100%,560px)!important;aspect-ratio:1/1!important;height:auto!important;margin:0 auto!important;background:#101613!important;overflow:hidden!important;border-radius:14px!important;'; }
    var sig = s + '|' + (audioMode() ? 'a' : 'v');
    if (grid.dataset.fixGridSig !== sig) { grid.dataset.fixGridSig = sig; grid.style.cssText += ';position:absolute!important;inset:0!important;display:grid!important;direction:ltr!important;grid-template-columns:repeat(' + cols + ',1fr)!important;grid-template-rows:repeat(' + rows + ',1fr)!important;gap:3px!important;z-index:6!important;background:transparent!important;'; }
    if (grid.dataset.fixSig !== sig) {
      grid.dataset.fixSig = sig;
      grid.innerHTML = '';
      for (var i = 0; i < total; i++) {
        if (i === 0) {
          var host = document.createElement('div');
          host.id = 'live-fix-host';
          host.style.cssText = 'position:relative;overflow:hidden;background:transparent;grid-column:1;grid-row:1;' +
            (s === '9' ? 'grid-column:1/span 2;grid-row:1/span 2;' : '') +
            (audioMode() && s !== 'solo' ? 'border-radius:50%;width:78%;height:78%;margin:auto;' : '');
          var nm = document.createElement('span');
          nm.textContent = 'المضيف';
          nm.style.cssText = 'position:absolute;left:6px;bottom:6px;z-index:3;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:2px 8px;border-radius:99px;direction:rtl;pointer-events:none;';
          host.appendChild(nm);
          grid.appendChild(host);
        } else {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'live-fix-plus';
          btn.textContent = '+';
          btn.setAttribute('aria-label', 'دعوة عضو أونلاين للمقعد ' + i);
          btn.style.cssText = 'border:2px dashed rgba(255,255,255,.45);color:#fff;font-size:34px;font-weight:300;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;background:rgba(29,43,34,.55);border-radius:10px;width:100%;height:100%;' +
            (audioMode() ? 'background:#000;border-radius:50%;width:78%;height:78%;margin:auto;' : '');
          btn.addEventListener('click', function (ev) {
            ev.preventDefault(); ev.stopPropagation();
            if (window.liveInvite && window.liveInvite.openPanel) window.liveInvite.openPanel();
          });
          grid.appendChild(btn);
        }
      }
    }
    /* + فقط في المقاعد الفارغة: المقعد المشغول بضيف (أو بصاحب الشاشة
       نفسه إن كان ضيفاً في المقعد الثاني) يفقد العلامة والإطار والخلفية
       فلا شيء فوق الوجه، ويعود + فوراً إن فرغ المقعد. */
    grid.querySelectorAll('.live-fix-plus').forEach(function (btn, idx) {
      var occupied = (idx + 1) <= occupied120;
      btn.textContent = occupied ? '' : '+';
      btn.style.background = occupied ? 'transparent' : '';
      btn.style.borderColor = occupied ? 'transparent' : '';
      btn.style.color = occupied ? 'transparent' : '';
      btn.style.pointerEvents = occupied ? 'none' : '';
      btn.setAttribute('aria-hidden', occupied ? 'true' : 'false');
      if (occupied) btn.tabIndex = -1; else btn.removeAttribute('tabindex');
    });
    var hostCell = document.getElementById('live-fix-host');
    var frames = stage.querySelectorAll('iframe');
    for (var j = 0; j < frames.length; j++) {
      var f = frames[j], src = f.getAttribute('src') || '';
      if (/[?&]push=/.test(src)) {
        /* لا ننقل إطار الدفع أبداً (النقل يعيد تحميله ويقتل الكاميرا)؛
           يبقى مرسوماً شبه مخفي، والصورة الظاهرة تأتي من المشهد بمقاعده. */
        f.allow = 'camera *; microphone *; autoplay; fullscreen; display-capture';
        var isGuest = false;
        try { isGuest = sessionStorage.getItem('liveGuestStarted') === '1'; } catch (e) {}
        if (isGuest && !audioMode()) {
          /* الضيف يرى نفسه في المقعد الثاني من إطار دفعه مباشرة */
          setCss(f,'position:absolute;left:50%;top:0;width:50%;height:50%;border:0;z-index:9;background:#000;opacity:1;pointer-events:auto;');
        } else if (!audioMode()) {
          /* المضيف يرى نفسه من إطار دفعه مباشرة في المقعد الأول ظاهراً تماماً:
             إخفاؤه بشفافية شبه صفر يجعل كروم أندرويد ينتج إطارات سوداء،
             ومشهد VDO قد لا يعيد بث المضيف لنفسه. */
          var w = 100 / cols, h = 100 / rows;
          setCss(f,'position:absolute;left:0;top:0;width:' + w + '%;height:' + h + '%;border:0;z-index:9;background:#000;opacity:1;pointer-events:auto;');
        } else {
          setCss(f,'position:absolute;inset:0;width:100%;height:100%;border:0;z-index:0;background:transparent;opacity:0.01;pointer-events:none;');
        }
      } else if (/scene/.test(src)) {
        setCss(f,'position:absolute;inset:0;width:100%;height:100%;border:0;z-index:1;background:transparent;opacity:1;pointer-events:none;');
      } else {
        setCss(f,'position:absolute;width:1px;height:1px;opacity:0;border:0;pointer-events:none;');
      }
    }
    var hp = document.getElementById('live-host-photo');
    if (hp && hostCell && hp.parentNode !== hostCell) hostCell.insertBefore(hp, hostCell.firstChild);
    if (hp) hp.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;display:' + (audioMode() ? 'block' : 'none') + ';';
    var stale=document.getElementById('live-parent-preview'); if(stale)stale.remove();
    camButton(stage);
  }


  var vdoStarted = false;
  /* live115: الصفحة الأم لا تفتح الكاميرا أبداً. معاينة live114 نافست إطار
     دفع VDO على كاميرا أندرويد الواحدة فجاءت سوداء/محجوبة. مستهلك واحد فقط:
     إطار الدفع الظاهر في المقعد، وهو معاينة المضيف وبثّه معاً. */
  var camStarted = false;
  function camButton(stage) {
    var b = document.getElementById('live88-cam-btn');
    if (!b) {
      b = document.createElement('button');
      b.id = 'live88-cam-btn';
      b.type = 'button';
      b.textContent = '🎥 افتح الكاميرا والصوت'; /* لا «تشغيل الكاميرا»: طبقة في sahati تخفي كل عنصر يحملها كل 400ms فكان الزر يومض */
      b.addEventListener('click', function () {
        var f = document.querySelector('#live-stage iframe[src*="push="]');
        if (!f) { b.textContent = 'ابدأ البث المرئي أولاً'; return; }
        if (b.textContent !== '🎥 اسمح بالكاميرا، ثم اكبس مقعدك') b.textContent = '🎥 اسمح بالكاميرا، ثم اكبس مقعدك';
        if (true) {
          camStarted = true;
          /* لا إعادة تحميل للإطار: على الهاتف الحقيقي تفقد إعادة التحميل
             إذن الكاميرا/إيماءة المستخدم فتبقى سوداء، بينما الكاميرا
             الافتراضية تُمنح تلقائياً. نطلب البدء برسالة فقط. */
          try { f.focus(); } catch (err) {}
          try { f.contentWindow.postMessage({ camera: true }, '*'); } catch (err) {}
          try { f.contentWindow.postMessage({ mic: true }, '*'); } catch (err) {}
        }
        ensure();
      });
    }
    if (!b.isConnected && stage.parentElement) stage.insertAdjacentElement('afterend', b);
    setCss(b, 'display:' + (audioMode() ? 'none' : 'block') + ';width:min(100%,560px);margin:8px auto 0;background:#c62828;color:#fff;border:0;border-radius:12px;padding:12px;font:inherit;font-size:16px;font-weight:900;cursor:pointer;animation:none;transition:none;transform:none;');
  }
  window.addEventListener('message', function (e) {
    if (!/vdo\.ninja/.test(e.origin || '')) return;
    var s = '';
    try { s = JSON.stringify(e.data); } catch (x) {}
    if (/started|publishing/i.test(s)) { vdoStarted = true;
      var b = document.getElementById('live88-cam-btn');
      if (b && b.textContent !== '🎥 الكاميرا تعمل ✓') b.textContent = '🎥 الكاميرا تعمل ✓';
    }
  });

  var activeInvite = null, activeUntil = 0, lastWrite = 0;
  var origFetch = window.fetch.bind(window);
  window.fetch = function (u, o) {
    try {
      var url = String((u && u.url) || u);
      if (/sahatiLive\/presence\//.test(url) && o && /PUT/i.test(o.method || '') && o.body) {
        var body = null;
        try { body = JSON.parse(o.body); } catch (e) {}
        if (body && /^invite/.test(body.id || '')) {
          activeInvite = body; activeUntil = Date.now() + 300000;
        } else if (activeInvite && Date.now() < activeUntil && body && body.fromId === activeInvite.fromId) {
          var inv = Object.assign({}, activeInvite, { ts: Date.now() });
          o = Object.assign({}, o, { headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(inv) });
          body = inv;
        }
        var now = Date.now();
        var isInviteWrite = body && /^invite/.test(body.id || '');
        if (!isInviteWrite && now - lastWrite < 900) {
          return Promise.resolve(new Response(JSON.stringify({ ok: true, throttled: true }), { status: 200, headers: { 'Content-Type': 'application/json' } }));
        }
        lastWrite = now;
        if (body) {
          var clean = { t: body.t || 'presence', id: body.id || ('p' + now.toString(36)), from: body.from || '', fromId: body.fromId || '', ts: now };
          o = Object.assign({}, o, { headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(clean) });
        }
      }
    } catch (e) {}
    return origFetch(u, o);
  };

  function toast(msg, ok) {
    var t = document.getElementById('live102-toast');
    if (!t) { t = document.createElement('div'); t.id = 'live102-toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.style.cssText = 'position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:2147483647;background:' + (ok ? '#14532d' : '#b91c1c') + ';color:#fff;padding:12px 20px;border-radius:14px;font-weight:900;font-size:16px;text-align:center;max-width:92vw;';
    clearTimeout(t.__h);
    t.__h = setTimeout(function () { t.remove(); }, 6000);
  }

  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-for-id],[aria-label^="دعوة "]') : null;
    if (!el) return;
    var to = el.getAttribute('data-for-id') || '';
    if (!to) {
      var lab = el.getAttribute('aria-label') || '';
      var map = { 'إيهاب': 'ehab', 'ايهاب': 'ehab', 'لين': 'lain', 'أبو مهند': 'abu-mohannad', 'فوزان': 'fawzan', 'Deniz': 'deniz', 'نوف': 'nouf', 'اندماج': 'fusion' };
      for (var k in map) if (lab.indexOf(k) >= 0) { to = map[k]; break; }
    }
    if (!to) return;
    var fromId = myId() || 'mohammed-fadi-alhaffar';
    var mode = (audioMode() ? 'audio' : 'visual') + shape();
    var inv = { t: 'presence', id: 'invite.' + to + '.' + (audioMode() ? 'audio' : 'visual') + '.' + shape() + '.' + Date.now().toString(36), from: myName() || 'محمد فادي الحفار', fromId: fromId, ts: Date.now() };
    activeInvite = inv; activeUntil = Date.now() + 300000;
    var label = el.getAttribute('aria-label') || to;
    fetch(FB + '/' + encodeURIComponent(fromId) + '.json', { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(inv) })
      .then(function (r) {
        if (!r.ok) throw new Error('http' + r.status);
        toast('تم إرسال الدعوة إلى ' + label.replace(/^دعوة\s*/, '') + ' ✓', true);
      })
      .catch(function (err) { toast('تعذّر إرسال الدعوة (' + err.message + ')', false); });
  }, true);

  function clearInviteOverlays() {
    document.querySelectorAll('#live77-invite-banner,#live99-invite-bar,[id*="invite-banner"]:not(#global-invite-bar)').forEach(function (x) { x.remove(); }); /* شريط المستقبِل العام لا يُمسّ: حذفه كان يخفي الدعوة عن العضو في صفحتي */
    document.querySelectorAll('div').forEach(function (d) {
      if (d.children.length && /يريد مشاركتك|دعوة بث مباشر من/.test(d.textContent || '') && d.querySelector('button') && getComputedStyle(d).position === 'fixed') d.remove();
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button') : null;
    if (b && /قبول|نعم، أشارك/.test(b.textContent || '')) {
      try { sessionStorage.setItem('liveGuestStarted', '1'); } catch (err) {}
      setTimeout(clearInviteOverlays, 400);
      setTimeout(clearInviteOverlays, 1500);
    }
  }, true);

  try {
    if (sessionStorage.getItem('liveGuestAccept') === '1') {
      sessionStorage.removeItem('liveGuestAccept');
      sessionStorage.setItem('liveGuestStarted', '1');
      setTimeout(function () {
        document.body.dataset.sahatiView = 'live';
        if (window.startLive) window.startLive('guest', sessionStorage.getItem('liveGuestMode') || 'visual', true);
        clearInviteOverlays();
      }, 700);
    }
  } catch (e) {}


  /* بث أحادي: زر شكل أول في «اختر شكل الشاشة» (مربع واحد ممتلئ)،
     ومعاينة بمقعد واحد. يُحقن هنا حتى لا نلمس طبقات sahati المتراكمة. */
  function fixSoloPreview() {
    if (document.body.dataset.liveShape === '16') {
      var g16 = document.getElementById('live-preview-grid');
      if (g16 && g16.children.length >= 2) {
        g16.children[0].textContent = 'المضيف';
        g16.children[1].textContent = '+';
      }
      return;
    }
    if (document.body.dataset.liveShape !== 'solo') return;
    var picker = document.getElementById('live-shape-picker');
    if (picker) picker.querySelectorAll('[data-shape]').forEach(function (x) {
      x.setAttribute('aria-pressed', x.dataset.shape === 'solo' ? 'true' : 'false');
    });
    var g = document.getElementById('live-preview-grid');
    if (g) {
      g.style.gridTemplateColumns = 'repeat(1,1fr)';
      g.style.gridTemplateRows = 'repeat(1,1fr)';
      g.innerHTML = '<span class="pv-spot">المضيف</span>';
    }
  }
  function ensureSoloButton() {
    var picker = document.getElementById('live-shape-picker');
    if (!picker || picker.querySelector('[data-shape="solo"]')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('data-shape', 'solo');
    b.setAttribute('aria-label', 'بث أحادي: صورتي وحدي تملأ الشاشة');
    b.title = 'بث أحادي: صورتي وحدي تملأ الشاشة';
    b.setAttribute('aria-pressed', document.body.dataset.liveShape === 'solo' ? 'true' : 'false');
    b.innerHTML = '<span class="shape-grid shape-solo" aria-hidden="true"><i></i></span>';
    var first = picker.querySelector('button[data-shape]');
    if (first) picker.insertBefore(b, first); else picker.appendChild(b);
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button[data-shape],button[data-preview]') : null;
    if (b) setTimeout(fixSoloPreview, 90);
  }, true);

  new MutationObserver(function () { ensureSoloButton(); ensure(); }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(function () {
    ensureSoloButton();
    ensure();
    /* تثبيت الأحمر فوق وتحت: طبقات قديمة تخفي الزر/شريط الدعوة وتظهرهما
       بالتناوب فيومضان ويهتزان. نعيد فرض الحالة الصحيحة كل مرة بلا إعادة رسم. */
    var stg0 = document.getElementById('live-stage');
    if (stg0 && stg0.getBoundingClientRect().width >= 80) {
      var bar = document.getElementById('global-invite-bar');
      if (bar) bar.remove();
      var cb = document.getElementById('live88-cam-btn');
      if (cb) {
        var want = audioMode() ? 'none' : 'block';
        if (cb.style.display !== want) cb.style.setProperty('display', want, 'important');
      }
      var pf = stg0.querySelector('iframe[src*="push="]');
      if (pf && !audioMode() && parseFloat(getComputedStyle(pf).opacity) < 0.9) {
        delete pf.dataset.fixCss; lastEnsureSig = ''; ensure();
      }
    }
    var stg = document.getElementById('live-stage');
    if (stg && stg.getBoundingClientRect().width >= 80) { camButton(stg);  }
    try {
      if (sessionStorage.getItem('liveGuestStarted') === '1' && document.getElementById('live-stage')) clearInviteOverlays();
    } catch (e) {}
  }, 700);
  ensureSoloButton();
  ensure();
})();
