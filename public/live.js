/* البث المباشر — بنية بسيطة واحدة:
   المضيف/الضيف: إطار push مخفي بصرياً يفتح الكاميرا بنفسه
   (&webcam&autostart&autoplay&playsinline&hidehome&cover&nomirror)، وإطار scene لعرض المسرح،
   وإطار director مخفي بلا كاميرا لإدارة قائمة الانتظار فقط.
   لا تفتح الصفحة الأم الكاميرا أبداً، فلا تنافس بين مستهلكَين
   للكاميرا على أندرويد، ولا حيل خارجية تعدّل المسرح أو الصورة. */
(function () {
  'use strict';
  var ROOM = 'sahatiArena8Kq4Zx7Pm2Nv9Rt5Wy'; /* 29 حرفاً: VDO يرفض أسماء الغرف فوق 30 ويعرض نافذة إنجليزية بيضاء فوق المقعد */
  var PASS = 'L9pQ4xZ7mK2vN8rT5wY3bH6sD1fG';
  var HOST = 'محمد فادي الحفّار';
  var HOST_STREAM = 'sahatiHost';
  var VDO = 'https://vdo.ninja/';

  var role = '';
  var liveMode = 'visual';
  var pushFrame = null;
  var sceneFrame = null;
  var directorFrame = null;
  var poll = null;
  var micOn = true;
  var admitted = {};
  var guestMic = {};
  var statusEl = null;
  var guestsEl = null;
  var chatLogEl = null;
  var micBtn = null;
  var frontCamBtn = null;
  var backCamBtn = null;
  var facingMode = 'user';
  var pushName = '';
  var pushStreamId = '';
  var pushQueued = false;  var hostingOpen = true;  var layoutBtn = null;  var gridEl = null;  var photoEl = null;  var layoutListening = false; var stageEl = null;

  function myName() {
    try { return localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || ''; }
    catch (e) { return ''; }
  }
  function videoOff() {
    var c = document.querySelector('input[name="live-camera"]:checked');
    return liveMode === 'audio' || !!(c && c.value === 'off');
  }
  function setStatus(text) { if (statusEl) statusEl.textContent = text; }
  function post(frame, msg) {
    if (frame && frame.contentWindow) frame.contentWindow.postMessage(msg, '*');
  }
  function chatFrame() { return directorFrame || pushFrame || sceneFrame; }

  function frame(id, src, title, css) {
    var f = document.createElement('iframe');
    f.id = id;
    f.title = title;
    f.src = src;
    f.allow = 'camera *; microphone *; autoplay; fullscreen; display-capture';
    f.setAttribute('allowfullscreen', '');
    f.style.cssText = css;
    return f;
  }
  function btn(text, bg, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.style.cssText = 'background:' + bg + ';color:#fff;border:0;border-radius:999px;' +
      'padding:.45rem .8rem;font:inherit;font-size:.85rem;line-height:1.2;font-weight:800;cursor:pointer;margin:0;min-height:2.35rem;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;white-space:nowrap';
    b.onclick = fn;
    return b;
  }

  /* روابط VDO: كل إطار له وظيفة واحدة فقط. &nomirror يلغي انعكاس المعاينة الافتراضي فيظهر النص صحيحاً لا معكوساً. */
  /* live120 تأطير طبيعي: مصدر الكاميرا عريض (16:9 غالباً) وcover داخل
     مقعد مربع يقصّ الجانبين فيكبر الوجه 1.78 مرة عن عرضه الكامل.
     الحل الوسط: عنصر الفيديو بارتفاع 75% من المقعد (82% في الأحادي)
     متمركزاً على خلفية سوداء، فيُقصّ جانباً أقل ويصغر الوجه ربعاً،
     بلا أشرطة بيضاء وبلا تصغير الصورة إلى 56% كما في contain الكامل. */
  /* live123: هندسة المقاعد المرئية الخمس بالنسب المئوية (المضيف أولاً)،
     والحد الأقصى للاستضافة المرئية عشرة أشخاص مع المضيف. */
  var SEATS123 = {
    '1': [[0, 0, 100, 100]],
    '2': [[0, 0, 50, 100], [50, 0, 50, 100]],
    '3': [[0, 0, 50, 100], [50, 0, 50, 50], [50, 50, 50, 50]],
    '4': [[0, 0, 50, 50], [50, 0, 50, 50], [0, 50, 50, 50], [50, 50, 50, 50]],
    '10': [[0, 0, 50, 25], [50, 0, 50, 25],
           [0, 25, 25, 37.5], [25, 25, 25, 37.5], [50, 25, 25, 37.5], [75, 25, 25, 37.5],
           [0, 62.5, 25, 37.5], [25, 62.5, 25, 37.5], [50, 62.5, 25, 37.5], [75, 62.5, 25, 37.5]]
  };
  var MAX_HOSTING123 = 10;
  window.__sahatiMaxHosting = MAX_HOSTING123;
  function shape123() {
    var sh = document.body.dataset.liveShape || '4';
    try { if (sessionStorage.getItem('liveGuestStarted') === '1') sh = localStorage.getItem('liveChosenShape') || '4'; } catch (e) {}
    if (sh === 'solo') sh = '1';
    return SEATS123[sh] ? sh : '4';
  }
  function frameCss() {
    var sh = shape123();
    var base = 'html,body{margin:0!important;padding:0!important;overflow:hidden!important;background:#000!important}' +
      '#gridlayout,.vidcon,div{background-color:#000!important}';
    if (videoOff()) {
      return btoa(base + 'video{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:cover!important;object-position:center!important}');
    }
    /* تأطير صاحب المقعد في إطار دفعه: مقعد طويل (2، ومضيف 3) بارتفاع
       75vh كما في live122 فلا شريط صغير ولا زوم؛ مقعد عريض قصير
       (شريط العشرة العلوي) يملأ مقعده؛ غير ذلك 75% (82% للأحادي). */
    if (sh === '2' || (sh === '3' && role !== 'guest')) {
      return btoa(base + '#gridlayout{height:100%!important}.vidcon{height:100%!important;overflow:hidden!important}.holder{top:0!important;height:100%!important}' +
        'video{position:absolute!important;left:0!important;top:12.5vh!important;width:100%!important;height:75vh!important;max-width:100%!important;max-height:none!important;object-fit:cover!important;object-position:center!important;background:#000!important}');
    }
    if (sh === '10') {
      return btoa(base + 'video{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:none!important;object-fit:cover!important;object-position:center!important;background:#000!important}');
    }
    var h = sh === '1' ? 82 : 75, top = (100 - h) / 2;
    return btoa(base + 'video{position:absolute!important;left:0!important;top:' + top + '%!important;width:100%!important;height:' + h + '%!important;max-width:100%!important;max-height:none!important;object-fit:cover!important;object-position:center!important;background:#000!important}');
  }
  /* مشهد VDO: كل حاوية فيديو تُفرض على مقعدها بالنسب الدقيقة، فلا
     شبكة منتظمة تكسر تقسيمي 3 و10. ترتيب الحاويات ترتيب view:
     المضيف ثم الضيوف بترتيب قبولهم. */
  function sceneCss() {
    var base = 'html,body{margin:0!important;padding:0!important;overflow:hidden!important;background:#000!important}' +
      '#gridlayout,.vidcon,div{background-color:#000!important}';
    if (videoOff()) return frameCss();
    var sh = shape123(), seats = SEATS123[sh];
    var css = base +
      '#gridlayout{position:relative!important;width:100%!important;height:100%!important}' +
      '.container_holder_video{position:absolute!important;transition:none!important;overflow:hidden!important;background:#000!important}' +
      '.holder{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;overflow:hidden!important}';
    seats.forEach(function (seat, i) {
      var wide = seat[2] > seat[3];
      var vh = sh === '1' ? 82 : (wide ? 100 : 75);
      var vt = (100 - vh) / 2;
      css += '.container_holder_video:nth-child(' + (i + 1) + '){left:' + seat[0] + '%!important;top:' + seat[1] +
        '%!important;width:' + seat[2] + '%!important;height:' + seat[3] + '%!important}' +
        '.container_holder_video:nth-child(' + (i + 1) + ') video{position:absolute!important;left:0!important;top:' + vt +
        '%!important;width:100%!important;height:' + vh + '%!important;max-width:100%!important;max-height:none!important;object-fit:cover!important;object-position:center!important;background:#000!important}';
    });
    return btoa(css);
  }
  function pushSrc(name, streamId, queued) {
    /* live120: &view العارية = نشر فقط. بلا هذا كان إطار الدفع الظاهر في
       مقعد صاحبه يعرض أيضاً فيديو الطرف الآخر مكدّساً فوق/تحت معاينته
       (انقسام المقعد أفقياً) بينما يعرضه المشهد ثانيةً في المقعد المجاور
       (التكرار)، وخلفيته البيضاء هي المستطيل الأبيض. الآن معاينة صاحب
       المقعد وحده في إطار الدفع، والطرف الآخر من المشهد وحده، والصوت
       من المشهد وحده (سماعة الدفع مكتومة دائماً فلا صدى ولا ازدواج). */
    var src = VDO + '?room=' + ROOM + '&push=' + streamId + '&view' +
      '&password=' + PASS + '&webcam&autostart&autoplay&playsinline&hidehome&nomirror&cleanoutput&nocontrols&hideheader&hidemenu&nosettings&mutemic=0&mutespeaker=1&base64css=' + frameCss() +
      '&label=' + encodeURIComponent(name);
    if (queued) src += '&queue';
    /* المضيف يسمع الضيف من المشهد غير المكتوم، فلا يكرر الصوت هنا؛ والضيف يسمع المضيف من push غير المكتوم وميكروفونه مفتوح. */
    /* صوت المضيف يخرج من push (بلا noaudio)؛ كتم السماعة يمنع الصدى والسماع من المشهد */
    /* live121: الصوتي ينشر صوتاً فقط فعلاً: vd=0 يعطّل الكاميرا وad=1 يختار
       الميكروفون الافتراضي، وبقاء &webcam&autostart هو ما يبدأ النشر
       (إزالة webcam كانت تترك إطار الدفع واقفاً بلا ميكروفون ولا صوت).
       الضيف يسمع المضيف من إطار دفعه نفسه (المشهد لا يعرض الصوت-فقط)،
       والمضيف يسمع الضيف من إطار الإدارة غير المكتوم في الصوتي. */
    if (videoOff()) {
      src = src.replace('&webcam', '&webcam&vd=0&ad=1') + '&novideo&audioonly';
      if (role === 'guest') src = src.replace('&view&', '&view=' + HOST_STREAM + '&').replace('&mutespeaker=1', '&mutespeaker=0');
    }
    else src += '&facing=' + facingMode;
    return src;
  }
  function sceneSrc() {
    var sh123 = shape123();
    var stageGuests = Object.keys(admitted).filter(function (k) { return admitted[k]; });
    var src = VDO + '?scene=0&room=' + ROOM + '&password=' + PASS +
      '&cleanoutput&slots=' + SEATS123[sh123].length + '&rows=1&structure' +
      '&holdercolor=000000&rounded=0&margin=0&nomirror&mutespeaker=0&autoplay&playsinline&volume=100' +
      '&base64css=' + sceneCss(); /* live123: مقاعد المشهد بهندسة التقسيم الدقيقة عبر sceneCss، لا شبكة منتظمة */
    /* live123: ترتيب صريح للمشهد: المضيف أولاً ثم الضيوف بترتيب قبولهم،
       وصاحب المقعد لا يظهر في مشهده (صورته من إطار دفعه) فلا تكرار. */
    var knownGuests = String(window.__sahatiStageGuests || '').split(',').filter(Boolean);
    var viewList = [HOST_STREAM].concat(knownGuests.filter(function (g) {
      return g && g !== HOST_STREAM && g !== pushStreamId;
    }));
    if (!videoOff()) src += '&view=' + viewList.join(',');
    if (role === 'guest' && pushStreamId) src += '&exclude=' + pushStreamId + '&excludeaudio=' + pushStreamId + (videoOff() ? ',' + HOST_STREAM : '');
    if (role === 'host') src += '&excludeaudio=' + HOST_STREAM + (videoOff() && stageGuests.length ? ',' + stageGuests.join(',') : '');
    return src;
  }
  /* بلا queue هنا: وجودها على المخرج والضيف معاً وضع فرز يمنع التفعيل البسيط؛ queue على دفع الضيف وحده. */ function directorSrc() {
    return VDO + '?director=' + ROOM + '&password=' + PASS + '&codirector=' + PASS + '&cleanoutput' +
      (videoOff() ? '&mutespeaker=0&autoplay&playsinline&volume=100&exclude=' + HOST_STREAM : ''); /* صوتي: المضيف يسمع الضيف من هنا، فالمشهد لا يعرض الصوت-فقط؛ واستبعاد بثه نفسه حتى لا يسمع صدى صوته */
  }

  /* Intro: host alone fills the whole square stage. «افتح الاستضافة» shrinks the host into the first of six small boxes (slots=6, rows=3) with five empty + boxes in front for guests; «كبر الصورة» returns to the full stage. Layout is synced via live/layout so viewers and guests see the same stage as the host. */   function updateLayoutBtn() { if (layoutBtn) layoutBtn.textContent = hostingOpen ? '⛶ كبر الصورة' : '👥 افتح الاستضافة'; }   function applyLayout() { var __k=hostingOpen?'open':'solo'; if(window.__layoutKey===__k&&sceneFrame&&sceneFrame.style.width)return; window.__layoutKey=__k; var open = true; /* الضيف/المشاهد يرى المسرح كاملاً دائماً؛ قصّ المقدمة 300% للمضيف فقط، لأن مزامنة hostingOpen للضيف غير مضمونة وكان القصّ يخفي المضيف عنه */ /* لا إعادة تحميل للمشهد أبداً عند الدعوة أو فتح الاستضافة: نفس اتصال البث يبقى حياً ويتغير حجمه فقط، فلا يختفي */     if (gridEl) gridEl.style.display = open ? 'grid' : 'none'; if (stageEl) { stageEl.style.width = 'min(100%,560px)'; stageEl.style.aspectRatio = '1/1'; } if (sceneFrame) { sceneFrame.style.width = open ? '100%' : '300%'; sceneFrame.style.height = open ? '100%' : '300%'; sceneFrame.style.opacity = '1'; sceneFrame.style.visibility = 'visible'; }      if (photoEl) { photoEl.style.display = videoOff() ? 'block' : 'none'; photoEl.style.width = open ? SEATS123[shape123()][0][2] + '%' : '100%'; photoEl.style.height = open ? SEATS123[shape123()][0][3] + '%' : '100%'; }     updateLayoutBtn(); var guestBtn = document.getElementById('live-guest-btn'); if (guestBtn && role !== 'host') { guestBtn.disabled = !open; guestBtn.style.opacity = hostingOpen ? '1' : '.55'; guestBtn.title = hostingOpen ? 'اطلب الانضمام إلى المسرح' : 'الاستضافة لم تُفتح بعد'; } /* المشهد 3×3 منذ البداية: قبل الاستضافة يُكبَّر الإطار 300% فتملأ خانة المضيف المسرح، وعندها يعود 100% فتظهر المربعات التسعة بلا أي إعادة تحميل */   }   function setHostingOpen(open, publish) {     var changed = hostingOpen !== !!open;     hostingOpen = !!open;     applyLayout(changed);     if (publish && typeof db !== 'undefined') { try { db.ref('live/layout').set({ hostingOpen: hostingOpen, at: Date.now() }); } catch (e) {} }   }   function listenLayout() {     if (layoutListening || typeof db === 'undefined') return;     layoutListening = true;     try { db.ref('live/layout').on('value', function (snap) { var v = snap.val(); setHostingOpen(!!(v && v.hostingOpen), false); }); } catch (e) {}   }   function buildStage(box) {
    box.innerHTML = '';
    statusEl = document.createElement('template');
    statusEl.id = 'live-status';
    statusEl.style.cssText = 'text-align:center;font-weight:800;margin:.4rem 0';
    box.appendChild(statusEl);

    var stage = document.createElement('div');
    stage.id='live-stage';stage.dir='ltr'; stageEl = stage;
    stage.style.cssText = 'position:relative;width:min(98vw,560px);aspect-ratio:1/1;box-sizing:border-box;margin:0 auto;direction:ltr;background:#000;border-radius:16px;overflow:hidden'; var fsStyle = document.createElement('style'); fsStyle.textContent = '#live-stage:fullscreen{width:100%!important;height:100%!important;max-height:none!important;aspect-ratio:auto!important;border-radius:0}'; stage.appendChild(fsStyle);     gridEl = document.createElement('div'); gridEl.id = 'live-grid'; gridEl.setAttribute('aria-hidden', 'true');     gridEl.style.cssText = 'position:absolute;inset:0;display:none;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);background:#000;z-index:5';     for (var slotIndex = 0; slotIndex < 10; slotIndex++) { var cell = document.createElement('span'); cell.style.cssText = 'display:flex;align-items:center;justify-content:center;color:#52525b;font-size:2rem;font-weight:300;border:1px solid rgba(255,255,255,.16);box-sizing:border-box;background:#000'; if (slotIndex > 0) cell.textContent = '+'; gridEl.appendChild(cell); }     stage.appendChild(gridEl);
      /* Full stage by default; six-slot hosting grid appears only after «افتح الاستضافة». */

    /* صورة المضيف خلفية دائمة خلف المسرح الشفاف: تظهر قبل فتح
       الكاميرا وفي الوضع الصوتي، ولا يغطيها لون أخضر فارغ. */
    var photo = document.createElement('img');
    photo.id = 'live-host-photo';
    var ownPhoto = ''; try { ownPhoto = localStorage.getItem('sahatiPhoto') || ''; } catch (e) {} if (!ownPhoto) { var profileImg = document.querySelector('.member img'); if (profileImg) ownPhoto = profileImg.getAttribute('src') || ''; } var isMohammed = myName().indexOf('محمد فادي') === 0; if (!isMohammed && ownPhoto.indexOf('mohammed-fadi-alhaffar.jpg') > -1) ownPhoto = ''; photo.src = role === 'host' ? (ownPhoto || (isMohammed ? 'mohammed-fadi-alhaffar.jpg' : '')) : 'mohammed-fadi-alhaffar.jpg'; if (!photo.getAttribute('src')) photo.style.display = 'none';
    photo.alt = role === 'host' ? (myName() || HOST) : HOST;
    photo.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;' +
      'object-fit:cover;object-position:center;opacity:1;z-index:1';
    photoEl = photo; if (!videoOff()) photo.style.display = 'none'; stage.appendChild(photo);

    sceneFrame = frame('live-scene-frame', sceneSrc(), 'مسرح البث',
      'position:absolute;inset:0;width:100%;height:100%;display:block;border:0;overflow:hidden;background:transparent;z-index:2');
    if(videoOff()){sceneFrame.style.opacity='0';sceneFrame.style.pointerEvents='none';}stage.appendChild(sceneFrame);
    box.appendChild(stage); if (role === 'guest') { box.style.cssText = 'position:fixed;inset:0;z-index:9998;background:#000;color:#fff;overflow-y:auto;padding:10px;box-sizing:border-box;margin:0'; } listenLayout(); applyLayout();
    return stage;
  }

  function addPush(stage, name, streamId, queued) {
    pushName = name;
    pushStreamId = streamId;
    pushQueued = !!queued;
    /* إطار الدفع مخفي بصرياً (opacity:0) حتى لا يظهر صندوق صغير فوق المشهد:
       يبقى بحجم المسرح الكامل ومرسوماً حتى يفتح كروم أندرويد
       الكاميرا، والصورة الظاهرة تأتي من المشهد نفسه. */
    pushFrame = frame('live-push-frame', pushSrc(name, streamId, queued), 'كاميرتي',
      'position:absolute;inset:0;width:100%;height:100%;display:block;' +
      'border:0;background:transparent;z-index:3;opacity:0;pointer-events:none');if(streamId!==HOST_STREAM){var selfCss='position:fixed;right:12px;bottom:76px;width:min(28vw,180px);height:min(28vw,180px);aspect-ratio:1/1;display:block;border:2px solid #d4af37;border-radius:12px;background:#000;z-index:10000;opacity:1;pointer-events:none';pushFrame.style.cssText=selfCss;}
    if (streamId === HOST_STREAM) pushFrame.setAttribute('aria-hidden', 'true'); pushFrame.tabIndex = -1; stage.appendChild(pushFrame); var tap = document.createElement('button'); tap.type = 'button'; tap.id = 'live-own-tap'; tap.setAttribute('aria-label', 'تكبير صورتي ملء الشاشة'); tap.setAttribute('aria-expanded', 'false'); tap.style.cssText = 'display:none;position:absolute;inset:0;width:100%;height:100%;z-index:4;background:transparent;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent'; var hint = document.createElement('span'); hint.textContent = '⛶ اضغط صورتك للتكبير'; hint.style.cssText = 'position:absolute;bottom:8px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.55);color:#fff;font:inherit;font-size:.75rem;font-weight:800;padding:.25rem .7rem;border-radius:999px;white-space:nowrap;pointer-events:none'; tap.appendChild(hint); var expanded = false; function setExpanded(next) { expanded = next; tap.setAttribute('aria-expanded', expanded ? 'true' : 'false'); hint.textContent = expanded ? '⛶ اضغط للتصغير' : '⛶ اضغط صورتك للتكبير'; pushFrame.style.left = '0'; pushFrame.style.width = '100%'; pushFrame.style.height = '100%'; pushFrame.style.zIndex = expanded ? '8' : '3'; tap.style.left = '0'; tap.style.width = '100%'; tap.style.height = '100%'; } tap.onclick = function () { var next = !expanded; setExpanded(next); if (next && stage.requestFullscreen) { var request = stage.requestFullscreen(); if (request && request.catch) request.catch(function () {}); } else if (!next && document.fullscreenElement && document.exitFullscreen) { document.exitFullscreen(); } }; document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && expanded && stage.isConnected) setExpanded(false); }); stage.appendChild(tap);
  }

  function addDirector(box) {
    directorFrame = frame('live-director-frame', directorSrc(), 'إدارة البث',
      'position:absolute;width:1px;height:1px;opacity:0;border:0;pointer-events:none');
    box.appendChild(directorFrame);
    directorFrame.addEventListener('load', requestGuestList);
    poll = setInterval(requestGuestList, 3000);
  }
  function requestGuestList() { post(directorFrame, { getGuestList: true }); }

  function addControls(box) {
    var row = document.createElement('div');
    row.id = 'live-controls';var toolStyle=document.createElement('style');toolStyle.textContent='#live-controls>button{flex:1 1 0!important;min-width:0!important;padding:.35rem .1rem!important;font-size:1.35rem!important;color:#fff!important;overflow:hidden!important;white-space:nowrap!important;min-height:40px!important;background:#117a43!important;border:1px solid rgba(212,175,55,.85)!important;border-radius:10px!important}#live-controls>button::first-letter{font-size:1.35rem}';document.head.appendChild(toolStyle);var toolBar=document.createElement('button');toolBar.type='button';toolBar.textContent='🎛️ الأدوات ▾';toolBar.style.cssText='width:100%;height:30px;margin:.35rem 0 0;background:#0b6b3a;color:#fff;border:2px solid #d4af37;border-radius:10px;font:inherit;font-weight:800;font-size:.85rem;cursor:pointer;text-align:start;padding:0 .7rem;box-sizing:border-box';toolBar.onclick=function(){var open=row.style.display!=='none';row.style.display=open?'none':'flex';toolBar.textContent=open?'🎛️ الأدوات ▾':'🎛️ الأدوات ▴';};box.appendChild(toolBar);setTimeout(function(){toolBar.style.display='none';row.style.display='flex';var toolLabel=document.createElement('div');toolLabel.style.cssText='height:26px;text-align:center;color:#fff;font-weight:800;font-size:1rem;line-height:26px';row.after(toolLabel);row.querySelectorAll('button').forEach(function(b){b.addEventListener('pointerdown',function(){toolLabel.textContent=b.textContent.replace(/^[^\u0600-\u06FF]+/,'').trim();});b.addEventListener('pointerup',function(){setTimeout(function(){toolLabel.textContent='';},700);});b.addEventListener('pointerleave',function(){toolLabel.textContent='';});});},0); row.style.cssText = 'display:flex;flex-wrap:nowrap;background:#0b6b3a;border:2px solid #d4af37;border-radius:14px;padding:.35rem;gap:.3rem;align-items:center;justify-content:center;gap:.4rem;margin:.55rem auto;max-width:480px;padding:0 .4rem';
    if (role !== 'viewer') {
      layoutBtn = btn(hostingOpen ? '⛶ كبر الصورة' : '👥 افتح الاستضافة', '#7c2d12', function () { setHostingOpen(!hostingOpen, true); });       layoutBtn.id = 'live-layout-btn'; layoutBtn.title = 'فتح الاستضافة بتسع مربعات أو تكبير الصورة إلى المسرح الكامل';       if (role === 'host') row.appendChild(layoutBtn);       micBtn = btn('🎙️ الميكروفون', '#0b6e4f', toggleMic); micBtn.title = 'كتم الميكروفون أو تشغيله';
      row.appendChild(micBtn); {
      frontCamBtn = btn('📷 أمامية', '#0b6e4f', function () { setFacingMode('user'); });
      frontCamBtn.id = 'live-front-camera-btn'; frontCamBtn.disabled = false; frontCamBtn.title = 'الكاميرا الأمامية'; frontCamBtn.setAttribute('aria-label', 'الكاميرا الأمامية');
      row.appendChild(frontCamBtn);
      backCamBtn = btn('📷 خلفية', '#2f5d50', function () { setFacingMode('environment'); });
      backCamBtn.id = 'live-back-camera-btn'; backCamBtn.disabled = false; backCamBtn.title = 'الكاميرا الخلفية'; backCamBtn.setAttribute('aria-label', 'الكاميرا الخلفية');
      row.appendChild(backCamBtn);
      updateFacingButtons();
    }
    }
    if (false) row.appendChild(btn('🎛️ تفعيل الضيوف', '#7c2d12', function () { if (!directorFrame) return; var open = directorFrame.style.width !== '2px'; directorFrame.style.cssText = open ? 'position:absolute;width:2px;height:2px;opacity:.01;border:0;pointer-events:none' : 'position:relative;width:100%;height:100%;opacity:1;border:0;background:#111'; })); row.appendChild(btn('⏹️ إنهاء', '#b00020', endLive));
    box.appendChild(row);(function(){var lab=document.createElement('div');lab.style.cssText='height:26px;text-align:center;color:#fff;font-weight:700;font-size:15px;line-height:26px';row.after(lab);function strip(){row.querySelectorAll('button').forEach(function(b){var t=b.textContent||'';var m=t.match(/^([^\u0600-\u06FF]+)\s*([\u0600-\u06FF].*)$/);if(m){b.dataset.label=m[2].trim();b.textContent=m[1].trim();}});}strip();setInterval(strip,600);row.addEventListener('pointerdown',function(e){var b=e.target.closest('button');if(b&&b.dataset.label)lab.textContent=b.dataset.label;});row.addEventListener('pointerup',function(){setTimeout(function(){lab.textContent='';},700);});row.addEventListener('pointerleave',function(){lab.textContent='';});})();

    if (role === 'host') {
      guestsEl = document.createElement('template');
      guestsEl.id = 'live-guests';
      box.appendChild(guestsEl);
    }

    chatLogEl = document.createElement('div');
    chatLogEl.id = 'live-chat-log';
    chatLogEl.style.cssText = 'height:150px;overflow:auto;text-align:start;margin:.4rem 0;background:rgba(6,40,24,.9);border:1px solid rgba(212,175,55,.7);border-radius:14px;padding:.5rem;color:#fff;box-sizing:border-box';
    box.appendChild(chatLogEl);

    var chatRow = document.createElement('div');
    chatRow.style.cssText = 'display:flex;gap:.4rem';
    var input = document.createElement('input');
    input.id = 'live-chat-input';
    input.placeholder = 'اكتب سؤالك أو مداخلتك…';
    input.style.cssText = 'flex:1;padding:.6rem;border-radius:999px;border:1px solid #ccc;font:inherit';
    var sendBtn = btn('إرسال', '#0b6e4f', function () {
      var text = input.value.trim();
      if (!text) return;
      input.value = '';
      [directorFrame, pushFrame, sceneFrame].forEach(function (f) { if (f) post(f, { sendChat: text }); });
      addChat(myName() || (role === 'host' ? HOST : 'أنا'), text);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') sendBtn.click();
    });
    chatRow.appendChild(input);
    chatRow.appendChild(sendBtn);
    box.appendChild(chatRow);
  }

  function addChat(name, text) {
    if (!chatLogEl || !text) return;
    var line = document.createElement('p');
    line.style.cssText = 'margin:.2rem 0';
    var who = document.createElement('b');
    who.textContent = (name || 'ضيف') + ': ';
    line.appendChild(who);
    line.appendChild(document.createTextNode(String(text)));
    chatLogEl.appendChild(line);
    chatLogEl.style.cssText = 'position:relative;height:150px;background:rgba(6,40,24,.9);border:1px solid rgba(212,175,55,.7);border-radius:14px;padding:.5rem;overflow:auto;background:rgba(6,40,28,.88);color:#fff;border:1px solid #d4af37;border-radius:12px;padding:.5rem .7rem;z-index:10001;display:block'; chatLogEl.scrollTop = chatLogEl.scrollHeight;
  }

  function updateFacingButtons() {
    [[frontCamBtn, 'user'], [backCamBtn, 'environment']].forEach(function (pair) {
      var b = pair[0];
      if (!b) return;
      var active = facingMode === pair[1];
      b.disabled = false; b.removeAttribute('disabled');
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.style.background = active ? '#0b6e4f' : '#2f5d50';
      b.style.boxShadow = active ? 'inset 0 0 0 3px #e8c766' : 'none';
      b.style.opacity = '1';
      b.style.pointerEvents = 'auto';
      b.style.cursor = 'pointer';
      b.style.position = 'relative';
      b.style.zIndex = '5';
    });
  }
  function setFacingMode(mode) {
    if (mode !== 'user' && mode !== 'environment') return;
    facingMode = mode;
    updateFacingButtons();
    if (!pushFrame || videoOff()) return;
    setStatus(mode === 'user' ? 'جارٍ فتح الكاميرا الأمامية…' : 'جارٍ فتح الكاميرا الخلفية…');
    pushFrame.onload = function () {
      if (micOn) return;
      [800, 2000].forEach(function (delay) {
        setTimeout(function () { if (pushFrame && !micOn) post(pushFrame, { mic: false }); }, delay);
      });
    };
    pushFrame.src = pushSrc(pushName, pushStreamId, pushQueued);
  } function toggleMic() {
    micOn = !micOn;
    post(pushFrame, { mic: micOn });
    if (micBtn) {
      micBtn.textContent = micOn ? '🎙️ الميكروفون' : '🔇 صامت';
      micBtn.style.background = micOn ? '#0b6e4f' : '#b00020';
    }
  }

  function admitGuest(slot) {
    /* live123: عشرة أشخاص مع المضيف هو الحد الأقصى للاستضافة المرئية؛
       الحادي عشر لا يُقبل على المسرح ويظهر سبب واضح بدل كسر التقسيم. */
    if (!videoOff() && !admitted[slot] &&
        Object.keys(admitted).filter(function (k) { return admitted[k]; }).length >= MAX_HOSTING123) {
      window.__sahatiHostingCapBlocked = 'اكتملت الاستضافة: عشرة أشخاص مع المضيف هو الحد الأقصى'; document.body.dataset.hostingCapBlocked = window.__sahatiHostingCapBlocked;
      setStatus(window.__sahatiHostingCapBlocked);
      return;
    }
    admitted[slot] = true; window.__sahatiAdmittedCount = Object.keys(admitted).filter(function (k) { return admitted[k]; }).length; guestMic[slot] = true; post(sceneFrame, { speaker: true }); post(sceneFrame, { mute: false });
    post(directorFrame, { action: 'activateQueuedGuest', target: slot });
    if (videoOff()) post(directorFrame, { mute: false });
    post(directorFrame, { function: 'activateQueuedGuest', target: slot }); post(directorFrame, { action: 'mic', target: slot, value: guestMic[slot] !== false }); setTimeout(function () { post(directorFrame, { function: 'activateQueuedGuest', target: slot }); post(directorFrame, { action: 'mic', target: slot, value: guestMic[slot] !== false }); }, 2500); setTimeout(function () { post(directorFrame, { function: 'activateQueuedGuest', target: slot }); post(directorFrame, { action: 'mic', target: slot, value: guestMic[slot] !== false }); }, 6000);
    requestGuestList();
  }
  function toggleGuestMic(slot) {
    guestMic[slot] = guestMic[slot] === false ? true : false;
    post(directorFrame, { action: 'mic', target: slot, value: guestMic[slot] });
    requestGuestList();
  }

  function renderGuests(list) {
    if (!guestsEl) return;
    var wasOpen = !!(guestsEl.querySelector('details') && guestsEl.querySelector('details').open); guestsEl.innerHTML = ''; var drop = document.createElement('template'); drop.open = wasOpen; drop.style.cssText = 'margin:.4rem auto;max-width:640px;text-align:right'; var summary = document.createElement('template'); summary.style.cssText = 'cursor:pointer;font-weight:800;padding:.45rem .7rem;border:1px solid #cbd5e1;border-radius:999px;background:transparent;display:none'; summary.textContent = '⏳ قائمة الانتظار'; drop.appendChild(summary); var dropBody = document.createElement('div'); dropBody.style.cssText = 'padding:.3rem .6rem'; drop.appendChild(dropBody); guestsEl.appendChild(drop); var waitingCount = 0;
    var slots = Object.keys(list || {});
    slots.forEach(function (slot) {
      var g = list[slot] || {};
      if (g.streamID === HOST_STREAM) return;
      var onStage = !!(admitted[slot] || g.active || g.activated || g.onStage || (g.label && window.SahatiPresence && window.SahatiPresence.idForName(g.label)));
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:.4rem;flex-wrap:nowrap;background:#0b6b3a;border:2px solid #d4af37;border-radius:14px;padding:.35rem;gap:.3rem;margin:.3rem 0';
      var name = document.createElement('b');
      name.textContent = g.label || 'ضيف';
      row.appendChild(name);
      if (!onStage) row.appendChild(btn('قبول على المسرح', '#0b6e4f', function () { admitGuest(slot); }));
      else row.appendChild(btn(guestMic[slot] === false ? 'فتح ميكروفونه' : 'كتم ميكروفونه', '#555',
        function () { toggleGuestMic(slot); }));
      if (!onStage) waitingCount++; dropBody.appendChild(row);
    });
    summary.textContent = '⏳ قائمة الانتظار (' + waitingCount + ')'; if (!dropBody.children.length) dropBody.textContent = 'لا ضيوف في الانتظار بعد.';
  }

  function onGuestList(list) {
    var hostOnStage = false;
    Object.keys(list || {}).forEach(function (slot) {
      var g = list[slot] || {};
      if (g.streamID === HOST_STREAM) {
        hostOnStage = true; } else if (role === 'host' && g.label && window.SahatiPresence && window.SahatiPresence.idForName(g.label)) { if (hostOnStage && !admitted[slot]) admitGuest(slot); /* عضو معروف مثل فوزان ملص يُقبل فوراً حتى يراه المضيف ويسمعه */ } if (g.streamID === HOST_STREAM && !admitted[slot]) admitGuest(slot); if (false) {
        if (hostOnStage && !admitted[slot]) admitGuest(slot);
      }
    });
    if (role === 'host') {
      setStatus(hostOnStage
        ? '🔴 أنت على المسرح الآن. اقبل الضيوف من القائمة أسفل المسرح.'
        : 'جارٍ فتح الكاميرا… إن ظهر طلب إذن فاسمح به.');
    }
    var stageIds = []; Object.keys(list || {}).sort().forEach(function (slot) { var g = list[slot] || {}; if (g.streamID && g.streamID !== HOST_STREAM && g.streamID !== pushStreamId && (admitted[slot] || g.active || g.activated || g.onStage || (g.label && window.SahatiPresence && window.SahatiPresence.idForName(g.label))) && stageIds.indexOf(g.streamID) < 0) stageIds.push(g.streamID); }); var stageKey = stageIds.join(','); if (sceneFrame && stageKey && window.__sahatiStageGuests !== stageKey) { window.__sahatiStageGuests = stageKey; sceneFrame.src = sceneSrc(); } renderGuests(list);
  }

  window.addEventListener('message', function (e) {
    if (!e.data || typeof e.data !== 'object') return;
    if (e.data.guestList) onGuestList(e.data.guestList);
    var chat = e.data.chat || e.data.sendChat || e.data.chatMessage || (e.data.action === 'chat' ? (e.data.value || e.data.message || e.data.text) : null) || ((e.data.message || e.data.text) && (e.data.label || e.data.name || e.data.from) ? (e.data.message || e.data.text) : null);
    if (typeof chat === 'string' && chat) addChat(e.data.label || e.data.name, chat);
    else if (chat && typeof chat === 'object') addChat(chat.label || chat.name, chat.message || chat.text);
  });

  function startLive(nextRole, mode, admittedGuest) {
    if (mode) setLiveMode(mode);
    if (role === nextRole && sceneFrame && document.body.contains(sceneFrame)) { var openBox = document.getElementById('live-room'); if (openBox) { if (nextRole === 'guest') openBox.style.cssText = 'position:fixed;inset:0;z-index:9998;background:#000;color:#fff;overflow-y:auto;padding:10px;box-sizing:border-box;margin:0'; openBox.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
    endLive(true);
    role = nextRole || 'viewer';    if (role === 'host') setHostingOpen(false, true);
    micOn = true;
    admitted = {};
    guestMic = {};
    var box = document.getElementById('live-room');
    if (!box) return;
    if (role === 'guest') pushStreamId = 'guest-' + Math.random().toString(36).slice(2, 10); var stage = buildStage(box);

    if (role === 'host') {
      addPush(stage, myName() || HOST, HOST_STREAM, false);
      addDirector(box);
      setStatus('جارٍ فتح الكاميرا…');
    } else if (role === 'guest') {
      var name = myName();
      if (!name) {
        name = (window.prompt('ما اسمك الذي سيظهر للمضيف؟') || 'ضيف').trim() || 'ضيف';
        try { localStorage.setItem('sahatiName', name); } catch (e) {}
      }
      var streamId = pushStreamId;
      addPush(stage, name, streamId, !admittedGuest); /* المدعو المقبول يدخل الغرفة مباشرة؛ queue يخفيه عن المضيف */
      [4000].forEach(function (ms) { setTimeout(function () { if (role === 'guest' && sceneFrame && document.body.contains(sceneFrame)){} }, ms); }); setStatus(admittedGuest ? 'قبلت الدعوة؛ أنت الآن على المسرح مع المضيف.' : 'أنت في قائمة الانتظار؛ سيقبلك المضيف على المسرح. ستظهر صورتك على المسرح عند قبولك.');
    } else {
      setStatus('أنت تشاهد المسرح.');
    }
    var sb=document.getElementById('live-start-btn'); if(sb)sb.style.display='none'; addControls(box);
    window.scrollTo(0,0);
  }

  function endLive(silent) {    if (role === 'host') setHostingOpen(false, true); if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    if (poll) clearInterval(poll);
    poll = null;
    [pushFrame, sceneFrame, directorFrame].forEach(function (f) {
      post(f, { hangup: true });
      if (f && f.parentNode) f.parentNode.removeChild(f);
    });
    pushFrame = sceneFrame = directorFrame = null;
    statusEl = guestsEl = chatLogEl = micBtn = layoutBtn = gridEl = photoEl = null;
    admitted = {};
    guestMic = {};
    var wasRole = role; var sb2=document.getElementById('live-start-btn'); if(sb2)sb2.style.display=''; var endBox = document.getElementById('live-room'); if (endBox) endBox.removeAttribute('style');
    role = '';
    if (!silent && wasRole) {
      var box = document.getElementById('live-room');
      if (box) box.innerHTML = '<p style="text-align:center;font-weight:800">انتهى البث. يمكنك البدء من جديد متى شئت.</p>';
    }
  }

  function setLiveMode(mode) {
    liveMode = mode === 'audio' ? 'audio' : 'visual';
    window.liveMode = liveMode;
    window.__liveMode = liveMode;
    try { document.body.dataset.liveMode = liveMode; } catch (e) {}
    var audio = liveMode === 'audio'; if(sceneFrame){sceneFrame.style.opacity=audio?'0':'1';sceneFrame.style.pointerEvents=audio?'none':'auto';} if(pushFrame&&pushStreamId){var __ps=pushSrc(pushName,pushStreamId,pushQueued);if(pushFrame.src!==__ps)pushFrame.src=__ps;}
    var hostBtn = document.getElementById('live-start-btn');
    if (hostBtn) hostBtn.textContent = '🔴 ابدأ البث';
    var guestBtn = document.getElementById('live-guest-btn');
    if (guestBtn) guestBtn.textContent = audio ? '🎙️ اطلب الانضمام صوتياً' : '✋ اطلب الانضمام إلى المسرح';
  }

  function setup() {
    var hostBtn = document.getElementById('live-start-btn');
    if (hostBtn) hostBtn.addEventListener('click', function () { startLive('host'); });
    var guestBtn = document.getElementById('live-guest-btn');
    if (!guestBtn && hostBtn && hostBtn.parentNode) {
      guestBtn = document.createElement('button');
      guestBtn.type = 'button';
      guestBtn.id = 'live-guest-btn';
      guestBtn.style.cssText = hostBtn.getAttribute('style') || '';
      hostBtn.parentNode.insertBefore(guestBtn, hostBtn.nextSibling);
    }
    listenLayout(); applyLayout();    if (guestBtn) guestBtn.addEventListener('click', function () { if (!hostingOpen) { window.alert('الاستضافة لم تُفتح بعد؛ انتظر حتى يفتحها المضيف.'); return; } startLive('guest'); });
    /* زر المضيف له وحده، وزر الضيف لغيره. */
    var isHost = myName().indexOf('محمد فادي') === 0;
    if (hostBtn) hostBtn.style.display = '';
    if (guestBtn) guestBtn.style.display = 'none';
    document.querySelectorAll('input[name="live-camera"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        setLiveMode(radio.value === 'off' ? 'audio' : 'visual');
      });
    });
    setLiveMode(window.__liveMode || window.liveMode || 'visual');
  }

  window.startLive = startLive;
  window.endLive = endLive;
  window.setLiveMode = setLiveMode;
  window.liveAdmitGuest = admitGuest;
  window.liveToggleGuestMic = toggleGuestMic;
  window.liveMode = liveMode;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
