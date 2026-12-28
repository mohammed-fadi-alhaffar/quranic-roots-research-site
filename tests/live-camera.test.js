const fs = require('fs');
const assert = require('assert');
const live = fs.readFileSync('public/live.js', 'utf8');
const director = live.slice(live.indexOf('function directorSrc'), live.indexOf('function buildStage'));
const push = live.slice(live.indexOf('function addPush'), live.indexOf('function addDirector'));
/* الكاميرا يفتحها إطار VDO push وحده: الصفحة الأم لا تطلبها أبداً،
   فلا يتنافس مستهلكان عليها في كروم أندرويد. */
assert(live.includes('live161-canvas-crop') && live.includes('live168-frozen161') && !live.includes('maxBitrate:3500') && live.includes('captureStream(24)') /* live269-back-send */, 'live168 frozen161 canvas publish');
assert(live.includes('&webcam&autostart&autoplay&playsinline&hidehome&nomirror'), 'push preview not mirrored, no cover-zoom (live123)');
assert(!live.includes('&mirror'), 'no mirroring parameter');
assert(live.includes('&scene') && live.includes('&holdercolor=000000&rounded=0&margin=0&nomirror&mutespeaker=0&autoplay&playsinline') && live.includes('&view'), 'intro/hosting scene not mirrored (live114)');
assert(live.includes('&push='), 'camera publishes through push');
assert(!director.includes('webcam'), 'director frame opens no camera');
assert(push.includes('live-push-frame'), 'push frame is mounted on the stage');
assert(push.includes('width:100%;height:100%') && push.includes('opacity:0;pointer-events:none'), 'push overlay is visually hidden at full stage size, never 1px');
assert(live.includes("allow = 'camera"), 'iframes may use camera and mic (live114)');
assert(live.includes('&novideo&audioonly') && live.includes('&webcam&vd=0&ad=1'), 'audio mode publishes mic only: camera disabled vd=0, mic ad=1 (live123)');
assert(live.includes('&queue'), 'guests wait in the director queue'); assert(push.includes("tap.style.cssText = 'display:block;"), 'live126 enlarge pill visible'); assert(live.includes('b.disabled = false'), 'both camera buttons are enabled (in preview, live124)'); assert(live.includes("b.style.opacity = '1'"), 'inactive camera button is not dimmed as disabled'); assert(live.includes("under.id = 'live-under124'") && live.includes('display:none!important'), 'live124 no visible icon row under stage'); assert(live.includes('padding:.45rem .8rem'), 'control icons are compact');
assert(live.includes('live-front-camera-btn'), 'front camera button exists'); assert(live.includes('live-back-camera-btn'), 'back camera button exists'); assert(live.includes('b.disabled = false'), 'camera buttons always enabled during live'); assert(live.includes("setFacingMode('user')"), 'front button sets facing user'); assert(live.includes("setFacingMode('environment')"), 'back button sets facing environment'); assert(live.includes('&facing='), 'facing reaches push frame'); console.log('live-camera ok');
/* live263-natural-camera + live263-record-not-black */
assert(live.includes('live263-natural-camera') && live.includes('215/466') && live.includes('width:720,height:1280'), 'live263 fullscreen tall canvas + portrait camera');
assert(!live.includes("parseInt(shape123(),10)>=20&&role==='host')?Math.max(W/sw171,H/sh171)"), 'live263 no fullscreen cover crop');
const fix263 = fs.readFileSync('public/live-stage-fix.js','utf8');
assert(fix263.includes('live263-record-not-black') && fix263.includes('__live263RecStats') && fix263.includes('drawRec263'), 'live263 recording composite draws frames');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v304-live274'), 'live263 cache version');
console.log('live263 ok');

/* live266-camera-portrait */
{
  const live266=fs.readFileSync('public/live.js','utf8');
  assert(live266.includes('live266-camera-portrait'),'live266 marker');
  assert(live266.includes('width:{ideal:720},height:{ideal:1280},aspectRatio:{ideal:9/16},resizeMode'),'live266 portrait request');
  assert(live266.includes('live267-fill-screen'),'live267 supersedes 78% foreground');
  assert(live266.includes('rot266=Math.PI')||live266.includes('rot266=(sw171>sh171)?Math.PI/2'),'live266 rotate landscape on portrait');
  const st266=fs.readFileSync('public/live-stage-fix.js','utf8');
  assert(st266.includes('rec238.start(1000)')&&st266.includes('__live266RecStats'),'live266 recording chunks+stats');
  assert(st266.includes('videoBitsPerSecond:2500000'),'live266 bitrate');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v304-live274'),'live266 cache');
  console.log('live266 assertions ok');
}

/* live267-fill-screen */
{
  const live267=fs.readFileSync('public/live.js','utf8');
  assert(live267.includes('live267-fill-screen'),'live267 marker');
  assert(live267.includes('live268-full-bleed'),'live268 supersedes contain');
  assert(!live267.includes('W*0.78'),'live267 no 78% shrink');
  assert(live267.includes('dy176=Math.round((H-dh176)*0.32)'),'live268 focal upper');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v304-live274'),'live267 cache');
  console.log('live267 assertions ok');
}

/* live268-full-bleed */
{
  const live268=fs.readFileSync('public/live.js','utf8');
  assert(live268.includes('live268-full-bleed'),'live268 marker');
  assert(live268.includes('var fit268=Math.max(W/effW268,H/effH268)'),'live268 cover full bleed');
  assert(!live268.includes('fit267=Math.min'),'live268 no contain band');
  assert(live268.includes('object-fit:cover;transform:scaleX(-1)'),'live268 display cover');
  console.log('live268 assertions ok');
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
  assert(fix269.includes('live269-back')&&fix269.includes('history.back()')&&fix269.includes("location.href='sahati.html'"),'live269 back button + fallback');
  assert(fix269.includes('#live-chat-input{flex:1 1 auto!important;min-width:0!important'),'live269 chat input shrinks');
  assert(fix269.includes('waitSaveThenBack269'),'live269 end returns after save');
  assert(!fix269.includes('Math.round(W/16)'),'live269 recording draw no blur');
  assert(fix269.includes('live269-recording-notice')&&fix269.includes('هذا البث يُسجَّل ويُحفظ عند المضيف'),'live269 recording notice ar');
  assert(fix269.includes('live269-rec-accept')&&fix269.includes('live269-rec-leave')&&fix269.includes('live269-rec-ind'),'live269 accept leave indicator');
  assert(live269.includes('__live269RecGate')&&live269.includes('__live269RecAccepted'),'live269 guest gate before entry');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v304-live274'),'live269 cache');
  console.log('live269 assertions ok');
}
