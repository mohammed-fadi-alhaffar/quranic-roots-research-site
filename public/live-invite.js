/* دعوة الأعضاء إلى البث المباشر في ساحتي + مقياس صوت المضيف.
   القناة الفورية: MQTT عبر WebSocket، لأن ntfy.sh يمنع النشر من صفحات ويب أخرى (403/CORS) فكان الإرسال يفشل صامتاً؛ يبقى اشتراك ntfy احتياطاً للاستقبال فقط.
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
var DEFS = [
  { id: 'lain', label: 'لين', aliases: ['لين', 'lain'] },
  { id: 'ehab', label: 'إيهاب عمر', aliases: ['إيهاب عمر', 'إيهاب عيسى', 'ايهاب عيسى', 'ايهاب عمر', 'إيهاب', 'ايهاب', 'ehab'] },
  { id: 'abu-mohannad', label: 'أبو مهند', aliases: ['أبو مهند', 'ابو مهند', 'abu-mohannad'] },
  { id: 'fawzan', label: 'فوزان', aliases: ['فوزان', 'فوران', 'fawzan'] }
];
var TOPIC = 'sahati-live-invite-7Pm2Nv9Rt5Wy3';
var BASE = 'https://ntfy.sh/' + TOPIC;
var seen = {}, presence = {}, accepted = {}, statusEl = {}, dotEl = {};
var acked = {}, ackTimers = {};
var panel = null, meter = null, micStream = null, micCtx = null, micRaf = 0;
var connOpen = false, connEl = null, lastPing = 0, lastMyId = '';
function normName(s) {
  return String(s || '').trim().replace(/\s+/g, ' ')
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase();
}
function idForName(name) {
  if (!name) return '';
  var raw = String(name).trim().toLowerCase(), i, j;
  if (raw === HOST_ID) return HOST_ID;
  for (i = 0; i < DEFS.length; i++) if (raw === DEFS[i].id) return DEFS[i].id;
  var n = normName(name);
  if (!n) return '';
  if (n === normName(HOST) || n === 'محمد فادي' || n.indexOf('الحفار') > -1) return HOST_ID;
  for (i = 0; i < DEFS.length; i++) {
    for (j = 0; j < DEFS[i].aliases.length; j++) {
      if (normName(DEFS[i].aliases[j]) === n) return DEFS[i].id;
    }
  }
  if (n.indexOf('ايهاب') === 0) return 'ehab';
  if (n.indexOf('ابو مهند') === 0) return 'abu-mohannad';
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
function myName() { try { return localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || ''; } catch (e) { return ''; } }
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
    try { localStorage.setItem('sahatiMemberId', id); } catch (e) {}
  } catch (e) {}
}
function myId() {
  var s = sessionGet('sahatiInviteMemberId');
  if (s && (s === HOST_ID || defFor(s))) return s;
  var byName = idForName(myName());
  if (byName) { try { if (localStorage.getItem('sahatiMemberId') !== byName) localStorage.setItem('sahatiMemberId', byName); } catch (e) {} return byName; }
  try {
    var stored = localStorage.getItem('sahatiMemberId') || '';
    if (stored && (stored === HOST_ID || defFor(stored))) return stored;
  } catch (e) {}
  return '';
}
function myDisplayName() { return sessionGet('sahatiInviteName') || myName() || labelFor(myId()); }
function isHost() { return myId() === HOST_ID; }
/* قناة النشر الفعلية: MQTT عبر WebSocket على وسيط عام، لأن ntfy.sh يمنع النشر من صفحات ويب أخرى (403/CORS) فيصل الاشتراك ولا يخرج الإرسال. يبقى اشتراك ntfy احتياطاً للاستقبال فقط. */ var BROKERS = ['wss://mqtt.eclipseprojects.io:443/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt']; var mqttWs = null, mqttReady = false, mqttBroker = 0, mqttBuf = new Uint8Array(0), mqttPingTimer = null, mqttPacketId = 1; function mqttEncLen(n) { var out = []; do { var b = n % 128; n = Math.floor(n / 128); if (n > 0) b |= 128; out.push(b); } while (n > 0); return out; } function mqttStr(s) { var e = new TextEncoder().encode(s); return [e.length >> 8, e.length & 255].concat(Array.from(e)); } function mqttPacket(type, body) { return new Uint8Array([type].concat(mqttEncLen(body.length)).concat(body)); } function mqttSend(bytes) { if (mqttWs && mqttWs.readyState === 1) mqttWs.send(bytes); } function mqttPublish(obj) { return new Promise(function (resolve, reject) { if (!mqttReady) { reject(new Error('قناة الدعوات غير متصلة بعد — انتظر المؤشر الأخضر')); return; } try { var payload = Array.from(new TextEncoder().encode(JSON.stringify(obj))); mqttSend(mqttPacket(obj.t === 'invite' ? 0x31 : 0x30, mqttStr(TOPIC).concat(payload))); resolve(true); } catch (e) { reject(e); } }); } function mqttHandlePacket(type, body) { var kind = type >> 4; if (kind === 2) { mqttPacketId++; mqttSend(mqttPacket(0x82, [mqttPacketId >> 8, mqttPacketId & 255].concat(mqttStr(TOPIC)).concat([0]))); } else if (kind === 9) { mqttReady = true; pnReady = true; connOpen = true; refreshIndicator(); pingPresence(true); } else if (kind === 3) { var tlen = (body[0] << 8) | body[1]; var start = 2 + tlen; var qos = (type >> 1) & 3; if (qos > 0) start += 2; try { onMessage(JSON.parse(new TextDecoder().decode(body.slice(start)))); } catch (e) {} } } function mqttOnData(data) { var chunk = new Uint8Array(data); var buf = new Uint8Array(mqttBuf.length + chunk.length); buf.set(mqttBuf); buf.set(chunk, mqttBuf.length); mqttBuf = buf; while (mqttBuf.length >= 2) { var mult = 1, len = 0, idx = 1, digit; do { if (idx >= mqttBuf.length) return; digit = mqttBuf[idx++]; len += (digit & 127) * mult; mult *= 128; } while (digit & 128); if (mqttBuf.length < idx + len) return; var type = mqttBuf[0]; var body = mqttBuf.slice(idx, idx + len); mqttBuf = mqttBuf.slice(idx + len); mqttHandlePacket(type, body); } } function mqttConnect() { try { mqttWs = new WebSocket(BROKERS[mqttBroker % BROKERS.length], ['mqtt']); } catch (e) { mqttBroker++; setTimeout(mqttConnect, 3000); return; } mqttWs.binaryType = 'arraybuffer'; var mqttDeadline = setTimeout(function () { if (!mqttReady) { try { mqttWs.close(); } catch (e) {} } }, 7000); mqttWs.addEventListener('close', function () { clearTimeout(mqttDeadline); }); mqttWs.onopen = function () { var cid = 'sahati-' + (myId() || 'guest') + '-' + Math.random().toString(36).slice(2, 10); var body = mqttStr('MQTT').concat([4, 2, 0, 60]).concat(mqttStr(cid)); mqttSend(mqttPacket(0x10, body)); if (mqttPingTimer) clearInterval(mqttPingTimer); mqttPingTimer = setInterval(function () { mqttSend(new Uint8Array([0xc0, 0])); }, 25000); }; mqttWs.onmessage = function (ev) { mqttOnData(ev.data); }; mqttWs.onerror = function () { try { mqttWs.close(); } catch (e) {} }; mqttWs.onclose = function () { var wasReady = mqttReady; mqttReady = false; connOpen = pnReady; refreshIndicator(); if (mqttPingTimer) clearInterval(mqttPingTimer); if (!wasReady) mqttBroker++; setTimeout(mqttConnect, 3000); }; } function publish(obj) {
  obj.ts = Date.now();
  return pubnubPublish(obj).catch(function () { return mqttPublish(obj); }).then(function (r) {
    if (r !== true) throw new Error('قناة الدعوات');
    return r;
  });
}
/* قناة HTTPS فورية احتياطية/أساسية عند حجب WebSocket: PubNub بمفاتيح تجريبية عامة مؤقتاً حتى يُنشر عامل Cloudflare الخاص أو مفاتيح PubNub خاصة. النشر والاشتراك الطويل عبر HTTPS ويعملان من GitHub Pages. */ var pnUuid = 'sahati-' + Math.random().toString(36).slice(2, 12), pnReady = false; function pubnubPublish(obj) { var url = 'https://ps.pndsn.com/publish/demo/demo/0/' + TOPIC + '/0/' + encodeURIComponent(JSON.stringify(obj)) + '?uuid=' + pnUuid + '&store=0'; return fetch(url).then(function (r) { if (!r.ok) throw new Error('قناة الدعوات ' + r.status); return true; }); } function pubnubSubscribe(tt, tr) { var url = 'https://ps.pndsn.com/v2/subscribe/demo/' + TOPIC + '/0?tt=' + (tt || 0) + '&tr=' + (tr || 0) + '&uuid=' + pnUuid; fetch(url).then(function (r) { if (!r.ok) throw new Error('subscribe ' + r.status); return r.json(); }).then(function (data) { pnReady = true; connOpen = true; refreshIndicator(); pingPresence(true); var nextTt = data && data.t ? data.t.t : tt; var nextTr = data && data.t ? data.t.r : tr; if (data && data.m) data.m.forEach(function (m) { if (m && m.d) onMessage(m.d); }); setTimeout(function () { pubnubSubscribe(nextTt, nextTr); }, 50); }).catch(function () { setTimeout(function () { pubnubSubscribe(tt, tr); }, 4000); }); } function publishQuiet(obj) { return publish(obj).catch(function () {}); }
function el(tag, css, text) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (text != null) e.textContent = text; return e; }
function btn(text, bg, fn) { var b = el('button', 'background:' + bg + ';color:#fff;border:0;border-radius:999px;padding:.7rem 1.3rem;font:inherit;font-weight:900;cursor:pointer;margin:.25rem', text); b.type = 'button'; b.onclick = fn; return b; }
function toast(text) { var t = el('div', 'position:fixed;bottom:1rem;inset-inline:1rem;z-index:99999;background:#123;color:#fff;padding:1rem;border-radius:14px;font-weight:900;text-align:center;box-shadow:0 12px 32px rgba(0,0,0,.35)', text); document.body.appendChild(t); setTimeout(function () { t.remove(); }, 6000); }
/* مؤشر اتصال ظاهر للعضو والمضيف: يعرف كل واحد قبل الإرسال هل القناة مفتوحة وبأي اسم */
function refreshIndicator() {
  if (!document.body) return;
  if (!connEl || !document.body.contains(connEl)) {
    connEl = el('div', 'position:fixed;top:.5rem;inset-inline-start:.5rem;z-index:99997;background:#fef3c7;color:#123;border:1px solid #123;border-radius:999px;padding:.28rem .65rem;font-weight:800;font-size:.78rem;line-height:1.35;box-shadow:0 4px 14px rgba(0,0,0,.22);max-width:62vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;pointer-events:none');
    connEl.id = 'invite-conn-status';
    connEl.setAttribute('role', 'status');
    document.body.appendChild(connEl);
  }
  var id = myId(), text, bg;
  if (!id) {
    text = '⚠️ اسمك الحالي «' + (myName() || 'غير مسجّل') + '» غير معروف للدعوات — عدّل اسمك إلى اسمك المعتمد';
    bg = '#fef3c7';
  } else if (connOpen) {
    text = '🟢 أنت متصل لاستقبال الدعوات';
    bg = '#dcfce7';
  } else {
    text = '⏳ جارٍ الاتصال بالدعوات…';
    bg = '#fef3c7';
  }
  if (connEl.textContent !== text) connEl.textContent = text;
  connEl.style.background = bg;
}
function pingPresence(force) {
  var id = myId();
  if (!id || id === HOST_ID) return;
  var now = Date.now();
  if (now - lastPing < (force ? 5000 : 20000)) return;
  lastPing = now;
  publishQuiet({ t: 'presence', from: myDisplayName(), fromId: id });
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
function presenceFresh(id) { return !!(presence[id] && Date.now() - presence[id] < 45000); }
function refreshDots() {
  DEFS.forEach(function (def) {
    if (dotEl[def.id]) dotEl[def.id].textContent = presenceFresh(def.id) ? '🟢 حاضر الآن في ساحتي' : '⚪ لم يظهر حضوره بعد — يجب أن يفتح ساحتي الآن ويبقى فيها';
  });
}
function invite(nameOrId) {
  var id = defFor(nameOrId) ? nameOrId : idForName(nameOrId);
  var def = defFor(id);
  if (!def) { toast('عضو غير معروف لقناة الدعوات: ' + nameOrId); return; }
  var inviteId = 'inv' + Date.now() + Math.floor(Math.random() * 1e6);
  delete acked[id];
  setStatus(id, '📨 جارٍ إرسال الدعوة إلى ' + def.label + '…');
  publish({ t: 'invite', id: inviteId, to: def.label, toId: id, from: myDisplayName() || HOST, fromId: HOST_ID, mode: window.__liveMode || 'visual' }).then(function () {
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
function buildPanel() {
  if (panel) return panel;
  panel = el('div', 'position:fixed;top:1rem;inset-inline:1rem;z-index:99998;background:#fff;color:#123;padding:1rem;border-radius:18px;box-shadow:0 18px 44px rgba(0,0,0,.35);max-width:560px;margin:auto;text-align:center;max-height:88vh;overflow:auto');
  panel.id = 'live-invite-panel';
  panel.appendChild(el('h3', 'margin:.2rem 0', '📩 دعوة الأعضاء إلى البث'));
  panel.appendChild(el('div', 'font-size:.9rem;color:#475569;font-weight:700;margin-bottom:.5rem', 'الحضور يظهر فقط إذا فتح العضو «ساحتي» وبقيت الصفحة مفتوحة وظهر له «🟢 أنت متصل لاستقبال الدعوات». بعد الإرسال انتظر «✅ الدعوة وصلت»؛ إن بقيت «⚠️ بانتظار» فالدعوة لم تصل جهازه بعد.'));
  DEFS.forEach(function (def) {
    var row = el('div', 'display:flex;align-items:center;gap:.5rem;justify-content:space-between;border-top:1px solid #e5e7eb;padding:.55rem 0;text-align:start');
    var info = el('div', 'flex:1');
    info.appendChild(el('div', 'font-weight:900', def.label + (def.id === 'ehab' ? ' (إيهاب عيسى / ايهاب عيسى أيضاً — نفس العضو)' : '')));
    var dot = el('div', 'font-size:.88rem;color:#475569;font-weight:700', '⚪ لم يظهر حضوره بعد — يجب أن يفتح ساحتي الآن ويبقى فيها');
    dotEl[def.id] = dot; info.appendChild(dot);
    var st = el('div', 'font-size:.9rem;font-weight:800;min-height:1.2em', accepted[def.id] ? '✅ قبل الدعوة — يدخل الآن بجانبك' : '');
    statusEl[def.id] = st; info.appendChild(st);
    row.appendChild(info);
    row.appendChild(btn('دعوة', '#1b8a3c', function () { invite(def.id); }));
    panel.appendChild(row);
  });
  panel.appendChild(btn('إغلاق', '#64748b', function () { panel.style.display = 'none'; }));
  document.body.appendChild(panel);
  return panel;
}
function openPanel() {
  buildPanel().style.display = 'block';
  refreshDots();
  publishQuiet({ t: 'ping', from: myDisplayName() || HOST, fromId: HOST_ID });
}
function addHostButtons(container, after) {
  if (!isHost() || !container || container.querySelector('.live-invite-btn')) return;
  var b = btn('📩 دعوة الأعضاء', '#b45309', openPanel); b.className = 'live-invite-btn';
  var m = btn('🎙️ صوتك واصل؟', '#7c3aed', startMeter); m.className = 'live-mic-btn';
  if (after && after.parentNode === container) { after.after(m); after.after(b); } else { container.appendChild(b); container.appendChild(m); }
}
function placeButtons() {
  var startBtn = document.getElementById('live-start-btn');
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
    if (window.startLive) window.startLive('guest', msg.mode || 'visual');
    var room = document.getElementById('live-room');
    if (room) room.scrollIntoView({ behavior: 'smooth' });
  } else toast('رفضت الدعوة');
}
function showInvite(msg) {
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
  setTimeout(function () { if (overlay.parentNode) overlay.remove(); }, 90000);
}
/* تفعيل المدعو تلقائياً بجانب المضيف عند وصوله لقائمة الضيوف:
   اسم الضيف في الفيديو قد يكون أي صورة من الاسم، فنطابق بالمعرّف أيضاً */
window.addEventListener('message', function (e) {
  var d = e.data;
  if (!d || !d.guestList || !isHost()) return;
  Object.keys(d.guestList).forEach(function (slot) {
    var g = d.guestList[slot];
    if (g && g.label && (accepted[g.label] || accepted[idForName(g.label)]) && !g.active && !g.activated && !g.onStage) {
      var frames = document.querySelectorAll('#live-room iframe');
      for (var i = 0; i < frames.length; i++) {
        if ((frames[i].src || '').indexOf('director') > -1 && frames[i].contentWindow) {
          frames[i].contentWindow.postMessage({ activate: true, target: slot }, '*');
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
  var fromId = msg.fromId || idForName(msg.from);
  var toId = msg.toId || idForName(msg.to);
  if (msg.t === 'ping') {
    if (me && me !== HOST_ID) pingPresence(true);
  } else if (msg.t === 'presence' && fromId) {
    presence[fromId] = Date.now(); refreshDots();
  } else if (msg.t === 'invite') {
    var mine = (toId && me && toId === me) || (!toId && msg.to && msg.to === myName());
    if (!mine || fromId === me) return;
    if (alreadySeen(msg.id) || Date.now() - (msg.ts || 0) > 300000) return;
    markSeen(msg.id);
    showInvite(msg);
    publishQuiet({ t: 'ack', id: msg.id, from: myDisplayName(), fromId: me, to: msg.from || HOST, toId: fromId || HOST_ID });
  } else if (msg.t === 'ack' && isHost() && fromId) {
    acked[fromId] = msg.id || '';
    if (ackTimers[fromId]) { clearTimeout(ackTimers[fromId]); delete ackTimers[fromId]; }
    presence[fromId] = Date.now(); refreshDots();
    setStatus(fromId, '✅ الدعوة وصلت إلى ' + labelFor(fromId) + ' — بانتظار قبوله');
  } else if (msg.t === 'accept' && isHost() && fromId) {
    accepted[fromId] = true;
    accepted[labelFor(fromId)] = true;
    if (msg.from) accepted[msg.from] = true;
    var def = defFor(fromId);
    if (def) def.aliases.forEach(function (a) { accepted[a] = true; });
    presence[fromId] = Date.now(); refreshDots();
    setStatus(fromId, '✅ قبل الدعوة — يدخل الآن بجانبك');
    toast('✅ قبل ' + (msg.from || labelFor(fromId)) + ' الدعوة ويدخل بجانبك في الفيديو');
  } else if (msg.t === 'decline' && isHost() && fromId) {
    setStatus(fromId, '❌ رفض الدعوة');
    toast('❌ رفض ' + (msg.from || labelFor(fromId)) + ' الدعوة');
  }
}
function subscribe() {
  try {
    pubnubSubscribe(0, 0); mqttConnect(); var es = new EventSource(BASE + '/sse');
    es.onopen = function () { refreshIndicator(); };
    es.onerror = function () { refreshIndicator(); };
    es.onmessage = function (e) { try { var outer = JSON.parse(e.data); if (outer.message) onMessage(JSON.parse(outer.message)); } catch (err) {} };
  } catch (e) { connOpen = false; refreshIndicator(); }
}
/* إن فُتحت ساحتي بعد إرسال الدعوة بقليل، نسترجع دعوات آخر ٥ دقائق من ذاكرة ntfy */
function replayMissed() {
  try {
    fetch(BASE + '/json?poll=1&since=5m').then(function (r) { return r.text(); }).then(function (txt) {
      txt.split(String.fromCharCode(10)).forEach(function (line) {
        if (!line.trim()) return;
        try {
          var outer = JSON.parse(line);
          if (!outer.message) return;
          var msg = JSON.parse(outer.message);
          if (msg.t === 'invite') onMessage(msg);
        } catch (e) {}
      });
    }).catch(function () {});
  } catch (e) {}
}
applyUrlIdentity();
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
window.liveInvite = { invite: invite, openPanel: openPanel, startMeter: startMeter, myId: myId, idForName: idForName, labelFor: labelFor, defs: DEFS };
})();
