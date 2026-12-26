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
    ['fusion', ['اندماج', 'يزيد', 'fusion']]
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
      var p = q.get('member') || q.get('inviteName') || '';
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
    if (stored) return stored;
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
    if (document.hidden || /sahati\.html$/.test(location.pathname)) return;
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

/* live199-member-photo-everywhere: محمد 26 كانون الأول 01:08 دخل على فوزان
   وعلى كلهم ما لقي صورة. السبب بدليل: سجلات members الحقيقية بلا حقل
   صورة أصلاً، ورفع live198 كان بصفحتي فقط فمن لم يفتح صفحتي بعد النشر
   لم تُرفع صورته. هذا الملف يعمل بكل صفحة (install.js يحمّله)، فأي صفحة
   يفتحها العضو ترفع صورته المحفوظة على جهازه وحدها، وتُعاد المحاولة حتى
   تنجح. الاسم من أي مفتاح محفوظ أو من معرّفه. */
(function(){'use strict';if(window.__live199MemberPhoto)return;window.__live199MemberPhoto=true;
var DB199='https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/members';
var NAME199={'ehab':'ايهاب عمر','fawzan':'فوزان ملص','fusion':'يزيد','lain':'لين','nouf':'نوف','abu-mohannad':'أبو مهند','deniz':'Deniz','bassam-mustafa':'بسام مصطفى'};
function ls199(k){try{return (localStorage.getItem(k)||'').trim();}catch(e){return '';}}
function ownName199(){
  var n=ls199('sahatiName')||ls199('arenaName')||ls199('sahatiMemberName')||ls199('memberName');
  if(n&&NAME199[n.toLowerCase()])n=NAME199[n.toLowerCase()];
  if(!n)n=NAME199[ls199('sahatiMemberId').toLowerCase()]||'';
  return n;
}
function upload199(name,dataUrl){
  var keyName=name.trim().toLowerCase(),h=5381;
  for(var i=0;i<keyName.length;i++)h=((h<<5)+h+keyName.charCodeAt(i))>>>0;
  return fetch(DB199+'/m-'+h.toString(36)+'.json',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name,photo:dataUrl,ts:Date.now()})});
}
function shrink199(src,cb){
  if(!/^data:image\//.test(src)){cb(src);return;}
  var img=new Image();
  img.onload=function(){try{
    var scale=Math.min(1,320/Math.max(img.naturalWidth,img.naturalHeight));
    var canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
    cb(canvas.toDataURL('image/jpeg',0.82));
  }catch(e){}};
  img.src=src;
}
function tryUpload199(){
  try{
    var name=ownName199(),src=ls199('sahatiPhoto');
    if(!name||name.indexOf('محمد فادي')===0)return;
    if(!/^data:image\//.test(src)&&!/^https:\/\//.test(src))return;
    var mark=name+'|'+src.length+'|'+src.slice(-24);
    if(ls199('sahatiPhotoSent199')===mark||ls199('sahatiPhotoSent198')===mark)return;
    shrink199(src,function(dataUrl){
      upload199(name,dataUrl).then(function(r){
        if(r&&r.ok){try{localStorage.setItem('sahatiPhotoSent199',mark);}catch(e){}}
      }).catch(function(){});
    });
  }catch(e){}
}
tryUpload199();
setInterval(tryUpload199,15000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)tryUpload199();});
})();
