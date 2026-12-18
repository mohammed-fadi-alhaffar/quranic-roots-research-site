(function () {
  'use strict';
  var ROOM = 'sahatiArena8Kq4Zx7Pm2Nv9Rt5Wy3Hb6';
  var PASS = 'L9pQ4xZ7mK2vN8rT5wY3bH6sD1fG';
  var HOST = 'محمد فادي الحفار';
  var ctrl = null, stage = null, poll = null;
  var admitted = {}, guestMic = {}, micOn = true;

  function myName() {
    try { return localStorage.getItem('arenaName') || localStorage.getItem('sahatiName') || ''; }
    catch (e) { return ''; }
  }
  function videoOff() {
    var c = document.querySelector('input[name="live-camera"]:checked');
    return !!(c && c.value === 'off');
  }
  function btn(text, bg, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = text;
    b.style.cssText = 'background:' + bg + ';color:#fff;border:0;border-radius:999px;padding:.8rem 1.4rem;font:inherit;font-weight:900;cursor:pointer;margin:.3rem';
    b.onclick = fn;
    return b;
  }
  function send(msg) { if (ctrl && ctrl.contentWindow) ctrl.contentWindow.postMessage(msg, '*'); }
  function frame(src, title, hidden) {
    var f = document.createElement('iframe');
    f.title = title; f.src = src;
    f.allow = 'camera; microphone; autoplay; fullscreen';
    f.setAttribute('allowfullscreen', '');
    f.style.cssText = hidden
      ? 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;border:0'
      : 'width:100%;height:70vh;min-height:480px;border:0;border-radius:16px;background:#06281c';
    return f;
  }
  function endLive() {
    send({ hangup: true });
    if (stage && stage.contentWindow) stage.contentWindow.postMessage({ hangup: true }, '*');
    if (poll) clearInterval(poll);
    poll = null; ctrl = null; stage = null; admitted = {};
    var box = document.getElementById('live-room');
    if (box) box.innerHTML = '<p style="text-align:center;font-weight:800">انتهى البث. يمكنك البدء من جديد متى شئت.</p>';
  }
  function renderGuests(list) {
    var box = document.getElementById('live-guests');
    if (!box) return;
    box.innerHTML = '';
    var slots = Object.keys(list || {}).filter(function (s) {
      var g = list[s];
      return g && g.label && g.label !== HOST && g.label !== myName();
    });
    if (!slots.length) {
      box.textContent = 'لا طلبات بعد. عندما يطلب عضو الانضمام سيظهر اسمه هنا.';
      return;
    }
    slots.forEach(function (slot) {
      var g = list[slot];
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.4rem;margin:.5rem 0';
      var nm = document.createElement('strong');
      nm.textContent = g.label;
      row.appendChild(nm);
      row.appendChild(btn(admitted[slot] ? 'إخراج من المسرح' : 'إدخال إلى المسرح',
        admitted[slot] ? '#8a6d1f' : '#1a7f4b', function () {
          admitted[slot] = !admitted[slot];
          send({ activate: !!admitted[slot], target: slot });
          renderGuests(list);
        }));
      row.appendChild(btn(guestMic[slot] === false ? 'فتح صوت الضيف' : 'كتم صوت الضيف', '#444', function () {
        guestMic[slot] = guestMic[slot] === false;
        send({ mic: guestMic[slot], target: slot });
        renderGuests(list);
      }));
      box.appendChild(row);
    });
  }
  window.addEventListener('message', function (e) {
    if (e.data && e.data.guestList) renderGuests(e.data.guestList);
  });

  function startLive(r) {
    var role = r === 'guest' ? 'guest' : 'host';
    var box = document.getElementById('live-room');
    if (!box) return;
    if (poll) clearInterval(poll);
    admitted = {}; guestMic = {}; micOn = true;
    var nm = myName() || (role === 'host' ? HOST : 'عضو ساحتي');
    var off = videoOff() ? '&novideo' : '';
    box.innerHTML = '';
    var status = document.createElement('p');
    status.style.cssText = 'text-align:center;font-weight:800;line-height:1.9';
    status.textContent = role === 'host'
      ? 'أنت على المسرح الآن. اسمح للكاميرا إن طلب المتصفح، وانتظر طلبات الأعضاء هنا.'
      : 'أنت تشاهد البث الآن. اسمح للكاميرا إن طلب المتصفح، وسيظهر طلبك عند المضيف ليدخلك إلى المسرح.';
    box.appendChild(status);
    if (role === 'host') {
      ctrl = frame('https://vdo.ninja/?director=' + ROOM + '&password=' + PASS +
        '&showdirector&queue&webcam&autostart&label=' + encodeURIComponent(nm) +
        '&cleandirector&hidesolo&hidemenu&chatbutton=0' + off, 'البث المباشر', true);
      box.appendChild(ctrl);
      stage = frame('https://vdo.ninja/?room=' + ROOM + '&password=' + PASS +
        '&scene=0&noaudio&cleanoutput&hidesolo&hidemenu&chatbutton=0&label=' +
        encodeURIComponent(nm), 'المسرح', false);
      box.appendChild(stage);
      var guests = document.createElement('div');
      guests.id = 'live-guests';
      guests.style.cssText = 'text-align:center;margin-top:1rem;font-weight:700';
      guests.textContent = 'لا طلبات بعد. عندما يطلب عضو الانضمام سيظهر اسمه هنا.';
      box.appendChild(guests);
      poll = setInterval(function () { send({ getGuestList: true }); }, 2500);
      setTimeout(function () { send({ getGuestList: true }); }, 3000);
    } else {
      ctrl = frame('https://vdo.ninja/?room=' + ROOM + '&password=' + PASS +
        '&screen&webcam&autostart&label=' + encodeURIComponent(nm) +
        '&cleanoutput&hidesolo&hidemenu&chatbutton=0' + off, 'البث المباشر', false);
      box.appendChild(ctrl);
      stage = null;
    }
    var controls = document.createElement('div');
    controls.style.cssText = 'text-align:center;margin-top:.6rem';
    var micBtn = btn('كتم صوتي', '#444', function () {
      micOn = !micOn;
      send({ mic: micOn });
      micBtn.textContent = micOn ? 'كتم صوتي' : 'فتح صوتي';
    });
    controls.appendChild(micBtn);
    controls.appendChild(btn(role === 'host' ? 'إنهاء البث' : 'مغادرة البث', '#c62828', endLive));
    box.appendChild(controls);
    var note = document.getElementById('live-note');
    if (note) {
      note.hidden = false;
      note.textContent = 'إن طلب المتصفح إذن الكاميرا أو الميكروفون فاسمح له، وستظهر صورتك هنا داخل ساحتي.';
    }
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  window.startLive = startLive;

  function setup() {
    var panel = document.getElementById('live-panel');
    var hostBtn = document.getElementById('live-start-btn');
    if (!panel || !hostBtn || document.getElementById('live-guest-btn')) return;
    var p = panel.querySelector('p');
    if (p) p.textContent = 'اضغط الزر وستظهر صورتك هنا داخل ساحتي. يشاهد الأعضاء البث ويطلبون الانضمام، وتُدخل من تشاء إلى المسرح بجانبك.';
    hostBtn.textContent = '🔴 أبدأ البث';
    hostBtn.onclick = function () { startLive('host'); };
    var guestBtn = btn('أشاهد وأطلب الانضمام إلى البث', '#1a7f4b', function () { startLive('guest'); });
    guestBtn.id = 'live-guest-btn';
    guestBtn.style.display = 'block';
    guestBtn.style.width = '100%';
    guestBtn.style.margin = '.7rem 0 0';
    hostBtn.parentNode.insertBefore(guestBtn, hostBtn.nextSibling);
    var nm = myName();
    if (nm === HOST) guestBtn.style.display = 'none';
    else if (nm) hostBtn.style.display = 'none';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
