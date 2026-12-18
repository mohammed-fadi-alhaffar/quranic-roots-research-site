(function () {
  'use strict';
  var ROOM = 'sahatiArena8Kq4Zx7Pm2Nv9Rt5Wy3Hb6';
  var PASS = 'L9pQ4xZ7mK2vN8rT5wY3bH6sD1fG';
  var HOST = 'محمد فادي الحفار';
  var ctrl = null, stage = null, poll = null, selfVideo = null, selfStream = null, cover = null, retryBtn = null, ctrlSrc = '';
  var admitted = {}, guestMic = {}, micOn = true, role = '';  var liveMode = 'visual', audioStage = null, lastGuestList = {};

  function myName() {
    try { return localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || ''; }
    catch (e) { return ''; }
  }
  function videoOff() {
    var c = document.querySelector('input[name="live-camera"]:checked');
    return liveMode === 'audio' || !!(c && c.value === 'off');
  }
  function initials(name) { var p = String(name || 'عضو').trim().split(/\s+/); return ((p[0] || 'ع').charAt(0) + ' ' + ((p[1] || '').charAt(0) || '')).trim(); }   function photoFor(name) { if (name === HOST) return 'mohammed-fadi-alhaffar.jpg'; if (name && name === myName()) { try { return localStorage.getItem('sahatiPhoto') || ''; } catch (e) {} } return ''; }   function avatar(name, label, size) { var wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:.45rem;color:#fff;font-weight:900;text-align:center'; var c = document.createElement('div'); c.style.cssText = 'width:' + size + 'px;height:' + size + 'px;border-radius:50%;border:4px solid #e8c766;background:linear-gradient(145deg,#1a7f4b,#064e2a);display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:' + Math.round(size / 3) + 'px;box-shadow:0 10px 28px rgba(0,0,0,.35)'; var ph = photoFor(name); if (ph) { var img = document.createElement('img'); img.src = ph; img.alt = name; img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block'; img.onerror = function () { img.remove(); c.textContent = initials(name); }; c.appendChild(img); } else c.textContent = initials(name); var t = document.createElement('div'); t.textContent = label || name; t.style.cssText = 'max-width:190px;line-height:1.5;text-shadow:0 2px 8px rgba(0,0,0,.45)'; wrap.appendChild(c); wrap.appendChild(t); return wrap; }   function renderAudioStage() { if (!audioStage || liveMode !== 'audio') return; audioStage.innerHTML = ''; var title = document.createElement('div'); title.textContent = '🎙️ بث مباشر صوتي — الكاميرا مغلقة'; title.style.cssText = 'font-size:1.35rem;font-weight:900;color:#e8c766;text-align:center'; audioStage.appendChild(title); audioStage.appendChild(avatar(HOST, HOST + ' — المضيف', 150)); var row = document.createElement('div'); row.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:1rem;width:100%'; var names = []; Object.keys(lastGuestList || {}).forEach(function (slot) { var g = lastGuestList[slot]; if (!g || !g.label || g.label === HOST) return; var active = admitted[slot] || g.active === true || g.activated === true || g.onStage === true; if (active && names.indexOf(g.label) < 0) names.push(g.label); }); if (role === 'guest') { var me = myName() || 'عضو ساحتي'; if (names.indexOf(me) < 0) names.unshift(me); } if (!names.length) { var wait = document.createElement('div'); wait.textContent = role === 'host' ? 'بانتظار طلبات الانضمام الصوتي…' : 'بانتظار قبول المضيف…'; wait.style.cssText = 'font-weight:800;color:#f7f1da;text-align:center'; row.appendChild(wait); } names.forEach(function (n) { row.appendChild(avatar(n, role === 'guest' && n === (myName() || 'عضو ساحتي') ? n + ' — أنت' : n, 104)); }); audioStage.appendChild(row); }   function applyModeLabels() { var panel = document.getElementById('live-panel'); if (!panel) return; var audio = liveMode === 'audio'; var cam = document.querySelector('input[name="live-camera"][value="' + (audio ? 'off' : 'on') + '"]'); if (cam) cam.checked = true; var h = panel.querySelector('h2'); if (h) h.textContent = audio ? '🎙️ بث مباشر صوتي' : '🔴 بث مباشر مرئي'; var p = panel.querySelector('p'); if (p) p.textContent = audio ? 'اضغط الزر لبدء بث صوتي داخل ساحتي، والكاميرا مغلقة. يسمع الأعضاء ويطلبون الانضمام صوتياً، وتدخل من تقبله إلى المسرح.' : 'اضغط الزر وستظهر صورتك هنا داخل ساحتي. يشاهد الأعضاء البث ويطلبون الانضمام، وتدخل من تقبله إلى المسرح.'; var hostBtn = document.getElementById('live-start-btn'); if (hostBtn) hostBtn.textContent = audio ? '🎙️ أبدأ البث الصوتي' : '🔴 أبدأ البث المرئي'; var guestBtn = document.getElementById('live-guest-btn'); if (guestBtn) guestBtn.textContent = audio ? '🎙️ أستمع وأطلب الانضمام صوتياً' : 'أشاهد وأطلب الانضمام إلى البث'; var notes = panel.querySelectorAll('#live-room p'); if (notes.length > 1) notes[notes.length - 1].textContent = audio ? 'الكاميرا مغلقة في هذا البث. إن طلب المتصفح إذن الميكروفون فاسمح له، وستظهر صورتك أو أحرف اسمك في دائرة هنا داخل ساحتي.' : 'إن طلب المتصفح إذن الكاميرا أو الميكروفون فاسمح له، وستظهر صورتك هنا داخل ساحتي.'; }   function setLiveMode(mode) { liveMode = mode === 'audio' ? 'audio' : 'visual'; window.liveMode = liveMode; applyModeLabels(); }   function btn(text, bg, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = text;
    b.style.cssText = 'background:' + bg + ';color:#fff;border:0;border-radius:999px;padding:.8rem 1.4rem;font:inherit;font-weight:900;cursor:pointer;margin:.3rem';
    b.onclick = fn;
    return b;
  }
  function send(msg) { if (ctrl && ctrl.contentWindow) ctrl.contentWindow.postMessage(msg, '*'); } /* تسجيل الحلقة محلياً */ var rec = null, recChunks = [], recStream = null, recTimer = null, recStart = 0, recBtn = null, recUi = null, recComposite = false, recAudioCtx = null, recDrawing = false; function recMime() { var m = ['video/mp4;codecs=avc1,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']; for (var i = 0; i < m.length; i++) { if (window.MediaRecorder && MediaRecorder.isTypeSupported(m[i])) return m[i]; } return ''; } function recBanner(show, txt) { var b = document.getElementById('live-rec-banner'); if (!b) { b = document.createElement('div'); b.id = 'live-rec-banner'; b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#b00020;color:#fff;text-align:center;padding:.5rem;font-weight:900'; document.body.appendChild(b); } b.textContent = txt || ''; b.style.display = show ? 'block' : 'none'; } function recNotify(txt) { try { send({ sendChat: txt }); } catch (e) {} try { if (stage && stage.contentWindow) stage.contentWindow.postMessage({ sendChat: txt }, '*'); } catch (e) {} } function recShowSave(blob, mime) { var ext = mime.indexOf('mp4') > -1 ? 'mp4' : 'webm'; var d = new Date(); function p(n) { return String(n).padStart(2, '0'); } var name = 'تسجيل-البث-' + d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + '.' + ext; if (!recUi) { recUi = document.createElement('div'); recUi.style.cssText = 'position:fixed;bottom:1rem;left:50%;transform:translateX(-50%);z-index:99999;background:#fff;color:#123;padding:1rem;border-radius:1rem;box-shadow:0 4px 24px #0008;text-align:center;max-width:92vw'; document.body.appendChild(recUi); } recUi.innerHTML = ''; var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.textContent = '💾 حفظ التسجيل (' + ext.toUpperCase() + '، ' + (blob.size / 1048576).toFixed(1) + ' MB)'; a.style.cssText = 'display:inline-block;background:#1b8a3c;color:#fff;padding:.8rem 1.4rem;border-radius:999px;font-weight:900;text-decoration:none;margin:.4rem'; recUi.appendChild(a); var s = document.createElement('div'); s.textContent = recComposite ? 'هذا التسجيل يشمل المضيف والضيوف الظاهرين في الحلقة.' : 'تنبيه: هذا التسجيل للمضيف فقط، لأن متصفح هذا الجهاز لا يسمح بالتقاط الضيوف من إطار VDO.'; recUi.appendChild(s); } function recStop() { if (rec && rec.state !== 'inactive') rec.stop(); } function recCleanup() { clearInterval(recTimer); recTimer = null; recDrawing = false; recBanner(false); if (recBtn) recBtn.textContent = '⏺️ تسجيل'; if (recStream) { recStream.getTracks().forEach(function (t) { if (!selfStream || selfStream.getTracks().indexOf(t) < 0) t.stop(); }); recStream = null; } if (recAudioCtx) { try { recAudioCtx.close(); } catch (e) {} recAudioCtx = null; } rec = null; } function recBegin(stream, composite) { recStream = stream; recComposite = composite; recChunks = []; var mime = recMime(); try { rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 2500000, audioBitsPerSecond: 128000 } : undefined); } catch (e) { rec = new MediaRecorder(stream); } var used = rec.mimeType || mime || 'video/webm'; rec.ondataavailable = function (e) { if (e.data && e.data.size) recChunks.push(e.data); }; rec.onstop = function () { var blob = new Blob(recChunks, { type: used }); recShowSave(blob, used); recNotify('⏹️ توقف التسجيل'); recCleanup(); }; rec.start(1000); recStart = Date.now(); recBanner(true, '⏺️ التسجيل يعمل الآن'); recNotify('⏺️ التسجيل يعمل الآن'); recTimer = setInterval(function () { var s = Math.floor((Date.now() - recStart) / 1000); var t = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); recBanner(true, '⏺️ التسجيل يعمل الآن ' + t + (recComposite ? ' — المضيف والضيوف' : ' — المضيف فقط على هذا الجهاز')); if (recBtn) recBtn.textContent = '⏹️ إيقاف التسجيل ' + t; }, 500); } function recCanvasStream() { var c = document.createElement('canvas'); c.width = 720; c.height = 1280; var x = c.getContext('2d'); var img = new Image(); img.src = 'mohammed-fadi-alhaffar.jpg'; recDrawing = true; function draw() { x.fillStyle = '#06281c'; x.fillRect(0, 0, 720, 1280); if (liveMode !== 'audio' && selfVideo && selfVideo.videoWidth) { x.drawImage(selfVideo, 0, 240, 720, 720 * selfVideo.videoHeight / selfVideo.videoWidth); } else { x.save(); x.beginPath(); x.arc(360, 520, 220, 0, 7); x.clip(); if (img.complete && img.naturalWidth) x.drawImage(img, 140, 300, 440, 440); x.restore(); x.fillStyle = '#fff'; x.font = '900 44px sans-serif'; x.textAlign = 'center'; x.fillText(HOST, 360, 830); } x.fillStyle = '#fff'; x.font = '900 36px sans-serif'; x.textAlign = 'center'; x.fillText('⏺️ تسجيل البث', 360, 100); if (recDrawing) requestAnimationFrame(draw); } draw(); var tracks = c.captureStream(25).getVideoTracks().slice(); if (selfStream) tracks = tracks.concat(selfStream.getAudioTracks()); return new MediaStream(tracks); } function toggleRecord() { if (rec) { recStop(); return; } if (!window.MediaRecorder) { alert('متصفح هذا الجهاز لا يدعم التسجيل'); return; } function fallback() { if (!selfStream) { alert('ابدأ البث أولاً ثم اضغط تسجيل'); return; } recBegin(recCanvasStream(), false); } if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) { navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 25 }, audio: true, preferCurrentTab: true, selfBrowserSurface: 'include', surfaceSwitching: 'include' }).then(function (tab) { var tracks = tab.getVideoTracks().slice(); try { recAudioCtx = new (window.AudioContext || window.webkitAudioContext)(); var dest = recAudioCtx.createMediaStreamDestination(); if (tab.getAudioTracks().length) recAudioCtx.createMediaStreamSource(tab).connect(dest); if (selfStream && selfStream.getAudioTracks().length) recAudioCtx.createMediaStreamSource(selfStream).connect(dest); tracks = tracks.concat(dest.stream.getAudioTracks()); } catch (e) { tracks = tracks.concat(tab.getAudioTracks()); if (selfStream) tracks = tracks.concat(selfStream.getAudioTracks()); } tab.getVideoTracks()[0].addEventListener('ended', function () { recStop(); }); recBegin(new MediaStream(tracks), true); }).catch(function () { fallback(); }); } else fallback(); }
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
    poll = null; ctrl = null; stage = null; admitted = {}; lastGuestList = {}; audioStage = null;
    stopSelf();
    var box = document.getElementById('live-room');
    if (box) box.innerHTML = '<p style="text-align:center;font-weight:800">انتهى البث. يمكنك البدء من جديد متى شئت.</p>';
  }
  function layoutSelf() { if (liveMode === 'audio') { if (selfVideo) selfVideo.style.display = 'none'; if (cover) cover.style.display = 'none'; renderAudioStage(); return; }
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
  function renderGuests(list) { lastGuestList = list || {}; renderAudioStage();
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

  function startLive(r, mode) { if (mode) setLiveMode(mode);
    role = r === 'guest' ? 'guest' : 'host';
    var box = document.getElementById('live-room');
    if (!box) return;
    if (poll) clearInterval(poll);
    stopSelf();
    admitted = {}; guestMic = {}; micOn = true; lastGuestList = {}; audioStage = null;
    var nm = myName() || (role === 'host' ? HOST : 'عضو ساحتي');
    var off = videoOff() ? '&novideo&audioonly' : '';
    box.innerHTML = '';
    var status = document.createElement('p');
    status.style.cssText = 'text-align:center;font-weight:800;line-height:1.9';
    status.textContent = role === 'host'
      ? 'أنت على المسرح الآن. اسمح للكاميرا والميكروفون إن طلب المتصفح — وقد يطلبهما مرتين — وانتظر طلبات الأعضاء هنا.'
      : 'أنت تشاهد البث الآن. اسمح للكاميرا والميكروفون إن طلب المتصفح — وقد يطلبهما مرتين — وسيظهر طلبك عند المضيف ليدخلك إلى المسرح.';
    box.appendChild(status); if (liveMode === 'audio') status.textContent = role === 'host' ? 'أنت في بث صوتي الآن والكاميرا مغلقة. اسمح للميكروفون إن طلب المتصفح، وانتظر طلبات الانضمام أسفل الشاشة.' : 'أنت تستمع إلى البث الصوتي الآن والكاميرا مغلقة. اسمح للميكروفون إن طلب المتصفح، وسيظهر طلبك عند المضيف.';
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:relative;width:100%;height:70vh;min-height:480px;border-radius:16px;overflow:hidden;background:linear-gradient(180deg,#0b6b3a,#06281c)';
    box.appendChild(wrap); if (liveMode === 'audio') { audioStage = document.createElement('div'); audioStage.style.cssText = 'position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:1.1rem;padding:1.2rem;box-sizing:border-box;overflow:auto;background:radial-gradient(circle at 50% 18%,#176b43 0,#0b3d2a 52%,#06281c 100%);color:#fff'; wrap.appendChild(audioStage); renderAudioStage(); }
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
    if (role === 'guest' && liveMode === 'audio' && !poll) { poll = setInterval(function () { send({ getGuestList: true }); }, 2500); setTimeout(function () { send({ getGuestList: true }); }, 3000); } var controls = document.createElement('div');
    controls.style.cssText = 'text-align:center;margin-top:.6rem';
    var micBtn = btn('كتم صوتي', '#444', function () {
      micOn = !micOn;
      send({ mic: micOn });
      micBtn.textContent = micOn ? 'كتم صوتي' : 'فتح صوتي';
    });
    controls.appendChild(micBtn);  if (role === 'host') { recBtn = btn('⏺️ تسجيل', '#b00020', toggleRecord); controls.appendChild(recBtn); }
    controls.appendChild(btn(role === 'host' ? 'إنهاء البث' : 'مغادرة البث', '#c62828', function () { recStop(); endLive(); }));
    box.appendChild(controls);
    var note = document.getElementById('live-note');
    if (note) {
      note.hidden = false;
      note.textContent = liveMode === 'audio' ? 'الكاميرا مغلقة في هذا البث. إن طلب المتصفح إذن الميكروفون فاسمح له، وستظهر صورتك أو أحرف اسمك في دائرة هنا داخل ساحتي.' : 'إن طلب المتصفح إذن الكاميرا أو الميكروفون فاسمح له، وستظهر صورتك هنا داخل ساحتي.';
    }
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  window.startLive = startLive; window.setLiveMode = setLiveMode;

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
    hostBtn.onclick = function () { startLive('host', liveMode); };
    var guestBtn = btn('أشاهد وأطلب الانضمام إلى البث', '#1a7f4b', function () { startLive('guest', liveMode); });
    guestBtn.id = 'live-guest-btn';
    guestBtn.style.display = 'block';
    guestBtn.style.width = '100%';
    guestBtn.style.margin = '.7rem 0 0';
    hostBtn.parentNode.insertBefore(guestBtn, hostBtn.nextSibling);
    var nm = myName();
    if (nm === HOST) guestBtn.style.display = 'none';
    else if (nm) hostBtn.style.display = 'none'; if (window.liveMode) liveMode = window.liveMode === 'audio' ? 'audio' : 'visual'; document.querySelectorAll('input[name="live-camera"]').forEach(function (c) { c.addEventListener('change', function () { setLiveMode(c.value === 'off' ? 'audio' : 'visual'); }); }); applyModeLabels();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
