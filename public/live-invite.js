/* دعوة الأعضاء إلى البث المباشر في ساحتي + مقياس صوت المضيف.
   القناة الفورية الدائمة: Firebase Realtime Database الخاصة بالموقع (نشر REST + اشتراك SSE)، بلا مفاتيح تجريبية ولا وسطاء عامة. كان الإرسال يفشل صامتاً؛ النشر ينتظر تأكيد قاعدة البيانات، والاستقبال ببث SSE مع استرجاع دوري حتى لا يضيع تأكيد الوصول.
   إصلاح 2026-12-18: المطابقة بمعرّف العضو الثابت (slug) لا بالاسم المعروض حرفياً.
   «إيهاب عمر» و«إيهاب عيسى» و«ايهاب عيسى» و«إيهاب» كلها عضو واحد معرّفه ehab،
   لأن الاسم المسجّل في ساحتي قد يختلف عن اسم واتساب أو عن قائمة المضيف.
   عند وصول الدعوة يردّ جهاز العضو فوراً بتأكيد وصول (ack) فيرى المضيف
   «✅ الدعوة وصلت» أو «⚠️ بانتظار» بدل الصمت. ويرى العضو مؤشر
   «🟢 أنت متصل لاستقبال الدعوات» ما دامت صفحة ساحتي مفتوحة.
   حدود صريحة: تصل الدعوة فقط إن كان العضو فاتحاً صفحة ساحتي الآن،
   ولا توجد إشعارات دفع عند إغلاق الصفحة. القناة عامة تقنياً، فلا تُرسل فيها أسرار:
   رسائلها أسماء الأعضاء وحالة الدعوة فقط. */
(function () {
'use strict';
var HOST = 'محمد فادي الحفار';
var HOST_ID = 'mohammed-fadi-alhaffar';
/* live225-members-order: محمد أولاً، بعده VIP (إيهاب، يزيد/اندماج، أبو مهند)، بعدهم المعتمدون بترتيبهم الثابت */
var DEFS = [ { id: HOST_ID, label: 'محمد', aliases: [HOST, 'محمد فادي', 'محمد', 'فادي', 'fadi', HOST_ID] },
  { id: 'ehab', label: 'إيهاب', aliases: ['إيهاب عمر', 'إيهاب عيسى', 'ايهاب عيسى', 'ايهاب عمر', 'إيهاب', 'ايهاب', 'ehab'] },
  { id: 'fusion', label: 'اندماج', aliases: ['اندماج', 'fusion', 'يزيد'] },
  { id: 'abu-mohannad', label: 'أبو مهند', aliases: ['أبو مهند', 'ابو مهند', 'أبومهند', 'ابومهند', 'مهند', 'abu-mohannad', 'abu mohannad', 'abu muhannad', 'abu mohanad', 'mohannad', 'muhannad'] },
  { id: 'lain', label: 'لين', aliases: ['لين', 'lain'] },
  { id: 'fawzan', label: 'فوزان', aliases: ['فوزان ملص', 'فوزان ملاس', 'فوزان', 'فوران', 'fawzan'] /* live251-presence-invite */ },   { id: 'deniz', label: 'Deniz', aliases: ['Deniz', 'دينيز', 'deniz'] }, { id: 'nouf', label: 'نوف', aliases: ['نوف', 'Nouf', 'nouf'] },
  { id: 'bassam-mustafa', label: 'بسام مصطفى', aliases: ['بسام مصطفى', 'بسام', 'bassam-mustafa'] },
  { id: 'aziz-labrahmi', label: 'عزيز لبراهمي', aliases: ['عزيز لبراهمي', 'عزيز', 'aziz-labrahmi'] }, /* live208-aziz-approved */
  { id: 'rabia', label: 'Rabia', aliases: ['Rabia', 'رابيا', 'rabia'] }, /* live250-rabia-member */
  { id: 'issam', label: 'عصام', aliases: ['issam'] }, /* live288-members */
  { id: 'ayoub-safari', label: 'ايوب سفاري', aliases: ['ايوب سفاري', 'ايوب', 'ayoub-safari'] } /* live288-members */
];
var DB = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app'; var LIVE_PATH = 'sahatiLive';
var seenMsg = {}, esMsg = null, esPresence = null, replayTimer = 0, cleanupAt = 0;
var seen = {}, presence = {}, accepted = {}, statusEl = {}, dotEl = {};
var acked = {}, ackTimers = {};
var panel = null, meter = null, micStream = null, micCtx = null, micRaf = 0;
var connOpen = false, connEl = null, lastPing = 0, lastMyId = '';
function normName(s) {
  return String(s || '').trim().replace(/\s+/g, ' ')
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[-_./]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}
function idForName(name) {
  if (!name) return '';
  var raw = String(name).trim().toLowerCase(), i, j;
  if (raw === HOST_ID) return HOST_ID;
  for (i = 0; i < DEFS.length; i++) if (raw === DEFS[i].id) return DEFS[i].id;
  var n = normName(name);
  if (!n) return '';
  if (n === normName(HOST) || n === 'محمد فادي') return HOST_ID;
  for (i = 0; i < DEFS.length; i++) {
    for (j = 0; j < DEFS[i].aliases.length; j++) {
      if (normName(DEFS[i].aliases[j]) === n) return DEFS[i].id;
    }
  }
  if (n.indexOf('ايهاب') === 0 || n.indexOf('ehab') === 0 || n.indexOf('ihab') === 0) return 'ehab'; if (n.indexOf('فوزان') === 0 || n.indexOf('فوران') === 0 || n.indexOf('fawzan') === 0) return 'fawzan'; if (n.indexOf('اندماج') === 0 || n.indexOf('fusion') === 0 || n.indexOf('يزيد') === 0 || n.indexOf('yazeed') === 0 || n.indexOf('yazid') === 0) return 'fusion'; if (n.indexOf('لين') === 0 || n.indexOf('lain') === 0) return 'lain'; if (n.indexOf('محمد فادي') === 0 || n.indexOf('mohammed') === 0 || n.indexOf('mohammad') === 0) return HOST_ID;
  var compact = n.replace(/\s+/g, ''); if (n.indexOf('ابو مهند') === 0 || n.indexOf('بو مهند') === 0 || compact.indexOf('ابومهند') === 0 || compact.indexOf('abumohannad') === 0 || compact.indexOf('abumuhannad') === 0 || compact.indexOf('abumohanad') === 0 || n === 'مهند' || n === 'mohannad' || n === 'muhannad') return 'abu-mohannad'; if (n.indexOf('الحفار') > -1) return HOST_ID;
  return '';
}
function labelFor(id) {
  if (id === HOST_ID) return HOST;
  for (var i = 0; i < DEFS.length; i++) if (DEFS[i].id === id) return DEFS[i].label;
  return id || '';
}
function defFor(id) {
  for (var i = 0; i < DEFS.length; i++) if (DEFS[i].id === id) return DEFS[i];
  return null;
}
function myName() { try { return localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || localStorage.getItem('sahatiMemberName') || localStorage.getItem('memberName') || ''; } catch (e) { return ''; } } /* live251-presence-invite: اسم العضو بأي مفتاح محفوظ */
function sessionGet(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }
/* رابط مثل sahati.html?member=ehab يثبّت معرّف العضو على جهازه مهما كان اسمه المعروض،
   ويسمح أيضاً بمحاكاة جهازين في تبويبين (الهوية في sessionStorage لكل تبويب). */
function applyUrlIdentity() {
  try {
    var q = new URLSearchParams(location.search);
    var p = q.get('member') || q.get('inviteName') || '';
    if (!p) return;
    var id = idForName(p);
    if (!id) return;
    sessionStorage.setItem('sahatiInviteMemberId', id);
    sessionStorage.setItem('sahatiInviteName', p.trim().toLowerCase() === id ? labelFor(id) : p.trim());
    /* لا نثبّت هوية الرابط في localStorage: رابط مضيف فُتح على جهاز ضيف كان يسمّم حضوره لاحقاً */
  } catch (e) {}
}
function myId() { /* live200-clicked-member-stays-offline: فتح صفحة عضو لا يجعله أنا ولا online */ var byName = idForName(myName()); if (byName) { try { localStorage.setItem('sahatiMemberId', byName); } catch (e) {} return byName; } try { var s = sessionGet('sahatiInviteMemberId'); if (s && (s === HOST_ID || defFor(s))) return s; var stored = localStorage.getItem('sahatiMemberId') || ''; if (stored && (stored === HOST_ID || defFor(stored))) return stored; } catch (e) {} return ''; } function myDisplayName() { return sessionGet('sahatiInviteName') || myName() || labelFor(myId()); }
function isHost() { return myId() === HOST_ID || window.role === 'host' || window.sahatiLiveRole === 'host' || (!!document.querySelector('#live-stage iframe') && window.role !== 'guest' && window.role !== 'viewer'); }
/* قناة النشر الفعلية: MQTT عبر WebSocket على وسيط عام، لأن ntfy.sh يمنع النشر من صفحات ويب أخرى (403/CORS) فيصل الاشتراك ولا يخرج الإرسال. يبقى اشتراك ntfy احتياطاً للاستقبال فقط. */ /* قناة النشر والاشتراك: Firebase Realtime Database الخاصة بالموقع. */ function dbUrl(p) { return DB + '/' + LIVE_PATH + '/' + p + '.json'; } function msgKey(o) { return String(o.id || '').replace(/[^A-Za-z0-9_-]/g, '') + '-' + o.t; } function deliverMsg(m) { if (!m || !m.t) return; var age = Date.now() - (m.ts || 0); if (m.t === 'presence' || m.t === 'ping') { if (age > 180000) return; } else if (age > 300000) return; var key = msgKey(m) + '-' + (m.fromId || ''); if (seenMsg[key]) return; seenMsg[key] = 1; onMessage(m); } function handleDbEvent(e) { try { var d = JSON.parse(e.data); if (!d || !d.data) return; if (d.path && d.path !== '/') { if (d.data.t) deliverMsg(d.data); } else { Object.keys(d.data).forEach(function (k) { deliverMsg(d.data[k]); }); } } catch (err) {} } function publish(obj) { obj.ts = Date.now(); if (!obj.id) obj.id = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 9); var isPresence = obj.t === 'presence' || obj.t === 'ping'; var path = isPresence ? 'presence/' + encodeURIComponent(obj.fromId || 'unknown') : 'messages/' + msgKey(obj); seenMsg[msgKey(obj) + '-' + (obj.fromId || '')] = 1; return fetch(dbUrl(path), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(obj) }).then(function (r) { if (!r.ok) throw new Error('live channel ' + r.status); connOpen = true; refreshIndicator(); return true; }); } function publishBeacon(obj) { try { var path = (obj.t === 'presence' || obj.t === 'ping') ? 'presence/' + encodeURIComponent(obj.fromId || 'unknown') : 'messages'; var body = JSON.stringify(obj); if (navigator.sendBeacon && navigator.sendBeacon(dbUrl(path), new Blob([body], { type: 'text/plain' }))) return true; fetch(dbUrl(path), { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: body }).catch(function () {}); return true; } catch (e) { return false; } } var presenceWsQueue = []; function publishWs(obj) { try { var path = (obj.t === 'presence' || obj.t === 'ping') ? '/' + LIVE_PATH + '/presence/' + encodeURIComponent(obj.fromId || 'unknown') : '/' + LIVE_PATH + '/messages/' + encodeURIComponent(obj.id || String(Date.now())); var msg = JSON.stringify({ t: 'd', d: { r: Math.floor(Math.random() * 1000000000), a: 'p', b: { p: path, d: obj } } }); if (presenceWs && presenceWs.readyState === 1) { presenceWs.send(msg); return true; } presenceWsQueue.push(msg); subscribePresenceWs(); return true; } catch (e) { return false; } } function publishQuiet(obj) { obj.ts = Date.now(); if (!obj.id) obj.id = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 9); publishWs(obj); var p = publish(obj); p.then(function () {}, function () { publishBeacon(obj); }); return p; }
function el(tag, css, text) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (text != null) e.textContent = text; return e; }
function btn(text, bg, fn) { var b = el('button', 'background:' + bg + ';color:#fff;border:0;border-radius:999px;padding:.7rem 1.3rem;font:inherit;font-weight:900;cursor:pointer;margin:.25rem', text); b.type = 'button'; b.onclick = fn; return b; }
function toast(text) { var t = el('div', 'position:fixed;bottom:1rem;inset-inline:1rem;z-index:99999;background:#123;color:#fff;padding:1rem;border-radius:14px;font-weight:900;text-align:center;box-shadow:0 12px 32px rgba(0,0,0,.35)', text); document.body.appendChild(t); setTimeout(function () { t.remove(); }, 6000); }
/* مؤشر اتصال ظاهر للعضو والمضيف: يعرف كل واحد قبل الإرسال هل القناة مفتوحة وبأي اسم */
function refreshIndicator() {
  if (!document.body) return;
  var mbar2=document.querySelector('#sahati-inline-menu>button'); if(connEl&&mbar2&&connEl.parentNode!==mbar2){connEl.classList.add('live174-photo-dot');connEl.style.top='calc(50% - 7px)';connEl.style.right='5px';mbar2.appendChild(connEl);}
  if (!connEl || !document.body.contains(connEl)) {
    connEl = el('div', 'position:absolute;top:calc(50% - 7px);right:5px;z-index:6;margin:0;width:12px;height:12px;flex:0 0 auto;background:#f59e0b;border:1px solid rgba(255,255,255,.65);border-radius:50%;box-shadow:0 1px 5px rgba(0,0,0,.35);pointer-events:none');
    connEl.id = 'invite-conn-status';
    connEl.setAttribute('role', 'status');
    var mbar=document.querySelector('#sahati-inline-menu>button');if(mbar){connEl.classList.add('live174-photo-dot');mbar.appendChild(connEl);}else{var bar=document.querySelector('main');if(bar){if(!bar.style.position)bar.style.position='relative';bar.appendChild(connEl);}else{document.body.insertBefore(connEl,document.body.firstChild);}}
  }
  var id = myId(), text, bg;
  if (!id) {
    text = '⚠️ اسمك الحالي «' + (myName() || 'غير مسجّل') + '» غير معروف للدعوات — عدّل اسمك إلى اسمك المعتمد';
    bg = '#f59e0b';
  } else if (connOpen) {
    text = '🟢 أنت متصل لاستقبال الدعوات';
    bg = '#22c55e';
  } else {
    text = '⏳ جارٍ الاتصال بالدعوات…';
    bg = '#f59e0b';
  }
  connEl.textContent = ''; connEl.setAttribute('aria-label', text); connEl.title = text;
  connEl.style.background = bg;
}
function publishOffline() { var id = myId(); if (id) publishQuiet({ t: 'offline', from: myDisplayName(), fromId: id }); }
function inviteSlotFresh251() { var v = window.__live251InviteSlot; return !!(v && Date.now() - v.ts < 300000); } /* live251-presence-invite: نبض الحضور لا يمسح دعوة حية من خانة المضيف */
function pingPresence(force) { /* live251-presence-invite: العضو بالموقع ولو الصفحة بالخلفية يبين online وتصله الدعوة (فوزان 20:26) */
  if (inviteSlotFresh251()) return;
  var id = myId();
  if (!id) return; /* المضيف ينشر حضوره أيضاً، وإلا رآه الأعضاء غير متصل دائماً */
  var now = Date.now();
  if (now - lastPing < (force ? 5000 : 15000)) return;
  lastPing = now;
  publishQuiet({ t: 'presence', from: myDisplayName(), fromId: id }); } window.addEventListener('pagehide', publishOffline); document.addEventListener('visibilitychange', function () { if (!document.hidden) pingPresence(true); }); window.addEventListener('focus', function () { pingPresence(true); }); function pingPresenceAgain() {
}
/* مقياس صوت المضيف: مستوى فقط، بلا تشغيل صوته على نفسه (لا صدى) */
function stopMeter() { cancelAnimationFrame(micRaf); if (micStream) micStream.getTracks().forEach(function (t) { t.stop(); }); if (micCtx) micCtx.close().catch(function () {}); micStream = null; micCtx = null; if (meter) { meter.remove(); meter = null; } }
function startMeter() {
  if (meter) { stopMeter(); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('المتصفح لا يدعم فحص الميكروفون هنا'); return; }
  navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
    micStream = stream;
    micCtx = new (window.AudioContext || window.webkitAudioContext)();
    var src = micCtx.createMediaStreamSource(stream);
    var an = micCtx.createAnalyser(); an.fftSize = 512;
    src.connect(an); /* تحليل فقط: لا نصل المحلّل بالمخرجات، فلا يسمع صدى صوته */
    meter = el('div', 'position:fixed;bottom:1rem;inset-inline-start:1rem;z-index:99998;background:#fff;color:#123;padding:1rem;border-radius:16px;box-shadow:0 12px 32px rgba(0,0,0,.3);width:min(92vw,340px);text-align:center;font-weight:900');
    var track = el('div', 'height:18px;background:#e5e7eb;border-radius:999px;overflow:hidden;margin:.7rem 0');
    var bar = el('div', 'height:100%;width:0%;background:linear-gradient(90deg,#16a34a,#f59e0b,#dc2626);transition:width .08s');
    track.appendChild(bar);
    var verdict = el('div', 'color:#b45309', 'بانتظار صوتك…');
    meter.appendChild(el('div', '', '🎙️ فحص صوتك — تكلّم الآن'));
    meter.appendChild(track); meter.appendChild(verdict);
    meter.appendChild(el('div', 'font-weight:600;font-size:.85rem;color:#555;margin-top:.4rem', 'يتحرك الشريط مع صوتك = ميكروفونك يعمل ويصلك. لا نعيد تشغيل صوتك على نفسك فلا صدى.'));
    meter.appendChild(btn('إغلاق الفحص', '#64748b', stopMeter));
    document.body.appendChild(meter);
    var data = new Uint8Array(an.fftSize), heardUntil = 0;
    (function loop() {
      an.getByteTimeDomainData(data);
      var sum = 0;
      for (var i = 0; i < data.length; i++) { var v = (data[i] - 128) / 128; sum += v * v; }
      var rms = Math.sqrt(sum / data.length);
      bar.style.width = Math.min(100, Math.round(rms * 320)) + '%';
      if (rms > 0.03) heardUntil = Date.now() + 1800;
      var heard = Date.now() < heardUntil;
      verdict.textContent = heard ? '✅ صوتك واصل — الميكروفون يلتقطك' : 'بانتظار صوتك… تكلّم قرب الميكروفون';
      verdict.style.color = heard ? '#15803d' : '#b45309';
      micRaf = requestAnimationFrame(loop);
    })();
  }).catch(function () { toast('لم يُسمح بالميكروفون — اسمح به من المتصفح ثم أعد الفحص'); });
}
/* لوحة دعوة الأعضاء (للمضيف) — الحالة والحضور بمعرّف العضو لا باسمه المعروض */
function setStatus(key, text) { var id = defFor(key) ? key : idForName(key); if (statusEl[id]) statusEl[id].textContent = text; }
function presenceFresh(id) { return id === myId() || !!(presence[id] && Date.now() - presence[id] < 180000); }
/* شبكة الأعضاء تقرأ نفس قناة حضور Firebase التي تقرأها لوحة الدعوات: لا حالة ثابتة. */  function onlineIds() { return [HOST_ID].concat(DEFS.map(function (d) { return d.id; })).filter(function (id) { return id === myId() || presenceFresh(id); }); }  function isOnline(nameOrId) { var id = (defFor(nameOrId) || nameOrId === HOST_ID) ? nameOrId : idForName(nameOrId); return !!id && (id === myId() || presenceFresh(id)); }  function cardMemberId(card) { var id = card.getAttribute('data-member-id') || ''; if (/^[a-z0-9-]+$/i.test(id)) return id; var name = card.getAttribute('data-sahati-member-name') || ((card.querySelector('b,strong') || {}).textContent || ''); return idForName(name); }  function makeCardClickable(card, id) { if (card.dataset.presenceClickable) return; card.dataset.presenceClickable = '1'; card.style.cursor = 'pointer'; card.setAttribute('role', 'link'); card.setAttribute('tabindex', '0'); card.setAttribute('title', 'فتح صفحة ' + labelFor(id)); var go = function () { location.href = 'member.html?member=' + encodeURIComponent(id); }; card.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a,button')) return; go(); }); card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); }  function refreshGridPresence() { var seenCard = {}, me = myId(); Array.prototype.slice.call(document.querySelectorAll('.member-chip,[data-sahati-member-name]')).forEach(function (card) { var id = idForName(cardMemberId(card)) || cardMemberId(card); if (!id) return; var seenKey = (card.classList && card.classList.contains('member-chip') ? 'chip:' : 'card:') + id; if (seenCard[seenKey]) { var keep = seenCard[seenKey]; if (!keep.querySelector('img') && card.querySelector('img')) { keep.remove(); seenCard[seenKey] = card; } else { card.remove(); return; } } else seenCard[seenKey] = card; card.setAttribute('data-member-id', id); var online = id === me || presenceFresh(id); var dot = null; Array.prototype.slice.call(card.querySelectorAll('span,small,div,p')).forEach(function (el) { if (el.children.length) return; var t = el.textContent.trim(); if (el.classList.contains('sahati-presence-dot') || /حضوره غير معروف|أنت هنا|متصل الآن|غير متصل/.test(t)) { if (dot) { el.remove(); } else { dot = el; } } }); if (dot) { dot.classList.add('sahati-presence-dot'); dot.style.cssText += ';display:block;text-align:center;margin:.15rem auto 0'; } if (!dot) { dot = document.createElement('small'); card.appendChild(dot); } dot.classList.add('sahati-presence-dot'); var text = id === me ? '🟢 أنت هنا الآن' : (online ? '🟢 متصل الآن' : '⚪ ⚪'); if (dot.textContent !== text) dot.textContent = text; card.setAttribute('data-presence', online ? 'online' : 'offline'); card.classList.toggle('sahati-online', online); /* live174-members-green */ makeCardClickable(card, id); }); }  function emitPresence() { try { window.dispatchEvent(new CustomEvent('sahati-presence', { detail: { online: onlineIds(), me: myId() } })); } catch (e) {} }  function refreshDots() {
    DEFS.forEach(function (def) { var dot=dotEl[def.id]; if(!dot) return; var on=presenceFresh(def.id);
      dot.style.background=on?'#22c55e':'#5b6b60'; dot.style.boxShadow=on?'0 0 6px #22c55e':'none';
      if(dot.parentNode){dot.parentNode.style.opacity=presenceFresh(def.id) ? '1' : '.55';dot.parentNode.title=def.label+(on?' — متصل':' — غير متصل');} });
    refreshGridPresence(); emitPresence();
  }
/* live163: الدعوة تُكتب في presence/<المضيف> بخمسة حقول الحضور نفسها؛
   كتابتها في messages رُفضت 401 على هاتف محمد (18:35) فلم تصل إيهاب. */
function sendPresenceInvite163(inviteId, toId163) {
  var shape163 = parseInt((document.body && document.body.dataset.liveShape) || window.__liveShape || '4', 10) || 4;
  var mode163 = (window.__liveMode || 'visual');
  var id163 = /^invite\./.test(inviteId || '') ? inviteId : ('invite.' + (toId163 || 'all') + '.' + mode163 + '.' + shape163 + '.' + Date.now().toString(36));
  var from163 = myId() || HOST_ID;
  window.__live251InviteSlot = { id: id163, ts: Date.now() }; /* live251-presence-invite */
  return fetch(dbUrl('presence/' + encodeURIComponent(from163)), { method: 'PUT', headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ t: 'presence', id: id163, from: myDisplayName() || HOST, fromId: from163, ts: Date.now() }) })
    .then(function (r) { if (!r.ok) throw new Error('http' + r.status); return true; });
}
function invite(nameOrId, presetId126) {
  var id = defFor(nameOrId) ? nameOrId : idForName(nameOrId);
  var def = defFor(id);
  if (!def) { toast('عضو غير معروف لقناة الدعوات: ' + nameOrId); return; }
  var inviteId = presetId126 || ('inv' + Date.now() + Math.floor(Math.random() * 1e6));
  delete acked[id];
  setStatus(id, '📨 جارٍ إرسال الدعوة إلى ' + def.label + '…');
  sendPresenceInvite163(inviteId, id).then(function () {
    if (acked[id] === inviteId) return;
    setStatus(id, '📨 أُرسلت الدعوة إلى ' + def.label + ' — بانتظار تأكيد الوصول…');
    if (ackTimers[id]) clearTimeout(ackTimers[id]);
    ackTimers[id] = setTimeout(function () {
      if (acked[id] === inviteId) return;
      setStatus(id, '⚠️ بانتظار: لم يصل تأكيد وصول بعد. تأكد أن ' + def.label + ' فتح «ساحتي» الآن وظهر له «🟢 أنت متصل لاستقبال الدعوات» وبقيت الصفحة مفتوحة، ثم ادعُه مجدداً.');
    }, 12000);
  }).catch(function () {
    setStatus(id, '🔴 فشل إرسال الدعوة — انتظر المؤشر الأخضر ثم حاول مجدداً.');
  });
}
  var photoById={},photosLoaded=false;
  function loadPhotos(){ if(photosLoaded||!window.fetch) return; photosLoaded=true;
    fetch(DB+'/sahatiLive/members.json',{cache:'no-cache'}).then(function(r){return r.json();}).then(function(j){Object.keys(j||{}).forEach(function(k){var m=j[k];if(m&&m.photo){var id=idForName(m.name||'');if(id)photoById[id]=m.photo;}});if(panel){var old=panel,was=old.style.display;panel=null;old.remove();buildPanel();panel.style.display=was;}}).catch(function(){});fetch('members-feed.json',{cache:'no-cache'}).then(function(r){return r.json();}).then(function(j){
      (j.members||[]).forEach(function(m){var id=m.slug;if(m.photo)photoById[id]=m.photo;});
      if(panel){var old=panel,was=old.style.display;panel=null;old.remove();buildPanel();panel.style.display=was;refreshDots();}
    }).catch(function(){}); }
function buildPanel(){ if(panel) return panel; panel=document.createElement('div'); panel.id='live-invite-panel';panel.dataset.ownerId184=myId()||''; /* live184-close-no-invite: اللوحة نفسها بلا data-for-id حتى لا تلتقط كبسة الإكس دعوةً */
    panel.setAttribute('role','dialog'); panel.setAttribute('aria-label','دعوة عضو');
    panel.style.cssText='position:fixed;inset-inline-end:.6rem;bottom:.6rem;z-index:99999;width:min(380px,calc(100vw - 1.2rem));overflow:visible; /* live172-online-everywhere: القائمة لا تُقصّ */background:rgba(8,30,20,.96);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:16px;padding:4px 10px 6px;box-shadow:0 10px 30px rgba(0,0,0,.45);font-family:inherit;direction:rtl;display:none';
    var list=document.createElement('div'); list.style.cssText='display:flex;flex-wrap:wrap;gap:2px;align-items:flex-start;justify-content:space-between;';
    DEFS.filter(function(d){return d.id!==myId();}).forEach(function(def){
      var btn=document.createElement('button'); btn.type='button'; btn.dataset.forId=def.id; btn.setAttribute('aria-label','دعوة '+def.label); btn.title=def.label;
      btn.style.cssText='position:relative;flex:0 0 auto;width:48px;min-width:48px;padding:2px 0 0;margin:0;background:none;border:0;color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;font-family:inherit';
      var dot=document.createElement('span'); dot.className='live-presence-dot'; dot.style.cssText='width:8px;height:8px;border-radius:50%;background:#5b6b60;flex:0 0 auto'; dotEl[def.id]=dot; btn.appendChild(dot);
      if(photoById[def.id]){var img=document.createElement('img');img.src=photoById[def.id];img.alt='';img.style.cssText='width:40px;height:40px;border-radius:50%;object-fit:cover;display:block;border:2px solid rgba(255,255,255,.35)';btn.appendChild(img);}
      else{var av=document.createElement('span');av.textContent=def.label.charAt(0);av.style.cssText='width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#14532d,#22c55e);font-size:17px;font-weight:700;border:2px solid rgba(255,255,255,.35);box-sizing:border-box';btn.appendChild(av);}
      var nm=document.createElement('span');nm.textContent=def.label;nm.style.cssText='font-size:10px;line-height:1.15;max-width:48px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';btn.appendChild(nm);
      var st=document.createElement('span');st.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';statusEl[def.id]=st;btn.appendChild(st);
      btn.onclick=function(){invite(def.id);}; list.appendChild(btn); });
    panel.appendChild(list);
    var close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','إغلاق');
    /* live183-big-close-swipe: الإكس كان صغيراً جداً فلا يُكبس ويُكبس
       إجبارياً على دعوة ثانية (محمد 16:18)؛ صار هدف لمس كبيراً 48px
       بدائرة واضحة، وسحب الشريط لتحت يغلقه أيضاً. */
    close.className='live183-panel-close';
    close.style.cssText='position:absolute;top:-14px;inset-inline-start:-6px;width:48px;height:48px;min-width:48px;border-radius:50%;background:#b91c1c;border:2px solid #fff;color:#fff;font-size:28px;font-weight:900;line-height:1;cursor:pointer;padding:0;opacity:1;z-index:999999;touch-action:manipulation;box-shadow:0 2px 10px rgba(0,0,0,.45)';
    /* live184-close-no-invite: الإكس يغلق فقط ولا يرسل دعوة أبداً؛
       كبسته تُلتقط قبل أي معالج دعوة، ومكان القائمة يعود للشات. */
    close.classList.add('live184-panel-close');
    var closePanel184=function(ev){if(ev){ev.preventDefault();ev.stopPropagation();if(ev.stopImmediatePropagation)ev.stopImmediatePropagation();}panel.style.setProperty('display','none','important');panel.style.setProperty('visibility','hidden','important');panel.style.setProperty('pointer-events','none','important');var ci=document.getElementById('live-chat-input');if(ci)ci.scrollIntoView({block:'nearest'});}; /* live185-red-x-closes: فتح اللوحة يضع display block بـ!important فإغلاق بلا أولوية لا يطفيها على هاتف محمد */
    close.addEventListener('pointerdown',closePanel184,true);
    close.addEventListener('touchstart',closePanel184,{capture:true,passive:false});
    close.addEventListener('click',closePanel184,true);
    panel.appendChild(close);
    var swipeY183=null,swipeX183=null;
    panel.addEventListener('touchstart',function(ev){var t=ev.touches&&ev.touches[0];if(t){swipeY183=t.clientY;swipeX183=t.clientX;}},{passive:true});
    panel.addEventListener('touchend',function(ev){var t=ev.changedTouches&&ev.changedTouches[0];if(t&&swipeY183!==null&&t.clientY-swipeY183>60&&Math.abs(t.clientX-swipeX183)<80){panel.style.setProperty('display','none','important');panel.style.setProperty('visibility','hidden','important');panel.style.setProperty('pointer-events','none','important');}swipeY183=null; /* live185-red-x-closes */swipeX183=null;},{passive:true});
    document.body.appendChild(panel);loadPhotos();refreshDots();return panel;
  }
function openPanel() {
  var p = buildPanel(); p.scrollTop = 0; p.scrollLeft = 0; try { replayMissed(); } catch (e) {} var hostEl = document.fullscreenElement || document.body; if (!p.isConnected || p.parentNode !== hostEl) hostEl.appendChild(p); p.style.setProperty('display', 'block', 'important'); p.style.setProperty('visibility', 'visible', 'important'); p.style.setProperty('opacity', '1', 'important'); p.style.setProperty('pointer-events', 'auto', 'important'); p.style.zIndex = '2147483647';
   
  refreshDots();
  publishQuiet({ t: 'ping', from: myDisplayName() || HOST, fromId: myId() || HOST_ID });
}
  function onSeatTap(){ if(isHost()){openPanel();return;}
    if(document.getElementById('live-push-frame')){toast('أنت على المسرح');return;} if(window.startLive)window.startLive('guest'); }
  function ensureSeats(){ var oldLayer=document.getElementById('live-seat-layer'); if(oldLayer)oldLayer.remove(); return; /* live126: طبقة مقاعد شفافة 4x4 كانت تعترض اللمس فوق المسرح وتكسر + والتكبير */ var stage=document.getElementById('live-stage'),grid=document.getElementById('live-grid'); if(!stage||!grid)return;
    var layer=document.getElementById('live-seat-layer');
    if(!layer){ layer=document.createElement('div');layer.id='live-seat-layer';
      layer.style.cssText='position:absolute;inset:0;z-index:20;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);pointer-events:none';
      for(var i=0;i<16;i++){var cell=document.createElement('div');cell.style.cssText='display:flex;align-items:center;justify-content:center';
        if(i>0){var b=document.createElement('button');b.type='button';b.className='live-empty-seat';b.dataset.slot=String(i);
          b.setAttribute('aria-label',isHost()?'دعوة عضو إلى مقعد فارغ':'طلب الصعود إلى المسرح');
          b.style.cssText='width:min(72px,72%);aspect-ratio:1/1;border-radius:50%;background:transparent;border:0;cursor:pointer;pointer-events:auto;padding:0';
          b.onclick=function(ev){ev.stopPropagation();onSeatTap();};cell.appendChild(b);} layer.appendChild(cell);}
      stage.appendChild(layer); }
    layer.style.display='grid';layer.style.zIndex='9999';layer.style.pointerEvents='none';layer.querySelectorAll('button').forEach(function(b){b.style.pointerEvents='auto';}); }
  setInterval(ensureSeats,700);
function addHostButtons(container, after) {
  /* live283-live-rule: محمد 28 كانون الأول — لا أيقونة ظرف 📩 برتقالية
     ولا ميكروفون 🎙️ بنفسجي تحت دائرتي البث بصفحة المعاينة؛ الدعوة
     من ⚙️ خدمات/استضافة داخل البث، وفحص الصوت يبقى متاحاً برمجياً
     (liveInvite.startMeter) بلا أيقونة. */
  document.querySelectorAll('.live-invite-btn,.live-mic-btn').forEach(function (x) { x.remove(); });
  return;
  if (!container || container.querySelector('.live-invite-btn')) return;
  var b = btn('📩', '#b45309', openPanel); b.className = 'live-invite-btn'; b.type = 'button'; b.style.touchAction = 'manipulation'; b.style.pointerEvents = 'auto'; b.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); openPanel(); }); b.addEventListener('touchstart', function (e) { e.stopPropagation(); openPanel(); }, { passive: true }); b.title = 'دعوة الأعضاء'; b.setAttribute('aria-label', 'دعوة الأعضاء'); b.style.padding = '.45rem .6rem'; b.style.fontSize = '.85rem'; b.style.margin = '0';
  var m = btn('🎙️', '#7c3aed', startMeter); m.className = 'live-mic-btn'; m.title = 'صوتك واصل؟'; m.setAttribute('aria-label', 'صوتك واصل؟'); m.style.padding = '.45rem .6rem'; m.style.fontSize = '.85rem'; m.style.margin = '0';
  if (after && after.parentNode === container) { after.after(m); after.after(b); } else if (container.id === 'live-controls' && container.lastChild) { container.insertBefore(b, container.lastChild); container.insertBefore(m, container.lastChild); } else { container.appendChild(b); container.appendChild(m); }
}
function placeButtons() {
  document.querySelectorAll('.live-invite-btn,.live-mic-btn').forEach(function (x) { x.remove(); }); return; /* live283-live-rule */
  var controls = document.getElementById('live-controls'); if (controls) { addHostButtons(controls, null); return; } var startBtn = document.getElementById('live-start-btn');
  if (startBtn) addHostButtons(startBtn.parentNode, startBtn);
  var guests = document.getElementById('live-guests');
  if (guests) addHostButtons(guests.parentNode, guests);
}
/* عند العضو المدعو: نعم / لا */
function bumpBell() { var badge = document.querySelector('[id*="bell-badge"],[class*="bell-badge"]'); if (badge) { var n = (parseInt(badge.textContent, 10) || 0) + 1; badge.textContent = n; badge.style.display = 'inline-block'; } }
function answerInvite(msg, yes) {
  publishQuiet({ t: yes ? 'accept' : 'decline', id: msg.id, from: myDisplayName(), fromId: myId(), to: msg.from, toId: msg.fromId || HOST_ID });
  if (yes) {
    try { localStorage.setItem('arenaName', myDisplayName()); if (myId()) localStorage.setItem('sahatiMemberId', myId()); } catch (e) {}
    toast('✅ قبلت الدعوة — تدخل الآن بجانب فادي، اسمح بالكاميرا والميكروفون');
    try { document.body.dataset.liveShape = String(parseInt(msg.shape || String(msg.mode || '').split('-')[1], 10) || 4); document.body.dataset.liveMode = (String(msg.mode || '').indexOf('audio') === 0 ? 'audio' : 'video'); window.__liveShape = document.body.dataset.liveShape; window.__liveMode = String(msg.mode || 'visual').split('-')[0]; } catch (e) {} if (window.startLive) msg.mode = String(msg.mode || 'visual').split('-')[0]; window.startLive('guest', msg.mode || 'visual', true);
    var room = document.getElementById('live-room');
    if (room) room.scrollIntoView({ behavior: 'smooth' });
  } else toast('رفضت الدعوة');
}
function showInvite(msg) { if (window.__sahatiInviteReceiver) return; /* الشريط الأحمر العام هو واجهة الدعوة الوحيدة */ if (!msg || (myId() && (msg.fromId === myId() || idForName(msg.fromId) === myId() || idForName(msg.from) === myId()))) return;
  bumpBell();
  try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
  var old = document.getElementById('live-invite-modal');
  if (old) old.remove();
  var overlay = el('div', 'position:fixed;inset:0;z-index:99999;background:rgba(10,20,35,.72);display:flex;align-items:center;justify-content:center;padding:1rem');
  overlay.id = 'live-invite-modal';
  var card = el('div', 'background:#fff;color:#123;border-radius:20px;padding:1.6rem;max-width:420px;width:100%;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.4)');
  card.appendChild(el('div', 'font-size:2.6rem', '📩'));
  card.appendChild(el('h3', 'margin:.5rem 0;font-size:1.35rem', 'فادي يريد مشاركتك، هل ترغب بالمشاركة؟'));
  card.appendChild(el('p', 'font-weight:600;color:#444', 'ستدخل معه في فيديو واحد لتتحدثا معاً في بث ساحتي.'));
  card.appendChild(el('p', 'font-weight:800;color:#15803d', '✅ الدعوة وصلت إليك — أنت مسجّل هنا باسم: ' + myDisplayName()));
  var row = el('div', 'display:flex;justify-content:center;gap:.6rem;flex-wrap:wrap');
  row.appendChild(btn('نعم، أشارك', '#1b8a3c', function () { overlay.remove(); answerInvite(msg, true); }));
  row.appendChild(btn('لا', '#b91c1c', function () { overlay.remove(); answerInvite(msg, false); }));
  card.appendChild(row); overlay.appendChild(card); document.body.appendChild(overlay);
  setTimeout(function () { if (overlay.parentNode) overlay.remove(); }, 180000);
}
/* تفعيل المدعو تلقائياً بجانب المضيف عند وصوله لقائمة الضيوف:
   اسم الضيف في الفيديو قد يكون أي صورة من الاسم، فنطابق بالمعرّف أيضاً */
window.addEventListener('message', function (e) {
  var d = e.data;
  if (!d || !d.guestList) return;
  Object.keys(d.guestList).forEach(function (slot) {
    var g = d.guestList[slot];
    if (g && g.label && (accepted[g.label] || accepted[idForName(g.label)] || idForName(g.label)) && !accepted['__admitted_' + slot]) { accepted['__admitted_' + slot] = true; if (window.liveAdmitGuest) window.liveAdmitGuest(slot);
      var frames = document.querySelectorAll('#live-room iframe');
      for (var i = 0; i < frames.length; i++) {
        if ((frames[i].src || '').indexOf('director') > -1 && frames[i].contentWindow) {
          frames[i].contentWindow.postMessage({ function: 'activateQueuedGuest', target: g.streamID || slot }, '*');
          setStatus(idForName(g.label) || g.label, '✅ قبل ودخل بجانبك في الفيديو');
        }
      }
    }
  });
});
function alreadySeen(id) {
  if (!id) return false;
  if (seen[id]) return true;
  try {
    var arr = JSON.parse(localStorage.getItem('sahatiSeenInvites') || '[]');
    if (arr.indexOf(id) > -1) { seen[id] = true; return true; }
  } catch (e) {}
  return false;
}
function markSeen(id) {
  if (!id) return;
  seen[id] = true;
  try {
    var arr = JSON.parse(localStorage.getItem('sahatiSeenInvites') || '[]');
    if (arr.indexOf(id) === -1) arr.push(id);
    localStorage.setItem('sahatiSeenInvites', JSON.stringify(arr.slice(-30)));
  } catch (e) {}
}
/* استقبال الرسائل الفورية — كل رسالة تحمل fromId/toId، والرسائل القديمة
   بلا معرّف تُحلّ من الاسم بكل صوره (إيهاب عمر = إيهاب عيسى = ehab) */
function onMessage(msg) {
  if (!msg || !msg.t) return;
  var me = myId();
  var fromId = idForName(msg.fromId) || idForName(msg.from) || msg.fromId; /* الاسم المعروف يغلب معرّفاً مسموماً: حضور فوزان ملص كان يصل بمعرّف المضيف */
  var toId = msg.toId || idForName(msg.to);
  if (msg.t === 'offline' && fromId) { if (!presence[fromId] || (msg.ts || 0) >= presence[fromId]) delete presence[fromId]; refreshDots(); } /* live251-presence-invite: offline متأخر من صفحة سابقة لا يطفي حضوراً أحدث */ else if (msg.t === 'ping') { if (!isHost() && msg.mode && String(msg.mode).indexOf('-') > -1) { try { document.body.dataset.liveShape = String(parseInt(msg.shape || String(msg.mode).split('-')[1], 10) || 4); document.body.dataset.liveMode = (String(msg.mode).indexOf('audio') === 0 ? 'audio' : 'video'); window.__liveShape = document.body.dataset.liveShape; localStorage.setItem('liveChosenShape', document.body.dataset.liveShape); } catch (e) {} } /* live124: شكل المضيف الجديد يصل الضيف أثناء البث */
    if (fromId && msg.ts && Date.now() - msg.ts < 180000) presence[fromId] = Math.min(Date.now(), msg.ts); refreshDots(); /* live251-presence-invite: ping حضور أيضاً */
    if (me && me !== fromId) pingPresence(true); /* المضيف يرد أيضاً فيظهر متصلاً عند الأعضاء */
  } else if (msg.t === 'presence' && /^invite\./.test(msg.id || '') && fromId && fromId !== me) {
    var mm163 = String(msg.id).match(/^invite\.([a-z0-9-]+)\.(visual|audio)\.([a-z0-9]+)\./);
    if (mm163 && (mm163[1] === 'all' || mm163[1] === me) && !alreadySeen(msg.id) && Date.now() - (msg.ts || 0) <= 300000
        && !document.getElementById('live-stage')) {
      markSeen(msg.id);
      showInvite({ t: 'invite', id: msg.id, from: msg.from, fromId: fromId, toId: me, mode: mm163[2] + '-' + mm163[3], shape: parseInt(mm163[3], 10) || 4, ts: msg.ts });
    }
    if (msg.ts && Date.now() - msg.ts < 180000) presence[fromId] = Math.min(Date.now(), msg.ts); refreshDots();
  } else if (msg.t === 'presence' && fromId) {
    if (msg.ts && Date.now() - msg.ts < 180000 && msg.ts - Date.now() < 60000) presence[fromId] = Math.min(Date.now(), msg.ts); refreshDots();
  } else if (msg.t === 'invite') {
    var mine = (toId && me && toId === me) || (!toId && msg.to && msg.to === myName());
    if (!mine || fromId === me) return;
    if (alreadySeen(msg.id) || Date.now() - (msg.ts || 0) > 300000) return;
    markSeen(msg.id);
    showInvite(msg);
    publishQuiet({ t: 'ack', id: msg.id, from: myDisplayName(), fromId: me, to: msg.from || HOST, toId: fromId || HOST_ID });
  } else if (msg.t === 'shape' && !isHost() && msg.shape) { try { document.body.dataset.liveShape = String(parseInt(msg.shape, 10) || 4); if (msg.mode) document.body.dataset.liveMode = (msg.mode === 'audio' ? 'audio' : 'video'); window.__liveShape = document.body.dataset.liveShape; } catch (e) {} } else if (msg.t === 'ack' && isHost() && fromId) {
    } else if (msg.t === 'ack' && isHost() && fromId) { acked[fromId] = msg.id || '';
    if (ackTimers[fromId]) { clearTimeout(ackTimers[fromId]); delete ackTimers[fromId]; }
    if (msg.ts && Date.now() - msg.ts < 180000) presence[fromId] = msg.ts; refreshDots();
    setStatus(fromId, '✅ الدعوة وصلت إلى ' + labelFor(fromId) + ' — بانتظار قبوله');
  } else if (msg.t === 'accept' && isHost() && fromId) {
    accepted[fromId] = true;
    accepted[labelFor(fromId)] = true;
    if (msg.from) accepted[msg.from] = true;
    var def = defFor(fromId);
    if (def) def.aliases.forEach(function (a) { accepted[a] = true; });
    if (msg.ts && Date.now() - msg.ts < 180000) presence[fromId] = msg.ts; refreshDots();
    setStatus(fromId, '✅ قبل الدعوة — يدخل الآن بجانبك');
    toast('✅ قبل ' + (msg.from || labelFor(fromId)) + ' الدعوة ويدخل بجانبك في الفيديو');
  } else if (msg.t === 'decline' && isHost() && fromId) {
    setStatus(fromId, '❌ رفض الدعوة');
    toast('❌ رفض ' + (msg.from || labelFor(fromId)) + ' الدعوة');
  }
}
function cleanupOld() { if (Date.now() - cleanupAt < 300000) return; cleanupAt = Date.now(); fetch(dbUrl('messages') + '?orderBy=%22ts%22&endAt=' + (Date.now() - 600000) + '&limitToFirst=50').then(function (r) { return r.ok ? r.json() : null; }).then(function (data) { if (!data) return; Object.keys(data).forEach(function (k) { fetch(dbUrl('messages/' + k), { method: 'DELETE' }).catch(function () {}); }); }).catch(function () {}); } var presenceWs = null; function subscribePresenceWs() { try { if (presenceWs && presenceWs.readyState <= 1) return; var ws = new WebSocket('wss://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/.ws?ns=quranic-arena-live-default-rtdb&v=5'); presenceWs = ws; ws.onmessage = function (ev) { try { var m = JSON.parse(ev.data); if (m.t === 'c' && m.d && m.d.t === 'h') { ws.send(JSON.stringify({ t: 'd', d: { r: 1, a: 'l', b: { p: '/' + LIVE_PATH + '/presence', h: '' } } })); while (presenceWsQueue.length) ws.send(presenceWsQueue.shift()); return; } if (m.t === 'd' && m.d && m.d.b && m.d.b.d) { var data = m.d.b.d; connOpen = true; refreshIndicator(); if (data.t) deliverMsg(data); else Object.keys(data).forEach(function (k) { var v = data[k]; if (v && v.t) deliverMsg(v); else if (v) Object.keys(v).forEach(function (kk) { deliverMsg(v[kk]); }); }); } } catch (e) {} }; ws.onclose = function () { if (presenceWs === ws) presenceWs = null; }; ws.onerror = function () { try { ws.close(); } catch (e) {} }; } catch (e) {} } function jsonpPresence() { try { var cb = '__sahatiPresence' + Date.now(); window[cb] = function (data) { try { delete window[cb]; } catch (e) {} if (!data) return; connOpen = true; refreshIndicator(); Object.keys(data).forEach(function (k) { var v = data[k]; if (v && v.t) deliverMsg(v); else if (v) Object.keys(v).forEach(function (kk) { deliverMsg(v[kk]); }); }); }; var s = document.createElement('script'); s.src = dbUrl('presence') + '?callback=' + cb; s.onerror = function () { try { delete window[cb]; } catch (e) {} }; document.head.appendChild(s); setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 10000); } catch (e) {} } function replayMissed() { fetch(dbUrl('messages') + '?orderBy=%22ts%22&startAt=' + (Date.now() - 300000)).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) { if (!data) return; Object.keys(data).sort(function (a, b) { return (data[a].ts || 0) - (data[b].ts || 0); }).forEach(function (k) { deliverMsg(data[k]); }); }).catch(function () {}); cleanupOld(); subscribePresenceWs(); if (!connOpen) jsonpPresence(); fetch(dbUrl('presence')).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) { if (!data) return; connOpen = true; refreshIndicator(); Object.keys(data).forEach(function (k) { var v = data[k]; if (v && v.t) deliverMsg(v); else if (v) Object.keys(v).forEach(function (kk) { deliverMsg(v[kk]); }); }); }).catch(function () {}); } function subscribe() { try { esMsg = new EventSource(dbUrl('messages')); esPresence = new EventSource(dbUrl('presence')); [esMsg, esPresence].forEach(function (es) { es.addEventListener('put', handleDbEvent); es.addEventListener('patch', handleDbEvent); es.onopen = function () { connOpen = true; refreshIndicator(); }; es.onerror = function () { connOpen = false; refreshIndicator(); }; }); } catch (e) { connOpen = false; refreshIndicator(); } replayMissed(); if (!replayTimer) replayTimer = setInterval(replayMissed, 5000); } applyUrlIdentity();
refreshIndicator();
subscribe();
replayMissed();
placeButtons();
lastMyId = myId();
pingPresence(true);
setInterval(function () {
  refreshIndicator();
  placeButtons();
  refreshDots();
  var id = myId();
  if (id !== lastMyId) { lastMyId = id; pingPresence(true); } else pingPresence(false);
}, 3000);
window.addEventListener('storage', function () { refreshIndicator(); placeButtons(); pingPresence(false); });
new MutationObserver(placeButtons).observe(document.documentElement, { childList: true, subtree: true });
window.SahatiPresence = { isOnline: isOnline, onlineIds: onlineIds, myId: myId, idForName: idForName, invite: invite, openPanel: openPanel }; setInterval(function () { try { var st = document.getElementById('live-stage'); if (isHost() && st && st.getBoundingClientRect().width > 80 && !inviteSlotFresh251()) publishQuiet({ t: 'ping' /* live251-presence-invite: ping الشكل لا يمسح الدعوة */, id: 'shape' + Date.now(), to: 'all', toId: 'all', shape: parseInt((document.body && document.body.dataset.liveShape) || window.__liveShape || '4', 10) || 4, mode: (window.__liveMode || 'visual') + '-' + (parseInt((document.body && document.body.dataset.liveShape) || window.__liveShape || '4', 10) || 4), from: myDisplayName() || HOST, fromId: myId() || HOST_ID }); } catch (e) {} }, 5000); window.SahatiPresence = { isOnline: isOnline, onlineIds: onlineIds, myId: myId, idForName: idForName, refresh: refreshDots }; 
/* live126: دعوة تلقائية للأعضاء جميعاً المعتمدين مرة واحدة عند فتح البث */
var autoInvited126 = null;
function autoInviteAll126() {
  if (String((document.body && document.body.dataset.liveShape) || '') === '11') return []; /* live188-solo-default: بث فردي لوحده، لا دعوة تلقائية */
  var me = myId();
  if (!me) { toast('⚠️ هويتك غير معروفة على هذا الجهاز، فلم تُرسل الدعوة التلقائية — سجّل اسمك في صفحتي أولاً'); return []; }
  /* live251-presence-invite: كل بث جديد دعوة جديدة؛ كبح الجلسة القديم
     كان يمنع الدعوة عن عضو موجود بالموقع (فوزان 20:26) لأن بثاً سابقاً
     بنفس الجلسة استهلك الدعوة التلقائية. */
  if ((window.__sahatiAdmittedCount || 0) >= 9) { toast('اكتملت الاستضافة: عشرة أشخاص مع المضيف هو الحد الأقصى'); return []; }
  var shape = parseInt((document.body && document.body.dataset.liveShape) || window.__liveShape || '4', 10) || 4;
  var mode = (window.__liveMode || 'visual');
  autoInvited126 = DEFS.filter(function (def) { return def.id !== me; }).map(function (def) { return def.id; });
  /* live163: دعوة تلقائية واحدة «all» في presence المضيف؛ خانة واحدة
     لا تتسع لدعوة لكل عضو، وكل معتمد يراها مرة واحدة. */
  sendPresenceInvite163('invite.all.' + mode + '.' + shape + '.' + Date.now().toString(36), 'all')
    .catch(function () { toast('تعذّر إرسال الدعوة التلقائية — جرّب دعوة عضو من القائمة', false); });
  window.__live126AutoInvited = autoInvited126.slice();
  try { sessionStorage.setItem('live142AutoInvited', JSON.stringify(autoInvited126)); } catch (e) {}
  return autoInvited126;
}
function endAutoInvite126() { window.__live251InviteSlot = null; /* live251-presence-invite */
  if (window.__live163ClearInvite) window.__live163ClearInvite(); /* live163 */
  /* live172-sticky-invite-bar: إغلاق البث يمسح الدعوة من خانة المضيف
     فوراً فيروح الشريط الأحمر من عند الأعضاء، لا بعد نبض الحضور. */
  try { var me172 = myId(); if (me172) fetch(dbUrl('presence/' + encodeURIComponent(me172)), { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ t: 'presence', id: 'p' + Date.now().toString(36), from: myDisplayName() || HOST, fromId: me172, ts: Date.now() }) }).catch(function () {}); } catch (e) {}
  autoInvited126 = null; window.__live126AutoInvited = []; try { sessionStorage.removeItem('live142AutoInvited'); } catch (e) {}
}
window.liveInvite = { invite: invite, openPanel: openPanel, startMeter: startMeter, myId: myId, idForName: idForName, labelFor: labelFor, defs: DEFS, isOnline: isOnline, onlineIds: onlineIds, autoInviteAll126: autoInviteAll126, endAutoInvite126: endAutoInvite126 };
})();

/* live225-members-order: ترتيب صور الأعضاء في صفحتي وكل شريط أعضاء:
   محمد فادي الحفار أول صورة دائماً، بعده VIP (إيهاب، يزيد/اندماج، أبو مهند)،
   بعدهم الأعضاء المعتمدون بترتيبهم الثابت. لا ترتيب أبجدي. حارس DOM لأن
   البطاقات تُبنى من أكثر من مصدر وتُضاف لاحقاً من الحضور. */
(function () {
  'use strict';
  if (window.__live225MembersOrder) return;
  window.__live225MembersOrder = true;
  var R225 = { 'mohammed-fadi-alhaffar': 0, 'ehab': 1, 'fusion': 2, 'abu-mohannad': 3, 'deniz': 4, 'lain': 5 } /* live270-leen-vip */; /* live239-deniz-vip */
  function rank225(card) {
    var slug = card.getAttribute('data-member-slug') || card.getAttribute('data-member-id') || '';
    if (slug in R225) return R225[slug];
    var t = card.textContent || '';
    if (/محمد فادي/.test(t)) return 0;
    if (/إيهاب|ايهاب/.test(t)) return 1;
    if (/اندماج|يزيد|Fusion/i.test(t)) return 2;
    if (/أبو مهند|ابو مهند/.test(t)) return 3;
    if (/Deniz/i.test(t)) return 4; /* live239-deniz-vip */
    if (/لين|Leen|Lain/i.test(t)) return 5; /* live270-leen-vip */
    return 10;
  }
  function order225() {
    var groups = [];
    document.querySelectorAll('.member-chip,[data-sahati-member-name]').forEach(function (card) {
      var p = card.parentElement; if (!p) return;
      var g = null;
      groups.forEach(function (x) { if (x.parent === p) g = x; });
      if (!g) { g = { parent: p, cards: [] }; groups.push(g); }
      g.cards.push(card);
    });
    groups.forEach(function (g) {
      if (g.cards.length < 2) return;
      var sorted = g.cards.map(function (c, i) { return [rank225(c), i, c]; })
        .sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; })
        .map(function (x) { return x[2]; });
      if (sorted.some(function (c, i) { return c !== g.cards[i]; })) {
        sorted.forEach(function (c) { g.parent.appendChild(c); });
      }
    });
  }
  order225();
  setInterval(order225, 1200);
})();
