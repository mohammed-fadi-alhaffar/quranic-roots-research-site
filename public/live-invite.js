/* دعوة الأعضاء إلى البث المباشر في ساحتي + مقياس صوت المضيف.
   القناة الفورية: مرحّل ntfy العام (لا خادم خاص منشور بعد؛ arena-worker غير منشور).
   حدود صريحة: تصل الدعوة فقط إن كان العضو فاتحاً صفحة ساحتي الآن باسمه المعتمد،
   ولا توجد إشعارات دفع عند إغلاق الصفحة. القناة عامة تقنياً، فلا تُرسل فيها أسرار:
   رسائلها أسماء الأعضاء وحالة الدعوة فقط. */
(function () {
'use strict';
var HOST = 'محمد فادي الحفار';
var MEMBERS = ['لين', 'إيهاب عمر', 'إيهاب', 'أبو مهند', 'فوزان'];
var TOPIC = 'sahati-live-invite-7Pm2Nv9Rt5Wy3';
var BASE = 'https://ntfy.sh/' + TOPIC;
var seen = {}, presence = {}, accepted = {}, statusEl = {}, dotEl = {};
var panel = null, meter = null, micStream = null, micCtx = null, micRaf = 0;
function myName() { try { return localStorage.getItem('arenaName') || localStorage.getItem('sahatiName') || ''; } catch (e) { return ''; } }
function isHost() { var n = myName(); return !n || n === HOST || n.indexOf('فادي') > -1 || n.indexOf('الحفار') > -1; }
function publish(obj) { obj.ts = Date.now(); return fetch(BASE, { method: 'POST', body: JSON.stringify(obj) }).catch(function () {}); }
function el(tag, css, text) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (text != null) e.textContent = text; return e; }
function btn(text, bg, fn) { var b = el('button', 'background:' + bg + ';color:#fff;border:0;border-radius:999px;padding:.7rem 1.3rem;font:inherit;font-weight:900;cursor:pointer;margin:.25rem', text); b.type = 'button'; b.onclick = fn; return b; }
function toast(text) { var t = el('div', 'position:fixed;bottom:1rem;inset-inline:1rem;z-index:99999;background:#123;color:#fff;padding:1rem;border-radius:14px;font-weight:900;text-align:center;box-shadow:0 12px 32px rgba(0,0,0,.35)', text); document.body.appendChild(t); setTimeout(function () { t.remove(); }, 6000); }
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
    meter.appendChild(el('div', 'font-weight:600;font-size:.85rem;color:#555;margin-top:.4rem', 'يتحرك الشريط مع صوتك = ميكروفونك يعمل ويصلك. لا نعيد تشغيل صوتك عليك حتى لا يحدث صدى.'));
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
/* لوحة دعوة الأعضاء (للمضيف) */
function setStatus(name, text) { if (statusEl[name]) statusEl[name].textContent = text; }
function refreshDots() { MEMBERS.forEach(function (name) { if (dotEl[name]) dotEl[name].textContent = presence[name] ? '🟢 فاتح ساحتي الآن' : '⚪ غير ظاهر الآن'; }); }
function invite(name) { var id = 'inv' + Date.now() + Math.floor(Math.random() * 1e6); setStatus(name, '📩 أُرسلت الدعوة… بانتظار ردّه'); publish({ t: 'invite', id: id, to: name, from: HOST, mode: window.liveMode || 'visual' }); }
function buildPanel() {
  if (panel) return panel;
  panel = el('div', 'position:fixed;top:1rem;inset-inline:1rem;z-index:99998;background:#fff;color:#123;padding:1.1rem;border-radius:18px;box-shadow:0 16px 40px rgba(0,0,0,.35);max-width:480px;margin:auto;display:none;max-height:92vh;overflow:auto');
  panel.id = 'live-invite-panel';
  panel.appendChild(el('h3', 'margin:.2rem 0', '📩 دعوة الأعضاء إلى البث'));
  panel.appendChild(el('p', 'margin:.3rem 0;font-weight:600;color:#444', 'اضغط «دعوة» بجانب العضو، فتظهر على شاشته: «فادي يريد مشاركتك، هل ترغب بالمشاركة؟ نعم / لا». إن ضغط نعم دخل بجانبك في الفيديو تلقائياً. تصل الدعوة إن كان فاتحاً ساحتي الآن باسمه.'));
  MEMBERS.forEach(function (name) {
    var row = el('div', 'display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;padding:.55rem 0;border-top:1px solid #e5e7eb');
    row.appendChild(el('strong', 'min-width:7rem', name));
    dotEl[name] = el('span', 'font-size:.85rem;color:#555', '⚪ غير ظاهر الآن');
    row.appendChild(dotEl[name]);
    row.appendChild(btn('دعوة', '#1b8a3c', function () { invite(name); }));
    statusEl[name] = el('span', 'font-size:.9rem;font-weight:800;color:#7c2d12', '');
    row.appendChild(statusEl[name]);
    panel.appendChild(row);
  });
  var foot = el('div', 'margin-top:.7rem;text-align:center');
  foot.appendChild(btn('🎙️ صوتك واصل؟ افحص الميكروفون', '#7c3aed', startMeter));
  foot.appendChild(btn('إغلاق', '#64748b', function () { panel.style.display = 'none'; }));
  panel.appendChild(foot);
  document.body.appendChild(panel);
  return panel;
}
function openPanel() { var p = buildPanel(); p.style.display = p.style.display === 'none' ? 'block' : 'none'; if (p.style.display === 'block') { presence = {}; refreshDots(); publish({ t: 'ping', from: HOST }); } }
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
function bumpBell() { var badge = document.querySelector('[id*="bell-badge"],[class*="bell-badge"]'); if (badge) { badge.textContent = String((parseInt(badge.textContent, 10) || 0) + 1); badge.style.display = ''; } }
function answerInvite(msg, yes) {
  publish({ t: yes ? 'accept' : 'decline', id: msg.id, from: myName(), to: msg.from });
  if (yes) {
    toast('✅ قبلت الدعوة — تدخل الآن بجانب فادي، اسمح بالكاميرا والميكروفون');
    if (window.startLive) window.startLive('guest', msg.mode || 'visual');
    var room = document.getElementById('live-room');
    if (room) room.scrollIntoView({ behavior: 'smooth' });
  } else toast('رفضت الدعوة');
}
function showInvite(msg) {
  bumpBell();
  try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
  var overlay = el('div', 'position:fixed;inset:0;z-index:99999;background:rgba(10,20,35,.72);display:flex;align-items:center;justify-content:center;padding:1rem');
  overlay.id = 'live-invite-modal';
  var card = el('div', 'background:#fff;color:#123;border-radius:20px;padding:1.6rem;max-width:420px;width:100%;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.4)');
  card.appendChild(el('div', 'font-size:2.6rem', '📩'));
  card.appendChild(el('h3', 'margin:.5rem 0;font-size:1.35rem', 'فادي يريد مشاركتك، هل ترغب بالمشاركة؟'));
  card.appendChild(el('p', 'font-weight:600;color:#444', 'ستدخل معه في فيديو واحد لتتحدثا معاً في بث ساحتي المباشر.'));
  var row = el('div', 'display:flex;justify-content:center;gap:.6rem;flex-wrap:wrap');
  row.appendChild(btn('نعم، أشارك', '#1b8a3c', function () { overlay.remove(); answerInvite(msg, true); }));
  row.appendChild(btn('لا', '#b91c1c', function () { overlay.remove(); answerInvite(msg, false); }));
  card.appendChild(row); overlay.appendChild(card); document.body.appendChild(overlay);
  setTimeout(function () { if (overlay.parentNode) overlay.remove(); }, 90000);
}
/* تفعيل المدعو تلقائياً بجانب المضيف عند وصوله لقائمة الضيوف */
window.addEventListener('message', function (e) {
  var d = e.data;
  if (!d || !d.guestList || !isHost()) return;
  Object.keys(d.guestList).forEach(function (slot) {
    var g = d.guestList[slot];
    if (g && g.label && accepted[g.label] && !g.active && !g.activated && !g.onStage) {
      var frames = document.querySelectorAll('#live-room iframe');
      for (var i = 0; i < frames.length; i++) {
        if ((frames[i].src || '').indexOf('director') > -1 && frames[i].contentWindow) {
          frames[i].contentWindow.postMessage({ activate: true, target: slot }, '*');
          setStatus(g.label, '✅ قبل ودخل بجانبك في الفيديو');
        }
      }
    }
  });
});
/* استقبال الرسائل الفورية */
function onMessage(msg) {
  if (!msg || !msg.t) return;
  var me = myName();
  if (msg.t === 'ping' && me && MEMBERS.indexOf(me) > -1) publish({ t: 'presence', from: me });
  else if (msg.t === 'presence' && msg.from) { presence[msg.from] = Date.now(); refreshDots(); }
  else if (msg.t === 'invite' && msg.to === me && msg.from !== me) {
    if (seen[msg.id] || Date.now() - (msg.ts || 0) > 120000) return;
    seen[msg.id] = true; showInvite(msg);
  } else if (msg.t === 'accept' && isHost()) {
    accepted[msg.from] = true; setStatus(msg.from, '✅ قبل الدعوة — يدخل الآن بجانبك');
    toast('✅ قبل ' + msg.from + ' الدعوة ويدخل بجانبك في الفيديو');
  } else if (msg.t === 'decline' && isHost()) {
    setStatus(msg.from, '❌ رفض الدعوة'); toast('❌ رفض ' + msg.from + ' الدعوة');
  }
}
function subscribe() {
  try {
    var es = new EventSource(BASE + '/sse');
    es.onmessage = function (e) { try { var outer = JSON.parse(e.data); if (outer.message) onMessage(JSON.parse(outer.message)); } catch (err) {} };
  } catch (e) {}
}
subscribe();
placeButtons();
new MutationObserver(placeButtons).observe(document.documentElement, { childList: true, subtree: true });
window.liveInvite = { invite: invite, openPanel: openPanel, startMeter: startMeter };
})();
