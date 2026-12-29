/* مستقبِل دعوة البث العام — live118.
   سبب غياب «جاك دعوة» عن صفحة إيهاب: الشريط العام كان في install.js،
   وsahati.html لا تحمّله أصلاً؛ ومودال live-invite يعتمد مسار messages.
   هذا الملف يُحمَّل في كل صفحات الموقع ويقرأ مسار presence نفسه الذي
   يكتب فيه المضيف الدعوة (وهو المسار المثبت وصول كتابته من هاتف محمد)،
   فيظهر الشريط الأحمر أينما كان العضو: صفحتي، الساحة، قصيدة، الرئيسية. */
(function () {
  'use strict';
  if (window.__sahatiInviteReceiver118) return;
  window.__sahatiInviteReceiver118 = true;
  window.__sahatiInviteReceiver = true; window.__sahatiLive172Receiver = true; /* live172-sticky-invite-bar */
  var FB = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/presence.json';
  var ALIASES = [
    ['mohammed-fadi-alhaffar', ['محمد فادي الحفار', 'محمد فادي', 'فادي', 'mohammed-fadi-alhaffar']],
    ['ehab', ['إيهاب عمر', 'ايهاب عمر', 'إيهاب عيسى', 'ايهاب عيسى', 'إيهاب', 'ايهاب', 'ehab', 'ihab']],
    ['lain', ['لين', 'lain']],
    ['abu-mohannad', ['أبو مهند', 'ابو مهند', 'أبومهند', 'ابومهند', 'عصام أبو مهند', 'عصام ابو مهند', 'abu-mohannad', 'abu muhannad']],
    ['fawzan', ['فوزان ملص', 'فوزان ملاس', 'فوزان', 'fawzan']],
    ['deniz', ['Deniz', 'دينيز', 'deniz']],
    ['nouf', ['نوف', 'nouf']],
    ['fusion', ['اندماج', 'يزيد', 'fusion']],
    ['aziz-labrahmi', ['عزيز لبراهمي', 'عزيز', 'aziz-labrahmi']], /* live208-aziz-approved */
    ['rabia', ['Rabia', 'رابيا', 'rabia']] /* live250-rabia-member */
  ];
  function norm(s) {
    return String(s || '').trim().replace(/\s+/g, ' ')
      .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .toLowerCase();
  }
  function idForName(name) {
    var n = norm(name);
    if (!n) return '';
    for (var i = 0; i < ALIASES.length; i++) {
      for (var j = 0; j < ALIASES[i][1].length; j++) {
        if (norm(ALIASES[i][1][j]) === n) return ALIASES[i][0];
      }
    }
    if (n.indexOf('ايهاب') === 0 || n.indexOf('ehab') === 0 || n.indexOf('ihab') === 0) return 'ehab';
    if (n.indexOf('محمد فادي') === 0 || n.indexOf('mohammed') === 0) return 'mohammed-fadi-alhaffar';
    return '';
  }
  function ls(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function identity() {
    try {
      var q = new URLSearchParams(location.search);
      var p = q.get('inviteName') || ''; /* live200-clicked-member-stays-offline: ?member= صفحة مفتوحة لا هوية */
      var pid = idForName(p) || (ALIASES.some(function (a) { return a[0] === p; }) ? p : '');
      if (pid) return pid;
      var sess = sessionStorage.getItem('sahatiInviteMemberId') || '';
      if (sess && ALIASES.some(function (a) { return a[0] === sess; })) return sess;
    } catch (e) {}
    /* الاسم المسجّل على الجهاز أولاً: مسح كل localStorage كان قد يلتقط
       اسم المضيف من رابط دعوة قديم فيظن العضوَ مضيفاً ويخفي الدعوة. */
    var byName = idForName(ls('sahatiName')) || idForName(ls('arenaName')) ||
      idForName(ls('sahatiMemberName')) || idForName(ls('memberName'));
    if (byName) return byName;
    var stored = ls('sahatiMemberId').toLowerCase();
    if (stored) return idForName(stored) || stored; /* live251-presence-invite */
    return '';
  }
  function parseInvite(id) {
    id = String(id || '');
    var m = id.match(/^invite\.([a-z0-9-]+)\.(visual|audio)\.([a-z0-9]+)\./);
    if (m) return { to: m[1], mode: m[2], shape: m[3] };
    m = id.match(/^invite(.+?)(visual|audio)-?(\d+)/); /* صيغة قديمة */
    if (m) return { to: m[1], mode: m[2], shape: m[3] };
    return null;
  }
  function dismissed(id) {
    try { return sessionStorage.getItem('dismissedInvite') === baseId183(id); } catch (e) { return false; }
  }
  /* live142: دعوة واحدة لكل بث — مفتاح بالمُرسل والوضع والشكل لا
     بمعرّف الدعوة وحده، ولا عرض لمن هو على المسرح أصلاً. */
  function baseId183(id) { return String(id || '').split('~183.')[0]; } /* live183-invite-no-401: ذيل الشكل/الأعلام/الشات لا يغيّر هوية الدعوة فلا تتكرر ولا تعود بعد الرفض */
  function inviteKey142(v, inv) { return 'inv142:' + (v.fromId || v.from || '') + ':' + inv.mode + ':' + inv.shape; }
  function onStage142() {
    /* live183-sticky-bar-everywhere: علم جلسة قديم liveGuestStarted كان
       يبقى بعد بث سابق فيخفي الشريط الأحمر عن الضيف أينما كان فلا يرى
       الدعوة إلا بالبريد (إيهاب 16:20). على المسرح يعني مسرحاً ظاهراً فعلاً. */
    var st = document.getElementById('live-stage');
    if (!st) return false;
    var r = st.getBoundingClientRect();
    return r.width > 80 && r.height > 80 && getComputedStyle(st).display !== 'none' && getComputedStyle(st).visibility !== 'hidden';
  }
  function seen142(key) { try { return sessionStorage.getItem(key) === '1'; } catch (e) { return false; } }
  function mark142(key) { try { sessionStorage.setItem(key, '1'); } catch (e) {} }
  window.__sahatiLive142Receiver = true;
  var shownId126 = '';
  var shownViaMessages143 = false; /* live144: شريط من messages لا يحذفه فحص presence */
  function ack126(v, me) {
    try {
      fetch(FB.replace(/\/presence\.json$/, '/presence/') + encodeURIComponent(me) + '.json',
        { method: 'PUT', headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({ t: 'ack', id: v.id, from: ls('sahatiName') || ls('arenaName') || me, fromId: me, ts: Date.now() }) }).catch(function () {}); /* live163 */
    } catch (e) {}
  }
  function save163(v, inv) {
    try {
      var me163 = identity();
      var arr = JSON.parse(localStorage.getItem('invites163') || '[]');
      if (!arr.some(function (x) { return x.id === v.id; })) {
        arr.push({ t: 'invite', id: v.id, from: v.from || 'المضيف', fromId: v.fromId, toId: me163, mode: inv.mode + '-' + inv.shape, shape: parseInt(inv.shape, 10) || 4, ts: v.ts });
        localStorage.setItem('invites163', JSON.stringify(arr.slice(-20)));
      }
    } catch (e) {}
  }
  function show(v, inv) {
    save163(v, inv); /* live163: تبقى في «دعوات وصلتني» */
    if (onStage142()) { var oldStage172 = document.getElementById('global-invite-bar'); if (oldStage172) oldStage172.remove(); return; }
    /* live172-sticky-invite-bar: لا «شوهد» يخفيه؛ ثابت فوق كل صفحة
       ما دام البث مفتوحاً حتى قبول أو رفض أو إغلاق المضيف البث. */
    var existing172 = document.getElementById('global-invite-bar');
    if (existing172 && existing172.dataset.inviteId === baseId183(v.id)) { shownId126 = baseId183(v.id); return; }
    if (existing172) existing172.remove();
    shownId126 = baseId183(v.id); ack126(v, identity());
    var bar = document.createElement('div');
    bar.id = 'global-invite-bar'; bar.dataset.inviteId = baseId183(v.id); bar.dataset.live172Sticky = '1';
    bar.setAttribute('role', 'alert');
    bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#c0392b;color:#fff;padding:14px;text-align:center;font-weight:700;font-size:16px;direction:rtl;animation:none;transition:none';
    var txt = document.createElement('span');
    txt.textContent = '📺 جاك دعوة بث مباشر من ' + (v.from || 'المضيف') + ' ';
    var ok = document.createElement('button');
    ok.id = 'gi-accept'; ok.type = 'button'; ok.textContent = 'قبول';
    ok.style.cssText = 'background:#fff;color:#c0392b;border:0;border-radius:8px;padding:8px 14px;font-weight:700;margin:0 6px;cursor:pointer';
    var no = document.createElement('button');
    no.id = 'gi-reject'; no.type = 'button'; no.textContent = 'رفض';
    no.style.cssText = 'background:transparent;color:#fff;border:1px solid #fff;border-radius:8px;padding:8px 14px;cursor:pointer';
    no.onclick = function () {
      try { sessionStorage.setItem('dismissedInvite', baseId183(v.id)); } catch (e) {}
      bar.remove();
    };
    ok.onclick = function () {
      try {
        sessionStorage.setItem('dismissedInvite', baseId183(v.id));
        sessionStorage.setItem('liveGuestAccept', '1');
        sessionStorage.setItem('liveGuestStarted', '1');
        sessionStorage.setItem('liveGuestMode', inv.mode);
        sessionStorage.setItem('liveGuestShape', inv.shape);
        localStorage.setItem('liveChosenShape', inv.shape);
      } catch (e) {}
      bar.remove();
      if (/sahati\.html$/.test(location.pathname)) {
        location.hash = 'view-live';
        location.reload();
      } else {
        location.href = 'sahati.html#view-live';
      }
    };
    bar.appendChild(txt); bar.appendChild(ok); bar.appendChild(no);
    (document.body || document.documentElement).appendChild(bar);
    try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
  }
  function poll() { /* live172: إغلاق البث يزيل الشريط ولو الصفحة بالخلفية */
    var me = identity();
    if (!me) return;
    fetch(FB + '?x=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (shownId126 && !shownViaMessages143) {
          var still = false;
          if (d) for (var kk in d) if (kk !== me && d[kk] && d[kk].t === 'presence' && baseId183(d[kk].id) === shownId126) still = true; /* live172: تأكيد الوصول في خانة المدعو نفسه لا يُبقي الشريط بعد إغلاق البث */
          if (!still) { var bb = document.getElementById('global-invite-bar'); if (bb) bb.remove(); shownId126 = ''; }
        }
        if (!d) return;
        for (var k in d) {
          var v = d[k];
          if (!v || !v.id || String(v.id).indexOf('invite') !== 0) continue;
          if (v.fromId === me) continue;
          if (Date.now() - (v.ts || 0) > 300000) continue;
          if (dismissed(v.id)) continue;
          var inv = parseInvite(v.id);
          if (!inv) continue;
          if (onStage142()) continue; /* live172: على المسرح لا شريط */
          var mine = inv.to === 'all' || inv.to === me || inv.to.replace(/-/g, '') === me.replace(/-/g, '') ||
            (inv.to === 'ehab' && /ehab|ihab/.test(me));
          if (!mine) continue;
          if (onStage142()) { save163(v, inv); continue; }
          show(v, inv);
          return;
        }
      }).catch(function () {});
  }
  /* live144: الدعوة تصل عبر messages (كتابة presence بمفتاح
     «المضيف-المدعو» مرفوضة 401). نفس قواعد live142: مرة واحدة،
     ولا عرض لمن على المسرح. */
  window.__sahatiLive143Receiver = true;
  function pollMessages143() {
    if (document.hidden) return;
    var me = identity();
    if (!me || onStage142()) return;
    var url = FB.replace(/\/presence\.json$/, '/messages.json') +
      '?orderBy=%22ts%22&startAt=' + (Date.now() - 300000);
    fetch(url, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        var keys = Object.keys(d).sort(function (a, b) { return (d[a].ts || 0) - (d[b].ts || 0); });
        for (var i = 0; i < keys.length; i++) {
          var v = d[keys[i]];
          if (!v || v.t !== 'invite' || !v.id) continue;
          if (v.fromId === me) continue;
          if (Date.now() - (v.ts || 0) > 300000) continue;
          if (dismissed(v.id)) continue;
          var inv = parseInvite(v.id);
          var mode = inv ? inv.mode : String(v.mode || 'visual').split('-')[0];
          var shape = inv ? inv.shape : String(v.shape || String(v.mode || '').split('-')[1] || '4');
          var to = v.toId || (inv && inv.to) || '';
          var mine = to === me || to.replace(/-/g, '') === me.replace(/-/g, '') ||
            (to === 'ehab' && /ehab|ihab/.test(me));
          if (!mine) continue;
          if (onStage142()) return;
          /* live172: الشريط ثابت لا يختفي لأنه شوهد */
          shownViaMessages143 = true;
          show(v, { to: to, mode: mode, shape: shape });
          return;
        }
      }).catch(function () {});
  }
  /* live172-online-everywhere: العضو الأونلاين في أي صفحة ينشر حضوره
     فيظهر بقائمة المضيف (أبو مهند كان أونلاين ولا يراه محمد لأن الحضور
     كان يُنشر من صفحتي فقط). لا نكتب فوق دعوة حية في خانة المضيف نفسه. */
  function heartbeat172() {
    if (/sahati\.html$/.test(location.pathname)) return; /* live251-presence-invite: بالموقع ولو بالخلفية online */
    var me = identity(); if (!me) return;
    var slot = FB.replace(/\/presence\.json$/, '/presence/') + encodeURIComponent(me) + '.json';
    fetch(slot + '?x=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (cur) {
      if (cur && cur.t === 'presence' && /^invite\./.test(cur.id || '') && Date.now() - (cur.ts || 0) < 300000) return;
      return fetch(slot, { method: 'PUT', headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ t: 'presence', id: 'p' + Date.now().toString(36), from: ls('sahatiName') || ls('arenaName') || me, fromId: me, ts: Date.now() }) });
    }).catch(function () {});
  }
  heartbeat172(); setInterval(heartbeat172, 15000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) heartbeat172(); });
  setInterval(pollMessages143, 2000);
  pollMessages143();
  setInterval(poll, 2000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) poll(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poll);
  else poll();
})();

/* live211-member-photo-article-video: المقاطع القصيرة تصل فعلاً، وفيديو العضو يبثّ ويظهر عند محمد */
/* live200-member-photo-presence: محمد 26 كانون الأول 01:26 ولا واحد إله
   صورة. السبب بدليل من القاعدة الحقيقية: سجلات members الأربعة بلا حقل
   صورة، وكتابة الصورة إلى members مرفوضة 401 (PATCH وPUT بحقل photo)،
   فرفع live198/live199 لم يصل قط مهما فتح العضو الموقع. القناة الوحيدة
   المثبتة كتابةً هي presence بخمسة حقول بالضبط t/id/from/fromId/ts
   (live183، والدعوة والشكل والأعلام والشات تمرّ في ذيل id). فالصورة
   تُصغّر وتُقسّم مقاطع في ذيل id حضور صاحبها نفسه دورياً، وكل صفحة
   عند محمد تجمع المقاطع وتحفظ الصورة على جهازه وتطلعها بالأعضاء
   وبصفحة العضو. لا تُكتب فوق دعوة حية في خانة صاحبها. */
(function(){'use strict';if(window.__live200MemberPhoto)return;window.__live200MemberPhoto=true;
var FB200='https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/presence';
var NAME200={'ehab':'ايهاب عمر','fawzan':'فوزان ملص','fusion':'يزيد','lain':'لين','nouf':'نوف','abu-mohannad':'أبو مهند','deniz':'Deniz','bassam-mustafa':'بسام مصطفى','aziz-labrahmi':'عزيز لبراهمي','rabia':'Rabia','ilham':'Ilham' /* live270-ilham-member */,'issam':'عصام','ayoub-safari':'ايوب سفاري' /* live288-members */,'issam':'عصام','ayoub-safari':'ايوب سفاري' /* live288-members */,'issam':'عصام','ayoub-safari':'ايوب سفاري' /* live288-members */,'issam':'عصام','ayoub-safari':'ايوب سفاري' /* live288-members */}; /* live250-rabia-member */
var SLUG200={'ايهاب':'ehab','فوزان':'fawzan','يزيد':'fusion','اندماج':'fusion','لين':'lain','نوف':'nouf','ابو':'abu-mohannad','ابومهند':'abu-mohannad','عصام':'abu-mohannad','بسام':'bassam-mustafa','عزيز':'aziz-labrahmi','rabia':'rabia','رابيا':'rabia', /* live250-rabia-member */'deniz':'deniz','دينيز':'deniz','ايوب':'ayoub-safari','issam':'issam','ayoub':'ayoub-safari' /* live288-members: عصام وحده يبقى أبو مهند تاريخياً، والجديد بمعرّفه issam */,'ايوب':'ayoub-safari','issam':'issam','ayoub':'ayoub-safari' /* live288-members: عصام وحده يبقى أبو مهند تاريخياً، والجديد بمعرّفه issam */,'ايوب':'ayoub-safari','issam':'issam','ayoub':'ayoub-safari' /* live288-members: عصام وحده يبقى أبو مهند تاريخياً، والجديد بمعرّفه issam */,'ايوب':'ayoub-safari','issam':'issam','ayoub':'ayoub-safari' /* live288-members: عصام وحده يبقى أبو مهند تاريخياً، والجديد بمعرّفه issam */,'ehab':'ehab','ihab':'ehab','yazid':'fusion','fawzan':'fawzan','abu':'abu-mohannad','mohammed':'mohammed-fadi-alhaffar', /* live213-photo-first */'محمد':'mohammed-fadi-alhaffar','نورا':'noura','نورة':'noura','noura':'noura'}; /* live277-owner-rules */ /* live203-member-photo-identity */
function ls200(k){try{return (localStorage.getItem(k)||'').trim();}catch(e){return '';}}
function c200(v){return String(v||'').trim().toLowerCase().replace(/\s+/g,' ').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي');}
function slugOf200(name,id){
  if(id&&NAME200[id.toLowerCase()])return id.toLowerCase();
  var first=c200(name).split(' ')[0];
  if(SLUG200[first])return SLUG200[first];
  for(var k in SLUG200){if(c200(name).indexOf(k)===0)return SLUG200[k];}
  return id||'';
}
function own200(){
  /* live250-rabia-member: اسم محمد الموروث من رابط الدعوة لا يبتلع اسم
     العضو الحقيقي المحفوظ بمفتاح آخر (Rabia ظهرت محمداً وVIP) */
  var cand250=[ls200('sahatiName'),ls200('arenaName'),ls200('sahatiMemberName'),ls200('memberName'),ls200('sahatiMember'),ls200('ownName')].filter(function(n){return n&&!/^\d+$/.test(String(n).trim())&&String(n).trim()!=='اكتب اسمك';}); /* live268-name-heal */
  var isHost250=function(n){return /^(محمد فادي الحفار|محمد فادي|mohammed fadi al-haffar)$/i.test(String(n||'').trim());};
  var real250=cand250.filter(function(n){return !isHost250(n);})[0];
  var name=(real250&&cand250.some(isHost250))?real250:(cand250[0]||'');
  if(real250&&cand250.some(isHost250)){try{localStorage.setItem('sahatiName',real250);localStorage.setItem('arenaName',real250);localStorage.setItem('sahatiMember',real250);}catch(e){}} /* live203-member-photo-identity */
  var id=ls200('sahatiMemberId');
  if(name&&NAME200[name.toLowerCase()]){id=name.toLowerCase();name=NAME200[id];}
  if(!name&&id)name=NAME200[id.toLowerCase()]||'';
  var slug=slugOf200(name,id);
  try{if(SLUG211[slug])localStorage.setItem('sahatiSlug212',slug);else{var st212=localStorage.getItem('sahatiSlug212')||'';if(SLUG211[st212])slug=st212;}}catch(e){} /* live212: تغيير الاسم لا يقطع صفحته */
  return {name:name,id:id||slug,slug:slug};
}
/* ---- الإرسال: مقاطع الصورة في حضور صاحبها ---- */
var payloads200=[],payIdx200=0,chunkIdx200=0,sendStart200=Date.now();
function shrink200(src,cb){shrinkTo211(src,160,0.72,cb);}
function shrinkTo211(src,maxPx,q211,cb){
  if(!src){cb('');return;}
  var img=new Image(); try{img.crossOrigin='anonymous';}catch(e){} /* live203-member-photo-small-chunks */
  var done213=false;function fin213(v){if(done213)return;done213=true;cb(v);}
  setTimeout(function(){fin213('');},8000); /* live213-photo-first: تصغير عالق لا يحبس الإرسال */
  img.onload=function(){try{
    var scale=Math.min(1,maxPx/Math.max(img.naturalWidth,img.naturalHeight));
    var canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
    fin213(canvas.toDataURL('image/jpeg',q211));
  }catch(e){fin213('');}};
  img.onerror=function(){fin213('');};
  img.src=src;
}
function hashOf200(str){var h=5381;for(var i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return h.toString(36);}
function b64utf200(str){return btoa(unescape(encodeURIComponent(str)));}
function chunksOf200(b64){var out=[];for(var j=0;j<b64.length;j+=84)out.push(b64.slice(j,j+84));return out;} /* live211-chunk-id-limit: قواعد Firebase ترفض id أطول من 120 حرفاً (مثبت: 120 يقبل و121 يرفض 401)، والمقاطع 400 كانت تُرفض كلها بصمت فلم تصل صورة ولا مقال قط */
var KIND211={'photo200':'p','art200':'a','del200':'d','id200':'i'};var KIND211R={'p':'photo200','a':'art200','d':'del200','i':'id200'}; /* live212-member-vip-identity: الاسم والنبذة يبثّان مثل الصورة والمقال، فلا ربط بساحة الموقع */
var SLUG211={'ehab':'eh','fawzan':'fw','fusion':'fu','lain':'ln','nouf':'nf','abu-mohannad':'am','deniz':'dz','bassam-mustafa':'bm','aziz-labrahmi':'az','rabia':'rb','ilham':'il' /* live270-ilham-member */,'issam':'is','ayoub-safari':'ay' /* live288-members */,'issam':'is','ayoub-safari':'ay' /* live288-members */,'issam':'is','ayoub-safari':'ay' /* live288-members */,'issam':'is','ayoub-safari':'ay' /* live288-members */, /* live250-rabia-member */'mohammed-fadi-alhaffar':'mf'};
var SLUG211R={};for(var sk211 in SLUG211)SLUG211R[SLUG211[sk211]]=sk211;
function deleted202(){try{var d=JSON.parse(localStorage.getItem('sahatiArticlesDeleted202')||'[]');return Array.isArray(d)?d:[];}catch(e){return[];}}
function ownArticles200(me){
  var arts=[];
  try{arts=JSON.parse(localStorage.getItem('sahatiArticles200')||'[]');}catch(e){}
  if(!Array.isArray(arts))arts=[];
  /* منشورات قديمة على جهاز صاحبها (مقالا إيهاب) تُبثّ أيضاً فتطلع عند محمد */
  try{
    var legacy=JSON.parse(localStorage.getItem('sahatiPosts')||'[]');
    if(Array.isArray(legacy))legacy.forEach(function(post,i){
      var title=typeof post==='string'?post:(post.title||post.text||post.post||post.t||''); /* live211-member-video: منشور الفيديو مفاتيحه t/p/v/poster/at وكانت تُهمل فلا يبثّ */
      var vid211=typeof post==='string'?'':(post.v||post.video||'');
      if(!title&&!vid211)return;
      arts.push({id:'legacy-'+hashOf200(title+vid211.slice(0,80)),title:title||'فيديو',body:typeof post==='string'?'':(post.body||post.excerpt||''),html:typeof post==='string'?'':(post.h||post.html||''), /* live227-article-editor */image:typeof post==='string'?'':(post.image||post.photo||post.p||''),video:vid211,poster:typeof post==='string'?'':(post.poster||''),ts:typeof post==='string'?0:(post.ts||(post.at?Date.parse(post.at)||0:0))});
    });
  }catch(e){}
  var delIds=deleted202().map(function(d){return d.id;});
  arts.sort(function(a,b){return (b.ts||0)-(a.ts||0);}); /* live217-member-video: الجديد أولاً فمنشور الفيديو لا يسقط من أول 12 */
  return arts.filter(function(a){return delIds.indexOf(a.id)<0;}).slice(0,12);
}
/* live211-member-video: فيديو كبير يُضغط بالمتصفح نفسه لنسخة صغيرة تبثّ بالمقاطع، والصغير يبثّ كما هو */
function smallVideo211(src,cb,vip218){ /* live218-long-video-vip: فيديو إيهاب 3 ميجا، والطويل متاح للـVIP على الأقل؛ الميزانية على قدر المدة لا سقف واحد يخنق الطويل، والصوت يُحمل مع الصورة إن أمكن */
  if(!src){cb('');return;}
  if(/^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]+$/.test(src)){cb(src);return;} /* live218: رابط يوتيوب الطويل يمرّ كما هو، حجمه صفر تقريباً */
  if(src.length<=260000){cb(src);return;}
  var key211='sahatiVideoSmall218:'+(vip218?'vip:':'')+hashOf200(src.slice(0,2000))+':'+src.length;
  try{var cached211=localStorage.getItem(key211);if(cached211){cb(cached211);return;}}catch(e){}
  var maxOut218=vip218?720000:400000;
  var attempts218=vip218?[{dim:360,fps:12,scale:1},{dim:240,fps:10,scale:0.7},{dim:176,fps:8,scale:0.45}]
                        :[{dim:240,fps:10,scale:1},{dim:176,fps:8,scale:0.65}];
  var try218=function(ai){
    if(ai>=attempts218.length){cb('');return;}
    var opt218=attempts218[ai];
    try{
      var v211=document.createElement('video');v211.muted=true;v211.playsInline=true;v211.preload='auto';
      var done211=false;
      var finish211=function(out){
        if(done211)return;done211=true;try{v211.pause();}catch(e){}
        if(out&&out.length<=maxOut218){try{localStorage.setItem(key211,out);}catch(e){}cb(out);}
        else try218(ai+1);
      };
      v211.onloadedmetadata=function(){
        try{
          if(!v211.captureStream||typeof MediaRecorder==='undefined'){finish211('');return;}
          var dur218=isFinite(v211.duration)&&v211.duration>0?v211.duration:60;
          var budget218=Math.min(vip218?640000:360000,Math.max(115000,Math.round(dur218*(vip218?15000:9000)*opt218.scale))); /* live218: ~15 ألف حرف بالثانية للـVIP، فخمس دقائق تخرج نسخة كاملة لا مقصوصة */
          var sc211=Math.min(1,opt218.dim/Math.max(v211.videoWidth||opt218.dim,v211.videoHeight||opt218.dim));
          var cv211=document.createElement('canvas');cv211.width=Math.max(2,Math.round((v211.videoWidth||opt218.dim)*sc211));cv211.height=Math.max(2,Math.round((v211.videoHeight||opt218.dim)*sc211));
          var cx211=cv211.getContext('2d');var stream211=cv211.captureStream(opt218.fps);
          try{var vs218=v211.captureStream();vs218.getAudioTracks().forEach(function(t){stream211.addTrack(t);});}catch(e){} /* live218: صوت الفيديو مع صورته */
          var mime211=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'].filter(function(m){try{return MediaRecorder.isTypeSupported(m);}catch(e){return false;}})[0];
          if(!mime211){finish211('');return;}
          var bps218=Math.max(36000,Math.min(500000,Math.round(budget218*6/Math.max(1,dur218))));
          var rec211=new MediaRecorder(stream211,{mimeType:mime211,videoBitsPerSecond:bps218});var parts211=[];
          rec211.ondataavailable=function(e){if(e.data&&e.data.size)parts211.push(e.data);};
          rec211.onstop=function(){var blob211=new Blob(parts211,{type:mime211.split(';')[0]});var rd211=new FileReader();rd211.onload=function(){finish211(String(rd211.result||''));};rd211.onerror=function(){finish211('');};rd211.readAsDataURL(blob211);};
          var draw211=function(){if(done211)return;try{cx211.drawImage(v211,0,0,cv211.width,cv211.height);}catch(e){} if(!v211.ended&&!v211.paused)requestAnimationFrame(draw211);};
          v211.onended=function(){try{rec211.stop();}catch(e){finish211('');}};
          setTimeout(function(){try{rec211.stop();}catch(e){finish211('');}},Math.min(1800000,(dur218+60)*1000)); /* live218: المهلة على قدر المدة بلا سقف خمس دقائق */
          rec211.start(500);v211.play().then(draw211).catch(function(){finish211('');});
        }catch(e){finish211('');}
      };
      v211.onerror=function(){finish211('');};
      v211.src=src;
    }catch(e){try218(ai+1);}
  };
  try218(0);
}
function prepare200(){
  var me=own200(),src=ls200('sahatiPhoto');
  if(!me.name||!me.slug)return;
  var arts=ownArticles200(me);
  var bio212=ls200('sahatiBio');var birthday224=ls200('sahatiBirthday224'),city224=ls200('sahatiCity224'); /* live224-pencil-identity */
  var ownerPhotos214={};try{ownerPhotos214=JSON.parse(localStorage.getItem('sahatiOwnerPhoto214')||'{}');}catch(e){} /* live214-owner-photo: صاحب الموقع يحط صورة العضو بداله مؤقتاً */
  var mark=me.slug+'|'+me.name+'|'+bio212+'|'+birthday224+'|'+city224+'|'+src.length+'|'+src.slice(-24)+'|'+arts.map(function(a){return a.id+(a.ts||0)+((a.video||'').length);}).join(',')+'|'+deleted202().map(function(d){return d.id+(d.slug||'');}).join(',')+'|'+Object.keys(ownerPhotos214).map(function(k){return k+ownerPhotos214[k].length;}).join(',');
  if(prepare200.mark===mark)return;prepare200.mark=mark;
  var list=[];
  prepare200.pending211=0;
  arts.forEach(function(a){
    if(!a||!a.id||!a.title)return;
    var build211=function(img211,vid211,poster211,final217){ /* live217-member-video */
      var mk217=function(im217,po217){return b64utf200(JSON.stringify({id:a.id,title:String(a.title).slice(0,300),body:String(a.body||'').slice(0,4000),html:String(a.html||'').slice(0,12000), /* live227-article-editor: التنسيق ينتشر مع المقال */image:/^data:image\//.test(im217||'')?im217:'',video:(/^data:video\//.test(vid211||'')||/^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]+$/.test(vid211||''))?vid211:'' /* live218-long-video-vip */,poster:/^data:image\//.test(po217||'')?po217:'',ts:(a.ts||0)+(vid211?1:0)}));};
      var payload=mk217(img211,poster211);
      if(payload.length>980000)payload=mk217('',poster211);
      if(payload.length>980000)payload=mk217('','');
      if(payload.length>980000)return;
      list.push({kind:'art200',aid:a.id,hash:hashOf200(payload),chunks:chunksOf200(payload)});
      payloads200=list;
      sendChunk200(); /* live217: الفيديو يطلع فور جاهزيته بلا انتظار دورة */
      if(final217&&vidRaw211&&!vid211){ /* live217: ضغط فشل لا يعني فيديو ضاع للأبد؛ إعادة بعد قليل */
        prepare200.retry217=prepare200.retry217||{};
        if((prepare200.retry217[a.id]||0)<3){prepare200.retry217[a.id]=(prepare200.retry217[a.id]||0)+1;
          setTimeout(function(){prepare200.mark='';try{localStorage.removeItem('sahatiPhotoSent218');}catch(e){}sendChunk200();},20000);}
      }
    };
    var img211=/^data:image\//.test(a.image||'')?a.image:'';
    var poster211=/^data:image\//.test(a.poster||'')?a.poster:'';
    var vidRaw211=/^data:video\//.test(a.video||'')?a.video:(/^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]+$/.test(a.video||'')?a.video:''); /* live218-long-video-vip */
    var vip218=['ehab','fusion','abu-mohannad','deniz','lain','mohammed-fadi-alhaffar'] /* live270-leen-vip */ /* live239-deniz-vip */.indexOf(me.slug)>-1;
    var steps211=[];
    if(img211.length>24000)steps211.push(function(next){shrinkTo211(img211,360,0.68,function(d){img211=d||'';next();});});
    if(poster211.length>16000)steps211.push(function(next){shrinkTo211(poster211,240,0.68,function(d){poster211=d||'';next();});});
    if(vidRaw211&&vidRaw211.indexOf('data:')===0)steps211.push(function(next){smallVideo211(vidRaw211,function(d){vidRaw211=d||'';next();},vip218);}); /* live218-long-video-vip */
    if(!steps211.length){build211(img211,vidRaw211,poster211,true);return;}
    if(vidRaw211&&vidRaw211.indexOf('data:')===0)build211(img211,'',poster211.length<=16000?poster211:'',false); /* live217-member-video: المقال يصل فوراً كالمقالات ثم يلحقه الفيديو فيحلّ محله */
    prepare200.pending211++;
    var run211=function(i){if(i>=steps211.length){prepare200.pending211--;build211(img211,vidRaw211,poster211,true);return;}steps211[i](function(){run211(i+1);});};
    run211(0);
  });
  var idTs212=parseInt(ls200('sahatiIdentityTs212')||'0',10)||0;
  if(!idTs212){idTs212=Date.now();try{localStorage.setItem('sahatiIdentityTs212',String(idTs212));}catch(e){}}
  var idPay212=b64utf200(JSON.stringify({name:me.name,bio:bio212,birthday:birthday224,city:city224,ts:idTs212})); /* live224-pencil-identity */
  list.push({kind:'id200',aid:'id',hash:hashOf200(idPay212),chunks:chunksOf200(idPay212)});
  deleted202().slice(0,12).forEach(function(d){
    if(!d||!d.id)return;
    var dp=b64utf200(JSON.stringify({id:d.id,ts:d.ts||0}));
    list.push({kind:'del200',aid:d.id,slug214:d.slug||'',hash:hashOf200(dp),chunks:chunksOf200(dp)}); /* live214-site-owner */
  });
  if(me.slug==='mohammed-fadi-alhaffar'){Object.keys(ownerPhotos214).forEach(function(k){var v=ownerPhotos214[k];if(!v||k===me.slug)return;var b=v.split(',')[1]||'';if(b)list.push({kind:'photo200',aid:'',slug214:k,hash:hashOf200(b),chunks:chunksOf200(b)});});} /* live214-owner-photo */
  if(me.slug==='mohammed-fadi-alhaffar'||me.slug==='noura'){ /* live277-owner-rules live224-owner-member-video-identity */
    try{var oi224=JSON.parse(localStorage.getItem('sahatiOwnerIdentity224')||'{}');Object.keys(oi224).forEach(function(k){var v=oi224[k];if(!v||k===me.slug||!v.name)return;var p224=b64utf200(JSON.stringify({name:v.name,bio:v.bio||'',birthday:v.birthday||'',city:v.city||'',ts:v.ts||Date.now()}));list.push({kind:'id200',aid:'id',slug214:k,hash:hashOf200(p224),chunks:chunksOf200(p224)});});}catch(e){}
    try{var oa277=JSON.parse(localStorage.getItem('sahatiOwnerArticles277')||'{}');Object.keys(oa277).forEach(function(k){(oa277[k]||[]).forEach(function(a){if(!a||!a.id||!a.title)return;var p277=b64utf200(JSON.stringify({id:a.id,title:String(a.title).slice(0,300),body:String(a.body||'').slice(0,4000),html:String(a.html||'').slice(0,12000),image:/^data:image\//.test(a.image||'')?a.image:'',video:a.video||'',poster:a.poster||'',ts:a.ts||Date.now()}));if(p277.length<=980000)list.push({kind:'art200',aid:a.id,slug214:k,hash:hashOf200(p277),chunks:chunksOf200(p277)});});});}catch(e){} /* live277-owner-rules */
    try{var ov224=JSON.parse(localStorage.getItem('sahatiOwnerVideos224')||'{}');Object.keys(ov224).forEach(function(k){(ov224[k]||[]).forEach(function(a){if(!a||!a.id||!a.title)return;var p224=b64utf200(JSON.stringify({id:a.id,title:String(a.title).slice(0,300),body:'',image:'',video:a.video||'',poster:a.poster||'',ts:a.ts||Date.now()}));if(p224.length<=980000)list.push({kind:'art200',aid:a.id,slug214:k,hash:hashOf200(p224),chunks:chunksOf200(p224)});});});}catch(e){}
  }
  payloads200=list;payIdx200=0;chunkIdx200=0;
  if(me.slug!=='mohammed-fadi-alhaffar'&&src){ /* live203: صورة بأي صيغة محفوظة لا data: فقط */
    prepare200.photoPending=true; /* live202: لا إرسال قبل جاهزية الصورة */
    shrink200(src,function(dataUrl){
      prepare200.photoPending=false;
      if(!dataUrl&&/^data:image\//.test(src)&&src.length<400000)dataUrl=src; /* live213-photo-first */
      if(!dataUrl){prepare200.mark='';return;}
      var b64=dataUrl.split(',')[1]||'';
      payloads200.unshift({kind:'photo200',aid:'',hash:hashOf200(b64),chunks:chunksOf200(b64)});
      sendChunk200(); /* live213-photo-first: الصورة تطلع فوراً بلا دورة طويلة */
    });
  }
}
/* live202-photo-persistent-slots: كل مقطع في خانة حضور مستقلة تبقى
   محفوظة (المفتاح=fromId كما تفرض القاعدة)، فلا يلزم أن يكون محمد
   فاتحاً بنفس لحظة صاحب الصورة؛ يجمعها متى فتح. خانة صاحب الصورة
   نفسها لا تُمسّ، فحضوره ودعوته لا يتأثران. */
var sending202=false;
function sendChunk200(){
  if(sending202)return;
  if(document.body&&document.body.getAttribute('data-sahati-view')==='live')return;
  prepare200();
  /* live213-photo-first: الجاهز يُرسل الآن، ومقال/فيديو عالق لا يحبس الصورة والهوية */
  if(!payloads200.length)return;
  var me=own200();if(!me.id||!me.slug)return;
  var mark202=me.slug+'|'+payloads200.map(function(x){return x.kind+x.hash+x.chunks.length;}).join(',');
  try{
    var sent202=JSON.parse(localStorage.getItem('sahatiPhotoSent218')||'{}');
    if(sent202.mark===mark202&&Date.now()-(sent202.ts||0)<21600000)return;
  }catch(e){}
  sending202=true;
  var jobs=[];
  payloads200.slice().sort(function(x,y){return x.chunks.length-y.chunks.length;}).forEach(function(pay){ /* live217-member-video: المقالات الصغيرة تصل أولاً والفيديو يكمل بعدها بلا قطع */
    pay.chunks.forEach(function(data,i){
      jobs.push({pay:pay,i:i,data:data});
    });
  });
  jobs=jobs.slice(0,30000); /* live217-member-video: قطع 6000 كان يبتر مقاطع الفيديو فلا يكتمل عند محمد أبداً */
  var done=0,failed=0,retried203={};
  function one203(job,cb){
    var pay=job.pay;
    var slotId=me.id+'-x'+pay.hash+'-'+job.i;
    var id=KIND211[pay.kind]+'.'+(SLUG211[pay.slug214||me.slug]||pay.slug214||me.slug)+'.' /* live214-site-owner: الحذف يُبث تحت اسم صاحب المقال */+(pay.aid?hashOf200(pay.aid):'0')+'.'+job.i+'.'+pay.chunks.length+'.'+pay.hash+'.'+job.data; /* live211: id كله تحت 120 حرفاً */
    fetch(FB200+'/'+encodeURIComponent(slotId)+'.json',{method:'PUT',headers:{'Content-Type':'text/plain'},
      body:JSON.stringify({t:'presence',id:id,from:me.name,fromId:slotId,ts:Date.now()})})
      .then(function(r){return r.json().catch(function(){return {};}).then(function(j){cb(r.ok&&!j.throttled);});})
      .catch(function(){cb(false);});
  }
  function next202(){
    if(done+failed>=jobs.length){
      sending202=false;
      if(!failed){try{localStorage.setItem('sahatiPhotoSent218',JSON.stringify({mark:mark202,ts:Date.now()}));}catch(e){}}
      return;
    }
    var batch=jobs.slice(done+failed,done+failed+8),left=batch.length; /* live217-member-video: ثمانية مقاطع معاً وإعادة مرة */
    batch.forEach(function(job){
      one203(job,function(ok){
        if(ok)done++;
        else if(!retried203[job.pay.hash+'-'+job.i]){retried203[job.pay.hash+'-'+job.i]=1;
          setTimeout(function(){one203(job,function(ok2){if(ok2)done++;else failed++;if(--left===0)setTimeout(next202,25);});},700);return;}
        else failed++;
        if(--left===0)setTimeout(next202,25);
      });
    });
  }
  next202();
}
/* ---- الاستقبال: تجميع وحفظ وإظهار ---- */
var partial200={};
function cache200(){
  try{return JSON.parse(localStorage.getItem('sahatiPhotoCache200')||'{}');}catch(e){return {};}
}
var artMem217={}; /* live217-member-video: المقالات المجموعة تبقى بالذاكرة الحية ولو امتلأت مساحة الجهاز فلم تُحفظ */
function saveArtCache217(ac){
  try{localStorage.setItem('sahatiArticlesCache200',JSON.stringify(ac));return true;}catch(e){}
  try{var slim={};Object.keys(ac).forEach(function(k){slim[k]=(ac[k]||[]).slice(0,6).map(function(a){var c={};for(var f in a)c[f]=a[f];delete c.poster;return c;});});
    localStorage.setItem('sahatiArticlesCache200',JSON.stringify(slim));return true;}catch(e){}
  try{var slim2={};Object.keys(ac).forEach(function(k){slim2[k]=(ac[k]||[]).slice(0,4).map(function(a){var c={};for(var f in a)c[f]=a[f];delete c.poster;if(!c.video)delete c.image;return c;});});
    localStorage.setItem('sahatiArticlesCache200',JSON.stringify(slim2));return true;}catch(e){}
  return false;
}
function artCache200(){
  try{return JSON.parse(localStorage.getItem('sahatiArticlesCache200')||'{}');}catch(e){return {};}
}
function esc200(v){return String(v||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function renderArticles200(){
  var head=document.querySelector('.member-head');if(!head)return;
  var slug='';
  try{slug=new URLSearchParams(location.search).get('member')||'';}catch(e){}
  /* live277-articles-return: رابط بأي اسم مستعار يفتح مقالات صاحبه */
  var ALIAS277={'ihab':'ehab','إيهاب':'ehab','ايهاب':'ehab','mohammed':'mohammed-fadi-alhaffar','mohammad':'mohammed-fadi-alhaffar','محمد':'mohammed-fadi-alhaffar','yazid':'fusion','leann':'lain','leen':'lain'};
  if(ALIAS277[slug])slug=ALIAS277[slug];
  if(!slug){var h1=head.querySelector('h1');slug=slugOf200(h1?h1.textContent.replace('ساحة ',''):'','');}
  var arts=(artCache200()[slug]||[]).slice();
  (artMem217[slug]||[]).forEach(function(a){var ex=null;arts.forEach(function(x){if(x.id===a.id)ex=x;});
    if(!ex)arts.push(a);else if((a.ts||0)>(ex.ts||0)||((a.ts||0)===(ex.ts||0)&&(a.video||'').length>(ex.video||'').length))arts[arts.indexOf(ex)]=a;}); /* live247-no-shake-comments: لا رجوع لنسخة أقدم أو أقصر */
  arts.sort(function(a,b){return (b.ts||0)-(a.ts||0);});
  /* مقالات صاحب الصفحة على جهازه نفسه تطلع فوراً */
  var me=own200();
  if(me.slug===slug){
    ownArticles200(me).forEach(function(a){
      if(a&&a.id&&!arts.some(function(x){return x.id===a.id;}))arts.push(a);
    });
    arts.sort(function(a,b){return (b.ts||0)-(a.ts||0);});
  }
  if(!arts.length)return;
  var sig=arts.map(function(a){return a.id+(a.ts||0)+((a.title||'').length)+((a.body||'').length)+((a.html||'').length)+((a.video||'').length)+((a.image||'').length);}).join(',') /* live247-no-shake-comments */ /* live227-article-editor */ /* live217-member-video: وصول الفيديو يعيد الرسم */+'|'+(me.slug===slug?'own':(me.slug==='mohammed-fadi-alhaffar'?'owner214':''));
  var grid=document.querySelector('.grid');
  if(!grid){
    grid=document.createElement('div');grid.className='grid';
    var empty=document.querySelector('.empty');if(empty)empty.remove();
    head.parentNode.insertBefore(grid,head.nextSibling);
  }
  if(grid.dataset.art200===sig)return;grid.dataset.art200=sig;
  var old=grid.querySelectorAll('.article200,.article-poster-sep205');old.forEach(function(el){el.remove();}); /* live205-article-poster-share */
  var own202=(me.slug===slug); var siteOwner214=(me.slug==='mohammed-fadi-alhaffar'||me.slug==='noura'); /* live277-owner-rules: محمد ونورا يحذفان ويصلحان أي مقال */
  var html=arts.map(function(a){
    return '<article class="post article200" id="article-'+esc200(a.id)+'" data-aid="'+esc200(a.id)+'" style="margin:0">'+
      (/^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]+$/.test(a.video||'')?'<span class="img"><iframe src="'+a.video+'" title="فيديو يوتيوب" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" style="width:100%;aspect-ratio:16/9;display:block;border:0;background:#000"></iframe></span>' /* live218-long-video-vip live247: التعليق خارج نص HTML فلا يظهر بالمقال */:(/^data:video\//.test(a.video||'')?'<span class="img"><video controls playsinline preload="metadata" style="width:100%;display:block" src="'+a.video+'"'+(/^data:image\//.test(a.poster||'')?' poster="'+a.poster+'"':'')+'></video></span>':(/^data:image\//.test(a.image||'')?'<span class="img"><img src="'+a.image+'" alt=""></span>':'')))+
      '<div class="body"><h2>'+esc200(a.title)+'</h2>'+
      (a.body?'<p class="post-text" style="white-space:pre-wrap">'+((a.html&&window.__editor227)?window.__editor227.sanitize(a.html):esc200(a.body))+'</p>':'')+ /* live227-article-editor */
      ((own202||siteOwner214)?'<div style="display:flex;gap:.6rem;margin-top:.8rem">'+((own202||siteOwner214)?'<button type="button" data-edit202="'+esc200(a.id)+'" style="flex:1;border-radius:999px;padding:.7rem;font:inherit;font-weight:900;cursor:pointer;background:#fff;border:2px solid #d9b45b;color:#17301f">عدّل المقال ✏️</button>':'')+'<button type="button" data-del202="'+esc200(a.id)+'" style="flex:1;border-radius:999px;padding:.7rem;font:inherit;font-weight:900;cursor:pointer;background:#fff;border:2px solid #d9a0a0;color:#8a1f1f">احذف المقال 🗑️</button></div>':'')+
      '<button type="button" data-share205="'+esc200(a.id)+'" style="display:block;width:100%;margin-top:.6rem;border:0;border-radius:999px;padding:.8rem;font:inherit;font-weight:900;cursor:pointer;background:#0b6b3a;color:#fff">شارك المقال 🔗</button>'+
      '</div><div class="lc241" data-lc247-placeholder="1" aria-hidden="true" style="min-height:64px"></div></article><div class="article-poster-sep205" /* live247-no-shake-comments: مكان الإعجاب والتعليقات محجوز من أول رسم */ aria-hidden="true" style="height:38px;background:#030b06;margin:-18px 0"></div>';
  }).join('');
  grid.insertAdjacentHTML('afterbegin',html);
  /* live205: رابط مشاركة المقال يفتح صفحة العضو عند المقال نفسه */
  try{
    var hash205=decodeURIComponent((location.hash||'').replace(/^#/,'')); 
    if(hash205.indexOf('article-')===0&&!window.__articleHash205){
      var target205=document.getElementById(hash205);
      if(target205){window.__articleHash205=hash205;[350,900,1700].forEach(function(ms){setTimeout(function(){var t=document.getElementById(hash205);if(t)t.scrollIntoView({block:'start'});},ms);});}
    }
  }catch(e){}
}
/* live240-names-no-shake: محمد 08:53 CET القائمة تهز إنجليزي/عربي.
   السبب: collect200 كل 1.5 ثانية يعيد كتابة الاسم والدور بالعربي،
   فتترجمهما صفحة اللغة بعده فتقلب الشاشة. الآن: لا كتابة إن لم
   يتغيّر شيء، والكتابة نفسها بلغة القارئ إن عُرفت. */
function tr240(v){try{return window.__name240?window.__name240(v):v;}catch(e){return v;}}
function setText240(el,want){
  if(!el)return;
  if(el.dataset&&el.dataset.live240===want)return;
  if(el.textContent===want){if(el.dataset)el.dataset.live240=want;return;}
  el.textContent=want;
  if(el.dataset)el.dataset.live240=want;
}
function apply200(){
  var cache=cache200();
  document.querySelectorAll('.member-chip,[data-sahati-member-name]').forEach(function(card){
    var slug=card.getAttribute('data-member-id')||card.getAttribute('data-member-slug')||'';
    if(!slug){var nm=card.getAttribute('data-sahati-member-name')||'';slug=slugOf200(nm,'');}
    var ph=cache[slug];if(!ph)return;
    var img=card.querySelector('img');
    if(!img){
      img=document.createElement('img');img.className='sahati-member-photo';
      img.style.cssText='width:40px;height:40px;border-radius:50%;object-fit:cover;display:block;margin:0 auto';
      card.insertBefore(img,card.firstChild);
      card.querySelectorAll('div,span').forEach(function(el){
        if(!el.children.length&&(el.textContent||'').trim().length<=2&&!el.classList.contains('sahati-corner-dot')&&!el.classList.contains('sahati-presence-dot'))el.style.display='none';
      });
    }
    if(img.getAttribute('src')!==ph){img.src=ph;img.alt=NAME200[slug]||slug;}
  });
  /* live212-members-list: صفحات الأعضاء بصورهم وأسمائهم كما غيّروها */
  var icL212={};try{icL212=JSON.parse(localStorage.getItem('sahatiIdentityCache212')||'{}');}catch(e){}
  document.querySelectorAll('.member-link').forEach(function(link212){
    var slugL212='';try{slugL212=new URL(link212.href).searchParams.get('member')||'';}catch(e){}
    if(!slugL212)return;
    var identL212=icL212[slugL212];
    if(identL212&&identL212.name&&!(slugL212!=='mohammed-fadi-alhaffar'&&/محمد فادي/.test(identL212.name))){ /* live250-rabia-member */var spans212=link212.querySelectorAll('span:not(.member-initial212)');var nameEl212=spans212[spans212.length-1];if(nameEl212)setText240(nameEl212,tr240(identL212.name+' — '+(['ehab','fusion','abu-mohannad','deniz','lain','mohammed-fadi-alhaffar'] /* live270-leen-vip */ /* live239-deniz-vip */.indexOf(slugL212)>-1?'VIP':(['issam','ayoub-safari'] /* live288-members: عضو معتمد بلا نجوم ولا VIP ولا بطاقات */.indexOf(slugL212)>-1?'عضو معتمد':'عضو مميز ⭐⭐⭐⭐⭐')))); /* live212-vip-slugs live240-names-no-shake */}
    var phL212=cache[slugL212];if(!phL212)return;
    var imgL212=link212.querySelector('img');
    if(!imgL212){imgL212=document.createElement('img');imgL212.alt=(identL212&&identL212.name)||slugL212;var iniL212=link212.querySelector('.member-initial212');if(iniL212)iniL212.replaceWith(imgL212);else link212.insertBefore(imgL212,link212.firstChild);}
    if(imgL212.getAttribute('src')!==phL212)imgL212.src=phL212;
  });
  var head=document.querySelector('.member-head');
  if(head){
    var h1=head.querySelector('h1');
    var slug2='';try{slug2=new URLSearchParams(location.search).get('member')||'';}catch(e){}
    if(!SLUG211[slug2])slug2=slugOf200(h1?h1.textContent.replace('ساحة ',''):'','');
    /* live212-member-vip-identity: اسم صاحب الصفحة ونبذته هو، وعضو مميز ثابتة تحتها عند الكل */
    var ic212={};try{ic212=JSON.parse(localStorage.getItem('sahatiIdentityCache212')||'{}');}catch(e){}
    if(!head.classList.contains('profile-card')){/* live212-vip-member-page-only: قائمة الأعضاء بلا VIP زائدة */}
    else{
    var ident212=ic212[slug2];var me212=own200();
    if(me212.slug===slug2)ident212={name:me212.name,bio:ls200('sahatiBio'),birthday:ls200('sahatiBirthday224'),city:ls200('sahatiCity224')}; /* live224-pencil-identity */
    if(h1&&ident212&&ident212.name)setText240(h1,tr240(ident212.name)); /* live240-names-no-shake */
    var bioEl212=head.querySelector('.profile-bio');
    if(!bioEl212&&h1){bioEl212=document.createElement('p');bioEl212.className='profile-bio';h1.parentNode.insertBefore(bioEl212,h1.nextSibling);}
    if(bioEl212){var wantBio212=(ident212&&ident212.bio)?ident212.bio:null;if(!ident212&&/عضو.*ساحة|عضو معتمد|عضوة معتمدة/.test(bioEl212.textContent))wantBio212='';if(wantBio212!=null)setText240(bioEl212,wantBio212);} /* live240-names-no-shake: لا إعادة كتابة نبذة مترجمة بالعربي كل دورة */
    var meta224=head.querySelector('.profile-meta224');if(!meta224&&bioEl212){meta224=document.createElement('p');meta224.className='profile-meta224';meta224.style.cssText='margin:2px 0 0;color:inherit;opacity:.85;font-weight:700';bioEl212.parentNode.insertBefore(meta224,bioEl212.nextSibling);}if(meta224){var parts224=[];if(ident212&&ident212.city)parts224.push('📍 '+ident212.city);if(ident212&&ident212.birthday)parts224.push('🎂 '+ident212.birthday);setText240(meta224,parts224.join(' — '));if(meta224.hidden===!!parts224.length)meta224.hidden=!parts224.length; /* live243-no-shake */} /* live240-names-no-shake */ /* live224-pencil-identity */
    var roleEl212=head.querySelector('.profile-role');
    if(!roleEl212&&bioEl212){roleEl212=document.createElement('p');roleEl212.className='profile-role';bioEl212.parentNode.insertBefore(roleEl212,bioEl212.nextSibling);}
    var wantRole212=(['ehab','fusion','abu-mohannad','deniz','lain','mohammed-fadi-alhaffar'] /* live270-leen-vip */ /* live239-deniz-vip */.indexOf(slug2)>-1)?'VIP':(['issam','ayoub-safari'] /* live288-members: عضو معتمد بلا نجوم ولا VIP ولا بطاقات */.indexOf(slug2)>-1?'عضو معتمد':'عضو مميز ⭐⭐⭐⭐⭐');
    if(roleEl212)setText240(roleEl212,tr240(wantRole212)); /* live240-names-no-shake: النجوم تبقى والدور بلغة القارئ */
    if(roleEl212)roleEl212.classList.toggle('vip212',wantRole212==='VIP'); /* live212-vip-slugs: VIP ذهبية للأربعة فقط */
    }
    var ph2=cache[slug2];
    if(ph2){
      var cur=head.querySelector('.profile-photo');
      if(cur){if(cur.getAttribute('src')!==ph2)cur.src=ph2;}
      else{
        var ni=document.createElement('img');ni.className='profile-photo';ni.src=ph2;ni.alt=NAME200[slug2]||slug2;
        var ini=head.querySelector('.profile-initial');
        if(ini)ini.replaceWith(ni);else head.insertBefore(ni,head.firstChild);
      }
    }
  }
}
function collect200(){
  fetch(FB200+'.json',{cache:'no-cache'}).then(function(r){return r.json();}).then(function(j){
    var changed=false,cache=cache200();
    Object.keys(j||{}).forEach(function(k){
      var v=j[k];if(!v||typeof v.id!=='string')return;
      var m=v.id.match(/^(photo200|art200|del200|id200)\.([a-z0-9-]+)\.(?:([a-z0-9-]+)\.)?(\d+)\.(\d+)\.([a-z0-9]+)\.([A-Za-z0-9+/=]+)(?:~.*)?$/); /* live201-chunk-suffix */
      var kind,slug,aid,idx,total,hash,data;
      if(m){kind=m[1];slug=m[2];aid=m[3]||'';idx=+m[4];total=+m[5];hash=m[6];data=m[7];}
      else{var m211=v.id.match(/^([padi])\.([a-z]{2})\.([a-z0-9]+)\.(\d+)\.(\d+)\.([a-z0-9]+)\.([A-Za-z0-9+/=]+)(?:~.*)?$/); /* live211-compact-chunks */
        if(!m211)return;kind=KIND211R[m211[1]];slug=SLUG211R[m211[2]]||m211[2];aid=m211[3];idx=+m211[4];total=+m211[5];hash=m211[6];data=m211[7];}
      if(total<1||total>20000||idx>=total)return; /* live217-member-video */
      var key=kind+'|'+slug+'|'+aid+'|'+hash;
      if(!partial200[key])partial200[key]={total:total,parts:{},ts:0};
      partial200[key].parts[idx]=data;if((v.ts||0)>partial200[key].ts)partial200[key].ts=v.ts||0;
      if(Object.keys(partial200[key].parts).length===total){
        var b64='';for(var i=0;i<total;i++)b64+=partial200[key].parts[i];
        if(kind==='photo200'){
          var url='data:image/jpeg;base64,'+b64;
          var tsMap={};try{tsMap=JSON.parse(localStorage.getItem('sahatiPhotoCacheTs202')||'{}');}catch(e){}
          if(cache[slug]!==url&&(partial200[key].ts||0)>=(tsMap[slug]||0)){
            cache[slug]=url;changed=true;tsMap[slug]=partial200[key].ts||0;
            try{localStorage.setItem('sahatiPhotoCacheTs202',JSON.stringify(tsMap));}catch(e){}
          }
        }else if(kind==='id200'){
          try{
            var ident212=JSON.parse(decodeURIComponent(escape(atob(b64))));
            if(ident212&&ident212.name&&!(slug!=='mohammed-fadi-alhaffar'&&/^(محمد فادي الحفار|محمد فادي|mohammed fadi al-haffar)$/i.test(String(ident212.name).trim()))){ /* live250-rabia-member: هوية باسم محمد لا تُكتب على صفحة عضو آخر */
              var ic212={};try{ic212=JSON.parse(localStorage.getItem('sahatiIdentityCache212')||'{}');}catch(e){}
              var wts212=partial200[key].ts||0;
              if(!ic212[slug]||wts212>=(ic212[slug].wts||0)){ic212[slug]={name:String(ident212.name).slice(0,80),bio:String(ident212.bio||'').slice(0,400),birthday:String(ident212.birthday||'').slice(0,40),city:String(ident212.city||'').slice(0,80),ts:ident212.ts||0,wts:wts212}; /* live224-pencil-identity */try{localStorage.setItem('sahatiIdentityCache212',JSON.stringify(ic212));}catch(e){}}
            }
          }catch(e){}
        }else{
          try{
            var art=JSON.parse(decodeURIComponent(escape(atob(b64))));
            if(art&&art.id){
              var ac=artCache200();if(!ac[slug])ac[slug]=[];
              var tomb={};try{tomb=JSON.parse(localStorage.getItem('sahatiArticlesDeletedCache202')||'{}');}catch(e){}
              if(kind==='del200'){
                if(!tomb[slug])tomb[slug]={};
                if((art.ts||0)>(tomb[slug][art.id]||0))tomb[slug][art.id]=art.ts||0;
                try{localStorage.setItem('sahatiArticlesDeletedCache202',JSON.stringify(tomb));}catch(e){}
                ac[slug]=ac[slug].filter(function(x){return x.id!==art.id;});
                if(artMem217[slug])artMem217[slug]=artMem217[slug].filter(function(x){return x.id!==art.id;}); /* live217-member-video */
                saveArtCache217(ac); /* live217-member-video */
                /* live247-no-shake-comments: الحذف يغيّر التوقيع بنفسه، بلا تصفير يعيد رسم كل المقالات */
              }else if(art.title&&!((tomb[slug]||{})[art.id]>=(art.ts||0))){
                if(!artMem217[slug])artMem217[slug]=[];
                var exM217=null;artMem217[slug].forEach(function(x){if(x.id===art.id)exM217=x;});
                if(!exM217)artMem217[slug].push(art);
                else if((art.ts||0)>(exM217.ts||0)||((art.ts||0)===(exM217.ts||0)&&(art.video||'').length>(exM217.video||'').length))artMem217[slug][artMem217[slug].indexOf(exM217)]=art; /* live247-no-shake-comments */
                var ex202=null;ac[slug].forEach(function(x){if(x.id===art.id)ex202=x;});
                if(!ex202){ac[slug].push(art);}
                else if((art.ts||0)>(ex202.ts||0)||((art.ts||0)===(ex202.ts||0)&&(art.video||'').length>(ex202.video||'').length)){ac[slug][ac[slug].indexOf(ex202)]=art;} /* live247-no-shake-comments: نسخة الفيديو تحل محل نسخة النص ولا ترجع، وبلا تصفير يعيد رسم المقالات ويخفي الإعجاب والتعليقات كل دورة */
                ac[slug].sort(function(a,b){return (b.ts||0)-(a.ts||0);});
                saveArtCache217(ac); /* live217-member-video */
              }
            }
          }catch(e){}
        }
        delete partial200[key];
      }
    });
    if(changed){try{localStorage.setItem('sahatiPhotoCache200',JSON.stringify(cache));}catch(e){}}
    apply200();renderArticles200();
  }).catch(function(){});
}
window.__renderArticles202=renderArticles200;window.__debug211=function(){return{payloads:payloads200.map(function(x){return x.kind+':'+x.chunks.length;}),pending:prepare200.pending211||0,photoPending:!!prepare200.photoPending,sending:sending202,mark:prepare200.mark||''};};
/* live202-article-edit-delete: حذف/تعديل المقال من صفحة صاحبه */
/* live205-article-poster-share: مشاركة المقال من صفحة العضو لأي مكان */
function makeShareCard220(photoSrc,artImg,title,author,cb){ /* live220-member-share-card: بطاقة المشاركة صورة صاحب المقال هي الرئيسية، والمنهج الكوني شريط صغير واضح */
 function load(src,done){if(!src){done(null);return;}var im=new Image();var fin=false;var to=setTimeout(function(){if(!fin){fin=true;done(null);}},2500);
  im.onload=function(){if(!fin){fin=true;clearTimeout(to);done(im);}};
  im.onerror=function(){if(!fin){fin=true;clearTimeout(to);done(null);}};
  if(!/^data:/.test(src))im.crossOrigin='anonymous';im.src=src;}
 load(photoSrc,function(ph){load(/^data:image\//.test(artImg||'')?artImg:'',function(thumb){
  try{
   var cv=document.createElement('canvas');cv.width=1200;cv.height=630;var x=cv.getContext('2d');
   var g=x.createLinearGradient(0,0,1200,630);g.addColorStop(0,'#0e5a33');g.addColorStop(1,'#052b17');
   x.fillStyle=g;x.fillRect(0,0,1200,630);
   x.strokeStyle='#d4af37';x.lineWidth=6;x.strokeRect(16,16,1168,598);
   /* الصورة الرئيسية: صاحب المقال، يمين البطاقة وبكامل ارتفاعها، بلا مدّ ولا تشويه */
   var px=700,pw=468,py=34,phh=562;
   x.fillStyle='#04240f';x.fillRect(px,py,pw,phh);
   if(ph){var sc=Math.min(pw/ph.naturalWidth,phh/ph.naturalHeight);var dw=ph.naturalWidth*sc,dh=ph.naturalHeight*sc;
    x.drawImage(ph,px+(pw-dw)/2,py+(phh-dh)/2,dw,dh);}
   else{x.beginPath();x.arc(px+pw/2,py+phh/2,150,0,7);x.fillStyle='#14532d';x.fill();
    x.lineWidth=8;x.strokeStyle='#d4af37';x.stroke();
    x.fillStyle='#f5d76e';x.font='900 170px sans-serif';x.textAlign='center';x.textBaseline='middle';
    x.fillText((author||'؟').trim().charAt(0),px+pw/2,py+phh/2+8);}
   x.strokeStyle='#d4af37';x.lineWidth=4;x.strokeRect(px,py,pw,phh);
   x.textAlign='right';x.textBaseline='alphabetic';
   /* شريط صغير واضح: البطاقة مبعوثة من المنهج الكوني */
   x.fillStyle='#d4af37';x.font='900 34px sans-serif';
   x.fillText('🌿 المنهج الكوني القرآني',650,92);
   x.fillStyle='rgba(212,175,55,.85)';x.fillRect(120,112,530,3);
   /* عنوان المقال */
   x.fillStyle='#ffffff';x.font='900 54px sans-serif';
   var words=String(title||'مقال').split(/\s+/),lines=[],line='';
   words.forEach(function(w){var t=line?line+' '+w:w;if(x.measureText(t).width>560&&line){lines.push(line);line=w;}else line=t;});
   if(line)lines.push(line);lines=lines.slice(0,4);
   lines.forEach(function(l,i){x.fillText(l,650,190+i*72);});
   var ay=190+lines.length*72+26;
   x.fillStyle='#f5d76e';x.font='900 42px sans-serif';x.fillText('— '+author,650,ay);
   if(thumb){var tw=190,th=128,tx=60,ty=440;var s2=Math.max(tw/thumb.naturalWidth,th/thumb.naturalHeight);
    x.save();x.beginPath();x.rect(tx,ty,tw,th);x.clip();
    x.drawImage(thumb,tx+(tw-thumb.naturalWidth*s2)/2,ty+(th-thumb.naturalHeight*s2)/2,thumb.naturalWidth*s2,thumb.naturalHeight*s2);x.restore();
    x.strokeStyle='#d4af37';x.lineWidth=3;x.strokeRect(tx,ty,tw,th);}
   x.fillStyle='rgba(255,255,255,.92)';x.font='700 27px sans-serif';
   x.fillText('من صفحة العضو في موقع المنهج الكوني القرآني',650,592);
   if(cv.toBlob)cv.toBlob(function(b){cb(b);},'image/jpeg',0.9);else cb(null);
  }catch(e){cb(null);}
 });});
}
function shareCardFile220(photoSrc,art,title,author,text,fallback){
 if(!(navigator.share&&navigator.canShare)){fallback();return;}
 makeShareCard220(photoSrc,art.image||'',title,author,function(blob){
  if(!blob){fallback();return;}
  try{
   var file=new File([blob],'member-article-card.jpg',{type:'image/jpeg'});
   if(!navigator.canShare({files:[file]})){fallback();return;}
   window.__shareCard220={author:author,title:title,size:blob.size}; /* live220-member-share-card */
   navigator.share({files:[file],title:title,text:text}).catch(function(e){if(!e||e.name!=='AbortError')fallback();});
  }catch(e){fallback();}
 });
}
document.addEventListener('click',function(e){
  var photoBtn214=e.target.closest&&e.target.closest('.own-actions .own-photo,.own-photo224');
  if(photoBtn214){var me214=own200();var slug214='';try{slug214=new URLSearchParams(location.search).get('member')||'';}catch(x){}
    if(me214.slug==='mohammed-fadi-alhaffar'&&slug214&&slug214!==me214.slug){ /* live214-owner-photo */
      e.preventDefault();
      var inp214=document.createElement('input');inp214.type='file';inp214.accept='image/*';inp214.style.display='none';document.body.appendChild(inp214);
      inp214.onchange=function(){var f=inp214.files&&inp214.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){var img=new Image();img.onload=function(){try{var sc=Math.min(1,512/Math.max(img.naturalWidth,img.naturalHeight));var cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(img.naturalWidth*sc));cv.height=Math.max(1,Math.round(img.naturalHeight*sc));cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);save214(cv.toDataURL('image/jpeg',0.82));}catch(x){save214(rd.result);}};img.onerror=function(){save214(rd.result);};img.src=rd.result;
        function save214(dataUrl){try{var op={};try{op=JSON.parse(localStorage.getItem('sahatiOwnerPhoto214')||'{}');}catch(x){}op[slug214]=dataUrl;localStorage.setItem('sahatiOwnerPhoto214',JSON.stringify(op));var c=cache200();c[slug214]=dataUrl;localStorage.setItem('sahatiPhotoCache200',JSON.stringify(c));localStorage.removeItem('sahatiPhotoSent218');}catch(x){}prepare200.mark='';apply200();sendChunk200();}};
      rd.readAsDataURL(f);};
      inp214.click();return;
    }}
  var shareBtn=e.target.closest&&e.target.closest('[data-share205]');
  if(shareBtn&&shareBtn.closest('.article200')){
    var sid=shareBtn.getAttribute('data-share205');
    var slug='';try{slug=new URLSearchParams(location.search).get('member')||'';}catch(x){}
    var me205=own200();if(!slug)slug=me205.slug;
    var art=null;
    ((artCache200()[slug]||[]).concat(ownArticles200(me205))).forEach(function(a){if(a&&a.id===sid)art=a;});
    if(!art){var el205=shareBtn.closest('.article200');art={id:sid,title:(el205.querySelector('h2')||{}).textContent||'مقال'};}
    var author=NAME200[slug]||((document.querySelector('.profile-card h1')||{}).textContent||'').trim()||slug;
    /* live206-article-share-image: صورة المقال واسمه معاً مثل العادة، والرابط يفتح المقال نفسه */
    if(!art.image){var imgEl205=shareBtn.closest('.article200').querySelector('img');if(imgEl205)art.image=imgEl205.getAttribute('src')||'';}
    var url='https://mohammed-fadi-alhaffar.com/member.html?member='+encodeURIComponent(slug)+'#article-'+encodeURIComponent(art.id);
    var title=art.title||'مقال';var text206=title+' — '+author+'\n'+url;
    var fallback206=function(){
      if(navigator.share){navigator.share({title:title,text:text206,url:url}).catch(function(){});}
      else if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(function(){var t=shareBtn.textContent;shareBtn.textContent='✓ نُسخ رابط المقال';setTimeout(function(){shareBtn.textContent=t;},2500);})
        .catch(function(){window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url),'_blank','noopener');});
      }else window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url),'_blank','noopener');
    };
    /* live220-member-share-card: بطاقته بصورته هو، الصورة الرئيسية صاحب المقال لا محمد ولا صورة الموقع */
    var photo220=(cache200()[slug]||'');
    if(!photo220){var pp220=document.querySelector('.profile-card .profile-photo');if(pp220)photo220=pp220.getAttribute('src')||'';}
    if(!photo220&&me205.slug===slug){try{photo220=localStorage.getItem('sahatiPhoto')||'';}catch(x){}}
    if(!photo220&&slug==='mohammed-fadi-alhaffar')photo220='mohammed-fadi-alhaffar.jpg';
    if(window.__shareCard234){window.__shareCard234({photo:photo220,title:title,author:author,url:url,btn:shareBtn});}else{shareCardFile220(photo220,art,title,author,text206,fallback206);} /* live234-share-card-lang: بطاقة نظيفة بلغة القارئ */
    return;
  }
  var delBtn=e.target.closest&&e.target.closest('[data-del202]');
  var editBtn=e.target.closest&&e.target.closest('[data-edit202]');
  if(delBtn){
    var aid=delBtn.getAttribute('data-del202');
    if(!confirm('تحذف هذا المقال؟'))return;
    try{var arts=JSON.parse(localStorage.getItem('sahatiArticles200')||'[]');localStorage.setItem('sahatiArticles200',JSON.stringify(arts.filter(function(a){return a.id!==aid;})));}catch(x){}
    try{var posts=JSON.parse(localStorage.getItem('sahatiPosts')||'[]');localStorage.setItem('sahatiPosts',JSON.stringify(posts.filter(function(pp){var t=typeof pp==='string'?pp:(pp.title||pp.text||pp.post||'');return 'legacy-'+hashOf200(t)!==aid;})));}catch(x){}
    try{var slug214='';try{slug214=new URLSearchParams(location.search).get('member')||'';}catch(y){}var dd=deleted202().filter(function(d){return d.id!==aid;});dd.unshift({id:aid,ts:Date.now(),slug:slug214});localStorage.setItem('sahatiArticlesDeleted202',JSON.stringify(dd.slice(0,30)));var ac214=artCache200();if(slug214&&ac214[slug214]){ac214[slug214]=ac214[slug214].filter(function(x){return x.id!==aid;});localStorage.setItem('sahatiArticlesCache200',JSON.stringify(ac214));}}catch(x){} /* live214-site-owner */
    try{localStorage.removeItem('sahatiPhotoSent218');}catch(x){}
    prepare200.mark='';sendChunk200();
    var el=delBtn.closest('.article200');if(el)el.remove();
    var grid=document.querySelector('.grid');if(grid)grid.dataset.art200='';
    renderArticles200();return;
  }
  if(editBtn){
    var eid=editBtn.getAttribute('data-edit202');
    var art=null;ownArticles200(own200()).forEach(function(a){if(a.id===eid)art=a;});
    var editSlug277='';try{editSlug277=new URLSearchParams(location.search).get('member')||'';}catch(x){}
    if(!art&&editSlug277){(artCache200()[editSlug277]||[]).forEach(function(a){if(a.id===eid)art=a;});}
    window.__editSlug277=(art&&editSlug277&&editSlug277!==own200().slug)?editSlug277:''; /* live277-owner-rules */
    if(!art)return;
    var box=document.getElementById('article-composer200');
    var t=document.getElementById('article-title200'),b=document.getElementById('article-body200');
    if(box&&t&&b){box.classList.add('open');t.value=art.title||'';b.value=art.body||'';if(window.__editor227)window.__editor227.setHtml(b,art.html||'',art.body||'');window.__edit202=eid; /* live227-article-editor */
      var pub=document.getElementById('article-publish200');if(pub)pub.textContent='احفظ التعديل';
      box.scrollIntoView({behavior:'smooth',block:'center'});t.focus();}
  }
});
window.__sendMember213=function(){prepare200.mark='';try{localStorage.removeItem('sahatiPhotoSent218');}catch(e){}sendChunk200();}; /* live213-photo-first */
window.addEventListener('storage',function(e){if(e&&/sahatiPhoto|sahatiName|sahatiBio|sahatiBirthday224|sahatiCity224|sahatiOwnerIdentity224|sahatiOwnerVideos224|sahatiPosts|sahatiArticles200/.test(e.key||'')) /* live217-member-video */window.__sendMember213();});
setTimeout(sendChunk200,300);setInterval(sendChunk200,3000); /* live203-member-photo-fast-send */ /* live202-photo-persistent-slots */
renderArticles200();apply200();collect200();setInterval(collect200,1500);setInterval(renderArticles200,1500); /* live277-articles-return: الكاش يظهر فوراً ولو تعذّر جلب الحضور */
document.addEventListener('visibilitychange',function(){if(!document.hidden){sendChunk200();collect200();}});
})();
