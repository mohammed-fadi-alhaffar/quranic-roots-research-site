(function () {
  'use strict';
  var ROOM = 'sahatiArena8Kq4Zx7Pm2Nv9Rt5Wy3Hb6';
  var PASS = 'L9pQ4xZ7mK2vN8rT5wY3bH6sD1fG';
  var HOST = 'محمد فادي الحفار';
  var ctrl = null, stage = null, poll = null, selfVideo = null, selfStream = null, cover = null, retryBtn = null, ctrlSrc = '';
  var admitted = {}, guestMic = {}, micOn = true, role = '';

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
  function frame(src, title, z) {
    var f = document.createElement('iframe');
    f.title = title; f.src = src;
    f.allow = 'camera; microphone; autoplay; fullscreen';
    f.setAttribute('allowfullscreen', '');
    f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#06281c;z-index:' + z;
    return f;
  }
  function stopSelf() {
    if (selfStream) selfStream.getTracks().forEach(function (t) { t.stop(); });
    selfStream = null;
    if (selfVideo) selfVideo.srcObject = null;
  }
  function endLive() {
    send({ hangup: true });
    if (stage && stage.contentWindow) stage.contentWindow.postMessage({ hangup: true }, '*');
    if (poll) clearInterval(poll);
    poll = null; ctrl = null; stage = null; admitted = {};
    stopSelf();
    var box = document.getElementById('live-room');
    if (box) box.innerHTML = '<p style="text-align:center;font-weight:800">انتهى البث. يمكنك البدء من جديد متى شئت.</p>';
  }
  function layoutSelf() {
    if (!selfVideo) return;
    var anyAdmitted = Object.keys(admitted).some(function (s) { return admitted[s]; });
    var disp = selfStream ? 'block' : 'none';
    if (role === 'guest' || anyAdmitted) {
      selfVideo.style.cssText = 'display:' + disp + ';position:absolute;left:12px;bottom:12px;width:34%;height:26%;object-fit:cover;border-radius:12px;border:2px solid #c9a227;transform:scaleX(-1);z-index:6;background:transparent';
    } else {
      selfVideo.style.cssText = 'display:' + disp + ';position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scaleX(-1);z-index:6;background:transparent';
    }
    if (cover) cover.style.display = anyAdmitted ? 'none' : '';
  }
  function startSelf() {
    if (videoOff() || !selfVideo) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (cover) cover.textContent = 'المتصفح لا يتيح الكاميرا هنا. جرّب متصفحًا آخر على هاتفك.';
      return;
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
      .then(function (stream) {
        selfStream = stream;
        selfVideo.srcObject = stream;
        selfVideo.play();
        if (cover) cover.style.display = 'none';
        if (retryBtn) retryBtn.style.display = 'none';
        layoutSelf();
      })
      .catch(function () {
        if (cover) {
          cover.style.display = '';
          cover.textContent = 'لم تصل الكاميرا بعد. اضغط الزر واسمح للكاميرا والميكروفون.';
        }
        if (retryBtn) retryBtn.style.display = '';
        layoutSelf();
      });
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
          layoutSelf();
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
    role = r === 'guest' ? 'guest' : 'host';
    var box = document.getElementById('live-room');
    if (!box) return;
    if (poll) clearInterval(poll);
    stopSelf();
    admitted = {}; guestMic = {}; micOn = true;
    var nm = myName() || (role === 'host' ? HOST : 'عضو ساحتي');
    var off = videoOff() ? '&novideo' : '';
    box.innerHTML = '';
    var status = document.createElement('p');
    status.style.cssText = 'text-align:center;font-weight:800;line-height:1.9';
    status.textContent = role === 'host'
      ? 'أنت على المسرح الآن. اسمح للكاميرا والميكروفون إن طلب المتصفح — وقد يطلبهما مرتين — وانتظر طلبات الأعضاء هنا.'
      : 'أنت تشاهد البث الآن. اسمح للكاميرا والميكروفون إن طلب المتصفح — وقد يطلبهما مرتين — وسيظهر طلبك عند المضيف ليدخلك إلى المسرح.';
    box.appendChild(status);
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:relative;width:100%;height:70vh;min-height:480px;border-radius:16px;overflow:hidden;background:linear-gradient(180deg,#0b6b3a,#06281c)';
    box.appendChild(wrap);
    if (role === 'host') {
      ctrlSrc = 'https://vdo.ninja/?director=' + ROOM + '&password=' + PASS +
        '&showdirector&queue&webcam&autostart&label=' + encodeURIComponent(nm) +
        '&cleandirector&cleanoutput&hidesolo&hidemenu&chatbutton=0' + off;
      ctrl = frame(ctrlSrc, 'البث المباشر', 1);
      wrap.appendChild(ctrl);
      stage = frame('https://vdo.ninja/?room=' + ROOM + '&password=' + PASS +
        '&scene=0&noaudio&cleanoutput&hidesolo&hidemenu&chatbutton=0&label=' +
        encodeURIComponent(nm), 'المسرح', 2);
      wrap.appendChild(stage);
      cover = document.createElement('div');
      cover.style.cssText = 'position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;text-align:center;padding:2rem;color:#f7f1da;font-weight:900;font-size:1.3rem;line-height:2;background:linear-gradient(180deg,#0b6b3a,#06281c)';
      cover.textContent = 'اسمح للكاميرا والميكروفون، وستظهر صورتك هنا فورًا.';
      wrap.appendChild(cover);
    } else {
      ctrlSrc = 'https://vdo.ninja/?room=' + ROOM + '&password=' + PASS +
        '&screen&webcam&autostart&label=' + encodeURIComponent(nm) +
        '&cleanoutput&hidesolo&hidemenu&chatbutton=0' + off;
      ctrl = frame(ctrlSrc, 'البث المباشر', 1);
      wrap.appendChild(ctrl);
      stage = null; cover = null;
    }
    selfVideo = document.createElement('video');
    selfVideo.muted = true;
    selfVideo.autoplay = true;
    selfVideo.playsInline = true;
    selfVideo.setAttribute('playsinline', '');
    wrap.appendChild(selfVideo);
    retryBtn = btn('اسمح للكاميرا وحاول مرة أخرى', '#c9a227', function () {
      startSelf();
      if (ctrl && ctrlSrc) ctrl.src = ctrlSrc;
    });
    retryBtn.style.position = 'absolute';
    retryBtn.style.zIndex = '7';
    retryBtn.style.left = '50%';
    retryBtn.style.top = '62%';
    retryBtn.style.transform = 'translateX(-50%)';
    retryBtn.style.display = 'none';
    wrap.appendChild(retryBtn);
    layoutSelf();
    startSelf();
    if (role === 'host') {
      var guests = document.createElement('div');
      guests.id = 'live-guests';
      guests.style.cssText = 'text-align:center;margin-top:1rem;font-weight:700';
      guests.textContent = 'لا طلبات بعد. عندما يطلب عضو الانضمام سيظهر اسمه هنا.';
      box.appendChild(guests);
      poll = setInterval(function () { send({ getGuestList: true }); }, 2500);
      setTimeout(function () { send({ getGuestList: true }); }, 3000);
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

  var setupTries = 0;
  function setup() {
    var panel = document.getElementById('live-panel');
    var hostBtn = document.getElementById('live-start-btn');
    if (!panel || !hostBtn) {
      if (setupTries++ < 20) setTimeout(setup, 500);
      return;
    }
    if (document.getElementById('live-guest-btn')) return;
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
