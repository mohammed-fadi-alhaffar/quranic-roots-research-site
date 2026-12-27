/* live243-actions-fit-translate-no-shake: محمد 27 كانون الأول
   09:26-09:28 CET صفحة Deniz بالإنجليزية: الأيقونات طالعة لبرا
   لأن member.html ما كانت تحمّل install.js فلا تصلها الترجمة
   ولا تنسيق الأيقونة فوق الكلمة أصلاً، ومقالها بقي عربياً بعد
   دقيقة. الآن translate229 تُحمَّل مباشرة بصفحة العضو والساحة،
   والمقاطع أقصر (180) بمهلة واحتياطي وتوازٍ فتصل خلال ثوانٍ،
   ولا مسح دوري يعيد الكتابة فيهزّ الصفحة.
   live229-article-translate live229-icon-above-label
   ترجمة المقالات والمنشورات ونبذ الأعضاء للغة القارئ (طلب محمد
   27 كانون الأول 2026، 02:42 و03:08 CET). الوحيد الذي لا يُترجم
   القرآن: لا تُمسّ عقد [data-quran]/.verse/.ayah/.quran-text ولا
   المصحف والبحث. آيات داخل نص مقال لا تتميّز تلقائياً عن كلام
   الكاتب. الترجمة آلية من MyMemory (مجانية بلا مفتاح) ولا يُرسل
   إلا نص المقال/النبذة المنشور أصلاً، وتُحفظ على جهاز القارئ.
   الأزرار الثلاثة: الأيقونة فوق الكلمة ضمن حدود مربعها (03:06). */
(function(){
"use strict";
if(window.__translate229)return;window.__translate229=true;
var LANGS=["ar","en","it","ru","he","de","fr","uk"]; /* live253-ukrainian */
var NOTE={en:"Translation did not arrive — original shown.",it:"Traduzione non arrivata — mostrato l'originale.",ru:"Перевод не пришёл — показан оригинал.",he:"התרגום לא הגיע — מוצג המקור.",de:"Übersetzung kam nicht an — Original wird gezeigt.",fr:"Traduction non reçue — original affiché.",uk:"Переклад не надійшов — показано оригінал."};
function pickLang(){
  try{
    var q=new URLSearchParams(location.search).get("lang");
    if(q&&LANGS.indexOf(q)>=0)return q;
    var saved=localStorage.getItem("lang");
    if(saved&&LANGS.indexOf(saved)>=0)return saved;
  }catch(e){}
  return "ar";
}
var st=document.createElement("style");
st.textContent=
".live224-actions{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;max-width:560px!important;margin:.9rem auto 0!important;width:100%!important;box-sizing:border-box!important}"+
".live224-actions>*{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;white-space:normal!important;overflow:hidden!important;box-sizing:border-box!important;min-height:64px!important;width:100%!important;min-width:0!important;max-width:100%!important;margin:0!important;padding:.55rem .15rem!important;text-align:center!important}"+
".tr229-ic{display:block;line-height:1;font-size:1.35rem}"+
".tr229-lb{display:block;max-width:100%;line-height:1.2;font-size:clamp(.72rem,3vw,.88rem);overflow-wrap:anywhere;word-break:break-word;text-align:center}"+
".tr229-note{display:block;margin-top:.35rem;font-size:.8rem;font-weight:700;color:#8a6d1a}";
(document.head||document.documentElement).appendChild(st);

/* ---- الأيقونة فوق الكلمة ---- */
function stackButtons(){
  document.querySelectorAll(".live224-actions>*").forEach(function(b){
    if(b.querySelector(".tr229-ic"))return;
    var t=(b.textContent||"").trim();
    var m=t.match(/^([\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D]+)\s*(.+)$/u);
    if(!m)return;
    b.textContent="";
    var ic=document.createElement("span");ic.className="tr229-ic";ic.setAttribute("aria-hidden","true");ic.textContent=m[1];
    var lb=document.createElement("span");lb.className="tr229-lb";lb.textContent=m[2];
    b.appendChild(ic);b.appendChild(lb);
  });
}

/* ---- الترجمة ---- */
var originals=new WeakMap(); /* el -> {html,lang} */
var cache={};
try{cache=JSON.parse(localStorage.getItem("tr229cache")||"{}")||{};}catch(e){cache={};}
function saveCache(){
  try{
    var keys=Object.keys(cache);
    if(keys.length>400){keys.slice(0,keys.length-400).forEach(function(k){delete cache[k];});}
    localStorage.setItem("tr229cache",JSON.stringify(cache));
  }catch(e){}
}
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36);}
function hasArabic(s){return /[\u0621-\u064A]/.test(s||"");}
function chunks(text){
  var out=[],rest=String(text);
  while(rest.length>180){
    var cut=Math.max(rest.lastIndexOf(". ",180),rest.lastIndexOf("؟ ",180),rest.lastIndexOf("! ",180));
    if(cut<70)cut=rest.lastIndexOf(" ",180);
    if(cut<70)cut=180;
    out.push(rest.slice(0,cut+1));rest=rest.slice(cut+1);
  }
  if(rest)out.push(rest);
  return out;
}
var inflight243={};
function fetchT243(url,ms){
  var ctl=("AbortController" in window)?new AbortController():null;
  var to=ctl?setTimeout(function(){try{ctl.abort();}catch(e){}},ms||7000):null;
  return fetch(url,ctl?{signal:ctl.signal}:undefined).then(function(r){
    if(to)clearTimeout(to);return r;
  },function(e){if(to)clearTimeout(to);throw e;});
}
function fetchChunk(text,lang){
  var key=lang+"|"+hash(text)+"|"+text.length;
  if(cache[key])return Promise.resolve(cache[key]);
  if(inflight243[key])return inflight243[key];
  var url="https://api.mymemory.translated.net/get?q="+encodeURIComponent(text)+
          "&langpair="+encodeURIComponent("ar|"+lang);
  var job=fetchT243(url,7000).then(function(r){
    if(!r.ok)throw new Error("http "+r.status);
    return r.json();
  }).then(function(j){
    var t=j&&j.responseData&&j.responseData.translatedText;
    if(!t||/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID|NO QUERY SPECIFIED/i.test(t)||t.trim()===text.trim())
      throw new Error("service");
    cache[key]=t;saveCache();
    return t;
  }).catch(function(){
    /* live235-article-link-lang + live243: حصة MyMemory قد تنفد
       (429) أو تتأخر، فيبقى المقال عربياً؛ مترجم احتياطي مجاني
       بمهلة حتى يصل المقال بلغة القارئ خلال ثوانٍ */
    var gu="https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl="+
      encodeURIComponent(lang)+"&dt=t&q="+encodeURIComponent(text);
    return fetchT243(gu,7000).then(function(r){
      if(!r.ok)throw new Error("http "+r.status);
      return r.json();
    }).then(function(j){
      var t=(j&&j[0]||[]).map(function(x){return x&&x[0]||"";}).join("");
      if(!t||t.trim()===text.trim())throw new Error("service");
      cache[key]=t;saveCache();
      return t;
    });
  });
  inflight243[key]=job;
  job.then(function(){delete inflight243[key];},function(){delete inflight243[key];});
  return job;
}
function translateText(text,lang){
  var parts=chunks(text);
  return Promise.all(parts.map(function(p){
    return hasArabic(p)?fetchChunk(p,lang):Promise.resolve(p);
  })).then(function(out){return out.join("");});
}
function targets(){
  var sel=[
    "#live201-articles article[data-aid202] h3",
    "#live201-articles article[data-aid202] > p",
    ".post-card .post-text",
    "#profile-head .small-note",
    ".profile-bio",
    "article.post .body h2",
    "article.post .body p",
    ".lc241-text" /* live241-like-comment */
  ].join(",");
  var els=Array.prototype.slice.call(document.querySelectorAll(sel));
  /* live235-article-link-lang: محمد 06:35 CET رابط واتساب نقله لصفحة
     إنجليزية لكن المنشور طالع عربي. المقال المفتوح/المقصود بالرابط
     يترجم بلغة الرابط: عنوانه ونصه. */
  var art235=null;
  try{var h235=location.hash.replace('#','');
    if(h235)art235=document.getElementById(h235);}catch(e){}
  if(!art235)art235=document.querySelector('details.article[open]');
  if(art235&&art235.classList.contains('article')){
    art235.querySelectorAll('.post-name,.post-prefix,.article-body p,.article-body li').forEach(function(el){
      if(els.indexOf(el)<0)els.push(el);
    });
  }
  return els.filter(function(el){
    return !el.closest("[data-quran],.verse,.ayah,.quran-text,textarea,[contenteditable='true']");
  });
}
function restore(el){
  var o=originals.get(el);
  if(o){el.innerHTML=o.html;o.lang="ar";el.removeAttribute("dir");}
  var n=el.parentNode&&el.parentNode.querySelector(":scope > .tr229-note");
  if(n)n.remove();
}
function noteFail(el,lang){
  if(!el.parentNode||el.parentNode.querySelector(":scope > .tr229-note"))return;
  var n=document.createElement("span");n.className="tr229-note";n.textContent=NOTE[lang]||NOTE.en;
  el.parentNode.insertBefore(n,el.nextSibling);
}
/* live235-no-translate-shake: محمد 06:20-06:21 CET الشاشة تهتز كل
   3-4 ثوانٍ بكل اللغات؛ المقال يطلع عربي أول ثانية ثم يقلب مترجماً
   فتقفز الصفحة. إعادة الرسم الدورية ترجع النص العربي، والترجمة
   كانت تنتظر الشبكة كل مرة. الآن الترجمة المحفوظة على الجهاز
   تُطبّق فوراً بنفس اللحظة بلا وميض عربي، وارتفاع العنصر يُثبّت
   فلا قفزة ولو تأخرت ترجمة جديدة. */
function cachedText235(text,lang){
  var parts=chunks(text),out=[];
  for(var i=0;i<parts.length;i++){
    if(!hasArabic(parts[i])){out.push(parts[i]);continue;}
    var key=lang+"|"+hash(parts[i])+"|"+parts[i].length;
    if(!cache[key])return null;
    out.push(cache[key]);
  }
  return out.join("");
}
function syncTranslate235(el,lang){
  var o=originals.get(el);
  if(!o){
    if(!hasArabic(el.textContent))return true;
    o={html:el.innerHTML,lang:"ar"};originals.set(el,o);
    el.setAttribute("data-tr229","1");
  }
  if(o.lang===lang&&!hasArabic(el.textContent))return true;
  if(o.lang===lang&&hasArabic(el.textContent))o.html=el.innerHTML;
  var probe=document.createElement("div");probe.innerHTML=o.html;
  var walker=document.createTreeWalker(probe,NodeFilter.SHOW_TEXT),nodes=[],n,vals=[];
  while(n=walker.nextNode()){if(hasArabic(n.nodeValue)){nodes.push(n);vals.push(cachedText235(n.nodeValue,lang));}}
  if(vals.some(function(v){return v===null;}))return false;
  nodes.forEach(function(node,i){node.nodeValue=vals[i];});
  var h235=el.getBoundingClientRect?el.getBoundingClientRect().height:0;
  el.innerHTML=probe.innerHTML;
  o.lang=lang;el.setAttribute("dir",lang==="he"?"rtl":"ltr");
  if(h235>0)el.style.minHeight=Math.max(h235,el.getBoundingClientRect().height)+"px";
  return true;
}
function translateEl(el,lang){
  if(syncTranslate235(el,lang))return Promise.resolve();
  var o=originals.get(el);
  if(!o){
    if(!hasArabic(el.textContent))return Promise.resolve(); /* مترجم أصلاً (نبذة محمد الثابتة) */
    o={html:el.innerHTML,lang:"ar"};originals.set(el,o);
    el.setAttribute("data-tr229","1");
  }
  if(o.lang===lang&&!hasArabic(el.textContent))return Promise.resolve();
  if(o.lang===lang&&hasArabic(el.textContent))o.html=el.innerHTML; /* أعيد رسمها بالأصل (مزامنة الهوية) أو تغيّرت النبذة */
  var lockH235=el.getBoundingClientRect?el.getBoundingClientRect().height:0;
  if(lockH235>0)el.style.minHeight=lockH235+"px"; /* live235-no-translate-shake */
  el.innerHTML=o.html; /* دائماً من الأصل، فيبقى التنسيق الملوّن */
  var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],n;
  while(n=walker.nextNode()){if(hasArabic(n.nodeValue))nodes.push(n);}
  var failed=false;
  return Promise.all(nodes.map(function(node){
    return translateText(node.nodeValue,lang).then(function(t){
      node.nodeValue=t;
    }).catch(function(){failed=true;});
  })).then(function(){
    if(failed){el.innerHTML=o.html;o.lang="ar";o.failAt=Date.now();el.removeAttribute("dir");noteFail(el,lang);}
    else{o.lang=lang;o.failAt=0;el.setAttribute("dir",lang==="he"?"rtl":"ltr");
      var nn=el.parentNode&&el.parentNode.querySelector(":scope > .tr229-note");if(nn)nn.remove();
      if(lockH235>0)el.style.minHeight=Math.max(lockH235,el.getBoundingClientRect().height)+"px";}
  });
}
var curLang=null,scanning=false;
function scan(){
  stackButtons();
  var lang=pickLang();
  var els=targets();
  if(lang==="ar"){
    els.forEach(function(el){if(originals.has(el))restore(el);});
    curLang=lang;return;
  }
  /* live235-no-translate-shake: المسح المتزامن من الذاكرة يمشي دائماً
     ولو ترجمة شبكية جارية، وإلا بقي المقال عربياً حتى تنتهي */
  var pending235=els.filter(function(el){
    if(syncTranslate235(el,lang))return false;
    var o=originals.get(el);
    /* live243: فشل حديث لا يُعاد كل مسح فيُنهك الحصة ويهزّ الصفحة */
    if(o&&o.failAt&&Date.now()-o.failAt<30000)return false;
    return true;
  });
  curLang=lang;
  if(!pending235.length)return;
  scanning=true;
  Promise.all(pending235.map(function(el){
    return translateEl(el,lang).catch(function(){});
  })).then(function(){scanning=false;});
}
window.__translate229Scan=scan;
function boot(){scan();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
var scheduled=false;
try{
  /* live240-names-no-shake live243-no-shake: لا مسح دوري كل 1.5 ثانية يعيد الكتابة؛
     المسح عند تغيّر فعلي فقط وبتهدئة قصيرة، وتغيّر اللغة يُلتقط
     من وسم html. الترجمة المحفوظة تطبق فوراً فلا وميض عربي. */
  new MutationObserver(function(){
    if(scheduled)return;scheduled=true;
    setTimeout(function(){scheduled=false;scan();},60);
  }).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["lang"]});
}catch(e){}
})();
