/* ساحتي: زر الصورة + صفحتي يفتح قائمة الأقسام، وكل قسم في عرض مستقل */
(function(){
'use strict';
var VIEWS=[
 {id:'profile',label:'صفحتي',icon:'👤',els:['profile-head']},
 {id:'members',label:'الأعضاء',icon:'👥',els:['members-area']},
 {id:'live',label:'البث المباشر',icon:'🎙️',els:['sahati-live','live-panel','live-room']},
 {id:'write',label:'انشر منشوراً',icon:'✍️',els:['composer','write-panel']},
 {id:'posts',label:'منشوراتي',icon:'📝',els:['my-posts']},
 {id:'invites',label:'دعواتي',icon:'✉️',els:['invite-box','invitations','invite-panel','invitation-cards']},
 {id:'identity',label:'هويتي',icon:'🪪',els:['identity-panel','session-panel']}
];
function $(id){return document.getElementById(id);}
function ownPhoto(){try{var p=localStorage.getItem('sahatiPhoto')||'';if(p)return p;}catch(e){}var img=document.querySelector('#profile-head img');return img?img.src:'';}
function ownName(){try{return localStorage.getItem('sahatiName')||localStorage.getItem('arenaName')||'';}catch(e){return '';}}
function init(){
 var sahatiRoot=document.querySelector('.sahati');var root=document.querySelector('main')||sahatiRoot;if(!root)root=document.body;var oldBtn=$('sahati-menu-btn');if(oldBtn&&oldBtn.parentNode)oldBtn.parentNode.removeChild(oldBtn);document.body.setAttribute('data-sahati-menu','init');
 var style=document.createElement('style');
 style.textContent='.sahati-menu-wrap{position:static;width:min(420px,92vw);margin:12px auto}.sahati-menu-btn{display:flex;align-items:center;gap:12px;width:100%;padding:10px 14px;border:0;border-radius:999px;background:linear-gradient(135deg,#14532d,#22c55e);color:#fff;font:inherit;font-weight:900;font-size:1.15rem;cursor:pointer;box-shadow:0 8px 24px rgba(20,83,45,.35)}.sahati-menu-btn img{width:52px;height:52px;border-radius:50%;object-fit:cover;border:3px solid #fff;background:#dcfce7}.sahati-menu-btn .sahati-menu-face{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;border:3px solid #fff;background:#dcfce7;font-size:1.6rem}.sahati-menu-btn small{display:block;font-size:.8rem;font-weight:700;opacity:.9}.sahati-menu-btn .chev{margin-inline-start:auto;font-size:1.3rem}.sahati-menu{display:none;margin-top:8px;background:#fff;border:1px solid #bbf7d0;border-radius:20px;padding:8px;box-shadow:0 18px 40px rgba(0,0,0,.18)}.sahati-menu.open{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sahati-menu button{padding:14px 10px;border:1px solid #dcfce7;border-radius:16px;background:#f0fdf4;font:inherit;font-weight:900;color:#14532d;cursor:pointer}.sahati-menu button.active{background:#14532d;color:#fff}.sahati-view-hidden{display:none!important}';
 document.head.appendChild(style);
 var wrap=document.createElement('div');wrap.className='sahati-menu-wrap';
 var btn=document.createElement('button');btn.type='button';btn.id='sahati-menu-btn';btn.className='sahati-menu-btn';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-haspopup','true');
 var menu=document.createElement('div');menu.className='sahati-menu';menu.id='sahati-menu';menu.setAttribute('role','menu');
 function renderBtn(){
  var photo=ownPhoto(),name=ownName();
  btn.innerHTML=(photo?'<img alt="" src="'+photo.replace(/"/g,'')+'">':'<span class="sahati-menu-face">👤</span>')+'<span>القائمة'+(name?'<small>'+name.replace(/</g,'&lt;')+'</small>':'')+'</span><span class="chev">▾</span>';
 }
 renderBtn();setInterval(renderBtn,3000);
 var current='profile';function show(id,push,quiet){current=id;[root,sahatiRoot].forEach(function(r){if(r)Array.prototype.forEach.call(r.children,function(ch){ch.classList.add('sahati-view-hidden');});});var wn=wrap;while(wn&&wn!==root){wn.classList.remove('sahati-view-hidden');wn=wn.parentElement;}
  var liveRoom=$('live-room');var liveActive=!!(liveRoom&&liveRoom.querySelector('iframe'));VIEWS.forEach(function(v){if(v.id!==id&&!(liveActive&&v.id==='live'))return;v.els.forEach(function(eid){var el=$(eid);if(!el)return;var n=el;while(n&&n!==document.body){var p=n.parentElement;if(p){Array.prototype.forEach.call(p.children,function(sib){if(sib!==n&&sib!==wrap&&!sib.contains(wrap)&&!/^(HEADER|NAV|FOOTER|SCRIPT|STYLE)$/.test(sib.tagName)&&!/banner|toast|presence|connected/i.test((sib.id||'')+' '+(sib.className||'')))sib.classList.add('sahati-view-hidden');});}n=p;}});});
  VIEWS.forEach(function(v){
   var on=v.id===id||(liveActive&&v.id==='live');
   v.els.forEach(function(eid){var el=$(eid);if(!el)return;el.classList.toggle('sahati-view-hidden',!on);if(on)el.style.removeProperty('display');else el.style.setProperty('display','none','important');if(on){var n=el;while(n&&n!==root){n.classList.remove('sahati-view-hidden');n=n.parentElement;}}});
  });
  Array.prototype.forEach.call(menu.children,function(b){b.classList.toggle('active',b.getAttribute('data-view')===id);});
  var sect='profile';Array.prototype.forEach.call((sahatiRoot||root).children,function(ch){if(ch===wrap||ch.contains(wrap))return;VIEWS.forEach(function(v){if(ch.id&&v.els.indexOf(ch.id)>=0)sect=v.id;});var t=(ch.textContent||'').trim().slice(0,60);if(/^H[23]$/.test(ch.tagName)){if(/البث المباشر/.test(t))sect='live';else if(/بطاقات الدعوة/.test(t))sect='invites';else if(/منشورات/.test(t))sect='posts';else if(/الأعضاء/.test(t))sect='members';else if(/انشر|اكتب منشور/.test(t))sect='write';else if(/هوية|جلسة/.test(t))sect='identity';}var on2=sect===id||(liveActive&&sect==='live');ch.classList.toggle('sahati-view-hidden',!on2);if(on2)ch.style.removeProperty('display');else ch.style.setProperty('display','none','important');});var curEls=[];VIEWS.forEach(function(v){if(v.id===id)v.els.forEach(function(eid){var e=$(eid);if(e)curEls.push(e);});});Array.prototype.forEach.call(document.querySelectorAll('body section,body article,body div'),function(sec){if(sec===wrap||sec.contains(wrap)||sec.closest('header,nav,footer'))return;if(curEls.some(function(e){return sec!==e&&sec.contains(e);}))return;var h=sec.querySelector('h1,h2,h3');var t=h?h.textContent:'';var cls=/البث المباشر|ادخل البث/.test(t)?'live':/بطاقات الدعوة|دعواتي/.test(t)?'invites':/منشورات/.test(t)?'posts':/الأعضاء/.test(t)?'members':null;if(cls&&cls!==id&&!(liveActive&&cls==='live'))sec.classList.add('sahati-view-hidden');sec.style.setProperty('display','none','important');else if(cls===id){sec.classList.remove('sahati-view-hidden');sec.style.removeProperty('display');};});menu.classList.remove('open');btn.setAttribute('aria-expanded','false');
  if(push!==false){try{history.replaceState(null,'','#view-'+id);}catch(e){}}
  if(!quiet)wrap.scrollIntoView({block:'start'});
 }
 VIEWS.forEach(function(v){
  var b=document.createElement('button');b.type='button';b.setAttribute('data-view',v.id);b.setAttribute('role','menuitem');
  b.textContent=v.icon+' '+v.label;
  b.addEventListener('click',function(){show(v.id);});
  menu.appendChild(b);
 });
 btn.addEventListener('click',function(){
  var open=menu.classList.toggle('open');
  btn.setAttribute('aria-expanded',open?'true':'false');
 });
 document.addEventListener('click',function(e){if(!wrap.contains(e.target)){var id=current;var liveActive=false;var sect='profile';Array.prototype.forEach.call((sahatiRoot||root).children,function(ch){if(ch===wrap||ch.contains(wrap))return;VIEWS.forEach(function(v){if(ch.id&&v.els.indexOf(ch.id)>=0)sect=v.id;});var t=(ch.textContent||'').trim().slice(0,60);if(/^H[23]$/.test(ch.tagName)){if(/البث المباشر/.test(t))sect='live';else if(/بطاقات الدعوة/.test(t))sect='invites';else if(/منشورات/.test(t))sect='posts';else if(/الأعضاء/.test(t))sect='members';else if(/انشر|اكتب منشور/.test(t))sect='write';else if(/هوية|جلسة/.test(t))sect='identity';}var on2=sect===id||(liveActive&&sect==='live');ch.classList.toggle('sahati-view-hidden',!on2);if(on2)ch.style.removeProperty('display');else ch.style.setProperty('display','none','important');});var curEls=[];VIEWS.forEach(function(v){if(v.id===id)v.els.forEach(function(eid){var e=$(eid);if(e)curEls.push(e);});});Array.prototype.forEach.call(document.querySelectorAll('body section,body article,body div'),function(sec){if(sec===wrap||sec.contains(wrap)||sec.closest('header,nav,footer'))return;if(curEls.some(function(e){return sec!==e&&sec.contains(e);}))return;var h=sec.querySelector('h1,h2,h3');var t=h?h.textContent:'';var cls=/البث المباشر|ادخل البث/.test(t)?'live':/بطاقات الدعوة|دعواتي/.test(t)?'invites':/منشورات/.test(t)?'posts':/الأعضاء/.test(t)?'members':null;if(cls&&cls!==id&&!(liveActive&&cls==='live'))sec.classList.add('sahati-view-hidden');sec.style.setProperty('display','none','important');else if(cls===id){sec.classList.remove('sahati-view-hidden');sec.style.removeProperty('display');};});menu.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
 wrap.appendChild(btn);wrap.appendChild(menu);
 (sahatiRoot||root).insertBefore(wrap,(sahatiRoot||root).firstChild);
 window.SahatiMenu={show:show};
 var start=(location.hash||'').replace('#view-','');
 var valid=VIEWS.some(function(v){return v.id===start;});
 show(valid?start:'profile',false);setInterval(function(){sahatiRoot=document.querySelector('.sahati')||sahatiRoot;root=document.querySelector('main')||root;if(!document.contains(wrap)&&(sahatiRoot||root)){(sahatiRoot||root).insertBefore(wrap,(sahatiRoot||root).firstChild);}if(!menu.classList.contains('open'))show(current,false,true);},1000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
