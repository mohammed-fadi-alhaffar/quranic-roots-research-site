/* live265-readable-register: صديقة محمد لم تجد أين تسجّل اسمها،
   فزر واضح كبير قرب أعلى الرئيسية وصفحات الأعضاء للزائر فقط،
   يصل مباشرة لنموذج الانضمام الحالي دون تغيير أي خطوة فيه.
   من عنده هوية عضو لا يرى الزر. */
(function(){'use strict';if(window.__live265reg)return;window.__live265reg=true;
function ls265(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
if(ls265('sahatiMemberId')||(ls265('sahatiName')&&ls265('sahatiName')!=='اكتب اسمك'))return;
var L265={
ar:'✍️ سجّل اسمك / الانضمام إلى الموقع',
en:'✍️ Register your name / Join the site',
it:'✍️ Registra il tuo nome / Unisciti al sito',
ru:'✍️ Зарегистрируйте имя / Присоединиться к сайту',
he:'✍️ רשמו את שמכם / הצטרפו לאתר',
de:'✍️ Namen eintragen / Der Website beitreten',
fr:'✍️ Inscrivez votre nom / Rejoindre le site',
uk:'✍️ Зареєструйте ім’я / Приєднатися до сайту'};
function lang265(){var L='ar';try{L=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||document.documentElement.lang||'ar';}catch(e){}L=String(L).slice(0,2).toLowerCase();return L265[L]?L:'ar';}
function ensure265(){
  if(document.getElementById('live265-register')||!document.body)return;
  var lang=lang265();
  var onArena=/arena\.html$/.test(location.pathname);
  var wrap=document.createElement('div');wrap.id='live265-register-wrap';
  wrap.setAttribute('style','text-align:center;margin:14px auto 6px;padding:0 12px;box-sizing:border-box');
  var a=document.createElement('a');a.id='live265-register';
  a.href=onArena?'#join265':('arena.html'+(lang!=='ar'?'?lang='+lang:'')+'#join265');
  a.textContent=L265[lang];
  a.setAttribute('style','display:block;max-width:540px;margin:0 auto;padding:16px 22px;border-radius:999px;border:3px solid #c9a227;background:#14532d;color:#fff8e7;font-size:1.3rem;font-weight:900;line-height:1.5;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.3);-webkit-tap-highlight-color:transparent');
  wrap.appendChild(a);
  var main=document.querySelector('main');
  if(main&&main.firstChild)main.insertBefore(wrap,main.firstChild);
  else if(main)main.appendChild(wrap);
  else document.body.insertBefore(wrap,document.body.firstChild);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ensure265);else ensure265();
setInterval(ensure265,1500);
})();
