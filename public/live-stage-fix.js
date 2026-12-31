/* live266-camera-portrait: تسجيل بمقاطع ثانية وحجم عشري يكبر */
/* live134: بث مباشر مجدول __sahatiLive134 (يبقي live133: صف العودة يختفي في التكبير فقط) */
/* live123: تقسيمات الشاشة المرئية الخمس وحدها بنسب رياضية صحيحة على
   الشاشة المربعة (1، 2، 3، 4، 10 — انظر LAYOUTS123)، والحد الأقصى
   للاستضافة المرئية عشرة أشخاص مع المضيف، فلا مقعد حادي عشر.
   live122: استضافة شخصين بمستطيلين لا مربعين (شكل '2').
   live121: الغرف الصوتية دوائر متساوية كلها (انظر AUDIO_DIMS أدناه).
   live120: إخفاء + عن المقاعد المشغولة (كان يبقى فوق وجه الضيف).
   live111: طبقة بث واحدة نظيفة بدل الطبقات المتراكمة.
   - مقعد المضيف الأول يساراً: إطار دفع VDO نفسه ظاهر فيه (معاينة الكاميرا الحية)،
     ولا تفتح الصفحة الأم الكاميرا أبداً فلا تنافس على الكاميرا.
   - إطار المشهد خلف الشبكة بمقاعد الشكل المختار، فيجلس الضيف في المقعد الثاني.
   - زر كاميرا أحمر واحد تحت المنصة، بلا وميض.
   - دعوة واحدة: كتابة presence مرمزة + شريط أحمر عام، وقبول واحد يزيل كل البنرات. */
(function () {
  'use strict';
  if (window.__sahatiLive127) return;
  window.__sahatiLive133 = true;
  window.__sahatiLive132 = true;
  window.__sahatiLive130 = true;
  window.__sahatiLive128 = true;
  window.__sahatiLive127 = true;
  window.__sahatiLive126 = true;
  window.__sahatiLive124 = true;
  window.__sahatiLive123 = true; /* تقسيمات live123 الخمس باقية */
  window.__sahatiLive122 = true; /* مستطيلا live122 باقيان ضمن التقسيمات الخمس */
  window.__sahatiLive121 = true; /* دوائر live121 الصوتية باقية كما هي */
  window.__sahatiLive120 = true; /* إصلاحات live120 باقية كما هي */
  var FB = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/presence';
  /* live123: هندسة المقاعد المرئية بالنسب المئوية من الشاشة المربعة
     [يسار، فوق، عرض، ارتفاع] لكل مقعد بترتيب الجلوس (المضيف أولاً):
     1: الشاشة كلها. 2: مناصفة نصف العرض × كامل الارتفاع.
     3: المضيف نصف الشاشة يساراً كامل الارتفاع، والضيفان النصف اليمين
     بالتساوي (نصف العرض × نصف الارتفاع لكلٍّ).
     4: أرباع متساوية 2×2. 10: المضيف وأول ضيف في الربع العلوي مناصفة
     (نصف العرض × ربع الارتفاع)، والثمانية تحت في ثلاثة الأرباع
     (4 أعمدة × صفّان، ربع العرض × ثلاثة أثمان الارتفاع لكلٍّ).
     لا أشكال مرئية أخرى: duo/9/16 حُذفت من المرئي. */
  var LAYOUTS123 = {
    '1': [[0, 0, 100, 100]],
    '11': [[0, 0, 100, 100]], /* live178-tv-single live179-tv-experimental: تجربة 1 */
    '12': [[0, 0, 50, 100], [50, 0, 50, 100]], /* live179-tv-experimental: تجربة 2 */
    '13': [[0, 0, 66.667, 100], [66.667, 0, 33.333, 50], [66.667, 50, 33.333, 50]], /* live179-tv-experimental: تجربة 3 */
    '14': [[0, 0, 50, 50], [50, 0, 50, 50], [0, 50, 50, 50], [50, 50, 50, 50]], /* live179-tv-experimental: تجربة 4 */
    '15': [[0, 0, 50, 100], [50, 0, 25, 50], [75, 0, 25, 50], [50, 50, 25, 50], [75, 50, 25, 50]], /* live179-tv-experimental: تجربة 5 */
    '16': [[0, 0, 33.333, 50], [33.333, 0, 33.333, 50], [66.667, 0, 33.333, 50], [0, 50, 33.333, 50], [33.333, 50, 33.333, 50], [66.667, 50, 33.333, 50]], /* live179-tv-experimental: تجربة 6 */
    '17': [[0, 16.667, 50, 66.667], [50, 0, 25, 33.333], [75, 0, 25, 33.333], [50, 33.333, 25, 33.333], [75, 33.333, 25, 33.333], [50, 66.667, 25, 33.333], [75, 66.667, 25, 33.333]] /* live209-six-guests-half: محمد 26 كانون الأول 05:56-05:57 صورتي نصف الشاشة والنصف الثاني مربعين مربعين مربعين بالطول، وكل مقعد 4/5 كالشكل الرئيسي فالصورة طبيعية بلا قص ولا مد، والأسود فوق صورة المضيف قد اللي تحتها */, /* live179-tv-experimental: تجربة 7 */
    '18': [[0, 0, 25, 50], [25, 0, 25, 50], [50, 0, 25, 50], [75, 0, 25, 50], [0, 50, 25, 50], [25, 50, 25, 50], [50, 50, 25, 50], [75, 50, 25, 50]], /* live179-tv-experimental: تجربة 8 حد أقصى */
    '20': [[0, 0, 100, 100]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '21': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '22': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26], [75.5, 17.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '23': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26], [75.5, 17.5, 23, 13.26], [75.5, 31.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '24': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26], [75.5, 17.5, 23, 13.26], [75.5, 31.5, 23, 13.26], [75.5, 45.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '25': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26], [75.5, 17.5, 23, 13.26], [75.5, 31.5, 23, 13.26], [75.5, 45.5, 23, 13.26], [75.5, 59.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '26': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26], [75.5, 17.5, 23, 13.26], [75.5, 31.5, 23, 13.26], [75.5, 45.5, 23, 13.26], [75.5, 59.5, 23, 13.26], [75.5, 73.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '27': [[0, 0, 100, 100], [78.7, 3.0, 19.77, 11.4], [78.7, 15.2, 19.77, 11.4], [78.7, 27.4, 19.77, 11.4], [78.7, 39.6, 19.77, 11.4], [78.7, 51.8, 19.77, 11.4], [78.7, 64.0, 19.77, 11.4], [78.7, 76.2, 19.77, 11.4]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '28': [[0, 0, 100, 100], [80.8, 2.8, 17.69, 10.2], [80.8, 13.8, 17.69, 10.2], [80.8, 24.8, 17.69, 10.2], [80.8, 35.8, 17.69, 10.2], [80.8, 46.8, 17.69, 10.2], [80.8, 57.8, 17.69, 10.2], [80.8, 68.8, 17.69, 10.2], [80.8, 79.8, 17.69, 10.2]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '29': [[0, 0, 100, 100], [82.55, 2.5, 15.95, 9.2], [82.55, 12.5, 15.95, 9.2], [82.55, 22.5, 15.95, 9.2], [82.55, 32.5, 15.95, 9.2], [82.55, 42.5, 15.95, 9.2], [82.55, 52.5, 15.95, 9.2], [82.55, 62.5, 15.95, 9.2], [82.55, 72.5, 15.95, 9.2], [82.55, 82.5, 15.95, 9.2]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '2': [[0, 0, 50, 100], [50, 0, 50, 100]],
    '3': [[0, 0, 50, 100], [50, 0, 50, 50], [50, 50, 50, 50]],
    '4': [[0, 0, 50, 50], [50, 0, 50, 50], [0, 50, 50, 50], [50, 50, 50, 50]],
    /* live124 تصحيح محمد: العلويان ثلاثة أرباع الارتفاع مناصفة،
       والثمانية في الربع المتبقي تحت بالتساوي. */
    '10': [[0, 0, 50, 50], [50, 0, 50, 50], /* live162-ten-half: نصف علوي للاثنين ونصف سفلي للثمانية */
           [0, 50, 25, 25], [25, 50, 25, 25], [50, 50, 25, 25], [75, 50, 25, 25],
           [0, 75, 25, 25], [25, 75, 25, 25], [50, 75, 25, 25], [75, 75, 25, 25]]
  };
  var VISUAL_SHAPES123 = ['12', '13', '14', '15', '16', '17']; /* live184-guest-count: مكان اختر الشكل عدد المستضافين ضيف واحد حتى ستة، والتقسيم بطريقتنا كل مقعد 4/5 */
  var GUEST_LABELS184 = {'12':'ضيف واحد','13':'ضيفان','14':'ثلاثة ضيوف','15':'أربعة ضيوف','16':'خمسة ضيوف','17':'ستة ضيوف','20':'⛶ وضع ملء الشاشة'}; /* live232-fullscreen-host: مكان ستة ضيوف بنفس الموضع، حتى تسعة بعمود المربعات */ /* live184-guest-count */
  var AUDIO_SHAPES121 = ['solo', '2', '4', 'duo', '9', '16']; /* منتقي الصوتي كما كان في live121 تماماً */
  var MAX_HOSTING123 = 10; /* عشرة أشخاص مع المضيف هو الحد الأقصى للاستضافة المرئية */
  function isExperimental179(s){return ['11','12','13','14','15','16','17','18','20','21','22','23','24','25','26','27','28','29'].indexOf(String(s||shape()))>-1;} /* live232-fullscreen-host */ /* live179-tv-experimental */
  function experimentalAspect179(s){var sp184=LAYOUTS123[String(s||shape())]?spotLayout184(LAYOUTS123[String(s||shape())].length):null;if(sp184)return String(sp184.aspect);return ({'11':'4/5','12':'8/5','13':'6/5','14':'4/5','15':'8/5','16':'6/5','17':'16/15' /* live209-six-guests-half */,'18':'8/5','20':'215/466','21':'215/466','22':'215/466','23':'215/466','24':'215/466','25':'215/466','26':'215/466','27':'215/466','28':'215/466','29':'215/466'}) /* live232-fullscreen-host */[String(s||shape())]||'1/1';} /* live184-spotlight-half */ /* live179-tv-experimental: كل مقعد 4/5 */
  window.__sahatiLive179=true;window.__sahatiLive180=true;window.__sahatiLive181=true; /* live180-guest-sees-both */
  window.__sahatiMaxHosting = MAX_HOSTING123;
  var DIMS = { '1': [1, 1], '11': [1, 1], '2': [2, 1], '3': [2, 2], '4': [2, 2], '10': [4, 3] };
  /* live121 صوتي فقط: كل الدوائر بالمقاس نفسه تماماً في كل شكل، مضيفاً
     وضيوفاً وفارغة، مهما اختلف عدد المقاعد بين الأشكال. لا مقعد مضيف
     ممتد على خانات (كان شكل 9 يمدّه 2×2 وشكل 16 نصف الشاشة فتكبر
     دائرته/تصير بيضاوية ومقصوصة)، ولا مربع، ولا مشهد فيديو خلف الدوائر.
     [أعمدة، صفوف، عدد الدوائر]: أحادي 1، رباعية 4، ضيفان 10، تسعة 9،
     الأكبر 16 (4×4) بما فيها المضيف. أشكال المرئي لا تتغير. */
  var AUDIO_DIMS = { 'solo': [1, 1, 1], '2': [2, 1, 2], '4': [2, 2, 4], 'duo': [4, 3, 10], '9': [3, 3, 9], '16': [4, 4, 16] };
  /* أسماء المنتقي المرئي الجديد إن بدأ الصوتي منها مباشرة: الدوائر
     المتساوية نفسها بعدد الشكل، دون تغيير أي شكل صوتي قائم أعلاه. */
  AUDIO_DIMS['1'] = AUDIO_DIMS['solo'];
  AUDIO_DIMS['3'] = [3, 1, 3];
  AUDIO_DIMS['10'] = AUDIO_DIMS['duo'];
  var audioPhotoById = {}, audioPhotosLoaded = false, audioPhotoVersion = 0;
  function loadAudioPhotos() {
    if (audioPhotosLoaded || !window.fetch) return;
    audioPhotosLoaded = true;
    var done = function () { audioPhotoVersion++; lastEnsureSig = ''; ensure(); };
    fetch('members-feed.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) {
      (j.members || []).forEach(function (m) { if (m.slug && m.photo) audioPhotoById[m.slug] = m.photo; });
      done();
    }).catch(function () {});
    /* صور الأعضاء عبر الأجهزة كما في لوحة الدعوات (live-invite) */
    fetch(FB.replace(/\/presence$/, '/members') + '.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) {
      Object.keys(j || {}).forEach(function (k) {
        var m = j[k];
        if (m && m.photo) {
          var id = (window.liveInvite && window.liveInvite.idForName) ? window.liveInvite.idForName(m.name || '') : '';
          if (id) audioPhotoById[id] = m.photo;
          if (/^[a-z0-9-]+$/.test(k)) audioPhotoById[k] = m.photo;
        }
      });
      done();
    }).catch(function () {});
  }
  function guestIdsForAudio() {
    var ids = [];
    var m = activeInvite && String(activeInvite.id || '').match(/^invite\.([a-z0-9-]+)\./);
    if (m) ids.push(m[1]);
    try {
      if (window.liveInvite && window.liveInvite.onlineIds) {
        window.liveInvite.onlineIds().forEach(function (id) {
          if (id && id !== 'mohammed-fadi-alhaffar' && id !== myId() && ids.indexOf(id) < 0) ids.push(id);
        });
      }
    } catch (e) {}
    return ids;
  }
  /* طبقة الدوائر الصوتية: تغطي المسرح كله بخلفية معتمة فلا يظهر مشهد
     فيديو مربع خلفها، وقطر كل دائرة محسوب بالبكسل من مقاس المسرح
     فيتساوى الجميع ولا يُقصّ شيء عند الحواف. */
  function audioOverlay(stage, s, occupiedGuests, isGuest) {
    var old = document.getElementById('live-audio-grid');
    if (!audioMode()) { if (old) old.remove(); return; }
    loadAudioPhotos();
    var d = AUDIO_DIMS[s] || AUDIO_DIMS['4'], cols = d[0], rows = d[1], total = d[2];
    var rect = stage.getBoundingClientRect();
    var dia = Math.max(24, Math.floor(Math.min(rect.width / cols, rect.height / rows) * 0.86));
    var guestIds = guestIdsForAudio();
    var sig = s + '|' + occupiedGuests + '|' + (isGuest ? 'g' : 'h') + '|' + dia + '|' +
      audioPhotoVersion + '|' + guestIds.join(',') + '|' + myName();
    if (old && old.dataset.audioSig === sig && old.parentNode === stage) return;
    if (old) old.remove();
    var grid = document.createElement('div');
    grid.id = 'live-audio-grid';
    grid.dataset.audioSig = sig;
    grid.setAttribute('aria-label', 'مقاعد البث الصوتي');
    grid.style.cssText = 'position:absolute;inset:0;z-index:7;display:grid;direction:ltr;' +
      'grid-template-columns:repeat(' + cols + ',1fr);grid-template-rows:repeat(' + rows + ',1fr);' +
      'background:#101613;box-sizing:border-box;';
    var hp = document.getElementById('live-host-photo');
    var hostSrc = hp ? (hp.getAttribute('src') || '') : '';
    if (!hostSrc && myName().indexOf('محمد فادي') === 0) hostSrc = 'mohammed-fadi-alhaffar.jpg';
    var ownPhoto = '';
    try { ownPhoto = localStorage.getItem('sahatiPhoto') || ''; } catch (e) {}
    for (var i = 0; i < total; i++) {
      var cell = document.createElement('div');
      cell.className = 'live-audio-seat';
      cell.style.cssText = 'display:flex;align-items:center;justify-content:center;min-width:0;min-height:0;';
      if (s === 'duo' && i >= 8) cell.style.gridColumn = String(i - 6); /* آخر دائرتين في الوسط */
      var occupied = i === 0 || i <= occupiedGuests;
      var circle = document.createElement(occupied ? 'div' : 'button');
      circle.className = 'live-audio-circle';
      circle.dataset.seat = String(i);
      circle.style.cssText = 'width:' + dia + 'px;height:' + dia + 'px;border-radius:50%;' +
        'overflow:hidden;position:relative;box-sizing:border-box;padding:0;margin:0;' +
        'display:flex;align-items:center;justify-content:center;background:#000;color:#fff;' +
        'font:inherit;font-weight:300;flex:0 0 auto;' +
        (occupied ? 'border:2px solid #d4af37;' : 'border:2px dashed rgba(255,255,255,.45);cursor:pointer;font-size:' + Math.round(dia * 0.42) + 'px;');
      if (!occupied) {
        circle.type = 'button';
        circle.textContent = '+';
        circle.setAttribute('aria-label', 'دعوة عضو أونلاين للمقعد الصوتي ' + i);
        circle.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation(); plusTap126();
        });
      } else {
        var src = '', label = '', initial = '';
        if (i === 0) { src = hostSrc; label = 'المضيف'; initial = 'م'; }
        else if (isGuest && i === 1) {
          src = ownPhoto; label = myName() || 'أنت';
          initial = (myName() || 'أ').trim().charAt(0);
        } else {
          var gid = guestIds[i - 1] || '';
          src = gid ? (audioPhotoById[gid] || '') : '';
          label = gid && window.liveInvite && window.liveInvite.labelFor ? window.liveInvite.labelFor(gid) : 'ضيف';
          initial = (label || 'ض').trim().charAt(0);
        }
        if (src) {
          var img = document.createElement('img');
          img.className = 'live-audio-photo';
          img.src = src;
          img.alt = label;
          img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;' +
            'object-position:center;border-radius:50%;display:block;';
          circle.appendChild(img);
        } else {
          var ini = document.createElement('span');
          ini.className = 'live-audio-initial';
          ini.textContent = initial;
          ini.style.cssText = 'font-size:' + Math.round(dia * 0.4) + 'px;font-weight:800;color:#e8c766;';
          circle.appendChild(ini);
        }
        var nm = document.createElement('span');
        nm.textContent = label;
        nm.style.cssText = 'position:absolute;left:50%;bottom:4%;transform:translateX(-50%);z-index:2;' +
          'background:rgba(0,0,0,.55);color:#fff;font-size:' + Math.max(9, Math.round(dia * 0.13)) + 'px;' +
          'padding:1px 7px;border-radius:99px;direction:rtl;pointer-events:none;white-space:nowrap;max-width:92%;overflow:hidden;';
        circle.appendChild(nm);
      }
      cell.appendChild(circle);
      grid.appendChild(cell);
    }
    stage.appendChild(grid);
  }

  var st = document.createElement('style');
  st.textContent =
    '#live88-cam-btn,[id*="invite-banner"],#global-invite-bar{animation:none!important;transition:none!important;filter:none!important}' +
    '#live77-invite-banner,#live99-invite-bar{display:none!important}' +
    'body[data-sahati-view="live"]{background:#06281c!important}' +
    '#live-grid{pointer-events:none!important}#live-grid .live-fix-plus{pointer-events:auto!important}#live-grid .live-fix-plus[aria-hidden="true"]{pointer-events:none!important}' +
    '#live-stage #live-push-frame{position:absolute!important;left:0!important;top:0!important;width:50%!important;height:50%!important;z-index:9!important;opacity:1!important;pointer-events:auto!important;clip-path:none!important;border:0!important;background:#000!important}' +
    '#live-stage #live-push-frame[data-seat164="guest"] /* live164-seat-order */{position:absolute!important;left:50%!important;top:0!important;width:50%!important;height:50%!important;z-index:9!important;opacity:1!important;pointer-events:auto!important;clip-path:none!important;border:0!important;background:#000!important}' +
    'body[data-live-mode="audio"] #live-stage iframe[src*="push="]{opacity:.01!important;pointer-events:none!important}' +
    '#live88-cam-btn{animation:none!important;transition:none!important;transform:none!important}' +
    'body[data-live-shape="solo"] #live-stage #live-push-frame{left:0!important;top:0!important;width:100%!important;height:100%!important}' +
    '#live-shape-picker .shape-solo{grid-template-columns:1fr!important;grid-template-rows:1fr!important}' +
    '#live-shape-picker .shape-1{grid-template-columns:1fr!important;grid-template-rows:1fr!important}' +
    '#live-shape-picker .shape-11{width:27px!important;height:34px!important;grid-template-columns:1fr!important;grid-template-rows:1fr!important}' + /* live178-tv-single: أيقونة مستطيل عمودي */
    '#live-shape-picker .shape-2{grid-template-columns:1fr 1fr!important;grid-template-rows:1fr!important}' +
    '#live-shape-picker .shape-3{grid-template-columns:1fr 1fr!important;grid-template-rows:1fr 1fr!important;direction:ltr!important}' +
    '#live-shape-picker .shape-3 i:first-child{grid-row:span 2!important}' +
    '#live-shape-picker .shape-4{grid-template-columns:1fr 1fr!important;grid-template-rows:1fr 1fr!important;direction:ltr!important}' +
    '#live-shape-picker .shape-10{grid-template-columns:repeat(4,1fr)!important;grid-template-rows:2fr 1fr 1fr /* live162-ten-half */!important;direction:ltr!important}' +
    '#live-shape-picker .shape-10 i:nth-child(-n+2){grid-column:span 2!important}' +
    '#live-preview-grid{position:relative!important;gap:0!important}' +
    '#live-preview-grid>span{position:absolute!important;box-sizing:border-box!important;margin:0!important}' +
    'body[data-live-shape="2"] #live-stage #live-push-frame{left:0!important;top:0!important;width:50%!important;height:100%!important}' +
    'body[data-live-shape="2"] #live-stage #live-push-frame[data-seat164="guest"] /* live164-seat-order */{left:50%!important;top:0!important;width:50%!important;height:100%!important}' +
    'body[data-live-shape="3"] #live-stage #live-push-frame{left:0!important;top:0!important;width:50%!important;height:100%!important}' +
    'body[data-live-shape="1"] #live-stage #live-push-frame{left:0!important;top:0!important;width:100%!important;height:100%!important}' +
    'body[data-live-shape="11"] #live-stage #live-push-frame{left:0!important;top:0!important;width:100%!important;height:100%!important}' + /* live178-tv-single live179-tv-experimental */
    'body[data-live-shape="3"] #live-stage #live-push-frame[data-seat164="guest"] /* live164-seat-order */{left:50%!important;top:0!important;width:50%!important;height:50%!important}' +
    'body[data-live-shape="10"] #live-stage #live-push-frame{left:0!important;top:0!important;width:50%!important;height:50%!important} /* live162-ten-half */' +
    'body[data-live-shape="10"] #live-stage #live-push-frame[data-seat164="guest"] /* live164-seat-order */{left:50%!important;top:0!important;width:50%!important;height:50%!important}' +
    'body:has(#live-stage) .live-invite-btn,body:has(#live-stage) .live-mic-btn,body:has(#live-stage) button[aria-label="دعوة الأعضاء"],body:has(#live-stage) #live88-cam-btn,#live-layout-arrow,#live-layout-menu,#live-controls{display:none!important}' +
    '#live-chat-log p{background:transparent!important;color:#fff!important}' +
    'body.live127-on .sahati-menu-wrap,body.live127-on #sahati-inline-menu,body.live127-on .topbar,body.live127-on header,body.live127-on .site-header,body.live127-on #invite-conn-status{display:none!important}' +
    'body.live127-on main{padding:0!important;margin:0!important}body.live127-on .sahati{margin:0!important;padding:0!important;border-radius:0!important;position:relative!important;top:0!important}body.live127-on #live-panel,body.live127-on #live-room{margin:0!important;padding:0!important;gap:0!important}body.live127-on main{gap:0!important;align-items:flex-start!important;overflow:visible!important;height:auto!important}' +
    'body.live127-on #live-room{display:flex!important;flex-direction:column!important;height:100dvh!important;max-height:100dvh!important;overflow:hidden!important;box-sizing:border-box!important}' +
    'body.live127-on #live127-topbar,body.live127-on #live127-members{flex:none!important}' +
    'body.live127-open #live127-members{max-height:20dvh!important;overflow-y:auto!important}' +
    'body.live127-on:not([data-live-mode="audio"]) #live-stage{flex:none!important;width:min(98vw,560px)!important;aspect-ratio:1/1!important}' + /* live160-stage-16x9 */
    'body.live127-open:not([data-live-mode="audio"]) #live-stage{width:min(98vw,560px,74.7dvh)!important;aspect-ratio:1/1!important}' +
    'body.live127-on[data-live-shape="11"]:not([data-live-mode="audio"]) #live-stage{width:min(98vw,520px,62dvh)!important;aspect-ratio:4/5!important}' + /* live178-tv-single */
    'body.live127-open[data-live-shape="11"]:not([data-live-mode="audio"]) #live-stage{width:min(98vw,520px,62dvh)!important;aspect-ratio:4/5!important}' +
    'body.live127-on #live-under124{flex:1 1 auto!important;min-height:0!important;display:flex!important;flex-direction:column!important;width:100%!important;max-width:560px!important;margin:0 auto!important;padding:0 6px 6px!important;box-sizing:border-box!important}' +
    'body.live127-on #live-chat-log{flex:1 1 auto!important;height:auto!important;min-height:44px!important;max-height:none!important}' +
    'body.live127-on #live-chat-row124{flex:none!important}' +
    '#live127-topbar{display:flex;position:relative;z-index:50;pointer-events:auto!important;align-items:center;gap:.45rem;width:100%;box-sizing:border-box;background:#06281c;border:0;border-bottom:3px solid #1e6b4a;color:#fff;padding:.35rem .6rem;cursor:pointer;font:inherit;text-align:right}' +
    '#live127-topbar .live127-face{width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid #d4af37;flex:0 0 auto;display:flex;align-items:center;justify-content:center;background:#14532d;font-weight:900}' +
    '#live127-topbar .live127-face{border-color:#22c55e;box-shadow:0 0 0 2px rgba(34,197,94,.55)}' + /* live145: أونلاين أخضر */
    '#live127-topbar .live127-face.live127-offline{border-color:#ff2a1a;box-shadow:0 0 0 2px rgba(255,42,26,.55)}' + /* live145: أحمر أوفلاين فقط */
    '#live127-topbar .live127-arrow{margin-inline-start:auto;font-size:1.2rem;transition:transform .2s}' +
    'body.live127-open #live127-topbar .live127-arrow{transform:rotate(180deg)}' +
    '#live127-members{display:none;position:relative;z-index:50;pointer-events:auto;background:#0a1f16;color:#fff;padding:.5rem .7rem;box-sizing:border-box}' +
    'body.live127-open #live127-members{display:block}' +
    '#live127-members .live127-row{display:flex;align-items:center;gap:.6rem;padding:.3rem 0}' +
    '#live127-members .live127-face{border-color:#22c55e!important}#live127-members .live127-face.live127-offline{border-color:#ff2a1a!important}#live127-members .live127-face{width:38px;height:38px;border-radius:50%;object-fit:cover;border:2px solid #d4af37;flex:0 0 auto;display:flex;align-items:center;justify-content:center;background:#14532d;font-weight:900}' +
    '#live-preview-exit{display:block;width:100%;margin:0 0 .7rem;padding:.85rem;border:3px solid #c9a227;border-radius:12px;background:#14532d;color:#fff;font-size:1.15rem;font-weight:900;cursor:pointer;position:sticky;top:8px;z-index:6;box-shadow:0 4px 18px rgba(0,0,0,.45)}';
  (document.head || document.documentElement).appendChild(st);

  function shape() {
    var s = document.body.dataset.liveShape || '';
    try {
      if (sessionStorage.getItem('liveGuestStarted') === '1') {
        var chosen = localStorage.getItem('liveChosenShape') || '4';
        if (chosen === 'solo') chosen = '1';
        if (LAYOUTS123[chosen] || AUDIO_DIMS[chosen]) { if (document.body.dataset.liveShape !== chosen) document.body.dataset.liveShape = chosen; /* live236-no-fullscreen-lock: كتابة نفس القيمة تولّد تغييراً يوقظ المراقبين بحلقة تقفل الصفحة */ return chosen; }
      }
    } catch (e) {}
    if (s === 'solo' && !audioMode()) s = '1';
    var ok = audioMode() ? !!AUDIO_DIMS[s] : !!LAYOUTS123[s];
    if (!ok) {
      try { s = localStorage.getItem('liveChosenShape') || '4'; } catch (e) { s = '4'; }
      if (s === 'solo' && !audioMode()) s = '1';
      ok = audioMode() ? !!AUDIO_DIMS[s] : !!LAYOUTS123[s];
      if (!ok) s = '4'; /* شكل مرئي قديم محفوظ (duo/9/16) يعود للرباعية */
    }
    if (document.body.dataset.liveShape !== s) document.body.dataset.liveShape = s; /* live236-no-fullscreen-lock: لا كتابة بنفس القيمة أبداً */
    return s;
  }
  function spotLayout184(total){if(parseInt(document.body.dataset.liveShape||'',10)>=20)return null; /* live236-no-fullscreen-lock: قراءة فقط، لا كتابة توقظ المراقب */ /* live232-fullscreen-host */ var spot=window.__live184Spot;if(spot==null||spot<0||spot>=total||total<4)return null;var rem=total-1,rows=Math.ceil(rem/2),aspect=rows<=2?1.6:16/15,spotH=rows<=2?100:200/3,remH=100/rows,seats=[],others=[],i;for(i=0;i<total;i++)if(i!==spot)others.push(i);seats[spot]=[0,(100-spotH)/2,50,spotH];others.forEach(function(seatIdx,idx){var row=Math.floor(idx/2),col=idx%2,x=50+col*25;if(rem%2===1&&idx===rem-1)x=62.5;seats[seatIdx]=[x,row*remH,25,remH];});return{aspect:aspect,seats:seats};} /* live184-spotlight-half: المكبّر نصف الشاشة والباقون بالنصف الثاني، وكل مقعد 4/5 فلا تتغير مقاييس الصورة */
  window.__live184SpotLayout=spotLayout184;window.__live235Seats=seats123; /* live235-no-dark-rectangle */
  function seats123(s) {
    if (String(s)==='12') { var W195=(window.__live195Stage&&window.__live195Stage.width)||Math.min(window.innerWidth*0.98,560),H195=(window.__live195Stage&&window.__live195Stage.height)||Math.max(1,window.innerHeight/2-54),h195=Math.min(100,(W195/2/0.8)/H195*100),t195=(100-h195)/2; return [[0,t195,50,h195],[50,t195,50,h195]]; } /* live195-main-shape-everywhere: محمد 23:24-23:25 الشاشة الرئيسية نفس المقاسات تنحط قدامها تانية وتالتة ورابعة، شكل ما يتغير من قرنة لقرنة */
    if (LAYOUTS123[s]) { var sp184=isExperimental179(s)?spotLayout184(LAYOUTS123[s].length):null; return sp184?sp184.seats:LAYOUTS123[s]; }
    var d = AUDIO_DIMS[s] || AUDIO_DIMS['4'], cols = d[0], rows = d[1], total = d[2], out = [];
    for (var i = 0; i < total; i++) out.push([(i % cols) * 100 / cols, Math.floor(i / cols) * 100 / rows, 100 / cols, 100 / rows]);
    return out; /* شبكة الصوتي المخفية خلف الدوائر كما كانت */
  }
  function occupiedNow123() {
    var guests = Math.max((window.__sahatiStageGuests || '').split(',').filter(Boolean).length,(window.__remote164Listing || []).length); /* live232-fullscreen-host: الجالسون فعلاً */
    var isGuest = false;
    try { isGuest = sessionStorage.getItem('liveGuestStarted') === '1'; } catch (e) {}
    return guests + 1 + (isGuest && !guests ? 1 : 0);
  }
  function hostingFull123() {
    return occupiedNow123() >= (parseInt(shape(),10)>=20?10:(isExperimental179()?7:MAX_HOSTING123)); /* live232-fullscreen-host: عشرة كلياتن بملء الشاشة فقط */ /* live184-guest-count: ماكسيموم ستة مستضافين مع المضيف */
  }
  function myId() { try { return localStorage.getItem('sahatiMemberId') || ''; } catch (e) { return ''; } }
  function myName() { try { return localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || ''; } catch (e) { return ''; } }
  function audioMode() { var m = window.__liveMode || window.liveMode || document.body.dataset.liveMode; return m === 'audio'; } /* وضع النافذة هو الحقيقة: dataset قديم/من دعوة كان يقلب مقاعد المرئي دوائر */

  /* live123: زر واضح للخروج من المعاينة يعيد صفحة اختيار الشكل
     وزرّي البث الأحمر المرئي والأخضر الصوتي كما طلب محمد. */
  function ensurePreviewExit() {
    var pv = document.getElementById('live-preview');
    var picker = document.getElementById('live-shape-picker');
    if (!pv || !picker) return;
    var previewBtn = picker.querySelector('button[data-preview]');
    var row = document.getElementById('live-preview-row124');
    if (!row) {
      row = document.createElement('div');
      row.id = 'live-preview-row124';
      row.style.cssText = 'display:flex;gap:.5rem;width:100%;margin:.6rem 0;box-sizing:border-box';
      if (previewBtn && previewBtn.parentNode === picker) picker.insertBefore(row, previewBtn);
      else picker.appendChild(row);
    }
    var b = document.getElementById('live-preview-exit');
    if (!b) {
      b = document.createElement('button');
      b.type = 'button'; b.id = 'live-preview-exit';
    }
    if (b.textContent !== 'الخروج من معاينة الصفحة') b.textContent = 'الخروج من معاينة الصفحة';
    /* موضع محمد حرفياً: صف واحد، «معاينة صفحة البث» على اليمين
       و«الخروج من معاينة الصفحة» على يسارها، كلاهما كامل دون تمرير. */
    if (previewBtn && previewBtn.parentNode !== row) row.appendChild(previewBtn);
    if (b.parentNode !== row) row.appendChild(b);
    [previewBtn, b].forEach(function (x) {
      if (!x) return;
      x.style.cssText = 'flex:1 1 0;min-width:0;margin:0;padding:.85rem .4rem;border:3px solid #c9a227;' +
        'border-radius:12px;background:#14532d;color:#fff;font:inherit;font-size:1.05rem;font-weight:900;cursor:pointer;box-sizing:border-box';
    });
    if (!b.dataset.bound124) {
      b.dataset.bound124 = '1';
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        pv.classList.remove('open');
        pv.style.display = 'none';
        picker.scrollIntoView({ block: 'start' });
      });
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button[data-shape]') : null;
    if (b) {
      var s = b.getAttribute('data-shape');
      if (LAYOUTS123[s] || AUDIO_DIMS[s]) {
        if (VISUAL_SHAPES123.indexOf(s) > -1 || s === '20') window.__live188GuestChosen = true; /* live232-fullscreen-host */ /* live188-solo-default: اختيار ضيف صريح في هذه الدخلة فقط */
        document.body.dataset.liveShape = s;
        try { localStorage.setItem('liveChosenShape', s); } catch (err) {}
        setTimeout(ensure, 60);
      }
    }
    var t = e.target && e.target.closest ? e.target.closest('button') : null;
    var txt = t ? (t.textContent || '') : '';
    if (/بث مباشر مرئي/.test(txt)) document.body.dataset.liveMode = 'visual';
    if (/بث مباشر صوتي|غرفة صوتية/.test(txt)) document.body.dataset.liveMode = 'audio'; /* live283-live-rule */
  }, true);


  /* live126 ملاحظات إيهاب عبر سلام */
  function liveRole126() {
    if (window.__live126Role) return window.__live126Role;
    try { if (sessionStorage.getItem('liveGuestStarted') === '1') return 'guest'; } catch (e) {}
    return '';
  }
  function plusTap126() {
    if (hostingFull123()) { toast(parseInt(shape(),10)>=20?'اكتمل عدد المستضافين: تسعة ضيوف هو الحد الأقصى بوضع ملء الشاشة، فلا دعوة جديدة':(isExperimental179()?'اكتمل عدد المستضافين: ستة ضيوف هو الحد الأقصى، فلا دعوة جديدة':'اكتملت الاستضافة: عشرة أشخاص مع المضيف هو الحد الأقصى، فلا دعوة جديدة'), false) /* live232-fullscreen-host */; return; }
    var role = liveRole126();
    if (role === 'host' || !role) {
      if (window.liveInvite && window.liveInvite.openPanel) { window.liveInvite.openPanel(); return; }
      toast('منتقي الأعضاء غير جاهز بعد — انتظر لحظة وحاول مجدداً', false); return;
    }
    if (role === 'guest') { toast('أنت على المسرح أصلاً', true); return; }
    /* مشاهد/مستمع: طلب صعود حقيقي يصل المضيف في الشات مع زر قبول */
    var fromId = (window.liveInvite && window.liveInvite.myId) ? window.liveInvite.myId() : myId();
    var m = { t: 'rise126', id: 'rise126-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      from: myName() || 'مشاهد', fromId: fromId || '', ts: Date.now() };
    fetch(FB.replace(/\/presence$/, '/messages') + '/' + encodeURIComponent(m.id) + '.json',
      { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(m) })
      .then(function (r) { if (!r.ok) throw new Error('http' + r.status);
        toast('✋ أُرسل طلب الصعود إلى المضيف — بانتظار قبوله', true); })
      .catch(function () { toast('تعذّر إرسال طلب الصعود — حاول مجدداً', false); });
  }
  window.__live126PlusTap = plusTap126;
  /* سطوع طبيعي: لا فلتر 1.3 يغسل الوجه؛ منزلق اختياري محفوظ على الجهاز */
  function applyBrightness126(v) {
    v = Math.min(1.15, Math.max(0.4, v || 1));
    document.documentElement.style.setProperty('--live126-brightness', String(v));
    window.__live126Brightness = v;
    try { localStorage.setItem('live126Brightness', String(v)); } catch (e) {}
    return v;
  }
  try { applyBrightness126(parseFloat(localStorage.getItem('live126Brightness') || '1') || 1); } catch (e) { applyBrightness126(1); }
  function ensureBrightness126() {
    var tools = document.getElementById('live-preview124-tools');
    if (!tools || document.getElementById('live126-brightness')) return;
    var wrap = document.createElement('div');
    wrap.id = 'live126-brightness';
    wrap.style.cssText = 'flex-basis:100%;display:flex;align-items:center;gap:.5rem;justify-content:center;margin-top:.6rem;color:#fff;font-weight:800';
    var lab = document.createElement('label'); lab.textContent = 'سطوع الصورة'; lab.htmlFor = 'live126-brightness-range';
    var range = document.createElement('input');
    range.type = 'range'; range.id = 'live126-brightness-range';
    range.min = '40'; range.max = '115'; range.step = '5';
    range.value = String(Math.round((window.__live126Brightness || 1) * 100));
    range.setAttribute('aria-label', 'سطوع الصورة');
    range.addEventListener('input', function () { applyBrightness126(parseInt(range.value, 10) / 100); if (window.__live142SendBrightness) window.__live142SendBrightness(window.__live126Brightness); });
    var reset = document.createElement('button');
    reset.type = 'button'; reset.id = 'live126-brightness-reset'; reset.textContent = 'إعادة ضبط السطوع';
    reset.style.cssText = 'background:#14532d;color:#fff;border:1px solid #d4af37;border-radius:999px;padding:.35rem .8rem;font:inherit;font-weight:800;cursor:pointer';
    reset.addEventListener('click', function () { range.value = '100'; applyBrightness126(1); if (window.__live142SendBrightness) window.__live142SendBrightness(1); });
    wrap.appendChild(lab); wrap.appendChild(range); wrap.appendChild(reset);
    tools.appendChild(wrap);
  }
  /* live130: نقطة خضراء واحدة فقط لحضور كل مشارك في مقعده، بلا نقطة
     حمراء (قرار محمد يحكم)، والمقعد الفارغ بلا أي نقطة. */
  window.__live126SetCamDot = function () {};
  function greenDots130(stage, seats, occupied) {
    var olds = document.querySelectorAll('#live126-red-dots,#live130-dots');
    for (var oi = 0; oi < olds.length; oi++) olds[oi].remove();
    if (audioMode()) return;
    var layer = document.createElement('div');
    layer.id = 'live130-dots';
    layer.style.cssText = 'position:absolute;inset:0;z-index:11;pointer-events:none;direction:ltr';
    var n = Math.min(seats.length, occupied + 1);
    for (var i = 0; i < n; i++) {
      var g = document.createElement('span');
      g.className = 'live127-presence-dot';
      g.dataset.seat = String(i);
      g.setAttribute('role', 'img');
      g.setAttribute('aria-label', 'موجود على المسرح');
      g.title = 'موجود على المسرح';
      g.style.cssText = 'position:absolute;left:calc(' + seats[i][0] + '% + 8px);top:calc(' + seats[i][1] + '% + 8px);' +
        'width:12px;height:12px;border-radius:50%;background:#22c55e;box-shadow:0 0 8px 2px rgba(34,197,94,.8);border:1px solid rgba(255,255,255,.8);box-sizing:border-box';
      layer.appendChild(g);
    }
    stage.appendChild(layer);
  }
  /* live127: أثناء البث يختفي شريط القائمة/الصورة، وتصعد الشاشة السوداء
     لأعلى عند الخط الأخضر فيكبر الشات تحت. مكانه شريط صغير بصور دائرية
     للمتصلين/من هم في بث، صورة محمد الدائرية هي المعلَم، ومنطقة الشريط
     كلها (صورته والسهم وأي جزء منه) كبسة واحدة للفتح/الإغلاق دون قطع البث. */
  function face127(id, label, inLive, offline145) {
    var src = '';
    if (id === 'mohammed-fadi-alhaffar') src = 'mohammed-fadi-alhaffar.jpg';
    else if (audioPhotoById[id]) src = audioPhotoById[id];
    if (id === myId()) { try { src = localStorage.getItem('sahatiPhoto') || src; } catch (e) {} }
    var el;
    if (src) { el = document.createElement('img'); el.src = src; el.alt = label; }
    else { el = document.createElement('span'); el.textContent = (label || '؟').trim().charAt(0); }
    el.className = 'live127-face' + (inLive ? ' live127-inlive' : '') + (offline145 ? ' live127-offline' : ''); /* live145 */
    el.dataset.memberId = id;
    el.title = label + (offline145 ? ' — غير متصل' : (inLive ? ' — في بث' : ' — متصل'));
    return el;
  }
  function topBar127(stage) {
    document.body.classList.add('live127-on');
    loadAudioPhotos();
    var bar = document.getElementById('live127-topbar');
    var panel = document.getElementById('live127-members');
    if (!bar) {
      bar = document.createElement('button');
      bar.type = 'button'; bar.id = 'live127-topbar';
      bar.setAttribute('aria-label', 'المتصلون ومن هم في بث — كبسة للفتح أو الإغلاق');
      bar.addEventListener('click', function () {
        document.body.classList.toggle('live127-open');
        bar.setAttribute('aria-expanded', document.body.classList.contains('live127-open') ? 'true' : 'false');
      });
      panel = document.createElement('div');
      panel.id = 'live127-members';
      panel.setAttribute('aria-label', 'الأعضاء المتصلون ومن هم في بث');
      try { window.scrollTo(0, 0); } catch (e) {}
    }
    if (stage.parentNode && bar.parentNode !== stage.parentNode) {
      stage.parentNode.insertBefore(bar, stage);
      stage.parentNode.insertBefore(panel, stage);
    }
    var online = [];
    try { online = (window.liveInvite && window.liveInvite.onlineIds) ? window.liveInvite.onlineIds() : []; } catch (e) {}
    var stageGuests = (window.__sahatiStageGuests || '').split(',').filter(Boolean);
    var inLive = ['mohammed-fadi-alhaffar'].concat(stageGuests);
    var ids = [];
    /* صورة محمد الدائرية المعلَم أولاً دائماً، ثم من هم في بث، ثم المتصلون */
    ['mohammed-fadi-alhaffar'].concat(inLive, online, [myId()]).forEach(function (id) {
      if (id && ids.indexOf(id) < 0) ids.push(id);
    });
    var sig = ids.join(',') + '|' + inLive.join(',') + '|' + online.join(',') + '|' + audioPhotoVersion; /* live145 */
    if (bar.dataset.sig127 === sig) return;
    bar.dataset.sig127 = sig;
    bar.innerHTML = '';
    ids.slice(0, 8).forEach(function (id) {
      var label = (window.liveInvite && window.liveInvite.labelFor) ? window.liveInvite.labelFor(id) : id;
      bar.appendChild(face127(id, label, inLive.indexOf(id) > -1, inLive.indexOf(id) < 0 && online.indexOf(id) < 0 && id !== myId())); /* live145 */
    });
    var arrow = document.createElement('span');
    arrow.className = 'live127-arrow'; arrow.textContent = '▾'; arrow.setAttribute('aria-hidden', 'true');
    bar.appendChild(arrow);
    panel.innerHTML = '';
    ids.forEach(function (id) {
      var label = /^guest_/.test(id) ? 'ضيف' : ((window.liveInvite && window.liveInvite.labelFor) ? window.liveInvite.labelFor(id) : id);
      /* live158-natural-tv: لا شريط زوم ولا أزرار زوم نهائياً */
    });
  }
  function setCss(el, css) { if (el.dataset.fixCss !== css) { el.dataset.fixCss = css; el.style.cssText = css; } }
  var lastEnsureSig = '';
  function ensure() {
    window.__ensure124 = (window.__ensure124 || 0) + 1;
    var stage = document.getElementById('live-stage');
    var grid = document.getElementById('live-grid');
    if (!stage || !grid || stage.getBoundingClientRect().width < 80) return;
    var frameSig = '';
    stage.querySelectorAll('iframe').forEach(function (f) { frameSig += (f.getAttribute('src') || '') + ';'; });
    var stageGuests120 = (window.__sahatiStageGuests || '').split(',').filter(Boolean);
    var isGuest120 = false;
    try { isGuest120 = window.__live126Role ? window.__live126Role==='guest' : sessionStorage.getItem('liveGuestStarted') === '1'; } catch (e) {} /* live170-member-host-plus */
    var remoteOcc169=0;stage.querySelectorAll('video[data-remote164]').forEach(function(v){if((+v.dataset.seat169||0)>=1&&v.videoWidth>16)remoteOcc169++;}); /* live169-remote-retry */
    var occupied120 = Math.max(stageGuests120.length,remoteOcc169) + (isGuest120 ? 1 : 0);
    if (!grid.__fixId124) grid.__fixId124 = 'g' + Math.random().toString(36).slice(2, 8);
    var remoteSig169='';stage.querySelectorAll('video[data-remote164]').forEach(function(v){remoteSig169+=v.dataset.remote164+':'+(v.dataset.seat169||'')+':'+(v.videoWidth>0?1:0)+';';}); /* live169-remote-retry */
    var ensureSig = grid.__fixId124 + '|' + remoteSig169 + '|' + shape() + '|' + (audioMode() ? 'a' : 'v') + '|' + occupied120 + '|' + Math.round(stage.getBoundingClientRect().width) + '|' + audioPhotoVersion + '|' + frameSig + '|' +
      (document.getElementById('live88-cam-btn') ? 'b' : '') + '|' +
      (document.getElementById('live-fix-host') ? 'h' : '') + '|spot' + (window.__live184Spot==null?-1:window.__live184Spot) + + '|' + (document.getElementById('live-audio-grid') ? 'ag' : '') + '|' + JSON.stringify(window.__live181SeatFlags||{}) + '|' + (window.__live162Source?window.__live162Source.w+'x'+window.__live162Source.h:'')+'|194:'+window.innerHeight+'x'+Math.round(stage.getBoundingClientRect().top); /* live181-channel-flag-bars live194-two-half-screen */
    if (ensureSig === lastEnsureSig) return;
    lastEnsureSig = ensureSig;
    var s = shape(), seats = seats123(s), total = seats.length;
    if(!document.body.classList.contains('live191-full'))stage.style.setProperty('aspect-ratio', isExperimental179(s)?experimentalAspect179(s):'1/1', 'important'); /* live194-fullscreen-solo-only: ملء الشاشة لا ينازعه ضبط العرض الدوري */ /* live160-stage-16x9 live178-tv-single live179-tv-experimental */ if(isExperimental179(s)&&!document.body.classList.contains('live191-full'))stage.style.setProperty('width','min(98vw,560px)','important');
    /* live194-two-half-screen: محمد 22:59 — نبلش من محفوظة live190، هاي لشخصين تنزل مساحتها لعند نص الشاشة والأيقونات ينزلوا لتحتها بعد نص الشاشة. الشكل الثنائي وحده؛ بقية الأشكال كما هي تماماً. */
    if(s==='12'&&!audioMode()&&!document.body.classList.contains('live191-full')){var r194=stage.getBoundingClientRect(),t194=Math.round(window.innerHeight/2-r194.top);if(t194>r194.width/1.6){stage.style.setProperty('height',t194+'px','important');stage.style.setProperty('aspect-ratio','auto','important');window.__live194Stage={top:Math.round(r194.top),height:t194,bottom:Math.round(r194.top)+t194,half:Math.round(window.innerHeight/2)};window.__live195Stage={width:Math.round(r194.width),height:t194}; /* live195-main-shape-everywhere */}else stage.style.removeProperty('height');}
    else if(!document.body.classList.contains('live191-full'))stage.style.removeProperty('height');
    if (!stage.dataset.fixStyled) { stage.dataset.fixStyled = '1'; stage.style.cssText += ';position:relative!important;direction:ltr!important;width:min(100%,560px)!important;aspect-ratio:1/1!important;height:auto!important;margin:0 auto!important;background:#101613!important;overflow:hidden!important;border-radius:14px!important;'; }
    var sig = s + '|' + (audioMode() ? 'a' : 'v') + '|spot' + (window.__live184Spot==null?-1:window.__live184Spot) + '|195:' + seats.map(function(x){return x.map(function(n){return Math.round(n*10);}).join(',');}).join(';'); /* live184-spotlight-half live195-main-shape-everywhere */
    if (grid.dataset.fixGridSig !== sig) { grid.dataset.fixGridSig = sig; grid.style.cssText += ';position:absolute!important;inset:0!important;width:100%!important;height:100%!important;aspect-ratio:auto!important;display:block!important;direction:ltr!important;z-index:8!important;background:transparent!important;'; /* live170-member-host-plus live160-stage-16x9: شبكة المقاعد تملأ المسرح لا مربعاً قديماً */ }
    if (grid.dataset.fixSig !== sig) {
      grid.dataset.fixSig = sig;
      grid.innerHTML = '';
      for (var i = 0; i < total; i++) {
        if (i === 0) {
          var host = document.createElement('div');
          host.id = 'live-fix-host';
          host.style.cssText = 'position:absolute;left:' + seats[0][0] + '%;top:' + seats[0][1] + '%;width:' + seats[0][2] + '%;height:' + seats[0][3] + '%;box-sizing:border-box;overflow:hidden;background:transparent;';
          var nm = document.createElement('span');
          nm.textContent = 'المضيف';
          nm.style.cssText = 'position:absolute;left:6px;bottom:6px;z-index:3;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:2px 8px;border-radius:99px;direction:rtl;pointer-events:none;';
          host.appendChild(nm);
          grid.appendChild(host);
        } else {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'live-fix-plus';
          btn.textContent = '+';
          btn.setAttribute('aria-label', 'دعوة عضو أونلاين للمقعد ' + i);
          btn.style.cssText = 'position:absolute;left:' + seats[i][0] + '%;top:' + seats[i][1] + '%;width:' + seats[i][2] + '%;height:' + seats[i][3] + '%;box-sizing:border-box;border:2px dashed #22c55e;color:#22c55e;font-size:34px;font-weight:300;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;background:#000;border-radius:10px;';
          btn.addEventListener('click', function (ev) {
            ev.preventDefault(); ev.stopPropagation(); plusTap126();
          });
          grid.appendChild(btn);
        }
      }
    }
    /* + فقط في المقاعد الفارغة: المقعد المشغول بضيف (أو بصاحب الشاشة
       نفسه إن كان ضيفاً في المقعد الثاني) يفقد العلامة والإطار والخلفية
       فلا شيء فوق الوجه، ويعود + فوراً إن فرغ المقعد. */
    grid.querySelectorAll('.live-fix-plus').forEach(function (btn, idx) {
      var rv169=stage.querySelector('video[data-seat169="'+(idx+1)+'"]'); var occupied = (isGuest120 && idx===0) || !!(rv169&&rv169.videoWidth>16); /* live170-member-host-plus: الزائد يبقى في كل مقعد فارغ لأي مضيف */ /* live169-remote-retry: الزائد لا يختفي قبل صورة */
      btn.textContent = occupied ? '' : '+';
      btn.style.background = occupied ? 'transparent' : '#000';
      btn.style.borderColor = occupied ? 'transparent' : '#22c55e';
      btn.style.color = occupied ? 'transparent' : '#22c55e';
      btn.style.pointerEvents = occupied ? 'none' : '';
      btn.setAttribute('aria-hidden', occupied ? 'true' : 'false');
      if (occupied) btn.tabIndex = -1; else btn.removeAttribute('tabindex');
    });
    var hostCell = document.getElementById('live-fix-host');
    var frames = stage.querySelectorAll('iframe');
    for (var j = 0; j < frames.length; j++) {
      var f = frames[j], src = f.getAttribute('src') || '';
      if (/[?&]push=/.test(src)) {
        /* لا ننقل إطار الدفع أبداً (النقل يعيد تحميله ويقتل الكاميرا)؛
           يبقى مرسوماً شبه مخفي، والصورة الظاهرة تأتي من المشهد بمقاعده. */
        f.allow = 'camera *; microphone *; autoplay; fullscreen; display-capture';
        var isGuest = false;
        try { isGuest = sessionStorage.getItem('liveGuestStarted') === '1'; } catch (e) {}
        if (!audioMode()) {
          /* صاحب الشاشة في مقعده بالهندسة الدقيقة: المضيف أولاً،
             والضيف الأول ثانياً، من إطار دفعه مباشرة ظاهراً تماماً. */
          var seat = seats[isGuest && seats.length > 1 ? 1 : 0];
          setCss(f,'position:absolute;left:' + seat[0] + '%;top:' + seat[1] + '%;width:' + seat[2] + '%;height:' + seat[3] + '%;border:0;z-index:' + (parseInt(s,10)>=20?(isGuest?7:3):9) + ';background:#000;opacity:1;pointer-events:auto;'); /* live232-fullscreen-host */
        } else {
          setCss(f,'position:absolute;inset:0;width:100%;height:100%;border:0;z-index:0;background:transparent;opacity:0.01;pointer-events:none;');
          f.style.setProperty('opacity', '0.01', 'important'); /* طبقة sahati تفرض opacity:1!important على إطارات المسرح فكان إطار الدفع الأسود يغطي الدوائر */
          f.style.setProperty('z-index', '0', 'important');
        }
        if (!audioMode()) f.style.setProperty('opacity', '1', 'important');
      } else if (/scene/.test(src)) {
        setCss(f,'position:absolute;inset:0;width:100%;height:100%;border:0;z-index:1;background:transparent;opacity:' + (audioMode() ? '0' : '1') + ';pointer-events:none;'); f.style.setProperty('opacity', audioMode() ? '0' : '1', 'important'); /* صوتي: لا مشهد فيديو مربع خلف الدوائر، وطبقة sahati تفرض opacity:1!important على الإطارات */
      } else {
        setCss(f,'position:absolute;width:1px;height:1px;opacity:0;border:0;pointer-events:none;');
      }
    }
    var hp = document.getElementById('live-host-photo');
    if (hp && hostCell && hp.parentNode !== hostCell) hostCell.insertBefore(hp, hostCell.firstChild);
    if (hp) hp.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;display:none;'; /* live121: صورة المضيف الصوتية مدوّرة داخل دائرته في طبقة الدوائر، لا مربع خلفها */
    var stale=document.getElementById('live-parent-preview'); if(stale)stale.remove();
    document.querySelectorAll('#live-under124 .live-invite-btn,#live-under124 .live-mic-btn').forEach(function (x) { x.remove(); }); /* live124: لا أيقونات محقونة تحت البث */
    grid.style.visibility = audioMode() ? 'hidden' : '';
    audioOverlay(stage, s, occupied120, isGuest120);
    greenDots130(stage, seats, occupied120);
    ensureExperimental179(stage,s,occupied120,isGuest120); /* live179-tv-experimental: «تجربة» وزائد دعوة تحت الشاشة */
    topBar127(stage);
    ensureBrightness126();
    camButton(stage);
  }



  /* live181-channel-flag-bars: شريطا شاشة التجربة عند محمد 15:13-15:16 —
     فوق أخضر من لون الموقع مكتوب بالذهبي «قناة المنهج الكوني القرآني»
     عند الجميع، وتحت أبيض نصفين: العلم مرسوماً و«القناة الأولى» مع صفة
     البلد المختار. المضيف وحده يختار علمه وعلم ضيفه لأنه يعرف دولته،
     ويصل اختياره إلى الضيف برسالة flags181. مقاييس الصورة لا تُلمس. */
  var DEMONYM181={KURD:'الكردية',SY:'السورية',IL:'الإسرائيلية',DZ:'الجزائرية',IT:'الإيطالية',US:'الأمريكية',SA:'السعودية',AE:'الإماراتية',GB:'البريطانية',KR:'الكورية الجنوبية',KP:'الكورية الشمالية',ZA:'الجنوب أفريقية',BA:'البوسنية',MK:'المقدونية',ME:'المونتينيغرية',PS:'الفلسطينية',AF:'الأفغانية',AM:'الأرمنية',AT:'النمساوية',KZ:'الكازاخية',UZ:'الأوزبكية',TM:'التركمانية',TJ:'الطاجيكية',KG:'القيرغيزية',PE:'البيروفية',KM:'القمرية',EU:'الأوروبية',XK:'الكوسوفية',VA:'الفاتيكانية',TW:'التايوانية',HK:'الهونغ كونغية',MO:'الماكاوية',PR:'البورتوريكية',GL:'الغرينلاندية',FO:'الفاروية',SJ:'السفالباردية',AQ:'القطبية الجنوبية'};
  function countryName181(code){if(code==='KURD')return 'كردستان';try{return new Intl.DisplayNames(['ar'],{type:'region'}).of(code)||code;}catch(e){return code;}}
  function demonym181(code){
    code=String(code||'SY').toUpperCase();
    if(DEMONYM181[code])return DEMONYM181[code];
    var n=countryName181(code).replace(/^جمهورية\s+/,'').replace(/^مملكة\s+/,'');
    if(/ية$/.test(n))return n.indexOf('ال')===0?n:'ال'+n;
    if(/يا$/.test(n))n=n.slice(0,-2)+'ية';
    else if(/ة$/.test(n))n=n.slice(0,-1)+'ية';
    else if(/ا$/.test(n))n=n.slice(0,-1)+'ية';
    else if(/ي$/.test(n))n=n+'ة';
    else n=n+'ية';
    return n.indexOf('ال')===0?n:'ال'+n;
  }
  function flagEmoji181(code){if(String(code).toUpperCase()==='KURD')return '☀️';return String(code||'SY').toUpperCase().replace(/./g,function(c){return String.fromCodePoint(127397+c.charCodeAt(0));});}
  function seatFlags181(){
    if(window.__live181SeatFlags)return window.__live181SeatFlags;
    try{var f=JSON.parse(localStorage.getItem('live181SeatFlags')||'{}');window.__live181SeatFlags=f&&typeof f==='object'?f:{};}
    catch(e){window.__live181SeatFlags={};}
    return window.__live181SeatFlags;
  }
  function flagForSeat181(i){return seatFlags181()[i]||seatFlags181()[String(i)]||'SY';}
  function drawFlagHalf181(ctx,x,y,w,h,code){ /* live187-bars-equal-flag-inside: محمد 18:42 العلم أصغر من الخط، داخل المستطيل لا ملزوق بأطرافه */
    var padX=Math.round(w*0.14),padY=Math.round(h*0.17),fw=w-padX*2,fh=h-padY*2;
    if(String(code).toUpperCase()==='KURD'){ /* live187-flags-wanted-only: العلم الكردي مرسوماً أحمر أبيض أخضر وشمس صفراء */
      ctx.save();ctx.beginPath();ctx.rect(x+padX,y+padY,fw,fh);ctx.clip();
      ctx.fillStyle='#ed2024';ctx.fillRect(x+padX,y+padY,fw,fh/3);
      ctx.fillStyle='#fff';ctx.fillRect(x+padX,y+padY+fh/3,fw,fh/3);
      ctx.fillStyle='#278e43';ctx.fillRect(x+padX,y+padY+fh*2/3,fw,fh/3);
      ctx.fillStyle='#fdb813';ctx.beginPath();ctx.arc(x+w/2,y+h/2,fh*0.21,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#fdb813';ctx.lineWidth=Math.max(2,fh*0.045);
      for(var ri=0;ri<21;ri++){var ra=ri*Math.PI*2/21;ctx.beginPath();ctx.moveTo(x+w/2+Math.cos(ra)*fh*0.23,y+h/2+Math.sin(ra)*fh*0.23);ctx.lineTo(x+w/2+Math.cos(ra)*fh*0.34,y+h/2+Math.sin(ra)*fh*0.34);ctx.stroke();}
      ctx.restore();return {x:x+padX,y:y+padY,w:fw,h:fh,padX:padX,padY:padY};}
    ctx.save();ctx.beginPath();ctx.rect(x+padX,y+padY,fw,fh);ctx.clip();
    ctx.font=Math.round(fh*1.55)+'px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';
    var em=flagEmoji181(code),tw=ctx.measureText(em).width||fh;
    ctx.translate(x+w/2,y+h/2);ctx.scale(fw/Math.max(tw,1),1);
    ctx.fillText(em,0,fh*0.06);ctx.restore();
    return {x:x+padX,y:y+padY,w:fw,h:fh,padX:padX,padY:padY};
  }
  function drawBottomBar181(ctx,W,y0,botH,code){
    ctx.fillStyle='#14915e';ctx.fillRect(0,y0,W,botH); /* live181: خلفية الشريطين خضراء فاتحة كلون الترويسة، لا بيضاء ولا غامقة */
    ctx.fillStyle='#c9a227';ctx.fillRect(0,y0,W,3);
    var flag187=drawFlagHalf181(ctx,0,y0,W/2,botH,code); /* live187-bars-equal-flag-inside */
    ctx.fillStyle='#ffe9a8';ctx.textAlign='center';ctx.textBaseline='middle';
    var label='القناة '+demonym181(code) /* live189-channel-label: محمد 19:33 كلمة «الأولى» تُلغى بالمرة — القناة الليبية، القناة الأمريكية، القناة الإسرائيلية */,fs=Math.min(botH*0.52,W/13);
    ctx.font='900 '+fs+'px Arial, sans-serif';
    while(ctx.measureText(label).width>W*0.46&&fs>10){fs*=0.92;ctx.font='900 '+fs+'px Arial, sans-serif';}
    ctx.fillText(label,W*0.75,y0+botH/2+1);
    return flag187;
  }
  function drawBars181(ctx,W,H,dy,dh,code){
    /* live189-picture-down-no-black: محمد 19:31 — خط أسود فوق الشريط
       الأخضر السفلي؛ الصورة تُنزَّل ضمن الإطار نفسه بلا لعب بالزوم
       حتى تلتصق بالشريط السفلي فيزول الفراغ. ارتفاع الشريطين يبقى
       كما كان قبل التنزيل تماماً (من موضع الصورة القديم)، فلا يكبر
       الشريط العلوي ولا يتغير مقاس الصورة. */
    var dyOld189=Math.max(0,(H-dh)*0.32);
    var topH=Math.min(Math.round(H*0.22),Math.max(Math.round(dyOld189),72)); /* live195-main-shape-everywhere */
    var botH=topH; /* live187-bars-equal-flag-inside: محمد 18:42 الشريطان الأخضران قد بعض بتصغير اللي تحت، اللي فوق ممتاز لا يُكبَّر */
    ctx.fillStyle='#14915e';ctx.fillRect(0,0,W,topH);
    ctx.fillStyle='#c9a227';ctx.fillRect(0,topH-3,W,3);
    ctx.fillStyle='#ffe9a8';ctx.textAlign='center';ctx.textBaseline='middle';
    var fs=Math.min(topH*0.62,W/10);
    ctx.font='900 '+fs+'px Arial, sans-serif';
    while(ctx.measureText('قناة المنهج الكوني القرآني').width>W*0.94&&fs>10){fs*=0.92;ctx.font='900 '+fs+'px Arial, sans-serif';}
    ctx.fillText('قناة المنهج الكوني القرآني',W/2,topH/2+1);
    var flagBox187=drawBottomBar181(ctx,W,H-botH,botH,code);
    return {topH:topH,botH:botH,flag:code,flagBox:flagBox187,label:'القناة '+demonym181(code),picDy:Math.round(dy),picDh:Math.round(dh),blackBelow189:Math.max(0,Math.round((H-botH)-(dy+dh))),blackAbove190:Math.max(0,Math.round(dy-topH)),blackBelow190:Math.max(0,Math.round((H-botH)-(dy+dh)))}; /* live187-bars-equal-flag-inside live189-picture-down-no-black live190-picture-centered */
  }

  window.__live181DrawBars=drawBars181;
  window.__live181DrawBottomBar=drawBottomBar181;
  window.__live181Demonym=demonym181;
  var FLAG_CODES181='DZ BH KM DJ EG IQ JO KW LB LY MR MA OM PS QA SA SO SD SY TN AE YE IL KURD US CA AD AL AT BY BE BA BG HR CY CZ DK EE FI FR DE GR HU IS IE IT XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH UA GB VA EU AX FO GI GG IM JE SJ'.split(' '); /* live187-flags-wanted-only: محمد 18:47-18:48 الأعلام التي يريدها فقط: الوطن العربي كله وإسرائيل والعلم الكردي وأميركا وكندا وكل أوروبا والاتحاد الأوروبي ومنها أوكرانيا وروسيا، والباقي شيلوها، وإذا احتجنا علماً بالمستقبل نضيفه */
  var flagSeat181=0;
  function growExperimental181(){ /* live232-fullscreen-host: الدعوة من داخل ملء الشاشة تكبّر عمود الضيوف مقعداً حتى تسعة، والمضيف ما بيصغر */
    var s232=parseInt(shape(),10);
    if(s232>=20&&s232<29&&occupiedNow123()>=seats123(shape()).length&&window.__live181ApplyShape){window.__live181ApplyShape(String(s232+1));return;}
    /* live185-two-guests-stay-three: محمد اختار ضيفين فطلع الثلاثي بمقاييسه، وكبسة الزائد كانت تكبّره رباعياً ولو المقعدان فارغين؛ الزائد يدعو إلى المقعد الفارغ ولا يكبّر الشكل إلا إن امتلأت المقاعد كلها */
    var s=shape();if(!isExperimental179(s))return;
    var seats=typeof s==='number'?s:seats123(s).length;
    if(occupiedNow123()<seats)return; /* live185-two-guests-stay-three: مقعد فارغ موجود، فلا نموّ */
    var want=Math.min(7,seats+1); /* live184-guest-count: حتى ستة مستضافين */
    if(want>seats&&window.__live181ApplyShape)window.__live181ApplyShape(String(10+want));
  }
  function barsOverlay181(stage,s,isGuest){
    /* لوحة صاحب الشاشة معروضة معكوسة أفقياً (يمينه يمين) بينما المرسل
       للضيوف صحيح الاتجاه؛ هذه الطبقة فوق مقعده وحده تعيد الشريطين
       مقروءين عنده كما يراهما الضيف. */
    var seats=seats123(s),idx=isGuest&&seats.length>1?1:0,seat=seats[idx];
    var ov=document.getElementById('live181-bars-overlay');
    if(!ov){ov=document.createElement('div');ov.id='live181-bars-overlay';
      ov.innerHTML='<div id="live181-bars-top">قناة المنهج الكوني القرآني</div><canvas id="live181-bars-bottom"></canvas>';
      stage.appendChild(ov);}
    if(ov.parentNode!==stage)stage.appendChild(ov);
    var src=window.__live162Source,bars=src&&src.bars181;
    var topPct=bars?bars.topH/src.canvasH*100:6,botPct=bars?bars.botH/src.canvasH*100:6; /* live187-bars-equal-flag-inside */
    var code=flagForSeat181(idx);
    /* live235-no-mirrored-bars: محمد 06:05-06:06 CET كتابة القناة
       مزدوجة واحدة معكوسة وواحدة صحيحة والعلم وراء العلم؛ الشريطان
       مرسومان في لوحة الكاميرا المعكوسة مرآةً وطبقة الشريط فوقها
       بهندسة المقعد لا هندسة الإطار فلا تغطيهما. الطبقة الآن فوق
       إطار الكاميرا حرفياً وبمقاسه فتغطي المعكوس كاملاً ويبقى
       الصحيح وحده، والمرسل للضيوف كما هو. */
    var pf235=document.getElementById('live-push-frame');
    var sr235=stage.getBoundingClientRect();
    var geo235=seat;
    if(pf235&&sr235.width>0){var pr235=pf235.getBoundingClientRect();
      geo235=[(pr235.x-sr235.x)/sr235.width*100,(pr235.y-sr235.y)/sr235.height*100,
        pr235.width/sr235.width*100,pr235.height/sr235.height*100];}
    var sig=s+'|'+idx+'|'+code+'|'+topPct.toFixed(2)+'|'+botPct.toFixed(2)+'|'+Math.round(sr235.width)+'|'+geo235.map(function(v){return v.toFixed(1);}).join(',');
    if(ov.dataset.sig181===sig)return;ov.dataset.sig181=sig; /* live235-no-observer-loop: كتابة الأسلوب قبل فحص التوقيع كانت تشغّل المراقب بحلقة */
    ov.style.cssText='position:absolute;left:'+geo235[0]+'%;top:'+geo235[1]+'%;width:'+geo235[2]+'%;height:'+geo235[3]+'%;z-index:11;pointer-events:none;overflow:hidden';
    var seatW=stage.getBoundingClientRect().width*geo235[2]/100; /* live235-no-mirrored-bars */
    var top=ov.querySelector('#live181-bars-top'),bot=ov.querySelector('#live181-bars-bottom');
    top.style.cssText='position:absolute;left:0;top:0;width:100%;height:'+topPct+'%;background:#14915e;color:#ffe9a8;border-bottom:2px solid #c9a227;display:flex;align-items:center;justify-content:center;font-weight:900;white-space:nowrap;overflow:hidden;direction:rtl;font-size:'+Math.max(9,seatW*0.052)+'px';
    bot.style.cssText='position:absolute;left:0;bottom:0;width:100%;height:'+botPct+'%;display:block';
    bot.width=960;bot.height=bars?bars.botH:72; /* live187-bars-equal-flag-inside */
    drawBottomBar181(bot.getContext('2d'),960,0,bot.height,code);
  }
  function flagPanel181(row,s){ /* live181: زر العلم في المعاينة/الإعدادات فقط، لا يظهر في البث المباشر؛ كبسته تظهر القائمة وبعد الاختيار تختفي */
    var panel=document.getElementById('live181-flag-panel');
    if(panel&&panel.style.display!=='none'){panel.style.display='none';return;}
    if(!panel){panel=document.createElement('div');panel.id='live181-flag-panel';}
    if(row.parentNode&&panel.parentNode!==row.parentNode)row.parentNode.insertBefore(panel,row.nextSibling);
    var seats=seats123(s).length;
    if(flagSeat181>=seats)flagSeat181=0;
    panel.style.cssText='width:min(98vw,560px);margin:.4rem auto 0;box-sizing:border-box;background:#06281c;border:2px solid #c9a227;border-radius:14px;padding:.6rem;color:#fff;direction:rtl';
    panel.innerHTML='';
    var head=document.createElement('div');head.textContent='المضيف يختار علم كل مقعد';
    head.style.cssText='font-weight:900;color:#e8c766;text-align:center;margin-bottom:.45rem';panel.appendChild(head);
    var tabs=document.createElement('div');tabs.style.cssText='display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center;margin-bottom:.5rem';
    for(var i=0;i<seats;i++)(function(i){
      var b=document.createElement('button');b.type='button';b.dataset.flagSeat181=String(i);
      b.textContent=(i===0?'مقعدي':'الضيف '+i)+' '+flagEmoji181(flagForSeat181(i));
      b.style.cssText='padding:.4rem .7rem;border-radius:999px;border:2px solid #c9a227;font:inherit;font-weight:900;cursor:pointer;background:'+(i===flagSeat181?'#c9a227':'#0b6e4f')+';color:'+(i===flagSeat181?'#06281c':'#fff');
      b.addEventListener('click',function(){flagSeat181=i;panel.style.display='none';flagPanel181(row,s);});
      tabs.appendChild(b);
    })(i);
    panel.appendChild(tabs);
    var search=document.createElement('input');search.type='search';search.id='live181-flag-search';
    search.placeholder='ابحث عن بلد…';search.style.cssText='width:100%;box-sizing:border-box;padding:.55rem;border-radius:10px;border:2px solid #c9a227;font:inherit;margin-bottom:.5rem';
    panel.appendChild(search);
    var list=document.createElement('div');list.id='live181-flag-list';
    list.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:.3rem;max-height:42vh;overflow-y:auto';
    FLAG_CODES181.forEach(function(code){
      var name=countryName181(code);
      var b=document.createElement('button');b.type='button';b.dataset.flagCode181=code;
      b.textContent=flagEmoji181(code)+' '+name;
      b.style.cssText='padding:.45rem .5rem;border-radius:10px;border:1px solid rgba(201,162,39,.6);font:inherit;font-weight:700;cursor:pointer;text-align:right;background:'+(flagForSeat181(flagSeat181)===code?'#c9a227':'#0a1f16')+';color:'+(flagForSeat181(flagSeat181)===code?'#06281c':'#fff');
      b.addEventListener('click',function(){
        if(window.__live181SetSeatFlag)window.__live181SetSeatFlag(flagSeat181,code);
        else{var f=seatFlags181();f[flagSeat181]=code;window.__live181SeatFlags=f;try{localStorage.setItem('live181SeatFlags',JSON.stringify(f));}catch(e){}}
        panel.style.display='none';lastEnsureSig='';ensure();
      });
      list.appendChild(b);
    });
    panel.appendChild(list);
    search.addEventListener('input',function(){
      var q=search.value.trim();
      list.querySelectorAll('button').forEach(function(b){b.style.display=!q||b.textContent.indexOf(q)>-1?'':'none';});
    });
    panel.style.display='block';
  }
  window.__live181OpenFlagPanel=flagPanel181;
  function ensureExperimental179(stage,s,occupied,isGuest){
    /* live210-no-experimental-row: محمد 26 كانون الأول 06:24 الشكل صار رئيسي
       الموقع ما عاد تجربة؛ الدويرة اللي عليها زائد وكلمة «تجربة» انشالت،
       والأيقونتان تحت الصندوق ارتفعوا ولزقوا فيه وتحت صار مكان أكبر للشات.
       الدعوة تبقى من زائد المقعد الفارغ نفسه. الشريطان الأخضران باقيان. */
    var old=document.getElementById('live179-experimental-row');
    if(old)old.remove();
    if(!isExperimental179(s)||audioMode()||parseInt(s,10)>=20){var ov0=document.getElementById('live181-bars-overlay');if(ov0)ov0.remove();var fp0=document.getElementById('live181-flag-panel');if(fp0)fp0.style.display='none';return;} /* live233-true-fullscreen: لا شريط قناة ولا أشرطة خضراء بوضع ملء الشاشة */
    barsOverlay181(stage,s,isGuest); /* live181-channel-flag-bars */
  }
  var vdoStarted = false;
  /* live115: الصفحة الأم لا تفتح الكاميرا أبداً. معاينة live114 نافست إطار
     دفع VDO على كاميرا أندرويد الواحدة فجاءت سوداء/محجوبة. مستهلك واحد فقط:
     إطار الدفع الظاهر في المقعد، وهو معاينة المضيف وبثّه معاً. */
  var camStarted = false;
  function camButton(stage) {
    /* live124: لا شريط «الكاميرا تعمل» الأحمر تحت البث إطلاقاً؛
       الكاميرا تفتح من إطار الدفع نفسه، والإعدادات في المعاينة. */
    var b = document.getElementById('live88-cam-btn');
    if (b) b.remove();
  }
  window.addEventListener('message', function (e) {
    if (!/vdo\.ninja/.test(e.origin || '')) return;
    var s = '';
    try { s = JSON.stringify(e.data); } catch (x) {}
    if (/started|publishing/i.test(s)) { vdoStarted = true;
      var b = document.getElementById('live88-cam-btn');
      if (b) b.remove(); /* live124: لا شريط كاميرا تحت البث */
    }
  });

  var activeInvite = null, activeUntil = 0, lastWrite = 0;
  var origFetch = window.fetch.bind(window);
  window.fetch = function (u, o) {
    try {
      var url = String((u && u.url) || u);
      if (/sahatiLive\/presence\//.test(url) && o && /PUT/i.test(o.method || '') && o.body) {
        var body = null;
        try { body = JSON.parse(o.body); } catch (e) {}
        /* live202-photo-chunks-unthrottled: مقاطع الصورة/المقالات/الحذف
           تمرّ كما هي، لا خنق 900ms ولا ذيل ~183، وإلا ابتُلعت المقاطع
           بردّ نجاح وهمي وما وصلت الصورة أبداً */
        if (body && /^((photo200|art200|del200|id200)\.|[padi]\.[a-z]{2}\.|c\.[a-z0-9]+\.\d+\.\d+\.|x\.[a-z]{2}\.)/ /* live241-like-comment live235-chat-everyone: مقاطع المداخلات تمرّ كما هي */ /* live212-identity-exempt: مقاطع الهوية تمرّ بلا ذيل وإلا تجاوزت 120 ورُفضت */.test(body.id || '')) return origFetch(u, o); /* live211: مقاطع مدمجة تمرّ بلا ذيل ولا خنق */
        if (body && /^invite/.test(body.id || '')) {
          activeInvite = body; activeUntil = (body.ts || Date.now()) + 300000;
        } /* live163: الدعوة في presence/<المضيف> نفسها (المسار المثبت)،
           والنبض يحفظها بختمها الأصلي لا بختم جديد فلا تتكرر كل ثانية.
           كتابة messages للدعوة رُفضت 401 على هاتف محمد 18:35. */
        /* live142: لا إعادة كتابة الدعوة مع نبض الحضور بختم زمني جديد
             كل ثانية؛ كانت تبقي الدعوة «جديدة» للأبد فيصل إيهاب دعوة
             كل ثانية ولو جلس على المسرح. الدعوة تُكتب مرة واحدة فقط. */
        var now = Date.now();
        var isInviteWrite = body && /^invite/.test(body.id || '');
        if (!isInviteWrite && now - lastWrite < 900) {
          return Promise.resolve(new Response(JSON.stringify({ ok: true, throttled: true }), { status: 200, headers: { 'Content-Type': 'application/json' } }));
        }
        lastWrite = now;
        if (body) {
          var clean = { t: body.t || 'presence', id: body.id || ('p' + now.toString(36)), from: body.from || '', fromId: body.fromId || '', ts: now };
          if (/^invite/.test(clean.id)) { clean.t = 'presence'; clean.ts = body.ts || now; }
          else if (activeInvite && now < activeUntil && body.fromId && body.fromId === activeInvite.fromId) {
            activeUntil = now + 300000; /* live172-sticky-invite-bar: ما دام البث مفتوحاً تبقى الدعوة حية والشريط ثابتاً، وإغلاقه يمسحها فوراً */
            clean = { t: 'presence', id: activeInvite.id, from: activeInvite.from || '', fromId: activeInvite.fromId, ts: now };
          }
          /* live182-guest-sees-both-presence: شكل المضيف الحالي وأعلام مقاعده
             في نبض حضوره المثبت، لأن كتابة messages الحقيقية مرفوضة 401
             فلا يصل الضيفَ تكبيرُ الشكل فيبقى بمقعد واحد يرى حاله بس.
             معرّف الدعوة نفسه لا يتغير فلا يتكرر الشريط الأحمر. */
          /* live183-invite-no-401: قواعد Firebase ترفض أي حقل زائد في الحضور
             (shape/flags/chat في live182 ردّت 401 فتعذّرت الدعوة على هاتف
             محمد 16:15؛ فحص مباشر: الحقول الخمسة 200 وأي زائد 401).
             الشكل والأعلام والشات تُرمّز في ذيل المعرّف نفسه ~183.شكل.أعلام.شات
             فتبقى الكتابة بالحقول الخمسة المثبتة وتصل الدعوة بلا تعذّر. */
          try {
            var chat183 = body.chat || ((window.__chat182 && now - (window.__chat182.ts || 0) < 60000) ? window.__chat182 : null);
            var flags183 = window.__live181SeatFlags || {};
            var codes183 = [];
            for (var si183 = 0; si183 < 8; si183++) codes183.push(String(flags183[si183] || flags183[String(si183)] || 'SY').replace(/[^A-Za-z]/g, '') || 'SY');
            var chatEnc183 = '-';
            if (chat183) { try { chatEnc183 = btoa(unescape(encodeURIComponent(JSON.stringify(chat183)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch (e2) {} }
            /* live235-chat-everyone: مداخلة طويلة بذيل المعرّف كانت تتجاوز
               120 حرفاً فتُرفض كتابة الحضور كلها 401؛ المداخلة تصل الآن
               بالمقاطع، والذيل يبقى للقصير فقط حتى لا ينكسر الشكل/الدعوة */
            if (chatEnc183.length > 60) chatEnc183 = '-';
            clean.id = String(clean.id).split('~183.')[0] + '~183.' + (parseInt(shape(), 10) || 4) + '.' + codes183.join('-') + '.' + chatEnc183 + '.' + ((window.__live184Spot==null||window.__live184Spot<0)?0:window.__live184Spot+1) + '.' + (window.__live238Recording?'r1':'r0'); /* live279-record-toggle: حالة تسجيل المضيف بذيل الحضور فيتبعها مؤشر الضيف */
            if (clean.id.length > 118) clean.id = String(clean.id).split('~183.')[0] + '~183.' + (parseInt(shape(), 10) || 4) + '.' + codes183.join('-') + '.-.' + ((window.__live184Spot==null||window.__live184Spot<0)?0:window.__live184Spot+1) + '.' + (window.__live238Recording?'r1':'r0');
          } catch (e) {}
          o = Object.assign({}, o, { headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(clean) });
        }
      }
    } catch (e) {}
    return origFetch(u, o);
  };

  function toast(msg, ok) {
    var t = document.getElementById('live102-toast');
    if (!t) { t = document.createElement('div'); t.id = 'live102-toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.style.cssText = 'position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:2147483647;background:' + (ok ? '#14532d' : '#b91c1c') + ';color:#fff;padding:12px 20px;border-radius:14px;font-weight:900;font-size:16px;text-align:center;max-width:92vw;';
    clearTimeout(t.__h);
    t.__h = setTimeout(function () { t.remove(); }, 6000);
  }

  document.addEventListener('click', function (e) {
    /* live184-close-no-invite: كبسة الإكس الأحمر أو أي مكان باللوحة غير
       زر عضو لا ترسل دعوة؛ محمد كبس الإكس فأُرسلت دعوة إلى «عضو»
       لأن اللوحة نفسها تحمل data-for-id وتلتقط الكبسة بالتقاط capture. */
    if (e.target && e.target.closest && e.target.closest('.live183-panel-close,.live184-panel-close')) { /* live185-red-x-closes: الإكس الأحمر يطفي اللوحة حتماً ولو أُعيد بناؤها، ولا يرسل دعوة */
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      var p185=document.getElementById('live-invite-panel');
      if(p185){p185.style.setProperty('display','none','important');p185.style.setProperty('visibility','hidden','important');p185.style.setProperty('pointer-events','none','important');}
      var ci185=document.getElementById('live-chat-input'); if(ci185)ci185.scrollIntoView({block:'nearest'});
      return;
    }
    var el = e.target && e.target.closest ? e.target.closest('button[data-for-id],button[aria-label^="دعوة "]') : null;
    if (!el || el.id === 'live-invite-panel') return;
    if (hostingFull123()) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      toast(parseInt(shape(),10)>=20?'اكتمل عدد المستضافين: تسعة ضيوف هو الحد الأقصى بوضع ملء الشاشة، فلا دعوة جديدة':(isExperimental179()?'اكتمل عدد المستضافين: ستة ضيوف هو الحد الأقصى، فلا دعوة جديدة':'اكتملت الاستضافة: عشرة أشخاص مع المضيف هو الحد الأقصى، فلا دعوة جديدة'), false) /* live232-fullscreen-host */;
      return;
    }
    var to = el.getAttribute('data-for-id') || '';
    if (!to) {
      var lab = el.getAttribute('aria-label') || '';
      var map = { 'إيهاب': 'ehab', 'ايهاب': 'ehab', 'لين': 'lain', 'أبو مهند': 'abu-mohannad', 'فوزان': 'fawzan', 'Deniz': 'deniz', 'نوف': 'nouf', 'اندماج': 'fusion' };
      for (var k in map) if (lab.indexOf(k) >= 0) { to = map[k]; break; }
    }
    if (!to) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); /* live163: إرسال واحد، لا زر اللوحة ثانية */
    growExperimental181(); /* live232-fullscreen-host */
    var fromId = myId() || 'mohammed-fadi-alhaffar';
    var mode = (audioMode() ? 'audio' : 'visual') + shape();
    /* live143: الدعوة عبر مسار messages لا presence/<المضيف-المدعو>؛
       قواعد Firebase ترفض كتابة حضور بمفتاح لا يساوي صاحبه (401
       «تعذّر إرسال الدعوة»)، وقبل live142 كانت إعادة ختم الدعوة مع
       نبض الحضور داخل مفتاح المضيف نفسه تخفي الرفض. مسار الرسائل
       يقبل الكتابة أصلاً (الشات/السطوع) والمستقبِل يقرأه الآن. */
    var inv = { t: 'invite', id: 'invite.' + to + '.' + (audioMode() ? 'audio' : 'visual') + '.' + shape() + '.' + Date.now().toString(36), toId: to, mode: (audioMode() ? 'audio' : 'visual') + '-' + shape(), shape: parseInt(shape(), 10) || 4, from: myName() || 'محمد فادي الحفار', fromId: fromId, ts: Date.now() };
    activeInvite = inv; activeUntil = Date.now() + 300000;
    var label = el.getAttribute('aria-label') || to;
    fetch(FB + '/' + encodeURIComponent(fromId) + '.json', { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ t: 'presence', id: inv.id, from: inv.from, fromId: fromId, ts: inv.ts }) }) /* live163-presence-invite */
      .then(function (r) {
        if (!r.ok) throw new Error('http' + r.status);
        toast('تم إرسال الدعوة إلى ' + label.replace(/^دعوة\s*/, '') + ' ✓', true);
      })
      .catch(function (err) { toast('تعذّر إرسال الدعوة (' + err.message + ')', false); });
  }, true);

  window.__live163ClearInvite = function () { activeInvite = null; activeUntil = 0; };
  window.__sahatiLive163 = true; /* live163-presence-invite */
  window.__sahatiLive164 = true; /* live164-seat-order */
  window.__sahatiLive182 = true; /* live182-guest-sees-both-presence */
  window.__sahatiLive183 = true; /* live183-invite-no-401 */
  window.__sahatiLive184 = true; /* live184-close-no-invite live184-three-division */
  window.__sahatiLive185 = true; /* live185-two-guests-stay-three live185-red-x-closes */
  function clearInviteOverlays() {
    document.querySelectorAll('#live77-invite-banner,#live99-invite-bar,[id*="invite-banner"]:not(#global-invite-bar)').forEach(function (x) { x.remove(); }); /* شريط المستقبِل العام لا يُمسّ: حذفه كان يخفي الدعوة عن العضو في صفحتي */
    document.querySelectorAll('div').forEach(function (d) {
      if (d.children.length && /يريد مشاركتك|دعوة بث مباشر من/.test(d.textContent || '') && d.querySelector('button') && getComputedStyle(d).position === 'fixed') d.remove();
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button') : null;
    if (b && /قبول|نعم، أشارك/.test(b.textContent || '')) {
      try { sessionStorage.setItem('liveGuestStarted', '1'); } catch (err) {}
      setTimeout(clearInviteOverlays, 400);
      setTimeout(clearInviteOverlays, 1500);
    }
  }, true);

  try {
    if (sessionStorage.getItem('liveGuestAccept') === '1') {
      sessionStorage.removeItem('liveGuestAccept');
      sessionStorage.setItem('liveGuestStarted', '1');
      var tries172 = 0;
      var startGuest172 = function () {
        document.body.dataset.sahatiView = 'live';
        if (document.getElementById('live-stage')) { clearInviteOverlays(); return; }
        if (window.startLive && !window.__live172GuestStarted) { window.__live172GuestStarted = true; window.startLive('guest', sessionStorage.getItem('liveGuestMode') || 'visual', true); }
        clearInviteOverlays();
        if (++tries172 < 20 && !document.getElementById('live-stage')) setTimeout(startGuest172, 700); /* live172-sticky-invite-bar: القبول من أي صفحة يدخل تلقائياً ولو تأخر تحميل صفحتي */
      };
      setTimeout(startGuest172, 700);
    }
  } catch (e) {}


  /* live123: منتقي الأشكال — مرئياً التقسيمات الخمس وحدها (1،2،3،4،10)،
     وصوتياً أشكال الدوائر كما كانت في live121 تماماً (solo،2،4،duo،9،16)
     فلا يتغير الصوتي. المعاينة بهندسة المقاعد نفسها خلية بخلية. */
  var SHAPE_LABELS123 = {
    '1': 'شخص واحد: صورته على الشاشة كلها',
    '2': 'شخصان: يتقاسمان الشاشة مناصفة، المضيف يساراً والضيف يميناً',
    '3': 'ثلاثة: المضيف نصف الشاشة والضيفان نصفها الآخر بالتساوي',
    '4': 'أربعة: يتقاسمون الشاشة بالتساوي',
    '10': 'عشرة: اثنان في ثلاثة الأرباع العلوية مناصفة وثمانية تحتهما في الربع بالتساوي',
    '11': '📺 تجربة: شاشة تلفزيون بمقعد واحد، وتكبر مع الضيوف حتى ثمانية', /* live178-tv-single live179-tv-experimental */
    '12': 'تجربة: مقعدان', '13': 'تجربة: ثلاثة مقاعد', '14': 'تجربة: أربعة مقاعد',
    '15': 'تجربة: خمسة مقاعد', '16': 'تجربة: ستة مقاعد', '17': 'تجربة: سبعة مقاعد', '18': 'تجربة: ثمانية مقاعد، الحد الأقصى',
    'solo': 'بث صوتي أحادي: دائرة واحدة',
    'duo': 'بث صوتي: عشر دوائر متساوية',
    '9': 'بث صوتي: تسع دوائر متساوية',
    '16': 'بث صوتي: ست عشرة دائرة متساوية'
  };
  function fixSoloPreview() {
    var cur = document.body.dataset.liveShape;
    if (cur === 'solo') cur = '1';
    var picker = document.getElementById('live-shape-picker');
    if (picker) picker.querySelectorAll('[data-shape]').forEach(function (x) {
      x.setAttribute('aria-pressed', x.dataset.shape === cur ? 'true' : 'false');
    });
    if (!LAYOUTS123[cur]) return;
    var g = document.getElementById('live-preview-grid');
    if (!g) return;
    g.style.display = 'block';
    g.style.position = 'relative';
    g.style.aspectRatio = isExperimental179(cur) ? experimentalAspect179(cur) : '1/1'; /* live178-tv-single live179-tv-experimental */
    g.innerHTML = LAYOUTS123[cur].map(function (seat, i) {
      return '<span' + (i === 0 ? ' class="pv-spot"' : '') +
        ' style="position:absolute;left:' + seat[0] + '%;top:' + seat[1] +
        '%;width:' + seat[2] + '%;height:' + seat[3] + '%">' +
        (i === 0 ? 'المضيف' : '+') + '</span>';
    }).join('');
  }
  function ensureSoloButton() {
    var picker = document.getElementById('live-shape-picker');
    if (!picker) return;
    /* الصوتي حالة واحدة (عشرة دوائر متساوية) ولا معاينة له: في وضع
       الصوت تختفي أزرار الأشكال وصف المعاينة/الخروج من المنتقي. */
    var audio124 = audioMode();
    if (audio124 && document.body.dataset.liveShape !== '10') document.body.dataset.liveShape = '10';
    picker.querySelectorAll('button[data-shape]').forEach(function (x) {
      x.style.display = audio124 ? 'none' : '';
    });
    var prow = document.getElementById('live-preview-row124');
    if (prow) prow.style.display = audio124 ? 'none' : 'flex';
    var pv124 = document.getElementById('live-preview');
    if (audio124 && pv124) { pv124.classList.remove('open'); pv124.style.display = 'none'; }
    var ph = picker.querySelector('h2');
    if (ph) { ph.style.display = audio124 ? 'none' : ''; if (!audio124 && ph.textContent !== 'عدد المستضافين') ph.textContent = 'عدد المستضافين'; /* live184: بلا كتابة متكررة تشعل MutationObserver */ } /* live184-guest-count */
    var want = audioMode() ? AUDIO_SHAPES121 : ['12','13','14','15','16','20']; /* live232-fullscreen-host: وضع ملء الشاشة مكان ستة ضيوف بنفس الموضع والترتيب والأيقونات ما تتغير */
    var have = Array.prototype.map.call(picker.querySelectorAll('button[data-shape]'),
      function (b) { return b.dataset.shape; });
    if (have.join(',') !== want.join(',')) {
      picker.querySelectorAll('button[data-shape]').forEach(function (b) { b.remove(); });
      var anchor = document.getElementById('live-preview-row124') || picker.querySelector('button[data-preview]') || picker.querySelector('br');
      want.forEach(function (sh) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('data-shape', sh);
        var label = GUEST_LABELS184[sh] || SHAPE_LABELS123[sh] || sh; /* live184-guest-count */
        if (audioMode() && sh === '2') label = 'بث صوتي: دائرتان متساويتان';
        if (audioMode() && sh === '4') label = 'بث صوتي: أربع دوائر متساوية';
        b.setAttribute('aria-label', label);
        b.title = label;
        var n = LAYOUTS123[sh] ? LAYOUTS123[sh].length : AUDIO_DIMS[sh][2];
        var cells = '';
        for (var i = 0; i < n; i++) cells += '<i></i>';
        b.innerHTML = GUEST_LABELS184[sh] ? '<span aria-hidden="true">' + GUEST_LABELS184[sh] + '</span>' : '<span class="shape-grid shape-' + sh + '" aria-hidden="true">' + cells + '</span>'; /* live184-guest-count */
        if (GUEST_LABELS184[sh]) b.style.cssText = 'width:100%!important;max-width:100%!important;height:52px!important;min-width:0!important;box-sizing:border-box!important;border-radius:999px!important;padding:.4rem .25rem!important;font:inherit;font-weight:900;font-size:1rem;line-height:1.25;cursor:pointer'; /* live186-picker-inside-gold: محمد 18:18 الأيقونات خارجة برات الخط الذهبي، خليهم دايقين وكلهم جوات الخط */
        if (anchor) picker.insertBefore(b, anchor); else picker.appendChild(b);
      });
    }
    var cur = document.body.dataset.liveShape;
    if (cur === 'solo' && !audioMode()) cur = '1';
    picker.querySelectorAll('button[data-shape]').forEach(function (x) {
      x.setAttribute('aria-pressed', x.dataset.shape === cur ? 'true' : 'false');
    });
    /* live179-tv-experimental: كلمة «تجربة» تحت أيقونتها حتى لا يخربط محمد بينها وبين غيرها */
    var cap179=document.getElementById('live179-picker-label');
    if(cap179)cap179.remove(); /* live184-guest-count: لا أيقونة تجربة منفصلة؛ المنتقي كله عدد المستضافين */
    if(!audio124){picker.style.setProperty('grid-template-columns','repeat(3,minmax(0,1fr))','important');picker.style.setProperty('column-gap','.45rem','important');picker.style.setProperty('box-sizing','border-box','important');picker.style.setProperty('max-width','100%','important'); /* live186-picker-inside-gold */
      var prow179=document.getElementById('live-preview-row124');if(prow179)prow179.style.setProperty('grid-row','auto','important');
      var pv179=document.getElementById('live-preview');if(pv179)pv179.style.setProperty('grid-row','auto','important');
      var sched184=document.getElementById('live-sched134-box');if(sched184){sched184.style.setProperty('grid-column','1/-1','important');sched184.style.setProperty('grid-row','auto','important');}
      var cur184=document.body.dataset.liveShape;
      /* live188-solo-default: محمد 19:05 — عند الدخول كل الضيوف مطفيين،
         والمفعّل أوتوماتيكياً البث الفردي (شكل 11) بلا أيقونة جديدة وبلا
         تغيير شكل الشاشة؛ كبس بث مباشر يطلع لوحده. اختيار ضيف صريح
         في هذه الدخلة يبقى، والخروج من صفحة البث أو إنهاؤه يعيد الفردي
         للدخلة التالية. الضيف المقبول بدعوة لا يُمسّ شكله. */
      var stage188=document.getElementById('live-stage');
      var broadcasting188=!!(stage188&&stage188.getBoundingClientRect().width>=80);
      var guest188=false;try{guest188=sessionStorage.getItem('liveGuestStarted')==='1';}catch(e){}
      var pickerVisible188=picker.getBoundingClientRect().height>0&&getComputedStyle(picker).display!=='none'&&getComputedStyle(picker).visibility!=='hidden';
      if(broadcasting188){window.__live188WasBroadcasting=true;}
      else if(!guest188){
        if(!pickerVisible188){window.__live188GuestChosen=false;window.__live188WasBroadcasting=false;}
        else{
          if(window.__live188WasBroadcasting){window.__live188GuestChosen=false;window.__live188WasBroadcasting=false;}
          if(!window.__live188GuestChosen){
            if(cur184!=='11'){document.body.dataset.liveShape='11';try{localStorage.setItem('liveChosenShape','11');}catch(e){}}
            picker.querySelectorAll('button[data-shape]').forEach(function(x){x.setAttribute('aria-pressed','false');});
          }else if(VISUAL_SHAPES123.indexOf(cur184)<0&&cur184!=='20'){ /* live232-fullscreen-host */
            document.body.dataset.liveShape='11';try{localStorage.setItem('liveChosenShape','11');}catch(e){}
            picker.querySelectorAll('button[data-shape]').forEach(function(x){x.setAttribute('aria-pressed','false');});
          }
        }
      }
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button[data-shape],button[data-preview]') : null;
    if (b) setTimeout(fixSoloPreview, 90);
  }, true);
  /* live184-spotlight-half: محمد 16:42 — ستة أشخاص موجودون ويكبس على
     صورة واحد وهو على البث فتصير نصف الشاشة له والباقون بالنصف الثاني.
     كبسة ثانية على المكبّر ترجع التقسيم، وكبسة على غيره تنقل التكبير. */
  document.addEventListener('click', function (e) {
    var stage184 = document.getElementById('live-stage');
    if (!stage184 || !e.target || !stage184.contains(e.target)) return;
    if (e.target.closest && e.target.closest('button,a,input,select,textarea,#live127-topbar')) return;
    var s184 = shape(); if (!isExperimental179(s184) || audioMode()) return;
    var seats184 = seats123(s184); if (seats184.length < 4) return;
    var r184 = stage184.getBoundingClientRect(); if (!r184.width) return;
    var x184 = (e.clientX - r184.x) / r184.width * 100, y184 = (e.clientY - r184.y) / r184.height * 100;
    var hit184 = -1;
    seats184.forEach(function (seat, i) { if (x184 >= seat[0] && x184 <= seat[0] + seat[2] && y184 >= seat[1] && y184 <= seat[1] + seat[3]) hit184 = i; });
    if (hit184 < 0) return;
    var isGuest184 = false; try { isGuest184 = window.__live126Role ? window.__live126Role === 'guest' : sessionStorage.getItem('liveGuestStarted') === '1'; } catch (err) {}
    var occupied184 = hit184 === 0 || (isGuest184 && hit184 === 1) || !!stage184.querySelector('video[data-seat169="' + hit184 + '"]');
    var rv184 = stage184.querySelector('video[data-seat169="' + hit184 + '"]');
    if (rv184 && !(rv184.videoWidth > 16)) occupied184 = false;
    if (!occupied184) return;
    e.preventDefault(); e.stopPropagation();
    window.__live184Spot = (window.__live184Spot === hit184) ? -1 : hit184;
    lastEnsureSig = ''; ensure();
    toast(window.__live184Spot >= 0 ? 'كبّرت صورته لنصف الشاشة — كبسة ثانية عليها ترجع التقسيم' : 'رجع تقسيم الشاشة كما كان', true);
  }, true);

  new MutationObserver(function () { ensureSoloButton(); ensurePreviewExit(); ensure(); }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(function () {
    ensureSoloButton();
    ensure();
    ensureBrightness126();
    var stg127 = document.getElementById('live-stage'); if (stg127 && stg127.getBoundingClientRect().width >= 80) topBar127(stg127);
    /* تثبيت الأحمر فوق وتحت: طبقات قديمة تخفي الزر/شريط الدعوة وتظهرهما
       بالتناوب فيومضان ويهتزان. نعيد فرض الحالة الصحيحة كل مرة بلا إعادة رسم. */
    var stg0 = document.getElementById('live-stage');
    if (stg0 && stg0.getBoundingClientRect().width >= 80) {
      /* live126: شريط الدعوة يبقى حتى داخل المسرح */
      var cb = document.getElementById('live88-cam-btn');
      if (cb) cb.remove(); /* live124: لا شريط كاميرا تحت البث */
      var pf = stg0.querySelector('iframe[src*="push="]');
      if (pf && !audioMode() && parseFloat(getComputedStyle(pf).opacity) < 0.9) {
        delete pf.dataset.fixCss; lastEnsureSig = ''; ensure();
      }
    }
    var stg = document.getElementById('live-stage');
    if (stg && stg.getBoundingClientRect().width >= 80) { camButton(stg);  }
    try {
      if (sessionStorage.getItem('liveGuestStarted') === '1' && document.getElementById('live-stage')) clearInviteOverlays();
    } catch (e) {}
  }, 700);
  ensureSoloButton();
  ensure();
})();

/* live134: بث مباشر مجدول __sahatiLive134
   الأيقونة الخامسة (العشرة) أقصى اليسار تحت الأربعة، وصندوق أخضر
   «بث مباشر مجدول» بنفس مقاييس الصندوق الأسود تحته وفوقه.
   الدعوة تحمل بياناتها في رابطها (عنوان/ضيوف/وقت/توقيت) فتعمل على
   أي جهاز، والصورة تُحفظ في Firebase messages إن قبلتها القواعد
   وتُجلب في صفحة الدعوة scheduled.html مع عدّاد تنازلي. */
(function () {
  'use strict';
  if (window.__sahatiLive134) return;
  window.__sahatiLive134 = true;
  var FB134 = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/messages';
  var imgData134 = '';

  var st = document.createElement('style');
  st.textContent =
    '#live-shape-picker{display:grid!important;grid-template-columns:repeat(4,1fr);justify-items:center;align-items:center;row-gap:.35rem}' +
    '#live-shape-picker>h2{grid-column:1/-1}' +
    '#live-shape-picker>br{display:none!important}' +
    '#live-shape-picker button[data-shape="10"]{grid-column:4}' +
    '#live-shape-picker button[data-shape="11"]{grid-column:1;grid-row:4}' + /* live178-tv-single: التجريبية في صفها قبل المعاينة */
    '#live-shape-picker #live-preview-row124{grid-row:5}' +
    '#live-shape-picker #live-preview{grid-row:6}' +
    '#live-shape-picker #live-preview-row124{grid-column:1/-1;width:100%}' +
    '#live-shape-picker #live-preview{grid-column:1/-1;width:100%}' +
    '#live-sched134-box{flex:1 1 100%;width:100%;background:linear-gradient(180deg,#0b6b3a,#064e2a);border:3px solid #c9a227;border-radius:24px;padding:20px 14px;margin:16px auto;max-width:600px;box-sizing:border-box;color:#fff;text-align:center}' +
    'body:has(#live-stage) #live-sched134-box{display:none!important}' +
    '#live-sched134-open{width:100%;background:transparent;border:0;color:#fff;font:inherit;font-size:1.5rem;font-weight:900;cursor:pointer;padding:.4rem}' +
    '#live-sched134-form{display:none;text-align:right;margin-top:.6rem}' +
    '#live-sched134-form.open{display:block}' +
    '#live-sched134-form label{display:block;font-weight:800;margin:.7rem 0 .25rem;color:#f7f1da}' +
    '#live-sched134-form input,#live-sched134-form select{width:100%;box-sizing:border-box;padding:.75rem;border-radius:12px;border:1px solid #c9a227;background:#fff;color:#111;font:inherit;font-size:1.1rem}' +
    '#live-sched134-save{width:100%;margin-top:1rem;padding:1rem;border:0;border-radius:999px;background:#c9a227;color:#17351f;font:inherit;font-size:1.25rem;font-weight:900;cursor:pointer}' +
    '.sched134-card{background:#06281c;border:2px solid #c9a227;border-radius:16px;padding:.8rem;margin-top:1rem;text-align:center}' +
    '.sched134-card img{max-width:100%;border-radius:12px;display:block;margin:0 auto .6rem}' +
    '.sched134-card h3{margin:.2rem 0;color:#e8c766;font-size:1.4rem}' +
    '.sched134-share{display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center;margin-top:.7rem}' +
    '.sched134-share a,.sched134-share button{flex:1 1 30%;padding:.7rem .3rem;border-radius:999px;border:0;font:inherit;font-weight:900;cursor:pointer;text-decoration:none;color:#fff;background:#14532d;box-sizing:border-box}' +
    '.sched138-cancel{width:100%;margin-top:.7rem;padding:.8rem;border-radius:999px;border:2px solid #e05252;font:inherit;font-weight:900;cursor:pointer;color:#fff;background:#7a1f1f;box-sizing:border-box}' +
    '.sched138-cancel.armed{background:#b91c1c;border-color:#fff}' +
    '.sched138-note{display:none;margin-top:.5rem;color:#f7f1da;font-weight:800}' +
    '.sched138-note.show{display:block}';
  (document.head || document.documentElement).appendChild(st);

  function esc134(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function b64u134(s) {
    return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  /* تاريخ+ساعة في منطقة زمنية -> لحظة مطلقة */
  function tzEpoch134(dateStr, timeStr, tz) {
    var p = dateStr.split('-').map(Number), t = timeStr.split(':').map(Number);
    var guess = Date.UTC(p[0], p[1] - 1, p[2], t[0], t[1] || 0);
    for (var i = 0; i < 3; i++) {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour12: false,
        year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
        .formatToParts(new Date(guess));
      var o = {}; parts.forEach(function (x) { o[x.type] = +x.value; });
      var seen = Date.UTC(o.year, o.month - 1, o.day, o.hour % 24, o.minute, o.second);
      var diff = Date.UTC(p[0], p[1] - 1, p[2], t[0], t[1] || 0) - seen;
      if (!diff) break;
      guess += diff;
    }
    return guess;
  }
  window.__sched134TzEpoch = tzEpoch134;

  /* live136: رابط قصير — بلا JSON ولا تكرار: عنوان/ضيوف/دقائق base36/
     رقم التوقيت/رمز الصورة، وصفحة قصيرة s.html (أو sa/sy/si بصورة
     جاهزة في بطاقة المشاركة نفسها). الروابط القديمة الطويلة تبقى عاملة
     في scheduled.html. صورة مرفوعة من الجهاز لا تصل بطاقة الزاحف على
     استضافة ثابتة وFirebase يرفض حفظها (401)، فتُشارك كملف صورة. */
  var TZ136 = ['Africa/Cairo', 'Asia/Riyadh', 'Asia/Damascus', 'Europe/Rome',
    'Europe/Berlin', 'Asia/Kuala_Lumpur', 'UTC'];
  var IMG136 = { a: 'images/angel-og.jpg', y: 'images/ayat-allah.jpg',
    i: 'images/ism-allah.jpg', m: 'mohammed-fadi-alhaffar.jpg' };
  function inviteLink134(inv) {
    var code = inv.imgCode || (inv.img ? 'u' : 'm');
    var page = (code === 'a' || code === 'y' || code === 'i') ? 's' + code + '.html' : 's.html';
    var parts = [inv.title, inv.guests || '', Math.round(inv.start / 60000).toString(36),
      String(Math.max(0, TZ136.indexOf(inv.tz))), code];
    if (inv.host && inv.host !== 'محمد فادي الحفار') parts.push(inv.host);
    return location.origin + location.pathname.replace(/[^/]*$/, '') + page +
      '#2' + b64u134(parts.join('\u001f'));
  }
  window.__sahatiLive136 = true;
  window.__sahatiLive138 = true; /* live138: زر إلغاء/حذف الدعوة المحفوظة sched138-cancel */
  function shareText134(inv) {
    var when = new Date(inv.start).toLocaleString('ar-EG', { timeZone: inv.tz,
      weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' });
    return '🔴 بث مباشر مجدول: ' + inv.title +
      (inv.guests ? '\nالضيوف: ' + inv.guests : '') +
      '\nيبدأ: ' + when + ' ' + inv.tzLabel +
      '\nمع ' + inv.host + ' — المنهج الكوني القرآني';
  }
  function cardHtml134(inv) {
    var link = inviteLink134(inv), text = shareText134(inv);
    return '<div class="sched134-card" data-sched134-card="' + esc134(inv.id) + '">' +
      (inv.img ? '<img src="' + inv.img + '" alt="صورة الدعوة">'
        : (IMG136[inv.imgCode] ? '<img src="' + IMG136[inv.imgCode] + '" alt="صورة الدعوة">' : '')) +
      '<h3>🔴 ' + esc134(inv.title) + '</h3>' +
      (inv.guests ? '<div>الضيوف: ' + esc134(inv.guests) + '</div>' : '') +
      '<div>' + esc134(text.split('\n').slice(-2).join(' — ')) + '</div>' +
      '<div class="sched134-share">' +
      '<a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' +
        encodeURIComponent(link) + '&quote=' + encodeURIComponent(text) + '">مشاركة فيسبوك</a>' +
      '<a target="_blank" rel="noopener" href="https://wa.me/?text=' +
        encodeURIComponent(text + '\n' + link) + '">مشاركة واتساب</a>' +
      (inv.img ? '<button type="button" data-sched136-shareimg="' + esc134(inv.id) + '">مشاركة بالصورة</button>' : '') +
      '<button type="button" data-sched134-copy="' + esc134(link) + '">نسخ الرابط</button>' +
      '<a href="' + esc134(link) + '">فتح الدعوة</a>' +
      '</div>' +
      '<button type="button" class="sched138-cancel" data-sched138-cancel="' + esc134(inv.id) + '">🗑️ إلغاء الدعوة وحذفها</button>' +
      '<div class="sched138-note" data-sched138-note="' + esc134(inv.id) + '">متأكد؟ كبس الزر مرة ثانية للحذف من جهازك. رابط أرسلته قبلاً يبقى يفتح عند من وصله.</div>' +
      '</div>';
  }
  function saved134() {
    try { return JSON.parse(localStorage.getItem('sched134') || '[]'); } catch (e) { return []; }
  }
  function renderSaved134() {
    var host = document.getElementById('live-sched134-saved');
    if (!host) return;
    host.innerHTML = saved134().map(cardHtml134).join('');
  }

  function ensureSched134() {
    var panel = document.getElementById('live-panel');
    if (!panel) return;
    var box = document.getElementById('live-sched134-box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'live-sched134-box';
      box.innerHTML =
        '<button type="button" id="live-sched134-open" aria-expanded="false">🗓️ بث مباشر مجدول</button>' +
        '<form id="live-sched134-form">' +
        '<label>عنوان البث / الحلقة<input id="sched134-title" type="text" placeholder="مثال: الجريمة" required></label>' +
        '<label>عدد الضيوف<input id="sched134-count" type="number" min="0" max="9" value="1"></label>' +
        '<label>أسماء الضيوف<input id="sched134-guests" type="text" placeholder="مثال: إيهاب عمر"></label>' +
        '<label>صورة الدعوة<select id="sched136-imgcode">' +
        '<option value="a">ملاك بدء التكوين (الكرتون)</option>' +
        '<option value="m">صورتي</option>' +
        '<option value="y">آيات الله</option>' +
        '<option value="i">اسم الله</option>' +
        '</select></label>' +
        '<label>أو صورة من جهازك<input id="sched134-img" type="file" accept="image/*"></label>' +
        '<img id="sched134-img-preview" alt="" style="display:none;max-width:100%;border-radius:12px;margin-top:.5rem">' +
        '<label>يوم البث<input id="sched134-date" type="date" required></label>' +
        '<label>ساعة البث<input id="sched134-time" type="time" required></label>' +
        '<label>التوقيت<select id="sched134-tz">' +
        '<option value="Africa/Cairo|بتوقيت القاهرة">بتوقيت القاهرة</option>' +
        '<option value="Asia/Riyadh|بتوقيت الرياض">بتوقيت الرياض</option>' +
        '<option value="Asia/Damascus|بتوقيت دمشق">بتوقيت دمشق</option>' +
        '<option value="Europe/Rome|بتوقيت روما">بتوقيت روما</option>' +
        '<option value="Europe/Berlin|بتوقيت برلين">بتوقيت برلين</option>' +
        '<option value="Asia/Kuala_Lumpur|بتوقيت كوالالمبور">بتوقيت كوالالمبور</option>' +
        '<option value="UTC|بتوقيت غرينتش">بتوقيت غرينتش</option>' +
        '</select></label>' +
        '<button type="submit" id="live-sched134-save">حفظ الدعوة</button>' +
        '<div id="live-sched134-msg" role="status" style="margin-top:.6rem;font-weight:800"></div>' +
        '</form><div id="live-sched134-saved"></div>';
      panel.appendChild(box);
      document.getElementById('live-sched134-open').addEventListener('click', function () {
        var f = document.getElementById('live-sched134-form');
        var open = f.classList.toggle('open');
        this.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
          var d = document.getElementById('sched134-date');
          if (!d.value) { var n = new Date(); d.value = n.getFullYear() + '-' +
            String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0'); }
          var t = document.getElementById('sched134-time');
          if (!t.value) t.value = '21:00';
        }
      });
      document.getElementById('sched134-img').addEventListener('change', function () {
        var file = this.files && this.files[0];
        if (!file) return;
        var url = URL.createObjectURL(file), im = new Image();
        im.onload = function () {
          var scale = Math.min(1, 800 / Math.max(im.width, im.height));
          var c = document.createElement('canvas');
          c.width = Math.round(im.width * scale); c.height = Math.round(im.height * scale);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          imgData134 = c.toDataURL('image/jpeg', 0.82);
          var pv = document.getElementById('sched134-img-preview');
          pv.src = imgData134; pv.style.display = 'block';
          URL.revokeObjectURL(url);
        };
        im.src = url;
      });
      document.getElementById('live-sched134-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var title = document.getElementById('sched134-title').value.trim();
        var date = document.getElementById('sched134-date').value;
        var time = document.getElementById('sched134-time').value;
        var tzv = document.getElementById('sched134-tz').value.split('|');
        var msg = document.getElementById('live-sched134-msg');
        if (!title || !date || !time) { msg.textContent = 'اكتب العنوان واليوم والساعة أولاً'; return; }
        var host = '';
        try { host = localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || ''; } catch (err) {}
        var inv = { id: 'sched134-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
          title: title, guests: document.getElementById('sched134-guests').value.trim(),
          count: +document.getElementById('sched134-count').value || 0,
          start: tzEpoch134(date, time, tzv[0]), tz: tzv[0], tzLabel: tzv[1],
          host: host || 'محمد فادي الحفار', img: imgData134,
          imgCode: imgData134 ? 'u' : document.getElementById('sched136-imgcode').value,
          ts: Date.now() };
        var list = saved134(); list.unshift(inv);
        try { localStorage.setItem('sched134', JSON.stringify(list.slice(0, 20))); } catch (err) {}
        renderSaved134();
        msg.textContent = inv.img
          ? '✓ حُفظت الدعوة — شاركها بزر «مشاركة بالصورة» لتصل صورتك نفسها'
          : '✓ حُفظت الدعوة بصورتها — شاركها من البطاقة تحت';
      });
      /* live136: تفويض على document لأن بطاقة المحفوظة تُنقل خارج الصندوق بعد الحفظ */
      document.addEventListener('click', function (e) {
        var sb = e.target.closest ? e.target.closest('[data-sched136-shareimg]') : null;
        if (sb) {
          var inv2 = saved134().filter(function (x) { return x.id === sb.getAttribute('data-sched136-shareimg'); })[0];
          if (!inv2 || !inv2.img) return;
          var text2 = shareText134(inv2) + '\n' + inviteLink134(inv2);
          fetch(inv2.img).then(function (r) { return r.blob(); }).then(function (blob) {
            var file = new File([blob], 'dawa.jpg', { type: blob.type || 'image/jpeg' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
              return navigator.share({ files: [file], text: text2 });
            }
            if (navigator.share) return navigator.share({ text: text2 });
            var a = document.createElement('a');
            a.href = inv2.img; a.download = 'dawa.jpg'; a.click();
            if (navigator.clipboard) navigator.clipboard.writeText(text2);
            sb.textContent = '✓ نزلت الصورة ونُسخ النص والرابط';
          }).catch(function () {});
          return;
        }
        var cb = e.target.closest ? e.target.closest('[data-sched138-cancel]') : null;
        if (cb) {
          if (!cb.classList.contains('armed')) {
            cb.classList.add('armed');
            cb.textContent = 'متأكد؟ احذف الدعوة';
            var note = document.querySelector('[data-sched138-note="' + cb.getAttribute('data-sched138-cancel') + '"]');
            if (note) note.classList.add('show');
            return;
          }
          var cid = cb.getAttribute('data-sched138-cancel');
          var rest = saved134().filter(function (x) { return x.id !== cid; });
          try { localStorage.setItem('sched134', JSON.stringify(rest)); } catch (err) {}
          renderSaved134();
          return;
        }
        var b = e.target.closest ? e.target.closest('[data-sched134-copy]') : null;
        if (!b) return;
        var link = b.getAttribute('data-sched134-copy');
        if (navigator.clipboard) navigator.clipboard.writeText(link);
        b.textContent = '✓ نُسخ الرابط';
      });
      renderSaved134();
    }
    /* live135: داخل مربع اختيار الشكل نفسه بجانب الأيقونة الخامسة */
    var picker135 = document.getElementById('live-shape-picker');
    if (picker135 && box.parentNode !== picker135) picker135.appendChild(box);
    box.style.width = ''; box.style.flex = '';
  }
  setInterval(ensureSched134, 700);
  ensureSched134();
})();

/* live135: صفحة دخول البث كلها على شاشة هاتف واحدة __sahatiLive135
   ضغط ارتفاعات المنتقي/المجدول/الصندوق الأسود بتوازن، وفتح تمرير
   اللمس في حاوية الصفحة كاحتياط (كان overflow:hidden يقفلها).
   أثناء البث نفسه يبقى القفل كما كان. */
(function () {
  'use strict';
  if (window.__sahatiLive135) return;
  window.__sahatiLive135 = true;
  var st = document.createElement('style');
  st.id = 'live135-fit';
  st.textContent =
    /* تمرير احتياطي باللمس في صفحة الدخول فقط */
    'body[data-sahati-view="live"]:not(:has(#live-stage)) .sahati{overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch;touch-action:pan-y;overscroll-behavior:contain}' +
    'body[data-sahati-view="live"]:has(#live-stage) .sahati{overflow:hidden!important}' +
    /* ضغط متوازن: كل شيء على شاشة واحدة */
    '#live-panel{gap:.45rem!important;margin-top:2px!important}' +
    '#live-shape-picker{row-gap:.25rem!important;padding:.45rem .5rem!important}' +
    '#live-shape-picker>h2{font-size:1.25rem!important;margin:.1rem 0 .25rem!important}' +
    '#live-shape-picker button[data-shape]{width:46px!important;height:46px!important;min-width:46px!important;min-height:46px!important}' +
    '#live-preview-row124 button{padding:.5rem .4rem!important;font-size:1.05rem!important;min-height:48px!important}' +
    '#live-sched134-box{padding:10px 12px!important;margin:8px auto!important}' +
    '#live-sched134-open{font-size:1.3rem!important;padding:.3rem!important;min-height:48px!important}' +
    '#live-black-box{padding:12px 10px!important;gap:.55rem!important;margin:8px auto!important}' +
    '#live-black-box button{max-width:100%}' +
    '#live-black-box button[onclick*="openLive"]{width:96px!important;height:96px!important;font-size:16px!important;padding:8px!important}' +
    '#live-black-box button[aria-label="صوتك واصل؟"],#live-black-box button[aria-label="دعوة الأعضاء"]{width:46px!important;height:46px!important;min-width:46px!important;min-height:46px!important;font-size:20px!important}' +
    /* المجدول داخل مربع اختيار الشكل نفسه، بجانب الأيقونة الخامسة */
    '#live-shape-picker #live-sched134-box{grid-column:1/4!important;grid-row:3!important;width:auto!important;max-width:none!important;margin:0!important;padding:6px 10px!important;align-self:stretch;justify-self:stretch}' +
    '#live-shape-picker button[data-shape="10"]{grid-row:3!important}' +
    '#live-shape-picker #live-sched134-open{height:100%!important;font-size:1.45rem!important}' +
    '#live-shape-picker #live-preview-row124{grid-row:5!important}' /* live178-tv-single */ +
    '#live-shape-picker #live-preview{grid-row:6!important}' +
    '#live-shape-picker .shape-11{width:27px!important;height:34px!important}' /* live178-tv-single */ +
    '#live-shape-picker #live-sched134-box:has(#live-sched134-form.open){grid-column:1/-1!important;grid-row:3/6!important;align-self:start}' +
    '#live-sched134-form input,#live-sched134-form select{padding:.6rem!important}' +
    '@media (max-height:720px){' +
    '#live-shape-picker button[data-shape]{width:40px!important;height:40px!important;min-width:40px!important;min-height:40px!important}' +
    '#live-shape-picker>h2{font-size:1.1rem!important}' +
    '#live-preview-row124 button{min-height:42px!important;padding:.35rem!important;font-size:1rem!important}' +
    '#live-sched134-open{font-size:1.15rem!important;min-height:42px!important}' +
    '#live-black-box{padding:8px!important}' +
    '#live-black-box button[onclick*="openLive"]{width:84px!important;height:84px!important;font-size:15px!important}' +
    '}' +
    '#live135-sched-page{position:fixed;inset:0;z-index:9999;background:linear-gradient(180deg,#073d24,#04281a);color:#fff;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:18px 16px 40px;box-sizing:border-box;display:none}' +
    '#live135-sched-page.open{display:block}' +
    '#live135-sched-page h2{color:#e8c766;text-align:center;margin:.4rem 0 1rem;font-size:1.6rem}' +
    '#live135-sched-back{background:transparent;border:2px solid #c9a227;color:#fff;border-radius:999px;padding:.55rem 1.2rem;font:inherit;font-weight:900;cursor:pointer}' +
    '#live135-sched-page #live-sched134-form{display:block!important;max-width:560px;margin:0 auto}' +
    '#live-sched134-saved{flex:1 1 100%;width:100%;max-width:600px;margin:0 auto}' +
    '#live-sched134-saved:empty{display:none}';
  (document.head || document.documentElement).appendChild(st);
  function moveSched135() {
    var picker = document.getElementById('live-shape-picker');
    var box = document.getElementById('live-sched134-box');
    if (picker && box && box.parentNode !== picker) picker.appendChild(box);
  }
  setInterval(moveSched135, 500);
  moveSched135();
  /* النموذج صفحة مستقلة كاملة، والحفظ يرجع لصفحة دخول البث */
  var page135 = document.createElement('div');
  page135.id = 'live135-sched-page';
  page135.innerHTML = '<button type="button" id="live135-sched-back">→ رجوع</button><h2>🗓️ بث مباشر مجدول</h2><div id="live135-sched-body"></div>';
  document.body.appendChild(page135);
  function closeSchedPage135() {
    var form = document.getElementById('live-sched134-form');
    var box = document.getElementById('live-sched134-box');
    if (form && box && form.parentNode !== box) box.appendChild(form);
    if (form) form.classList.remove('open');
    page135.classList.remove('open');
    var sah = document.querySelector('.sahati'); if (sah) sah.scrollTop = 0;
  }
  page135.querySelector('#live135-sched-back').addEventListener('click', closeSchedPage135);
  document.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'live-sched134-open') {
      e.preventDefault(); e.stopPropagation();
      var form = document.getElementById('live-sched134-form');
      if (form) { form.classList.add('open'); page135.querySelector('#live135-sched-body').appendChild(form); }
      page135.classList.add('open'); page135.scrollTop = 0;
    }
  }, true);
  document.addEventListener('submit', function (e) {
    if (e.target && e.target.id === 'live-sched134-form') {
      setTimeout(function () {
        closeSchedPage135();
        var saved = document.getElementById('live-sched134-saved');
        var black = document.getElementById('live-black-box');
        if (saved && black && saved.parentNode !== black.parentNode) black.after(saved);
        if (saved) saved.scrollIntoView({ block: 'center' });
      }, 600);
    }
  }, true);
})();

/* live137: إصلاح كسر صفحة الدخول على هاتف محمد __sahatiLive137
   السبب: بطاقة الدعوة المحفوظة كانت داخل صندوق المجدول نفسه في شبكة
   المنتقي، فتمدّد الصف بها عموداً ضخماً وتراكبت العناصر. الآن الصندوق
   زر فقط بارتفاع ثابت، والبطاقة خارج المنتقي تحت الصندوق الأسود. */
(function () {
  'use strict';
  if (window.__sahatiLive137) return;
  window.__sahatiLive137 = true;
  var st = document.createElement('style');
  st.id = 'live138-entry-fix';
  st.textContent =
    '#live-shape-picker{grid-template-rows:auto auto auto auto auto!important;align-items:center!important}' +
    '#live-shape-picker #live-sched134-box{height:58px!important;min-height:58px!important;max-height:58px!important;overflow:hidden!important;align-self:center!important;padding:4px 8px!important}' +
    '#live-shape-picker #live-sched134-open{height:48px!important;min-height:48px!important;font-size:1.25rem!important;line-height:1.15!important;padding:2px!important}' +
    '#live-shape-picker #live-sched134-saved{display:none!important}' +
    '#live-panel>#live-sched134-saved{width:100%!important;max-width:600px;margin:6px auto!important}' +
    '#live-panel>#live-sched134-saved .sched134-card{margin-top:0!important;padding:.6rem!important}' +
    '#live-panel>#live-sched134-saved .sched134-card img{max-height:150px!important;object-fit:cover!important;width:100%!important}' +
    'body:has(#live-stage) #live-sched134-saved{display:none!important}' +
    '#live-preview{max-height:46dvh!important;overflow:hidden!important}' +
    '#live-preview img{max-height:100%!important;object-fit:contain!important}' +
    '@media (max-height:720px){#live-shape-picker #live-sched134-box{height:50px!important;min-height:50px!important;max-height:50px!important}#live-shape-picker #live-sched134-open{height:42px!important;min-height:42px!important;font-size:1.1rem!important}}';
  (document.head || document.documentElement).appendChild(st);
  function fix137() {
    var saved = document.getElementById('live-sched134-saved');
    var black = document.getElementById('live-black-box');
    var panel = document.getElementById('live-panel');
    if (saved && black && panel && saved.parentNode !== panel) black.after(saved);
    var picker = document.getElementById('live-shape-picker');
    var box = document.getElementById('live-sched134-box');
    if (picker && box && box.parentNode !== picker) picker.appendChild(box);
  }
  setInterval(fix137, 400);
  fix137();
})();

/* live139: منتقي المعاينة يختفي متى بدأ البث __sahatiLive139
   السبب: قاعدة live134 ‏#live-shape-picker{display:grid!important}
   غلبت قاعدة الصفحة الأصلية body:has(#live-stage) #live-shape-picker
   {display:none} لأنها بلا !important، فبقي «اختر شكل الشاشة»
   والمعاينة فوق المسرح أثناء البث. الإخفاء هنا بـ!important أيضاً
   وأخصّ منه، فيسري مرئياً وصوتياً ومع دعوة محفوظة وبدونها.
   «العودة للمعاينة» طبقة مستقلة (#live-preview124) لا المنتقي،
   فتبقى تعمل دون قطع البث، وينتهي البث فيعود المنتقي. */
(function () {
  'use strict';
  if (window.__sahatiLive139) return;
  window.__sahatiLive139 = true;
  var st = document.createElement('style');
  st.id = 'live139-picker-hide';
  st.textContent =
    'body:has(#live-stage) #live-shape-picker,' +
    'body:has(#live-stage) #live-shape-picker.open,' +
    'body:has(#live-stage) #live-black-box,' +
    'body:has(#live-stage) #live-sched134-box,' +
    'body:has(#live-stage) #live-sched134-saved{display:none!important}';
  (document.head || document.documentElement).appendChild(st);
})();


/* live140: مقاعد فارغة سوداء بإطار و«+» أخضرين __sahatiLive140
   طلب محمد 08:12 CET: الأخضر الساطع متعب للعيون؛ الأسود أخف،
   والإطار والزائد أخضران فقط، وبلا نقطة حضور على الفارغ. */
(function () {
  'use strict';
  if (window.__sahatiLive140) return;
  window.__sahatiLive140 = true;
  var st = document.createElement('style');
  st.id = 'live140-empty-seats';
  st.textContent =
    '#live-grid .live-fix-plus[aria-hidden="false"]{background:#000!important;border:2px dashed #22c55e!important;color:#22c55e!important}' +
    '#live-grid .live-fix-plus[aria-hidden="true"]{background:transparent!important;border-color:transparent!important;color:transparent!important}';
  (document.head || document.documentElement).appendChild(st);
})();

/* live141: لا cover في أي مقعد (contain دائماً) فلا قفزة زوم، وتكبير بطبقة ثابتة بلا إشارة متصفح __sahatiLive141 live141-nozoom */
window.__sahatiLive141=true;


/* live142: دعوة واحدة لكل بث + سطوع صاحب الصورة عند الطرفين
   __sahatiLive142 live142-invite-once live142-brightness
   1) الدعوة: أُوقف أعلاه إعادة ختمها مع نبض الحضور؛ والمستقبِل
      (live-receiver) لا يعرضها لمن على المسرح ولا يكررها.
   2) السطوع: كان فلتر CSS على إطار المشهد كله عند صاحب المنزلق
      فقط، فتخفيف إيهاب لم يصل محمداً أبداً. الآن قيمة السطوع تُبث
      برسالة bright142، وكل عميل يضع طبقة تعتيم/تفتيح على مقعد
      صاحبها وحده بهندسة المقاعد نفسها، فيخف عند الطرفين معاً.
      الافتراضي 1 طبيعي بلا طبقة. */
(function () {
  'use strict';
  if (window.__sahatiLive142) return;
  window.__sahatiLive142 = true;
  var FB142 = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/messages';
  var LAYOUTS142 = {
    '1': [[0,0,100,100]], '11': [[0,0,100,100]], '12': [[0,0,50,100],[50,0,50,100]], '13': [[0,0,66.667,100],[66.667,0,33.333,50],[66.667,50,33.333,50]], '14': [[0,0,50,50],[50,0,50,50],[0,50,50,50],[50,50,50,50]], '15': [[0,0,50,100],[50,0,25,50],[75,0,25,50],[50,50,25,50],[75,50,25,50]], '16': [[0,0,33.333,50],[33.333,0,33.333,50],[66.667,0,33.333,50],[0,50,33.333,50],[33.333,50,33.333,50],[66.667,50,33.333,50]], '17': [[0,16.667,50,66.667],[50,0,25,33.333],[75,0,25,33.333],[50,33.333,25,33.333],[75,33.333,25,33.333],[50,66.667,25,33.333],[75,66.667,25,33.333]] /* live209-six-guests-half */, '18': [[0,0,25,50],[25,0,25,50],[50,0,25,50],[75,0,25,50],[0,50,25,50],[25,50,25,50],[50,50,25,50],[75,50,25,50]], /* live178-tv-single live179-tv-experimental */ '2': [[0,0,50,100],[50,0,50,100]],
    '3': [[0,0,50,100],[50,0,50,50],[50,50,50,50]],
    '4': [[0,0,50,50],[50,0,50,50],[0,50,50,50],[50,50,50,50]],
    '10': [[0,0,50,50],[50,0,50,50],[0,50,25,25],[25,50,25,25],[50,50,25,25],[75,50,25,25],[0,75,25,25],[25,75,25,25],[50,75,25,25],[75,75,25,25]] /* live162-ten-half */
  };
  var bright142 = {}; /* memberId -> v */
  function myId142() { try { return localStorage.getItem('sahatiMemberId') || ''; } catch (e) { return ''; } }
  function seatOf142(id) {
    if (!id) return -1;
    if (id === 'mohammed-fadi-alhaffar') return 0;
    var guests = String(window.__sahatiStageGuests || '').split(',').filter(Boolean);
    var i = guests.indexOf(id);
    if (i > -1) return i + 1;
    if (id === myId142() && window.__live126Role === 'guest') return 1;
    if (id === myId142() && window.__live126Role === 'host') return 0;
    /* قائمة ضيوف المسرح تحمل معرّفات بث لا معرّفات أعضاء أحياناً:
       أول ضيف غير المضيف يجلس ثانياً بترتيب الجلوس. */
    var others = Object.keys(bright142).filter(function (x) { return x !== 'mohammed-fadi-alhaffar'; });
    var oi = others.indexOf(id);
    return oi > -1 ? oi + 1 : -1;
  }
  function paint142() {
    var stage = document.getElementById('live-stage');
    var old = document.getElementById('live142-bright-layer');
    if (!stage) { if (old) old.remove(); return; }
    var shape = document.body.dataset.liveShape || '4';
    /* live237-no-rectangle: محمد 07:53 CET المستطيل الشفاف الغامق أعلى
       اليسار بملء الشاشة — طبقة السطوع لا تعرف أشكال 20-29 فكانت ترجع
       لتقسيم الأرباع ['4'] وترسم تعتيم السطوع على الربع الأعلى الأيسر
       وحده. بملء الشاشة سطوع المضيف على الشاشة كلها بلا حافة مستطيل،
       ولا طبقة على مربعات الضيوف. */
    var full237 = parseInt(shape, 10) >= 20 && parseInt(shape, 10) <= 29;
    var seats = full237 ? [[0,0,100,100]] : (LAYOUTS142[shape] || LAYOUTS142['4']);
    if(shape==='12'){var W195=(window.__live195Stage&&window.__live195Stage.width)||Math.min(window.innerWidth*0.98,560),H195=(window.__live195Stage&&window.__live195Stage.height)||Math.max(1,window.innerHeight/2-54),h195=Math.min(100,(W195/2/0.8)/H195*100),t195=(100-h195)/2;seats=[[0,t195,50,h195],[50,t195,50,h195]];} /* live195-main-shape-everywhere */
    var layer = old || document.createElement('div');
    layer.id = 'live142-bright-layer';
    layer.style.cssText = 'position:absolute;inset:0;z-index:10;pointer-events:none;direction:ltr';
    layer.innerHTML = '';
    Object.keys(bright142).forEach(function (id) {
      var v = bright142[id], idx = seatOf142(id);
      if (idx < 0 || idx >= seats.length || !v || Math.abs(v - 1) < 0.01) return;
      var d = document.createElement('div');
      d.className = 'live142-bright-seat';
      d.dataset.memberId = id; d.dataset.seat = String(idx); d.dataset.v = String(v);
      var bg = v < 1 ? 'rgba(0,0,0,' + Math.min(0.85, (1 - v) * 0.95).toFixed(3) + ')'
                     : 'rgba(255,255,255,' + Math.min(0.5, (v - 1) * 1.2).toFixed(3) + ')';
      d.style.cssText = 'position:absolute;left:' + seats[idx][0] + '%;top:' + seats[idx][1] +
        '%;width:' + seats[idx][2] + '%;height:' + seats[idx][3] + '%;background:' + bg;
      layer.appendChild(d);
    });
    if (layer.parentNode !== stage) stage.appendChild(layer);
    window.__live142Bright = Object.assign({}, bright142);
  }
  var sendTimer142 = null;
  window.__live142SendBrightness = function (v) {
    var me = myId142(); if (!me) return;
    bright142[me] = v; paint142();
    clearTimeout(sendTimer142);
    sendTimer142 = setTimeout(function () {
      var m = { t: 'bright142', id: 'bright142-' + me, fromId: me, v: v, ts: Date.now() };
      fetch(FB142 + '/' + encodeURIComponent(m.id) + '.json',
        { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(m) }).catch(function () {});
    }, 250);
  };
  function poll142() {
    if (!document.getElementById('live-stage')) return;
    fetch(FB142 + '.json?orderBy=%22ts%22&startAt=' + (Date.now() - 600000), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        var changed = false;
        Object.keys(d).forEach(function (k) {
          var m = d[k];
          if (m && m.t === 'bright142' && m.fromId && typeof m.v === 'number' && bright142[m.fromId] !== m.v) {
            bright142[m.fromId] = m.v; changed = true;
          }
        });
        if (changed) paint142();
      }).catch(function () {});
  }
  /* live143: لا إدارة سطوع على صفحة البث/الشات إطلاقاً (قرار محمد
     09:10: «هالصفحة بس للشات»). المنزلق في صفحة المعاينة/الإعدادات
     فقط (ensureBrightness126)، وقيمته المحفوظة تُبث مرة واحدة عند
     قيام المسرح فتصل الطرفين كما live142. */
  var sentStored143 = false;
  function tick143() {
    var old143 = document.getElementById('live142-brightness');
    if (old143) old143.remove();
    var stage143 = document.getElementById('live-stage');
    if (stage143 && !sentStored143) {
      sentStored143 = true;
      var v143 = window.__live126Brightness || 1;
      if (Math.abs(v143 - 1) >= 0.01) window.__live142SendBrightness(v143);
    }
    if (!stage143) sentStored143 = false;
    paint142(); poll142();
  }
  window.__sahatiLive143 = true; /* live143-chat-only live143-invite-messages */
  setInterval(tick143, 1500);
  tick143();
})();

/* live144 — البريد في صفحتي (قرار محمد 24 كانون الأول 2026 09:29):
   بعد «البث المباشر» أيقونة «✉️ البريد»، و«دعواتي» داخل البريد لا بنداً
   مستقلاً. ثلاثة أقسام: رسائلي (أعضاء يرسلون لبعضهم)، دعوات وصلتني
   (دعوة البث محفوظة هنا للقبول لاحقاً ولا تعلق على الشاشة؛ الشريط
   الأحمر العاجل يبقى لحظياً)، دعواتي للإرسال (بطاقات الدعوة، حالة
   مميزة لا تظهر إلا لمن له بطاقات).
   القناة مسار messages العامل أصلاً (لا presence مرفوض 401).
   حدّ الخصوصية بصدق: مسار messages قناة الموقع الحالية وقراءتها
   ممكنة تقنياً لمن يعرف عنوان القاعدة، فالرسائل للأعضاء فيما بينهم
   بالواجهة لكن لا أسرار فيها حتى تُشدَّد القواعد. */
(function () {
  'use strict';
  if (window.__sahatiLive144Mailbox) return;
  window.__sahatiLive144Mailbox = true;
  var FB144 = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/messages';
  /* live225-members-order: محمد أولاً، بعده VIP (إيهاب، يزيد، أبو مهند)، بعدهم المعتمدون */
  var MEMBERS144 = [
    ['mohammed-fadi-alhaffar', 'محمد فادي الحفار'],
    ['ehab', 'إيهاب'], ['fusion', 'يزيد (اندماج)'], ['abu-mohannad', 'أبو مهند'],
    ['lain', 'لين'], ['fawzan', 'فوزان'], ['deniz', 'Deniz'], ['nouf', 'نوف']
  ];
  /* أصحاب بطاقات الدعوة فقط: محمد بلا حد، والستة 10 لكل واحد */
  var CARDS144 = { 'mohammed-fadi-alhaffar': '∞', fusion: 10, ehab: 10,
    'abu-mohannad': 10, deniz: 10, lain: 10, nouf: 10 };
  function ls(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }

  /* live256-mail-invite-lang: البريد كله بلغة القارئ باللغات الثماني */
  var MAIL256 = {
    ar:{mail:'✉️ البريد',clean:'🧹 تنظيف البريد كله',msgs:'💬 رسائلي',noMsgs:'لا رسائل بعد.',sendTo:'إرسال رسالة إلى عضو',writePh:'اكتب رسالتك…',send:'إرسال الرسالة',privacy:'الرسائل بين الأعضاء هنا، فلا ترسل فيها أسراراً.',invitesIn:'🔴 دعوات وصلتني',noInvites:'لا دعوات واصلة بعد.',invitesOut:'🎟️ دعواتي للإرسال',cardsUnlimited:'بطاقات دعوتك حالة مميزة: بلا حد ∞.',cardsN:'بطاقات دعوتك حالة مميزة: {n} بطاقات.',confirmClean:'تنظيف البريد كله من جهازك؟',writeFirst:'اكتب الرسالة أولاً.',sentTo:'وصلت رسالتك إلى {name} ✓',sendFail:'تعذّر إرسال الرسالة، حاول مرة أخرى.',me:'أنا',toMe:'لي',reply:'رد',del:'🗑️ حذف',liveFrom:'📺 دعوة بث مباشر من {name}',accept:'قبول الدعوة والدخول',expired:'انتهى وقت هذه الدعوة.',host:'المضيف'},
    en:{mail:'✉️ Mail',clean:'🧹 Clean all mail',msgs:'💬 My messages',noMsgs:'No messages yet.',sendTo:'Send a message to a member',writePh:'Write your message…',send:'Send the message',privacy:'Messages between members are here; do not send secrets in them.',invitesIn:'🔴 Invitations I received',noInvites:'No invitations received yet.',invitesOut:'🎟️ Invitations to send',cardsUnlimited:'Your invitation cards are a special privilege: unlimited ∞.',cardsN:'Your invitation cards are a special privilege: {n} cards.',confirmClean:'Clean all mail from your device?',writeFirst:'Write the message first.',sentTo:'Your message reached {name} ✓',sendFail:'The message could not be sent; try again.',me:'Me',toMe:'to me',reply:'Reply',del:'🗑️ Delete',liveFrom:'📺 Live broadcast invitation from {name}',accept:'Accept the invitation and enter',expired:'This invitation has expired.',host:'the host'},
    it:{mail:'✉️ Posta',clean:'🧹 Pulisci tutta la posta',msgs:'💬 I miei messaggi',noMsgs:'Ancora nessun messaggio.',sendTo:'Invia un messaggio a un membro',writePh:'Scrivi il tuo messaggio…',send:'Invia il messaggio',privacy:'I messaggi tra i membri sono qui; non inviare segreti.',invitesIn:'🔴 Inviti ricevuti',noInvites:'Ancora nessun invito ricevuto.',invitesOut:'🎟️ Inviti da inviare',cardsUnlimited:'Le tue carte di invito sono un privilegio speciale: illimitate ∞.',cardsN:'Le tue carte di invito sono un privilegio speciale: {n} carte.',confirmClean:'Pulire tutta la posta dal tuo dispositivo?',writeFirst:'Scrivi prima il messaggio.',sentTo:'Il tuo messaggio è arrivato a {name} ✓',sendFail:'Impossibile inviare il messaggio; riprova.',me:'Io',toMe:'a me',reply:'Rispondi',del:'🗑️ Elimina',liveFrom:'📺 Invito alla diretta da {name}',accept:'Accetta l’invito ed entra',expired:'Questo invito è scaduto.',host:'l’ospite che trasmette'},
    ru:{mail:'✉️ Почта',clean:'🧹 Очистить всю почту',msgs:'💬 Мои сообщения',noMsgs:'Сообщений пока нет.',sendTo:'Отправить сообщение участнику',writePh:'Напишите ваше сообщение…',send:'Отправить сообщение',privacy:'Сообщения между участниками здесь; не отправляйте в них секреты.',invitesIn:'🔴 Полученные приглашения',noInvites:'Полученных приглашений пока нет.',invitesOut:'🎟️ Приглашения для отправки',cardsUnlimited:'Ваши пригласительные карточки — особая привилегия: без предела ∞.',cardsN:'Ваши пригласительные карточки — особая привилегия: {n} карточек.',confirmClean:'Очистить всю почту с вашего устройства?',writeFirst:'Сначала напишите сообщение.',sentTo:'Ваше сообщение дошло до {name} ✓',sendFail:'Не удалось отправить сообщение; попробуйте ещё раз.',me:'Я',toMe:'мне',reply:'Ответить',del:'🗑️ Удалить',liveFrom:'📺 Приглашение на прямой эфир от {name}',accept:'Принять приглашение и войти',expired:'Срок этого приглашения истёк.',host:'ведущего'},
    he:{mail:'✉️ דואר',clean:'🧹 נקה את כל הדואר',msgs:'💬 ההודעות שלי',noMsgs:'אין הודעות עדיין.',sendTo:'שלח הודעה לחבר',writePh:'כתוב את ההודעה שלך…',send:'שלח את ההודעה',privacy:'ההודעות בין החברים כאן; אל תשלח בהן סודות.',invitesIn:'🔴 הזמנות שקיבלתי',noInvites:'אין הזמנות שהתקבלו עדיין.',invitesOut:'🎟️ הזמנות לשליחה',cardsUnlimited:'כרטיסי ההזמנה שלך הם זכות מיוחדת: בלי הגבלה ∞.',cardsN:'כרטיסי ההזמנה שלך הם זכות מיוחדת: {n} כרטיסים.',confirmClean:'לנקות את כל הדואר מהמכשיר שלך?',writeFirst:'כתוב את ההודעה קודם.',sentTo:'ההודעה שלך הגיעה אל {name} ✓',sendFail:'לא ניתן לשלוח את ההודעה; נסה שוב.',me:'אני',toMe:'אליי',reply:'השב',del:'🗑️ מחק',liveFrom:'📺 הזמנה לשידור חי מ{name}',accept:'קבל את ההזמנה והיכנס',expired:'הזמנה זו פגה.',host:'המארח'},
    de:{mail:'✉️ Post',clean:'🧹 Gesamte Post löschen',msgs:'💬 Meine Nachrichten',noMsgs:'Noch keine Nachrichten.',sendTo:'Nachricht an ein Mitglied senden',writePh:'Schreibe deine Nachricht…',send:'Nachricht senden',privacy:'Nachrichten zwischen Mitgliedern sind hier; sende darin keine Geheimnisse.',invitesIn:'🔴 Erhaltene Einladungen',noInvites:'Noch keine Einladungen erhalten.',invitesOut:'🎟️ Einladungen zum Senden',cardsUnlimited:'Deine Einladungskarten sind ein besonderes Privileg: ohne Limit ∞.',cardsN:'Deine Einladungskarten sind ein besonderes Privileg: {n} Karten.',confirmClean:'Gesamte Post von deinem Gerät löschen?',writeFirst:'Schreibe zuerst die Nachricht.',sentTo:'Deine Nachricht hat {name} erreicht ✓',sendFail:'Die Nachricht konnte nicht gesendet werden; versuche es erneut.',me:'Ich',toMe:'an mich',reply:'Antworten',del:'🗑️ Löschen',liveFrom:'📺 Einladung zur Live-Übertragung von {name}',accept:'Einladung annehmen und eintreten',expired:'Diese Einladung ist abgelaufen.',host:'dem Gastgeber'},
    fr:{mail:'✉️ Courrier',clean:'🧹 Nettoyer tout le courrier',msgs:'💬 Mes messages',noMsgs:'Aucun message pour le moment.',sendTo:'Envoyer un message à un membre',writePh:'Écrivez votre message…',send:'Envoyer le message',privacy:'Les messages entre membres sont ici ; n’y envoyez pas de secrets.',invitesIn:'🔴 Invitations reçues',noInvites:'Aucune invitation reçue pour le moment.',invitesOut:'🎟️ Invitations à envoyer',cardsUnlimited:'Vos cartes d’invitation sont un privilège spécial : sans limite ∞.',cardsN:'Vos cartes d’invitation sont un privilège spécial : {n} cartes.',confirmClean:'Nettoyer tout le courrier de votre appareil ?',writeFirst:'Écrivez d’abord le message.',sentTo:'Votre message est arrivé à {name} ✓',sendFail:'Le message n’a pas pu être envoyé ; réessayez.',me:'Moi',toMe:'à moi',reply:'Répondre',del:'🗑️ Supprimer',liveFrom:'📺 Invitation au direct de {name}',accept:'Accepter l’invitation et entrer',expired:'Cette invitation a expiré.',host:'l’hôte'},
    uk:{mail:'✉️ Пошта',clean:'🧹 Очистити всю пошту',msgs:'💬 Мої повідомлення',noMsgs:'Повідомлень ще немає.',sendTo:'Надіслати повідомлення учаснику',writePh:'Напишіть ваше повідомлення…',send:'Надіслати повідомлення',privacy:'Повідомлення між учасниками тут; не надсилайте в них секрети.',invitesIn:'🔴 Отримані запрошення',noInvites:'Отриманих запрошень ще немає.',invitesOut:'🎟️ Запрошення для надсилання',cardsUnlimited:'Ваші запрошувальні картки — особливий привілей: без обмеження ∞.',cardsN:'Ваші запрошувальні картки — особливий привілей: {n} карток.',confirmClean:'Очистити всю пошту з вашого пристрою?',writeFirst:'Спочатку напишіть повідомлення.',sentTo:'Ваше повідомлення дійшло до {name} ✓',sendFail:'Не вдалося надіслати повідомлення; спробуйте ще раз.',me:'Я',toMe:'мені',reply:'Відповісти',del:'🗑️ Видалити',liveFrom:'📺 Запрошення на прямий ефір від {name}',accept:'Прийняти запрошення й увійти',expired:'Термін цього запрошення минув.',host:'ведучого'}
  };
  /* live257-mail-clean: محمد ليل 27 كانون الأول 2026 بالصور على واتساب:
     صفحة البريد يبقى فيها فقط البريد الوارد والبريد الصادر ودعواتي
     للإرسال/بطاقات الدعوة، وصورته بلا قلم وتحت صورته واسمه
     «بريدي ودعواتي». يُحذف من عرض البريد عنوان «دعواتي وبطاقات
     الدعوة» وزر «ادع عضوا لجلسة» و«اختيار ملف» وقسم VIP
     وكتابة/صوت/فيديو وزر «دعوة الأعضاء الموجودين» وشرح
     «كيف تعمل الأزرار» — كلها كانت تسرّب من بطاقة العضو وصناديق
     قديمة إلى عرض البريد، فلا يظهر فيه إلا لوحة البريد نفسها. */
  var MAIL257 = {
    ar:{myMail:'✉️ بريدي ودعواتي',inbox:'📥 البريد الوارد',outbox:'📤 البريد الصادر',noInbox:'لا بريد وارد بعد.',noOutbox:'لا بريد صادر بعد.'},
    en:{myMail:'✉️ My mail and invitations',inbox:'📥 Inbox',outbox:'📤 Outbox',noInbox:'No incoming mail yet.',noOutbox:'No outgoing mail yet.'},
    it:{myMail:'✉️ La mia posta e i miei inviti',inbox:'📥 Posta in arrivo',outbox:'📤 Posta in uscita',noInbox:'Nessuna posta in arrivo per ora.',noOutbox:'Nessuna posta in uscita per ora.'},
    ru:{myMail:'✉️ Моя почта и приглашения',inbox:'📥 Входящая почта',outbox:'📤 Исходящая почта',noInbox:'Входящей почты пока нет.',noOutbox:'Исходящей почты пока нет.'},
    he:{myMail:'✉️ הדואר וההזמנות שלי',inbox:'📥 דואר נכנס',outbox:'📤 דואר יוצא',noInbox:'אין עדיין דואר נכנס.',noOutbox:'אין עדיין דואר יוצא.'},
    de:{myMail:'✉️ Meine Post und Einladungen',inbox:'📥 Posteingang',outbox:'📤 Postausgang',noInbox:'Noch keine eingehende Post.',noOutbox:'Noch keine ausgehende Post.'},
    fr:{myMail:'✉️ Mon courrier et mes invitations',inbox:'📥 Courrier reçu',outbox:'📤 Courrier envoyé',noInbox:'Aucun courrier reçu pour le moment.',noOutbox:'Aucun courrier envoyé pour le moment.'},
    uk:{myMail:'✉️ Моя пошта та запрошення',inbox:'📥 Вхідна пошта',outbox:'📤 Вихідна пошта',noInbox:'Вхідної пошти ще немає.',noOutbox:'Вихідної пошти ще немає.'}
  };
  function t257() { return MAIL257[lang256()] || MAIL257.ar; }
  var LABELS256 = {
    'mohammed-fadi-alhaffar':{en:'Mohammed Fadi Al-Haffar',it:'Mohammed Fadi Al-Haffar',ru:'Мохаммед Фади Аль-Хаффар',he:'מוחמד פאדי אל-חפאר',de:'Mohammed Fadi Al-Haffar',fr:'Mohammed Fadi Al-Haffar',uk:'Мохаммед Фаді Аль-Хаффар'},
    ehab:{en:'Ihab',it:'Ihab',ru:'Ихаб',he:'איהאב',de:'Ihab',fr:'Ihab',uk:'Іхаб'},
    fusion:{en:'Yazid (Fusion)',it:'Yazid (Fusion)',ru:'Язид (Фьюжн)',he:'יזיד (פיוז׳ן)',de:'Yazid (Fusion)',fr:'Yazid (Fusion)',uk:'Язід (Фьюжн)'},
    'abu-mohannad':{en:'Abu Muhannad',it:'Abu Muhannad',ru:'Абу Муханнад',he:'אבו מוהנד',de:'Abu Muhannad',fr:'Abu Muhannad',uk:'Абу Муханнад'},
    lain:{en:'Leen',it:'Leen',ru:'Лин',he:'לין',de:'Leen',fr:'Leen',uk:'Лін'},
    fawzan:{en:'Fawzan',it:'Fawzan',ru:'Фавзан',he:'פאוזאן',de:'Fawzan',fr:'Fawzan',uk:'Фавзан'},
    deniz:{en:'Deniz',it:'Deniz',ru:'Дениз',he:'דניז',de:'Deniz',fr:'Deniz',uk:'Деніз'},
    nouf:{en:'Nouf',it:'Nouf',ru:'Нуф',he:'נוף',de:'Nouf',fr:'Nouf',uk:'Нуф'}
  };
  var KNOWN256 = {'محمد فادي الحفار':'mohammed-fadi-alhaffar','إيهاب':'ehab','ايهاب':'ehab','يزيد':'fusion','اندماج':'fusion','أبو مهند':'abu-mohannad','لين':'lain','فوزان':'fawzan','نوف':'nouf','المضيف':''};
  function lang256() {
    var l = '';
    try { l = new URLSearchParams(location.search).get('lang') || ls('lang') || document.documentElement.lang || 'ar'; } catch (e) {}
    l = String(l).slice(0, 2);
    return MAIL256[l] ? l : 'ar';
  }
  function t256() { return MAIL256[lang256()]; }
  function name256(idOrName) {
    var id = LABELS256[idOrName] ? idOrName : KNOWN256[idOrName];
    if (id === '') return t256().host;
    if (id) {
      var l = lang256();
      if (l !== 'ar' && LABELS256[id][l]) return LABELS256[id][l];
      for (var i = 0; i < MEMBERS144.length; i++) if (MEMBERS144[i][0] === id) return MEMBERS144[i][1];
    }
    return idOrName || '';
  }
  function norm144(s) {
    return String(s || '').trim().replace(/\s+/g, ' ')
      .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase();
  }
  function myId144() {
    var stored = (ls('sahatiSlug212') || ls('sahatiMemberId') || ls('memberId')).toLowerCase(); /* live225-invite-identity */
    if (stored === 'yazid' || stored === 'yazeed') stored = 'fusion';
    if (stored === 'ihab') stored = 'ehab';
    if (stored === 'leen') stored = 'lain';
    if (stored === 'abu-muhannad') stored = 'abu-mohannad';
    if (MEMBERS144.some(function (m) { return m[0] === stored; })) return stored;
    var n = norm144(ls('sahatiName') || ls('arenaName') || ls('sahatiMemberName') || ls('memberName'));
    if (!n) return stored || '';
    if (n.indexOf('محمد فادي') === 0 || n.indexOf('mohammed') === 0) return 'mohammed-fadi-alhaffar';
    if (n.indexOf('ايهاب') === 0 || n.indexOf('ehab') === 0 || n.indexOf('ihab') === 0) return 'ehab';
    if (n.indexOf('ابو مهند') === 0 || n.indexOf('abu') === 0) return 'abu-mohannad';
    if (n.indexOf('فوزان') === 0 || n.indexOf('fawzan') === 0) return 'fawzan';
    if (n.indexOf('يزيد') === 0 || n.indexOf('اندماج') === 0 || n.indexOf('fusion') === 0) return 'fusion';
    if (n.indexOf('لين') === 0 || n.indexOf('lain') === 0) return 'lain';
    if (n.indexOf('نوف') === 0 || n.indexOf('nouf') === 0) return 'nouf';
    if (n.indexOf('deniz') === 0 || n.indexOf('دينيز') === 0) return 'deniz';
    return stored || '';
  }
  function myName144() { return ls('sahatiName') || ls('arenaName') || label144(myId144()); }
  function label144(id) { return name256(id) || id || ''; } /* live256-mail-invite-lang */
  function esc144(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var mail144 = [], invites144 = [], built144 = false;
  function readTs144() { return parseInt(ls('mail144ReadTs'), 10) || 0; }
  function unread144() {
    var me = myId144(), r = readTs144(), c = 0;
    mail144.forEach(function (m) { if (m.toId === me && (m.ts || 0) > r) c++; });
    invites144.forEach(function (v) { if ((v.ts || 0) > r) c++; });
    return c;
  }
  /* live174-mail-clean: حذف وتنظيف البريد على جهاز العضو */
  function deleted174() { try { return JSON.parse(localStorage.getItem('mail174Deleted') || '[]'); } catch (e) { return []; } }
  function hide174(id) { var a = deleted174(); if (a.indexOf(id) < 0) a.push(id); try { localStorage.setItem('mail174Deleted', JSON.stringify(a.slice(-300))); var inv = JSON.parse(localStorage.getItem('invites163') || '[]').filter(function (v) { return v.id !== id; }); localStorage.setItem('invites163', JSON.stringify(inv)); } catch (e) {} mail144 = mail144.filter(function (m) { return m.id !== id; }); invites144 = invites144.filter(function (v) { return v.id !== id; }); render144(); badge144(); }
  function clean174() { var ids = mail144.map(function (m) { return m.id; }).concat(invites144.map(function (v) { return v.id; })); var a = deleted174(); ids.forEach(function (id) { if (a.indexOf(id) < 0) a.push(id); }); try { localStorage.setItem('mail174Deleted', JSON.stringify(a.slice(-300))); localStorage.setItem('invites163', '[]'); } catch (e) {} mail144 = []; invites144 = []; render144(); badge144(); }
  function badge144() {
    var btns = document.querySelectorAll('#sahati-inline-menu button');
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].textContent.indexOf('✉') < 0) continue; /* live256-mail-invite-lang */
      var b = btns[i].querySelector('.mail144-badge');
      if (!b) {
        b = document.createElement('span'); b.className = 'mail144-badge';
        b.style.cssText = 'background:#c62828;color:#fff;border-radius:999px;min-width:24px;height:24px;line-height:24px;display:inline-block;text-align:center;font-size:.85rem;font-weight:900;padding:0 5px;margin-inline-start:8px;vertical-align:middle';
        btns[i].appendChild(b);
      }
      var c = unread144();
      b.textContent = c > 0 ? String(c) : '';
      b.style.display = c > 0 ? 'inline-block' : 'none';
    }
  }
  function build144() {
    /* live225-invite-identity: إن ظهرت هوية مؤهل بعد بناء البريد أول مرة يُعاد البناء
       فيظهر قسم دعواتي للإرسال، ولا يبقى مخفياً حتى تحديث الصفحة */
    if (built144 && document.getElementById('mail144-panel')) {
      var nowCards225 = Object.prototype.hasOwnProperty.call(CARDS144, myId144());
      if (nowCards225 === window.__mail144HasCards225 && lang256() === window.__mail144Lang256) return; /* live256-mail-invite-lang */
      var oldPanel225 = document.getElementById('mail144-panel');
      if (oldPanel225) oldPanel225.remove();
      built144 = false;
    }
    var host = document.querySelector('.sahati') || document.querySelector('main');
    if (!host) return;
    built144 = true;
    var me = myId144();
    var hasCards = Object.prototype.hasOwnProperty.call(CARDS144, me);
    window.__mail144HasCards225 = hasCards;
    window.__mail144Lang256 = lang256();
    var st = document.createElement('style');
    st.textContent =
      '#mail144-panel{display:none;background:#fff8e6;color:#17351f;border:3px solid #d9b45b;border-radius:20px;padding:1rem;margin:1rem auto;max-width:640px;box-sizing:border-box;text-align:start}' +
      'body[data-sahati-view="mail"] #mail144-panel{display:block!important}' +
      'body[data-sahati-view="mail"] .sahati>*:not(#mail144-panel){display:none!important}' + /* live257-mail-clean */
      '.mail257-head{text-align:center;margin:.2rem 0 .6rem}' +
      '.mail257-photo{width:132px;height:132px;border-radius:50%;object-fit:cover;border:4px solid #d9b45b;display:block;margin:0 auto}' +
      '.mail257-ini{width:132px;height:132px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto;background:#14532d;color:#f5d76e;border:4px solid #d9b45b;font-size:3rem;font-weight:900}' +
      '.mail257-name{font-size:1.5rem;font-weight:900;color:#064e2a;margin-top:.5rem}' +
      '#mail144-sec-outbox{background:#eef4fb;border:3px solid #2563eb}' +
      '#mail144-panel h2{margin:.2rem 0 .8rem;text-align:center;color:#064e2a}' +
      '.mail144-sec{border-radius:16px;padding:.8rem;margin:.8rem 0}' +
      '#mail144-sec-msgs{background:#eef7ee;border:3px solid #22c55e}' +
      '#mail144-sec-invites{background:#fdecec;border:2px solid #c62828}' +
      '#mail144-sec-cards{background:#fff3cd;border:2px dashed #b8860b}' +
      '.mail144-sec>h3{margin:.1rem 0 .6rem;font-size:1.25rem}' +
      '.mail144-item{background:#fff;border-radius:12px;padding:.6rem .8rem;margin:.5rem 0;line-height:1.7}' +
      '.mail144-item small{color:#666}' +
      '#mail144-panel select,#mail144-panel textarea{width:100%;box-sizing:border-box;padding:.6rem;border-radius:10px;border:1px solid #bbb;font:inherit;margin:.3rem 0}' +
      '.mail144-btn{background:#0b6b3a;color:#fff;border:0;border-radius:999px;padding:.6rem 1.4rem;font:inherit;font-weight:900;cursor:pointer}' +
      '.mail144-accept{background:#c62828;color:#fff;border:0;border-radius:999px;padding:.5rem 1.2rem;font:inherit;font-weight:900;cursor:pointer}';
    document.head.appendChild(st);
    var panel = document.createElement('section');
    panel.id = 'mail144-panel';
    panel.setAttribute('aria-label', t257().myMail); /* live257-mail-clean */
    var opts = MEMBERS144.filter(function (m) { return m[0] !== me; })
      .map(function (m) { return '<option value="' + m[0] + '">' + esc144(label144(m[0])) + '</option>'; }).join(''); /* live256-mail-invite-lang */
    var t = t256(); /* live256-mail-invite-lang */
    var photo257 = ls('sahatiPhoto'); /* live257-mail-clean: صورته بلا قلم */
    if (!photo257 && me === 'mohammed-fadi-alhaffar') photo257 = 'mohammed-fadi-alhaffar.jpg';
    var name257 = label144(me) || myName144();
    panel.innerHTML =
      '<div class="mail257-head">' +
      (photo257 ? '<img class="mail257-photo" alt="" src="' + esc144(photo257) + '">'
                : '<span class="mail257-ini" aria-hidden="true">' + esc144((name257 || '?').trim().charAt(0)) + '</span>') +
      '<div class="mail257-name">' + esc144(name257) + '</div>' +
      '<h2>' + t257().myMail + '</h2></div>' +
      '<p style="text-align:center"><button type="button" class="mail144-btn" id="mail174-clean" style="background:#c62828">' + t.clean + '</button></p>' +
      '<div class="mail144-sec" id="mail144-sec-msgs"><h3>' + t257().inbox + '</h3>' +
      '<div id="mail144-list-in"><p>' + t257().noInbox + '</p></div>' +
      '<div id="mail144-invites"><p>' + t.noInvites + '</p></div></div>' +
      '<div class="mail144-sec" id="mail144-sec-outbox"><h3>' + t257().outbox + '</h3>' +
      '<div id="mail144-list-out"><p>' + t257().noOutbox + '</p></div>' +
      '<label>' + t.sendTo + '<select id="mail144-to">' + opts + '</select></label>' +
      '<textarea id="mail144-text" rows="3" placeholder="' + t.writePh + '"></textarea>' +
      '<button type="button" class="mail144-btn" id="mail144-send">' + t.send + '</button>' +
      '<p id="mail144-status" role="status"></p>' +
      '<p><small>' + t.privacy + '</small></p></div>' +
      (hasCards
        ? '<div class="mail144-sec" id="mail144-sec-cards"><h3>' + t.invitesOut + '</h3>' +
          '<p>' + (CARDS144[me] === '∞' ? t.cardsUnlimited : t.cardsN.replace('{n}', CARDS144[me])) + '</p>' +
          '<div id="mail144-cards-slot"></div></div>'
        : '');
    host.appendChild(panel);
    /* بطاقات الدعوة القائمة تسكن قسم «دعواتي للإرسال» */
    var slot = document.getElementById('mail144-cards-slot');
    var cards = document.getElementById('invitation-cards');
    if (slot && cards && cards.parentNode !== slot) slot.appendChild(cards);
    /* قسم الدعوات القديم يسكن «دعوات وصلتني»، وجرسه لا يبقى وحده */
    var oldInv = document.getElementById('invitations');
    var invBox = document.getElementById('mail144-invites');
    if (oldInv && invBox && oldInv.parentNode !== invBox) {
      oldInv.style.cssText = '';
      invBox.appendChild(oldInv);
    }
    var bell = document.querySelector('button[aria-label="دعواتي"]');
    if (bell && bell.parentElement) bell.parentElement.style.display = 'none';
    document.getElementById('mail144-send').addEventListener('click', send144);
    var cl174 = document.getElementById('mail174-clean'); if (cl174) cl174.addEventListener('click', function () { if (confirm(t256().confirmClean)) clean174(); });
    render144();
  }
  function send144() {
    var to = document.getElementById('mail144-to').value;
    var text = (document.getElementById('mail144-text').value || '').trim();
    var status = document.getElementById('mail144-status');
    if (!text) { status.textContent = t256().writeFirst; return; }
    var me = myId144();
    var m = { t: 'mail144', id: 'mail144-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),
      from: myName144(), fromId: me, to: label144(to), toId: to, text: text, ts: Date.now() };
    fetch(FB144 + '/' + encodeURIComponent(m.id) + '.json',
      { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(m) })
      .then(function (r) {
        if (!r.ok) throw new Error('http' + r.status);
        document.getElementById('mail144-text').value = '';
        status.textContent = t256().sentTo.replace('{name}', label144(to));
        poll144();
      }).catch(function () { status.textContent = t256().sendFail; });
  }
  function when144(ts) {
    try { return new Date(ts).toLocaleString(lang256(), { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }); }
    catch (e) { return ''; }
  }
  function render144() {
    try { var saved174 = JSON.parse(localStorage.getItem('invites163') || '[]'); var del0 = deleted174(); saved174.forEach(function (v) { if (v && v.id && del0.indexOf(v.id) < 0 && !invites144.some(function (x) { return x.id === v.id; })) invites144.push(v); }); } catch (e) {}
    var listIn257 = document.getElementById('mail144-list-in'); /* live257-mail-clean */
    var listOut257 = document.getElementById('mail144-list-out');
    if (!listIn257 || !listOut257) return;
    var me = myId144();
    var sorted257 = mail144.slice().sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    var item257 = function (m) {
        var mine = m.fromId === me;
        return '<div class="mail144-item" data-mail144-id="' + esc144(m.id) + '">' +
          '<b>' + (mine ? t256().me + ' ← ' + esc144(label144(m.toId) || name256(m.to)) : esc144(label144(m.fromId) || name256(m.from)) + ' ← ' + t256().toMe) + '</b> ' +
          '<small>' + when144(m.ts) + '</small><br>' + esc144(m.text) +
          (mine ? '' : '<br><button type="button" class="mail144-btn mail144-reply" data-reply-to="' + esc144(m.fromId) + '">' + t256().reply + '</button>') + ' <button type="button" class="mail144-btn mail174-del" data-del174="' + esc144(m.id) + '" style="background:#c62828">' + t256().del + '</button>' +
          '</div>';
    };
    var in257 = sorted257.filter(function (m) { return m.fromId !== me; });
    var out257 = sorted257.filter(function (m) { return m.fromId === me; });
    listIn257.innerHTML = in257.length ? in257.map(item257).join('') : '<p>' + t257().noInbox + '</p>';
    listOut257.innerHTML = out257.length ? out257.map(item257).join('') : '<p>' + t257().noOutbox + '</p>';
    listIn257.querySelectorAll('.mail144-reply').forEach(function (b) {
      b.addEventListener('click', function () {
        var sel = document.getElementById('mail144-to');
        if (sel) sel.value = b.getAttribute('data-reply-to');
        var ta = document.getElementById('mail144-text');
        if (ta) ta.focus();
      });
    });
    [listIn257, listOut257].forEach(function (l257) { l257.querySelectorAll('[data-del174]').forEach(function (b) { b.addEventListener('click', function () { hide174(b.getAttribute('data-del174')); }); }); }); /* live257-mail-clean */
    var invBox = document.getElementById('mail144-invites');
    if (invBox) {
      var oldInv = document.getElementById('invitations');
      var html = invites144.slice().sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); })
        .map(function (v) {
          var fresh = Date.now() - (v.ts || 0) < 30 * 60000;
          return '<div class="mail144-item" data-invite144-id="' + esc144(v.id) + '">' +
            '<b>' + t256().liveFrom.replace('{name}', esc144(name256(v.fromId || v.from || 'المضيف'))) + '</b> <small>' + when144(v.ts) + '</small><br>' +
            (fresh
              ? '<button type="button" class="mail144-accept" data-accept144="' + esc144(v.id) + '">' + t256().accept + '</button>'
              : '<small>' + t256().expired + '</small>') + ' <button type="button" class="mail144-btn mail174-del" data-del174="' + esc144(v.id) + '" style="background:#c62828">' + t256().del + '</button></div>';
        }).join('');
      invBox.innerHTML = (html || '<p>' + t256().noInvites + '</p>');
      if (oldInv) invBox.appendChild(oldInv);
      invBox.querySelectorAll('[data-del174]').forEach(function (b) { b.addEventListener('click', function () { hide174(b.getAttribute('data-del174')); }); });
      invBox.querySelectorAll('[data-accept144]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = invites144.filter(function (x) { return x.id === b.getAttribute('data-accept144'); })[0];
          if (!v) return;
          var mode = String(v.mode || 'visual').split('-')[0];
          var shape = String(v.shape || String(v.mode || '').split('-')[1] || '4');
          var mm = String(v.id).match(/^invite\.[a-z0-9-]+\.(visual|audio)\.([a-z0-9]+)\./);
          if (mm) { mode = mm[1]; shape = mm[2]; }
          try {
            sessionStorage.setItem('dismissedInvite', v.id);
            sessionStorage.setItem('liveGuestAccept', '1');
            sessionStorage.setItem('liveGuestStarted', '1');
            sessionStorage.setItem('liveGuestMode', mode);
            sessionStorage.setItem('liveGuestShape', shape);
            localStorage.setItem('liveChosenShape', shape);
          } catch (e) {}
          location.hash = 'view-live';
          location.reload();
        });
      });
    }
    badge144();
  }
  function poll144() {
    if (document.hidden) return;
    var me = myId144();
    if (!me) return;
    fetch(FB144 + '.json?orderBy=%22ts%22&startAt=' + (Date.now() - 7 * 86400000), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        var mails = [], invs = [], seenInv = {};
        Object.keys(d).forEach(function (k) {
          var m = d[k];
          if (!m) return;
          if (m.t === 'mail144' && (m.toId === me || m.fromId === me)) mails.push(m);
          if (m.t === 'invite' && m.toId === me && m.fromId !== me && !seenInv[m.id]) {
            seenInv[m.id] = 1; invs.push(m);
          }
        });
        /* live163: دعوات presence تُحفظ محلياً في البريد فتبقى بعد إغلاق الشريط */
        try {
          var saved163 = JSON.parse(localStorage.getItem('invites163') || '[]');
          saved163.forEach(function (v) { if (v && v.id && !seenInv[v.id]) { seenInv[v.id] = 1; invs.push(v); } });
        } catch (e) {}
        var del174 = deleted174(); mail144 = mails.filter(function (m) { return del174.indexOf(m.id) < 0; }); invites144 = invs.filter(function (v) { return del174.indexOf(v.id) < 0; });
        build144(); render144();
        fetch(FB144.replace(/\/messages$/, '/presence') + '.json', { cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (pd) {
            if (!pd) return;
            var changed163 = false;
            Object.keys(pd).forEach(function (k) {
              var v = pd[k];
              if (!v || !/^invite\./.test(v.id || '') || v.fromId === me) return;
              var mm = String(v.id).match(/^invite\.([a-z0-9-]+)\.(visual|audio)\.([a-z0-9]+)\./);
              if (!mm || (mm[1] !== 'all' && mm[1] !== me)) return;
              if (Date.now() - (v.ts || 0) > 7 * 86400000) return;
              var rec = { t: 'invite', id: v.id, from: v.from || 'المضيف', fromId: v.fromId, toId: me, mode: mm[2] + '-' + mm[3], shape: parseInt(mm[3], 10) || 4, ts: v.ts };
              try {
                var arr = JSON.parse(localStorage.getItem('invites163') || '[]');
                if (!arr.some(function (x) { return x.id === rec.id; })) { arr.push(rec); localStorage.setItem('invites163', JSON.stringify(arr.slice(-20))); }
              } catch (e) {}
              if (deleted174().indexOf(rec.id) < 0 && !invites144.some(function (x) { return x.id === rec.id; })) { invites144.push(rec); changed163 = true; }
            });
            if (changed163) render144();
          }).catch(function () {});
        if (document.body.getAttribute('data-sahati-view') === 'mail') {
          try { localStorage.setItem('mail144ReadTs', String(Date.now())); } catch (e) {}
          badge144();
        }
      }).catch(function () {});
  }
  window.__sahatiLive144 = true; /* live144-mailbox */
  window.__sahatiLive145 = true; /* live145-nozoom-ring: إطار أخضر أونلاين أحمر أوفلاين فقط */
  window.__sahatiLive146 = true; /* live146-fullframe-fill */
  window.__sahatiLive147 = true; /* live148-pin-source: مصدر عمودي طبيعي مثبّت من أول ثانية، لا قفزة زوم بعد ثانيتين */
  build144(); poll144();
  setInterval(function () { build144(); poll144(); badge144(); }, 3000);
})();

/* live148-8am-camera __sahatiLive148 */
  window.__sahatiLive156 = true; window.__sahatiLive151 = true; window.__sahatiLive152 = true; /* live152-no-donate-overlay live152-zoom-visible */ /* live151-no-double-zoom: كاميرا طبيعية بلا قيود/تحجيم، contain 100% */
  window.__sahatiLive150 = true;
try{window.__sahatiLive148=true;}catch(e){}

/* live151-preview-zoom: تصميم محمد 13:45 — مربعات الشكل على أقصى
   اليمين وشاشة ثانية قدامها بنفس المقاييس فاتحة فيها الكاميرا، يجرّ
   الزوم كما يريد، يثبّت على قرنة تعجبه، ثم ينتقل للبث ويطلع التثبيت
   كما اختاره عند الطرفين. المنزلق في المعاينة/الإعدادات فقط، لا صفحة
   الشات. الافتراضي طبيعي 1، محفوظ، مع إعادة ضبط. الدبل زوم التلقائي
   ممنوع أصلاً (live151-no-double-zoom): هذا زوم يدوي باختياره وحده. */
(function () {
  'use strict';
  if (window.__sahatiLive151Zoom) return;
  window.__sahatiLive151Zoom = true;
  var FB151 = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/messages';
  var SEATS151 = {
    '1': [[0,0,100,100]], '11': [[0,0,100,100]], '12': [[0,0,50,100],[50,0,50,100]], '13': [[0,0,66.667,100],[66.667,0,33.333,50],[66.667,50,33.333,50]], '14': [[0,0,50,50],[50,0,50,50],[0,50,50,50],[50,50,50,50]], '15': [[0,0,50,100],[50,0,25,50],[75,0,25,50],[50,50,25,50],[75,50,25,50]], '16': [[0,0,33.333,50],[33.333,0,33.333,50],[66.667,0,33.333,50],[0,50,33.333,50],[33.333,50,33.333,50],[66.667,50,33.333,50]], '17': [[0,16.667,50,66.667],[50,0,25,33.333],[75,0,25,33.333],[50,33.333,25,33.333],[75,33.333,25,33.333],[50,66.667,25,33.333],[75,66.667,25,33.333]] /* live209-six-guests-half */, '18': [[0,0,25,50],[25,0,25,50],[50,0,25,50],[75,0,25,50],[0,50,25,50],[25,50,25,50],[50,50,25,50],[75,50,25,50]], /* live178-tv-single live179-tv-experimental */ '2': [[0,0,50,100],[50,0,50,100]],
    '3': [[0,0,50,100],[50,0,50,50],[50,50,50,50]],
    '4': [[0,0,50,50],[50,0,50,50],[0,50,50,50],[50,50,50,50]],
    '10': [[0,0,50,50],[50,0,50,50],[0,50,25,25],[25,50,25,25],[50,50,25,25],[75,50,25,25],[0,75,25,25],[25,75,25,25],[50,75,25,25],[75,75,25,25]] /* live162-ten-half */
  };
  function myId151() { try { return localStorage.getItem('sahatiMemberId') || ''; } catch (e) { return ''; } }
  function pinned151() { try { localStorage.removeItem('live151Zoom'); } catch (e) {} return 1; } /* live158-natural-tv */
  window.__live151ZoomById = window.__live151ZoomById || {};
  if (myId151()) window.__live151ZoomById[myId151()] = pinned151();
  function sendZoom151(v) {
    var me = myId151(); if (!me) return;
    window.__live151ZoomById[me] = v;
    var m = { t: 'zoom151', id: 'zoom151-' + me, fromId: me, v: v, ts: Date.now() };
    fetch(FB151 + '/' + encodeURIComponent(m.id) + '.json',
      { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(m) }).catch(function () {});
  }
  function pinZoom151(v) {
    v = Math.min(2, Math.max(1, v || 1)); /* live156-fixed-frame-true-zoom */
    try { localStorage.setItem('live151Zoom', String(v)); } catch (e) {}
    sendZoom151(v);
    /* live153-zoom-wysiwyg: لا إعادة تحميل إطارات عند التثبيت في المعاينة (وميض يثبت/يرجع يفتح)؛ التطبيق أثناء البث فقط وبقيمة متغيرة */
    if (document.getElementById('live-stage') && window.__live151ApplyZoom) window.__live151ApplyZoom();
    return v;
  }
  window.__live151PinZoom = pinZoom151;
  function dims160(shape) { /* live160-stage-16x9: مصدر المعاينة بنسبة مقعد المضيف داخل مسرح 16:9 كالدفع تماماً */
    if (shape === '2' || shape === '3') return { width: 1152, height: 1440, aspectRatio: 0.8 }; /* live170-tall-wide-source */ /* live168-frozen161 */
    if (shape === '10') return { width: 960, height: 1440, aspectRatio: 0.6667 }; /* live168-frozen161 */
    return { width: 1152, height: 1440, aspectRatio: 0.8 };
  }
  function buildPanel151(host) {
    if (!host) return; var existing151=document.getElementById('live151-zoom-panel');
    var shapeNow159 = document.body.dataset.liveShape || '4'; if (!SEATS151[shapeNow159]) shapeNow159 = '4';
    if (existing151 && existing151.dataset.shape159 !== shapeNow159) {
      var oldVid159 = document.getElementById('live151-zoom-video');
      if (oldVid159 && oldVid159.srcObject) oldVid159.srcObject.getTracks().forEach(function (t) { t.stop(); });
      existing151.remove(); existing151 = null;
    }
    if (existing151) { if (existing151.parentNode!==host) { if(host.id==='live-preview') host.insertBefore(existing151,host.firstChild); else host.appendChild(existing151); } return; }
    var draft = pinned151();
    var panel = document.createElement('div');
    panel.id = 'live151-zoom-panel';
    panel.dataset.shape159 = shapeNow159; panel.style.cssText = 'flex-basis:100%;width:100%;margin-top:.8rem;color:#fff;font-weight:800';
    var screens = document.createElement('div');
    screens.id = 'live151-zoom-screens';
    screens.style.cssText = 'display:flex;flex-direction:row;gap:.6rem;width:100%;direction:rtl;align-items:stretch';
    var shapeBox = document.createElement('div');
    shapeBox.id = 'live151-zoom-shape';
    shapeBox.setAttribute('aria-label', 'مربعات الشكل');
    shapeBox.style.cssText = 'flex:1 1 0;aspect-ratio:'+(({'11':'4/5','12':(Math.min(window.innerWidth*0.98,560)/Math.max(1,window.innerHeight/2-54)).toFixed(3), /* live194-two-half-screen: معاينة=بث */'13':'6/5','14':'4/5','15':'8/5','16':'6/5','17':'16/15' /* live209-six-guests-half */,'18':'8/5'})[shapeNow159]||'1/1')+'; /* live179-tv-experimental */ /* live160-stage-16x9 */position:relative;background:#000;border:2px solid #c9a227;border-radius:14px;overflow:hidden;box-sizing:border-box';
    var shape = shapeNow159;
    var seatsPv195=(shape==='12')?(function(){var W195=(window.__live195Stage&&window.__live195Stage.width)||Math.min(window.innerWidth*0.98,560),H195=(window.__live195Stage&&window.__live195Stage.height)||Math.max(1,window.innerHeight/2-54),h195=Math.min(100,(W195/2/0.8)/H195*100),t195=(100-h195)/2;return [[0,t195,50,h195],[50,t195,50,h195]];})():(SEATS151[shape] || SEATS151['4']); /* live195-main-shape-everywhere: معاينة=بث، المربعان الرئيسيان متوسّطان */
    seatsPv195.forEach(function (seat, i) {
      var d = document.createElement('div');
      d.textContent = i === 0 ? 'المضيف' : '+';
      d.style.cssText = 'position:absolute;left:' + seat[0] + '%;top:' + seat[1] + '%;width:' + seat[2] + '%;height:' + seat[3] +
        '%;border:1px solid #c9a227;box-sizing:border-box;display:flex;align-items:center;justify-content:center;color:#e8c766;background:' +
        (i === 0 ? 'rgba(20,83,45,.85)' : '#000');
      shapeBox.appendChild(d);
    });
    var camBox = document.createElement('div');
    camBox.id = 'live151-zoom-camera';
    camBox.setAttribute('aria-label', 'شاشة الكاميرا');
    camBox.style.cssText = 'flex:1 1 0;aspect-ratio:'+(({'11':'4/5','12':(Math.min(window.innerWidth*0.98,560)/Math.max(1,window.innerHeight/2-54)).toFixed(3), /* live194-two-half-screen: معاينة=بث */'13':'6/5','14':'4/5','15':'8/5','16':'6/5','17':'16/15' /* live209-six-guests-half */,'18':'8/5'})[shapeNow159]||'1/1')+'; /* live179-tv-experimental */ /* live160-stage-16x9 */position:relative;background:#000;border:2px solid rgb(34,197,94);border-radius:14px;overflow:hidden;box-sizing:border-box';
    /* live160-stage-16x9: صندوق الكاميرا مسرح 16:9 بنفس مقاييس صندوق
       الشكل، وصورة المضيف في مقعده الأول بهندسته نفسها وبقية المقاعد
       سوداء بإطار أخضر و+، فالمعاينة هي البث قبل بدئه. */
    seatsPv195.forEach(function (seat, i) {
      var cell159 = document.createElement('div');
      cell159.style.cssText = 'position:absolute;left:' + seat[0] + '%;top:' + seat[1] + '%;width:' + seat[2] + '%;height:' + seat[3] +
        '%;border:1px dashed #22c55e;box-sizing:border-box;display:flex;align-items:center;justify-content:center;color:#22c55e;background:#000;overflow:hidden';
      if (i === 0) cell159.id = 'live160-preview-host-seat'; else cell159.textContent = '+';
      camBox.appendChild(cell159);
    });
    var vid = document.createElement('canvas'); /* live161-canvas-crop: المعاينة نفس Canvas البث */
    vid.id = 'live151-zoom-video';
    vid.width=960; vid.height=['11','12','13','14','15','16','17','18'].indexOf(shape)>-1?1200: /* live195-main-shape-everywhere */ /* live194-two-half-screen */ /* live179-tv-experimental */Math.round(960/(SEATS151[shape][0][2]/SEATS151[shape][0][3])); /* live168-frozen161 live178-tv-single */
    vid.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000;transform:scaleX(-1)' /* live268-full-bleed */ /* live168-mirror: معاينة محمد يمينه يمين */; /* live160-stage-16x9: cover واحد كالبث، بلا تحويل ولا زوم */
    camBox.querySelector('#live160-preview-host-seat').appendChild(vid);
    screens.appendChild(shapeBox); /* أقصى اليمين */
    screens.appendChild(camBox);   /* قدامها بنفس المقاييس */
    panel.appendChild(screens);
    if(['11','12','13','14','15','16','17','18'].indexOf(shape)>-1){var fb181=document.createElement('button');fb181.type='button';fb181.id='live181-flag-btn';fb181.textContent='🏳️ أعلام المقاعد';fb181.setAttribute('aria-label','اختيار علم كل مقعد');fb181.style.cssText='display:block;margin:.6rem auto 0;padding:.55rem 1.1rem;border-radius:999px;border:2px solid #c9a227;background:#0b6e4f;color:#fff;font:inherit;font-weight:900;cursor:pointer';fb181.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();if(window.__live181OpenFlagPanel)window.__live181OpenFlagPanel(panel,(SEATS151[shape]||[]).length);});panel.appendChild(fb181);} /* live181: زر العلم بالمعاينة فقط، وفي البث الأعلام تحت الصورة فقط */
    /* live158-natural-tv: لا شريط زوم ولا أزرار زوم نهائياً */
    if (host.id==='live-preview') host.insertBefore(panel, host.firstChild); else host.appendChild(panel); /* live152-zoom-visible */
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: dims160(shape).width }, height: { ideal: dims160(shape).height }, aspectRatio: { ideal: dims160(shape).aspectRatio } }, audio: false }) /* live175-upright-no-rotate */ /* live161-canvas-crop: نفس مصدر وقصّ البث */
        .then(function (stream) { window.__live281PreviewStream=stream; panel._stream281=stream; /* live281-two-fix: معاينة مكررة تُغلق قبل صورتان */
          var srcVid=document.createElement('video');srcVid.muted=true;srcVid.playsInline=true;srcVid.srcObject=stream;srcVid.play();
          var R=['11','12','13','14','15','16','17','18'].indexOf(shape)>-1?0.8: /* live195-main-shape-everywhere */ /* live194-two-half-screen */SEATS151[shape][0][2]/SEATS151[shape][0][3] /* live179-tv-experimental */,ctx=vid.getContext('2d'),raf=0; /* live178-tv-single */
          var draw=function(){if(!panel.isConnected)return;var sw=srcVid.videoWidth,sh=srcVid.videoHeight;
            if(sw&&sh){var cw,ch,src171=srcVid,sw171=sw,sh171=sh; /* live175-upright-no-rotate: لا دوران أبداً كالبث تماماً */
              /* live176-zoom-out live175-smooth-fill live171-tall-single: إبعاد الزوم شوي — الإطار كاملاً أصغر فيظهر الجسم أكثر كالفيديوهات الطبيعية، بلا قصّ وجه ولا مدّ ولا خطوط ولا وجه مكرر؛ ما حوله غسل لوني ناعم مموّه بقوة */
              var zoom176=(['11','12','13','14','15','16','17','18'].indexOf(shape)>-1?0.94:(R<0.6?0.88:0.94)),fit176=Math.min(vid.width/sw171,vid.height/sh171)*zoom176 /* live194-two-half-screen */,dw176=sw171*fit176,dh176=sh171*fit176,dx176=(vid.width-dw176)/2,dy176=(vid.height-dh176)*0.32,blur176=Math.max(24,Math.round(vid.width/6));
              if(['11','12','13','14','15','16','17','18'].indexOf(shape)>-1&&parseInt(shape,10)<20){var barH189= /* live233-true-fullscreen */Math.min(Math.round(vid.height*0.22),Math.max(Math.round(dy176),72)); /* live195-main-shape-everywhere */ /* live194-two-half-screen */dy176=barH189+Math.max(0,(vid.height-2*barH189-dh176)/2);} /* live190-picture-centered: المعاينة كالبث — توسيط الصورة بين الشريطين بنفس مقاسها وزومها */
              /* live177-no-blur-fill: المعاينة كالبث — الطويل بلا تشفير فوق وتحت، خلفية صلبة وبنفس الزوم والموضع */
              if(R<0.6||['11','12','13','14','15','16','17','18'].indexOf(shape)>-1){ctx.fillStyle='#04150d';ctx.fillRect(0,0,vid.width,vid.height);}else{ /* live178-tv-single live179-tv-experimental: معاينة بلا تشفير */
              var bg176=Math.max(vid.width/sw171,vid.height/sh171)*1.18,bw176=sw171*bg176,bh176=sh171*bg176;
              ctx.save();try{ctx.filter='blur('+blur176+'px)';}catch(e176){}
              ctx.drawImage(src171,0,0,sw171,sh171,(vid.width-bw176)/2,(vid.height-bh176)/2,bw176,bh176);
              ctx.restore();ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fillRect(0,0,vid.width,vid.height);}
              ctx.drawImage(src171,0,0,sw171,sh171,dx176,dy176,dw176,dh176);
              var bars181p=(['11','12','13','14','15','16','17','18'].indexOf(shape)>-1&&parseInt(shape,10)<20&&window.__live181DrawBars)? /* live233-true-fullscreen */window.__live181DrawBars(ctx,vid.width,vid.height,dy176,dh176,(window.__live181SeatFlags&&window.__live181SeatFlags[0])||'SY'):null; /* live181-channel-flag-bars: معاينة=بث */
              (function(){var cell=camBox.querySelector('#live160-preview-host-seat');if(!cell)return;var ov=cell.querySelector('#live181-preview-bars');if(!bars181p){if(ov)ov.remove();return;}
                if(!ov){ov=document.createElement('div');ov.id='live181-preview-bars';ov.innerHTML='<div class="live181-pv-top">قناة المنهج الكوني القرآني</div><canvas class="live181-pv-bottom"></canvas>';cell.appendChild(ov);}
                var sig=bars181p.flag+'|'+bars181p.topH+'|'+bars181p.botH+'|'+cell.clientWidth;
                ov.style.cssText='position:absolute;inset:0;z-index:11;pointer-events:none;overflow:hidden';
                if(ov.dataset.sig181===sig)return;ov.dataset.sig181=sig;
                var top=ov.querySelector('.live181-pv-top'),bot=ov.querySelector('.live181-pv-bottom');
                top.style.cssText='position:absolute;left:0;top:0;width:100%;height:'+(bars181p.topH/vid.height*100)+'%;background:#14915e;color:#ffe9a8;border-bottom:2px solid #c9a227;display:flex;align-items:center;justify-content:center;font-weight:900;white-space:nowrap;overflow:hidden;direction:rtl;font-size:'+Math.max(8,cell.clientWidth*0.052)+'px';
                bot.style.cssText='position:absolute;left:0;bottom:0;width:100%;height:'+(bars181p.botH/vid.height*100)+'%;display:block';
                bot.width=960;bot.height=bars181p.botH;
                if(window.__live181DrawBottomBar)window.__live181DrawBottomBar(bot.getContext('2d'),960,0,bot.height,bars181p.flag);
              })();
                window.__live162PreviewSource={bars181:bars181p,w:sw171,h:sh171,canvasW:vid.width,canvasH:vid.height,ratio:R,mode:(['11','12','13','14','15','16','17','18'].indexOf(shape)>-1?'tv179':(shape==='11'?'tv178':(R<0.6?'tall177':'zoom176'))),noBlur177:(R<0.6||['11','12','13','14','15','16','17','18'].indexOf(shape)>-1),tv178:shape==='11',tv179:['11','12','13','14','15','16','17','18'].indexOf(shape)>-1,upright173:true,zoom176:zoom176,fgRatio176:+(dw176/vid.width).toFixed(3)};
              window.__live161PreviewSource=window.__live162PreviewSource;}
            raf=requestAnimationFrame(draw);};
          draw();
          var stop151 = setInterval(function () {
            if (!panel.isConnected || document.getElementById('live-stage')) { /* live281-two-fix */
              clearInterval(stop151);cancelAnimationFrame(raf);
              stream.getTracks().forEach(function (t) { t.stop(); });
            }
          }, 700);
        }).catch(function () {});
    }
  }
  window.__live281StopPreview=function(){try{if(window.__live281PreviewStream)window.__live281PreviewStream.getTracks().forEach(function(t){try{t.stop();}catch(e){}});}catch(e){}window.__live281PreviewStream=null;var p=document.getElementById('live151-zoom-panel');if(p)p.remove();}; /* live281-two-fix */
  function ensureZoom151() {
    if(document.getElementById('live-stage')){window.__live281StopPreview();return;} /* live281-two-fix: لا كاميرا معاينة أثناء البث */
    var entry = document.getElementById('live-preview');
    if (entry && entry.classList.contains('open')) buildPanel151(entry);
    else buildPanel151(document.getElementById('live-preview124-tools'));
  }
  window.__live151EnsureZoom = ensureZoom151;
  function poll151() { ensureZoom151(); } /* live158-natural-tv: لا رسائل زوم */
  setInterval(poll151, 1500);
  poll151();
})();

/* live152-no-donate-overlay live152-zoom-visible __sahatiLive152 */
(function(){'use strict';if(window.__sahatiLive152Css)return;window.__sahatiLive152Css=true;window.__sahatiLive152=true;
var st=document.createElement('style');st.id='live152-fix';st.textContent=
'.donate-card,.donate-box{display:none!important}'+
'#live-preview.open{max-height:none!important;overflow:visible!important}'+
'#live151-zoom-panel{display:block!important;visibility:visible!important;position:relative!important;z-index:5!important}'+
'#live151-zoom-range{min-height:44px!important}'+
'#live151-zoom-pin,#live151-zoom-reset{min-height:44px!important}';
(document.head||document.documentElement).appendChild(st);
function clean152(){document.querySelectorAll('.donate-card,.donate-box').forEach(function(e){e.remove();});}
clean152();setInterval(clean152,500);})();

/* live153-zoom-wysiwyg live153-no-extra-preview live153-fixed-frame __sahatiLive153 */
(function(){'use strict';if(window.__sahatiLive153Css)return;window.__sahatiLive153Css=true;window.__sahatiLive153=true;
var st=document.createElement('style');st.id='live153-fix';st.textContent=
/* صندوقا المعاينة والكاميرا فقط: حذف صندوق معاينة الشاشة الإضافي تحتها */
'#live-preview #live-preview-grid,#live-preview #live-preview-chat{display:none!important}';
(document.head||document.documentElement).appendChild(st);})();


/* live156-fixed-frame-true-zoom live156-no-extra-preview __sahatiLive156 */
(function(){'use strict';if(window.__sahatiLive156Css)return;window.__sahatiLive156Css=true;window.__sahatiLive156=true;
function clean154(){document.querySelectorAll('#live-preview-grid,#live-preview-chat').forEach(function(e){e.remove();});}
clean154();setInterval(clean154,500);})();


/* live156-fill-no-bars live158-natural-tv live158-match-preview live158-no-zoom-ui live158-no-extra-preview __sahatiLive158 */
(function(){'use strict';if(window.__sahatiLive158Css)return;window.__sahatiLive158Css=true;window.__sahatiLive158=true;
try{localStorage.removeItem('live151Zoom');}catch(e){}
function clean157(){document.querySelectorAll('#live-preview-grid,#live-preview-chat,#live151-zoom-range,#live151-zoom-pin,#live151-zoom-reset,#live151-zoom-value').forEach(function(e){e.remove();});}
clean157();setInterval(clean157,500);})();


/* live160-stage-16x9 live160-natural-tv live160-no-zoom-ui live160-no-extra-preview __sahatiLive160 */
(function(){'use strict';if(window.__sahatiLive160Css)return;window.__sahatiLive160Css=true;window.__sahatiLive160=true;
var st=document.createElement('style');st.id='live160-fix';st.textContent=
'body:not([data-live-mode="audio"]) #live-stage{flex:none!important;aspect-ratio:1/1!important;height:auto!important;max-height:none!important}'+ /* live160-natural-source */
'body[data-live-mode="audio"] #live-stage{aspect-ratio:1/1!important}'+
'#live-grid{width:100%!important;height:100%!important;aspect-ratio:auto!important}'+'#live151-zoom-shape,#live151-zoom-camera{aspect-ratio:1/1!important}'+
    'body[data-live-shape="11"] #live151-zoom-shape,body[data-live-shape="11"] #live151-zoom-camera,body[data-live-shape="14"] #live151-zoom-shape,body[data-live-shape="14"] #live151-zoom-camera{aspect-ratio:4/5!important}'+ /* live178-tv-single live179-tv-experimental */
'body[data-live-shape="15"] #live151-zoom-shape,body[data-live-shape="15"] #live151-zoom-camera,body[data-live-shape="18"] #live151-zoom-shape,body[data-live-shape="18"] #live151-zoom-camera{aspect-ratio:8/5!important}'+ /* live194-two-half-screen: معاينة الثنائي بنسبة مسرحه */
'body[data-live-shape="13"] #live151-zoom-shape,body[data-live-shape="13"] #live151-zoom-camera,body[data-live-shape="16"] #live151-zoom-shape,body[data-live-shape="16"] #live151-zoom-camera{aspect-ratio:6/5!important}'+
'body[data-live-shape="17"] #live151-zoom-shape,body[data-live-shape="17"] #live151-zoom-camera{aspect-ratio:16/15!important} /* live209-six-guests-half */'+
'#live-shape-picker .shape-grid{width:38px!important;height:22px!important}'+
'#live-preview #live-preview-grid,#live-preview #live-preview-chat{display:none!important}';
(document.head||document.documentElement).appendChild(st);
try{localStorage.removeItem('live151Zoom');}catch(e){}
function clean159(){document.querySelectorAll('#live-preview-grid,#live-preview-chat,#live151-zoom-range,#live151-zoom-pin,#live151-zoom-reset,#live151-zoom-value,.donate-card,.donate-box').forEach(function(e){if(e.closest('#live-preview,#live-room,#live-panel'))e.remove();});}
clean159();setInterval(clean159,500);})();

/* live168-frozen161 live168-mirror __sahatiLive168 live164-tall-full live162-tall-natural live162-ten-half live162-quality live161-canvas-crop live161-square-stage live161-no-zoom-ui live161-no-extra-preview __sahatiLive162 __sahatiLive161 */ window.__sahatiLive162=true;window.__sahatiLive168=true;window.__sahatiLive169=true;window.__sahatiLive170=true;window.__sahatiLive171=true;window.__sahatiLive172=true;window.__sahatiLive173=true; /* live175-upright-no-rotate */ /* live172-sticky-invite-bar live172-online-everywhere */ /* live171-tall-single live171-no-tilt live170-tall-natural live170-member-host-plus */ /* live169-remote-retry live169-count */
(function(){'use strict';if(window.__sahatiLive161Css)return;window.__sahatiLive161Css=true;window.__sahatiLive161=true;
var st=document.createElement('style');st.id='live161-fix';st.textContent=
'#live-stage{aspect-ratio:1/1!important;max-height:none!important}'+
'#live151-zoom-shape,#live151-zoom-camera{aspect-ratio:1/1!important}'+
    'body[data-live-shape="11"] #live151-zoom-shape,body[data-live-shape="11"] #live151-zoom-camera,body[data-live-shape="14"] #live151-zoom-shape,body[data-live-shape="14"] #live151-zoom-camera{aspect-ratio:4/5!important}'+ /* live178-tv-single live179-tv-experimental */
'body[data-live-shape="15"] #live151-zoom-shape,body[data-live-shape="15"] #live151-zoom-camera,body[data-live-shape="18"] #live151-zoom-shape,body[data-live-shape="18"] #live151-zoom-camera{aspect-ratio:8/5!important}'+ /* live194-two-half-screen: معاينة الثنائي بنسبة مسرحه */
'body[data-live-shape="13"] #live151-zoom-shape,body[data-live-shape="13"] #live151-zoom-camera,body[data-live-shape="16"] #live151-zoom-shape,body[data-live-shape="16"] #live151-zoom-camera{aspect-ratio:6/5!important}'+
'body[data-live-shape="17"] #live151-zoom-shape,body[data-live-shape="17"] #live151-zoom-camera{aspect-ratio:16/15!important} /* live209-six-guests-half */'+
'#live-shape-picker .shape-grid{width:36px!important;height:36px!important}';
(document.head||document.documentElement).appendChild(st);
try{localStorage.removeItem('live151Zoom');}catch(e){}})();

try{window.__sahatiLive174=true;}catch(e){} /* live174-sahati-items */
try{window.__sahatiLive175=true;window.__sahatiLive176=true;window.__sahatiLive177=true;window.__sahatiLive178=true;window.__sahatiLive179=true;window.__sahatiLive180=true;window.__sahatiLive181=true; /* live180-guest-sees-both */}catch(e){} /* live175-smooth-fill live176-zoom-out live177-no-blur-fill live178-tv-single */

/* live186-picker-inside-gold: محمد 25 كانون الأول 18:18 — أيقونات عدد
   المستضافين والمعاينة خارجة برات الخط الذهبي؛ كلهم دايقين شوي وكلهم
   جوات الخط الذهبي. الأعمدة minmax(0,1fr) فلا تتمدد بمقاس المحتوى،
   والأزرار بعرض عمودها بلا حد أدنى، وصف المعاينة والمجدول داخل الإطار. */
(function(){'use strict';if(window.__sahatiLive186)return;window.__sahatiLive186=true;
var st=document.createElement('style');st.id='live186-picker-inside-gold';st.textContent=
'#live-shape-picker{box-sizing:border-box!important;max-width:100%!important;overflow:hidden!important}'+
'#live-shape-picker button[data-shape]{max-width:100%!important;min-width:0!important;box-sizing:border-box!important;justify-self:stretch!important}'+
'#live-shape-picker #live-preview-row124{box-sizing:border-box!important;max-width:100%!important;min-width:0!important}'+
'#live-preview-row124 button{flex:1 1 0!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;padding:.7rem .25rem!important}'+
'#live-shape-picker #live-sched134-box{box-sizing:border-box!important;max-width:100%!important;min-width:0!important}'+
'#live-shape-picker #live-preview{box-sizing:border-box!important;max-width:100%!important;min-width:0!important}';
(document.head||document.documentElement).appendChild(st);})();

/* live187-bars-equal-flag-inside: محمد 25 كانون الأول 18:42 — الخط الأخضر
   اللي عليه العلم أكبر من اللي فوق؛ الشريطان قد بعض بتصغير اللي تحت
   (اللي فوق ممتاز لا يُكبَّر)، والعلم أصغر من الخط وداخل المستطيل
   بهامش من كل الجهات، لا ملزوق بأطرافه. مقاييس الصورة لا تُلمس. */
(function(){'use strict';if(window.__sahatiLive187)return;window.__sahatiLive187=true;})();

/* live188-solo-default: محمد 25 كانون الأول 19:05 — الضيف الواحد كان
   مفعّلاً أصفر عند الدخول؛ صار كل الضيوف مطفيين والمفعّل أوتوماتيكياً
   البث المباشر الفردي لوحده، بلا أيقونة جديدة وبلا تغيير شكل الشاشة. */
(function(){'use strict';if(window.__sahatiLive188)return;window.__sahatiLive188=true;})();

/* live189-picture-down-no-black: محمد 25 كانون الأول 19:31 — خط أسود
   فوق الشريط الأخضر السفلي؛ نُزّلت الصورة ضمن الإطار نفسه بلا لعب
   بالزوم حتى التصقت بالشريط السفلي وزال الفراغ، والشريطان بقيا
   قد بعض وبنفس ارتفاعهما. */
(function(){'use strict';if(window.__sahatiLive189)return;window.__sahatiLive189=true;})();

/* live190-picture-centered: محمد 25 كانون الأول 19:52 — بعد تنزيل
   الصورة صار الخط الأسود من فوق؛ وُسّطت الصورة بين الشريطين
   الأخضرين بنفس مقاسها وزومها، فالأسود فوقها قد اللي تحتها. */
(function(){'use strict';if(window.__sahatiLive190)return;window.__sahatiLive190=true;})();


/* live194-fullscreen-solo-only + live232-fullscreen-host: محمد 27 كانون
   الأول 04:02-04:04 CET — وضع ملء الشاشة خيار من الأساس جنب عدد
   الضيوف: المضيف منفرد قد الشاشة كاملة، ويستضيف من داخله واحداً
   حتى ستة ومربعاتهم عمود على الطرف راكبة فوق صورته، بلا ما يرجع
   من ملء الشاشة وبلا ما تصغر صورته. المشاهد والضيف يريان التركيب
   نفسه ملء الشاشة. خروج المضيف يرجّع الشكل المعتمد بعدد الجالسين،
   وخروج الضيف/المشاهد تصغير محلي فقط. طبقة ثابتة بلا
   requestFullscreen كما كان، والشات فوقها من تحت. */
(function(){'use strict';if(window.__sahatiLive194)return;window.__sahatiLive194=true;window.__sahatiLive195=true;window.__sahatiLive196=true;window.__sahatiLive197=true;window.__sahatiLive198=true;window.__sahatiLive201=true;window.__sahatiLive203=true;window.__sahatiLive204=true;window.__sahatiLive216=true;window.__sahatiLive232=true;window.__sahatiLive233=true;/* live232-fullscreen-host live233-true-fullscreen */ /* live198-member-photo */ /* live197-member-circle */ /* live196-member-page */ /* live195-main-shape-everywhere */
var css=document.createElement('style');css.id='live194-style';
css.textContent=
'#live-own-tap{left:auto!important;right:8px!important}'+
'#live-fullscreen194{display:block;position:absolute;top:8px;left:8px;z-index:13;background:rgba(0,0,0,.55);color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:999px;padding:.3rem .7rem;cursor:pointer;font:inherit;font-size:.78rem;font-weight:800;-webkit-tap-highlight-color:transparent}'+
'#live-invite232{display:block;position:absolute;top:48px;left:8px;z-index:13;background:rgba(20,83,45,.88);color:#ffe9a8;border:2px solid #c9a227;border-radius:999px;padding:.35rem .8rem;cursor:pointer;font:inherit;font-size:.85rem;font-weight:900;-webkit-tap-highlight-color:transparent}'+ /* live232-fullscreen-host: استضافة من داخل ملء الشاشة */
'body[data-live-shape="20"] #live-own-tap,body[data-live-shape="21"] #live-own-tap,body[data-live-shape="22"] #live-own-tap,body[data-live-shape="23"] #live-own-tap,body[data-live-shape="24"] #live-own-tap,body[data-live-shape="25"] #live-own-tap,body[data-live-shape="26"] #live-own-tap{display:none!important}'+ /* live232-fullscreen-host */
/* live195-main-shape-everywhere: لا contain للثنائي، مربعه الرئيسي كالفرادي */
'body.live191-full{overflow:hidden!important}'+
'body.live191-full #live-room{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-height:none!important;z-index:9999!important;background:#000!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;padding:0!important;margin:0!important;box-sizing:border-box!important}'+
'body.live191-full #live-stage{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;aspect-ratio:auto!important;flex:none!important;margin:0!important;border:0!important;border-radius:0!important;z-index:10000!important}'+
'body.live191-full #live127-topbar,body.live191-full #live127-members,body.live191-full #live-toprow133{display:none!important}'+
'body.live191-full #live-under124{position:fixed!important;left:0!important;right:0!important;bottom:0!important;z-index:10001!important;width:100%!important;max-width:560px!important;margin:0 auto!important;padding:0 6px 6px!important;box-sizing:border-box!important;background:transparent!important}'+
'body.live191-full #live-chat-log{max-height:26dvh!important;background:rgba(0,0,0,.35)!important}'+
/* live233-true-fullscreen: محمد 27 كانون الأول 04:49 CET — ملء الشاشة
   فعلاً: لا رأس موقع ولا أخضر ولا أي شيء، الشاشة كلها صورة المضيف
   ومربعات الضيوف راكبة فوقها، وأيقونتا الاستضافة والخروج فقط. */
'body.live233-true-full #live-under124{display:none!important}'+
'body.live233-true-full #live181-bars-overlay,body.live233-true-full #live127-topbar,body.live233-true-full #live127-members,body.live233-true-full #live-toprow133,body.live233-true-full #live-own-tap,body.live233-true-full .live130-dot{display:none!important}'+
'body.live233-true-full #live-stage{background:#000!important;border:0!important;border-radius:0!important;box-shadow:none!important}'+
'body.live233-true-full #live-grid{border:0!important;background:transparent!important}'+
'body.live233-true-full #live-fullscreen194{top:10px;left:10px;background:rgba(0,0,0,.45);font-size:.85rem;padding:.4rem .85rem}'+
'body.live233-true-full #live-invite232{top:56px;left:10px;background:rgba(0,0,0,.45);border-color:rgba(255,255,255,.55);color:#fff}'+ /* live234-fullscreen-clean-invite */
'body.live233-true-full #live-grid{display:none!important}'+ /* live234-fullscreen-clean-invite: لا مستطيل غامق فوق الصورة */
'body.live233-true-full #live-fullscreen194,body.live233-true-full #live-invite232{z-index:10002!important;pointer-events:auto!important;touch-action:manipulation!important}';
(document.head||document.documentElement).appendChild(css);
function shape232(){return document.body.dataset.liveShape||'';}
function solo194(){return shape232()==='11';}
function fullShape232(){var n=parseInt(shape232(),10);return n>=20&&n<=29;}
function role232(){if(window.__live126Role)return window.__live126Role;try{if(sessionStorage.getItem('liveGuestStarted')==='1')return 'guest';}catch(e){}return '';}
var dismissed232=false;
function setFull194(stage,on){
  /* live236-no-fullscreen-lock: تبديل الصنف بنفس الحالة قد يولّد سجل
     تغيير يوقظ مراقب ensure235؛ لا تبديل إلا عند تغيّر فعلي */
  if(document.body.classList.contains('live191-full')!==!!on)document.body.classList.toggle('live191-full',on);
  var wantTrue236=!!(on&&fullShape232());
  if(document.body.classList.contains('live233-true-full')!==wantTrue236)document.body.classList.toggle('live233-true-full',wantTrue236); /* live233-true-fullscreen */
  if(on){
    if(!stage.__ph194){stage.__ph194=document.createComment('live194-stage');stage.parentNode.insertBefore(stage.__ph194,stage);document.body.appendChild(stage);
      var u=document.getElementById('live-under124');if(u){u.__ph194=document.createComment('live194-under');u.parentNode.insertBefore(u.__ph194,u);document.body.appendChild(u);stage.__u194=u;}}
    var fit=function(){stage.style.setProperty('position','fixed','important');stage.style.setProperty('inset','0','important');stage.style.setProperty('margin','0','important');stage.style.setProperty('width','100vw','important');stage.style.setProperty('height','100dvh','important');stage.style.setProperty('aspect-ratio','auto','important');};
    fit();stage.__fit194=setInterval(fit,400);
  }else{
    if(stage.__fit194){clearInterval(stage.__fit194);stage.__fit194=null;}
    if(stage.__ph194&&stage.__ph194.parentNode){stage.__ph194.parentNode.insertBefore(stage,stage.__ph194);stage.__ph194.remove();stage.__ph194=null;
      if(stage.__u194&&stage.__u194.__ph194&&stage.__u194.__ph194.parentNode){stage.__u194.__ph194.parentNode.insertBefore(stage.__u194,stage.__u194.__ph194);stage.__u194.__ph194.remove();stage.__u194.__ph194=null;stage.__u194=null;}}
    stage.style.removeProperty('height');stage.style.setProperty('position','relative','important');stage.style.removeProperty('inset');stage.style.setProperty('margin','0 auto','important');stage.style.setProperty('width','min(98vw,560px)','important');stage.style.setProperty('aspect-ratio',fullShape232()?'215/466':'4/5','important'); /* live232-fullscreen-host */
  }
  var b=document.getElementById('live-fullscreen194');
  if(b){b.textContent=on?'⛶ تصغير':'⛶ ملء الشاشة';b.setAttribute('aria-pressed',on?'true':'false');}
}
function exit232(stage){
  if(fullShape232()&&role232()==='host'){
    var guests=Math.max(String(window.__sahatiStageGuests||'').split(',').filter(Boolean).length,(window.__remote164Listing||[]).length);
    var back=guests?String(Math.min(17,11+guests)):'11'; /* live232-fullscreen-host: الخروج يرجّع الشكل المعتمد سليماً */
    if(window.__live181ApplyShape)window.__live181ApplyShape(back);
    else{document.body.dataset.liveShape=back;try{localStorage.setItem('liveChosenShape',back);}catch(e){}}
  }else if(fullShape232()){dismissed232=true;}
  setFull194(stage,false);
}
function setProp235(el,k,v){if(el.style.getPropertyValue(k)!==v||el.style.getPropertyPriority(k)!=='important')el.style.setProperty(k,v,'important');} /* live235-no-observer-loop */
function fixPush234(){ /* live234-fullscreen-clean-invite + live235-no-dark-rectangle: إطار الكاميرا بهندسة مقعد الشكل الحالي لا الهندسة القديمة المكتوبة عليه؛ محمد 06:04 CET المستطيل الغامق الخفيف فوق يسار ملء الشاشة بقي لأن الإطار احتفظ بمقعد الشكل السابق نصف الشاشة */
  var pf=document.getElementById('live-push-frame');
  if(!pf)return;
  var sh235=parseInt(shape232(),10);
  if(sh235>=11){
    var seats235=window.__live235Seats?window.__live235Seats(shape232()):null;
    var seat235=seats235?seats235[role232()==='guest'?Math.min(1,seats235.length-1):0]:null;
    if(role232()==='guest'&&sh235>=20&&seats235&&seats235.length<2)seat235=[75.5,3.5,23,13.26]; /* live249-guest-seat-fullscreen: صورة الضيف بعموده لا تغطي المضيف ولو الشكل لسا 20 */
    if(seat235){
      setProp235(pf,'left',seat235[0]+'%');setProp235(pf,'top',seat235[1]+'%');
      setProp235(pf,'width',seat235[2]+'%');setProp235(pf,'height',seat235[3]+'%');
    }
  }else if(pf.style.left&&pf.style.width){
    setProp235(pf,'left',pf.style.left);setProp235(pf,'top',pf.style.top);
    setProp235(pf,'width',pf.style.width);setProp235(pf,'height',pf.style.height);
  }
  setProp235(pf,'pointer-events','none');
}
function ensure194(){
  fixPush234();
  var stage=document.getElementById('live-stage');
  var old=document.getElementById('live-fullscreen194');
  var inv=document.getElementById('live-invite232');
  dismissed232=false; /* live280-guest-flip: ملء الشاشة لا تصغير فيه أبداً، الشكل يُختار قبل البث ويُغيَّر من الصفحة السابقة، فلا يضيع الضيف ولا يعجز عن الرجوع */
  if(old)old.remove(); /* live282-services-all: لا زر ملء الشاشة/تصغير داخل البث بأي شكل، الشكل يُختار قبل البث ويُغيَّر من الصفحة السابقة */
  if(!stage){if(inv)inv.remove();return;}
  if(!solo194()&&!fullShape232()){
    if(document.body.classList.contains('live191-full'))setFull194(stage,false);
    else{document.body.classList.remove('live191-full');document.body.classList.remove('live233-true-full');} /* live233-true-fullscreen */
    /* live282-services-all: الاستضافة للمضيف بكل الأشكال، داخل قائمة خدمات */
    var wantInv282=role232()==='host';
    if(wantInv282&&(!inv||inv.parentNode!==stage)){
      if(inv)inv.remove();
      var ib282=document.createElement('button');ib282.type='button';ib282.id='live-invite232';
      ib282.textContent='＋ استضافة';ib282.setAttribute('aria-label','استضافة عضو من داخل البث');
      var openInv282=function(ev){ev.preventDefault();ev.stopPropagation();if(window.__live126PlusTap)window.__live126PlusTap();};
      ib282.addEventListener('pointerdown',openInv282);ib282.onclick=openInv282;
      stage.appendChild(ib282);
    }else if(!wantInv282&&inv)inv.remove();
    return;
  }
  if(fullShape232()&&!dismissed232&&!document.body.classList.contains('live191-full'))setFull194(stage,true); /* live232-fullscreen-host: يدخل ملء الشاشة وحده عند المضيف والضيف والمشاهد */
  var wantTrue236b=!!(fullShape232()&&document.body.classList.contains('live191-full')); if(document.body.classList.contains('live233-true-full')!==wantTrue236b)document.body.classList.toggle('live233-true-full',wantTrue236b); /* live236-no-fullscreen-lock live233-true-fullscreen: الشاشة كلها صورة المضيف والمربعات فوقها، عند المضيف والضيف والمشاهد */
  var grid237=document.getElementById('live-grid'); /* live237-no-rectangle: شبكة المقاعد مخفية فعلاً بملء الشاشة الصافي */
  if(grid237){if(document.body.classList.contains('live233-true-full'))setProp235(grid237,'display','none');
    else if(grid237.style.getPropertyValue('display')==='none')grid237.style.removeProperty('display');}
  /* live282-services-all: لا زر ملء/تصغير فرادي أيضاً */
  var wantInv=role232()==='host'; /* الاستضافة بكل الأشكال داخل خدمات */
  if(wantInv&&(!inv||inv.parentNode!==stage)){
    if(inv)inv.remove();
    var ib=document.createElement('button');ib.type='button';ib.id='live-invite232';
    ib.textContent='＋ استضافة';ib.setAttribute('aria-label','استضافة عضو من داخل البث');
    var openInv234=function(ev){ev.preventDefault();ev.stopPropagation();if(window.__live126PlusTap)window.__live126PlusTap();}; /* live234-fullscreen-clean-invite: كبسة الاستضافة تفتح لوحة الدعوة فعلاً */
    ib.addEventListener('pointerdown',openInv234);ib.onclick=openInv234;
    stage.appendChild(ib);
  }else if(!wantInv&&inv)inv.remove();
}
var pend194=false; /* live236-no-fullscreen-lock: مراقب مجدول بمؤقّت لا مهمة دقيقة */
new MutationObserver(function(){if(pend194)return;pend194=true;setTimeout(function(){pend194=false;ensure194();},30);}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-live-shape']});
setInterval(ensure194,500);
ensure194();
})();

/* live198-member-photo: صورة العضو اللي حاططها على جهازه تُرفع وحدها عند فتح
   ساحتي وتطلع عند محمد بالأعضاء وبصفحة العضو. (ملف sahati-members.js القديم
   فيه خطأ تركيبي قديم فلا يعمل أصلاً؛ لم نفعّله كله حتى لا ينكسر الموجود.) */
(function(){'use strict';if(window.__live198MemberPhoto)return;window.__live198MemberPhoto=true;
var DB198='https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/members';
function c198(v){return String(v||'').trim().toLowerCase().replace(/\s+/g,' ').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي');}
function f198(v){return c198(v).split(' ')[0]||'';}
var SLUG198={'ايهاب':'ehab','فوزان':'fawzan','يزيد':'fusion','لين':'lain','نوف':'nouf','ابو':'abu-mohannad','محمد':'mohammed-fadi-alhaffar','بسام':'bassam-mustafa','عزيز':'aziz-labrahmi','deniz':'deniz','rabia':'rabia','رابيا':'rabia','ايوب':'ayoub-safari','issam':'issam'}; /* live250-rabia-member */ /* live288-members */
function ownName198(){try{return (localStorage.getItem('sahatiName')||localStorage.getItem('arenaName')||'').trim();}catch(e){return '';}}
function upload198(name,dataUrl){
  var keyName=name.trim().toLowerCase(),h=5381;
  for(var i=0;i<keyName.length;i++)h=((h<<5)+h+keyName.charCodeAt(i))>>>0;
  return fetch(DB198+'/m-'+h.toString(36)+'.json',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name,photo:dataUrl,ts:Date.now()})});
}
function shrink198(src,cb){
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
function uploadExisting198(){
  try{
    var name=ownName198(),src=localStorage.getItem('sahatiPhoto')||'';
    if(!name||!/^data:image\//.test(src))return;
    var mark=name+'|'+src.length+'|'+src.slice(-24);
    if(localStorage.getItem('sahatiPhotoSent198')===mark)return;
    shrink198(src,function(dataUrl){
      upload198(name,dataUrl).then(function(r){
        if(r&&r.ok){try{localStorage.setItem('sahatiPhotoSent198',mark);}catch(e){}}
      }).catch(function(){});
    });
  }catch(e){}
}
function watch198(){
  var input=document.getElementById('photo-input');
  if(!input||input.getAttribute('data-photo198'))return;
  input.setAttribute('data-photo198','1');
  /* الالتقاط قبل معالج الصفحة الذي يفرّغ input.value */
  input.addEventListener('change',function(){
    var file=input.files&&input.files[0];if(!file)return;
    var reader=new FileReader();
    reader.onload=function(){
      var name=ownName198();if(!name)return;
      shrink198(String(reader.result||''),function(dataUrl){
        upload198(name,dataUrl).then(function(r){
          if(r&&r.ok){try{localStorage.setItem('sahatiPhotoSent198',name+'|'+String(reader.result).length+'|'+String(reader.result).slice(-24));}catch(e){}}
        }).catch(function(){});
      });
    };
    reader.readAsDataURL(file);
  },true);
}
function apply198(members){
  document.querySelectorAll('.member-chip,[data-sahati-member-name]').forEach(function(card){
    var slug=card.getAttribute('data-member-id')||'';
    var names=[card.getAttribute('data-sahati-member-name')||''];
    card.querySelectorAll('b,strong,h2,h3,h4').forEach(function(el){names.push(el.textContent||'');});
    var m=null;
    members.forEach(function(x){
      if(!x.photo)return;
      if(slug&&SLUG198[f198(x.name)]===slug)m=x;
      else if(names.some(function(n){return n&&(c198(n)===c198(x.name)||f198(n)===f198(x.name));}))m=x;
    });
    if(!m)return;
    var img=card.querySelector('img');
    if(!img){
      img=document.createElement('img');img.className='sahati-member-photo';
      img.style.cssText='width:40px;height:40px;border-radius:50%;object-fit:cover;display:block;margin:0 auto';
      card.insertBefore(img,card.firstChild);
      card.querySelectorAll('div,span').forEach(function(el){
        if(!el.children.length&&(el.textContent||'').trim().length<=2&&!el.classList.contains('sahati-corner-dot')&&!el.classList.contains('sahati-presence-dot'))el.style.display='none';
      });
    }
    if(img.getAttribute('src')!==m.photo){img.src=m.photo;img.alt=m.name;}
  });
}
function read198(){
  fetch(DB198+'.json',{cache:'no-cache'}).then(function(r){return r.json();}).then(function(j){
    var members=[];Object.keys(j||{}).forEach(function(k){if(j[k]&&j[k].name&&j[k].photo)members.push(j[k]);});
    if(members.length)apply198(members);
  }).catch(function(){});
}
function init198(){watch198();uploadExisting198();read198();setInterval(function(){watch198();read198();},4000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init198);else init198();
})();

/* live235-fullscreen-chat-icons: محمد 27 كانون الأول 05:37 CET خطوة
   بخطوة — المداخلة المكتوبة بملء الشاشة تطلع فوق الصورة بأسفل
   الشاشة واضحة ومقروءة، وأيقونات بيضاء على جهة: مشاركة، قلب،
   إعجاب، متل صورة الشيخ بتيك توك، صغيرة وواضحة لعين ضعيفة وتعمل
   فعلاً. ملء الشاشة الصافي باقٍ: لا رأس ولا أخضر، والشات والأيقونات
   طبقة شفافة فوق الصورة فقط، وعمود الضيوف على اليمين لا يُمسّ
   فالأيقونات على اليسار. */
(function(){'use strict';if(window.__sahatiLive235)return;window.__sahatiLive235=true;
var css=document.createElement('style');css.id='live235-style';
css.textContent=
'body.live233-true-full #live-under124{display:block!important;left:0!important;right:auto!important;width:calc(100vw - 78px)!important;max-width:560px!important;z-index:10003!important;padding:0 8px 10px!important}'+
'body.live233-true-full #live-chat-log,body.live233-true-full #live-toprow133{display:none!important}'+
'body.live233-true-full #live-chat-row124{margin-top:0!important}'+
'body.live233-true-full #live-like-btn,body.live233-true-full #live-share-btn128{display:none!important}'+
'#live235-chat{position:fixed;left:8px;bottom:76px;z-index:10003;width:min(calc(100vw - 94px),520px);max-height:34dvh;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;gap:4px;pointer-events:none;direction:rtl}'+
'#live235-chat p{margin:0;background:rgba(0,0,0,.45);color:#fff;border-radius:12px;padding:6px 10px;font-size:1rem;line-height:1.5;text-shadow:0 1px 2px #000;word-break:break-word}'+
'#live235-chat p b{color:#ffe9a8}'+
'#live235-icons{position:fixed;left:10px;bottom:92px;z-index:10004;display:flex;flex-direction:column;gap:14px;align-items:center}'+
'#live235-icons button{width:54px;height:54px;border-radius:50%;border:2px solid rgba(255,255,255,.85);background:rgba(0,0,0,.45);color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:0;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'+
'#live235-icons svg{width:26px;height:26px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
'#live235-icons .live235-lab{font-size:.62rem;font-weight:800;color:#fff;line-height:1;text-shadow:0 1px 2px #000}'+
'#live235-icons .live235-count{font-size:.7rem;font-weight:900;color:#ffe9a8;line-height:1;text-shadow:0 1px 2px #000}'+
'.live235-heart{position:fixed;left:26px;bottom:250px;z-index:10005;font-size:30px;color:#e02424;text-shadow:0 1px 4px #000;pointer-events:none;animation:live235rise 2.4s ease-out forwards}'+ /* live237-red-heart: محمد 07:50 CET القلب أحمر، اللايك أصفر كما هو */
'#live235-heart svg{fill:#e02424;stroke:#e02424}'+
'@keyframes live235rise{0%{transform:translateY(0) scale(.7);opacity:0}15%{opacity:1}100%{transform:translateY(-260px) translateX(18px) scale(1.25);opacity:0}}';
(document.head||document.documentElement).appendChild(css);
window.__live235Float=function(type){
  if(!document.body.classList.contains('live233-true-full'))return;
  var h=document.createElement('span');h.className='live235-heart';
  h.textContent=type==='liveheart'?'❤️':'👍'; /* live237-red-heart */
  document.body.appendChild(h);setTimeout(function(){h.remove();},2500);
};
function svg235(paths){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+paths+'</svg>';}
function ensure235(){
  var on=document.body.classList.contains('live233-true-full')&&!!document.getElementById('live-stage');
  var icons=document.getElementById('live235-icons');
  var chat=document.getElementById('live235-chat');
  if(!on){if(icons)icons.remove();if(chat)chat.remove();return;}
  if(!chat){chat=document.createElement('div');chat.id='live235-chat';chat.setAttribute('aria-label','مداخلات البث');document.body.appendChild(chat);}
  var log=document.getElementById('live-chat-log');
  if(log){
    var lines=[].slice.call(log.querySelectorAll('p')).slice(-4);
    var sig=lines.map(function(p){return p.textContent;}).join('|');
    if(chat.dataset.sig!==sig){chat.dataset.sig=sig;chat.innerHTML='';
      lines.forEach(function(p){var c=p.cloneNode(true);c.removeAttribute('style');chat.appendChild(c);});}
  }
  if(!icons){
    icons=document.createElement('div');icons.id='live235-icons';
    var defs=[
      ['live235-share','مشاركة',svg235('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>'),function(){
        var b=document.getElementById('live-share-btn128');if(b)b.click();
      }],
      ['live235-heart','قلب',svg235('<path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.3 3.5 6.4 5.7 4.5 8.2 4.5c1.6 0 3 .8 3.8 2 .8-1.2 2.2-2 3.8-2 2.5 0 4.7 1.9 4.7 4.8 0 3.9-3.5 7.2-8.5 11.2z"/>'),function(){
        if(window.__live235Send)window.__live235Send('liveheart');
      }],
      ['live235-like','إعجاب',svg235('<path d="M7 21V10M7 10l4.2-6.2c1.6 0 2.6 1.1 2.4 2.7L13 10h6.2c1.2 0 2 1 1.7 2.1l-1.2 6C19.4 19.4 18.4 20 17.1 20H7z"/>'),function(){
        if(window.__live235Send)window.__live235Send('livelike');
        else{var b=document.getElementById('live-like-btn');if(b)b.click();}
      }]
    ];
    defs.forEach(function(d){
      var b=document.createElement('button');b.type='button';b.id=d[0];
      b.setAttribute('aria-label',d[1]);b.title=d[1];
      b.innerHTML=d[2]+'<span class="live235-lab">'+d[1]+'</span>'+(d[0]==='live235-like'?'<span class="live235-count" id="live235-like-count"></span>':'');
      var act=function(ev){ev.preventDefault();ev.stopPropagation();d[3]();};
      b.addEventListener('pointerdown',act);
      icons.appendChild(b);
    });
    document.body.appendChild(icons);
  }
  var likeBtn=document.getElementById('live-like-btn');
  var count=document.getElementById('live235-like-count');
  if(likeBtn&&count){var m=(likeBtn.textContent||'').match(/\d+/);var v235=m?m[0]:'';
    if(count.textContent!==v235)count.textContent=v235;} /* live235-no-observer-loop: كتابة العدد نفسه كل مرة كانت تشغّل مراقب التغييرات بحلقة لا تنتهي */
}
var pend235=false; /* live236-no-fullscreen-lock: مراقب مجدول بمؤقّت لا مهمة دقيقة */
new MutationObserver(function(){if(pend235)return;pend235=true;setTimeout(function(){pend235=false;ensure235();},30);}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-live-shape']});
setInterval(ensure235,500);
ensure235();
})();

/* live255-auto-record-all: محمد 27 كانون الأول 22:34 CET: التسجيل
   تلقائياً على كل البثوث بلا زر تسجيل، مجرد ما يبلش البث هو عم
   يتسجل وينزل كاملاً على جهاز صاحب البث وهو حر يحذفه. عمّم استثناءه
   السابق لبثه على كل مضيف بقراره الصريح. العدّاد والحجم ظاهران
   للمضيف بلا زر يوقفه بالغلط، والضيوف لا يسجلون بث غيرهم.
   live238-flip-camera + live238-record: محمد 27 كانون الأول 08:05-08:08 CET
   افتتاح الموقع منتصف ليل رأس السنة: أيقونة صغيرة بالبث تعكس الكاميرا
   (أمامية/خلفية) دون الخروج من البث، بكل الأشكال وملء الشاشة، وزر
   تسجيل يحفظ بثه كاملاً من بدايته لنهايته على هاتفه مهما طال — استثناء
   صريح منه لقاعدة لا تسجيل، لبثه هو. التسجيل يبدأ وحده مع بدء بثه
   المضيف حتى لا يفوته أوله، وكبسة الزر توقفه وتنزّل الملف، وانتهاء
   البث يحفظه أيضاً. الصورة من لوحة البث نفسها فلا ينقطع التسجيل عند
   عكس الكاميرا، والصوت يُعاد وصله بالتيار الجديد. */
(function(){'use strict';if(window.__sahatiLive238)return;window.__sahatiLive238=true;
var L238={ar:['تسجيل تلقائي','يسجّل','حفظ التسجيل','إيقاف التسجيل','ابدأ التسجيل'],
en:['Auto recording','Recording','Save recording','Stop recording','Start recording'],
it:['Registrazione automatica','Registrazione','Salva registrazione','Ferma registrazione','Avvia registrazione'],
ru:['Автозапись','Идёт запись','Сохранить запись','Остановить запись','Начать запись'],
he:['הקלטה אוטומטית','מקליט','שמור הקלטה','עצור הקלטה','התחל הקלטה'],
de:['Automatische Aufnahme','Aufnahme läuft','Aufnahme speichern','Aufnahme stoppen','Aufnahme starten'],
fr:['Enregistrement automatique','Enregistrement','Enregistrer le fichier','Arrêter l’enregistrement','Démarrer l’enregistrement'],
uk:['Автозапис','Йде запис','Зберегти запис','Зупинити запис','Почати запис']}; /* live280-two-pictures: لا عكس كاميرا */
function lang238(){var L='ar';try{L=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||document.documentElement.lang||'ar';}catch(e){}L=String(L).slice(0,2).toLowerCase();return L238[L]?L:'ar';}
var css=document.createElement('style');css.id='live238-style';
css.textContent=
'#live238-tools{position:fixed;left:10px;top:104px;z-index:10004;display:flex;flex-direction:column;gap:8px;align-items:flex-start}'+
'body:not(.live233-true-full) #live238-tools{top:auto;bottom:150px}'+
'#live238-tools button{border:2px solid rgba(255,255,255,.7);background:rgba(0,0,0,.55);color:#fff;border-radius:999px;padding:.42rem .8rem;font:inherit;font-size:.85rem;font-weight:900;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;text-shadow:0 1px 2px #000}'+
'#live238-rec{border:2px solid rgba(255,255,255,.7);background:rgba(176,0,32,.88);color:#fff;border-radius:999px;padding:.42rem .8rem;font:inherit;font-size:.85rem;font-weight:900;text-shadow:0 1px 2px #000;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;white-space:nowrap}'+ /* live279-record-toggle: العدّاد زر إيقاف/بدء التسجيل بيد المضيف */
'#live238-rec.recording238{background:rgba(176,0,32,.88);border-color:#fff}'+ /* live278-live-services: مستطيل العدّاد يبقى أحمر، نقطته تخضر أثناء التسجيل */
'#live238-save{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:10006;background:#0b3d2a;border:3px solid #c9a227;border-radius:18px;padding:14px 18px;color:#fff;text-align:center;font-weight:800;max-width:92vw}'+
'#live238-save a{display:inline-block;margin-top:8px;background:#c40000;color:#fff;border-radius:999px;padding:.7rem 1.4rem;text-decoration:none;font-weight:900}';
(document.head||document.documentElement).appendChild(css);

var rec238=null,chunks238=[],started238=0,timer238=0,actx238=null,dest238=null,srcNode238=null;
var recCanvas238=null,recDraw238=0,mimeSaved238=''; /* live251-record-full */
/* live283-live-rule: «بث مباشر مرئي غير مسجل» — اختيار المضيف
   المحفوظ (localStorage) يبدأ به userStopped238 فلا تسجيل تلقائياً،
   النقطة حمراء وزر خدمات «ابدأ التسجيل»؛ بلا كبسه يسجّل وحده كما كان */
function preStop283(){try{return localStorage.getItem('live283PreStopRec')==='1';}catch(e){return false;}}
window.__live283PreStopOn=preStop283;
var userStopped238=preStop283(),session238=false,bytes238=0;
window.__live238Recording=false;
function fmt238(ms){var s=Math.floor(ms/1000);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;
  return (h?h+':':'')+String(m).padStart(2,'0')+':'+String(x).padStart(2,'0');}
function mime238(){
  /* live266-camera-portrait: webm أولاً — mp4 كان يجمّد المقاطع
     فيبقى الحجم صفراً؛ webm يتدفق كل ثانية على أندرويد */
  var list=['video/webm;codecs=vp8,opus','video/webm;codecs=vp9,opus','video/webm',
    'video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4'];
  for(var i=0;i<list.length;i++){try{if(window.MediaRecorder&&MediaRecorder.isTypeSupported(list[i]))return list[i];}catch(e){}}
  return '';
}
function connectAudio238(stream){
  if(!actx238||!dest238||!stream)return;
  try{if(srcNode238)srcNode238.disconnect();}catch(e){}
  try{srcNode238=actx238.createMediaStreamSource(stream);srcNode238.connect(dest238);}catch(e){}
}
window.__live238OnStream=function(stream){ if(rec238)connectAudio238(stream); };
function save238(blob,mime){
  var ext=mime.indexOf('mp4')>-1?'mp4':'webm';
  var d=new Date(),pad=function(n){return String(n).padStart(2,'0');};
  var name='live-'+d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'-'+pad(d.getHours())+pad(d.getMinutes())+'.'+ext;
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
  var t=L238[lang238()];
  var old=document.getElementById('live238-save');if(old)old.remove();
  var box=document.createElement('div');box.id='live238-save';
  box.innerHTML='⏺ '+(blob.size/1048576).toFixed(1)+' MB<br>';
  var link=document.createElement('a');link.href=url;link.download=name;link.textContent='⬇ '+t[2]+' ('+name+')';
  box.appendChild(link);
  var x=document.createElement('button');x.type='button';x.textContent='✕';
  x.style.cssText='display:block;margin:8px auto 0;background:none;border:0;color:#ffe9a8;font:inherit;font-weight:900;cursor:pointer';
  x.addEventListener('click',function(){box.remove();});
  box.appendChild(x);document.body.appendChild(box);
  window.__live238Saved={name:name,size:blob.size,mime:mime,durationMs:started238?Date.now()-started238:0,chunks:window.__live251ChunkCount||0}; /* live251-record-full */
  started238=0;bytes238=0; /* live255-auto-record-all: البث التالي يبدأ عدّاده وحجمه من الصفر */
}
function stopRec238(){
  if(!rec238)return;
  var r=rec238;rec238=null;clearInterval(timer238);clearInterval(recDraw238);
  try{if(r.state==='recording'&&r.requestData)r.requestData();}catch(e){} /* live251-record-full: آخر مقطع قبل الإيقاف */
  try{r.stop();}catch(e){}
}
/* live251-record-full: محمد 20:26 سجّل دقيقة ونص وطلع سبع ثواني.
   إعادة بدء البث داخلياً (endLive صامتاً عند startLive) كانت توقف
   التسجيل وتصفّر مقاطعه فيبقى آخر مقطع وحده. الصامت لا يقطع شيئاً:
   التسجيل والمقاطع والجلسة تكمل، والإنهاء الحقيقي وحده يحفظ كله. */
window.__live238OnEnd=function(silent251){ if(silent251)return; stopRec238(); session238=false; userStopped238=preStop283(); }; /* live283-live-rule: البث التالي يحترم إيقاف قبل البث */
function startRec238(keep251){
  if(rec238)return true; /* live251-record-full: لا تصفير مقاطع؛ live255-auto-record-all: لا مسجّل ثانٍ فوق الأول */
  if(!window.MediaRecorder)return false;
  var srcCanvas251=window.__live238Canvas&&window.__live238Canvas();
  if(!srcCanvas251||!srcCanvas251.captureStream)return false;
  /* لوحة تسجيل خاصة ترسم لوحة البث الحالية كل إطار، فتبديل لوحة
     البث عند إعادة البدء أو عكس الكاميرا لا يجمّد التسجيل ولا يقطعه */
  if(!recCanvas238){recCanvas238=document.createElement('canvas');
    /* live266-camera-portrait: لوحة تسجيل أصغر ثابتة 540 عرضاً،
       رسمها وترميزها أسرع فلا تختنق المقاطع ويبقى الحجم صفراً */
    var rw266=540;recCanvas238.width=rw266;
    recCanvas238.height=Math.max(2,Math.round(rw266*(srcCanvas251.height||1280)/(srcCanvas251.width||720)));}
  /* live263-record-not-black: إيهاب سجّل وطلع الفيديو أسود.
     لوحة التسجيل ثابتة الأبعاد طوال التسجيل (تغيير أبعاد لوحة
     captureStream يقتل المسار فيطلع أسود)، وترسم كل إطار:
     خلفية ضبابية من لوحة البث تملأ، وفوقها اللوحة كاملة
     contain بلا قصّ ولا تمديد، فالمركّب كما يراه المضيف.
     رسم فوري قبل بدء المسجّل وعدّاد إطارات وبكسلات للفحص. */
  var drawRec263=function(){try{var c=window.__live238Canvas&&window.__live238Canvas();
    if(!c||!c.width||!c.height)return;
    var x=recCanvas238.getContext('2d'),W=recCanvas238.width,H=recCanvas238.height;
    /* live269-back-send: بلا blur كل إطار — لوحة البث cover تملأ،
       رسمها مرة واحدة contain بنفس النسبة يكفي ولا يجمّد الصورة */
    var fg=Math.min(W/c.width,H/c.height),fw=c.width*fg,fh=c.height*fg;
    if(fw<W-1||fh<H-1){x.fillStyle='#000';x.fillRect(0,0,W,H);}
    x.drawImage(c,(W-fw)/2,(H-fh)/2,fw,fh);
    var st=window.__live263RecStats=window.__live263RecStats||{draws:0,nonBlack:0,srcW:0,srcH:0};
    st.draws++;st.srcW=c.width;st.srcH=c.height;
    if(st.draws%5===1){try{var px=x.getImageData(Math.floor(W/2),Math.floor(H/2),1,1).data;
      if(px[0]+px[1]+px[2]>24)st.nonBlack++;}catch(e263){}}
  }catch(e){}};
  window.__live263DrawRec=drawRec263;
  drawRec263();
  clearInterval(recDraw238);
  recDraw238=setInterval(drawRec263,42); /* live269-back-send: رسم تسجيل 24 إطاراً */
  var canvas=recCanvas238;
  var stream;
  try{stream=canvas.captureStream(30);}catch(e){return false;}
  try{
    actx238=actx238||new (window.AudioContext||window.webkitAudioContext)();
    if(actx238.state==='suspended')actx238.resume();
    dest238=actx238.createMediaStreamDestination();
    connectAudio238(window.__live238MicStream&&window.__live238MicStream());
    dest238.stream.getAudioTracks().forEach(function(t){stream.addTrack(t);});
  }catch(e){}
  var mime=mime238();
  try{
    rec238=new MediaRecorder(stream,{mimeType:mime||undefined,
      videoBitsPerSecond:2500000,audioBitsPerSecond:128000});
  }catch(e){try{rec238=new MediaRecorder(stream);}catch(e2){rec238=null;return false;}}
  if(!keep251){chunks238=[];bytes238=0;started238=Date.now();} /* live251-record-full */
  mimeSaved238=mime||mimeSaved238;
  var myRec251=rec238;
  rec238.ondataavailable=function(ev){if(ev.data&&ev.data.size){chunks238.push(ev.data);bytes238+=ev.data.size;}window.__live266RecStats={bytes:bytes238,chunks:chunks238.length,mime:myRec251.mimeType||mimeSaved238,state:myRec251.state,bitrate:2500000};paint238();}; /* live266-camera-portrait: حجم التسجيل يكبر ويُرى */
  rec238.onstop=function(){
    if(rec238===myRec251)rec238=null;
    if(session238&&!userStopped238&&started238){ /* توقف وحده أثناء البث: أكمل بنفس المقاطع */
      setTimeout(function(){if(session238&&!userStopped238)startRec238(true);},300);return;}
    window.__live251ChunkCount=chunks238.length;
    var blob=new Blob(chunks238,{type:myRec251.mimeType||mimeSaved238||'video/webm'});
    chunks238=[];save238(blob,blob.type||mimeSaved238);
  };
  rec238.start(1000); /* live266-camera-portrait: مقاطع كل ثانية فلا يبقى MB صفراً */
  window.__live238Recording=true;
  timer238=setInterval(paint238,1000);
  paint238();
  return true;
}
window.addEventListener('beforeunload',function(e){
  if(rec238){e.preventDefault();e.returnValue='';}
});
function paint238(){
  var b=document.getElementById('live238-rec');if(!b)return;
  var t=L238[lang238()];
  if(rec238){b.classList.add('recording238');b.setAttribute('aria-pressed','true');
    b.textContent='🟢 '+t[3]+' '+fmt238(Date.now()-started238) /* live279-record-toggle: إيقاف التسجيل والعدّاد شغال */+' · '+(bytes238<1048576?Math.round(bytes238/1024)+' KB':(bytes238/1048576).toFixed(1)+' MB');}
  else{b.classList.remove('recording238');b.setAttribute('aria-pressed','false');b.textContent='🔴 '+t[4];} /* live279-record-toggle: نقطة حمراء وابدأ التسجيل */
  window.__live238Recording=!!rec238;
}
/* live279-record-toggle: محمد 28 كانون الأول 18:47 CET — التسجيل
   يبدأ وحده مع البث خدمةً للمضيف لا فرضاً عليه؛ كبس زر العدّاد
   بقائمة خدمات يوقف التسجيل ويحفظ الملف على جهازه، والنقطة ترجع
   حمراء والزر يصير «ابدأ التسجيل» فيبدأ تسجيلاً جديداً متى شاء.
   ميزة عن تيك توك حيث لا يحفظ الناس بثوثهم. */
function toggleRec279(){
  if(rec238){userStopped238=true;stopRec238();window.__live238Recording=false;paint238();return false;}
  userStopped238=false;var ok279=startRec238(false);paint238();return ok279;
}
window.__live279ToggleRecord=toggleRec279;
/* live283-live-rule: اختيار «غير مسجل» بصفحة المعاينة يصل هنا:
   تحفظ الاختيار وتضبط userStopped238 فيبدأ البث بلا تسجيل (نقطة
   حمراء، حضور المضيف r0 للضيف، و«ابدأ التسجيل» بخدمات يبدأ يدوياً
   عبر toggleRec279)؛ إطفاؤها يعيد التسجيل التلقائي الأخضر.
   الصوتي يسجّل بنفس المسجّل فينطبق عليه نفس الإيقاف. */
window.__live283PreStop=function(on283){
  try{localStorage.setItem('live283PreStopRec',on283?'1':'0');}catch(e){}
  if(!rec238){userStopped238=!!on283;window.__live238Recording=false;paint238();}
  return preStop283();
};
function ensure238(){
  var role=window.__live238Role?window.__live238Role():(window.__live126Role||'');
  var on=!!document.getElementById('live-stage')&&(role==='host'||role==='guest');
  var tools=document.getElementById('live238-tools');
  if(!on){if(tools)tools.remove();if(!role&&!rec238){session238=false;userStopped238=preStop283();}return;} /* live283-live-rule: صفحة المعاينة لا تمسح اختيار الإيقاف */ /* live251-record-full */
  if(!tools){
    tools=document.createElement('div');tools.id='live238-tools';
    /* live280-two-pictures: لا زر عكس كاميرا أبداً */
    document.body.appendChild(tools);
  }
  /* live255-auto-record-all: مؤشر التسجيل للمضيف وحده، عدّاد وحجم
     بلا أي زر، فلا يوقفه بالغلط؛ والضيف لا مؤشر عنده ولا تسجيل */
  var recInd=document.getElementById('live238-rec');
  if(role==='host'&&!recInd){
    var tt2=L238[lang238()];
    recInd=document.createElement('button');recInd.type='button';recInd.id='live238-rec';
    recInd.setAttribute('aria-label',tt2[3]);recInd.title=tt2[3];
    recInd.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();toggleRec279();}); /* live279-record-toggle */
    tools.appendChild(recInd);paint238();
  }else if(role!=='host'&&recInd){recInd.remove();}
  /* التسجيل يبدأ وحده مع بث كل مضيف ويكمل لآخره، وإن تعثر بدؤه
     أول لحظة يُعاد حتى يبدأ، بنفس المقاطع إن كان بدأ قبلاً */
  if(role==='host'){
    var canvas=window.__live238Canvas&&window.__live238Canvas();
    if(canvas){var keep255=session238&&!!started238;session238=true;if(!rec238&&!userStopped238)startRec238(keep255);} /* live279-record-toggle: إيقاف المضيف يبقى حتى يبدأه بنفسه */
  }
}
var pend238=false;
new MutationObserver(function(){if(pend238)return;pend238=true;setTimeout(function(){pend238=false;ensure238();},30);})
  .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-live-shape']});
setInterval(ensure238,700);
ensure238();
})();

/* live259-guest-self-fullscreen: محمد بصور هاتفين 27 كانون الأول
   23:47 CET — هو مضيف بملء الشاشة شايف حاله وشايف إيهاب بمربع
   فوق والتسجيل شغال، وإيهاب ضيف شايف محمد ملء الشاشة بس ما شايف
   حاله، عنده بس نقطة خضرا فوق. السبب: فيديو المضيف الكامل عند
   الضيف طبقة z-index 10 (live249) ومربع الضيف نفسه z-index 9،
   فصورة المضيف غطّت مربع الضيف كله وبقيت النقطة. الآن مربع الضيف
   نفسه فوق صورة المضيف بإطار أبيض متل مقعده عند المضيف، بلا كسر
   شكل ملء الشاشة المعتمد ولا التسجيل عند المضيف وحده ولا عكس
   الكاميرا ولا القلب والمشاركة والإعجاب والمداخلات. */
(function(){'use strict';if(window.__live259GuestSelf)return;window.__live259GuestSelf=true;
function role259(){if(window.__live126Role)return window.__live126Role;try{if(sessionStorage.getItem('liveGuestStarted')==='1')return 'guest';}catch(e){}return '';}
function set259(el,k,v){if(el.style.getPropertyValue(k)!==v||el.style.getPropertyPriority(k)!=='important')el.style.setProperty(k,v,'important');}
function fix259(){
  var pf=document.getElementById('live-push-frame');
  if(!pf)return;
  var sh=parseInt(document.body.dataset.liveShape||'',10);
  var guestFull=role259()==='guest'&&sh>=20&&sh<=29&&document.body.classList.contains('live233-true-full');
  if(guestFull){
    /* فوق فيديو المضيف الكامل (10) وتحت الأيقونات واللوحات */
    set259(pf,'z-index','11');
    set259(pf,'opacity','1');
    set259(pf,'outline','3px solid rgba(255,255,255,.85)');
    set259(pf,'outline-offset','-3px');
    set259(pf,'border-radius','10px');
    set259(pf,'box-sizing','border-box');
    /* هندسة عمود الضيوف نفسها متل عند المضيف إن لم تُضبط بعد */
    var st=document.getElementById('live-stage');
    if(st){var r=pf.getBoundingClientRect(),sr=st.getBoundingClientRect();
      if(sr.width>0&&(r.width>sr.width*0.4||r.height>sr.height*0.4)){
        set259(pf,'left','75.5%');set259(pf,'top','3.5%');
        set259(pf,'width','23%');set259(pf,'height','13.26%');
      }}
  }else if(pf.style.getPropertyValue('z-index')==='11'){
    pf.style.removeProperty('z-index');pf.style.removeProperty('outline');
    pf.style.removeProperty('outline-offset');pf.style.removeProperty('border-radius');
  }
}
setInterval(fix259,300);
fix259();
})();

/* live259-end-leave-send: محمد 27 كانون الأول 23:48 CET — التسجيل
   كان شغال بس ما انحفظ لأنه ما في زر إنهاء البث بملء الشاشة،
   واضطر يصغر ويطلع من الموقع كله؛ زر الإنهاء كان بالمعاينة وحدها
   ومخفياً بملء الشاشة. الآن زر واضح للمضيف «إنهاء البث» بملء
   الشاشة وكل الأشكال، كبسه ينهي البث ويحفظ التسجيل كاملاً وينزله
   عند المضيف وحده، وللضيف «مغادرة البث». والسهم الأخضر المنحني
   بأسفل الشاشة هو إرسال المداخلة، كان بلا كلمة ويسكت إن الحقل
   فاضي فسأل محمد شو هو؛ صار «إرسال» مبيناً، وكبسه والحقل فاضي
   يفتح الحقل وينبه، لا سهم بلا عمل. */
(function(){'use strict';if(window.__live259EndLeave)return;window.__live259EndLeave=true;
var L259={ar:['إنهاء البث','مغادرة البث','إرسال'],en:['End live','Leave live','Send'],
it:['Termina diretta','Lascia diretta','Invia'],ru:['Завершить эфир','Покинуть эфир','Отправить'],
he:['סיים שידור','עזוב שידור','שלח'],de:['Live beenden','Live verlassen','Senden'],
fr:['Terminer le direct','Quitter le direct','Envoyer'],uk:['Завершити ефір','Покинути ефір','Надіслати']};
function lang259(){var L='ar';try{L=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||document.documentElement.lang||'ar';}catch(e){}L=String(L).slice(0,2).toLowerCase();return L259[L]?L:'ar';}
function role259b(){if(window.__live126Role)return window.__live126Role;try{if(sessionStorage.getItem('liveGuestStarted')==='1')return 'guest';}catch(e){}return '';}
var css259=document.createElement('style');css259.id='live259-style';
css259.textContent=
'#live259-end{border:2px solid #fff!important;background:#b00020!important;color:#fff!important;border-radius:999px;padding:.5rem 1rem;font:inherit;font-size:.95rem;font-weight:900;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;text-shadow:0 1px 2px #000;box-shadow:0 2px 10px rgba(0,0,0,.45)}'+
'#live-chat-send{background:#16a34a!important;color:#fff!important;border:2px solid #fff!important;border-radius:999px!important;padding:.45rem .9rem!important;font-size:1rem!important;font-weight:900!important;min-height:44px!important;box-shadow:0 2px 8px rgba(0,0,0,.4)!important;pointer-events:auto!important;touch-action:manipulation}';
(document.head||document.documentElement).appendChild(css259);
function ensure259(){
  var tools=document.getElementById('live238-tools');
  var role=role259b();
  var on=!!document.getElementById('live-stage')&&(role==='host'||role==='guest');
  var btn=document.getElementById('live259-end');
  if(on&&tools){
    var t=L259[lang259()];
    var label='⏹ '+(role==='host'?t[0]:t[1]);
    if(!btn){
      btn=document.createElement('button');btn.type='button';btn.id='live259-end';
      btn.addEventListener('click',function(ev){
        ev.preventDefault();ev.stopPropagation();
        if(window.endLive)window.endLive(); /* ينهي ويحفظ التسجيل كاملاً عند المضيف */
      });
      tools.appendChild(btn);
    }
    if(btn.textContent!==label)btn.textContent=label;
    btn.setAttribute('aria-label',role==='host'?t[0]:t[1]);
    btn.title=role==='host'?t[0]:t[1];
  }else if(btn){btn.remove();}
  var send=document.getElementById('live-chat-send');
  if(send){
    var st=L259[lang259()][2];
    var want='↩ '+st;
    if(send.textContent!==want)send.textContent=want;
    /* ستايل الزر الأصلي inline بـ!important فيُكتب فوقه بنفس القوة */
    [['background','#16a34a'],['color','#fff'],['border','2px solid #fff'],
     ['border-radius','999px'],['padding','.45rem .9rem'],['font-size','1rem'],
     ['font-weight','900'],['min-height','44px'],['pointer-events','auto']].forEach(function(kv){
      if(send.style.getPropertyValue(kv[0])!==kv[1])send.style.setProperty(kv[0],kv[1],'important');});
    send.setAttribute('aria-label',st);send.title=st;
    if(!send.dataset.live259){
      send.dataset.live259='1';
      send.addEventListener('click',function(){
        var inp=document.getElementById('live-chat-input');
        if(inp&&!inp.value.trim()){
          inp.focus();
          inp.style.setProperty('outline','3px solid #22c55e','important');
          setTimeout(function(){inp.style.removeProperty('outline');},1600);
        }
      });
    }
  }
}
setInterval(ensure259,400);
ensure259();
})();

/* live260-clarity + live260-tools-stack: محمد 28 كانون الأول
   00:07 CET — أولاً بث ملء الشاشة: (1) وضوح الصورة، صورته
   بالواتساب واضحة وبالبث مغبشة فالمشكلة من برمجيات البث لا
   إضاءته؛ (2) زر إنهاء البث واضح يحفظ التسجيل وينزله عنده
   وحده؛ (3) الأزرار فوق مبعثرة ومقاساتها مختلفة: تصغير
   واستضافة وعكس الكاميرا وعداد التسجيل وإنهاء البث كلها صغيرة
   تحت بعض وبنفس المقاس مرتبة. الوضوح: كاميرا بدقة أعلى ولوحة
   1080 (live.js) وسقف بتات إرسال 2.5Mbps مع تفضيل الدقة هنا،
   فالنشر كان بلا سقف مضبوط فيخنقه الافتراضي المنخفض. */
(function(){'use strict';if(window.__live260)return;window.__live260=true;
/* التقاط اتصالات WebRTC قبل بدء أي بث لضبط مرسلات الفيديو */
var pcs260=[];
try{
  var OrigPC260=window.RTCPeerConnection;
  if(OrigPC260&&!OrigPC260.__live260){
    var Wrapped260=function(cfg,con){var pc=new OrigPC260(cfg,con);pcs260.push(pc);return pc;};
    Wrapped260.prototype=OrigPC260.prototype;
    try{Object.setPrototypeOf(Wrapped260,OrigPC260);}catch(e){}
    Wrapped260.__live260=true;
    window.RTCPeerConnection=Wrapped260;
  }
}catch(e){}
window.__live260Quality={requested:{cameraIdeal:'1440x1800',canvas:'1080x1350',frameRate:30,maxBitrate:2500000,degradation:'maintain-resolution'},camera:null,canvas:null,senders:[]};
function applyQuality260(){
  var q=window.__live260Quality;
  try{var ms=window.__live238MicStream&&window.__live238MicStream();
    var vt=ms&&ms.getVideoTracks&&ms.getVideoTracks()[0];
    if(vt&&vt.getSettings){var st=vt.getSettings();q.camera={width:st.width,height:st.height,frameRate:st.frameRate};}}catch(e){}
  try{var cv=window.__live238Canvas&&window.__live238Canvas();
    if(cv)q.canvas={width:cv.width,height:cv.height};}catch(e){}
  var applied=[];
  pcs260=pcs260.filter(function(pc){return pc&&pc.connectionState!=='closed'&&pc.signalingState!=='closed';});
  pcs260.forEach(function(pc){
    try{(pc.getSenders?pc.getSenders():[]).forEach(function(sn){
      if(!sn.track||sn.track.kind!=='video'||!sn.getParameters||!sn.setParameters)return;
      var p=sn.getParameters();if(!p.encodings||!p.encodings.length)p.encodings=[{}];
      var enc=p.encodings[0];
      var need=enc.maxBitrate!==2500000||enc.scaleResolutionDownBy!==1||p.degradationPreference!=='maintain-resolution';
      enc.maxBitrate=2500000;enc.maxFramerate=24; /* live269-back-send */enc.scaleResolutionDownBy=1;
      p.degradationPreference='maintain-resolution';
      if(need)sn.setParameters(p).catch(function(){});
      applied.push({maxBitrate:enc.maxBitrate,maxFramerate:enc.maxFramerate,scaleResolutionDownBy:enc.scaleResolutionDownBy,degradationPreference:p.degradationPreference});
    });}catch(e){}
  });
  q.senders=applied;
}
setInterval(applyQuality260,1500);applyQuality260();
/* الأزرار: كلها صغيرة تحت بعض وبنفس المقاس (132x34) مرتبة */
var css260=document.createElement('style');css260.id='live260-style';
css260.textContent=
'#live238-tools{gap:6px!important;align-items:flex-start!important}'+
'#live238-tools button,#live238-rec,#live259-end{width:132px!important;height:34px!important;min-height:34px!important;max-height:34px!important;box-sizing:border-box!important;padding:0 6px!important;font-size:.78rem!important;font-weight:900!important;line-height:32px!important;text-align:center!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;border-radius:999px!important;margin:0!important}'+
'#live238-rec{font-size:.72rem!important;letter-spacing:0!important}'+
'body.live233-true-full #live-fullscreen194,body.live233-true-full #live-invite232{width:132px!important;height:34px!important;box-sizing:border-box!important;padding:0 6px!important;font-size:.78rem!important;font-weight:900!important;line-height:32px!important;text-align:center!important;white-space:nowrap!important;overflow:hidden!important;border-radius:999px!important;left:10px!important}'+
'body.live233-true-full #live-fullscreen194{top:10px!important}'+
'body.live233-true-full #live-invite232{top:50px!important}'+
'body.live233-true-full #live238-tools{top:50px!important;left:10px!important}'+
'body.live233-true-full:has(#live-invite232) #live238-tools{top:90px!important}';
(document.head||document.documentElement).appendChild(css260);
})();

/* live281-two-fix */ /* live261-two-pictures: محمد 28 كانون الأول 08:13 CET — جرّب
   حل الصورتين وشوفه، وبعد التسجيل شوف الحفظ عنده كيف يكون.
   اكتشافه: الخلفية مقاييسها ممتازة، الأمامية تضخّم وشّه ولو
   بعّدها أكثر من متر؛ المراية مرفوضة (راس السنة ماشي بالطريق
   يصوّر الاحتفالات). الزر للمضيف بعمود الأزرار نفسه 132x34:
   كبسة = خلفية كبيرة + وشّه بمربع صغير على اللوحة (live.js)
   فالضيوف والتسجيل المحفوظ عند المضيف وحده يشوفوا المركبة؛
   كبسة ثانية ترجع صورة واحدة أمامية. إن تعذرت كاميرتان سوا
   تبقى الخلفية وحدها والبث ما ينكسر. */
/* live289: زر تبديل الكاميرتين — كبسة الشارع كبيراً والوجه صغيراً، وكبسة ثانية العودة */(function(){'use strict';if(window.__live289SwapBtn)return;window.__live289SwapBtn=true;function sync289(){var tools=document.getElementById('live238-tools');if(!tools)return;var b=document.getElementById('live289-swap');if(!b){b=document.createElement('button');b.type='button';b.id='live289-swap';b.title='تبديل الكاميرتين: الشارع كبيراً والوجه صغيراً، وكبسة ثانية للعودة';b.onclick=function(){var on=!!(window.__live261&&window.__live261.swapped289);if(window.__live261SetSwap289)window.__live261SetSwap289(!on);else if(window.__live261){if(!on&&!window.__live261.on&&window.__live261SetTwoPic)window.__live261SetTwoPic(true);window.__live261.swapped289=!on;}sync289();};tools.insertBefore(b,tools.firstChild);}if(tools.firstChild!==b)tools.insertBefore(b,tools.firstChild);var sw=!!(window.__live261&&window.__live261.swapped289);b.textContent=sw?'⇄ وجهي كبير':'⇄ الشارع كبير';b.classList.toggle('live238-active',sw);}setInterval(sync289,500);sync289();})(); (function(){'use strict';if(window.__live261Btn)return;window.__live261Btn=true;
var L261={ar:['صورتان','صورة واحدة'],en:['Two pictures','One picture'],
it:['Due immagini','Una immagine'],ru:['Два кадра','Один кадр'],
he:['שתי תמונות','תמונה אחת'],de:['Zwei Bilder','Ein Bild'],
fr:['Deux images','Une image'],uk:['Два кадри','Один кадр']};
function lang261(){var L='ar';try{L=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||document.documentElement.lang||'ar';}catch(e){}L=String(L).slice(0,2).toLowerCase();return L261[L]?L:'ar';}
function role261(){if(window.__live126Role)return window.__live126Role;try{if(sessionStorage.getItem('liveGuestStarted')==='1')return 'guest';}catch(e){}return '';}
var css261=document.createElement('style');css261.id='live261-style';
css261.textContent='#live261-two{width:132px!important;height:34px!important;min-height:34px!important;max-height:34px!important;box-sizing:border-box!important;padding:0 6px!important;font-size:.78rem!important;font-weight:900!important;line-height:32px!important;text-align:center!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;border-radius:999px!important;margin:0!important;border:2px solid rgba(255,255,255,.7);background:rgba(0,0,0,.55);color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;text-shadow:0 1px 2px #000}'+
'#live261-two.on261{background:#0b6e4f!important;border-color:#e8c766!important}';
(document.head||document.documentElement).appendChild(css261);
function ensure261(){
  var staleFlip280=document.getElementById('live238-flip');if(staleFlip280)staleFlip280.remove(); /* live280-two-pictures */
  var tools=document.getElementById('live238-tools');
  var on=!!document.getElementById('live-stage')&&role261()==='host';
  var btn=document.getElementById('live261-two');
  if(on&&tools){
    var t=L261[lang261()];
    var two=!!(window.__live261&&window.__live261.on);
    var label='🖼️ '+(two?t[1]:t[0]);
    if(!btn){
      btn=document.createElement('button');btn.type='button';btn.id='live261-two';
      btn.addEventListener('click',function(ev){
        ev.preventDefault();ev.stopPropagation();
        if(window.__live261SetTwoPic)window.__live261SetTwoPic(!(window.__live261&&window.__live261.on));
      });
      var end=document.getElementById('live259-end');
      if(end&&end.parentNode===tools)tools.insertBefore(btn,end);else tools.appendChild(btn);
    }
    if(btn.textContent!==label)btn.textContent=label;
    btn.classList.toggle('on261',two);
    btn.setAttribute('aria-pressed',two?'true':'false');
    btn.title=two?t[1]:t[0];btn.setAttribute('aria-label',two?t[1]:t[0]);
  }else{
    if(btn)btn.remove();
    if(window.__live261&&window.__live261.on&&window.__live261SetTwoPic)
      window.__live261SetTwoPic(false); /* انتهى البث: أطفئ كاميرا الشارع الصغيرة */
  }
}
setInterval(ensure261,400);ensure261();
})();

/* live269-back-send: محمد 28 كانون الأول 14:08 CET — زر إرسال
   المداخلة مختفي نصفه برا الشاشة والشات عريض زيادة: الشات يصغر
   شوي والزر يظهر كاملاً. وزر رجوع على يمين الشات يرجعه للصفحة
   اللي قبلها، وإغلاق/إنهاء البث يرجع للصفحة السابقة/صفحته لا
   يحبسه بشاشة سوداء يضطر يطلع من الموقع كله. والصورة بتوقف
   وتشتغل: رسم أخف في live.js (لوحة 720، 24 إطاراً، بلا خلفية
   ضبابية غير مرئية تحت cover) وبلا blur برسم التسجيل هنا،
   والشكل المعتمد ملء الشاشة والاستضافة الممتازة بلا مساس. */
(function(){'use strict';if(window.__live269)return;window.__live269=true;
var L269={ar:'رجوع',en:'Back',it:'Indietro',ru:'Назад',he:'חזרה',de:'Zurück',fr:'Retour',uk:'Назад'};
function lang269(){var L='ar';try{L=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||document.documentElement.lang||'ar';}catch(e){}L=String(L).slice(0,2).toLowerCase();return L269[L]?L:'ar';}
var css269=document.createElement('style');css269.id='live269-style';
css269.textContent=
/* صف الشات كله داخل الشاشة: الحقل ينكمش، الإرسال والرجوع ثابتان ظاهران */
'#live-chat-row124{direction:rtl!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;overflow:visible!important}' +
'#live-chat-input{flex:1 1 auto!important;min-width:0!important;width:auto!important;box-sizing:border-box!important}' +
'#live-chat-send{flex:0 0 auto!important;white-space:nowrap!important}' +
'#live269-back{flex:0 0 auto!important;min-height:44px!important;padding:.45rem .8rem!important;border-radius:999px!important;border:2px solid #fff!important;background:rgba(6,40,24,.92)!important;color:#fff!important;font:inherit!important;font-size:1rem!important;font-weight:900!important;cursor:pointer!important;white-space:nowrap!important;box-shadow:0 2px 8px rgba(0,0,0,.4)!important;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
'body.live233-true-full #live-under124{width:100vw!important;max-width:100vw!important;left:0!important;right:0!important;box-sizing:border-box!important;padding:0 8px 10px!important}';
(document.head||document.documentElement).appendChild(css269);
var navigating269=false;
/* live284-back-preview: محمد 28 كانون الأول 20:39 CET — كبس رجوع
   تحت البث رجّعه لبداية الموقع لا لصفحة معاينة البث اللي كان فيها
   (عدد المستضافين ودوائر مسجل/غير مسجل/غرفة صوتية). السبب: رجوع
   كان history.back() والصفحة السابقة بتاريخ الهاتف هي الرئيسية،
   لأن المعاينة والبث نفس الصفحة sahati.html#view-live. الآن وجهة
   الرجوع محفوظة بالجلسة من لحظة فتح صفحة البث: معاينة البث نفسها
   sahati.html#view-live بلغة القارئ، مع تذكّر المُحيل إن كان من
   صفحته. لا history.back أبداً من البث، فلا بداية موقع. */
function preview284(){
  var lang='';try{lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||'';}catch(e){}
  lang=String(lang).slice(0,2).toLowerCase();
  return 'sahati.html'+(lang&&lang!=='ar'?'?lang='+lang:'')+'#view-live';
}
function remember284(){
  try{
    var ref=document.referrer||'';
    var target=preview284();
    if(ref&&ref.indexOf(location.origin)===0&&/sahati\.html/.test(ref)){
      /* جاء من صفحته: ارجع لمعاينة البث فيها بنفس لغتها */
      var u=new URL(ref);u.hash='view-live';
      target=u.pathname.split('/').pop()+u.search+'#view-live';
    }
    sessionStorage.setItem('live284Return',target);
    window.__live284Return=target;
  }catch(e){window.__live284Return=preview284();}
}
remember284();
function goBack269(){
  if(navigating269)return;navigating269=true;
  window.__live269Navigated=true;
  var target='';
  try{target=sessionStorage.getItem('live284Return')||'';}catch(e){}
  if(!/^sahati\.html(\?[^#]*)?#view-live$/.test(target))target=preview284();
  window.__live284WentTo=target;
  /* بصمة وقت حتى تُعاد صفحة المعاينة طازجة (دوائر وأشكال) لا بقايا
     شاشة «انتهى البث» على نفس الرابط */
  try{var ch=JSON.parse(sessionStorage.getItem('live284Chain')||'[]');
    while(ch.length&&ch[ch.length-1]!==target)ch.pop();
    if(ch[ch.length-1]!==target)ch.push(target);
    sessionStorage.setItem('live284Chain',JSON.stringify(ch.slice(-30)));}catch(e){}
  var sep=target.indexOf('?')>-1?'&':'?';
  location.href=target.replace('#view-live',sep+'back284='+Date.now()+'#view-live');
}
window.__live269GoBack=goBack269;
function waitSaveThenBack269(wasHost269){
  if(!wasHost269){setTimeout(goBack269,350);return;}
  /* المضيف: انتظر بدء حفظ التسجيل وتنزيله ثم ارجع، بسقف زمني لا حبس */
  var t0=Date.now(),before269=window.__live238Saved||null;
  var iv=setInterval(function(){
    var saved=window.__live238Saved&&window.__live238Saved!==before269;
    if(saved||Date.now()-t0>4000){clearInterval(iv);setTimeout(goBack269,450);}
  },200);
}
/* إنهاء/إغلاق البث الحقيقي (لا إعادة البدء الصامتة) يرجع بعد الحفظ */
function wrapEnd269(){
  if(!window.endLive||window.endLive.__live269)return;
  var orig269=window.endLive;
  var wrapped269=function(silent){
    var wasRole269=window.__live126Role||'';
    var r=orig269.apply(this,arguments);
    if(!silent&&wasRole269)waitSaveThenBack269(wasRole269==='host');
    return r;
  };
  wrapped269.__live269=true;window.endLive=wrapped269;
}

/* live269-recording-notice: اتفاق محمد وسلام — قبل دخول الضيف
   إشعار واضح بلغة القارئ أن البث يُسجَّل ويُحفظ عند المضيف مع
   قبول/مغادرة، وأثناء البث مؤشر 🔴 يُسجَّل لكل المشاركين، ولا
   يُنشر مقطع بصوت أو صورة أحد دون موافقته الصريحة. عدّاد المضيف
   وحجمه يبقيان للمضيف وحده كما كانا. */
var REC269={ /* live270-leen-vip: وقبولك للاستضافة إقرار منك على الموافقة */
ar:['هذا البث يُسجَّل ويُحفظ عند المضيف','لن يُنشر أي مقطع بصوتك أو صورتك دون موافقتك الصريحة. وقبولك للاستضافة إقرار منك على الموافقة.','أقبل وأدخل','أغادر','يُسجَّل'],
en:['This live is recorded and saved with the host','No clip with your voice or image will be published without your explicit consent. Accepting the hosting is your acknowledgment of consent.','Accept and enter','Leave','Recording'],
it:['Questa diretta viene registrata e salvata dall\u2019host','Nessun clip con la tua voce o immagine sarà pubblicato senza il tuo consenso esplicito. Accettare l\u2019ospitalità è il tuo riconoscimento del consenso.','Accetto ed entro','Esci','Registrazione'],
ru:['Этот эфир записывается и сохраняется у ведущего','Ни один фрагмент с вашим голосом или изображением не будет опубликован без вашего явного согласия. Принятие приглашения на сцену означает ваше согласие.','Принимаю и вхожу','Покинуть','Идёт запись'],
he:['השידור הזה מוקלט ונשמר אצל המארח','שום קטע עם הקול או התמונה שלך לא יפורסם בלי הסכמתך המפורשת. קבלת האירוח היא אישור ההסכמה שלך.','מסכים ונכנס','עוזב','מוקלט'],
de:['Dieser Live-Stream wird aufgezeichnet und beim Host gespeichert','Kein Clip mit deiner Stimme oder deinem Bild wird ohne deine ausdrückliche Zustimmung veröffentlicht. Die Annahme der Einladung auf die Bühne ist deine Zustimmung.','Akzeptieren und eintreten','Verlassen','Aufnahme'],
fr:['Ce direct est enregistré et conservé chez l\u2019hôte','Aucun extrait avec votre voix ou votre image ne sera publié sans votre consentement explicite. Accepter l\u2019invitation sur scène vaut reconnaissance de votre consentement.','J\u2019accepte et j\u2019entre','Quitter','Enregistrement'],
uk:['Цей ефір записується і зберігається у ведучого','Жоден фрагмент із вашим голосом чи зображенням не буде опубліковано без вашої явної згоди. Прийняття запрошення на сцену означає вашу згоду.','Приймаю і входжу','Покинути','Йде запис']};
window.__live269RecTexts=REC269;
var cssRec269=document.createElement('style');cssRec269.id='live269-rec-style';
cssRec269.textContent=
'#live269-rec-gate{position:fixed;inset:0;z-index:10020;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box}' +
'#live269-rec-card{background:#fffdf4;color:#123;border:3px solid #c9a227;border-radius:20px;padding:22px 18px;max-width:440px;width:100%;text-align:center;box-sizing:border-box;box-shadow:0 10px 40px rgba(0,0,0,.5)}' +
'#live269-rec-card h2{margin:0 0 10px;font-size:1.35rem;line-height:1.5;color:#8f0018}' +
'#live269-rec-card p{margin:0 0 18px;font-size:1.05rem;line-height:1.65}' +
'#live269-rec-card button{display:block;width:100%;min-height:52px;margin:8px 0;border-radius:999px;font:inherit;font-size:1.1rem;font-weight:900;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
'#live269-rec-accept{background:#0b6b3a;color:#fff;border:2px solid #0b6b3a}' +
'#live269-rec-leave{background:#fff;color:#8f0018;border:2px solid #8f0018}' +
'#live269-rec-ind{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:10004;background:rgba(143,0,24,.88);color:#fff;border:2px solid #fff;border-radius:999px;padding:.28rem .9rem;font-size:.92rem;font-weight:900;pointer-events:none;text-shadow:0 1px 2px #000;white-space:nowrap}';
(document.head||document.documentElement).appendChild(cssRec269);
window.__live269RecGate=function(onAccept269){
  var old=document.getElementById('live269-rec-gate');if(old)old.remove();
  var t=REC269[lang269()]||REC269.ar;
  var ov=document.createElement('div');ov.id='live269-rec-gate';
  ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',t[0]);
  var card=document.createElement('div');card.id='live269-rec-card';
  var h=document.createElement('h2');h.textContent='🔴 '+t[0];
  var p=document.createElement('p');p.textContent=t[1];
  var acc=document.createElement('button');acc.type='button';acc.id='live269-rec-accept';acc.textContent=t[2];
  var lev=document.createElement('button');lev.type='button';lev.id='live269-rec-leave';lev.textContent=t[3];
  acc.addEventListener('click',function(){window.__live269RecAccepted=true;ov.remove();if(onAccept269)onAccept269();});
  lev.addEventListener('click',function(){ov.remove();goBack269();});
  card.appendChild(h);card.appendChild(p);card.appendChild(acc);card.appendChild(lev);
  ov.appendChild(card);document.body.appendChild(ov);
  try{acc.focus();}catch(e){}
};
function ensureRecInd269(){
  var role=window.__live126Role||'';
  var on=!!document.getElementById('live-stage')&&(role==='host'||role==='guest'||role==='viewer');
  var ind=document.getElementById('live269-rec-ind');
  if(on){
    if(!ind){ind=document.createElement('div');ind.id='live269-rec-ind';ind.setAttribute('role','status');document.body.appendChild(ind);}
    var rec278=role==='host'?!!window.__live238Recording:(window.__live279HostRecording==null?true:!!window.__live279HostRecording); /* live279-record-toggle: مؤشر الضيف يتبع تسجيل المضيف، افتراضياً شغال لأنه تلقائي */
    var label=(rec278?'🟢 ':'🔴 ')+(REC269[lang269()]||REC269.ar)[4];
    if(ind.textContent!==label)ind.textContent=label;
    ind.classList.toggle('recording278',rec278);
  }else if(ind)ind.remove();
}
function ensure269(){
  wrapEnd269();
  var row=document.getElementById('live-chat-row124');
  if(!row)return;
  var btn=document.getElementById('live269-back');
  if(!btn){
    btn=document.createElement('button');btn.type='button';btn.id='live269-back';
    btn.addEventListener('click',function(ev){
      ev.preventDefault();ev.stopPropagation();
      var role269=window.__live126Role||'';
      if(role269&&window.endLive)window.endLive(); /* ينهي ويحفظ ثم يرجع */
      else goBack269();
    });
    /* أول الصف = يمين الشاشة بالعربي RTL، بجانب الشات */
    row.insertBefore(btn,row.firstChild);
  }
  var label='↪ '+L269[lang269()];
  if(btn.textContent!==label)btn.textContent=label;
  btn.setAttribute('aria-label',L269[lang269()]);btn.title=L269[lang269()];
}
/* live284-back-preview: زر رجوع بصفحة معاينة البث نفسها يمشي
   خطوة واحدة للصفحة اللي قبل المعاينة بالسلسلة، لا للرئيسية */
/* live285-back-place: المعاينة صفحة واحدة بتمرير طبيعي، وزر رجوع
   واحد داخل تدفقها أعلى صندوق عدد المستضافين، لا ثابتاً راكباً فوق
   حافته ولا مكرراً. أثناء البث يختفي ويبقى رجوع صف الشات وحده. */
function ensurePreviewBack284(){
  var panel=document.getElementById('live-panel');
  var on=/view-live/.test(location.hash)&&panel&&!document.getElementById('live-stage');
  var b=document.getElementById('live284-preview-back');
  if(on){
    if(!document.getElementById('live285-preview-css')){var st=document.createElement('style');st.id='live285-preview-css';
      st.textContent='body[data-sahati-view="live"]:not(:has(#live-stage)){overflow:auto!important}body[data-sahati-view="live"]:not(:has(#live-stage)) .sahati{position:static!important;overflow:visible!important;height:auto!important;max-height:none!important}body[data-sahati-view="live"] #live174-back{display:none!important}#live284-preview-back{flex:0 0 100%;width:100%;box-sizing:border-box;margin:0 0 .5rem}';
      document.head.appendChild(st);}
    if(!b){b=document.createElement('button');b.type='button';b.id='live284-preview-back';
      b.style.cssText='position:static;min-height:48px;padding:.55rem .9rem;border-radius:999px;border:2px solid #d4af37;background:#0b6b3a;color:#fff;font:inherit;font-weight:900;cursor:pointer';
      b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();
        if(window.__live284Back&&window.__live284Back())return;
        location.href='sahati.html#view-profile';});}
    if(b.parentNode!==panel||panel.firstElementChild!==b)panel.insertBefore(b,panel.firstChild);
    var label='↪ '+L269[lang269()];
    if(b.textContent!==label)b.textContent=label;
    b.style.display='';
  }else if(b)b.style.display='none';
}
setInterval(function(){ensure269();ensureRecInd269();ensurePreviewBack284();},400);ensure269();ensureRecInd269();ensurePreviewBack284();
/* live279-record-toggle: الضيف/المشاهد يقرأ حالة تسجيل المضيف من
   ذيل حضوره r1/r0 كل ثانيتين فيتبعها مؤشره أخضر/أحمر */
function pollHostRec279(){
  var role=window.__live126Role||'';
  if(!document.getElementById('live-stage')||role==='host')return;
  try{fetch('https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/presence.json',{cache:'no-store'})
    .then(function(r){return r.json();}).then(function(d){
      var best=null;
      if(d)for(var k in d){var v=d[k];
        if(v&&v.t==='presence'&&/^invite\./.test(v.id||'')&&/~183\./.test(v.id||'')){
          if(!best||(v.ts||0)>(best.ts||0))best=v;}}
      if(best){var tail=String(best.id).split('~183.')[1]||'';
        var parts=tail.split('.');var last=parts[parts.length-1];
        if(last==='r1')window.__live279HostRecording=true;
        else if(last==='r0')window.__live279HostRecording=false;}
    }).catch(function(){});}catch(e){}
}
setInterval(pollHostRec279,2000);pollHostRec279();
})();

/* live282-services-all: خدمات المضيف بكل الأشكال لا ملء الشاشة وحده؛
   لقطة البث العادي 20:12 CET: تكبير وملء الشاشة فوق عنوان القناة،
   وإيقاف التسجيل وصورتان وإنهاء فوق العلم والقناة والمسرح. الآن كل
   أزرار المضيف (استضافة/إيقاف التسجيل/صورتان/إنهاء) بقائمة خدمات
   وحدها، تثبت تحت شريط القناة فوق الصورة فلا تراكب، وتغلق بعد
   الاستخدام. live278-live-services: محمد 28 كانون الأول 18:43 CET ملاحظتان على
   صورة البث ملء الشاشة: (1) المستطيل الصغير «يُسجَّل» يبقى أحمر
   واقفاً، فإذا كان التسجيل شغالاً يصير أخضر، وإذا وقف ترجع حمراء
   (ومؤشر عدّاد المضيف يسجل مثله، والمستطيلان يبقيان أحمرين). (2) المستطيلات الخمسة/الستة
   تصغير واستضافة وعكس الكاميرا ويسجل وصورتان وإنهاء البث لا تبقى
   مكدسة فوق الصورة: زر «خدمات» للمضيف بجانب مستطيل يُسجَّل،
   كبسه ينزّلها قائمة منسدلة، وتغلق بعد الاستخدام أو كبسة براها.
   الشات والرجوع والإرسال والمشاركة والقلب والإعجاب بلا مساس. */
(function(){'use strict';if(window.__live278)return;window.__live278=true;
var L278={ar:'خدمات',en:'Services',it:'Servizi',ru:'Сервисы',he:'שירותים',de:'Dienste',fr:'Services',uk:'Сервіси'};
function lang278(){var L='ar';try{L=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||document.documentElement.lang||'ar';}catch(e){}L=String(L).slice(0,2).toLowerCase();return L278[L]?L:'ar';}
var css278=document.createElement('style');css278.id='live278-style';
css278.textContent=
'#live269-rec-ind.recording278{background:rgba(143,0,24,.88)!important}'+ /* live278-live-services: المستطيل يبقى أحمر، النقطة وحدها تخضر أثناء التسجيل */
'#live278-topbar{position:fixed;top:var(--live282-y,10px);left:var(--live282-x,10px);z-index:10005;display:none;gap:8px;align-items:center;direction:ltr}'+ /* live282-services-all */
'body.live282-host #live278-topbar{display:flex}'+
'#live-own-tap,#live-fullscreen194{display:none!important}'+ /* live282-services-all: لا تكبير ولا ملء داخل البث */
'body.live282-host #live-invite232{position:fixed!important;top:calc(var(--live282-y,10px) + 44px)!important;left:var(--live282-x,10px)!important;width:132px!important;height:34px!important;box-sizing:border-box!important;padding:0 6px!important;font-size:.78rem!important;line-height:32px!important;text-align:center!important;white-space:nowrap!important;overflow:hidden!important;border-radius:999px!important;z-index:10005!important}'+
'body.live282-host #live238-tools{position:fixed!important;top:calc(var(--live282-y,10px) + 84px)!important;left:var(--live282-x,10px)!important;bottom:auto!important;z-index:10005!important}'+
'body.live282-host:not(:has(#live-invite232)) #live238-tools{top:calc(var(--live282-y,10px) + 44px)!important}'+
'#live278-topbar #live269-rec-ind{position:static!important;transform:none!important;left:auto!important;top:auto!important;height:34px;box-sizing:border-box;line-height:30px;padding-top:0!important;padding-bottom:0!important}'+
'#live278-services{height:34px;min-width:104px;box-sizing:border-box;padding:0 12px;border-radius:999px;border:2px solid rgba(255,255,255,.75);background:rgba(0,0,0,.55);color:#fff;font:inherit;font-size:.85rem;font-weight:900;cursor:pointer;white-space:nowrap;text-shadow:0 1px 2px #000;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'+
'body.live278-open #live278-services{background:rgba(11,107,58,.92);border-color:#e8c766}'+
/* القائمة مغلقة: الستة مخفية فوق الصورة، يبقى يُسجَّل وخدمات فقط */
'body.live282-host:not(.live278-open) #live-fullscreen194,'+
'body.live282-host:not(.live278-open) #live-invite232,'+
'body.live282-host:not(.live278-open) #live238-tools{display:none!important}'+
/* القائمة مفتوحة: تنزل تحت يُسجَّل وخدمات بنفس المقاس والترتيب */
'body.live282-host #live-fullscreen194{display:none!important}'; /* live282-services-all */
(document.head||document.documentElement).appendChild(css278);
var open278=false;
function setOpen278(on){open278=!!on;
  if(document.body)document.body.classList.toggle('live278-open',open278);
  var b=document.getElementById('live278-services');
  if(b){b.setAttribute('aria-expanded',open278?'true':'false');
    var label='⚙️ '+L278[lang278()]+(open278?' ▴':' ▾');
    if(b.textContent!==label)b.textContent=label;}}
function anchor282(){
  /* live282-services-all: خدمات تحت شريط القناة فوق الصورة، لا فوق
     العنوان ولا العلم ولا صف المسرح؛ بملء الشاشة أعلى اليسار */
  var x=10,y=10,stage=document.getElementById('live-stage');
  if(stage&&!document.body.classList.contains('live233-true-full')){
    var r=stage.getBoundingClientRect();
    x=Math.max(8,Math.round(r.left)+10);y=Math.max(8,Math.round(r.top)+10);
    var top=document.getElementById('live181-bars-top');
    if(top){var tr=top.getBoundingClientRect();
      if(tr.height>0&&tr.bottom>r.top)y=Math.round(tr.bottom)+8;}
    /* لا تنزل القائمة فوق العلم/صف المسرح: سقفها داخل الصورة */
    y=Math.min(y,Math.max(8,Math.round(r.bottom)-230));
  }
  document.documentElement.style.setProperty('--live282-x',x+'px');
  document.documentElement.style.setProperty('--live282-y',y+'px');
  window.__live282Anchor={x:x,y:y};
}
window.__live282AnchorSync=anchor282;
function ensure278(){
  if(!document.body)return;
  var role=window.__live126Role||'';
  var hostFull=role==='host'&&!!document.getElementById('live-stage'); /* live282-services-all: كل الأشكال */
  document.body.classList.toggle('live282-host',hostFull);
  document.body.classList.toggle('live278-host-full',hostFull);
  if(hostFull)anchor282();
  var bar=document.getElementById('live278-topbar');
  var ind=document.getElementById('live269-rec-ind');
  if(hostFull){
    if(!bar){bar=document.createElement('div');bar.id='live278-topbar';
      var b=document.createElement('button');b.type='button';b.id='live278-services';
      b.setAttribute('aria-haspopup','true');
      b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();setOpen278(!open278);});
      bar.appendChild(b);document.body.appendChild(bar);}
    /* مستطيل يُسجَّل أولاً وخدمات بجانبه قداماً */
    if(ind&&ind.parentNode!==bar)bar.insertBefore(ind,bar.firstChild);
    setOpen278(open278);
  }else{
    if(open278)setOpen278(false);
    if(ind&&bar&&ind.parentNode===bar)document.body.appendChild(ind);
  }
}
/* تغلق بعد الاستخدام: التقاط قبل أزرار الخدمات لأنها توقف الانتشار،
   وإخفاء القائمة لا يمنع كبسة الزر نفسه من العمل */
document.addEventListener('click',function(ev){
  if(!open278)return;
  var t=ev.target;
  if(t&&t.closest&&t.closest('#live-fullscreen194,#live-invite232,#live238-tools'))setOpen278(false);
},true);
/* كبسة برا القائمة تغلقها، وعمل الشات والأيقونات يبقى كما هو */
document.addEventListener('pointerdown',function(ev){
  if(!open278)return;
  var t=ev.target;
  if(t&&t.closest&&t.closest('#live278-topbar,#live-fullscreen194,#live-invite232,#live238-tools'))return;
  setOpen278(false);
},true);
setInterval(ensure278,300);ensure278();
window.addEventListener('resize',ensure278);window.addEventListener('scroll',ensure278,{passive:true}); /* live282-services-all */
})();

/* live280-guest-flip: الضيف يكتب بالشات فتسودّ الشاشة. لوحة المفاتيح
   تصغّر النافذة المرئية فتنزاح الطبقات الثابتة ويختفي الشات خلفها
   وتبقى الصورة سوداء/مقصوصة. الآن: المسرح بارتفاع الشاشة الكامل
   لا ينكمش، وصف الشات والمداخلات والأيقونات ترتفع فوق لوحة
   المفاتيح بمقدارها الحقيقي من visualViewport، ولا تمرير للصفحة،
   وصورة المضيف الواصلة تُعاد إظهارها إن بقيت شفافيتها صفراً. */
(function(){'use strict';if(window.__live280)return;window.__live280=true;
var css280=document.createElement('style');css280.id='live280-style';
css280.textContent=
'body.live280-kbd.live233-true-full #live-stage{height:100vh!important;height:100lvh!important}'+
'body.live280-kbd.live233-true-full #live-under124{bottom:var(--live280-kb,0px)!important}'+
'body.live280-kbd #live235-chat{bottom:calc(76px + var(--live280-kb,0px))!important}'+
'body.live280-kbd #live235-icons{bottom:calc(92px + var(--live280-kb,0px))!important}';
(document.head||document.documentElement).appendChild(css280);
function sync280(){
  var vv=window.visualViewport;
  var kb=vv?Math.max(0,Math.round(window.innerHeight-vv.height-vv.offsetTop)):0;
  window.__live280KeyboardPx=kb;
  document.documentElement.style.setProperty('--live280-kb',kb+'px');
  var on=kb>80&&document.body&&document.body.classList.contains('live233-true-full');
  if(document.body)document.body.classList.toggle('live280-kbd',!!on);
  if(on){try{window.scrollTo(0,0);}catch(e){}
    document.querySelectorAll('[data-remote164]').forEach(function(v){
      if(v.videoWidth>16&&v.readyState>=2)v.style.opacity='1';});}
  return kb;
}
window.__live280SyncKeyboard=sync280;
if(window.visualViewport){visualViewport.addEventListener('resize',sync280);
  visualViewport.addEventListener('scroll',sync280);}
document.addEventListener('focusin',function(ev){
  if(ev.target&&ev.target.id==='live-chat-input'){sync280();setTimeout(sync280,300);setTimeout(sync280,700);}});
document.addEventListener('focusout',function(ev){
  if(ev.target&&ev.target.id==='live-chat-input')setTimeout(sync280,300);});
setInterval(sync280,1000);sync280();
})();


/* live283-live-rule live283-three-choices: محمد 28 كانون الأول 2026 —
   (1) لا «على المسرح • المشاهدون» ولا «العودة للمعاينة» داخل البث
   (أُزيلا من live.js، وهنا حزام CSS/تنظيف لأي نسخة محقونة قديمة)؛
   ⚙️ خدمات live282 تبقى شريط المضيف الوحيد بمكانها النظيف تحت
   شريط القناة. (2) لا ظرف 📩 ولا ميكروفون بنفسجي بصفحة المعاينة
   (live-invite.js لا يصنعهما، وهنا حزام). (3) ثلاثة اختيارات
   دوائر كبيرة باللغات الثماني: «بث مباشر مرئي مسجل» يسجّل وحده،
   «بث مباشر مرئي غير مسجل» (خط أصغر) يبدأ بلا تسجيل نقطة حمراء
   و«ابدأ التسجيل» بخدمات، و«غرفة صوتية» خضراء مكان بث صوتي.
   آخر اختيار محفوظ localStorage ويصل مسجّل live279 عبر
   __live283PreStop؛ لا كبسة إيقاف منفصلة. */
(function(){'use strict';if(window.__live283)return;window.__live283=true;
var T283={
ar:['🔴 بث مباشر مرئي مسجل','🔴 بث مباشر مرئي غير مسجل','🎙️ غرفة صوتية'],
en:['🔴 Recorded video live','🔴 Unrecorded video live','🎙️ Audio room'],
it:['🔴 Diretta video registrata','🔴 Diretta video non registrata','🎙️ Stanza audio'],
ru:['🔴 Видеоэфир с записью','🔴 Видеоэфир без записи','🎙️ Аудиокомната'],
he:['🔴 שידור וידאו חי מוקלט','🔴 שידור וידאו חי לא מוקלט','🎙️ חדר שמע'],
de:['🔴 Video-Live mit Aufnahme','🔴 Video-Live ohne Aufnahme','🎙️ Audioraum'],
fr:['🔴 Direct vidéo enregistré','🔴 Direct vidéo non enregistré','🎙️ Salle audio'],
uk:['🔴 Відеоетер із записом','🔴 Відеоетер без запису','🎙️ Аудіокімната']};
function lang283(){var L='ar';try{L=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||document.documentElement.lang||'ar';}catch(e){}L=String(L).slice(0,2).toLowerCase();return T283[L]?L:'ar';}
function setPre283(on){if(window.__live283PreStop)window.__live283PreStop(on);
  else{try{localStorage.setItem('live283PreStopRec',on?'1':'0');}catch(e){}}}
var css=document.createElement('style');css.id='live283-style';
css.textContent=
'#live-toprow133,#live-back-preview-btn,#live-count124{display:none!important}'+ /* live283-live-rule */
'.live-invite-btn,.live-mic-btn{display:none!important}'+ /* live283-live-rule: لا ظرف ولا ميكروفون بنفسجي */
'#live-black-box button[onclick*="openLive"],#live283-unrecorded{width:96px!important;height:96px!important;border-radius:50%!important;border:4px solid #fff!important;color:#fff!important;font-weight:900!important;display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important;padding:8px!important;box-sizing:border-box!important;cursor:pointer!important}'+
'#live-black-box button[onclick*="visual"]{background:#c40000!important;font-size:15px!important;line-height:1.3!important}'+
'#live-black-box #live283-unrecorded{background:#8f0018!important;font-size:13px!important;line-height:1.25!important}'+ /* غير مسجل بخط أصغر ليوسع */
'#live-black-box button[onclick*="audio"]{background:#087f3f!important;font-size:16px!important;line-height:1.3!important}';
(document.head||document.documentElement).appendChild(css);
function bind283(btn,on,mode){
  if(!btn||btn.dataset.bound283)return;btn.dataset.bound283='1';
  btn.addEventListener('click',function(){
    setPre283(on); /* آخر اختيار يكسب: مسجل/صوتية يسجّل، غير مسجل لا */
    try{document.body.dataset.liveMode=mode;}catch(e){}
  });
}
function ensure283(){
  /* تنظيف أي بقايا محقونة من نسخة أقدم */
  document.querySelectorAll('#live-toprow133,#live-back-preview-btn,#live-count124,.live-invite-btn,.live-mic-btn,#live283-pre-stop')
    .forEach(function(x){x.remove();});
  var stage283=document.getElementById('live-stage');
  if(stage283)stage283.style.touchAction=(window.__live261&&window.__live261.on)?'none':''; /* سحب صورة الشارع بلا تمرير صفحة */
  var red=document.querySelector('#live-black-box button[onclick*="visual"]:not(#live283-unrecorded)')||
          document.querySelector('button[onclick*="openLive"][onclick*="visual"]');
  var green=document.querySelector('#live-black-box button[onclick*="audio"]')||
            document.querySelector('button[onclick*="openLive"][onclick*="audio"]');
  var t=T283[lang283()];
  if(red){if(red.textContent.trim()!==t[0])red.textContent=t[0];
    red.setAttribute('aria-label',t[0]);bind283(red,false,'visual');}
  if(green){if(green.textContent.trim()!==t[2])green.textContent=t[2];
    green.setAttribute('aria-label',t[2]);bind283(green,false,'audio');}
  var box=document.getElementById('live-black-box');
  if(!box||!red||!box.contains(red))return; /* الاختيارات الثلاثة داخل الصندوق الأسود */
  var un=document.getElementById('live283-unrecorded');
  if(!un){
    un=document.createElement('button');un.type='button';un.id='live283-unrecorded';
    un.setAttribute('onclick',"openLive('visual')");
    bind283(un,true,'visual');
    if(green&&green.parentNode===box)box.insertBefore(un,green);
    else red.after(un);
  }
  if(un.textContent.trim()!==t[1])un.textContent=t[1];
  un.setAttribute('aria-label',t[1]);
}
window.__live283Ensure=ensure283;
setInterval(ensure283,400);ensure283();
})();
