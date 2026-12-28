/* live262-member-recovery: محمد 28 كانون الأول 10:37 CET —
   افترضي الأسوأ وتصرفي على أساسه: بعد نقل الموقع للدومين
   الجديد قد تضيع هوية العضو المحفوظة بهاتفه على العنوان
   القديم (localStorage مربوط بالعنوان)، فيصل عضو مسجل
   كأنه غريب. الحل: زر واضح «أنا عضو مسجل» يظهر فقط لمن
   لا هوية عنده، يفتح قائمة الأعضاء المعتمدين بصورهم
   وأسمائهم، وكبسة على اسمه ترجع هويته كما كانت
   (sahatiMemberId وsahatiName وarenaName وarenaMember
   والصورة إن وجدت) وتعيد تحميل الصفحة داخل صفحته وبثه.
   نفس مستوى الثقة الحالي بلا كلمة سر جديدة. الزائر يقدر
   يسكّر ويتصفح، ومن عنده هوية لا يرى الزر أبداً. */
(function(){'use strict';if(window.__live262)return;window.__live262=true;
function ls262(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
/* live268-name-heal: اسم رقمي/فارغ (1) مع معرّف عضو — يُشفى
   من members-feed بالمعرّف لكل الأعضاء، ثم إعادة تحميل مرة */
var slug268=ls262('sahatiMemberId'),name268=ls262('sahatiName');
if(slug268&&(!name268||/^\d+$/.test(name268.trim())||name268.trim()==='اكتب اسمك')){
  fetch('members-feed.json?v=20261228live287').then(function(r){return r.json();}).then(function(d){
    var m=(d.members||[]).filter(function(x){return x.slug===slug268;})[0];if(!m||!m.name)return;
    try{localStorage.setItem('sahatiName',m.name);localStorage.setItem('arenaName',m.name);
    localStorage.setItem('sahatiMemberName',m.name);if(m.photo)localStorage.setItem('sahatiPhoto',m.photo);
    if(sessionStorage.getItem('heal268')!==slug268){sessionStorage.setItem('heal268',slug268);location.reload();}}catch(e){}
  }).catch(function(){});
  return;
}
if(ls262('sahatiMemberId')||(ls262('sahatiName')&&ls262('sahatiName')!=='اكتب اسمك'))return; /* عنده هوية حقيقية: لا تدخل (arenaMember تُكتب لأي زائر فلا تصلح دليلاً) */
var L262={
ar:['أنا عضو مسجل','اختر اسمك لتدخل كما كنت','إغلاق','أتصفح كزائر'],
en:['I am a registered member','Choose your name to enter as yourself','Close','Browse as a visitor'],
it:['Sono un membro registrato','Scegli il tuo nome per entrare come prima','Chiudi','Naviga come visitatore'],
ru:['Я зарегистрированный участник','Выберите своё имя, чтобы войти как раньше','Закрыть','Смотреть как гость'],
he:['אני חבר רשום','בחר את שמך כדי להיכנס כמקודם','סגור','לגלוש כמבקר'],
de:['Ich bin registriertes Mitglied','Wähle deinen Namen, um wie bisher einzutreten','Schließen','Als Besucher ansehen'],
fr:['Je suis membre inscrit','Choisissez votre nom pour entrer comme avant','Fermer','Naviguer comme visiteur'],
uk:['Я зареєстрований учасник','Оберіть своє ім’я, щоб увійти як раніше','Закрити','Переглядати як гість']};
function lang262(){var L='ar';try{L=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||document.documentElement.lang||'ar';}catch(e){}L=String(L).slice(0,2).toLowerCase();return L262[L]?L:'ar';}
var css=document.createElement('style');css.id='live262-style';
css.textContent='#live262-btn{position:static;display:block;margin:14px auto;max-width:540px;width:calc(100% - 24px);box-sizing:border-box;background:#14532d;color:#fff;border:2px solid #e8c766;border-radius:999px;padding:12px 20px;font-size:1.05rem;font-weight:900;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35);-webkit-tap-highlight-color:transparent}'+
'#live262-box{position:fixed;inset:0;z-index:99999;background:rgba(6,40,28,.92);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}'+
'#live262-card{background:#fdf8ec;color:#14532d;border-radius:20px;max-width:430px;width:100%;max-height:88vh;overflow:auto;padding:20px;box-sizing:border-box;text-align:center}'+
'#live262-card h2{margin:0 0 14px;font-size:1.3rem}'+
'.live262-m{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;background:#fff;border:2px solid #1e6b4a;border-radius:16px;padding:10px 14px;margin:0 0 10px;font-size:1.2rem;font-weight:800;color:#14532d;cursor:pointer;text-align:start}'+
'.live262-m img,.live262-ini{width:56px;height:56px;border-radius:50%;object-fit:cover;flex:0 0 56px}'+
'.live262-ini{background:#1e6b4a;color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:900}'+
'#live262-close{background:none;border:none;color:#14532d;font-size:1.05rem;font-weight:800;text-decoration:underline;cursor:pointer;padding:10px}';
(document.head||document.documentElement).appendChild(css);
function restore262(m){
  try{
    localStorage.setItem('sahatiMemberId',m.slug);
    localStorage.setItem('sahatiName',m.name);
    localStorage.setItem('arenaName',m.name);
    localStorage.setItem('sahatiMemberName',m.name);
    localStorage.setItem('arenaMember','1');
    localStorage.setItem('sahatiMember','1');
    if(m.photo)localStorage.setItem('sahatiPhoto',m.photo);
    if(m.bio)localStorage.setItem('sahatiBio',m.bio);
  }catch(e){}
  location.reload();
}
function open262(){
  var t=L262[lang262()];
  var box=document.createElement('div');box.id='live262-box';
  box.innerHTML='<div id="live262-card"><h2></h2><div id="live262-list"></div><button type="button" id="live262-close"></button></div>';
  box.querySelector('h2').textContent=t[1];
  var close=box.querySelector('#live262-close');close.textContent=t[3];
  close.addEventListener('click',function(){box.remove();});
  box.addEventListener('click',function(ev){if(ev.target===box)box.remove();});
  document.body.appendChild(box);
  fetch('members-feed.json?v=20261228live287').then(function(r){return r.json();}).then(function(d){
    var list=box.querySelector('#live262-list');if(!list)return;
    (d.members||[]).forEach(function(m){
      var b=document.createElement('button');b.type='button';b.className='live262-m';b.dataset.slug=m.slug;
      if(m.photo){var im=document.createElement('img');im.src=m.photo;im.alt='';b.appendChild(im);}
      else{var ini=document.createElement('span');ini.className='live262-ini';ini.textContent=m.initials||(m.name||'؟').slice(0,1);b.appendChild(ini);}
      var sp=document.createElement('span');sp.textContent=m.name;b.appendChild(sp);
      b.addEventListener('click',function(){restore262(m);});
      list.appendChild(b);
    });
  }).catch(function(){});
}
function ensure262(){
  if(document.getElementById('live262-btn')||!document.body)return;
  var b=document.createElement('button');b.type='button';b.id='live262-btn';
  b.textContent='👤 '+L262[lang262()][0];
  b.addEventListener('click',open262);
  /* live265-readable-register: داخل الصفحة قرب الأعلى، لا ثابتاً فوق الفوتر */
  var main262=document.querySelector('main');
  if(main262&&main262.firstChild)main262.insertBefore(b,main262.firstChild);
  else if(main262)main262.appendChild(b);
  else document.body.insertBefore(b,document.body.firstChild);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ensure262);else ensure262();
setInterval(ensure262,1500);
})();
