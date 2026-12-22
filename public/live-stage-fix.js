/* Sahati live stage fix 20261222live42 */
(function(){'use strict';
if(window.__sahatiStageFix)return;window.__sahatiStageFix='20261222live42';
var shape=parseInt((document.body&&document.body.dataset.liveShape)||'4',10)||4;
var mode='video',liveOn=false,hidden=false;
var WORDS={'الواحد':1,'الاثنين':2,'الثلاثة':3,'الأربعة':4,'الاربعة':4,'الستة':6,'التسعة':9,'الاثني عشر':12,'الستة عشر':16};
function dims(n){return {1:[1,1],2:[2,1],3:[3,1],4:[2,2],6:[3,2],9:[3,3],12:[4,3],16:[4,4]}[n]||[2,2];}
function guests(){var g=window.sahatiStageGuests;return Array.isArray(g)?g.length:0;}
function hostPhoto(stage){var im=stage.querySelector('#live-host-photo img,img');if(im&&(im.currentSrc||im.src))return im.currentSrc||im.src;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/avatar|photo|picture/i.test(k)){var v=localStorage.getItem(k);if(v&&/^(https?:|data:image)/.test(v))return v;}}}catch(e){}return '';}
function openInvite(){if(window.sahatiPresence&&window.sahatiPresence.openPanel){window.sahatiPresence.openPanel();return;}var b=document.querySelector('#live-invite-btn');if(b)b.click();}
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
var sb=t.closest('[data-shape],[aria-label*="شكل"]');
if(sb){var n=parseInt(sb.getAttribute('data-shape')||'',10);if(!n){var lab=sb.getAttribute('aria-label')||'';for(var w in WORDS){if(lab.indexOf(w)>=0){n=WORDS[w];break;}}if(!n){var m=lab.match(/\d+/);if(m)n=parseInt(m[0],10);}}if(n){shape=n;document.body.dataset.liveShape=String(n);setTimeout(ensure,50);}}
var btn=t.closest('button,a');var txt=btn?(btn.textContent||'').trim():'';
if(/بث مباشر مرئي/.test(txt)){mode='video';liveOn=true;hidden=false;}
if(/بث مباشر صوتي/.test(txt)){mode='audio';liveOn=true;hidden=false;}
var back=t.closest('[data-live-back],.live-back,[aria-label*="رجوع"],[title*="رجوع"]');
if(!back&&btn&&/^[\u2190\u2192]$/.test(txt)&&liveOn)back=btn;
if(back&&liveOn&&document.getElementById('live-stage')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();hidden=true;var st=document.getElementById('live-stage');var wrap=st.parentElement;if(wrap)wrap.style.display='none';var sh=document.querySelector('[aria-label*="شكل"]');if(sh){sh.scrollIntoView({block:'center'});}return;}
if(liveOn&&hidden&&/البث المباشر/.test(txt)){hidden=false;var s2=document.getElementById('live-stage');if(s2&&s2.parentElement)s2.parentElement.style.display='';}
setTimeout(ensure,80);},true);
function ensure(){var stage=document.getElementById('live-stage');if(!stage)return;var grid=document.getElementById('live-grid');if(!grid)return;
if(document.body.dataset.liveShape)shape=parseInt(document.body.dataset.liveShape,10)||shape;
var d=dims(shape),cols=d[0],rows=d[1],total=cols*rows,audio=(mode==='audio'||document.body.dataset.liveMode==='audio');
var old=document.getElementById('live-seat-invites');if(old)old.style.display='none';
stage.style.cssText+=';position:relative!important;direction:ltr!important;width:min(100%,560px)!important;aspect-ratio:1/1!important;height:auto!important;margin:0 auto!important;background:#101613!important;overflow:hidden!important;border-radius:14px!important;';
grid.style.cssText+=';position:absolute!important;inset:0!important;display:grid!important;direction:ltr!important;grid-template-columns:repeat('+cols+',1fr)!important;grid-template-rows:repeat('+rows+',1fr)!important;gap:3px!important;z-index:6!important;background:transparent!important;';
var photo=hostPhoto(stage);var sig=shape+'|'+(audio?'a':'v')+'|'+photo;
if(grid.dataset.fixSig!==sig){grid.dataset.fixSig=sig;grid.innerHTML='';
for(var i=0;i<total;i++){(function(i){
if(i===0){var host=document.createElement('div');host.id='live-fix-host';host.style.cssText='position:relative;overflow:hidden;background:#000;'+(audio?'border-radius:50%;width:78%;height:78%;margin:auto;':'');
if(photo){var im=document.createElement('img');im.src=photo;im.alt='المضيف';im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;';host.appendChild(im);}
var nm=document.createElement('span');nm.textContent='المضيف';nm.style.cssText='position:absolute;left:6px;bottom:6px;z-index:3;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:2px 8px;border-radius:99px;direction:rtl;';host.appendChild(nm);grid.appendChild(host);}
else{var b=document.createElement('button');b.type='button';b.className='live-fix-plus';b.textContent='+';b.setAttribute('aria-label','دعوة عضو أونلاين للمقعد '+i);
b.style.cssText='border:2px dashed rgba(255,255,255,.45);color:#fff;font-size:34px;font-weight:300;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;'+(audio?'background:#000;border-radius:50%;width:78%;height:78%;margin:auto;':'background:#1d2b22;border-radius:10px;width:100%;height:100%;');
b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();openInvite();});grid.appendChild(b);}
})(i);}}
var hostCell=document.getElementById('live-fix-host');var frames=stage.querySelectorAll('iframe');
for(var j=0;j<frames.length;j++){var f=frames[j],src=f.getAttribute('src')||'';
if(/push=/.test(src)&&!/director/.test(src)){if(audio){f.style.cssText+=';opacity:.001!important;pointer-events:none!important;';}else if(hostCell&&f.parentNode!==hostCell){hostCell.appendChild(f);f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;z-index:2;background:transparent;';}else{f.style.cssText+=';position:absolute!important;inset:0!important;width:100%!important;height:100%!important;opacity:1!important;z-index:2!important;background:transparent!important;';}}
else if(/scene/.test(src)){f.style.cssText+=';position:absolute!important;inset:0!important;width:100%!important;height:100%!important;border:0!important;background:transparent!important;pointer-events:none!important;z-index:4!important;opacity:'+(guests()>1?'1':'0')+'!important;';}
else{f.style.cssText+=';opacity:.001!important;pointer-events:none!important;z-index:1!important;';}}
if(guests()>1){var plus=grid.querySelectorAll('.live-fix-plus');for(var k=0;k<plus.length;k++){plus[k].style.background='rgba(0,0,0,.25)';}}
var hp=document.getElementById('live-host-photo');if(hp&&hp.parentNode===stage)hp.style.display='none';}
new MutationObserver(function(){ensure();}).observe(document.documentElement,{childList:true,subtree:true});
setInterval(ensure,800);ensure();
})();

/* live43: hide old transparent seats; host photo first, camera frame revealed on stream/click */
(function(){var st=document.createElement('style');st.textContent='button[aria-label^="دعوة عضو إلى مقعد"]{display:none!important}';document.head.appendChild(st);
var MAP={'ضيف واحد':2,'ضيفان':3,'أربع خانات':4,'ست خانات':6,'تسع خانات':9,'اثنتا عشرة':12,'ست عشرة':16};
document.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('button'):null;if(!b)return;var lab=b.getAttribute('aria-label')||'';for(var k in MAP){if(lab.indexOf(k)>=0){document.body.dataset.liveShape=String(MAP[k]);break;}}if(b.id==='live-fix-host'||e.target.closest&&e.target.closest('#live-fix-host')){window.__pushShownUntil=Date.now()+30000;}},true);
window.addEventListener('message',function(e){if(!/vdo\.ninja/.test(e.origin||''))return;var s='';try{s=JSON.stringify(e.data);}catch(x){}if(/started|stream|track|videoadded|publishing/i.test(s))window.__pushShownUntil=Date.now()+3600000;});
setInterval(function(){var stage=document.getElementById('live-stage');if(!stage)return;var fs=stage.querySelectorAll('iframe');for(var i=0;i<fs.length;i++){var src=fs[i].getAttribute('src')||'';if(/push=/.test(src)&&!/director/.test(src)&&document.body.dataset.liveMode!=='audio'){fs[i].style.opacity=(window.__pushShownUntil&&Date.now()<window.__pushShownUntil)?'1':'0';}}},300);})();

/* live44 */
(function(){window.__pushShownUntil=0;document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('#live-fix-host'))window.__hostCamUntil=Date.now()+600000;},true);
setInterval(function(){var stage=document.getElementById('live-stage');if(!stage)return;var fs=stage.querySelectorAll('iframe');for(var i=0;i<fs.length;i++){var src=fs[i].getAttribute('src')||'';if(/push=/.test(src)&&!/director/.test(src)){var show=window.__hostCamUntil&&Date.now()<window.__hostCamUntil;fs[i].style.setProperty('opacity',show?'1':'0','important');fs[i].style.setProperty('pointer-events',show?'auto':'none','important');}}},250);})();

/* live45 anti-flicker + invite panel */
(function(){function fix(){var stage=document.getElementById('live-stage');if(!stage)return;var fs=stage.querySelectorAll('iframe');for(var i=0;i<fs.length;i++){var src=fs[i].getAttribute('src')||'';if(/push=/.test(src)&&!/director/.test(src)){var show=window.__hostCamUntil&&Date.now()<window.__hostCamUntil;var want=show?'1':'0';if(fs[i].style.getPropertyValue('opacity')!==want)fs[i].style.setProperty('opacity',want,'important');}}}
new MutationObserver(fix).observe(document.documentElement,{attributes:true,attributeFilter:['style'],subtree:true,childList:true});setInterval(fix,100);fix();

/* live59 standalone cam button + periodic shape PATCH */
(function(){setInterval(function(){var stage=document.getElementById('live-stage');if(!stage)return;
var b=document.getElementById('live-fix-cam-standalone');
if(!b){b=document.createElement('button');b.id='live-fix-cam-standalone';b.type='button';b.textContent='🎥 تشغيل الكاميرا والصوت';b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();window.__hostCamUntil=Date.now()+3600000;b.textContent='اسمح بالكاميرا والميكروفون ثم انضم';});stage.appendChild(b);}
b.style.cssText='position:absolute;left:25%;top:calc(50% - 44px);transform:translateX(-50%);z-index:999;display:block;background:#b00020;color:#fff;border:0;border-radius:99px;padding:8px 14px;font-size:14px;font-weight:700;direction:rtl;white-space:nowrap;cursor:pointer;';
if(window.__localHost){var ids=[];try{if(window.sahatiPresence&&window.sahatiPresence.myid)ids.push(window.sahatiPresence.myid());}catch(e){}ids.push('mohammed-fadi-alhaffar');for(var i=0;i<ids.length;i++){if(!ids[i])continue;fetch('https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/presence/'+encodeURIComponent(ids[i])+'.json',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({shape:window.__shapeSync?window.__shapeSync.shape:4,mode:window.__shapeSync?window.__shapeSync.mode:'video',shapeTs:window.__shapeSync?window.__shapeSync.shapeTs:Date.now()})}).catch(function(){});}}
},1000);})();

/* live58 merge shape into WebSocket presence + visible cam button */
(function(){if(!window.__wsShapeWrap){window.__wsShapeWrap=true;var origSend=WebSocket.prototype.send;WebSocket.prototype.send=function(data){try{if(window.__localHost&&typeof data==='string'){var msg=JSON.parse(data);if(msg&&msg.d&&msg.d.b&&typeof msg.d.b.p==='string'&&msg.d.b.p.indexOf('presence')>=0&&msg.d.b.d&&typeof msg.d.b.d==='object'){msg.d.b.d.shape=window.__shapeSync.shape;msg.d.b.d.mode=window.__shapeSync.mode;msg.d.b.d.shapeTs=window.__shapeSync.shapeTs;data=JSON.stringify(msg);}}}catch(e){}return origSend.call(this,data);};}
setInterval(function(){var ov=document.getElementById('live-fix-host-overlay');if(!ov)return;var btns=ov.querySelectorAll('button');var found=null;for(var i=0;i<btns.length;i++){if(/تشغيل الكاميرا|اسمح بالكاميرا/.test(btns[i].textContent||''))found=btns[i];}
if(!found){found=document.createElement('button');found.type='button';found.textContent='🎥 تشغيل الكاميرا والصوت';found.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();window.__hostCamUntil=Date.now()+3600000;found.textContent='اسمح بالكاميرا والميكروفون ثم انضم';});ov.appendChild(found);}
if(!window.__hostCamUntil||Date.now()>window.__hostCamUntil){found.style.cssText='position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:50;display:block;background:#b00020;color:#fff;border:0;border-radius:99px;padding:8px 14px;font-size:14px;font-weight:700;direction:rtl;white-space:nowrap;cursor:pointer;';}},300);})();

/* live57 stable host overlay + shape merged into every presence write */
(function(){
window.__shapeSync=window.__shapeSync||{shape:parseInt(document.body.dataset.liveShape||'4',10)||4,mode:document.body.dataset.liveMode||'video',shapeTs:Date.now()};
document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('button'):null;if(!t)return;var lab=(t.getAttribute('aria-label')||'')+' '+(t.textContent||'');var MAP={'أربع خانات':4,'ست خانات':6,'تسع خانات':9,'اثنتا عشرة':12,'ست عشرة':16,'ضيفان':3,'ضيف واحد':2};for(var k in MAP){if(lab.indexOf(k)>=0){window.__shapeSync.shape=MAP[k];window.__shapeSync.shapeTs=Date.now();}}
if(/بث مباشر مرئي/.test(lab)){window.__localHost=true;window.__shapeSync.mode='video';window.__shapeSync.shapeTs=Date.now();}
if(/بث مباشر صوتي/.test(lab)){window.__localHost=true;window.__shapeSync.mode='audio';window.__shapeSync.shapeTs=Date.now();}},true);
if(!window.__presenceShapeWrap){window.__presenceShapeWrap=true;var origFetch=window.fetch.bind(window);window.fetch=function(url,opt){try{var u=String(url&&url.url?url.url:url);opt=opt||{};var method=(opt.method||'GET').toUpperCase();if(window.__localHost&&u.indexOf('sahatiLive/presence/')>=0&&(method==='PUT'||method==='PATCH')&&opt.body){var body=JSON.parse(opt.body);body.shape=window.__shapeSync.shape;body.mode=window.__shapeSync.mode;body.shapeTs=window.__shapeSync.shapeTs;opt=Object.assign({},opt,{body:JSON.stringify(body)});}}catch(e){}return origFetch(url,opt);};}
function photoSrc(stage){for(var i=0;i<document.images.length;i++){var im=document.images[i];if(stage&&stage.contains(im))continue;var s=im.currentSrc||im.src;if(s)return s;}return 'mohammed-fadi-alhaffar.jpg';}
setInterval(function(){var stage=document.getElementById('live-stage');if(!stage)return;stage.style.setProperty('position','relative','important');
var ov=document.getElementById('live-fix-host-overlay');
if(!ov){ov=document.createElement('div');ov.id='live-fix-host-overlay';ov.style.cssText='position:absolute;top:0;left:0;width:50%;height:50%;z-index:40;overflow:hidden;background:#000;border-radius:10px;';
var im=document.createElement('img');im.alt='المضيف';im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;';ov.appendChild(im);
var nm=document.createElement('span');nm.textContent='المضيف';nm.style.cssText='position:absolute;left:6px;bottom:6px;z-index:3;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:2px 8px;border-radius:99px;direction:rtl;';ov.appendChild(nm);
var b=document.createElement('button');b.id='live-fix-cam-btn';b.type='button';b.textContent='🎥 تشغيل الكاميرا والصوت';b.style.cssText='position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:5;background:#b00020;color:#fff;border:0;border-radius:99px;padding:8px 14px;font-size:14px;font-weight:700;direction:rtl;white-space:nowrap;cursor:pointer;';
b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();window.__hostCamUntil=Date.now()+3600000;b.textContent='اسمح بالكاميرا والميكروفون ثم انضم';setTimeout(function(){b.style.display='none';},6000);});ov.appendChild(b);stage.appendChild(ov);}
var img=ov.querySelector('img');var src=photoSrc(stage);if(img&&src&&img.src!==src)img.src=src;
var fs=stage.querySelectorAll('iframe');for(var i=0;i<fs.length;i++){var s2=fs[i].getAttribute('src')||'';if(/push=/.test(s2)&&!/director/.test(s2)&&fs[i].parentNode!==ov){ov.appendChild(fs[i]);fs[i].style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;z-index:2;background:transparent;opacity:0;';}}
var pf=ov.querySelector('iframe');if(pf){var show=window.__hostCamUntil&&Date.now()<window.__hostCamUntil;pf.style.setProperty('opacity',show?'1':'0','important');pf.style.setProperty('pointer-events',show?'auto':'none','important');}
},250);})();

/* live56 pin host top-left */
(function(){var st=document.createElement('style');st.textContent='#live-grid{position:absolute!important;inset:0!important}#live-fix-host{position:absolute!important;top:0!important;left:0!important;width:50%!important;height:50%!important;z-index:31!important;margin:0!important}';document.head.appendChild(st);})();

/* live55 host top-left with photo */
(function(){setInterval(function(){var grid=document.getElementById('live-grid');var host=document.getElementById('live-fix-host');if(!grid||!host)return;grid.style.setProperty('direction','ltr','important');if(grid.firstElementChild!==host)grid.insertBefore(host,grid.firstElementChild);host.style.setProperty('order','-1','important');host.style.setProperty('grid-column','1 / 2','important');host.style.setProperty('grid-row','1 / 2','important');
if(!host.querySelector('img')){var src='';for(var i=0;i<document.images.length;i++){var im0=document.images[i];if(!grid.contains(im0)&&(im0.currentSrc||im0.src)){src=im0.currentSrc||im0.src;break;}}if(src){var im=document.createElement('img');im.src=src;im.alt='المضيف';im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;';host.insertBefore(im,host.firstChild);}}
if(document.body.dataset.liveMode!=='audio'&&!document.getElementById('live-fix-cam-btn')){var b=document.createElement('button');b.id='live-fix-cam-btn';b.type='button';b.textContent='🎥 تشغيل الكاميرا والصوت';b.style.cssText='position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:9;background:#b00020;color:#fff;border:0;border-radius:99px;padding:8px 14px;font-size:14px;font-weight:700;direction:rtl;white-space:nowrap;cursor:pointer;';b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();window.__hostCamUntil=Date.now()+3600000;b.textContent='اسمح بالكاميرا والميكروفون ثم انضم';setTimeout(function(){b.style.display='none';},5000);});host.appendChild(b);}},200);})();

/* live53 shape sync via host presence (allowed node) */
(function(){var BASE='https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/presence';
function myId(){try{if(window.sahatiPresence&&window.sahatiPresence.myid)return window.sahatiPresence.myid();}catch(e){}return null;}
function publish(){if(!window.__localHost)return;var id=myId();if(!id)return;fetch(BASE+'/'+encodeURIComponent(id)+'.json',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({shape:parseInt(document.body.dataset.liveShape||'4',10)||4,mode:document.body.dataset.liveMode||'video',shapeTs:Date.now()})}).catch(function(){});}
function pull(){if(window.__localHost)return;fetch(BASE+'.json').then(function(r){return r.json();}).then(function(all){if(!all)return;var best=null;for(var k in all){var v=all[k];if(v&&v.shape&&v.shapeTs&&(!best||v.shapeTs>best.shapeTs))best=v;}if(best&&Date.now()-best.shapeTs<6*3600*1000){document.body.dataset.liveShape=String(best.shape);if(best.mode)document.body.dataset.liveMode=best.mode;}}).catch(function(){});}
setInterval(function(){publish();pull();},2000);pull();})();
document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('.live-fix-plus')){setTimeout(function(){var panels=document.querySelectorAll('[id*="presence"],[id*="invite"],[class*="presence-panel"],[class*="invite-panel"]');for(var i=0;i<panels.length;i++){var p=panels[i];if(p.id==='live-stage')continue;p.style.setProperty('display','block','important');p.style.setProperty('visibility','visible','important');p.style.setProperty('opacity','1','important');p.style.setProperty('z-index','99999','important');p.scrollIntoView({block:'center'});}},350);}},true);})();

/* live46: + opens the same invite dialog as the invite button */
(function(){document.addEventListener('click',function(e){var plus=e.target&&e.target.closest?e.target.closest('.live-fix-plus'):null;if(!plus)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var btns=document.querySelectorAll('button');for(var i=0;i<btns.length;i++){var lab=(btns[i].getAttribute('aria-label')||'')+' '+(btns[i].textContent||'');if(/دعوة الأعضاء/.test(lab)){btns[i].click();break;}}},true);})();

/* live47: stage fits phone, never clipped at top; Arabic camera/mic start; scene audible */
(function(){var lastGuests=-1;
function align(){var s=document.getElementById('live-stage');if(!s||!s.offsetParent)return;var r=s.getBoundingClientRect();var target=64;if(r.top<target-4||r.bottom>window.innerHeight-4){window.scrollBy(0,r.top-target);}}
function fit(){var s=document.getElementById('live-stage');if(!s)return;
s.style.setProperty('width','min(96vw,58dvh,560px)','important');s.style.setProperty('max-width','96vw','important');s.style.setProperty('aspect-ratio','1/1','important');s.style.setProperty('height','auto','important');s.style.setProperty('margin','6px auto','important');s.style.setProperty('scroll-margin-top','64px','important');
var fs=s.querySelectorAll('iframe');for(var i=0;i<fs.length;i++){var src=fs[i].getAttribute('src')||'';fs[i].setAttribute('allow','camera; microphone; autoplay; fullscreen; display-capture');
if(/scene/.test(src)){fs[i].style.setProperty('opacity','1','important');fs[i].style.setProperty('z-index','4','important');fs[i].style.setProperty('pointer-events','none','important');}
try{if(fs[i].contentWindow){fs[i].contentWindow.postMessage({speaker:true},'*');fs[i].contentWindow.postMessage({mute:false},'*');}}catch(e){}}
var host=document.getElementById('live-fix-host');
if(host&&document.body.dataset.liveMode!=='audio'&&!document.getElementById('live-fix-cam-btn')){var b=document.createElement('button');b.id='live-fix-cam-btn';b.type='button';b.textContent='🎥 تشغيل الكاميرا والصوت';b.style.cssText='position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:9;background:#b00020;color:#fff;border:0;border-radius:99px;padding:8px 14px;font-size:14px;font-weight:700;direction:rtl;white-space:nowrap;box-shadow:0 2px 10px rgba(0,0,0,.45);cursor:pointer;';
b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();window.__hostCamUntil=Date.now()+3600000;b.textContent='اسمح بالكاميرا والميكروفون ثم انضم';setTimeout(function(){b.style.display='none';},4000);align();});host.appendChild(b);}
var g=Array.isArray(window.sahatiStageGuests)?window.sahatiStageGuests.length:0;if(g!==lastGuests){lastGuests=g;setTimeout(align,150);setTimeout(align,700);}}
setInterval(fit,400);fit();
document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('button'):null;var txt=t?(t.textContent||''):'';if(/بث مباشر|دعوة الأعضاء/.test(txt)||(e.target.closest&&e.target.closest('.live-fix-plus'))){setTimeout(align,250);setTimeout(align,800);setTimeout(align,1600);}},true);
window.addEventListener('resize',function(){fit();setTimeout(align,100);});
})();

/* live48: shape sync host->guest via session node */
(function(){var DB='https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/shape.json';
function isHost(){try{if(window.sahatiPresence&&window.sahatiPresence.isHost)return !!window.sahatiPresence.isHost();}catch(e){}return document.body.dataset.liveRole==='host';}
function publish(){if(!isHost())return;var shape=parseInt(document.body.dataset.liveShape||'4',10)||4;var mode=document.body.dataset.liveMode||'video';fetch(DB,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({shape:shape,mode:mode,ts:Date.now()})}).catch(function(){});}
function pull(){if(isHost())return;fetch(DB).then(function(r){return r.json();}).then(function(d){if(!d||!d.shape)return;if(Date.now()-(d.ts||0)>6*3600*1000)return;document.body.dataset.liveShape=String(d.shape);if(d.mode)document.body.dataset.liveMode=d.mode;}).catch(function(){});}
document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('button'):null;var txt=t?((t.getAttribute('aria-label')||'')+' '+(t.textContent||'')):'';if(/خانات|بث مباشر|دعوة الأعضاء/.test(txt)){setTimeout(publish,300);setTimeout(publish,1200);setTimeout(pull,300);}},true);
setInterval(function(){publish();pull();},2500);pull();})();

/* live49: scene only when guest present; host pinned top-left */
(function(){setInterval(function(){var s=document.getElementById('live-stage');if(!s)return;var g=Array.isArray(window.sahatiStageGuests)?window.sahatiStageGuests.length:0;var fs=s.querySelectorAll('iframe');for(var i=0;i<fs.length;i++){var src=fs[i].getAttribute('src')||'';if(/scene/.test(src)){fs[i].style.setProperty('opacity',g>1?'1':'0','important');fs[i].style.setProperty('z-index','4','important');}}
var grid=document.getElementById('live-grid');if(grid){grid.style.setProperty('z-index','20','important');grid.style.setProperty('direction','ltr','important');}
var host=document.getElementById('live-fix-host');if(host){host.style.setProperty('grid-column','1','important');host.style.setProperty('grid-row','1','important');host.style.setProperty('order','0','important');}},200);})();

/* live50: host first with photo + Arabic cam button; local host publishes shape */
(function(){var DB='https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/shape.json';
document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('button'):null;var txt=t?(t.textContent||''):'';if(/بث مباشر مرئي|بث مباشر صوتي/.test(txt)){window.__localHost=true;setTimeout(function(){fetch(DB,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({shape:parseInt(document.body.dataset.liveShape||'4',10)||4,mode:/صوتي/.test(txt)?'audio':'video',ts:Date.now()})}).catch(function(){});},400);}},true);
setInterval(function(){var grid=document.getElementById('live-grid');var host=document.getElementById('live-fix-host');if(!grid||!host)return;
if(grid.firstElementChild!==host)grid.insertBefore(host,grid.firstElementChild);
host.style.setProperty('grid-column','1','important');host.style.setProperty('grid-row','1','important');
if(!host.querySelector('img')){var cand=document.querySelector('header img,img[alt*="محمد"],img[src*="avatar"],img[src*="profile"]');var src=cand?(cand.currentSrc||cand.src):'';try{for(var i=0;i<localStorage.length&&!src;i++){var k=localStorage.key(i);if(/avatar|photo|picture/i.test(k)){var v=localStorage.getItem(k);if(v&&/^(https?:|data:image)/.test(v))src=v;}}}catch(e){}if(src){var im=document.createElement('img');im.src=src;im.alt='المضيف';im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;';host.insertBefore(im,host.firstChild);}}
if(document.body.dataset.liveMode!=='audio'&&!document.getElementById('live-fix-cam-btn')){var b=document.createElement('button');b.id='live-fix-cam-btn';b.type='button';b.textContent='🎥 تشغيل الكاميرا والصوت';b.style.cssText='position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:9;background:#b00020;color:#fff;border:0;border-radius:99px;padding:8px 14px;font-size:14px;font-weight:700;direction:rtl;white-space:nowrap;cursor:pointer;';b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();window.__hostCamUntil=Date.now()+3600000;b.textContent='اسمح بالكاميرا والميكروفون ثم انضم';setTimeout(function(){b.style.display='none';},5000);});host.appendChild(b);}},300);})();

/* live51 final layer order */
(function(){var st=document.createElement('style');st.textContent='#live-black-box,.live-black-box,[id*="black-box"]{background:transparent!important;border:0!important;box-shadow:none!important}#live-grid{z-index:30!important;display:grid!important}#live-stage iframe{z-index:4!important}';document.head.appendChild(st);
setInterval(function(){var s=document.getElementById('live-stage');if(!s)return;var g=Array.isArray(window.sahatiStageGuests)?window.sahatiStageGuests.length:0;var fs=s.querySelectorAll('iframe');for(var i=0;i<fs.length;i++){var src=fs[i].getAttribute('src')||'';if(/scene/.test(src))fs[i].style.setProperty('opacity',g>1?'1':'0','important');}
var grid=document.getElementById('live-grid');if(grid){grid.style.setProperty('display','grid','important');grid.style.setProperty('visibility','visible','important');grid.style.setProperty('opacity','1','important');grid.style.setProperty('z-index','30','important');}},100);})();

/* live60 watchdog: host seat + cam button recreated if removed; host flag from stop button */
(function(){function photo(){var c=document.querySelector('#live-host-photo img,header img,img[alt*="محمد"],img[src*="avatar"],img[src*="profile"]');if(c&&(c.currentSrc||c.src))return c.currentSrc||c.src;try{for(var i=0;i<localStorage.length;i++){var v=localStorage.getItem(localStorage.key(i))||'';var m=v.match(/https?:[^"' ]+\.(?:jpg|jpeg|png|webp)[^"' ]*/i);if(m)return m[0];}}catch(e){}return 'mohammed-fadi-alhaffar.jpg';}setInterval(function(){try{var stage=document.getElementById('live-stage'),grid=document.getElementById('live-grid');if(!stage||!grid)return;var r=stage.getBoundingClientRect();if(r.width<80||r.height<80)return;if(Array.prototype.some.call(document.querySelectorAll('button'),function(b){return /دعوة الأعضاء/.test(b.textContent||'')&&b.offsetParent;})){window.__localHost=true;var sh=parseInt(document.body.dataset.liveShape||'4',10)||4;window.__shapeSync={shape:sh,mode:document.body.dataset.liveMode||'video',shapeTs:Date.now()};if(!window.__shapePatchAt||Date.now()-window.__shapePatchAt>1000){window.__shapePatchAt=Date.now();var ids=[];try{if(window.sahatiPresence&&window.sahatiPresence.myid)ids.push(window.sahatiPresence.myid());}catch(e){}ids.push('mohammed-fadi-alhaffar');ids.forEach(function(id){if(id)fetch('https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/presence/'+encodeURIComponent(id)+'.json',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(window.__shapeSync)}).catch(function(){});});}}var host=document.getElementById('live-fix-host');if(!host){grid.dataset.fixSig='';}else{host.style.cssText='position:relative!important;width:auto!important;height:auto!important;grid-column:1!important;grid-row:1!important;z-index:40!important;overflow:hidden!important;background:#000!important;display:block!important;visibility:visible!important;opacity:1!important';if(grid.firstElementChild!==host)grid.insertBefore(host,grid.firstElementChild);if(!host.querySelector('img')){var im=document.createElement('img');im.src=photo();im.alt='المضيف';im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1';host.appendChild(im);}}if(document.body.dataset.liveMode==='audio')return;var b=document.getElementById('live-fix-cam-standalone');if(!b){b=document.createElement('button');b.id='live-fix-cam-standalone';b.type='button';b.textContent='🎥 تشغيل الكاميرا والصوت';b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();window.__hostCamUntil=Date.now()+3600000;window.__pushShownUntil=Date.now()+3600000;b.textContent='اسمح بالكاميرا والميكروفون ثم انضم';});}if(b.parentElement!==stage)stage.appendChild(b);b.style.cssText='position:absolute!important;top:10px!important;left:10px!important;z-index:9999!important;background:#c62828!important;color:#fff!important;border:0!important;border-radius:999px!important;padding:10px 14px!important;font-size:15px!important;font-weight:700!important;cursor:pointer!important;display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important';}catch(e){}},300);})();
