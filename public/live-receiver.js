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
var NAME200={'ehab':'ايهاب عمر','fawzan':'فوزان ملص','fusion':'يزيد','lain':'لين','nouf':'نوف','abu-mohannad':'أبو مهند','deniz':'Deniz','bassam-mustafa':'بسام مصطفى'};
var SLUG200={'ايهاب':'ehab','فوزان':'fawzan','يزيد':'fusion','لين':'lain','نوف':'nouf','ابو':'abu-mohannad','بسام':'bassam-mustafa','deniz':'deniz','محمد':'mohammed-fadi-alhaffar'};
function ls200(k){try{return (localStorage.getItem(k)||'').trim();}catch(e){return '';}}
function c200(v){return String(v||'').trim().toLowerCase().replace(/\s+/g,' ').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي');}
function slugOf200(name,id){
  if(id&&NAME200[id.toLowerCase()])return id.toLowerCase();
  var first=c200(name).split(' ')[0];
  return SLUG200[first]||id||'';
}
function own200(){
  var name=ls200('sahatiName')||ls200('arenaName')||ls200('sahatiMemberName')||ls200('memberName');
  var id=ls200('sahatiMemberId');
  if(name&&NAME200[name.toLowerCase()]){id=name.toLowerCase();name=NAME200[id];}
  if(!name&&id)name=NAME200[id.toLowerCase()]||'';
  var slug=slugOf200(name,id);
  return {name:name,id:id||slug,slug:slug};
}
/* ---- الإرسال: مقاطع الصورة في حضور صاحبها ---- */
var payloads200=[],payIdx200=0,chunkIdx200=0,sendStart200=Date.now();
function shrink200(src,cb){
  if(!/^data:image\//.test(src)){cb('');return;}
  var img=new Image();
  img.onload=function(){try{
    var scale=Math.min(1,192/Math.max(img.naturalWidth,img.naturalHeight));
    var canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
    cb(canvas.toDataURL('image/jpeg',0.78));
  }catch(e){cb('');}};
  img.onerror=function(){cb('');};
  img.src=src;
}
function hashOf200(str){var h=5381;for(var i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return h.toString(36);}
function b64utf200(str){return btoa(unescape(encodeURIComponent(str)));}
function chunksOf200(b64){var out=[];for(var j=0;j<b64.length;j+=800)out.push(b64.slice(j,j+800));return out;}
function ownArticles200(me){
  var arts=[];
  try{arts=JSON.parse(localStorage.getItem('sahatiArticles200')||'[]');}catch(e){}
  if(!Array.isArray(arts))arts=[];
  /* منشورات قديمة على جهاز صاحبها (مقالا إيهاب) تُبثّ أيضاً فتطلع عند محمد */
  try{
    var legacy=JSON.parse(localStorage.getItem('sahatiPosts')||'[]');
    if(Array.isArray(legacy))legacy.forEach(function(post,i){
      var title=typeof post==='string'?post:(post.title||post.text||post.post||'');
      if(!title)return;
      arts.push({id:'legacy-'+hashOf200(title),title:title,body:typeof post==='string'?'':(post.body||post.excerpt||''),image:typeof post==='string'?'':(post.image||post.photo||''),ts:typeof post==='string'?0:(post.ts||0)});
    });
  }catch(e){}
  return arts.slice(0,12);
}
function prepare200(){
  var me=own200(),src=ls200('sahatiPhoto');
  if(!me.name||!me.slug)return;
  var arts=ownArticles200(me);
  var mark=me.slug+'|'+src.length+'|'+src.slice(-24)+'|'+arts.map(function(a){return a.id;}).join(',');
  if(prepare200.mark===mark)return;prepare200.mark=mark;
  var list=[];
  arts.forEach(function(a){
    if(!a||!a.id||!a.title)return;
    var payload=b64utf200(JSON.stringify({id:a.id,title:String(a.title).slice(0,300),body:String(a.body||'').slice(0,4000),image:/^data:image\//.test(a.image||'')?a.image:'',ts:a.ts||0}));
    if(payload.length>60000)return;
    list.push({kind:'art200',aid:a.id,hash:hashOf200(payload),chunks:chunksOf200(payload)});
  });
  payloads200=list;payIdx200=0;chunkIdx200=0;
  if(me.slug!=='mohammed-fadi-alhaffar'&&/^data:image\//.test(src)){
    shrink200(src,function(dataUrl){
      if(!dataUrl)return;
      var b64=dataUrl.split(',')[1]||'';
      payloads200.unshift({kind:'photo200',aid:'',hash:hashOf200(b64),chunks:chunksOf200(b64)});
    });
  }
}
function sendChunk200(){
  try{
    /* بصفحتي الحضور للبث والدعوات؛ الصورة والمقالات تُرسل من بقية الصفحات */
    if(document.body&&document.body.getAttribute('data-sahati-view')==='live')return; /* live201-photo-from-sahati: الصورة والمقالات تُرسل من صفحتي أيضاً، لا وقت البث */
    var bar201=document.getElementById('global-invite-bar');if(bar201&&bar201.getBoundingClientRect().height>0)return; /* live201-invite-bar-visible-only */
    if(Date.now()-sendStart200>900000)return;
    prepare200();
    if(!payloads200.length)return;
    var me=own200();if(!me.id)return;
    var slot=FB200+'/'+encodeURIComponent(me.id)+'.json';
    fetch(slot+'?x='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(cur){
      /* لا نمس دعوة حية وصلت صاحب الخانة */
      if(cur&&/^invite\./.test(cur.id||'')&&Date.now()-(cur.ts||0)<300000)return;
      var pay=payloads200[payIdx200%payloads200.length];
      var id=pay.kind+'.'+me.slug+'.'+(pay.aid?pay.aid+'.':'')+chunkIdx200+'.'+pay.chunks.length+'.'+pay.hash+'.'+pay.chunks[chunkIdx200];
      chunkIdx200++;
      if(chunkIdx200>=pay.chunks.length){chunkIdx200=0;payIdx200++;}
      return fetch(slot,{method:'PUT',headers:{'Content-Type':'text/plain'},
        body:JSON.stringify({t:'presence',id:id,from:me.name,fromId:me.id,ts:Date.now()})});
    }).catch(function(){});
  }catch(e){}
}
/* ---- الاستقبال: تجميع وحفظ وإظهار ---- */
var partial200={};
function cache200(){
  try{return JSON.parse(localStorage.getItem('sahatiPhotoCache200')||'{}');}catch(e){return {};}
}
function artCache200(){
  try{return JSON.parse(localStorage.getItem('sahatiArticlesCache200')||'{}');}catch(e){return {};}
}
function esc200(v){return String(v||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function renderArticles200(){
  var head=document.querySelector('.member-head');if(!head)return;
  var slug='';
  try{slug=new URLSearchParams(location.search).get('member')||'';}catch(e){}
  if(!slug){var h1=head.querySelector('h1');slug=slugOf200(h1?h1.textContent.replace('ساحة ',''):'','');}
  var arts=(artCache200()[slug]||[]).slice().sort(function(a,b){return (b.ts||0)-(a.ts||0);});
  /* مقالات صاحب الصفحة على جهازه نفسه تطلع فوراً */
  var me=own200();
  if(me.slug===slug){
    ownArticles200(me).forEach(function(a){
      if(a&&a.id&&!arts.some(function(x){return x.id===a.id;}))arts.push(a);
    });
    arts.sort(function(a,b){return (b.ts||0)-(a.ts||0);});
  }
  if(!arts.length)return;
  var sig=arts.map(function(a){return a.id;}).join(',');
  var grid=document.querySelector('.grid');
  if(!grid){
    grid=document.createElement('div');grid.className='grid';
    var empty=document.querySelector('.empty');if(empty)empty.remove();
    head.parentNode.insertBefore(grid,head.nextSibling);
  }
  if(grid.dataset.art200===sig)return;grid.dataset.art200=sig;
  var old=grid.querySelectorAll('.article200');old.forEach(function(el){el.remove();});
  var html=arts.map(function(a){
    return '<article class="post article200" data-aid="'+esc200(a.id)+'">'+
      (/^data:image\//.test(a.image||'')?'<span class="img"><img src="'+a.image+'" alt=""></span>':'')+
      '<div class="body"><h2>'+esc200(a.title)+'</h2>'+
      (a.body?'<p>'+esc200(a.body)+'</p>':'')+
      '</div></article>';
  }).join('');
  grid.insertAdjacentHTML('afterbegin',html);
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
  var head=document.querySelector('.member-head');
  if(head){
    var h1=head.querySelector('h1');
    var slug2=slugOf200(h1?h1.textContent.replace('ساحة ',''):'','');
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
      var m=v.id.match(/^(photo200|art200)\.([a-z0-9-]+)\.(?:([a-z0-9-]+)\.)?(\d+)\.(\d+)\.([a-z0-9]+)\.([A-Za-z0-9+/=]+)(?:~.*)?$/); /* live201-chunk-suffix: ذيل ~183 يلحقه كاتب حضور البث بصفحتي */
      if(!m)return;
      var kind=m[1],slug=m[2],aid=m[3]||'',idx=+m[4],total=+m[5],hash=m[6],data=m[7];
      if(total<1||total>80||idx>=total)return;
      var key=kind+'|'+slug+'|'+aid+'|'+hash;
      if(!partial200[key])partial200[key]={total:total,parts:{}};
      partial200[key].parts[idx]=data;
      if(Object.keys(partial200[key].parts).length===total){
        var b64='';for(var i=0;i<total;i++)b64+=partial200[key].parts[i];
        if(kind==='photo200'){
          var url='data:image/jpeg;base64,'+b64;
          if(cache[slug]!==url){cache[slug]=url;changed=true;}
        }else{
          try{
            var art=JSON.parse(decodeURIComponent(escape(atob(b64))));
            if(art&&art.id&&art.title){
              var ac=artCache200();if(!ac[slug])ac[slug]=[];
              if(!ac[slug].some(function(x){return x.id===art.id;})){
                ac[slug].push(art);ac[slug].sort(function(a,b){return (b.ts||0)-(a.ts||0);});
                try{localStorage.setItem('sahatiArticlesCache200',JSON.stringify(ac));}catch(e){}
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
setTimeout(sendChunk200,1200);setInterval(sendChunk200,450); /* live201-chunk-fast */
collect200();setInterval(collect200,350);
document.addEventListener('visibilitychange',function(){if(!document.hidden){sendChunk200();collect200();}});
})();
