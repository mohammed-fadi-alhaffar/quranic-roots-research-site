const fs = require('fs');
const assert = require('assert');
const live = fs.readFileSync('public/live.js', 'utf8');
const invite = fs.readFileSync('public/live-invite.js', 'utf8');
const sahati = fs.readFileSync('public/sahati.html', 'utf8');
const stageFix = fs.readFileSync('public/live-stage-fix.js', 'utf8');
const director = live.slice(live.indexOf('function directorSrc'), live.indexOf('function buildStage'));
const scene = live.slice(live.indexOf('function sceneSrc'), live.indexOf('function directorSrc'));
assert(!fs.existsSync('public/live-fix.js'), 'live-fix hacks file must be gone');
assert(!sahati.includes('live-fix'), 'page must not load live-fix hacks');
assert(live.includes('&push='), 'host/guest publish through a push frame');
assert(live.includes('&webcam&autostart&autoplay&playsinline&hidehome&nomirror'), 'push opens webcam automatically (live122)');
assert(live.includes("&push=' + streamId + '&view'"), 'live120 push is publish-only: no remote video stacked in own seat');
assert(scene.includes('?scene=0&room='), 'stage is the director scene with explicit view order');
assert(scene.includes('&structure') && !scene.includes('&cover') && scene.includes('viewList') && scene.includes('exclude=') && !live.includes('&autoadd'), 'live123 scene structure without cover-zoom, viewList exclude, no autoadd');
assert(scene.includes('viewList') && scene.includes('HOST_STREAM') && scene.includes('&mutespeaker') && scene.includes('&autoplay'), 'guest scene must show and hear the host without solo muting/hiding it'); assert(live.includes("var open = true"), 'guest/viewer stage must be full, never the 300% intro crop'); assert(!live.includes("&noaudio"), 'no frame may mute the host mic or guest scene audio'); assert(live.includes('&mutemic=0&mutespeaker='), 'push sends mic with speaker muted to avoid echo'); assert(live.includes('addPush(stage, name, streamId, !admittedGuest)'), 'accepted invited guest bypasses queue so host sees them'); assert(invite.includes("window.startLive('guest', msg.mode || 'visual', true)"), 'invite acceptance passes admitted flag');
assert(director.includes('?director='), 'director frame manages the queue'); assert(director.includes('&codirector='), 'hidden director keeps control even if room was claimed earlier'); assert(!scene.includes('showall'), 'showall fills guest stage slots with data-only connections'); assert(!director.includes('&queue'), 'director without queue so activateQueuedGuest is simple activation'); assert(live.includes("if (queued) src += '&queue'"), 'guest push alone waits in queue'); assert(live.includes("{ function: 'activateQueuedGuest', target: slot }"), 'director activate message');
assert(!director.includes('webcam'), 'director must not open a camera');
assert(!director.includes('showdirector'), 'director is not a performer');
assert(!director.includes('autostart'), 'director does not autostart media');
assert(live.includes('live-host-photo'), 'host photo stays behind the transparent scene');
assert(live.includes('mohammed-fadi-alhaffar.jpg'), 'host photo file is used');
assert(live.includes('live-push-frame') && live.includes('opacity:0;pointer-events:none'), 'camera push overlay is hidden on stage');
assert(live.includes('live161-canvas-crop'), 'live161 single canvas crop');
assert(live.includes('activateQueuedGuest'), 'director must activate queued guest');
assert(live.includes('window.liveAdmitGuest = admitGuest'), 'admit must be exposed');
assert(!live.includes('&screen&webcam'), 'guest must publish webcam, not screen picker');
assert(invite.includes('window.liveAdmitGuest(slot)'), 'accepted invite must admit guest');
assert(invite.includes('ابومهند') && invite.includes('abu muhannad'), 'abu mohannad variants');
assert(invite.indexOf("compact.indexOf('ابومهند')") < invite.indexOf("n.indexOf('الحفار') > -1) return HOST_ID"), 'abu mohannad before host surname');
assert(/live\.js\?v=20261229live288/.test(sahati) && /live-stage-fix\.js\?v=20261229live288/.test(sahati) && /live-invite\.js\?v=20261229live288/.test(sahati), 'cache version bumped (live124)');
assert(invite.includes("fetch(dbUrl('presence'))"), 'presence must be replayed by fetch');
assert(live.includes('aspect-ratio:1/1'), 'live161 square stage');
assert(live.includes('aspect-ratio:1/1'), 'live161 square solo/hosting');
assert(sahati.includes('aspect-ratio:1/1'), 'live160 enlarged stage 16:9');
assert(live.includes("aspectRatio:{ideal:9/16}")) /* live266 portrait camera request supersedes */
assert(sahati.includes("#live-stage{width:min(100%,560px)"));
assert(stageFix.includes('__sahatiLive121') && stageFix.includes('occupied120'), 'live123 keeps live120 occupied-seat fix');
assert(stageFix.includes("var AUDIO_DIMS = { 'solo': [1, 1, 1], '2': [2, 1, 2], '4': [2, 2, 4], 'duo': [4, 3, 10], '9': [3, 3, 9], '16': [4, 4, 16] }"), 'live123 audio shapes unchanged: equal circles, max 16');
assert(stageFix.includes('live-audio-grid') && stageFix.includes('live-audio-circle') && stageFix.includes('live-audio-photo'), 'live123 audio circles with round photos');
assert(stageFix.includes("border-radius:50%") && stageFix.includes('audioOverlay(stage, s, occupied120, isGuest120)'), 'live123 audio overlay wired into ensure');
console.log('live-stage ok');

assert(stageFix.includes('__sahatiLive123') && stageFix.includes('LAYOUTS123'), 'live123 five visual layouts');
assert(stageFix.includes("'10': [[0, 0, 50, 50], [50, 0, 50, 50]"), 'live162 ten half: top two upper half');
assert(stageFix.includes('[0, 75, 25, 25]') && live.includes('[0, 50, 25, 25]') && stageFix.includes('live162-ten-half'), 'live162 ten half: eight below in lower half');
assert(!stageFix.includes('[0, 25, 25, 37.5]') && !live.includes('[0, 25, 25, 37.5]'), 'live124 old inverted ten geometry gone');
assert(stageFix.includes("'3': [[0, 0, 50, 100], [50, 0, 50, 50], [50, 50, 50, 50]]"), 'live123 three: host half, guests other half equally');
assert(stageFix.includes("VISUAL_SHAPES123 = ['12', '13', '14', '15', '16', '17']"), 'live184 guest count picker');
assert(live.includes("document.body.dataset.liveShape = '10'") && stageFix.includes('audio124'), 'live124 audio single state: ten equal circles, no preview');
assert(!sahati.includes('data-shape="duo"') && !sahati.includes('data-shape="9"') && !sahati.includes('data-shape="16"'), 'live123 old visual shapes removed from picker');
assert(sahati.includes('data-shape="1"') && sahati.includes('data-shape="3"') && sahati.includes('data-shape="10"'), 'live123 new visual shape buttons');
assert(live.includes('SEATS123') && live.includes('sceneCss') && live.includes("slots='"), 'live123 scene seats exact geometry');
assert(live.includes('MAX_HOSTING123 = 10') && live.includes('__sahatiHostingCapBlocked'), 'live123 hosting cap ten with host');
assert(stageFix.includes('MAX_HOSTING123 = 10') && stageFix.includes('hostingFull123'), 'live123 invite cap ten with host');
assert(sahati.includes('الخروج من المعاينة') || stageFix.includes('الخروج من المعاينة'), 'live123 preview exit button');
assert(stageFix.includes('__sahatiLive124') && live.includes('live-under124'), 'live124 marker');
assert(live.includes('live-under124') && !live.includes('live-back-preview-btn') && !live.includes('live-count124') && live.includes('live283-live-rule'), 'live283 no return-to-preview, no stage/viewers count');
assert(live.includes('live-chat-log') && live.includes('live-like-btn') && live.includes("'livechat'") && live.includes("'livelike'") && live.includes("'livehere'"), 'live124 chat/like/presence channel');
assert(live.includes('live-preview124') && live.includes('الرجوع إلى البث') && live.includes('applyShapeLive124'), 'live124 return to preview without cutting broadcast');
assert(live.includes('live-watch-btn') && live.includes("startLive('viewer'"), 'live124 viewer entry');
assert(live.includes("sink124.id = 'live-controls'") && stageFix.includes('#live-controls{display:none!important}'), 'live124 icon sink hidden, no camera strip under stage');
assert(!sahati.includes('⌄ قائمة صفحتي'), 'live124 preview has no bottom menu');

/* live126 ملاحظات إيهاب عبر سلام */
assert(stageFix.includes('__sahatiLive126') && stageFix.includes('plusTap126') && stageFix.includes('rise126'), 'live126 plus: host picker, viewer rise request');
assert(!stageFix.includes('live126-cam-dot') && stageFix.includes('live130-dots'), 'live130 green dot only, red camera dot removed by Mohammed decision');
assert(!sahati.includes('brightness(1.3)') && sahati.includes('--live126-brightness,1') && stageFix.includes('live126-brightness-range'), 'live126 natural brightness + slider/reset');
assert(!live.includes('stage.appendChild(tap)') && live.includes('live282-services-all'), 'live282 no enlarge pill inside live');
assert(invite.includes('autoInviteAll126') && invite.includes('endAutoInvite126') && live.includes('autoInviteAll126'), 'live126 auto-invite all members once, ends on close');
assert(invite.includes('live-seat-layer') && invite.includes('تعترض اللمس'), 'live126 transparent seat layer removed');
console.log('live126 assertions ok');

/* live127 ملاحظات محمد من هاتفه */
assert(stageFix.includes('__sahatiLive127') && stageFix.includes('live127-presence-dot') && stageFix.includes('المقعد الفارغ بلا أي نقطة'), 'live127 dots only on occupied seats');
assert(stageFix.includes('live127-topbar') && stageFix.includes('live127-members') && stageFix.includes('صورة محمد الدائرية المعلَم'), 'live127 top bar circular faces, whole bar toggles');
assert(live.includes("var fit130 = 'cover'"), 'live156-fill-no-bars cover');
/* live128 ملء الشاشة يبقي الشريط والشات */
assert(live.includes('live128-fs') && live.includes('live141-fs-layer') && !live.includes('requestFullscreen()'), 'live141 fullscreen fixed layer, no browser toast');
assert(live.includes('live-share-btn128') && live.includes('#live-room:fullscreen #live-chat-log'), 'live128 chat/share stay open in fullscreen');
/* live130 مقعد طويل ممتلئ/خضراء فقط/قلب صغير وحقل واسع */
assert(!/&(?:digitalzoom|ptz|scale|degrade)=/.test(live), 'live156-fill-no-bars seat ratio only');
assert(stageFix.includes('__sahatiLive130') && stageFix.includes('body.live127-open:not([data-live-mode="audio"]) #live-stage') && stageFix.includes('#live-chat-row124'), 'live130 chat stays on screen with members open');
assert(!stageFix.includes('border:2px solid #22c55e'), 'live130 no duplicate green ring');
assert(live.includes('flex:1 1 260px') && live.includes('min-width:200px') && live.includes('سهم إرسال معكوف فقط') && live.includes('أيقونة مشاركة صغيرة فقط') && live.includes('قلب فقط بلا إطار/كبسولة'), 'live130 wide chat input, heart-only like');

/* live131 الشريط العلوي يختفي في ملء الشاشة فقط ويعود عند التصغير */
assert(stageFix.includes('__sahatiLive132'), 'live132 marker');
assert(live.includes('#live-room:fullscreen #live127-topbar') && live.includes('#live-room.live128-fs #live127-topbar') && live.includes('#live-room:fullscreen #live127-members') && live.includes('#live-room.live128-fs #live127-members{display:none!important}'), 'live131 topbar and members hidden only in fullscreen');
assert(!live.includes('#live127-topbar{flex:none!important}'), 'live131 topbar no longer kept in fullscreen');

/* live132 زوم الوجه بعد الفتح: مصدر عمودي للمقعد الطويل، مربع للواحد/الأربعة */
assert(live.includes('dims132') && live.includes('live156-fill-no-bars'), 'live156 natural wide');
assert(live.includes('live151-no-double-zoom'), 'live151 natural camera');
assert(/&width=1280&height=720/.test(live), 'live160 wide seat 16:9 source');
assert(!live.includes('&aspectratio='), 'live160 seat ratios inside 16:9 stage');
assert(stageFix.includes('__sahatiLive132'), 'live132 marker');

/* live133: صف العودة للمعاينة والعدد يختفي في التكبير فقط */
assert(stageFix.includes('#live-toprow133,#live-back-preview-btn,#live-count124{display:none!important}'), 'live283 top row belt hidden');
assert(stageFix.includes('live283-live-rule') && stageFix.includes('live283-unrecorded'), 'live283 marker + unrecorded choice');
assert(stageFix.includes('__sahatiLive133'), 'live133 marker');

/* live134: بث مباشر مجدول */
assert(stageFix.includes('__sahatiLive134') && stageFix.includes('live-sched134-box') && stageFix.includes('بث مباشر مجدول'), 'live134 scheduled box');
assert(stageFix.includes('#live-shape-picker button[data-shape="10"]{grid-column:4}'), 'live134 ten icon far left under four');
assert(stageFix.includes('sched134-title') && stageFix.includes('sched134-guests') && stageFix.includes('sched134-img') && stageFix.includes('sched134-tz'), 'live134 form: title guests image timezone');
const sched134 = fs.readFileSync('public/scheduled.html', 'utf8');
assert(sched134.includes('property="og:title"') && sched134.includes('property="og:image"') && sched134.includes('sched134-count'), 'live134 invite page OG + countdown');
assert(sched134.includes('بدأ البث الآن') && sched134.includes('sahati.html#view-live'), 'live134 zero -> enter live');
console.log('live134 assertions ok');

/* live135: صفحة الدخول على شاشة واحدة + تمرير احتياطي */
assert(stageFix.includes('__sahatiLive135') && stageFix.includes('live135-fit'), 'live135 fit marker');
assert(stageFix.includes('overflow-y:auto!important') && stageFix.includes('touch-action:pan-y'), 'live135 touch scroll fallback');
assert(stageFix.includes(':has(#live-stage) .sahati{overflow:hidden!important}'), 'live135 stage stays locked');
console.log('live135 assertions ok');

/* live138: رابط مجدول قصير + صورة مختارة في بطاقة المشاركة */
assert(stageFix.includes('__sahatiLive136') && stageFix.includes("'#2' + b64u134"), 'live138 short invite link');
assert(stageFix.includes('sched136-imgcode') && stageFix.includes('data-sched136-shareimg'), 'live138 preset image + share with image');
assert(!stageFix.includes("t: 'sched134'"), 'live138 no Firebase invite PUT (proven 401)');
const sched136 = fs.readFileSync('public/scheduled.html', 'utf8');
assert(sched136.includes('TZ136') && sched136.includes("charAt(0) === '2'"), 'live138 short decode, old long kept');
for (const [f, img] of [['public/s.html','mohammed-fadi-alhaffar.jpg'],['public/sa.html','images/angel-og.jpg'],['public/sy.html','images/ayat-allah.jpg'],['public/si.html','images/ism-allah.jpg']]) {
  const page = fs.readFileSync(f, 'utf8');
  assert(page.includes('og:image" content="https://mohammed-fadi-alhaffar.com/' + img), 'live138 OG image ' + f);
  assert(page.includes('sched134-count'), 'live138 countdown ' + f);
}
console.log('live138 assertions ok');
assert(stageFix.includes('__sahatiLive137') && stageFix.includes('live138-entry-fix'), 'live138 entry fix');
assert(stageFix.includes('__sahatiLive138') && stageFix.includes('data-sched138-cancel') && stageFix.includes('إلغاء الدعوة وحذفها'), 'live138 cancel invite button');
assert(stageFix.includes('body:has(#live-stage) #live-sched134-saved{display:none'), 'live138 saved card hidden during instant live');
console.log('live138 assertions ok');

/* live139: منتقي المعاينة يختفي متى بدأ البث */
assert(stageFix.includes('__sahatiLive139') && stageFix.includes('live139-picker-hide'), 'live139 marker');
assert(stageFix.includes('body:has(#live-stage) #live-shape-picker,'), 'live139 picker hidden during live');
assert(stageFix.includes('body:has(#live-stage) #live-black-box,'), 'live139 black box hidden during live');
console.log('live139 assertions ok');

/* live140: وجه طبيعي في المقعد المربع + مقاعد فارغة سوداء */
assert(stageFix.includes('__sahatiLive140') && stageFix.includes('live140-empty-seats'), 'live140 marker');
assert(stageFix.includes('.live-fix-plus[aria-hidden="false"]{background:#000!important;border:2px dashed #22c55e!important;color:#22c55e!important}'), 'live140 empty seat black, green frame and plus');
assert(live.includes('live151-no-double-zoom'), 'live151 marker live.js');
assert(live.includes('live168-frozen161') && !live.includes('maxBitrate:3500') && live.includes('live170-tall-wide-source') && live.includes('width:1152,height:1440'), 'live168 frozen161 camera');
assert(live.includes('كاميرا') && live.includes('طبيعية'), 'live151 solo natural');
assert(!live.includes('digitalzoom') && !live.includes('&zoom='), 'live156-fill-no-bars zoom 1x only');
console.log('live140 assertions ok');

/* live141: لا قفزة زوم + تكبير بلا إشارة متصفح */
assert(stageFix.includes('__sahatiLive141') && stageFix.includes('live141-nozoom'), 'live141 marker');
assert(!live.includes("'cover' : 'contain'"), 'live151 no cover contain');
assert(live.includes('live141-fs-layer') && !/box128\.requestFullscreen/.test(live), 'live141 fullscreen layer only, no browser toast');
console.log('live141 assertions ok');

/* live142: دعوة واحدة لكل بث + سطوع صاحب الصورة عند الطرفين */
assert(stageFix.includes('__sahatiLive142') && stageFix.includes('live142-invite-once') && stageFix.includes('live142-brightness'), 'live142 marker');
assert(!stageFix.includes("Object.assign({}, activeInvite, { ts: Date.now() })"), 'live142 no invite heartbeat re-stamp');
const receiver142 = fs.readFileSync('public/live-receiver.js', 'utf8');
assert(receiver142.includes('__sahatiLive142Receiver') && receiver142.includes('onStage142'), 'live142 receiver dedupe/on-stage');
const invite142 = fs.readFileSync('public/live-invite.js', 'utf8');
assert(invite142.includes('live142AutoInvited'), 'live142 auto-invite persisted once');
console.log('live142 assertions ok');

/* live144: لا سطوع على صفحة الشات + دعوة عبر messages بلا 401 */
assert(stageFix.includes('__sahatiLive143') && stageFix.includes('live143-chat-only') && stageFix.includes('live143-invite-messages'), 'live144 marker');
assert(!stageFix.includes('ensureSlider142') && !stageFix.includes("wrap.id = 'live142-brightness'"), 'live144 no brightness slider on live/chat page');
assert(stageFix.includes('ensureBrightness126') && stageFix.includes('live-preview124-tools'), 'live144 brightness stays in preview/settings');
assert(!stageFix.includes("encodeURIComponent(fromId + '-' + to)"), 'live144 no presence invite write (401)');
assert(!invite142.includes("encodeURIComponent(me + '-' + def.id)") && !invite142.includes("encodeURIComponent(me + '-' + to)"), 'live144 auto-invite no presence write/delete');
assert(receiver142.includes('__sahatiLive143Receiver') && receiver142.includes('pollMessages143'), 'live144 receiver reads invite messages');
console.log('live144 assertions ok');
/* live144: البريد بعد البث، دعواتي داخله، ثلاثة أقسام */
assert(stageFix.includes('__sahatiLive144') && stageFix.includes('live144-mailbox'), 'live144 marker');
assert(stageFix.includes('رسائلي') && stageFix.includes('دعوات وصلتني') && stageFix.includes('دعواتي للإرسال'), 'live144 mailbox three sections');
assert(sahati.includes("['mail','✉️ البريد']") && !sahati.includes("['invites','🎟️ دعواتي']"), 'live144 menu mail after live, no standalone invites');
console.log('live144 assertions ok');
/* live145: وجه كامل بهواء + إطار أخضر أونلاين */
const live145js = fs.readFileSync('public/live.js', 'utf8');
assert(stageFix.includes('__sahatiLive145') && stageFix.includes('live145-nozoom-ring'), 'live145 marker');
assert(!live145js.includes('tall130 ? 70') && !live145js.includes('&aspectratio='), 'live160 no shrink seat ratio');
assert(stageFix.includes('live127-offline') && stageFix.includes('#22c55e'), 'live145 green online red offline ring');
console.log('live145 assertions ok');
/* live146: صورة تملأ مقعدها + مصدر إطار كامل بلا قصّ */
assert(stageFix.includes('__sahatiLive146') && stageFix.includes('live146-fullframe-fill'), 'live146 marker');
assert(live145js.includes('dims132') && !live145js.includes('&quality='), 'live148 8am no quality');
assert(!/&(?:quality|scale|degrade|digitalzoom|ptz)=/.test(live145js), 'live156-fill-no-bars links clean');
assert(stageFix.includes('__sahatiLive151') && stageFix.includes('live151-no-double-zoom'), 'live151 marker');
assert(!live145js.includes('? 125 : 100') && live145js.includes("var fit130 = 'cover'"), 'live158 element 100 cover single crop');
assert(!live145js.includes('degrade=') && !live145js.includes('scale=') && live145js.includes('live151-no-double-zoom'), 'live151 no adaptation');
assert(stageFix.includes('live158-no-zoom-ui') && !stageFix.includes('تثبيت الزوم'), 'live158 no zoom slider/pin');
assert(stageFix.includes('live151-zoom-shape') && stageFix.includes('live151-zoom-camera') && stageFix.includes('getUserMedia'), 'live151 preview shape right + live camera same measures');
assert(live145js.includes('live158-natural-tv') && !/transform:scale\((?!X)/.test(live145js), 'live158 no transform zoom');
assert(stageFix.includes('__sahatiLive152') && stageFix.includes('live152-no-donate-overlay') && stageFix.includes('live152-zoom-visible'), 'live152 markers');
const install152 = fs.readFileSync('public/install.js', 'utf8');
assert(install152.includes('live152-no-donate-overlay') && /sahati|arena/.test(install152), 'live152 donate excluded sahati/arena');
assert(stageFix.includes('#live-preview.open{max-height:none'), 'live152 preview not clipped');
console.log('live152 assertions ok');
assert(stageFix.includes('__sahatiLive153') && stageFix.includes('live153-zoom-wysiwyg') && stageFix.includes('live153-no-extra-preview'), 'live153 markers');
assert(stageFix.includes('#live-preview #live-preview-grid,#live-preview #live-preview-chat{display:none!important}'), 'live153 extra preview box removed');
assert(!stageFix.includes("setTimeout(function () { pin.textContent = 'تثبيت الزوم'; }, 1600)"), 'live153 pin no flicker revert');
assert(stageFix.includes("document.getElementById('live-stage') && window.__live151ApplyZoom"), 'live153 pin no iframe reload in preview');
assert(stageFix.includes('__sahatiLive156') && stageFix.includes('live156-fill-no-bars') && stageFix.includes('live156-no-extra-preview'), 'live156 markers');
assert(!stageFix.includes("range.id = 'live151-zoom-range'"), 'live158 no zoom range');
assert(live145js.includes('&width=1280&height=720'), 'live160-natural-tv 16:9 seat source');
assert(!live145js.includes('&cover&') && !live145js.includes('125%') && live145js.includes('live158-match-preview'), 'live158 single cover crop like preview');
console.log('live158 assertions ok');
assert(!/transform:scale\((?!X)/.test(live145js), 'live158 no seat zoom');
console.log('live153 assertions ok');
assert(stageFix.includes('live156-fill-no-bars') && stageFix.includes('object-fit:cover'), 'live156 preview natural wide');

assert(stageFix.includes('__sahatiLive158') && stageFix.includes('live158-natural-tv') && stageFix.includes('live158-no-zoom-ui'), 'live158 markers');


/* live160: المسرح كله 16:9 والمقاعد بتوزيعها الأصلي */
assert(stageFix.includes('__sahatiLive160') && stageFix.includes('live160-stage-16x9') && stageFix.includes('live160-no-zoom-ui'), 'live160 markers');
assert(live.includes("stageEl.style.aspectRatio = '1/1'") && stageFix.includes('live161-square-stage'), 'live160 visual stage 16:9, audio circles unchanged');
assert(stageFix.includes('#live151-zoom-shape,#live151-zoom-camera{aspect-ratio:1/1!important}'), 'live161 preview boxes square');
assert(stageFix.includes('live160-preview-host-seat') && stageFix.includes('dims160(shape)'), 'live160 preview host seat/source match live');
assert(live.includes('live161-square-stage'), 'live161 square stage sources');
console.log('live160 assertions ok');
assert(stageFix.includes('live160-natural-source') && !stageFix.includes('aspectRatio: { exact') && stageFix.includes('aspectRatio: { ideal: dims160(shape).aspectRatio }'), 'live174 portrait ideal ratio, no exact ratio crop');

/* live161 canvas crop */
assert(live.includes('live161-canvas-crop')&&live.includes('captureStream(24)') /* live269-back-send */&&live.includes('VDONinjaSDK'),'live161 canvas publish');
assert(stageFix.includes('__sahatiLive162')&&stageFix.includes('live162-tall-natural'),'live162 preview tall natural');
console.log('live162 assertions ok');

assert(stageFix.includes('__sahatiLive164')&&stageFix.includes('live164-seat-order'),'live164 seat order marker');
assert(live.includes('ownSeat164')&&live.includes('live164-seat-order'),'live164 own seat');
assert(!live.includes("'guest-' + Math.random"),'live164 guest stream id without dash/underscore');
console.log('live164 assertions ok');
assert(stageFix.includes('__sahatiLive168')&&stageFix.includes('live168-frozen161')&&live.includes('live168-frozen161'),'live168 frozen161 marker');
assert(live.includes('live168-mirror')&&stageFix.includes('live168-mirror')&&live.includes('transform:scaleX(-1)')&&stageFix.includes('transform:scaleX(-1)'),'live168 mirror own view');
assert(!live.includes('live165')&&!live.includes('live166')&&!live.includes('live167')&&!stageFix.includes('live165-tall')&&!stageFix.includes('live167-tall'),'live168 no post-164 camera solutions');
console.log('live168 assertions ok');
assert(stageFix.includes('__sahatiLive169')&&stageFix.includes('live169-remote-retry')&&live.includes('live169-remote-retry')&&live.includes('live169-count'),'live169 remote retry marker');
assert(!live.includes('live164-online-guests'),'live169 no remote placeholder for merely online members');
assert(stageFix.includes('__sahatiLive170')&&stageFix.includes('live170-tall-natural')&&live.includes('live170-tall-wide-source')&&stageFix.includes('live170-member-host-plus')&&live.includes('live170-member-host-plus'),'live170 tall/member-host marker');
assert(stageFix.includes('__sahatiLive171')&&stageFix.includes('live171-tall-single')&&live.includes('live171-tall-single')&&!live.includes('scale(1,-1)')&&!stageFix.includes('scale(1,-1)'),'live171 single tall no mirror extension');
assert(stageFix.includes('__sahatiLive173')&&stageFix.includes('live175-upright-no-rotate')&&live.includes('live175-upright-no-rotate')&&!live.includes('rotate(Math.PI/2)')&&!stageFix.includes('rotate(Math.PI/2)'),'live174 upright no rotate');
assert(stageFix.includes('__sahatiLive172')&&stageFix.includes('live172-sticky-invite-bar'),'live172 sticky');
console.log('live174 assertions ok');
assert(stageFix.includes('live174-mail-clean')&&stageFix.includes('mail174-clean')&&stageFix.includes('mail174Deleted'),'live174 mailbox clean');
assert(sahati.includes('live174-sahati-items')&&sahati.includes('live174-back')&&sahati.includes('فيديوهاتي'),'live174 sahati back/videos');
const invite174=require('fs').readFileSync('public/live-invite.js','utf8');
assert(invite174.includes('live174-members-green')&&invite174.includes('bassam-mustafa')&&invite174.includes('live174-photo-dot'),'live174 members green/photo dot');
const videos174=require('fs').readFileSync('public/videos.html','utf8');
assert(videos174.includes('live174-video-share')&&videos174.includes('share/video-'),'live174 video share');
assert(require('fs').existsSync('public/share/video-SFHSuCGd8fY.html'),'live174 video share page');
console.log('live174 assertions ok');

assert(stageFix.includes('__sahatiLive175')&&stageFix.includes('live175-smooth-fill')&&live.includes('live175-smooth-fill')&&live.includes("ctx.filter='blur('")&&stageFix.includes("ctx.filter='blur('"),'live175 smooth fill no streaks');
assert(!live.includes('edge171,0,by-1')&&!stageFix.includes('edge171,0,by-1'),'live175 no sharp edge extension');
console.log('live175 assertions ok');

assert(stageFix.includes('__sahatiLive176')&&stageFix.includes('live176-zoom-out')&&live.includes('live176-zoom-out')&&live.includes('zoom176')&&stageFix.includes('zoom176'),'live176 zoom out preview=live');
assert(sahati.includes('live176-tight-gap')&&sahati.includes('#profile-head{margin-top:2px'),'live176 tight gap menu/card');
assert(videos174.includes('live176-video-land')&&videos174.includes('place176')&&videos174.includes('scroll-margin-top'),'live176 video landing exact');
assert(stageFix.includes('__sahatiLive177')&&stageFix.includes('live177-no-blur-fill')&&live.includes('live177-no-blur-fill')&&live.includes("if((R<0.6||isExperimental179())&&parseInt(shape123(),10)<20){ctx.fillStyle='#04150d'") /* live263: fullscreen blurred fill instead */&&stageFix.includes("indexOf(shape)>-1){ctx.fillStyle='#04150d'"),'live177 tall seat solid fill no blur preview=live');
assert(live.includes('zoom176=(isExperimental179()?0.94:(R<0.6?0.88:0.94))')&&stageFix.includes('?0.94:(R<0.6?0.88:0.94)'),'live194 experimental zoom 0.94 unchanged');
assert(stageFix.includes('__sahatiLive178')&&stageFix.includes('live178-tv-single')&&live.includes('live178-tv-single')&&stageFix.includes("'11'")&&live.includes("'11': [[0, 0, 100, 100]]"),'live178 tv single shape beside existing');
assert(live.includes("isExperimental179()")&&stageFix.includes('experimentalAspect179'),'live178 tv frame 4/5 preview=live');
assert(live.includes('zoom176=(isExperimental179()?0.94:(R<0.6?0.88:0.94))'),'live194 zoom unchanged');
assert(stageFix.includes('__sahatiLive179')&&stageFix.includes('live179-tv-experimental')&&live.includes('live179-tv-experimental'),'live179 experimental marker');
['12','13','14','15','16','17','18'].forEach(function(sh){assert(live.includes("'"+sh+"':")&&stageFix.includes("'"+sh+"':"),'live179 experimental shape '+sh);});
assert(stageFix.includes('live179-picker-label')&&stageFix.includes('تجربة')&&sahati.includes('live179-picker-label'),'live179 تجربة label under picker');
assert(live.includes('syncExperimental179')&&live.includes('?10:7')&&stageFix.includes('parseInt(shape(),10)>=20?10:(isExperimental179()?7:MAX_HOSTING123)'),'live184 auto-grow cap six guests');
assert(live.includes("'17': 'ستة ضيوف'")&&!stageFix.includes('live179-experimental-plus'),'live210 preview guest count, experimental plus circle removed at Mohammed word');
assert(live.includes('__sahatiLive180')&&stageFix.includes('__sahatiLive180')&&live.includes('live180-guest-sees-both'),'live180 guest sees both marker');
assert(live.includes('syncExperimentalGuest180')&&live.includes('parseInt(hostShape182,10)<parseInt(cur180,10)'),'live180 stale invite shape cannot shrink guest experimental stage');
assert(live.includes('__sahatiLive181')&&stageFix.includes('__sahatiLive181')&&live.includes('live181-channel-flag-bars')&&stageFix.includes('live181-channel-flag-bars'),'live181 channel flag bars marker');
assert(live.includes('قناة المنهج الكوني القرآني')&&live.includes('live189-channel-label')&&!live.includes("label='القناة الأولى'")&&live.includes("SY:'السورية'")&&live.includes("IL:'الإسرائيلية'"),'live181 top channel strip and bottom channel label, no الأولى (live189)');
assert(live.includes("m.t === 'flags181'")&&live.includes('sendFlags181')&&stageFix.includes('live181-flag-panel')&&stageFix.includes('أعلام المقاعد'),'live181 host alone chooses seat flags, guest receives');
assert(stageFix.includes('growExperimental181')&&live.includes('__live181ApplyShape'),'live181 plus opens next screen even empty');
assert(stageFix.includes('FLAG_CODES181')&&stageFix.includes('SY')&&stageFix.includes('DZ')&&stageFix.includes('IL'),'live181 all flags list');
assert(live.includes('__sahatiLive182')&&stageFix.includes('__sahatiLive182')&&live.includes('live182-guest-sees-both-presence')&&stageFix.includes('live182-guest-sees-both-presence'),'live182 guest sees both via presence marker');
assert(live.includes('hostShape182')&&live.includes('applyShapeLive124(hostShape182)'),'live182 guest applies host shape from presence fully');
assert(stageFix.includes('~183.')&&!stageFix.includes('clean.shape')&&!stageFix.includes('clean.flags')&&!stageFix.includes('clean.chat'),'live183 presence carries shape flags chat in id suffix, no extra fields (401)');
assert(live.includes('hostVid182'),'live182 guest expands when host frames arrive without heartbeat');
assert(live.includes('window.__chat182')&&live.includes('cm183')&&stageFix.includes('chatEnc183'),'live183 chat and like ride presence id suffix');
assert(live.includes('__sahatiLive183')&&stageFix.includes('__sahatiLive183')&&stageFix.includes('live183-invite-no-401'),'live183 invite no 401 marker');
assert(live.includes('suf183')&&live.includes('cm183'),'live183 guest decodes shape flags chat from presence id suffix');
assert(invite174.includes('live183-big-close-swipe')&&invite174.includes('width:48px;height:48px'),'live183 invite panel close is a big 48px touch target with swipe-down');
assert(require('fs').readFileSync('public/live-receiver.js','utf8').includes('live183-sticky-bar-everywhere'),'live183 sticky red bar not hidden by stale session flag');
assert(stageFix.includes('live184-close-no-invite')&&stageFix.includes("button[data-for-id]")&&stageFix.includes('live184-panel-close'),'live184 red X closes panel, never sends invite');
assert(invite.includes('live184-close-no-invite')&&invite.includes('ownerId184')&&!invite.includes('panel.dataset.forId'),'live184 panel itself carries no data-for-id');
assert(stageFix.includes("'13': [[0, 0, 66.667, 100], [66.667, 0, 33.333, 50], [66.667, 50, 33.333, 50]]"),'live184 three division host two-thirds left, guests stacked right');
assert(stageFix.includes('live184-guest-count')&&stageFix.includes("'12', '13', '14', '15', '16', '17'")&&stageFix.includes('عدد المستضافين')&&stageFix.includes('ستة ضيوف'),'live184 guest count picker one to six');
assert(live.includes('live184-guest-count')&&live.includes('المعاينة وعدد المستضافين'),'live184 preview guest count');
assert(stageFix.includes('live184-spotlight-half')&&live.includes('spotLayout184')&&stageFix.includes('كبّرت صورته لنصف الشاشة'),'live184 tap seated person enlarges to half screen');
assert(stageFix.includes('live185-two-guests-stay-three')&&stageFix.includes('occupiedNow123()<seats'),'live185 plus invites into empty seat, two guests stay three never four');
assert(stageFix.includes('live185-red-x-closes')&&invite.includes('live185-red-x-closes')&&invite.includes("setProperty('display','none','important')"),'live185 red X closes panel with important');
assert(stageFix.includes('live186-picker-inside-gold')&&stageFix.includes('repeat(3,minmax(0,1fr))')&&!stageFix.includes('min-width:96px'),'live186 guest-count and preview icons inside gold border');
assert(stageFix.includes('live187-bars-equal-flag-inside')&&stageFix.includes('var botH=topH')&&live.includes('live187-bars-equal-flag-inside')&&live.includes('var botH=topH'),'live187 green bars equal by shrinking bottom, flag inside rectangle');
assert(stageFix.includes('live187-flags-wanted-only')&&stageFix.includes('KURD')&&stageFix.includes('UA')&&!stageFix.includes("'JP'")&&!/FLAG_CODES181='[^']*\bJP\b/.test(stageFix),'live187 flags wanted only: Arab world, Israel, Kurdish, US, Canada, Europe incl Ukraine Russia');
assert(stageFix.includes('live188-solo-default')&&stageFix.includes("document.body.dataset.liveShape='11'")&&stageFix.includes('__live188GuestChosen'),'live188 solo default, all guests off on entry, no new icon');
assert(stageFix.includes('live189-picture-down-no-black')&&live.includes('live189-picture-down-no-black')&&live.includes('live190-picture-centered')&&stageFix.includes('live190-picture-centered')&&live.includes('(H-2*barH189-dh176)/2')&&stageFix.includes('(vid.height-2*barH189-dh176)/2'),'live190 picture centered between bars, black above equals black below, zoom untouched');
assert(stageFix.includes('live194-two-half-screen')&&live.includes('live194-two-half-screen')&&stageFix.includes('live194-fullscreen-solo-only')&&stageFix.includes('__sahatiLive194')&&stageFix.includes("shape232()==='11'"),'live194 two-person stage to half screen, icons below, fullscreen solo only');
assert(stageFix.includes('live195-main-shape-everywhere')&&live.includes('live195-main-shape-everywhere')&&stageFix.includes('__sahatiLive195'),'live195 main shape everywhere marker');
assert(live.includes("if(isExperimental179())return 0.8; /* live195-main-shape-everywhere")&&!live.includes("objectFit=shape123()==='12'?'contain'")&&!stageFix.includes('object-fit:contain!important;background:#04150d'),'live195 every square 4/5 like solo, no tall contain seat');
console.log('live195 assertions ok');

const member196=fs.readFileSync('public/member.html','utf8');
assert(member196.includes('live196-member-page')&&member196.includes('profile-card')&&member196.includes('profile-photo'),'live196 member page like own page');
assert(!member196.includes('<h1>ساحة ')&&!member196.includes('بث مرئي'),'live196 no arena head/live buttons on member page');
assert(member196.includes('own-actions')&&member196.includes('غيّر صورتك')&&member196.includes('عدّل اسمي ونبذتي'),'live196 own actions only for owner');
assert(member196.includes('post-author')&&member196.includes('لا منشورات بعد في صفحة هذا العضو'),'live196 posts under profile');
assert(member196.includes('live197-member-circle')&&member196.includes('.profile-card{display:block')&&member196.includes('.profile-card .profile-initial{width:190px;height:190px;aspect-ratio:1/1;flex:0 0 auto'),'live197 member circle not oval');
console.log('live197 assertions ok');
const members198 = stageFix;
assert(members198.includes('live198-member-photo') && members198.includes('uploadExisting198') && members198.includes('sahatiPhotoSent198'), 'live198 existing member photo uploads itself');
assert(members198.includes("}, true);") && members198.includes('apply198'), 'live198 capture before clear + canon name match');
assert(member196.includes('live198-member-photo') && member196.includes('f198'), 'live198 member page canon photo match');
console.log('live198 assertions ok');
const receiver199=fs.readFileSync('public/live-receiver.js','utf8');const receiver200art=receiver199;
const install199=fs.readFileSync('public/install.js','utf8');
assert(receiver199.includes('live200-member-photo-presence') && receiver199.includes('photo200') && receiver199.includes('sahatiPhotoCache200'), 'live200 photo chunks via presence, cached at viewer');
assert(install199.includes('live-receiver.js?v=20261229live288'), 'live200 receiver fresh on every page');
assert(member196.includes('live200-member-photo-poll') && member196.includes('setInterval(poll199,4000)'), 'live200 member page polls photo');
assert(receiver200art.includes('art200') && receiver200art.includes('sahatiArticlesCache200') && receiver200art.includes('ownArticles200'), 'live200 articles via presence chunks');
assert(member196.includes('live200-four-icons') && member196.includes('انشر مقال') && member196.includes('بث مباشر 🔴') && member196.includes('live200-article-composer'), 'live200 four icons + article composer');
assert(fs.readFileSync('public/live-invite.js','utf8').includes('live200-clicked-member-stays-offline'),'live200 clicked member stays offline');
console.log('live200 assertions ok');
assert(fs.readFileSync('public/sahati.html','utf8').includes('live201-four-icons-sahati') && fs.readFileSync('public/sahati.html','utf8').includes('profile-article-btn') && fs.readFileSync('public/sahati.html','utf8').includes('profile-live-btn'),'live201 four icons on sahati profile itself');
assert(receiver199.includes('live202-photo-persistent-slots') && receiver199.includes('sahatiPhotoSent218') && receiver199.includes('sahatiPhotoCacheTs202'),'live202 photo chunks persist in own presence slots, newest wins');
console.log('live201 assertions ok');
assert(fs.readFileSync('public/sahati.html','utf8').includes('live202-articles-own-box') && fs.readFileSync('public/sahati.html','utf8').includes('data-del202') && fs.readFileSync('public/sahati.html','utf8').includes('data-edit202'),'live202 articles own box below header, edit+delete');
assert(receiver199.includes('del200') && receiver199.includes('sahatiArticlesDeleted202'),'live202 delete tombstone reaches viewers');
console.log('live202 assertions ok');
assert(receiver199.includes('live203-member-photo-identity') && receiver199.includes('live203-member-photo-small-chunks') && receiver199.includes('sahatiPhotoSent218'),'live203 photo identity/small chunks/resend');
console.log('live203 assertions ok');
const carousel204=fs.readFileSync('public/members-carousel.js','utf8');const index204=fs.readFileSync('public/index.html','utf8');
assert(carousel204.includes('live204-short-daily-slide') && index204.includes('live204-short-daily-slide') && index204.includes('members-carousel.js?v=20261229live288'),'live204 short daily slide marker/cache');
assert(!carousel204.includes('mc-excerpt') && !carousel204.includes('mc-date') && !carousel204.includes('dateAr') && !carousel204.includes('height:196px'),'live204 slide has no excerpt/date/tall body');
assert(carousel204.includes('mc-cardlink') && carousel204.includes('mc-author'),'live204 whole slide is one link to the post, author photo+name only');
assert(!index204.includes('single-post-view'),'live204 click navigates to the post, no overlay clone');
console.log('live204 assertions ok');

const sahati205=fs.readFileSync('public/sahati.html','utf8');const receiver205=fs.readFileSync('public/live-receiver.js','utf8');
assert(sahati205.includes('live205-article-poster-share') && sahati205.includes('article-poster-sep205') && sahati205.includes('data-share205') && sahati205.includes('شارك المقال'),'live205 sahati poster separator + share button');
assert(receiver205.includes('live205-article-poster-share') && receiver205.includes('article-poster-sep205') && receiver205.includes('data-share205') && receiver205.includes('#article-'),'live205 member page poster separator + share link to article');
assert(!sahati205.includes('article-sep203') && !receiver205.includes('article-sep203'),'live205 black poster separator replaces thin gold one');
console.log('live205 assertions ok');

const member206=fs.readFileSync('public/member.html','utf8');
assert(sahati205.includes('live220-member-share-card') && sahati205.includes('navigator.canShare') && sahati205.includes('files:[file]'),'live220 sahati share sends member card file + title + link');
assert(receiver205.includes('live220-member-share-card') && receiver205.includes('navigator.canShare') && receiver205.includes('files:[file]'),'live220 member page share sends member card file + title + link');
assert(member206.includes('live206-article-share-image') && member206.includes('property="og:image"') && member206.includes('summary_large_image'),'live206 member link preview has site image, not blank');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live206 cache version');
console.log('live206 assertions ok');

const index207=fs.readFileSync('public/index.html','utf8');
assert(index207.includes('live207-home-order-after-contributors') && index207.includes("querySelector('.donate-card')") && index207.includes('insertBefore(promo,donate207)') && index207.includes('insertBefore(w,donate207)'),'live207 promo + daily posts moved after contributors box, before donate card');
assert(index207.includes('members-carousel.js?v=20261229live288'),'live207 carousel cache');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live207 cache version');
console.log('live207 assertions ok');

const stage209=fs.readFileSync('public/live-stage-fix.js','utf8');
const live209=fs.readFileSync('public/live.js','utf8');
const sahati209=fs.readFileSync('public/sahati.html','utf8');
assert(stage209.includes('live209-six-guests-half')&&live209.includes('live209-six-guests-half')&&sahati209.includes('live209-six-guests-half'),'live209 six guests half marker in stage, live and sahati');
assert(stage209.includes('[0, 16.667, 50, 66.667]')&&live209.includes('[0, 16.667, 50, 66.667]'),'live209 host half width centred main shape');
assert(stage209.includes('[75, 66.667, 25, 33.333]')&&live209.includes('[75, 66.667, 25, 33.333]'),'live209 six guests two by three in other half');
assert(!stage209.includes('[0, 0, 40, 100]')&&!live209.includes('[0, 0, 40, 100]')&&!sahati209.includes('[0,0,40,100]'),'live209 old three-column guest seats gone');
assert(stage209.includes("'17':'16/15'")&&live209.includes("'17':'16/15'"),'live209 stage aspect 16/15');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live209 cache version');
console.log('live209 assertions ok');

const stage210=fs.readFileSync('public/live-stage-fix.js','utf8');
const live210=fs.readFileSync('public/live.js','utf8');
assert(stage210.includes('live210-no-experimental-row')&&live210.includes('live210-no-experimental-row'),'live210 marker in stage and live');
assert(!stage210.includes('live179-experimental-plus')&&!stage210.includes('live179-experimental-label'),'live210 plus circle and experimental word gone');
assert(stage210.includes('barsOverlay181(stage,s,isGuest)'),'live210 channel flag bars kept');
assert(live210.includes("margin:.3rem auto 0")&&!live210.includes("margin:0 0 .4rem"),'live283 under-stage sticks to stage, no top row');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live210 cache version');
console.log('live210 assertions ok');

const recv211=fs.readFileSync('public/live-receiver.js','utf8');
const sahati211=fs.readFileSync('public/sahati.html','utf8');
const member211=fs.readFileSync('public/member.html','utf8');
assert(recv211.includes('live211-member-photo-article-video')&&recv211.includes('live211-chunk-id-limit')&&recv211.includes('j+=84'),'live211 chunks fit Firebase 120-char id limit');
assert(recv211.includes('live211-compact-chunks')&&recv211.includes('SLUG211'),'live211 compact chunk format');
assert(recv211.includes('smallVideo211')&&recv211.includes('post.t')&&recv211.includes('post.v'),'live211 member video broadcast');
assert(sahati211.includes('live211-color-scheme')&&member211.includes('live211-color-scheme')&&sahati211.includes('color-scheme:light only'),'live211 page colour stays green, no forced dark brown');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live211 cache version');
console.log('live211 assertions ok');
/* live212-member-vip-identity: صفحة العضو منفصلة عن ساحة الموقع */
const recv212=fs.readFileSync('public/live-receiver.js','utf8');
const member212=fs.readFileSync('public/member.html','utf8');
const sahati212=fs.readFileSync('public/sahati.html','utf8');
const index212=fs.readFileSync('public/index.html','utf8');
const feed212=JSON.parse(fs.readFileSync('public/members-feed.json','utf8'));
assert(recv212.includes('live212-member-vip-identity')&&recv212.includes("'id200':'i'")&&recv212.includes('sahatiIdentityCache212'),'live212 name/bio broadcast');
assert(member212.includes('live212-vip-gold')&&member212.includes('امتيازاتك الخاصة')&&!member212.includes('>عضو في ساحة الموقع<'),'live212 VIP gold for four only');
assert(sahati212.includes('profile-vip212')&&sahati212.includes('vip212-own'),'live212 own page VIP gold');
assert(feed212.members.some(m=>m.slug==='ilham'&&m.role==='عضو مميز'&&m.inviteCards===0),'live270 Ilham distinguished');
assert(feed212.members.filter(m=>m.role==='VIP').map(m=>m.slug).sort().join(',')==='abu-mohannad,deniz,ehab,fusion,lain,mohammed-fadi-alhaffar'&&feed212.members.every(m=>!/ساحة/.test(m.bio||'')),'live270 feed VIP six incl Leen, Ilham distinguished no cards, no arena bio');
assert(index212.includes('arena-box212')&&index212.includes('أعضاء الموقع')&&index212.includes('الانضمام إلى الموقع')&&!index212.includes('ساحة أعضاء الموقع')&&fs.readFileSync('public/arena.html','utf8').includes('apply-confirm212')&&index212.includes('arena-box212-green'),'live212 home arena box plain green, two buttons');
assert(fs.readFileSync('public/live-stage-fix.js','utf8').includes('live212-identity-exempt'),'live212 identity chunks exempt from tail');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live212 cache version');
console.log('live212 assertions ok');

/* live213-photo-first: صورة العضو تطلع فوراً ولا يحبسها فيديو/مقال عالق */
const recv213=fs.readFileSync('public/live-receiver.js','utf8');
const sahati213=fs.readFileSync('public/sahati.html','utf8');
assert(recv213.includes('live213-photo-first')&&recv213.includes('__sendMember213')&&!recv213.includes('if(prepare200.photoPending||prepare200.pending211)'),'live213 photo/identity not blocked by pending article/video');
assert(sahati213.includes('live213-photo-first')&&sahati213.includes('__sendMember213'),'live213 photo shrunk before save and sent at once');
assert(fs.readFileSync('public/sw.js','utf8').includes('live-receiver\\.js')&&fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live213 receiver no-store + cache version');
console.log('live213 photo-first assertions PASS');

/* live214-swap-icons: انشر مقال مكان عدّل اسمي ونبذتي والعكس، وغيّر صورتك وبث مباشر كما هما */
const sahati214=fs.readFileSync('public/sahati.html','utf8');
const member214=fs.readFileSync('public/member.html','utf8');
const seg214=sahati214.slice(sahati214.indexOf('live214-swap-icons'));
assert(seg214.indexOf('profile-photo-label')<seg214.indexOf('عدّل اسمي ونبذتي')&&seg214.indexOf('عدّل اسمي ونبذتي')<seg214.indexOf('انشر مقال')&&seg214.indexOf('انشر مقال')<seg214.indexOf('بث مباشر'),'live214 sahati icons order photo/edit/article/live');
const segm214=member214.slice(member214.indexOf('live214-swap-icons'));
assert(segm214.indexOf('غيّر صورتك')<segm214.indexOf('عدّل اسمي ونبذتي')&&segm214.indexOf('عدّل اسمي ونبذتي')<segm214.indexOf('انشر مقال')&&segm214.indexOf('انشر مقال')<segm214.indexOf('بث مباشر'),'live214 member icons order photo/edit/article/live');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live214 cache version');
console.log('live214 swap-icons assertions PASS');

/* live214-site-owner: صاحب الموقع يرى بطاقة العضو كبطاقته ويحذف مقالاتهم */
assert(member214.includes('live214-site-owner')&&member214.includes('siteOwner214'),'live214 owner same card on member page');
const recv214=fs.readFileSync('public/live-receiver.js','utf8');
assert(recv214.includes('live214-site-owner')&&recv214.includes('slug214'),'live214 owner delete broadcast under article owner slug');
console.log('live214 site-owner assertions PASS');

assert(recv214.includes('live214-owner-photo')&&recv214.includes('sahatiOwnerPhoto214'),'live214 owner sets member photo instead');
console.log('live214 owner-photo assertions PASS');

/* live215-members-box-title: العنوان أعضاء الموقع فقط بلا ساحة ولا ورقة، وزرّ أعضاء الموقع من بداية سطر */
const index215=fs.readFileSync('public/index.html','utf8');
assert(index215.includes('live215-members-box-title')&&index215.includes('<span class="arena-cta-title">أعضاء الموقع</span>')&&!index215.includes('🌿 ساحة أعضاء الموقع'),'live215 box title members only, no arena word or leaf');
assert(index215.includes('ولا أيّ تقييم.<br><!-- live215-members-box-line -->زرّ «أعضاء الموقع» يفتح'),'live215 button sentence starts a new line');
assert(index215.includes('arena-box212')&&index215.includes('الانضمام إلى الموقع'),'live215 box buttons unchanged');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live215 cache version');
console.log('live215 members-box assertions PASS');

/* live216-members-pages-nav: فوق بالذهبي الرئيسية صفحتي صفحات الأعضاء، بلا ساحة الحوار */
const member216=fs.readFileSync('public/member.html','utf8');
const sahati216=fs.readFileSync('public/sahati.html','utf8');
const cards216=fs.readFileSync('public/invitation-cards.js','utf8');
assert(member216.includes('live216-members-pages-nav')&&member216.includes('<a href="member.html">صفحات الأعضاء</a>'),'live216 golden nav members pages');
assert(member216.includes('🏠 الرئيسية')&&member216.includes('⭐ صفحتي'),'live216 golden nav home and my page unchanged');
assert(!member216.includes('ساحة الحوار')&&!sahati216.includes('ساحة الحوار')&&!cards216.includes('ساحة الحوار'),'live216 no dialogue arena name on member pages or sahati');
assert(sahati216.includes('<a href="member.html">صفحات الأعضاء</a>'),'live216 sahati footer members pages');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live216 cache version');
console.log('live216 members-pages assertions PASS');

/* live217-member-video: فيديو العضو ينتشر كالمقالات (محمد 26 كانون الأول 18:07) */
const recv217=fs.readFileSync('public/live-receiver.js','utf8');
const sahati217=fs.readFileSync('public/sahati.html','utf8');
assert(recv217.includes('live217-member-video'),'live217 marker');
assert(!recv217.includes('jobs=jobs.slice(0,6000)'),'live217 no 6000 chunk truncation');
assert(!recv217.includes('setTimeout(function(){cb(\'\');},25000)'),'live217 no fixed 25s video kill');
assert(recv217.includes('sahatiPhotoSent218'),'live217 fresh sent key forces full resend');
assert(recv217.includes('artMem217')&&recv217.includes('saveArtCache217'),'live217 receiver memory and quota-safe cache');
assert(sahati217.includes('خلي الصفحة مفتوحة دقيقة حتى ينتشر الفيديو كاملاً'),'live217 publish message tells member to keep page open');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live217 cache version');
console.log('live217 member-video assertions PASS');

/* live218-long-video-vip: فيديو 3 ميجا وأطول، والطويل للـVIP وبرابط يوتيوب (محمد 26 كانون الأول 18:19) */
const recv218=fs.readFileSync('public/live-receiver.js','utf8');
const sahati218=fs.readFileSync('public/sahati.html','utf8');
assert(recv218.includes('live218-long-video-vip'),'live218 marker');
assert(recv218.includes('sahatiPhotoSent218'),'live218 fresh sent key');
assert(recv218.includes('youtube-nocookie'),'live218 youtube long video embed');
assert(recv218.includes('vip218?720000:400000'),'live218 VIP larger video budget');
assert(!recv218.includes('payload.length>760000'),'live218 payload cap raised');
assert(sahati218.includes('video-link218')&&sahati218.includes('VIP218?30:3'),'live218 VIP 30MB and youtube link field');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live218 cache version');
console.log('live218 long-video-vip assertions PASS');

/* live219-menu-privacy: قائمة كل عضو صورته هو وفيديوهاته هو ومنشوراته هو (محمد 26 كانون الأول 18:29) */
const sahati219=fs.readFileSync('public/sahati.html','utf8');
assert(sahati219.includes('live219-menu-privacy'),'live219 marker');
assert(sahati219.includes('sahati-menu-photo219')&&sahati219.includes('refreshMenuPhoto219'),'live219 menu photo own and refreshed');
assert(!sahati219.includes("photo=im?im.src:'mohammed-fadi-alhaffar.jpg'"),'live219 no Mohammed photo fallback for members');
assert(!sahati219.includes("location.href='videos.html'"),'live219 my videos not Mohammed videos page');
assert(sahati219.includes("sect==='posts'&&id0()==='videos'"),'live219 videos view from own posts');
assert(sahati219.includes('author219:name'),'live219 posts stamped with author');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live219 cache version');
console.log('live219 menu-privacy assertions PASS');

/* live220-member-share-card: بطاقة مشاركة مقال العضو بصورته هو والمنهج الكوني شريط صغير (محمد 26 كانون الأول 18:33) */
const sahati220=fs.readFileSync('public/sahati.html','utf8');
const recv220=fs.readFileSync('public/live-receiver.js','utf8');
assert(sahati220.includes('live220-member-share-card')&&recv220.includes('live220-member-share-card'),'live220 marker both share paths');
assert(sahati220.includes('makeShareCard220')&&recv220.includes('makeShareCard220'),'live220 card builder both');
assert(recv220.includes('cache200()[slug]'),'live220 author photo from member cache, not Mohammed');
assert(sahati220.includes('المنهج الكوني القرآني')&&recv220.includes('من صفحة العضو في موقع المنهج الكوني القرآني'),'live220 small manhaj strip');
assert(!recv220.includes("var img206=art.image"),'live220 article image no longer the main share picture');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live220 cache version');
console.log('live220 member-share-card assertions PASS');

// live221-unified-colors: توحيد ألوان الموقع عند الجميع
{
  const fs221=require('fs'), path221=require('path');
  const pub221=path221.join(__dirname,'..','public');
  const read221=f=>fs221.existsSync(path221.join(pub221,f))?fs221.readFileSync(path221.join(pub221,f),'utf8'):'';
  const css221=read221('styles.css');
  if(css221){
    if(!css221.includes('live221-unified-colors')) throw new Error('live221 marker missing in styles.css');
    if(css221.includes('prefers-color-scheme')) throw new Error('live221: phone auto-dark must be gone');
    if(css221.includes('#fdf2f4')||css221.includes('#fff5f7')) throw new Error('live221: pink light background must be gone');
    if(!css221.includes('--bg: #fff8e7')) throw new Error('live221: unified cream background missing');
    if(!css221.includes('color-scheme: light only')) throw new Error('live221: color-scheme guard missing');
  }
  const inst221=read221('install.js');
  if(inst221 && !inst221.includes('themeUnified221')) throw new Error('live221: unified theme migration missing');
  for(const f221 of ['sahati.html','member.html','arena.html']){
    const h221=read221(f221);
    if(h221 && !h221.includes('live221-unified-colors')) throw new Error('live221 marker missing in '+f221);
    if(h221 && !h221.includes('name="color-scheme"')) throw new Error('live221 color-scheme meta missing in '+f221);
  }
}

// live224: انشر فيديو مستقل + قلم واحد + ألوان موحدة نهائياً
{
  const sah224=fs.readFileSync('public/sahati.html','utf8');
  const mem224=fs.readFileSync('public/member.html','utf8');
  const recv224=fs.readFileSync('public/live-receiver.js','utf8');
  const inst224=fs.readFileSync('public/install.js','utf8');
  const css224=fs.readFileSync('public/styles.css','utf8');
  assert(sah224.includes('live224-video-pencil')&&mem224.includes('live224-video-pencil'),'live224 marker sahati+member');
  assert(sah224.includes('profile-video-btn224')&&sah224.includes('انشر فيديو'),'live224 sahati video icon');
  assert(mem224.includes('own-video224')&&mem224.includes('accept="video/*"'),'live224 member video icon/input');
  assert(sah224.includes('pencil-menu224')&&mem224.includes('pencil-menu224'),'live224 pencil menu');
  for(const f of ['pencil-name224','pencil-bio224','pencil-birthday224','pencil-city224']){
    assert(sah224.includes(f)&&mem224.includes(f),'live224 pencil field '+f);
  }
  assert(recv224.includes('live224-pencil-identity')&&recv224.includes('birthday:birthday224')&&recv224.includes('city:city224'),'live224 identity broadcast birthday/city');
  assert(recv224.includes('live224-owner-member-video-identity'),'live224 owner video/identity for member');
  assert(inst224.includes('themeUnified224')&&inst224.includes('swPurge20261230live288')&&inst224.includes('live-receiver.js?v=20261229live288'),'live224 theme migration + purge + receiver');
  assert(css224.includes('live224-unified-colors')&&css224.includes('forced-color-adjust:none'),'live224 colors css');
  for(const f of ['sahati.html','member.html','arena.html','index.html','videos.html']){
    const h=fs.readFileSync('public/'+f,'utf8');
    assert(h.includes('themeUnified224')&&h.includes('live224-unified-colors'),'live224 early theme reset '+f);
    assert(h.includes('name="color-scheme"'),'live224 color-scheme meta '+f);
  }
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live224 cache version');
  console.log('live224 video-pencil-colors assertions PASS');
}

// live225: ترتيب الأعضاء محمد ثم VIP ثم المعتمدون + دعوات يزيد/اندماج
{
  const feed225=JSON.parse(fs.readFileSync('public/members-feed.json','utf8'));
  assert(feed225.members.slice(0,6).map(m=>m.slug).join(',')==='mohammed-fadi-alhaffar,ehab,fusion,abu-mohannad,deniz,lain','live270 feed order Mohammed,VIP six incl Leen,approved');
  assert(feed225.members.slice(6).every(m=>m.role!=='VIP'),'live270 approved after VIP six');
  const cards225=fs.readFileSync('public/invitation-cards.js','utf8');
  assert(cards225.includes('live225-invite-identity')&&cards225.includes('اندماج')&&cards225.includes('sahatiSlug212'),'live225 Yazid Indimaj/Fusion invite identity');
  const stage225=fs.readFileSync('public/live-stage-fix.js','utf8');
  assert(stage225.includes('live225-members-order')&&stage225.includes('__mail144HasCards225'),'live225 mailbox order + rebuild for eligible');
  const invite225=fs.readFileSync('public/live-invite.js','utf8');
  assert(invite225.includes('__live225MembersOrder'),'live225 DOM members order guard');
  assert(invite225.indexOf("id: 'ehab'")<invite225.indexOf("id: 'fusion'")&&invite225.indexOf("id: 'fusion'")<invite225.indexOf("id: 'abu-mohannad'")&&invite225.indexOf("id: 'abu-mohannad'")<invite225.indexOf("id: 'lain'"),'live225 DEFS VIP order');
  const mem225=fs.readFileSync('public/member.html','utf8');
  assert(mem225.includes('live225-members-order')&&mem225.includes('invitation-cards.js?v=20261229live288'),'live225 member list order + fresh cards script');
  const sah225=fs.readFileSync('public/sahati.html','utf8');
  assert(sah225.includes('live225-members-order'),'live225 sahati members order');
  const inst225=fs.readFileSync('public/install.js','utf8');
  assert(inst225.includes('swPurge20261230live288')&&inst225.includes('live-receiver.js?v=20261229live288'),'live225 purge + receiver');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live225 cache version');
  console.log('live225 members-order invite-identity assertions PASS');
}

// live227: محرر المقال — خط وحجم وتعريض وإمالة وتلوين كلمة وحرف، تنقية قائمة بيضاء
{
  const ed227=fs.readFileSync('public/editor227.js','utf8');
  assert(ed227.includes('live227-article-editor'),'live227 editor marker');
  for(const c of ['#d32f2f','#1e7d32','#111111','#b8860b'])assert(ed227.includes(c),'live227 mizan color '+c);
  assert(ed227.includes('function sanitize')&&ed227.includes('script')&&ed227.includes('iframe'),'live227 whitelist sanitizer');
  assert(ed227.includes('live201-body')&&ed227.includes('article-body200')&&ed227.includes('composer-text'),'live227 enhances article+post composers');
  const sah227=fs.readFileSync('public/sahati.html','utf8');
  assert(sah227.includes('editor227.js?v=20261229live288')&&sah227.includes('__editor227.getHtml')&&sah227.includes('__editor227.sanitize(a.html)'),'live227 sahati hooks');
  const mem227=fs.readFileSync('public/member.html','utf8');
  assert(mem227.includes('editor227.js?v=20261229live288')&&mem227.includes('html:(window.__editor227'),'live227 member hooks');
  const rec227=fs.readFileSync('public/live-receiver.js','utf8');
  assert(rec227.includes("html:String(a.html||'').slice(0,12000)"),'live227 html spreads with article');
  assert(rec227.includes('__editor227.sanitize(a.html)'),'live227 receiver renders sanitized');
  const inst227=fs.readFileSync('public/install.js','utf8');
  assert(inst227.includes('editor227.js?v=20261229live288')&&inst227.includes('swPurge20261230live288')&&inst227.includes('live-receiver.js?v=20261229live288'),'live227 install inject + markers');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live227 cache version');
  const pi227=fs.readFileSync('public/page-i18n226.js','utf8');
  assert(pi227.includes('live227-article-editor')&&pi227.includes('"عريض"')&&pi227.includes('"أحمر"'),'live227 toolbar i18n rows');
  assert(pi227.includes('live227-bio-tolerant')&&pi227.includes('Researcher in creeds, religions and the history of the Middle East')&&pi227.includes('norm227'),'live227 tolerant bio matching');
  console.log('live227 article-editor assertions PASS');
}
// live228: music player (approved free orchestral recordings) + vertical
// language dropdown with a flag for every language.
{
  const m228=fs.readFileSync('public/music228.js','utf8');
  assert(m228.includes('live228-music-player')&&m228.includes('live228-lang-dropdown'),'live228 markers');
  for(const t of ['music/danube.mp3','music/flowers.mp3','music/radetzky.mp3','music/merry.mp3'])
    assert(m228.includes(t)&&fs.existsSync('public/'+t),'live228 track '+t);
  assert(m228.includes('CC0')&&m228.includes('United States Air Force Band')&&m228.includes('United States Marine Band'),'live228 recording sources documented');
  assert(!/audio\.autoplay|autoplay\s*=\s*true/.test(m228),'live228 no autoplay with sound');
  for(const f of ['🇸🇦','🇬🇧','🇮🇹','🇷🇺','🇮🇱','🇩🇪','🇫🇷'])assert(m228.includes(f),'live228 flag '+f);
  assert(m228.includes('flex-direction:column'),'live228 vertical dropdown');
  const inst228=fs.readFileSync('public/install.js','utf8');
  assert(inst228.includes('music228.js?v=20261229live288')&&inst228.includes('swPurge20261230live288')&&inst228.includes('live-receiver.js?v=20261229live288'),'live228 install inject + markers');
  assert(!inst228.includes('calm-music.js'),'live228 old calm card retired');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live228 cache version');
  console.log('live228 music-player + lang-dropdown assertions PASS');
}

// live229: article/bio machine translation (Quran excluded) + icon above label
{
  const tr229=fs.readFileSync('public/translate229.js','utf8');
  assert(tr229.includes('live229-article-translate')&&tr229.includes('live229-icon-above-label'),'live229 markers');
  assert(tr229.includes('api.mymemory.translated.net')&&tr229.includes('langpair'),'live229 MyMemory service');
  assert(tr229.includes('[data-quran]')&&tr229.includes('.verse')&&tr229.includes('.ayah'),'live229 Quran excluded');
  assert(tr229.includes('tr229cache'),'live229 translation cached on reader device');
  assert(tr229.includes('.profile-bio')&&tr229.includes('#live201-articles'),'live229 bio + articles targeted');
  assert(tr229.includes('flex-direction:column')&&tr229.includes('tr229-ic')&&tr229.includes('tr229-lb'),'live229 icon above label');
  const inst229=fs.readFileSync('public/install.js','utf8');
  assert(inst229.includes('translate229.js?v=20261229live288')&&inst229.includes('swPurge20261230live288')&&inst229.includes('live-receiver.js?v=20261229live288'),'live229 install inject + markers');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live229 cache version');
  assert(fs.readFileSync('public/page-i18n226.js','utf8').includes('[data-tr229]'),'live229 page-i18n skips translated nodes');
}

// live229 music hidden until top note button
{
  const m229=fs.readFileSync('public/music228.js','utf8');
  assert(m229.includes('live229-music-hidden')&&m229.includes('music229-toggle'),'live229 music hidden marker/toggle');
  assert(m229.includes('#music228{display:none}')&&m229.includes('open229'),'live229 player hidden by default');
  assert(m229.includes('hidePlayer')&&m229.includes('audio.pause()'),'live229 hiding stops sound');
}

// live230: music choice watch/listen + peace song + close + titles all languages
{
  const m230=fs.readFileSync('public/music228.js','utf8');
  assert(m230.includes('live230-music-choice')&&m230.includes('live229-music-hidden'),'live230 markers');
  assert(m230.includes('شاهد الفيديوهات مع الموسيقى')&&m230.includes('اسمع موسيقى فقط'),'live230 two choices ar');
  assert(m230.includes('e4-g3Er7q_g')&&m230.includes('أغنية السلام'),'live230 peace song from calm-music');
  assert(m230.includes('نتمنى لك عاماً سعيداً')&&m230.includes('Желаем вам счастливого Рождества')&&m230.includes('Ti auguriamo un buon Natale'),'live230 merry titles ar/ru/it');
  for(const x of ['Голубой Дунай','Il bel Danubio blu','Песня мира','Canzone della pace','Вальс цветов','Марш Радецкого'])assert(m230.includes(x),'live230 title '+x);
  assert(m230.includes('data-choice="watch"')&&m230.includes('data-choice="listen"'),'live230 choice buttons');
  assert(m230.includes('stopVideo()')&&m230.includes('audio.pause()'),'live230 mutual exclusion');
  assert(m230.includes('close229')&&m230.includes('hidePlayer'),'live230 close button stops all');
  const inst230=fs.readFileSync('public/install.js','utf8');
  assert(inst230.includes('music228.js?v=20261229live288')&&inst230.includes('swPurge20261230live288')&&inst230.includes('live-receiver.js?v=20261229live288'),'live230 install markers');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live230 cache version');
  console.log('live230 music-choice assertions PASS');
}

// live230 menu fixes from Mohammed's Russian phone screenshot 03:31 CET
{
  const inst230b=fs.readFileSync('public/install.js','utf8');
  assert(inst230b.includes('live230-menu-fixes')&&inst230b.includes('Детский сериал: Начало творения'),'live230 series translated');
  assert(inst230b.includes('donate230-css')&&inst230b.includes('width:auto!important'),'live230 donate full word');
  assert(!fs.readFileSync('public/i18n.js','utf8').includes('calm-music.js'),'live230 i18n no calm loader');
  assert(!fs.readFileSync('public/like-comment.js','utf8').includes('calm-music.js'),'live230 like-comment no calm loader');
  const m230b=fs.readFileSync('public/music228.js','utf8');
  assert(m230b.includes('killCalm')&&m230b.includes('#calm-music-toggle'),'live230 one music circle');
  console.log('live230 menu-fixes assertions PASS');
}

// live231: refresh gap + next track + adjacent volume + bigger donate
{
  const m231=fs.readFileSync('public/music228.js','utf8');
  assert(m231.includes('live231-next-track')&&m231.includes('live231-volume-pair'),'live231 markers');
  assert(m231.includes('اللي بعدها')&&m231.includes('data-act="next"')&&m231.includes('nextTrack'),'live231 next button ar');
  const bar=m231.slice(m231.indexOf('class="bar228"'));
  const order=['data-act="play"','data-act="next"','data-act="vol-down"','data-act="vol-up"','data-act="full"'].map(x=>bar.indexOf(x));
  assert(order.every((v,i)=>v>=0&&(i===0||v>order[i-1])),'live231 bar order play,next,down,up,full speakers adjacent');
  assert(m231.includes('(i + 1) % TRACKS.length'),'live231 next wraps last to first');
  const inst231=fs.readFileSync('public/install.js','utf8');
  assert(inst231.includes('live231-refresh-gap')&&inst231.includes('refresh-icon231'),'live231 refresh gap');
  assert(inst231.includes('live231-donate-big')&&inst231.includes('.top-donate{font-size:1.05rem'),'live231 donate bigger');
  assert(inst231.includes('music228.js?v=20261229live288')&&inst231.includes('swPurge20261230live288')&&inst231.includes('live-receiver.js?v=20261229live288'),'live231 install markers');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live231 cache version');
  console.log('live231 next/volume/refresh/donate assertions PASS');
}

// live232: وضع ملء الشاشة — المضيف قد الشاشة وعمود ضيوف 4/5 راكب فوق صورته
{
  assert(live.includes('live232-fullscreen-host')&&stageFix.includes('live232-fullscreen-host'),'live232 markers both files');
  for(const sh of ['20','21','22','23','24','25','26','27','28','29']){
    assert(live.includes("'"+sh+"': [[0, 0, 100, 100]")&&stageFix.includes("'"+sh+"': [[0, 0, 100, 100]"),'live232 host full seat shape '+sh);
  }
  assert(stageFix.includes('[82.55, 82.5, 15.95, 9.2]')&&live.includes('[82.55, 82.5, 15.95, 9.2]'),'live232 ninth guest column seat, ten in all');
  assert(stageFix.includes('وضع ملء الشاشة مكان ستة ضيوف')&&live.includes('وضع ملء الشاشة مكان ستة ضيوف'),'live232 picker fullscreen replaces six guests same position');
  assert(stageFix.includes("['12','13','14','15','16','20']"),'live232 picker includes fullscreen option');
  assert(stageFix.includes('تسعة ضيوف هو الحد الأقصى بوضع ملء الشاشة')&&live.includes('تسعة ضيوف هو الحد الأقصى بوضع ملء الشاشة'),'live232 nine-guest cap only in fullscreen');
  assert(stageFix.includes('live-invite232')&&stageFix.includes('استضافة عضو من داخل البث')&&stageFix.includes('live282-services-all'),'live282 invite in services every shape');
  assert(stageFix.includes('growExperimental181(); /* live232-fullscreen-host */'),'live232 invite grows guest column');
  assert(live.includes('19+occupied'),'live232 host auto-grow column to six');
  assert(stageFix.includes('الخروج يرجّع الشكل المعتمد'),'live232 exit restores approved shape');
  assert(install232markers(),'live232 install markers');
  function install232markers(){const i=fs.readFileSync('public/install.js','utf8');
    return i.includes('swPurge20261230live288')&&i.includes('live-receiver.js?v=20261229live288');}
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live232 cache version');
  assert(fs.readFileSync('public/install.js','utf8').includes('live232-donate-refresh-size'),'live232 donate same size as refresh');
  assert(sahati.includes('live232-fullscreen-host')&&sahati.includes("'29':"),'live232 sahati preview seats');
  console.log('live232 fullscreen-host assertions PASS');
}

// live233: ملء الشاشة فعلاً — لا رأس ولا أخضر ولا شريط قناة ولا دردشة ظاهرة
{
  assert(live.includes('live233-true-fullscreen')&&stageFix.includes('live233-true-fullscreen'),'live233 markers both files');
  assert(live.includes("live268-full-bleed")&&live.includes("rot266")&&live.includes("fit268=Math.max(W/effW268,H/effH268)"),'live268 host foreground cover full-bleed rotated if landscape, no empty top/bottom');
  assert(live.includes("isExperimental179()&&parseInt(shape123(),10)<20)?drawBars181"),'live233 no channel/green bars in sent picture');
  assert(stageFix.includes('parseInt(s,10)>=20')&&stageFix.includes('live181-bars-overlay'),'live233 bars overlay removed in fullscreen');
  assert(stageFix.includes('body.live233-true-full #live-under124{display:none!important}'),'live233 chat hidden in true fullscreen');
  assert(stageFix.includes('body.live233-true-full #live181-bars-overlay'),'live233 channel bar hidden in true fullscreen');
  assert(stageFix.includes("classList.toggle('live233-true-full'"),'live233 true-full class toggled with fullscreen');
  assert(stageFix.includes('live-invite232')&&stageFix.includes('live-fullscreen194'),'live233 invite and exit icons remain');
  const i233=fs.readFileSync('public/install.js','utf8');
  assert(i233.includes('swPurge20261230live288')&&i233.includes('live-receiver.js?v=20261229live288'),'live233 install markers');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live233 cache version');
  console.log('live233 true-fullscreen assertions PASS');
}
// live233: عنوان الرأس لا يغطي الدوائر والتبرع = التحديث حرفياً
{
  const i233b=fs.readFileSync('public/install.js','utf8');
  assert(i233b.includes('live233-brand-fit'),'live233 brand fit marker');
  assert(i233b.includes('live233-donate-refresh-equal'),'live233 donate=refresh marker');
  assert(i233b.includes('.topbar .top-donate,.topbar .refresh-wrap'),'live233 donate and refresh same width rule');
  console.log('live233 brand/donate assertions PASS');
}

// live234: بطاقة مشاركة المقال نظيفة وبلغة القارئ
{
  const card234=fs.readFileSync('public/share-card234.js','utf8');
  const inst234=fs.readFileSync('public/install.js','utf8');
  const mem234=fs.readFileSync('public/member.html','utf8');
  const sah234=fs.readFileSync('public/sahati.html','utf8');
  const rec234=fs.readFileSync('public/live-receiver.js','utf8');
  assert(card234.includes('live234-share-card-lang')&&card234.includes('live234-share-card-clean'),'live234 markers');
  assert(card234.includes('Со страницы участника')&&card234.includes('From the member'),'live234 card strings ru/en');
  assert(!/thumb|artImg/.test(card234),'live234 clean card: no article thumbnail/icons drawn');
  assert(inst234.includes('share-card234.js?v=20261229live288')&&inst234.includes('swPurge20261230live288')&&inst234.includes('live-receiver.js?v=20261229live288'),'live234 install inject + markers');
  assert(mem234.includes('share-card234.js?v=20261229live288')&&sah234.includes('share-card234.js?v=20261229live288'),'live234 direct tags member/sahati');
  assert(rec234.includes('window.__shareCard234({photo:photo220')&&sah234.includes('window.__shareCard234({photo:photo220'),'live234 both share flows localized');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live234 cache version');
}

// live234: لا مستطيل غامق بملء الشاشة وكبسة الاستضافة تفتح الدعوة
{
  const fix234=fs.readFileSync('public/live-stage-fix.js','utf8');
  assert(fix234.includes('live234-fullscreen-clean-invite'),'live234 fullscreen marker');
  assert(fix234.includes("body.live233-true-full #live-grid{display:none!important}"),'live234 no dark grid rectangle');
  assert(fix234.includes('function fixPush234()')&&fix234.includes("setProp235(pf,'width',pf.style.width)"),'live234 host frame seat geometry not quarter');
  assert(fix234.includes("ib.addEventListener('pointerdown',openInv234)"),'live234 invite tap opens panel');
}

// live235: مداخلات ملء الشاشة تصل الجميع وأيقونات بيضاء جانبية
{
  const live235=fs.readFileSync('public/live.js','utf8');
  const fix235=fs.readFileSync('public/live-stage-fix.js','utf8');
  const inst235=fs.readFileSync('public/install.js','utf8');
  assert(live235.includes('live235-chat-everyone')&&live235.includes("id: 'c.' + h235"),'live235 chunked chat transport');
  assert(live235.includes('parts235')&&live235.includes('liveheart'),'live235 chunk assembly + heart');
  assert(live235.includes('window.__live235Send'),'live235 side icon sender');
  assert(fix235.includes('live235-fullscreen-chat-icons')&&fix235.includes('live235-icons')&&fix235.includes('live235-chat'),'live235 overlay markers');
  assert(fix235.includes('chatEnc183.length > 60'),'live235 tail cap keeps presence id under limit');
  assert(inst235.includes('swPurge20261230live288')&&inst235.includes('live-receiver.js?v=20261229live288'),'live235 install markers');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live235 cache version');
}

// live235b: لا مستطيل غامق ولا شريط معكوس مزدوج
{
  const live235b=fs.readFileSync('public/live.js','utf8');
  const fix235b=fs.readFileSync('public/live-stage-fix.js','utf8');
  assert(live235b.includes('live235-no-dark-rectangle'),'live235 push follows new shape seat');
  assert(fix235b.includes('live235-no-dark-rectangle')&&fix235b.includes('seats123(shape())'),'live235 fixPush uses current seat');
  assert(fix235b.includes('live235-no-mirrored-bars')&&fix235b.includes('geo235'),'live235 bars overlay aligned to push frame');
}

{
  const inst235b=fs.readFileSync('public/install.js','utf8');
  assert(inst235b.includes('live235-ru-fit')&&inst235b.includes('html[lang=ru] #sahati-inline-menu>#sahati-refresh'),'live235 russian title/refresh fit');
}

{
  const tr235=fs.readFileSync('public/translate229.js','utf8');
  assert(tr235.includes('live235-no-translate-shake')&&tr235.includes('syncTranslate235')&&tr235.includes('cachedText235'),'live235 cached sync translation, no shake');
}

{
  const inv235=fs.readFileSync('public/invite.html','utf8');
  const cards235=fs.readFileSync('public/invitation-cards.js','utf8');
  assert(inv235.includes('دعوة خاصة للانضمام إلى موقعنا')&&!inv235.includes('ساحة الحوار'),'live235 invite page our site, no arena');
  assert(cards235.includes('live235-invite-our-site')&&cards235.includes('Особое приглашение присоединиться к нашему сайту'),'live235 invite text all languages');
}

{
  const mem235=fs.readFileSync('public/member.html','utf8');
  const sf235=fs.readFileSync('public/share-fix.js','utf8');
  const sp235=fs.readFileSync('public/share/post-286.html','utf8');
  assert(mem235.includes('عضو مميز')&&mem235.includes('⭐⭐⭐⭐⭐'),'live235 distinguished member five gold stars');
  assert(sf235.includes('live235-share-lang-topic')&&sf235.includes('&lang='),'live235 share link carries language');
  assert(sp235.includes('live235-share-lang-topic')&&sp235.includes('?lang="'),'live235 share page passes language to topic');
}

{
  const tr235b=fs.readFileSync('public/translate229.js','utf8');
  const inst235c=fs.readFileSync('public/install.js','utf8');
  assert(tr235b.includes('live235-article-link-lang'),'live235 article translates in link language');
  assert(inst235c.includes('live235-actions-fit'),'live235 publish icons inside bounds all languages');
}

assert(fs.readFileSync('public/install.js','utf8').includes('live235-brand-raise'),'live235 brand title raised above icons');

// live236: قفل الصفحة بعد اختيار ملء الشاشة ثم بدء البث المرئي
{
  const live236=fs.readFileSync('public/live.js','utf8');
  const fix236=fs.readFileSync('public/live-stage-fix.js','utf8');
  const inst236=fs.readFileSync('public/install.js','utf8');
  assert(fix236.includes('live236-no-fullscreen-lock'),'live236 marker');
  assert(fix236.includes("if (document.body.dataset.liveShape !== s) document.body.dataset.liveShape = s"),'live236 shape() writes only on change');
  assert(fix236.includes("parseInt(document.body.dataset.liveShape||'',10)>=20"),'live236 spotLayout read-only');
  assert(fix236.includes('pend194')&&fix236.includes('pend235'),'live236 observers scheduled by timer, not microtask loop');
  assert(!fix236.includes('new MutationObserver(ensure194)')&&!fix236.includes('new MutationObserver(ensure235)'),'live236 no direct observer callbacks');
  assert(live236.includes("if (document.body.dataset.liveShape !== sh)"),'live236 applyShape guard');
  assert(inst236.includes('swPurge20261230live288')&&inst236.includes('live-receiver.js?v=20261229live288'),'live236 install markers');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live236 cache version');
}

// live237: اسمع فقط يخفي المربع، مشاركة مرة واحدة، الاسم والتبرع، مقطوعتان
{
  const inst237=fs.readFileSync('public/install.js','utf8');
  const mus237=fs.readFileSync('public/music228.js','utf8');
  const shr237=fs.readFileSync('public/share-fix.js','utf8');
  const i18n237=fs.readFileSync('public/i18n.js','utf8');
  assert(inst237.includes('live237-menu-order')&&inst237.includes('live237-brand-donate-fit'),'live237 markers');
  assert(inst237.includes('swPurge20261230live288')&&inst237.includes('live-receiver.js?v=20261229live288'),'live237 install markers');
  assert(mus237.includes('live237-listen-hide')&&mus237.includes('hideBox237'),'live237 listen hides box');
  assert(mus237.includes('music/bach-air.mp3')&&mus237.includes('music/pachelbel.mp3'),'live237 new tracks');
  assert(mus237.indexOf('"peace"')<mus237.indexOf('"bach-air"')&&mus237.indexOf('"pachelbel"')<mus237.indexOf('"danube"'),'live237 tracks after peace');
  assert(shr237.includes('live237-menu-share-once'),'live237 share once guard');
  assert((i18n237.match(/nav_members212/g)||[]).length>=6,'live237 members label all languages');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live237 cache version');
}

{
  const fix237=fs.readFileSync('public/live-stage-fix.js','utf8');
  assert(fix237.includes('live237-red-heart')&&fix237.includes('❤️'),'live237 red heart');
}

{
  const fix237b=fs.readFileSync('public/live-stage-fix.js','utf8');
  assert(fix237b.includes('live237-no-rectangle')&&fix237b.includes('full237 ? [[0,0,100,100]]'),'live237 brightness full screen no quarter rectangle');
}

// live238: عكس الكاميرا بالبث، تسجيل يحفظ على الهاتف، صفحة افتتاح رأس السنة
{
  const live238=fs.readFileSync('public/live.js','utf8');
  const fix238=fs.readFileSync('public/live-stage-fix.js','utf8');
  const open238=fs.readFileSync('public/opening.html','utf8');
  assert(live238.includes('live280-two-pictures')&&!live238.includes('__live238FlipCamera'),'live280 two pictures no flip');
  assert(live238.includes('live238-record')&&live238.includes('__live238OnEnd'),'live238 record hooks');
  assert(!fix238.includes("flip.id='live238-flip'")&&fix238.includes('live238-rec'),'live280 tools no flip');
  assert(fix238.includes('MediaRecorder')&&fix238.includes('captureStream'),'live238 recorder');
  assert(open238.includes('live238-opening')&&open238.includes('Date.UTC(2026, 11, 31, 23, 0, 0)'),'live238 opening target midnight Rome');
  for(const L of ['ar','en','it','ru','he','de','fr'])assert(open238.includes(L+':'),'live238 opening lang '+L);
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live238 install marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live238 cache version');
}

// live239: Deniz VIP بأمر محمد 27 كانون الأول 08:33 CET
{
  const feed239=JSON.parse(fs.readFileSync('public/members-feed.json','utf8'));
  assert(feed239.members.slice(0,6).map(m=>m.slug).join(',')==='mohammed-fadi-alhaffar,ehab,fusion,abu-mohannad,deniz,lain','live270 order Muhammad,Ehab,Yazid,Abu Muhannad,Deniz,Leen');
  assert(feed239.members.slice(0,6).every(m=>m.role==='VIP')&&feed239.members.slice(6,-2).every(m=>m.role==='عضو مميز')&&feed239.members.slice(-2).every(m=>m.role==='عضو معتمد'&&m.inviteCards===0),'live288 VIP six, distinguished, last two approved no cards');
  for(const f of ['public/member.html','public/live-receiver.js','public/sahati.html','public/live-invite.js','public/sahati-members.js'])
    assert(fs.readFileSync(f,'utf8').includes('live239-deniz-vip'),'live239 marker '+f);
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live239 install marker');
  assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261229live288'),'live239 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live239 cache version');
  console.log('live239 assertions ok');
}

// live240: أسماء الأعضاء بلغة القارئ والهزة موقوفة (محمد 08:53 CET)
{
  const i18n240=fs.readFileSync('public/page-i18n226.js','utf8');
  const recv240=fs.readFileSync('public/live-receiver.js','utf8');
  const mem240=fs.readFileSync('public/member.html','utf8');
  const tr240=fs.readFileSync('public/translate229.js','utf8');
  for(const f of [i18n240,recv240,mem240,tr240])assert(f.includes('live240-names-no-shake'),'live240 marker');
  for(const n of ['Ihab Issa','Ихаб Исса','Fusion','Фьюжн','Abu Muhannad','Абу Муханнад','Дениз Исса','Mohammed Fadi Al-Haffar'])
    assert(i18n240.includes(n)&&mem240.includes(n),'live240 known name '+n);
  assert(i18n240.includes('machineName240')&&i18n240.includes('api.mymemory.translated.net'),'live240 machine names');
  assert(i18n240.includes('setTimeout(function(){scheduled=false;apply(cur);},120)')&&!i18n240.includes('else if(l!=="ar")apply(l)'),'live240 no periodic flip (live249 coalesced observer)');
  assert(recv240.includes('setText240')&&recv240.includes('dataset.live240'),'live240 no periodic Arabic rewrite');
  assert(mem240.includes('window.__lang240')&&mem240.includes('nm240(m.name)'),'live240 first paint lang/names');
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live240 install marker');
  assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261229live288'),'live240 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live240 cache version');
  console.log('live240 assertions ok');
}

// live241: لايك وتعليق على الفيديوهات ومقالات الأعضاء (محمد 09:02-09:07 CET)
{
  const ix241=fs.readFileSync('public/interact241.js','utf8');
  assert(ix241.includes('live241-like-comment'),'live241 marker');
  assert(ix241.includes("vid:'+th.getAttribute('data-video')"),'live241 video target');
  assert(ix241.includes("art:'+ms+':'+art.getAttribute('data-aid')"),'live241 member article target');
  assert(ix241.includes('sahatiLive/presence')&&!ix241.includes('sahatiLive/messages')&&!ix241.includes('sahatiLive/interactions'),'live241 presence chunks only');
  assert(ix241.includes('j+=84')&&ix241.includes("'x.'+CODE241"),'live241 84-char chunks');
  assert(ix241.includes("me2.slug==='mohammed-fadi-alhaffar'"),'live241 owner deletes abusive');
  for(const f of ['public/videos.html','public/member.html','public/sahati.html'])
    assert(fs.readFileSync(f,'utf8').includes('interact241.js?v=20261229live288'),'live241 loaded '+f);
  assert(fs.readFileSync('public/translate229.js','utf8').includes('.lc241-text'),'live241 comment translated');
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live241 install marker');
  assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261229live288'),'live241 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live241 cache version');
  console.log('live241 assertions ok');
}

// live242: زر افتتاح الموقع بالقائمة وبطاقة مشاركة الافتتاح بلغة الرابط
// (محمد 27 كانون الأول 09:14-09:18 CET)
{
  const inst242=fs.readFileSync('public/install.js','utf8');
  assert(inst242.includes('live242-opening-menu'),'live242 menu marker');
  assert(inst242.includes('data-opening242')&&inst242.includes('"opening-" + L + ".html"')&&inst242.includes('live275-opening-lang-link'),'live275 menu opens opening-<lang>.html');
  for(const n of ['🎆 افتتاح الموقع','🎆 Website Opening','🎆 Apertura del sito','🎆 Открытие сайта','🎆 פתיחת האתר','🎆 Website-Eröffnung','🎆 Ouverture du site','🎆 Відкриття сайту'])
    assert(inst242.includes(n),'live242 menu label '+n);
  const open242=fs.readFileSync('public/opening.html','utf8');
  assert(open242.includes('live242-opening-share-lang'),'live242 opening marker');
  assert(open242.includes("'opening-' + L + '.html'"),'live242 share url per lang');
  for(const lang of ['ar','en','it','ru','he','de','fr']){
    const p=fs.readFileSync('public/opening-'+lang+'.html','utf8');
    assert(p.includes('live242-opening-share-lang'),'live242 share page '+lang);
    assert(p.includes('og:title')&&p.includes('og:description')&&p.includes('og:image'),'live242 og tags '+lang);
    assert(p.includes('opening.html?lang='+lang),'live242 share page redirects '+lang);
    assert(p.includes('lang="'+lang+'"'),'live242 share page lang attr '+lang);
  }
  const ru242=fs.readFileSync('public/opening-ru.html','utf8');
  assert(ru242.includes('🎆 Открытие сайта — прямой эфир в новогоднюю полночь'),'live242 Russian og title');
  assert(!/افتتاح الموقع/.test(ru242.replace(/<!--[\s\S]*?-->/,'')),'live242 Russian card no Arabic title');
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live242 install marker');
  assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261229live288'),'live242 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live242 cache version');
  console.log('live242 assertions ok');
}

// live243: أيقونات صفحة العضو داخل حدودها، ترجمة المقال تصل،
// والهزة موقوفة بكل الصفحات (محمد 27 كانون الأول 09:26-09:28 CET)
{
  const mem243=fs.readFileSync('public/member.html','utf8');
  const arena243=fs.readFileSync('public/arena.html','utf8');
  assert(mem243.includes('translate229.js?v=20261229live288'),'live243 member loads translate');
  assert(arena243.includes('translate229.js?v=20261229live288'),'live243 arena loads translate');
  const tr243=fs.readFileSync('public/translate229.js','utf8');
  assert(tr243.includes('live243-actions-fit-translate-no-shake'),'live243 marker');
  assert(tr243.includes('grid-template-columns:repeat(3,minmax(0,1fr))'),'live243 actions grid');
  assert(tr243.includes('overflow-wrap:anywhere'),'live243 label wraps inside');
  assert(tr243.includes('rest.length>180'),'live243 short chunks');
  assert(tr243.includes('AbortController')&&tr243.includes('translate.googleapis.com'),'live243 timeout + fallback');
  assert(!tr243.includes('setInterval(scan'),'live243 no periodic scan');
  const pi243=fs.readFileSync('public/page-i18n226.js','utf8');
  assert(pi243.includes('live243-no-shake')&&pi243.includes('.profile-bio,.lc241-text'),'live243 page-i18n skips article/bio');
  for(const f of ['public/i18n.js','public/members-i18n.js','public/header-layout.js','public/interact241.js','public/invitation-cards.js','public/live-receiver.js','public/install.js','public/index.html'])
    assert(fs.readFileSync(f,'utf8').includes('live243-no-shake'),'live243 no-shake guard '+f);
  assert(fs.readFileSync('public/install.js','utf8').includes('overflow-anchor:none'),'live243 scroll anchor stable');
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live243 install marker');
  assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261229live288'),'live243 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live243 cache version');
  console.log('live243 assertions ok');
}

// live246: الاسم بسطر واحد متوسط والمنهج بسطر واحد تحته
// (27 كانون الأول 10:51 CET)، بلا عمود وبلا تزاحم أيقونات،
// والتبرع فوق يساراً والتحديث تحته والقائمة يميناً تحت القرآن
{
  const inst246=fs.readFileSync('public/install.js','utf8');
  assert(inst246.includes('live246-header-name-one-line'),'live246 marker');
  assert(inst246.includes('.topbar .brand>div.brand-text{grid-column:2')&&inst246.includes('padding:0!important'),'live246 old brand padding removed');
  assert(inst246.includes('white-space:nowrap!important'),'live246 name one line');
  assert(inst246.includes('fit246'),'live246 auto-fit name/sub');
  assert(inst246.includes('.topbar .top-donate{grid-column:3!important;grid-row:1'),'live246 donate top row opposite quran');
  assert(inst246.includes('.topbar .menu-pill{grid-column:1!important;grid-row:2'),'live246 menu second row quran side');
  assert(inst246.includes('.topbar .top-icons{grid-column:2!important;grid-row:2'),'live246 icons second row center');
  assert(inst246.includes('.topbar .refresh-wrap{grid-column:3!important;grid-row:2'),'live246 refresh under donate');
  assert(inst246.includes('swPurge20261230live288'),'live246 install marker');
  assert(inst246.includes('live-receiver.js?v=20261229live288'),'live246 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live246 cache version');
  console.log('live246 assertions ok');
}

// live247: مكان الإعجاب والتعليقات ثابت لا يختفي ويرجع
// (27 كانون الأول 11:04 CET، صفحة إيهاب وعند Deniz وبكل اللغات)
{
  const rec247=fs.readFileSync('public/live-receiver.js','utf8');
  const int247=fs.readFileSync('public/interact241.js','utf8');
  assert(rec247.includes('live247-no-shake-comments'),'live247 receiver marker');
  assert(!rec247.includes("g203.dataset.art200=''")&&!rec247.includes("g202.dataset.art200=''"),'live247 no dataset reset on collect');
  assert(rec247.includes("(art.video||'').length>(ex202.video||'').length"),'live247 upgrade-only article version');
  assert(int247.includes('live247-no-shake-comments'),'live247 interact marker');
  assert(int247.includes('min-height:64px'),'live247 reserved height');
  assert(int247.includes('m.wrap.isConnected'),'live247 prune dead mounts');
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live247 install marker');
  assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261229live288'),'live247 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live247 cache version');
  console.log('live247 assertions ok');
}

// live248: الأيقونات المدورة بمستوى واحد وأكبر شوي وعلامة الموسيقى أوضح
// (27 كانون الأول 11:13 CET)
{
  const inst248=fs.readFileSync('public/install.js','utf8');
  assert(inst248.includes('live248-icons-one-level'),'live248 marker');
  assert(inst248.includes('align-items:center!important;justify-content:center!important'),'live248 one level');
  assert(inst248.includes('width:36px!important;height:36px!important'),'live248 icons bigger');
  assert(inst248.includes('.music229-circle{font-size:25px!important;font-weight:700!important}'),'live248 music note bigger');
  assert(inst248.includes('transform:scale(1.35,1.15)!important'),'live248 music note wider');
  assert(inst248.includes('swPurge20261230live288'),'live248 install marker');
  assert(inst248.includes('live-receiver.js?v=20261229live288'),'live248 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live248 cache version');
  console.log('live248 assertions ok');
}

// live249: مقعد الضيف يطلع عند المضيف بملء الشاشة ومقعد المضيف عند الضيف
// (27 كانون الأول 11:35 CET، إيهاب يسمع ويشوف ومحمد يسمعه ولا يشوف مقعده)
{
  const live249=fs.readFileSync('public/live.js','utf8');
  const fix249=fs.readFileSync('public/live-stage-fix.js','utf8');
  const i18n249=fs.readFileSync('public/page-i18n226.js','utf8');
  assert(live249.includes('live249-guest-seat-fullscreen'),'live249 live marker');
  assert(fix249.includes('live249-guest-seat-fullscreen'),'live249 stage-fix marker');
  assert(i18n249.includes('live249-guest-seat-fullscreen'),'live249 i18n marker');
  assert(!i18n249.includes('queueMicrotask(function(){scheduled=false;apply(cur);})'),'live249 no microtask observer starvation');
  assert(live249.includes("seat=[75.5,3.5+(seatIndex-1)*14,23,13.26]"),'live249 guest column seat fallback');
  assert(live249.includes("parseInt(shape123(),10)>=20?'10':'6'"),'live249 guest seat above host picture');
  assert(live249.includes('live249=tracks249.some'),'live249 no stopViewing churn on live tracks');
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live249 install marker');
  assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261229live288'),'live249 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live249 cache version');
  console.log('live249 assertions ok');
}

// live250: Rabia بين الأعضاء باسمها وصفحتها باسمها لا باسم محمد
// (27 كانون الأول 16:10 CET، صورتها وتحتها محمد فادي الحفار وVIP وغائبة عن الأعضاء)
{
  const feed250=JSON.parse(fs.readFileSync('public/members-feed.json','utf8'));
  const rabia250=feed250.members.find(m=>m.slug==='rabia');
  assert(rabia250&&rabia250.name==='Rabia'&&rabia250.role==='عضو مميز'&&rabia250.page==='member.html?member=rabia','live250 Rabia in members feed distinguished');
  const vip250=feed250.members.filter(m=>m.role==='VIP').map(m=>m.slug).sort();
  assert(JSON.stringify(vip250)===JSON.stringify(['abu-mohannad','deniz','ehab','fusion','lain','mohammed-fadi-alhaffar']),'live270 VIP six only in feed');
  const recv250=fs.readFileSync('public/live-receiver.js','utf8');
  assert(recv250.includes('live250-rabia-member')&&recv250.includes("'rabia':'rb'")&&recv250.includes("'rabia':'Rabia'"),'live250 receiver Rabia identity/photo chunks');
  const sah250=fs.readFileSync('public/sahati.html','utf8');
  assert(sah250.includes("{name:'Rabia',role:'عضو مميز ⭐⭐⭐⭐⭐'")&&sah250.includes("{n:'Rabia',i:'R',r:'عضو مميز ⭐⭐⭐⭐⭐'}"),'live250 sahati members+roster Rabia distinguished');
  assert(sah250.includes('cand250')&&recv250.includes('cand250'),'live250 inherited host name healing');
  const mem250=fs.readFileSync('public/member.html','utf8');
  assert(mem250.includes('live250-rabia-member'),'live250 member page VIP whitelist marker');
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live250 install marker');
  assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261229live288'),'live250 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live250 cache version');
  console.log('live250 assertions ok');
}

// live260: وضوح الصورة والأزرار صغيرة مرتبة تحت بعض بنفس المقاس
// (28 كانون الأول 00:07 CET، صورته بالواتساب واضحة وبالبث مغبشة والأزرار مبعثرة)
{
  const live260=fs.readFileSync('public/live.js','utf8');
  const fix260=fs.readFileSync('public/live-stage-fix.js','utf8');
  assert(live260.includes('live260-clarity')&&live260.includes('{width:1440,height:1800}'),'live260 camera higher ideal');
  assert(live260.includes('frameRate:{ideal:30,max:30}'),'live260 camera 30fps');
  assert(live260.includes('?720:') /* live269-back-send canvas cap */,'live260 canvas 1080');
  assert(live260.includes("contentHint='motion'"),'live269 motion hint supersedes detail');
  assert(fix260.includes('live260-clarity')&&fix260.includes('live260-tools-stack'),'live260 markers');
  assert(fix260.includes('enc.maxBitrate=2500000')&&fix260.includes("degradationPreference='maintain-resolution'"),'live260 sender bitrate');
  assert(fix260.includes('width:132px!important;height:34px!important'),'live260 uniform small buttons');
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live260 install marker');
  assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261229live288'),'live260 receiver marker');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live260 cache version');
  console.log('live260 assertions ok');
}

/* live269-back-send */
{
  const live269=fs.readFileSync('public/live.js','utf8');
  const fix269=fs.readFileSync('public/live-stage-fix.js','utf8');
  assert(live269.includes('live269-back-send')&&fix269.includes('live269-back-send'),'live269 marker');
  assert(live269.includes('parseInt(shape123(),10)>=20?720:'),'live269 fullscreen canvas cap 720');
  assert(live269.includes('ts170-lastDraw170<41'),'live269 draw cap 24fps');
  assert(live269.includes('blurSkippedWhenCover'),'live269 no invisible blur under cover');
  assert(live269.includes('captureStream(24)'),'live269 capture 24fps');
  assert(fix269.includes('live269-back')&&fix269.includes('live284-back-preview')&&fix269.includes('#view-live'),'live284 back to preview, never homepage'); /* live284-back-preview */
  assert(fix269.includes('#live-chat-input{flex:1 1 auto!important;min-width:0!important'),'live269 chat input shrinks');
  assert(fix269.includes('waitSaveThenBack269'),'live269 end returns after save');
  assert(!fix269.includes('Math.round(W/16)'),'live269 recording draw no blur');
  assert(fix269.includes('live269-recording-notice')&&fix269.includes('هذا البث يُسجَّل ويُحفظ عند المضيف'),'live269 recording notice ar');
  assert(fix269.includes('live269-rec-accept')&&fix269.includes('live269-rec-leave')&&fix269.includes('live269-rec-ind'),'live269 accept leave indicator');
  assert(live269.includes('__live269RecGate')&&live269.includes('__live269RecAccepted'),'live269 guest gate before entry');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live269 cache');
  console.log('live269 assertions ok');
}

/* live283-live-rule: لا عودة للمعاينة/عدد، لا ظرف/ميكروفون،
   مرئي مسجل/غير مسجل وغرفة صوتية */
{
  const live283=fs.readFileSync('public/live.js','utf8');
  const fix283=fs.readFileSync('public/live-stage-fix.js','utf8');
  const inv283=fs.readFileSync('public/live-invite.js','utf8');
  const sah283=fs.readFileSync('public/sahati.html','utf8');
  assert(!live283.includes('live-back-preview-btn')&&!live283.includes('live-count124'),'live283 stage row elements gone from live.js');
  assert(inv283.includes('live283-live-rule')&&fix283.includes('.live-invite-btn,.live-mic-btn{display:none!important}'),'live283 envelope+purple mic removed');
  assert(sah283.includes('🔴 بث مباشر مرئي مسجل</button>'),'live283 red circle renamed ar');
  assert(fix283.includes('Recorded video live')&&fix283.includes('Diretta video registrata')&&fix283.includes('Видеоэфир с записью')&&fix283.includes('שידור וידאו חי מוקלט')&&fix283.includes('Video-Live mit Aufnahme')&&fix283.includes('Direct vidéo enregistré')&&fix283.includes('Відеоетер із записом'),'live283 red renamed 8 languages');
  assert(fix283.includes('بث مباشر مرئي غير مسجل')&&fix283.includes('Unrecorded video live')&&fix283.includes('غرفة صوتية')&&fix283.includes('Audio room'),'live283 three choices labels');
  assert(!fix283.includes('live283-pre-stop{')&&sah283.includes('🎙️ غرفة صوتية</button>'),'live283 no separate toggle, audio room renamed');
  assert(fix283.includes('live283PreStopRec')&&fix283.includes('__live283PreStop')&&fix283.includes('userStopped238=preStop283()'),'live283 unrecorded choice wired into recorder');
  assert(fix283.includes("if(!rec238&&!userStopped238)startRec238(keep255)"),'live283 auto-record unchanged when toggle off');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live283 cache version');
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261230live288'),'live283 sw purge');
  console.log('live283 assertions ok');
}

/* live284-back-preview: رجوع من البث لصفحة معاينة البث لا الرئيسية،
   والنهاري افتراضياً ما لم يُختر الليلي بعد التصحيح */
{
  const fix284 = fs.readFileSync('public/live-stage-fix.js', 'utf8');
  const inst284 = fs.readFileSync('public/install.js', 'utf8');
  const idx284 = fs.readFileSync('public/index.html', 'utf8');
  assert(fix284.includes('live284-back-preview') && fix284.includes("sessionStorage.setItem('live284Return'"), 'live284 return remembered in session');
  assert(fix284.includes("'sahati.html'") && fix284.includes('#view-live'), 'live284 back target is live preview');
  const go284 = fix284.slice(fix284.indexOf('function goBack269'), fix284.indexOf('window.__live269GoBack'));
  assert(!go284.includes('history.back'), 'live284 back never history.back to homepage');
  assert(inst284.includes('themeDaytime284') && idx284.includes('themeDaytime284'), 'live284 daytime enforced once');
  assert(fs.readFileSync('public/sw.js', 'utf8').includes('manhaj-v319-live288'), 'live284 cache');
  assert(inst284.includes('swPurge20261230live288'), 'live284 sw purge');
}

/* live285-back-place */
{const fix285=fs.readFileSync('public/live-stage-fix.js','utf8');
 assert(fix285.includes('live285-back-place')&&fix285.includes('panel.insertBefore(b,panel.firstChild)'),'live285 back in flow');
 assert(!fix285.includes("b.style.cssText='position:fixed;top:86px"),'live285 back not fixed overlap');
 assert(fix285.includes(':not(:has(#live-stage)) .sahati{position:static'),'live285 preview single scroll page');
 assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live285 cache');}

/* live286-guest-control */
{const live286=fs.readFileSync('public/live.js','utf8');
 assert(live286.includes('live286-guest-control')&&live286.includes('syncGuestControls286'),'live286 tile controls');
 assert(live286.includes("obj.t === 'guest286'")&&live286.includes("m.t === 'guest286'"),'live286 signal via presence chunks');
 assert(live286.includes("startLive('viewer',mode286)"),'live286 removed guest stays viewer, live continues');
 assert(live286.includes('hostMuted286')&&live286.includes('live286-remove')&&live286.includes('live286-mute'),'live286 mute sticks + remove button');
 assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v319-live288'),'live286 cache');}
