const fs = require('fs');
const assert = require('assert');
const live = fs.readFileSync('public/live.js', 'utf8');
const director = live.slice(live.indexOf('function directorSrc'), live.indexOf('function buildStage'));
const push = live.slice(live.indexOf('function addPush'), live.indexOf('function addDirector'));
/* الكاميرا يفتحها إطار VDO push وحده: الصفحة الأم لا تطلبها أبداً،
   فلا يتنافس مستهلكان عليها في كروم أندرويد. */
assert.strictEqual((live.match(/getUserMedia/g) || []).length, 0, 'no parent-page camera request');
assert(live.includes('&webcam&autostart&quality=2&cover&nomirror'), 'push preview is not mirrored, so text reads correctly');
assert(!live.includes('&mirror'), 'no mirroring parameter');
assert(live.includes('&transparent&slots=6&rows=2,2,2&cover&aligntop&holdercolor=%23000000&nomirror'), 'scene is not mirrored either'); assert(live.includes("&noaudio&showall&autoadd=' + HOST_STREAM"), 'guest scene explicitly pulls and shows host'); assert(!director.includes('&queue'), 'director without queue for simple activation');
assert(live.includes('&push='), 'camera publishes through push');
assert(!director.includes('webcam'), 'director frame opens no camera');
assert(push.includes('live-push-frame'), 'push frame is mounted on the stage');
assert(push.includes('width:50%;height:33.333%'), 'own picture fills its top TikTok slot, never 1px hidden');
assert(live.includes("f.allow = 'camera; microphone; autoplay; fullscreen'"), 'iframes may use camera and mic');
assert(live.includes('&novideo&audioonly'), 'audio mode publishes without video');
assert(live.includes('&queue'), 'guests wait in the director queue');
assert(live.includes('live-front-camera-btn'), 'front camera button exists'); assert(live.includes('live-back-camera-btn'), 'back camera button exists'); assert(live.includes('b.disabled = false'), 'camera buttons always enabled during live'); assert(live.includes("setFacingMode('user')"), 'front button sets facing user'); assert(live.includes("setFacingMode('environment')"), 'back button sets facing environment'); assert(live.includes('&facing='), 'facing reaches push frame'); console.log('live-camera ok');
