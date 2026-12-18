const fs=require('fs'),assert=require('assert'),vm=require('vm');
const live=fs.readFileSync('public/live.js','utf8');
assert.strictEqual((live.match(/navigator\.mediaDevices\.getUserMedia\(/g)||[]).length,1,'exactly one getUserMedia call site');
assert.ok(live.includes('return Promise.resolve(selfStream)'),'recording mic reuses shared stream');
assert.ok(!live.includes('recMicStream = s'),'no separate recording mic stream');
assert.ok(/retryBtn = btn\([^;]*startSelf\(true\)/.test(live),'retry forces reacquire');
assert.ok(live.includes('startSelf(true).then(mountVdo, mountVdo)'),'VDO mounts after shared acquire settles');
assert.ok(live.includes("addEventListener('pagehide', stopSelf)"),'release on page hide'); assert.ok(live.includes('live-cam-diag')&&live.includes('navigator.permissions.query')&&live.includes('إرشادات إعدادات الموقع في Chrome'),'visible camera diagnostics with permission state and site-settings guidance'); assert.ok(live.includes('function showFallbackScene')&&live.includes('fallbackScene ?'),'VDO director scene fallback instead of green cover');
function span(a,b){const i=live.indexOf(a),j=live.indexOf(b,i);assert.ok(i>=0&&j>i,a);return live.slice(i,j);}
const code=[span('function recSyncMic()','function recShowSave'),span('function mountVdo()','function endLive()'),span('function startSelf(force)','function activateGuest(slot)')].join('\n');
function track(kind){return{kind,readyState:'live',enabled:true,stopped:false,stop(){this.readyState='ended';this.stopped=true;}};}
function stream(av){const ts=av?[track('video'),track('audio')]:[track('video')];return{getTracks:()=>ts,getAudioTracks:()=>ts.filter(t=>t.kind==='audio'),getVideoTracks:()=>ts.filter(t=>t.kind==='video')};}
function ctx(gum){const c={console,Promise,Date,setTimeout:()=>1,clearTimeout:()=>{},navigator:{mediaDevices:{getUserMedia:gum}},micOn:true,recMicStream:null,selfStream:null,selfGen:0,selfPending:null,selfStarting:false,selfLayoutKey:'',selfBadSince:0,selfFrozenSince:0,selfLastTime:-1,selfLastRestartAt:0,vdoTimer:null,vdoMounted:false,ctrl:null,stage:null,cover:{style:{},textContent:''},retryBtn:{style:{}},fallbackScene:false,lastCamError:'',refreshPerms:()=>{},renderDiag:()=>{},showFallbackScene:()=>{c.fallbackScene=true;c.cover.style.display='none';},selfVideo:{videoWidth:1280,srcObject:null,play:()=>Promise.resolve()},videoOff:()=>false,layoutSelf:()=>{},checkSelf:()=>{},recLiveAudio:s=>s?s.getAudioTracks().filter(t=>t.readyState==='live'):[]};c.selfHealthy=()=>!!(c.selfStream&&c.selfStream.getVideoTracks()[0]&&c.selfStream.getVideoTracks()[0].readyState==='live'&&c.selfVideo.videoWidth>0);vm.createContext(c);vm.runInContext(code,c);return c;}
(async()=>{
let calls=0;const c1=ctx(async()=>{calls++;return stream(true);});
const s1=await c1.startSelf(true);assert.strictEqual(calls,1);assert.strictEqual(c1.selfVideo.srcObject,s1);
const mic=await c1.recEnsureMic();assert.strictEqual(mic,s1,'recording uses same stream');assert.strictEqual(calls,1,'no second acquisition for recording');
c1.stopSelf();assert.ok(s1.getTracks().every(t=>t.stopped),'end releases every track');assert.strictEqual(c1.selfStream,null);assert.strictEqual(c1.selfVideo.srcObject,null);
let n=0,resolveFirst;const late=stream(true),fresh=stream(true);
const c2=ctx(()=>{n++;return n===1?new Promise(r=>resolveFirst=()=>r(late)):Promise.resolve(fresh);});
const p1=c2.startSelf(true);const p2=c2.startSelf(true);assert.strictEqual(n,2,'retry reacquires while first request hangs');
assert.strictEqual(await p2,fresh);resolveFirst();assert.strictEqual(await p1,null);
assert.ok(late.getTracks().every(t=>t.stopped),'late stale stream released');assert.strictEqual(c2.selfStream,fresh);assert.ok(fresh.getTracks().every(t=>!t.stopped));
let m=0;const c3=ctx(async()=>{m++;if(m===1)throw new Error('busy');return stream(false);});
const s3=await c3.startSelf(true);assert.strictEqual(m,2,'AV failure falls back');assert.ok(s3&&s3.getVideoTracks().length===1);
const c4=ctx(async()=>{const e=new Error('denied');e.name='NotAllowedError';throw e;});const s4=await c4.startSelf(true);assert.strictEqual(s4,null);assert.ok(c4.lastCamError.startsWith('NotAllowedError'),'error name captured for diagnostics');assert.strictEqual(c4.fallbackScene,true,'fallback scene on camera failure');assert.strictEqual(c4.cover.style.display,'none','green cover hidden on fallback'); console.log('live camera tests passed');})().catch(e=>{console.error(e);process.exit(1);});
