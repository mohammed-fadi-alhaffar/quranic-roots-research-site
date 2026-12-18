/* 2026-12-18: فتح فوري بصورة المضيف، بلا خلفية سوداء، ومنع تكرار إيهاب */
(function(){
var guestOn=false;
function norm(s){return String(s||'').replace(/\s+/g,' ').trim().replace(/[إأآ]/g,'ا').replace(/ى/g,'ي');}
function isIhab(s){var k=norm(s);return k==='ايهاب'||k.indexOf('ايهاب عمر')===0||k.indexOf('ايهاب عيسي')===0;}
function dedupe(){
 if(!document.body)return;
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
 while((n=w.nextNode())){if(n.nodeValue&&(n.nodeValue.indexOf('إيهاب')>-1||n.nodeValue.indexOf('ايهاب')>-1)){var v=n.nodeValue.replace(/\s*\([^)]*(?:إيهاب|ايهاب)[^)]*\)/g,'');if(v!==n.nodeValue)n.nodeValue=v;}}
 ['.members-row','#members-grid','.members-grid','#members','#live-invite-panel','.invite-list'].forEach(function(sel){
  document.querySelectorAll(sel).forEach(function(box){var seen=false;
   Array.prototype.slice.call(box.children).forEach(function(c){if(isIhab(c.textContent)){if(seen)c.remove();else seen=true;}});
  });
 });
}
function photoBox(frames){
 var ov=document.getElementById('live-waiting-photo');
 if(!ov){ov=document.createElement('div');ov.id='live-waiting-photo';
  ov.style.cssText='margin:.6rem auto;max-width:520px;aspect-ratio:4/3;border-radius:20px;overflow:hidden;background:#fff8e6;border:3px solid #c9a227';
  var img=document.createElement('img');img.alt='محمد فادي الحفار';img.src='mohammed-fadi-alhaffar.jpg';
  img.style.cssText='width:100%;height:100%;object-fit:cover;display:block';ov.appendChild(img);
  frames[0].parentNode.insertBefore(ov,frames[0]);}
 return ov;
}
function hideFrame(f){f.style.cssText='position:absolute;left:-9999px;top:0;width:320px;height:240px;opacity:0.01;border:0;background:#fff8e6';}
function showStage(f){f.style.cssText='position:static;width:100%;height:56vw;max-height:420px;opacity:1;border:0;border-radius:16px;background:#fff8e6;display:block';}
function fix(){
 dedupe();
 var panel=document.getElementById('live-panel');if(!panel)return;
 panel.style.background='#fff8e6';
 var frames=panel.querySelectorAll('iframe');
 if(!frames.length)return;
 panel.querySelectorAll('p,label').forEach(function(el){el.style.display='none';});
 var note=document.getElementById('live-note');if(note)note.style.display='none';
 var self=panel.querySelector('video');
 var selfOn=!!(self&&self.style.display!=='none'&&self.videoWidth>0);
 var ov=photoBox(frames);
 if(selfOn||guestOn){ov.style.display='none';
  frames.forEach(function(f,i){if(i===frames.length-1&&frames.length>1)showStage(f);else hideFrame(f);});
 }else{ov.style.display='block';frames.forEach(hideFrame);}
}
document.addEventListener('click',function(e){
 var t=e.target.closest?e.target.closest('button,a'):null;if(!t)return;
 var txt=(t.textContent||'').trim();
 if(/قبول|إدخال|ادخال/.test(txt))guestOn=true;
 if(txt.indexOf('بث مباشر مرئي')>-1&&txt.indexOf('أبدأ')===-1){
  setTimeout(function(){
   var host=document.getElementById('live-start-btn');
   var guest=document.getElementById('live-guest-btn');
   var btn=(host&&host.style.display!=='none')?host:guest;
   var panel=document.getElementById('live-panel');
   if(btn&&panel&&!panel.querySelector('iframe'))btn.click();
   fix();
  },350);
 }
 setTimeout(fix,700);
},true);
setInterval(fix,1000);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
})();
/* إخفاء الغطاء الداكن والأزرار المكررة أثناء الانتظار */
setInterval(function(){
 var panel=document.getElementById('live-panel');
 if(!panel||!panel.querySelector('iframe'))return;
 panel.querySelectorAll('button').forEach(function(b){
  var t=(b.textContent||'').trim();
  if(t.indexOf('اسمح للكاميرا')>-1){var p=b.parentElement;while(p&&p!==panel&&p.children.length<4)p=p.parentElement;if(p&&p!==panel)p.style.display='none';}
  if(t==='🔴 أبدأ البث'||t==='📨 دعوة الأعضاء'||t==='🎙️ صوتك فقط')b.style.display='none';
 });
 panel.querySelectorAll('div,p,span').forEach(function(el){
  if(el.children.length===0&&(el.textContent||'').trim()==='لا طلبات بعد.')el.style.display='none';
 });
},800);
/* تنظيف عام: منطقة البث الحالية بلا غطاء داكن ولا أزرار مكررة */
setInterval(function(){
 var stage=document.querySelector('iframe[title="المسرح"],iframe[title="البث المباشر"]');
 if(!stage)return;
 document.querySelectorAll('button').forEach(function(b){
  var t=(b.textContent||'').trim();
  if(t.indexOf('اسمح للكاميرا')>-1){var p=b.parentElement;while(p&&p!==document.body&&p.children.length<4)p=p.parentElement;if(p&&p!==document.body)p.style.display='none';}
  if(t.indexOf('أبدأ البث')>-1||t==='📨 دعوة الأعضاء'||t==='🎙️ صوتك فقط')b.style.display='none';
 });
 document.querySelectorAll('div,p,span').forEach(function(el){
  if(el.children.length===0&&(el.textContent||'').trim()==='لا طلبات بعد.')el.style.display='none';
 });
},800);
/* صورة المضيف أثناء الانتظار في منطقة البث الحالية */
setInterval(function(){
 var stage=document.querySelector('iframe[title="المسرح"],iframe[title="البث المباشر"]');
 if(!stage)return;
 var video=document.querySelector('video');
 var on=!!(video&&video.videoWidth>0&&video.style.display!=='none');
 var ov=document.getElementById('live-waiting-photo');
 if(on){if(ov)ov.style.display='none';return;}
 if(!ov){ov=document.createElement('div');ov.id='live-waiting-photo';
  ov.style.cssText='margin:.6rem auto;max-width:520px;aspect-ratio:4/3;border-radius:20px;overflow:hidden;background:#fff8e6;border:3px solid #c9a227';
  var img=document.createElement('img');img.alt='محمد فادي الحفار';img.src='mohammed-fadi-alhaffar.jpg';
  img.style.cssText='width:100%;height:100%;object-fit:cover;display:block';ov.appendChild(img);
  var host=stage.parentElement;while(host&&host!==document.body&&!host.querySelector('h2,h3'))host=host.parentElement;
  if(host&&host!==document.body)host.appendChild(ov);else stage.parentNode.insertBefore(ov,stage);}
 ov.style.display='block';
},800);
