/* live234-share-card-lang live234-share-card-clean
   بطاقة مشاركة المقال نظيفة وبلغة القارئ (طلب محمد 27 كانون
   الأول 2026، 05:28–05:33 CET): لا أيقونات حذف/قلم/تحكم
   مرسومة بالصورة ولا صورة مقال مصغّرة قد تحملها، والبطاقة
   كلها بلغة الموقع الحالية — داخل بالروسي فالبطاقة روسية،
   وهكذا اللغات السبع. مبدأ محمد: ست لغات = ستة مواقع،
   الداخل بالروسي لا يجد شيئاً عربياً. القرآن وحده لا يُترجم
   بهذه المرحلة. عنوان المقال واسم صاحبه يُترجمان آلياً
   (MyMemory كما live229، ولا يُرسل إلا المنشور أصلاً) إن لم
   يكونا معروفين، وبقية نصوص البطاقة ونص المشاركة المرافق
   ثابتة بلغة القارئ. */
(function(){
"use strict";
if(window.__shareCard234)return;
var LANGS=["ar","en","it","ru","he","de","fr","uk"]; /* live253-ukrainian */
var STR={
 ar:{brand:"🌿 المنهج الكوني القرآني",from:"من صفحة العضو في موقع المنهج الكوني القرآني",article:"مقال",copied:"✓ نُسخ رابط المقال"},
 en:{brand:"🌿 The Quranic Formation Methodology (Kun)",from:"From the member's page on the Quranic Formation Methodology (Kun) site",article:"Article",copied:"✓ Article link copied"},
 it:{brand:"🌿 La Metodologia coranica della Formazione (Kun)",from:"Dalla pagina del membro sul sito della Metodologia coranica della Formazione (Kun)",article:"Articolo",copied:"✓ Link articolo copiato"},
 ru:{brand:"🌿 Кораническая методология Формирования (Кун)",from:"Со страницы участника на сайте коранической методологии Формирования (Кун)",article:"Статья",copied:"✓ Ссылка на статью скопирована"},
 he:{brand:"🌿 מתודולוגיית ההתהוות הקוראנית (Kun)",from:"מדף החבר באתר מתודולוגיית ההתהוות הקוראנית (Kun)",article:"מאמר",copied:"✓ קישור המאמר הועתק"},
 de:{brand:"🌿 Die koranische Bildungsmethodik (Kun)",from:"Von der Mitgliederseite auf der Website der koranischen Bildungsmethodik (Kun)",article:"Artikel",copied:"✓ Artikellink kopiert"},
 fr:{brand:"🌿 La Méthodologie coranique de la Formation (Kun)",from:"Depuis la page du membre sur le site de la Méthodologie coranique de la Formation (Kun)",article:"Article",copied:"✓ Lien de l'article copié"},
 uk:{brand:"🌿 Коранична методологія Становлення (Кун)",from:"Зі сторінки учасника на сайті Кораничної методології Становлення (Кун)",article:"Стаття",copied:"✓ Посилання на статтю скопійовано"}
};
/* أسماء معروفة بكل لغة؛ غيرها يُترجم آلياً إن كان عربياً */
var NAMES={
 "محمد فادي الحفار":{en:"Mohammed Fadi Al-Haffar",it:"Mohammed Fadi Al-Haffar",ru:"Мохаммед Фади Аль-Хаффар",he:"מוחמד פאדי אל-חפאר",de:"Mohammed Fadi Al-Haffar",fr:"Mohammed Fadi Al-Haffar",uk:"Мохаммед Фаді Аль-Хаффар"},
 "ايهاب عيسى":{en:"Ihab Issa",it:"Ihab Issa",ru:"Ихаб Исса",he:"איהאב עיסא",de:"Ihab Issa",fr:"Ihab Issa",uk:"Іхаб Ісса"},
 "إيهاب عمر":{en:"Ihab Omar",it:"Ihab Omar",ru:"Ихаб Омар",he:"איהאב עומר",de:"Ihab Omar",fr:"Ihab Omar",uk:"Іхаб Омар"},
 "فيوجن":{en:"Fusion",it:"Fusion",ru:"Фьюжн",he:"פיוז'ן",de:"Fusion",fr:"Fusion",uk:"Фьюжн"},
 "اندماج":{en:"Fusion",it:"Fusion",ru:"Фьюжн",he:"פיוז'ן",de:"Fusion",fr:"Fusion",uk:"Фьюжн"},
 "أبو مهند":{en:"Abu Muhannad",it:"Abu Muhannad",ru:"Абу Муханнад",he:"אבו מוהנד",de:"Abu Muhannad",fr:"Abu Muhannad",uk:"Абу Муханнад"}
};
function pickLang(){
 try{
  var q=new URLSearchParams(location.search).get("lang");
  if(q&&LANGS.indexOf(q)>=0)return q;
  var saved=localStorage.getItem("lang");
  if(saved&&LANGS.indexOf(saved)>=0)return saved;
 }catch(e){}
 return "ar";
}
function hasArabic(s){return /[؁-ي]/.test(s||"");}
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36);}
function translate(text,lang){
 text=String(text||"").trim();
 if(!text||lang==="ar"||!hasArabic(text))return Promise.resolve(text);
 var cache={};try{cache=JSON.parse(localStorage.getItem("tr229cache")||"{}")||{};}catch(e){}
 var key=lang+"|"+hash(text)+"|"+text.length;
 if(cache[key])return Promise.resolve(cache[key]);
 var url="https://api.mymemory.translated.net/get?q="+encodeURIComponent(text.slice(0,450))+
         "&langpair="+encodeURIComponent("ar|"+lang);
 var done=false;
 return new Promise(function(resolve){
  var to=setTimeout(function(){if(!done){done=true;resolve(text);}},4500);
  fetch(url).then(function(r){return r.ok?r.json():null;}).then(function(j){
   var t=j&&j.responseData&&j.responseData.translatedText;
   if(done)return;done=true;clearTimeout(to);
   if(t&&!/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID|NO QUERY SPECIFIED/i.test(t)){
    cache[key]=t;try{localStorage.setItem("tr229cache",JSON.stringify(cache));}catch(e){}
    resolve(t);
   }else resolve(text);
  }).catch(function(){if(!done){done=true;clearTimeout(to);resolve(text);}});
 });
}
function loadImg(src,done){
 if(!src){done(null);return;}
 var im=new Image(),fin=false;
 var to=setTimeout(function(){if(!fin){fin=true;done(null);}},2500);
 im.onload=function(){if(!fin){fin=true;clearTimeout(to);done(im);}};
 im.onerror=function(){if(!fin){fin=true;clearTimeout(to);done(null);}};
 if(!/^data:/.test(src))im.crossOrigin="anonymous";
 im.src=src;
}
function wrap(x,text,maxW){
 var words=String(text).split(/\s+/),lines=[],line="";
 words.forEach(function(w){var t=line?line+" "+w:w;
  if(x.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;});
 if(line)lines.push(line);
 return lines;
}
function drawCard(photoSrc,title,author,lang,cb){
 loadImg(photoSrc,function(ph){
  try{
   var rtl=(lang==="ar"||lang==="he");
   var cv=document.createElement("canvas");cv.width=1200;cv.height=630;
   var x=cv.getContext("2d");
   var g=x.createLinearGradient(0,0,1200,630);
   g.addColorStop(0,"#0e5a33");g.addColorStop(1,"#052b17");
   x.fillStyle=g;x.fillRect(0,0,1200,630);
   x.strokeStyle="#d4af37";x.lineWidth=6;x.strokeRect(16,16,1168,598);
   /* الصورة الرئيسية: صاحب المقال، يمين البطاقة وبكامل ارتفاعها.
      لا صورة مقال مصغّرة ولا أي أيقونة تحكم بالبطاقة أبداً. */
   var px=700,pw=468,py=34,phh=562;
   x.fillStyle="#04240f";x.fillRect(px,py,pw,phh);
   if(ph){var sc=Math.min(pw/ph.naturalWidth,phh/ph.naturalHeight);
    var dw=ph.naturalWidth*sc,dh=ph.naturalHeight*sc;
    x.drawImage(ph,px+(pw-dw)/2,py+(phh-dh)/2,dw,dh);}
   else{x.beginPath();x.arc(px+pw/2,py+phh/2,150,0,7);
    x.fillStyle="#14532d";x.fill();
    x.lineWidth=8;x.strokeStyle="#d4af37";x.stroke();
    x.fillStyle="#f5d76e";x.font="900 170px sans-serif";
    x.textAlign="center";x.textBaseline="middle";
    x.fillText((author||"؟").trim().charAt(0),px+pw/2,py+phh/2+8);}
   x.strokeStyle="#d4af37";x.lineWidth=4;x.strokeRect(px,py,pw,phh);
   var tx=rtl?650:60; /* حافة النص: يمين للعربية والعبرية، يسار لغيرهما */
   x.textAlign=rtl?"right":"left";x.textBaseline="alphabetic";
   x.direction=rtl?"rtl":"ltr";
   /* شريط المنهج بلغة القارئ، يصغر خطه حتى يسع */
   var brand=STR[lang].brand,bs=34;
   x.font="900 "+bs+"px sans-serif";
   while(x.measureText(brand).width>590&&bs>20){bs-=2;x.font="900 "+bs+"px sans-serif";}
   x.fillStyle="#d4af37";x.fillText(brand,tx,92);
   x.fillStyle="rgba(212,175,55,.85)";x.fillRect(60,112,590,3);
   /* عنوان المقال بلغة القارئ */
   x.fillStyle="#ffffff";x.font="900 54px sans-serif";
   var lines=wrap(x,title||STR[lang].article,590).slice(0,4);
   lines.forEach(function(l,i){x.fillText(l,tx,190+i*72);});
   var ay=190+lines.length*72+26;
   x.fillStyle="#f5d76e";
   var auth="— "+author,afs=42;
   x.font="900 "+afs+"px sans-serif";
   while(x.measureText(auth).width>590&&afs>24){
    afs-=3;x.font="900 "+afs+"px sans-serif";}
   x.fillText(auth,tx,ay);
   /* عبارة صفحة العضو بلغة القارئ، تلتف إن طالت */
   x.fillStyle="rgba(255,255,255,.92)";x.font="700 27px sans-serif";
   var fromLines=wrap(x,STR[lang].from,590).slice(0,2);
   fromLines.forEach(function(l,i){
    x.fillText(l,tx,592-(fromLines.length-1-i)*36);});
   if(cv.toBlob)cv.toBlob(function(b){cb(b);},"image/jpeg",0.9);
   else cb(null);
  }catch(e){cb(null);}
 });
}
/* o: {photo,title,author,url,btn} — يرجع true إن تولّى المشاركة */
function share234(o){
 var lang=pickLang();
 /* live235-share-lang-topic: رابط المقال يحمل لغة القارئ والموضوع نفسه */
 try{var u235=new URL(o.url,location.href);u235.searchParams.set("lang",lang);o=Object.assign({},o,{url:u235.toString()});}catch(e){}
 var known=NAMES[String(o.author||"").trim()];
 var authorP=(known&&known[lang])?Promise.resolve(known[lang])
                                   :translate(o.author,lang);
 Promise.all([translate(o.title,lang),authorP]).then(function(r){
  var title=r[0]||STR[lang].article,author=r[1]||o.author||"";
  var text=title+" — "+author+"\n"+o.url; /* نص المشاركة بلغة القارئ */
  function fallback(){
   if(navigator.share){navigator.share({title:title,text:text,url:o.url}).catch(function(){});return;}
   if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(o.url).then(function(){
     if(o.btn){var t=o.btn.textContent;o.btn.textContent=STR[lang].copied;
      setTimeout(function(){o.btn.textContent=t;},2500);}
    }).catch(function(){window.open("https://www.facebook.com/sharer/sharer.php?u="+
      encodeURIComponent(o.url),"_blank","noopener");});
   }else window.open("https://www.facebook.com/sharer/sharer.php?u="+
      encodeURIComponent(o.url),"_blank","noopener");
  }
  if(!(navigator.share&&navigator.canShare)){fallback();return;}
  drawCard(o.photo,title,author,lang,function(blob){
   if(!blob){fallback();return;}
   try{
    var file=new File([blob],"member-article-card.jpg",{type:"image/jpeg"});
    if(!navigator.canShare({files:[file]})){fallback();return;}
    window.__shareCard234done={lang:lang,title:title,author:author,
      brand:STR[lang].brand,from:STR[lang].from,text:text,size:blob.size};
    navigator.share({files:[file],title:title,text:text})
     .catch(function(e){if(!e||e.name!=="AbortError")fallback();});
   }catch(e){fallback();}
  });
 });
 return true;
}
window.__shareCard234=share234;
/* للتحقق بالمحاكاة: رسم البطاقة وإرجاع بياناتها بلا مشاركة */
window.__shareCard234Draw=function(photo,title,author,lang){
 return new Promise(function(resolve){
  var known=NAMES[String(author||"").trim()];
  var authorP=(known&&known[lang])?Promise.resolve(known[lang])
                                   :translate(author,lang);
  Promise.all([translate(title,lang),authorP]).then(function(r){
   drawCard(photo,r[0],r[1],lang,function(blob){
    resolve({lang:lang,title:r[0],author:r[1],brand:STR[lang].brand,
      from:STR[lang].from,size:blob?blob.size:0,
      url:blob?URL.createObjectURL(blob):""});
   });
  });
 });
};
})();
