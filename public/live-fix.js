/* 2026-12-18d: المسرح ظاهر أعلى اللوحة، صورة المضيف فوق مشهد VDO (المشهد بديل عند فشل الصورة)، ومجموعة أزرار واحدة. لا تُخفى أي حاوية أبداً. */
(function(){
if(window.__liveFixStageTop)return;
window.__liveFixStageTop=1;
var started=false;
function txt(el){return String((el&&el.textContent)||'').replace(/\s+/g,' ').trim();}
function norm(s){return String(s||'').replace(/\s+/g,' ').trim().replace(/[إأآ]/g,'ا').replace(/ى/g,'ي');}
function isIhab(s){var k=norm(s);return k==='ايهاب'||k.indexOf('ايهاب عمر')===0||k.indexOf('ايهاب عيسي')===0;}
function dedupeMembers(){
  ['.members-row','#members-grid','.members-grid','#members','#live-invite-panel','.invite-list'].forEach(function(sel){
    document.querySelectorAll(sel).forEach(function(box){var seen=false;
      Array.prototype.slice.call(box.children).forEach(function(c){if(isIhab(c.textContent)){if(seen)c.remove();else seen=true;}});
    });
  });
}
function buttonKey(t){
  if(t.indexOf('دعوة الأعضاء')>-1)return 'invite';
  if(t.indexOf('صوتك واصل')>-1||t.indexOf('صوتك فقط')>-1)return 'mic';
  if(t.indexOf('أبدأ البث')>-1||t.indexOf('ابدأ البث')>-1)return 'start';
  if(t.indexOf('كتم الصوت')>-1||t.indexOf('إلغاء الكتم')>-1)return 'mute';
  if(t.indexOf('إغلاق البث')>-1)return 'close';
  if(t.indexOf('تسجيل')>-1)return 'rec';
  return '';
}
function fix(){
  dedupeMembers();
  var panel=document.getElementById('live-panel');
  if(!panel)return;
  var old=document.getElementById('live-waiting-photo');
  if(old)old.remove();
  var frames=Array.prototype.slice.call(panel.querySelectorAll('iframe'));
  var stage=null;
  frames.forEach(function(f){
    var s=(f.getAttribute('src')||'')+' '+((f.dataset&&f.dataset.src)||'');
    if(s.indexOf('scene=')>-1||f.title==='المسرح')stage=f;
  });
  if(!stage&&frames.length>1)stage=frames[frames.length-1];
  if(stage&&stage.parentElement){
    var wrap=stage.parentElement;
    var n=wrap;
    while(n&&n!==panel){n.style.visibility='visible';n.style.opacity='1';if(n.style.display==='none')n.style.display='';n=n.parentElement;}
    panel.style.display='flex';
    panel.style.flexDirection='column';
    var h=panel.querySelector('h2');
    if(h)h.style.order='-2';
    var box=wrap;
    while(box&&box.parentElement!==panel)box=box.parentElement;
    if(box){box.style.order='-1';box.style.display='flex';box.style.flexDirection='column';box.style.width='100%';box.style.visibility='visible';box.style.opacity='1';}
    wrap.style.order='-1';
    wrap.style.position='relative';
    wrap.style.display='block';
    wrap.style.width='100%';
    wrap.style.height='min(70vh,720px)';
    wrap.style.minHeight='320px';
    wrap.style.visibility='visible';
    wrap.style.opacity='1';
    wrap.style.overflow='hidden';
    stage.style.display='block';
    stage.style.visibility='visible';
    stage.style.opacity='1';
    stage.style.position='absolute';
    stage.style.left='0';
    stage.style.top='0';
    stage.style.width='100%';
    stage.style.height='100%';
    stage.style.zIndex='2';
    stage.style.border='0';
    /* غطاء البدء يبقى ظاهراً فوق الصورة حتى يبدأ البث */
    Array.prototype.slice.call(wrap.children).forEach(function(c){
      if(c!==stage&&c.id!=='live-host-photo'&&/أبدأ البث|ابدأ البث|أشاهد وأطلب|أستمع وأطلب/.test(txt(c))){
        if(!started){c.style.display='';c.style.visibility='visible';c.style.opacity='1';}
      }
    });
    var ov=document.getElementById('live-host-photo');
    if(!ov){
      ov=document.createElement('div');
      ov.id='live-host-photo';
      var img=document.createElement('img');
      img.src='mohammed-fadi-alhaffar.jpg';
      img.alt='محمد فادي الحفار';
      img.style.cssText='width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block';
      img.onerror=function(){ov.style.display='none';};
      ov.appendChild(img);
      var cap=document.createElement('div');
      cap.textContent='محمد فادي الحفار — المضيف';
      cap.style.cssText='position:absolute;left:0;right:0;bottom:0;padding:.6rem;background:linear-gradient(transparent,rgba(0,0,0,.65));color:#fff;font-weight:900;text-align:center';
      ov.appendChild(cap);
    }
    if(ov.parentElement!==wrap)wrap.appendChild(ov);
    ov.style.cssText='position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden;background:#06281c';
    var liveVideo=false;
    panel.querySelectorAll('video').forEach(function(v){if(v.videoWidth>0&&v.style.display!=='none')liveVideo=true;});
    ov.style.display=(started||liveVideo||window.liveMode==='audio')?'none':'block';
  }
  /* مجموعة أزرار واحدة: يُخفى الزر المكرر نفسه فقط، لا حاويته أبداً */
  var seen={};
  panel.querySelectorAll('button').forEach(function(b){
    var k=buttonKey(txt(b));
    if(!k)return;
    if(seen[k]){b.style.display='none';}
    else{seen[k]=true;if(b.style.display==='none')b.style.display='';}
  });
}
document.addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('button'):null;
  if(!b)return;
  var t=txt(b);
  if(/أبدأ البث|ابدأ البث|أشاهد وأطلب|أستمع وأطلب|قبول|إدخال|ادخال/.test(t))started=true;
  if(t.indexOf('إغلاق البث')>-1)started=false;
  setTimeout(fix,300);
},true);
setInterval(fix,600);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
})();
/* 2026-12-18e: منطقة البث الفعلية — صورة المضيف في الأعلى، أزرار واحدة، بلا نصوص انتظار */
(function(){
if(window.__liveFixE)return;window.__liveFixE=1;
var scrolled=false;
function txt(e){return e?String(e.textContent||'').replace(/\s+/g,' ').trim():'';}
function region(){
 var end=null;
 document.querySelectorAll('button').forEach(function(b){if(!end&&txt(b).indexOf('إنهاء البث')>-1)end=b;});
 var stage=document.querySelector('iframe[title="المسرح"],iframe[title="البث المباشر"]');
 var el=end||stage;if(!el){document.querySelectorAll('button').forEach(function(b){if(!el&&/أبدأ البث|ابدأ البث|دعوة الأعضاء/.test(txt(b)))el=b;});}if(!el)return null;
 var n=el;
 while(n&&n!==document.body){
  var h=n.querySelector?n.querySelector('h2,h3'):null;
  if(h&&/بث مباشر|مباشر الآن/.test(txt(h)))return n;
  n=n.parentElement;
 }
 return el.closest?el.closest('section,div'):null;
}
function fix(){
 var r=region();
 if(!r){scrolled=false;return;}
 r.style.display='flex';r.style.flexDirection='column';
 var h=r.querySelector('h2,h3');
 if(h)h.style.order='-3';
 var video=r.querySelector('video');
 var on=!!(video&&video.videoWidth>0&&video.style.display!=='none');
 var ov=document.getElementById('live-host-photo-top');
 if(!ov){
  ov=document.createElement('div');ov.id='live-host-photo-top';
  var img=document.createElement('img');img.alt='محمد فادي الحفار';img.src='mohammed-fadi-alhaffar.jpg';
  img.style.cssText='width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block';
  ov.appendChild(img);
 }
 if(ov.parentElement!==r)r.insertBefore(ov,h?h.nextSibling:r.firstChild);
 ov.style.cssText='order:-2;margin:.6rem auto;width:100%;max-width:520px;aspect-ratio:4/3;border-radius:20px;overflow:hidden;background:#fff8e6;border:3px solid #c9a227';
 ov.dataset.owner='e';ov.style.display=on?'none':'block';
 if(video)video.style.order='-2';
 var seen={};
 r.querySelectorAll('button').forEach(function(b){
  var k=txt(b);
  if(!k||/قبول|رفض|حذف/.test(k))return;
  if(seen[k])b.style.display='none';else seen[k]=true;
 });
 r.querySelectorAll('div,p,span,button').forEach(function(el){
  var t=txt(el);
  if(el.children.length===0&&(t.indexOf('لا طلبات بعد')===0||t.indexOf('صورتك في طريقها')>-1))el.style.display='none';
  if(el.tagName==='BUTTON'&&t.indexOf('اسمح للكاميرا')>-1){
   var p=el.parentElement;
   /* لا تُخفى أي حاوية: إخفاؤها كان يخفي المسرح كله */
   el.style.display='none';/* يبقى مخفياً كما في k، وإلا تناوب الإظهار والإخفاء كل نصف ثانية */
  }
 });
 if(!scrolled&&h){scrolled=true;setTimeout(function(){h.scrollIntoView({block:'start'});},250);}
}
setInterval(fix,500);
fix();
})();
/* 2026-12-18f: ترتيب كفيسبوك وإصلاح الوميض — كتابة وبث أولاً، المنشورات أسفل */
(function(){
if(window.__sahatiLayoutF)return;window.__sahatiLayoutF=1;
var st=document.createElement('style');
st.textContent='main{display:flex;flex-direction:column}main>*{animation:none!important;transition:none!important}img{backface-visibility:hidden}';
document.head.appendChild(st);
function txt(e){return e?String(e.textContent||'').replace(/\s+/g,' ').trim():'';}
function childOf(main,el){var n=el;while(n&&n.parentElement!==main)n=n.parentElement;return n;}
function layout(){
 var main=document.querySelector('main');if(!main)return false;
 var orders=[[/انشر منشور/,1],[/البث المباشر والترحيب|بث مباشر مرئي/,2],[/منشورات الأعضاء/,3],[/^الأعضاء$/,4],[/دعواتي وبطاقات الدعوة/,5]];
 var found=0;
 main.querySelectorAll('h1,h2,h3').forEach(function(h){
  var t=txt(h);
  if(t==='ساحة الحوار'){var c0=childOf(main,h);if(c0)c0.style.order='0';return;}
  orders.forEach(function(pair){
   if(pair[0].test(t)){var c=childOf(main,h);if(c){c.style.order=String(pair[1]);found++;}}
  });
 });
 document.querySelectorAll('button').forEach(function(b){
  var t=txt(b);
  if(t.indexOf('أرفق صورة')>-1||t.indexOf('أرفق فيديو')>-1){
   b.style.flex='1 1 45%';b.style.minHeight='52px';b.style.fontSize='1.05rem';
   if(b.parentElement){b.parentElement.style.display='flex';b.parentElement.style.flexWrap='wrap';b.parentElement.style.gap='.5rem';}
  }
 });
 return found>=3;
}
if(!layout()){
 var tries=0;
 var iv=setInterval(function(){tries++;if(layout()||tries>20)clearInterval(iv);},300);
}
})();
/* 2026-12-18g: الكتابة والبث في الأعلى فعلاً، المنشورات أسفل، بلا وميض */
(function(){
if(window.__sahatiLayoutG)return;window.__sahatiLayoutG=1;
function move(){
 var main=document.querySelector('main.sahati')||document.querySelector('main');
 if(!main)return false;
 var actions=main.querySelector('.actions');
 var write=document.getElementById('write-panel');
 var live=document.getElementById('live-panel');
 if(!actions||!write)return false;
 var anchor=main.querySelector('.lead')||main.querySelector('h1');
 var ref=anchor?anchor.nextSibling:main.firstChild;
 [actions,write,live].forEach(function(el){if(el)main.insertBefore(el,ref);});
 write.classList.add('open');
 return true;
}
if(!move()){
 var tries=0;
 var iv=setInterval(function(){tries++;if(move()||tries>20)clearInterval(iv);},300);
}
})();
/* 2026-12-18h: نقل صحيح داخل section.sahati */
(function(){
if(window.__sahatiLayoutH)return;window.__sahatiLayoutH=1;
function move(){
 var sec=document.querySelector('section.sahati')||document.querySelector('main');
 if(!sec)return false;
 var actions=document.querySelector('.actions');
 var write=document.getElementById('write-panel');
 var live=document.getElementById('live-panel');
 if(!write)return false;
 var anchor=sec.querySelector('.lead')||sec.querySelector('h1');
 var ref=anchor?anchor.nextSibling:sec.firstChild;
 [actions,write,live].forEach(function(el){if(el)sec.insertBefore(el,ref);});
 write.classList.add('open');
 return true;
}
if(!move()){
 var tries=0;
 var iv=setInterval(function(){tries++;if(move()||tries>20)clearInterval(iv);},300);
}
})();

/* 2026-12-18i: صورة المضيف أعلى لوحة البث قبل البدء، المسرح ظاهر، أزرار واحدة */
(function(){
if(window.__liveStageTopI)return;window.__liveStageTopI=1;
function t(e){return String((e&&e.textContent)||'').replace(/\s+/g,' ').trim();}
function go(){
var p=document.getElementById('live-panel');
if(!p)return;
if(!p.classList.contains('open')&&p.style.display!=='block'&&p.style.display!=='flex')return;
p.style.display='flex';p.style.flexDirection='column';
var h=p.querySelector('h2');if(h)h.style.order='-3';
var ov=document.getElementById('live-host-photo-top');
if(!ov){
ov=document.createElement('div');ov.id='live-host-photo-top';
ov.innerHTML='<img src="mohammed-fadi-alhaffar.jpg" alt="محمد فادي الحفار" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block"><div style="position:absolute;left:0;right:0;bottom:0;padding:.6rem;background:linear-gradient(transparent,rgba(0,0,0,.65));color:#fff;font-weight:900;text-align:center">محمد فادي الحفار — المضيف</div>';
}
if(ov.dataset.owner!=='e'&&ov.parentElement!==p)p.insertBefore(ov,p.firstChild);
if(ov.dataset.owner!=='e')ov.style.cssText='order:-2;position:relative;width:100%;height:min(52vh,520px);min-height:280px;overflow:hidden;border-radius:18px;background:#06281c;margin:.5rem 0';
var live=false;
p.querySelectorAll('video').forEach(function(v){if(v.videoWidth>0)live=true;});
if(ov.dataset.owner!=='e')ov.style.display=live?'none':'block';
p.querySelectorAll('iframe').forEach(function(f){
var s=(f.getAttribute('src')||'')+' '+((f.dataset&&f.dataset.src)||'');
if(s.indexOf('scene=')>-1){
f.style.display='block';f.style.visibility='visible';f.style.opacity='1';
var w=f.parentElement;
while(w&&w!==p){if(w.style.display==='none')w.style.display='';w.style.visibility='visible';w.style.opacity='1';w=w.parentElement;}
}
});
var seen={};
p.querySelectorAll('button').forEach(function(b){
var x=t(b),k='';
if(x.indexOf('دعوة الأعضاء')>-1)k='invite';
else if(x.indexOf('صوتك واصل')>-1||x.indexOf('صوتك فقط')>-1)k='mic';
else if(x.indexOf('أبدأ البث')>-1||x.indexOf('ابدأ البث')>-1)k='start';
if(!k)return;
if(seen[k])b.style.display='none';
else{seen[k]=1;if(b.style.display==='none')b.style.display='';}
});
}
setInterval(go,600);go();
})();
/* 2026-12-18j: الكتابة والبث قبل بطاقة العضو والأعضاء، المنشورات أسفل */
(function(){
if(window.__sahatiLayoutJ)return;window.__sahatiLayoutJ=1;
function txt(e){return e?String(e.textContent||'').replace(/\s+/g,' ').trim():'';}
function move(){
 var write=document.getElementById('write-panel');
 var live=document.getElementById('live-panel');
 var actions=document.querySelector('.actions');
 if(!write)return false;
 var card=null;
 document.querySelectorAll('button').forEach(function(b){
  if(!card&&txt(b).indexOf('غيّر صورتك')>-1){
   var n=b;
   while(n.parentElement&&n.parentElement!==document.body&&txt(n.parentElement).indexOf('منشورات الأعضاء')===-1)n=n.parentElement;
   card=n;
  }
 });
 if(!card||!card.parentElement)return false;
 var parent=card.parentElement;
 [actions,write,live].forEach(function(el){if(el)parent.insertBefore(el,card);});
 write.classList.add('open');
 return true;
}
if(!move()){
 var tries=0;
 var iv=setInterval(function(){tries++;if(move()||tries>25)clearInterval(iv);},300);
}
})();
/* 2026-12-18k: بلا غطاء أسود ولا نص انتظار بعد بدء البث */
(function(){
if(window.__liveFixK)return;window.__liveFixK=1;
function txt(e){return e?String(e.textContent||'').replace(/\s+/g,' ').trim():'';}
function go(){
 document.querySelectorAll('button').forEach(function(b){
  if(txt(b).indexOf('اسمح للكاميرا')>-1){
   var p=b.parentElement;
   while(p&&p!==document.body&&p.children.length<4&&txt(p).indexOf('دعوة الأعضاء')===-1)p=p.parentElement;
   b.style.display='none';/* الزر وحده لا حاويته: إخفاء الحاوية كان يخفي المسرح ويومض مع إظهاره دورياً */
  }
 });
 document.querySelectorAll('div,p,span').forEach(function(el){
  if(el.children.length===0&&(txt(el).indexOf('صورتك في طريقها')>-1||txt(el).indexOf('لا طلبات بعد')===0))el.style.display='none';
 });
}
setInterval(go,600);go();
})();
/* 2026-12-18l: تثبيت التخطيط ومنع الاهتزاز والتكبير والتصغير */
(function(){
if(window.__sahatiStableL)return;window.__sahatiStableL=1;
var st=document.createElement('style');
st.id='sahati-stable-l';
st.textContent=[
'html{scrollbar-gutter:stable;overflow-y:scroll;overflow-x:hidden}',
'body{overflow-x:hidden;width:100%}',
'*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}',
'img,video,iframe{max-width:100%}',
'#live-host-photo-top{height:340px!important;max-height:340px!important;aspect-ratio:auto!important;width:100%!important}',
'#live-panel iframe[title="المسرح"]{height:340px!important;max-height:340px!important}',
'article img{width:100%;aspect-ratio:16/10;object-fit:cover;height:auto}',
'.member img{width:96px;height:96px;object-fit:cover}',
'#members{min-height:220px;contain:layout style}',
'#posts{contain:layout style}',
'textarea{resize:none}',
'.panel{contain:layout style}'
].join('');
document.head.appendChild(st);
})();
/* 2026-12-18m: ارتفاع ثابت للمسرح بلا vh حتى لا يكبر ويصغر مع شريط عنوان الجوال */
(function(){
if(window.__sahatiStableM)return;window.__sahatiStableM=1;
var st=document.createElement('style');
st.textContent='#live-panel>div{height:auto!important;min-height:0!important;max-height:none!important}#live-host-photo,#live-host-photo-top{height:340px!important;min-height:340px!important;max-height:340px!important}';
document.head.appendChild(st);
})();
/* 2026-12-18n: لا شاشة سوداء أبداً — صورة المضيف حتى تعمل الكاميرا أو يدخل ضيف */
(function(){
if(window.__liveFixN)return;window.__liveFixN=1;
var st=document.createElement('style');
st.textContent=[
'iframe[title="المسرح"],iframe[title="البث المباشر"]{opacity:0!important;position:absolute!important;left:-9999px!important;top:0!important;width:320px!important;height:240px!important;pointer-events:none!important}',
'html.guest-on iframe[title="المسرح"]{opacity:1!important;position:static!important;width:100%!important;height:340px!important;pointer-events:auto!important}',
'#live-host-photo-top,#live-host-photo{display:block!important;height:340px!important;min-height:340px!important;max-height:340px!important;width:100%!important;background:#fff8e6!important}',
'html.cam-on #live-host-photo-top,html.cam-on #live-host-photo{display:none!important}'
].join('');
document.head.appendChild(st);
document.addEventListener('click',function(e){
 var b=e.target.closest?e.target.closest('button'):null;
 if(b&&/قبول|إدخال|ادخال/.test(b.textContent||''))document.documentElement.classList.add('guest-on');
},true);
setInterval(function(){
 var on=false;
 document.querySelectorAll('video').forEach(function(v){if(v.videoWidth>0&&v.style.display!=='none')on=true;});
 document.documentElement.classList.toggle('cam-on',on);
},700);
})();
/* 2026-12-18o: خلفية كريمية بلا منطقة داكنة وصورة واحدة في الأعلى */
(function(){
if(window.__liveFixO)return;window.__liveFixO=1;
var st=document.createElement('style');
st.textContent='#live-panel,#live-panel>div{background:#fff8e6!important}#live-host-photo{display:none!important}';
document.head.appendChild(st);
})();
