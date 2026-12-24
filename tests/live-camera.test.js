const fs = require('fs');
const assert = require('assert');
const live = fs.readFileSync('public/live.js', 'utf8');
const director = live.slice(live.indexOf('function directorSrc'), live.indexOf('function buildStage'));
const push = live.slice(live.indexOf('function addPush'), live.indexOf('function addDirector'));
/* الكاميرا يفتحها إطار VDO push وحده: الصفحة الأم لا تطلبها أبداً،
   فلا يتنافس مستهلكان عليها في كروم أندرويد. */
assert.strictEqual((live.match(/getUserMedia/g) || []).length, 0, 'no parent-page camera request');
assert(live.includes('&webcam&autostart&autoplay&playsinline&hidehome&nomirror'), 'push preview not mirrored, no cover-zoom (live122)');
assert(!live.includes('&mirror'), 'no mirroring parameter');
assert(live.includes('&scene') && live.includes('&holdercolor=000000&rounded=0&margin=0&nomirror&mutespeaker=0&autoplay&playsinline') && live.includes('&view'), 'intro/hosting scene not mirrored (live114)');
assert(live.includes('&push='), 'camera publishes through push');
assert(!director.includes('webcam'), 'director frame opens no camera');
assert(push.includes('live-push-frame'), 'push frame is mounted on the stage');
assert(push.includes('width:100%;height:100%') && push.includes('opacity:0;pointer-events:none'), 'push overlay is visually hidden at full stage size, never 1px');
assert(live.includes("allow = 'camera"), 'iframes may use camera and mic (live114)');
assert(live.includes('&novideo&audioonly') && live.includes('&webcam&vd=0&ad=1'), 'audio mode publishes mic only: camera disabled vd=0, mic ad=1 (live122)');
assert(live.includes('&queue'), 'guests wait in the director queue'); assert(push.includes("tap.style.cssText = 'display:none;"), 'tap hint box is hidden until camera is on'); assert(live.includes('frontCamBtn.disabled = false') && live.includes('backCamBtn.disabled = false'), 'both camera buttons are enabled'); assert(live.includes("b.style.opacity = '1'"), 'inactive camera button is not dimmed as disabled'); assert(live.includes("row.id = 'live-controls'") && live.includes('display:flex;flex-wrap:nowrap'), 'control icons are arranged in a wrapping flex row'); assert(live.includes('padding:.45rem .8rem'), 'control icons are compact');
assert(live.includes('live-front-camera-btn'), 'front camera button exists'); assert(live.includes('live-back-camera-btn'), 'back camera button exists'); assert(live.includes('b.disabled = false'), 'camera buttons always enabled during live'); assert(live.includes("setFacingMode('user')"), 'front button sets facing user'); assert(live.includes("setFacingMode('environment')"), 'back button sets facing environment'); assert(live.includes('&facing='), 'facing reaches push frame'); console.log('live-camera ok');
