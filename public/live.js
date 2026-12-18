(function () {
  'use strict';
  var ROOM = 'sahatiArena8Kq4Zx7Pm2Nv9Rt5Wy3Hb6';
  var PASS = 'L9pQ4xZ7mK2vN8rT5wY3bH6sD1fG';
  var HOST = 'محمد فادي الحفار';
  var ctrl = null, stage = null, poll = null, selfVideo = null, selfStream = null, selfGen = 0, selfPending = null, vdoTimer = null, vdoMounted = false, cover = null, retryBtn = null, diagBox = null, diagTextEl = null, diagGuideEl = null, diagBtn = null, lastCamError = '', camPermState = 'unknown', micPermState = 'unknown', fallbackScene = false, diagTimer = null, ctrlSrc = '';
  var admitted = {}, admittedAt = {}, lastActivate = {}, guestMic = {}, micOn = true, role = '';  var liveMode = 'visual', audioStage = null, lastGuestList = {};

  function myName() {
    try { return localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || ''; }
    catch (e) { return ''; }
  }
  function videoOff() {
    var c = document.querySelector('input[name="live-camera"]:checked');
    return liveMode === 'audio' || !!(c && c.value === 'off');
  }
  function initials(name) { var p = String(name || 'عضو').trim().split(/\s+/); return ((p[0] || 'ع').charAt(0) + ' ' + ((p[1] || '').charAt(0) || '')).trim(); }   function photoFor(name) { if (name === HOST) return 'mohammed-fadi-alhaffar.jpg'; if (name && name === myName()) { try { return localStorage.getItem('sahatiPhoto') || ''; } catch (e) {} } return ''; }   function avatar(name, label, size) { var wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:.45rem;color:#fff;font-weight:900;text-align:center'; var c = document.createElement('div'); c.style.cssText = 'width:' + size + 'px;height:' + size + 'px;border-radius:50%;border:4px solid #e8c766;background:linear-gradient(145deg,#1a7f4b,#064e2a);display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:' + Math.round(size / 3) + 'px;box-shadow:0 10px 28px rgba(0,0,0,.35)'; var ph = photoFor(name); if (ph) { var img = document.createElement('img'); img.src = ph; img.alt = name; img.style.cssText = 'width:100%;height:100%;object-fit:cover;background:#06281c;display:block'; img.onerror = function () { img.remove(); c.textContent = initials(name); }; c.appendChild(img); } else c.textContent = initials(name); var t = document.createElement('div'); t.textContent = label || name; t.style.cssText = 'max-width:190px;line-height:1.5;text-shadow:0 2px 8px rgba(0,0,0,.45)'; wrap.appendChild(c); wrap.appendChild(t); return wrap; }   function renderAudioStage() { if (!audioStage || liveMode !== 'audio') return; audioStage.innerHTML = ''; var title = document.createElement('div'); title.textContent = '🎙️ بث مباشر صوتي — الكاميرا مغلقة'; title.style.cssText = 'font-size:1.35rem;font-weight:900;color:#e8c766;text-align:center'; audioStage.appendChild(title); audioStage.appendChild(avatar(HOST, HOST + ' — المضيف', 150)); var row = document.createElement('div'); row.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:1rem;width:100%'; var names = []; Object.keys(lastGuestList || {}).forEach(function (slot) { var g = lastGuestList[slot]; if (!g || !g.label || g.label === HOST) return; var active = admitted[slot] || g.active === true || g.activated === true || g.onStage === true; if (active && names.indexOf(g.label) < 0) names.push(g.label); }); if (role === 'guest') { var me = myName() || 'عضو ساحتي'; if (names.indexOf(me) < 0) names.unshift(me); } if (!names.length) { var wait = document.createElement('div'); wait.textContent = role === 'host' ? 'بانتظار طلبات الانضمام الصوتي…' : 'بانتظار قبول المضيف…'; wait.style.cssText = 'font-weight:800;color:#f7f1da;text-align:center'; row.appendChild(wait); } names.forEach(function (n) { row.appendChild(avatar(n, role === 'guest' && n === (myName() || 'عضو ساحتي') ? n + ' — أنت' : n, 104)); }); audioStage.appendChild(row); }   function applyModeLabels() { var panel = document.getElementById('live-panel'); if (!panel) return; var audio = liveMode === 'audio'; var cam = document.querySelector('input[name="live-camera"][value="' + (audio ? 'off' : 'on') + '"]'); if (cam) cam.checked = true; var h = panel.querySelector('h2'); if (h) h.textContent = audio ? '🎙️ بث مباشر صوتي' : '🔴 بث مباشر مرئي'; var p = panel.querySelector('p'); if (p) p.textContent = audio ? 'اضغط الزر لبدء بث صوتي داخل ساحتي، والكاميرا مغلقة. يسمع الأعضاء ويطلبون الانضمام صوتياً، وتدخل من تقبله إلى المسرح.' : 'اضغط الزر وستظهر صورتك هنا داخل ساحتي. يشاهد الأعضاء البث ويطلبون الانضمام، وتدخل من تقبله إلى المسرح.'; var hostBtn = document.getElementById('live-start-btn'); if (hostBtn) hostBtn.textContent = audio ? '🎙️ أبدأ البث الصوتي' : '🔴 أبدأ البث المرئي'; var guestBtn = document.getElementById('live-guest-btn'); if (guestBtn) guestBtn.textContent = audio ? '🎙️ أستمع وأطلب الانضمام صوتياً' : 'أشاهد وأطلب الانضمام إلى البث'; var notes = panel.querySelectorAll('#live-room p'); if (notes.length > 1) notes[notes.length - 1].textContent = audio ? 'الكاميرا مغلقة في هذا البث. إن طلب المتصفح إذن الميكروفون فاسمح له، وستظهر صورتك أو أحرف اسمك في دائرة هنا داخل ساحتي.' : 'إن طلب المتصفح إذن الكاميرا أو الميكروفون فاسمح له، وستظهر صورتك هنا داخل ساحتي.'; }   function setLiveMode(mode) { liveMode = mode === 'audio' ? 'audio' : 'visual'; window.liveMode = liveMode; applyModeLabels(); }   function btn(text, bg, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = text;
    b.style.cssText = 'background:' + bg + ';color:#fff;border:0;border-radius:999px;padding:.8rem 1.4rem;font:inherit;font-weight:900;cursor:pointer;margin:.3rem';
    b.onclick = fn;
    return b;
  }
  function send(msg) { if (ctrl && ctrl.contentWindow) ctrl.contentWindow.postMessage(msg, '*'); } /* تسجيل الحلقة محلياً */ var rec = null, recChunks = [], recStream = null, recTimer = null, recStart = 0, recBtn = null, recUi = null, recComposite = false, recAudioCtx = null, recDrawing = false, recMicStream = null, recUiTimer = null, recUiUrl = null; function recMime() { var m = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm;codecs=vp9,opus','video/webm']; for (var i = 0; i < m.length; i++) { if (window.MediaRecorder && MediaRecorder.isTypeSupported(m[i])) return m[i]; } return ''; } function recBanner(show, txt) { var b = document.getElementById('live-rec-banner'); if (!b) { b = document.createElement('div'); b.id = 'live-rec-banner'; b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#b00020;color:#fff;text-align:center;padding:.5rem;font-weight:900'; document.body.appendChild(b); } b.textContent = txt || ''; b.style.display = show ? 'block' : 'none'; } function recNotify(txt) { try { send({ sendChat: txt }); } catch (e) {} try { if (stage && stage.contentWindow) stage.contentWindow.postMessage({ sendChat: txt }, '*'); } catch (e) {} } function recHideSave() { if (recUiTimer) { clearTimeout(recUiTimer); recUiTimer = null; } if (recUi) { recUi.style.display = 'none'; recUi.innerHTML = ''; } if (recUiUrl) { try { URL.revokeObjectURL(recUiUrl); } catch (e) {} recUiUrl = null; } } function recLiveAudio(stream) { return stream ? stream.getAudioTracks().filter(function (t) { return t.readyState === 'live'; }) : []; } function recSyncMic() { if (selfStream) selfStream.getAudioTracks().forEach(function (t) { t.enabled = micOn; }); }
function recStopMic() { recMicStream = null; }
function recEnsureMic() { if (recLiveAudio(selfStream).length) { recSyncMic(); return Promise.resolve(selfStream); } return startSelf(true).then(function () { if (recLiveAudio(selfStream).length) { recSyncMic(); return selfStream; } return null; }); }
function recShowSave(blob, mime) { var ext = mime.indexOf('mp4') > -1 ? 'mp4' : 'webm'; var d = new Date(); function p(n) { return String(n).padStart(2, '0'); } var name = 'تسجيل-الحلقة-' + d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + '.' + ext; if (!recUi) { recUi = document.createElement('div'); document.body.appendChild(recUi); } if (recUiTimer) { clearTimeout(recUiTimer); recUiTimer = null; } if (recUiUrl) { try { URL.revokeObjectURL(recUiUrl); } catch (e) {} } recUiUrl = URL.createObjectURL(blob); recUi.setAttribute('role', 'dialog'); recUi.setAttribute('aria-label', 'حفظ التسجيل'); /* بطاقة صغيرة أسفل الشاشة لا تحجب الفيديو ولا أزرار البث، وتُغلق يدويًا أو تلقائيًا بعد الحفظ. */ recUi.style.cssText = 'position:fixed;bottom:1rem;left:50%;transform:translateX(-50%);z-index:99999;background:#fff;color:#123;border:2px solid #0b6e4f;border-radius:1rem;padding:.8rem 1rem;box-shadow:0 4px 24px #0008;text-align:center;font:inherit;max-width:min(92vw,26rem);max-height:38vh;overflow:auto'; recUi.innerHTML = ''; var close = document.createElement('button'); close.type = 'button'; close.textContent = '✕ إغلاق'; close.setAttribute('aria-label', 'إغلاق نافذة حفظ التسجيل'); close.style.cssText = 'position:absolute;width:auto;display:inline-block;margin:0;top:.35rem;inset-inline-end:.5rem;background:none;border:0;color:#123;font:inherit;font-weight:900;cursor:pointer;padding:.25rem .4rem'; close.onclick = recHideSave; var a = document.createElement('a'); a.href = recUiUrl; a.download = name; a.textContent = '💾 حفظ التسجيل (' + ext.toUpperCase() + ' — ' + (blob.size / 1048576).toFixed(1) + ' MB)'; a.style.cssText = 'display:inline-block;background:#0b6e4f;color:#fff;font-weight:900;text-decoration:none;border-radius:999px;padding:.7rem 1.4rem;margin:.2rem;margin-inline-end:4.2rem'; a.onclick = function () { if (recUiTimer) clearTimeout(recUiTimer); recUiTimer = setTimeout(recHideSave, 4000); }; var s = document.createElement('p'); s.style.cssText = 'margin:.5rem 0 0;font-size:.85rem;line-height:1.7'; s.textContent = recComposite ? 'هذا التسجيل يشمل الضيوف الظاهرين وصوت المضيف من الميكروفون. يمكنك إغلاق هذه البطاقة ومتابعة البث.' : 'هذا التسجيل فيه صورة المضيف وصوته من الميكروفون. يمكنك إغلاق هذه البطاقة ومتابعة البث.'; recUi.appendChild(close); recUi.appendChild(a); recUi.appendChild(s); recUi.style.display = 'block'; } function recStop() { if (rec && rec.state !== 'inactive') rec.stop(); } function recCleanup() { clearInterval(recTimer); recTimer = null; recDrawing = false; recBanner(false); if (recBtn) recBtn.textContent = '⏺️ تسجيل'; if (recStream) { recStream.getTracks().forEach(function (t) { if ((!selfStream || selfStream.getTracks().indexOf(t) < 0) && (!recMicStream || recMicStream.getTracks().indexOf(t) < 0)) t.stop(); }); recStream = null; } if (recAudioCtx) { try { recAudioCtx.close(); } catch (e) {} recAudioCtx = null; } rec = null; if (!ctrl) recStopMic(); } function recBegin(stream, composite) { if (!recLiveAudio(stream).length) { /* لا ننتج ملفًا صامتًا أبدًا: إن لم يصل مسار صوتي حيّ نتوقف وننبّه. */ stream.getTracks().forEach(function (t) { if ((!selfStream || selfStream.getTracks().indexOf(t) < 0) && (!recMicStream || recMicStream.getTracks().indexOf(t) < 0)) t.stop(); }); alert('لم يصل صوت الميكروفون إلى التسجيل، فلم يبدأ تسجيل صامت. اسمح للميكروفون ثم اضغط «تسجيل» مرة أخرى.'); return false; } recStream = stream; recComposite = composite; recChunks = []; var mime = recMime(); try { rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 2500000, audioBitsPerSecond: 128000 } : undefined); } catch (e) { rec = new MediaRecorder(stream); } var used = rec.mimeType || mime || 'video/webm'; rec.ondataavailable = function (e) { if (e.data && e.data.size) recChunks.push(e.data); }; rec.onstop = function () { var blob = new Blob(recChunks, { type: used }); recShowSave(blob, used); recNotify('توقف التسجيل'); recCleanup(); }; rec.start(1000); recStart = Date.now(); recBanner(true, '🔴 التسجيل يعمل الآن ' + (recComposite ? '— يضم الضيوف الظاهرين وصوت المضيف' : '— صورة المضيف وصوته من الميكروفون') + (micOn ? '' : ' — ⚠️ صوتك مكتوم حاليًا')); recNotify('بدأ التسجيل'); recTimer = setInterval(function () { recSyncMic(); var s = Math.floor((Date.now() - recStart) / 1000); var t = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); recBanner(true, '🔴 التسجيل يعمل الآن ' + t + (recComposite ? ' — يضم الضيوف الظاهرين وصوت المضيف' : ' — صورة المضيف وصوته من الميكروفون') + (micOn ? '' : ' — ⚠️ صوتك مكتوم حاليًا')); if (recBtn) recBtn.textContent = '⏹️ إيقاف التسجيل ' + t; }, 500); return true; } function recCanvasStream(mic) { var c = document.createElement('canvas'); c.width = 720; c.height = 1280; var x = c.getContext('2d'); var img = new Image(); img.src = 'mohammed-fadi-alhaffar.jpg'; recDrawing = true; function draw() { x.fillStyle = '#06281c'; x.fillRect(0, 0, 720, 1280); if (liveMode !== 'audio' && selfVideo && selfVideo.videoWidth) { x.drawImage(selfVideo, 0, 240, 720, 720 * selfVideo.videoHeight / selfVideo.videoWidth); } else { x.save(); x.beginPath(); x.arc(360, 520, 220, 0, 7); x.clip(); if (img.complete && img.naturalWidth) x.drawImage(img, 140, 300, 440, 440); x.restore(); x.fillStyle = '#fff'; x.font = '900 44px sans-serif'; x.textAlign = 'center'; x.fillText(HOST, 360, 830); } x.fillStyle = '#fff'; x.font = '900 36px sans-serif'; x.textAlign = 'center'; x.fillText('⏺️ تسجيل البث', 360, 100); if (recDrawing) requestAnimationFrame(draw); } draw(); var tracks = c.captureStream(25).getVideoTracks().slice(); var audio = recLiveAudio(mic); if (!audio.length) audio = recLiveAudio(selfStream); tracks = tracks.concat(audio); return new MediaStream(tracks); } function toggleRecord() { if (rec) { recStop(); return; } if (!window.MediaRecorder) { alert('متصفح هذا الجهاز لا يدعم التسجيل'); return; } recEnsureMic().then(function (mic) { if (!mic) { alert('لم نتمكن من فتح الميكروفون للتسجيل، فلم يبدأ تسجيل صامت. اسمح للميكروفون لهذا الموقع ثم اضغط «تسجيل» مرة أخرى.'); return; } function fallback() { recBegin(recCanvasStream(mic), false); } if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) { navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 25 }, audio: true, preferCurrentTab: true, selfBrowserSurface: 'include', surfaceSwitching: 'include' }).then(function (tab) { var tracks = tab.getVideoTracks().slice(); try { recAudioCtx = new (window.AudioContext || window.webkitAudioContext)(); if (recAudioCtx.resume) recAudioCtx.resume(); var dest = recAudioCtx.createMediaStreamDestination(); if (tab.getAudioTracks().length) recAudioCtx.createMediaStreamSource(tab).connect(dest); /* صوت المضيف لا يخرج من التبويب لأن معاينته صامتة، لذا يُخلط الميكروفون صراحة. */ recAudioCtx.createMediaStreamSource(mic).connect(dest); tracks = tracks.concat(dest.stream.getAudioTracks()); } catch (e) { tracks = tracks.concat(recLiveAudio(mic)); } tab.getVideoTracks()[0].addEventListener('ended', function () { recStop(); }); recBegin(new MediaStream(tracks), true); }).catch(function () { selfStarting = false; selfStarting = false; fallback(); }); } else fallback(); }); }
  function frame(src, title, z) {
    var f = document.createElement('iframe');
    f.title = title; f.dataset.src = src;
    f.allow = 'camera; microphone; autoplay; fullscreen';
    f.setAttribute('allowfullscreen', '');
    f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#06281c;z-index:' + z;
    return f;
  }
  function mountVdo() { if (vdoMounted) return; vdoMounted = true; if (vdoTimer) { clearTimeout(vdoTimer); vdoTimer = null; } [ctrl, stage].forEach(function (f) { if (f && f.dataset && f.dataset.src && !f.src) f.src = f.dataset.src; }); }
function stopSelf() { selfGen++; selfPending = null; selfStarting = false; if (vdoTimer) { clearTimeout(vdoTimer); vdoTimer = null; } if (selfStream) { selfStream.getTracks().forEach(function (t) { t.stop(); }); selfStream = null; } recMicStream = null; if (selfVideo) selfVideo.srcObject = null; }
function endLive() {
    send({ hangup: true });
    if (stage && stage.contentWindow) stage.contentWindow.postMessage({ hangup: true }, '*');
    if (poll) clearInterval(poll);
    poll = null; ctrl = null; stage = null; admitted = {}; admittedAt = {}; lastActivate = {}; lastGuestList = {}; audioStage = null; if (rec) recStop(); else recStopMic(); recHideSave();
    stopSelf();
    var box = document.getElementById('live-room');
    if (box) box.innerHTML = '<p style="text-align:center;font-weight:800">انتهى البث. يمكنك البدء من جديد متى شئت.</p>';
  }
  /* المسرح لا يسودّ أبداً: إن انقطعت الكاميرا أو توقفت المعاينة نخفي الفيديو الأسود ونظهر غطاءً أخضر مع إعادة المحاولة، ونعيد تشغيل الكاميرا تلقائياً إن انتهى مسارها. */ var selfWatch = null, selfRestarting = false, selfBadSince = 0, selfFrozenSince = 0, selfLastTime = -1, selfLastRestartAt = 0, selfStarting = false, selfAbandoned = false, selfLayoutKey = ''; function selfHealthy() { if (videoOff()) return true; if (!selfStream || !selfVideo) return false; var t = selfStream.getVideoTracks()[0]; return !!(t && t.readyState === 'live' && selfVideo.videoWidth > 0); } function anyActiveAdmitted() { return Object.keys(lastGuestList || {}).some(function (s) { var g = lastGuestList[s]; return admitted[s] && !!g; }); } function renderDiag() { if (!diagBox || !diagTextEl) return; if (videoOff() || selfHealthy()) { diagBox.style.display = 'none'; return; } diagBox.style.display = 'block'; diagTextEl.textContent = 'تشخيص الكاميرا — الخطأ: ' + (lastCamError || 'لا خطأ بعد (جارٍ المحاولة)') + ' | إذن الكاميرا: ' + camPermState + ' | إذن الميكروفون: ' + micPermState + ' | سياق آمن: ' + (window.isSecureContext ? 'نعم' : 'لا') + ' | mediaDevices: ' + ((navigator.mediaDevices && navigator.mediaDevices.getUserMedia) ? 'متاح' : 'غير متاح') + ' | VDO: ' + (vdoMounted ? 'مُركَّب' : 'غير مُركَّب بعد') + (fallbackScene ? ' | العرض البديل: مشهد المخرج VDO بدل الغطاء الأخضر' : ''); } function refreshPerms() { if (!navigator.permissions || !navigator.permissions.query) { camPermState = 'unsupported'; micPermState = 'unsupported'; renderDiag(); return; } ['camera', 'microphone'].forEach(function (name) { try { navigator.permissions.query({ name: name }).then(function (p) { if (name === 'camera') camPermState = p.state; else micPermState = p.state; p.onchange = function () { if (name === 'camera') camPermState = p.state; else micPermState = p.state; renderDiag(); }; renderDiag(); }).catch(function () { if (name === 'camera') camPermState = 'unsupported'; else micPermState = 'unsupported'; renderDiag(); }); } catch (e) { if (name === 'camera') camPermState = 'unsupported'; else micPermState = 'unsupported'; } }); renderDiag(); } function ensureDiag(wrap) { if (!/[?&]diag=1(?:&|$)/.test(location.search)) return; if (diagBox && diagBox.parentNode === wrap) { renderDiag(); return; } diagBox = document.createElement('div'); diagBox.id = 'live-cam-diag'; diagBox.style.cssText = 'position:absolute;left:8px;right:8px;bottom:58px;z-index:8;background:rgba(0,0,0,.8);color:#fff;border:2px solid #ffd54d;border-radius:12px;padding:.55rem .7rem;font-size:.85rem;font-weight:700;line-height:1.6;text-align:center;direction:rtl;max-height:48%;overflow:auto'; diagTextEl = document.createElement('div'); diagBox.appendChild(diagTextEl); diagBtn = document.createElement('button'); diagBtn.type = 'button'; diagBtn.textContent = 'إرشادات إعدادات الموقع في Chrome'; diagBtn.style.cssText = 'background:#ffd54d;color:#123;border:0;border-radius:999px;padding:.45rem 1rem;font:inherit;font-weight:900;cursor:pointer;margin-top:.4rem'; diagGuideEl = document.createElement('div'); diagGuideEl.style.cssText = 'display:none;margin-top:.45rem;font-weight:700'; diagGuideEl.textContent = 'اضغط أيقونة القفل/الضبط بجانب شريط العنوان ← الأذونات (Permissions) أو إعدادات الموقع ← الكاميرا: سماح، والميكروفون: سماح، ثم أعد تحميل الصفحة واضغط «إعادة تشغيل الكاميرا». على الهاتف: قائمة ⋮ في Chrome ← الإعدادات ← إعدادات المواقع ← الكاميرا/الميكروفون ← ابحث عن هذا الموقع واختر «سماح». إن كانت الحالة denied فلن يظهر طلب إذن جديد قبل تغييرها من هناك.'; diagBtn.onclick = function () { var open = diagGuideEl.style.display !== 'none'; diagGuideEl.style.display = open ? 'none' : 'block'; diagBtn.textContent = open ? 'إرشادات إعدادات الموقع في Chrome' : 'إخفاء الإرشادات'; refreshPerms(); }; diagBox.appendChild(diagBtn); diagBox.appendChild(diagGuideEl); wrap.appendChild(diagBox); if (diagTimer) clearInterval(diagTimer); diagTimer = setInterval(renderDiag, 2000); refreshPerms(); renderDiag(); } function showFallbackScene(text) { if (videoOff()) return; fallbackScene = true; try { mountVdo(); } catch (e) {} if (stage) stage.style.visibility = 'visible'; if (cover) { if (text) cover.textContent = text; cover.style.display = 'none'; } if (selfVideo && !selfHealthy()) selfVideo.style.display = 'none'; if (retryBtn) retryBtn.style.display = ''; refreshPerms(); renderDiag(); } function showGreenCover(text) { if (selfHealthy()) { fallbackScene = false; if (retryBtn) retryBtn.style.display = 'none'; if (cover) cover.style.display = 'none'; renderDiag(); return; } showFallbackScene(text); } function checkSelf() { if (!stage && !ctrl) return; if (videoOff()) { selfBadSince = 0; selfFrozenSince = 0; layoutSelf(); return; } var now = Date.now(); var t = selfStream && selfStream.getVideoTracks()[0]; var ended = !t || t.readyState === 'ended'; if (!ended && selfHealthy()) { selfBadSince = 0; if (selfVideo && selfVideo.paused) { var p = selfVideo.play(); if (p && p.catch) p.catch(function () { selfStarting = false;}); } else if (selfVideo) { if (selfVideo.currentTime !== selfLastTime) { selfLastTime = selfVideo.currentTime; selfFrozenSince = 0; } else if (!selfFrozenSince) selfFrozenSince = now; } if (!(selfFrozenSince && now - selfFrozenSince > 5000)) { if (retryBtn) retryBtn.style.display = 'none'; layoutSelf(); return; } } else { selfFrozenSince = 0; if (!selfBadSince) selfBadSince = now; if (!ended && now - selfBadSince <= 5000) { if (selfVideo && selfVideo.paused) { var p2 = selfVideo.play(); if (p2 && p2.catch) p2.catch(function () { selfStarting = false;}); } return; } } var anyAdmitted = Object.keys(admitted).some(function (s) { return admitted[s]; }); if (selfVideo && !anyAdmitted) selfVideo.style.display = 'none'; selfLayoutKey = ''; if (stage) stage.style.visibility = 'visible'; if (!anyAdmitted) { if (!lastCamError) lastCamError = 'PreviewFrozenOrEnded'; if (!fallbackScene) showFallbackScene('انقطعت صورة الكاميرا — يُعرض مشهد المخرج VDO بدل الغطاء الأخضر. اضغط «إعادة تشغيل الكاميرا» أو انتظر عودتها.'); else renderDiag(); } else renderDiag(); if (!selfAbandoned && !selfRestarting && !(rec && rec.state !== 'inactive') && now - selfLastRestartAt >= 15000) { selfRestarting = true; selfLastRestartAt = now; setTimeout(function () { selfRestarting = false; if (selfStream) selfStream.getTracks().forEach(function (x) { x.stop(); }); startSelf(true); }, 1200); } } function watchSelf() { if (selfWatch) return; selfWatch = setInterval(checkSelf, 2000); document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(checkSelf, 400); }); } function layoutSelf() { if (liveMode === 'audio') { if (selfVideo) selfVideo.style.display = 'none'; if (cover) cover.style.display = 'none'; renderAudioStage(); return; }
    if (!selfVideo) return;
    var anyAdmitted = Object.keys(admitted).some(function (s) { return admitted[s]; });
    var disp = selfHealthy() ? 'block' : 'none'; var layoutKey = role + '|' + anyAdmitted + '|' + disp + '|' + liveMode; if (layoutKey === selfLayoutKey) return; selfLayoutKey = layoutKey;
    if (role === 'guest' || anyAdmitted) {
      selfVideo.style.cssText = 'display:' + disp + ';position:absolute;left:12px;bottom:12px;width:34%;height:26%;object-fit:cover;background:#06281c;border-radius:12px;border:2px solid #c9a227;transform:scaleX(-1);z-index:6;background:transparent';
    } else {
      selfVideo.style.cssText = 'display:' + disp + ';position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#06281c;transform:scaleX(-1);z-index:6;background:transparent';
    }
    if (stage) stage.style.visibility = 'visible'; if (cover) { if (!selfHealthy() && !anyAdmitted) { cover.style.display = fallbackScene ? 'none' : 'flex'; renderDiag(); cover.textContent = 'صورتك في طريقها للعودة — المسرح محفوظ بالأخضر. إن طال الانتظار اضغط «إعادة تشغيل الكاميرا».'; if (retryBtn) retryBtn.style.display = ''; } else if (anyAdmitted && !anyActiveAdmitted()) { cover.style.display = 'none'; cover.textContent = 'قُبل الضيف — بانتظار وصول صورته، وصورتك ظاهرة في الزاوية.'; if (retryBtn) retryBtn.style.display = 'none'; } else { cover.style.display = 'none'; if (retryBtn) retryBtn.style.display = 'none'; } }
  }
  function startSelf(force) {
if (!force && selfHealthy()) return Promise.resolve(selfStream);
if (!force && selfPending) return selfPending; if (!force && selfAbandoned) return Promise.resolve(null);
var gen = ++selfGen; selfStarting = true; selfAbandoned = false;
if (selfStream) { selfStream.getTracks().forEach(function (t) { t.stop(); }); selfStream = null; }
recMicStream = null; if (selfVideo) selfVideo.srcObject = null; selfLayoutKey = '';
if (retryBtn) retryBtn.style.display = 'none';
if (cover && !videoOff()) { cover.style.display = fallbackScene ? 'none' : 'flex'; cover.textContent = 'جارٍ تشغيل الكاميرا…'; } refreshPerms(); renderDiag();
if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { lastCamError = 'NotSupportedError: mediaDevices/getUserMedia unavailable'; showFallbackScene('الكاميرا غير متاحة في هذا المتصفح — يُعرض مشهد المخرج VDO. جرّب Chrome عبر HTTPS.'); selfStarting = false; if (retryBtn) retryBtn.style.display = ''; layoutSelf(); return Promise.resolve(null); }
var audio = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
var video = { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } };
var attempts = videoOff() ? [{ audio: audio, video: false }] : [{ audio: audio, video: video }, { audio: false, video: video }, { audio: audio, video: false }];
var tryAt = function (i) { return navigator.mediaDevices.getUserMedia(attempts[i]).then(function (stream) {
if (gen !== selfGen) { stream.getTracks().forEach(function (t) { t.stop(); }); return null; }
selfStream = stream; if (stream.getVideoTracks().length) { lastCamError = ''; fallbackScene = false; selfAbandoned = false; } else if (!videoOff()) showFallbackScene('تعذّرت صورة الكاميرا المحلية (صوت فقط) — يُعرض مشهد المخرج VDO بدل الغطاء الأخضر.'); selfStarting = false; selfPending = null; selfBadSince = 0; selfFrozenSince = 0; selfLastTime = -1; selfLastRestartAt = Date.now(); recSyncMic();
if (selfVideo) { selfVideo.srcObject = stream; var pr = selfVideo.play(); if (pr && pr.catch) pr.catch(function () {}); }
stream.getTracks().forEach(function (t) { t.onended = function () { if (gen === selfGen) checkSelf(); }; });
selfLayoutKey = ''; if (retryBtn) retryBtn.style.display = (videoOff() || selfHealthy()) ? 'none' : ''; layoutSelf(); checkSelf(); return stream;
}).catch(function (err) { if (gen !== selfGen) return null; lastCamError = (err && err.name ? err.name : 'Error') + (err && err.message ? ': ' + err.message : ''); refreshPerms(); renderDiag(); if (i + 1 < attempts.length) return tryAt(i + 1); showFallbackScene('تعذّر تشغيل الكاميرا المحلية — يُعرض مشهد المخرج VDO بدل الغطاء الأخضر. راجع التشخيص وإعدادات الموقع ثم أعد المحاولة.');
selfStarting = false; selfPending = null; selfLayoutKey = ''; if (retryBtn) retryBtn.style.display = ''; layoutSelf(); return null; }); };
selfPending = Promise.race([tryAt(0), new Promise(function (resolve) {
setTimeout(function () { if (gen === selfGen && selfStarting && !videoOff()) { selfGen++; selfStarting = false; selfPending = null; selfAbandoned = true; lastCamError = 'TimeoutError: getUserMedia pending >3s - local preview stopped, VDO scene is host picture'; showFallbackScene('تأخّرت المعاينة المحلية — صورتك الآن من مشهد VDO.'); if (retryBtn) retryBtn.style.display = 'none'; resolve(null); } else if (!videoOff()) resolve(null); }, 3000); })]);
return selfPending; }
function activateGuest(slot) { var g = lastGuestList[slot] || {}; lastActivate[slot] = Date.now(); send({ function: 'activateQueuedGuest', value: g.streamID || slot }); }   function admitGuest(slot, on) { if (role !== 'host' || slot === undefined || slot === null || slot === '') return false; if (on === false) { delete admitted[slot]; delete admittedAt[slot]; send({ activate: false, target: slot }); } else { if (!admitted[slot]) admittedAt[slot] = Date.now(); admitted[slot] = true; activateGuest(slot); } layoutSelf(); renderGuests(lastGuestList); return true; }   function renderGuests(list) { lastGuestList = list || {}; Object.keys(admitted).forEach(function (s) { if (admitted[s] && lastGuestList[s] && admittedAt[s] && Date.now() - admittedAt[s] < 30000 && Date.now() - (lastActivate[s] || 0) >= 4000) activateGuest(s); }); renderAudioStage();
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
          admitGuest(slot, !admitted[slot]);
          /* admitGuest يتولى التفعيل والتخطيط */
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
    var box = document.getElementById('live-room'); if (!box) { box = document.createElement('div'); box.id = 'live-room'; var anchor = document.getElementById('live-start-btn'); if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling); else (document.querySelector('main') || document.body).appendChild(box); } box.scrollIntoView({ behavior: 'smooth' });
    if (poll) clearInterval(poll);
    stopSelf();
    admitted = {}; admittedAt = {}; lastActivate = {}; guestMic = {}; micOn = true; lastGuestList = {}; audioStage = null; selfLayoutKey = ''; selfBadSince = 0; selfFrozenSince = 0; selfLastTime = -1;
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
        '&webcam&autostart&label=' + encodeURIComponent(nm) +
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
      startSelf(true);
      /* لا نعيد تحميل إطار المخرج: إعادة تحميله تقطع الضيوف وتومض المعاينة */
    });
    retryBtn.style.position = 'absolute';
    retryBtn.style.zIndex = '7';
    retryBtn.style.left = '50%';
    retryBtn.style.top = 'auto'; retryBtn.style.bottom = '10px'; retryBtn.style.width = 'auto'; retryBtn.style.height = 'auto'; retryBtn.style.maxWidth = '86%'; retryBtn.style.padding = '7px 14px'; retryBtn.style.margin = '0'; retryBtn.style.fontSize = '13px'; retryBtn.style.lineHeight = '1.25'; retryBtn.style.borderRadius = '999px'; retryBtn.style.whiteSpace = 'nowrap';
    retryBtn.style.transform = 'translateX(-50%)';
    retryBtn.style.display = 'none';
    wrap.appendChild(retryBtn); if (role === 'host') ensureDiag(wrap);
    layoutSelf(); vdoMounted = false; vdoTimer = setTimeout(mountVdo, 6000); startSelf(true).then(mountVdo, mountVdo);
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
      micOn = !micOn; recSyncMic();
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
  window.startLive = startLive; window.addEventListener('pagehide', stopSelf); window.liveAdmitGuest = admitGuest; window.setLiveMode = setLiveMode;

  var setupTries = 0;
  if (/[?&]rec-test=1(?:&|$)/.test(location.search)) { /* اختبار تشخيصي: صوت اصطناعي أو ميكروفون حقيقي عبر مسار التسجيل والحفظ نفسه. */ window.liveRecordingTest = function () { var c = document.createElement('canvas'); c.width = 720; c.height = 1280; var x = c.getContext('2d'); var n = 0; function draw() { x.fillStyle = '#06281c'; x.fillRect(0, 0, 720, 1280); x.fillStyle = '#fff'; x.font = '900 54px sans-serif'; x.textAlign = 'center'; x.fillText('اختبار التسجيل', 360, 620); x.beginPath(); x.arc(160 + (n % 40) * 10, 760, 34, 0, 7); x.fill(); n++; } draw(); var drawTimer = setInterval(draw, 100); var ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.resume) ctx.resume(); var osc = ctx.createOscillator(); osc.frequency.value = 440; var gain = ctx.createGain(); gain.gain.value = 0.2; var dest = ctx.createMediaStreamDestination(); osc.connect(gain); gain.connect(dest); osc.start(); var stream = new MediaStream(c.captureStream(25).getVideoTracks().concat(dest.stream.getAudioTracks())); recBegin(stream, false); setTimeout(function () { clearInterval(drawTimer); try { osc.stop(); } catch (e) {} recStop(); }, 3000); }; window.liveRecordingMicTest = function () { recEnsureMic().then(function (mic) { if (!mic) { alert('لم نتمكن من فتح الميكروفون للاختبار. اسمح للميكروفون ثم حاول مرة أخرى.'); return; } recBegin(recCanvasStream(mic), false); setTimeout(recStop, 5000); }); }; } function setup() {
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
