/* live229-article-translate live229-icon-above-label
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
var LANGS=["ar","en","it","ru","he","de","fr"];
var NOTE={en:"Translation did not arrive — original shown.",it:"Traduzione non arrivata — mostrato l'originale.",ru:"Перевод не пришёл — показан оригинал.",he:"התרגום לא הגיע — מוצג המקור.",de:"Übersetzung kam nicht an — Original wird gezeigt.",fr:"Traduction non reçue — original affiché."};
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
".live224-actions>*{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;white-space:normal!important;overflow:hidden!important;box-sizing:border-box!important;min-height:64px!important;padding:.55rem .15rem!important}"+
".tr229-ic{display:block;line-height:1;font-size:1.35rem}"+
".tr229-lb{display:block;max-width:100%;line-height:1.2;font-size:.95rem;overflow-wrap:break-word}"+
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
  while(rest.length>350){
    var cut=rest.lastIndexOf(". ",350);
    if(cut<120)cut=rest.lastIndexOf(" ",350);
    if(cut<120)cut=350;
    out.push(rest.slice(0,cut+1));rest=rest.slice(cut+1);
  }
  if(rest)out.push(rest);
  return out;
}
var queue=Promise.resolve();
function fetchChunk(text,lang){
  var key=lang+"|"+hash(text)+"|"+text.length;
  if(cache[key])return Promise.resolve(cache[key]);
  var url="https://api.mymemory.translated.net/get?q="+encodeURIComponent(text)+
          "&langpair="+encodeURIComponent("ar|"+lang);
  return fetch(url).then(function(r){
    if(!r.ok)throw new Error("http "+r.status);
    return r.json();
  }).then(function(j){
    var t=j&&j.responseData&&j.responseData.translatedText;
    if(!t||/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID|NO QUERY SPECIFIED/i.test(t))
      throw new Error("service");
    cache[key]=t;saveCache();
    return t;
  });
}
function translateText(text,lang){
  var parts=chunks(text),out=[];
  var chain=Promise.resolve();
  parts.forEach(function(p){
    chain=chain.then(function(){
      if(!hasArabic(p)){out.push(p);return;}
      return fetchChunk(p,lang).then(function(t){out.push(t);});
    });
  });
  return chain.then(function(){return out.join("");});
}
function targets(){
  var sel=[
    "#live201-articles article[data-aid202] h3",
    "#live201-articles article[data-aid202] > p",
    ".post-card .post-text",
    "#profile-head .small-note",
    ".profile-bio",
    "article.post .body h2",
    "article.post .body p"
  ].join(",");
  return Array.prototype.slice.call(document.querySelectorAll(sel)).filter(function(el){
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
function translateEl(el,lang){
  var o=originals.get(el);
  if(!o){
    if(!hasArabic(el.textContent))return Promise.resolve(); /* مترجم أصلاً (نبذة محمد الثابتة) */
    o={html:el.innerHTML,lang:"ar"};originals.set(el,o);
    el.setAttribute("data-tr229","1");
  }
  if(o.lang===lang&&!hasArabic(el.textContent))return Promise.resolve();
  if(o.lang===lang&&hasArabic(el.textContent))o.html=el.innerHTML; /* أعيد رسمها بالأصل (مزامنة الهوية) أو تغيّرت النبذة */
  el.innerHTML=o.html; /* دائماً من الأصل، فيبقى التنسيق الملوّن */
  var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],n;
  while(n=walker.nextNode()){if(hasArabic(n.nodeValue))nodes.push(n);}
  var chain=Promise.resolve(),failed=false;
  nodes.forEach(function(node){
    chain=chain.then(function(){
      return translateText(node.nodeValue,lang).then(function(t){
        node.nodeValue=t;
      }).catch(function(){failed=true;});
    });
  });
  return chain.then(function(){
    if(failed){el.innerHTML=o.html;o.lang="ar";el.removeAttribute("dir");noteFail(el,lang);}
    else{o.lang=lang;el.setAttribute("dir",lang==="he"?"rtl":"ltr");}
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
  if(scanning&&lang===curLang)return;
  curLang=lang;scanning=true;
  els.forEach(function(el){
    queue=queue.then(function(){return translateEl(el,lang);}).catch(function(){});
  });
  queue=queue.then(function(){scanning=false;});
}
window.__translate229Scan=scan;
function boot(){scan();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
var scheduled=false;
try{
  new MutationObserver(function(){
    if(scheduled)return;scheduled=true;
    setTimeout(function(){scheduled=false;scan();},400);
  }).observe(document.documentElement,{childList:true,subtree:true});
}catch(e){}
setInterval(scan,1500);
})();
