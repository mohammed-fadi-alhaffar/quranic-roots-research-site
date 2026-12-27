/* live252-member-ownership: عبارة ملكية افتراضية تحت كل صفحة عضو
   (محمد 27 كانون الأول 2026 21:09 CET). الاسم الحقيقي ينحط جوّا
   العبارة، والمستعار يضل «ملك لصاحبها»، وصفحة محمد عبارتها
   الخاصة. العبارة والاسم بلغة القارئ باللغات السبع. */
(function(){
"use strict";
if(window.__ownership252)return;window.__ownership252=true;
var LANGS=['ar','en','it','ru','he','de','fr','uk']; /* live253-ukrainian */
function lang(){
  try{
    var q=new URLSearchParams(location.search).get('lang');
    if(q&&LANGS.indexOf(q)>=0)return q;
    var s=localStorage.getItem('lang');
    if(s&&LANGS.indexOf(s)>=0)return s;
  }catch(e){}
  return 'ar';
}
var T={
ar:{unnamed:'هذه الصفحة ومنشوراتها ملك لصاحبها، وحقوق أفكاره محفوظة له، ومسؤولية ما ينشره عليه وحده. موقع المنهج الكوني القرآني يضمن له ملكيته متى ثبت أن المنشور له.',
 named:'هذه الصفحة ومنشوراتها ملك {name}، وحقوق أفكاره محفوظة له، ومسؤولية ما ينشره عليه وحده. موقع المنهج الكوني القرآني يضمن له ملكيته متى ثبت أن المنشور له.',
 small:'من يكتب باسمه الحقيقي كما في وثائقه الرسمية، نثبت اسمه هنا ونضمن له ملكية أفكاره باسمه.',
 owner:'هذه صفحة محمد فادي الحفار، صاحب موقع المنهج الكوني القرآني. أفكاره ومنشوراته هنا مسؤوليته ومسؤولية الموقع كله، وحقوق ملكيتها محفوظة له وللموقع.'},
en:{unnamed:'This page and its posts belong to its owner, the rights to their ideas are reserved to them, and responsibility for what they publish is theirs alone. The Quranic Formation Methodology (Kun) site guarantees their ownership whenever it is established that the post is theirs.',
 named:'This page and its posts belong to {name}, the rights to their ideas are reserved to them, and responsibility for what they publish is theirs alone. The Quranic Formation Methodology (Kun) site guarantees their ownership whenever it is established that the post is theirs.',
 small:'Whoever writes under their real name, as in their official documents, we record their name here and guarantee ownership of their ideas in their name.',
 owner:'This is the page of Mohammed Fadi Al-Haffar, owner of The Quranic Formation Methodology (Kun) site. His ideas and posts here are his responsibility and the responsibility of the whole site, and their ownership rights are reserved to him and to the site.'},
it:{unnamed:'Questa pagina e i suoi post appartengono al suo proprietario, i diritti sulle sue idee gli sono riservati e la responsabilità di ciò che pubblica è solo sua. Il sito La Metodologia coranica della Formazione (Kun) gli garantisce la proprietà ogni volta che è accertato che il post è suo.',
 named:'Questa pagina e i suoi post appartengono a {name}, i diritti sulle sue idee gli sono riservati e la responsabilità di ciò che pubblica è solo sua. Il sito La Metodologia coranica della Formazione (Kun) gli garantisce la proprietà ogni volta che è accertato che il post è suo.',
 small:'Chi scrive con il suo vero nome, come nei suoi documenti ufficiali, noi registriamo qui il suo nome e gli garantiamo la proprietà delle sue idee a suo nome.',
 owner:'Questa è la pagina di Mohammed Fadi Al-Haffar, proprietario del sito La Metodologia coranica della Formazione (Kun). Le sue idee e i suoi post qui sono responsabilità sua e di tutto il sito, e i diritti di proprietà sono riservati a lui e al sito.'},
ru:{unnamed:'Эта страница и её публикации принадлежат её владельцу, права на его идеи сохранены за ним, и ответственность за то, что он публикует, лежит только на нём. Сайт «Кораническая методология Формирования (Кун)» гарантирует ему его право собственности всякий раз, когда установлено, что публикация его.',
 named:'Владелец этой страницы и её публикаций — {name}, права на его идеи сохранены за ним, и ответственность за то, что он публикует, лежит только на нём. Сайт «Кораническая методология Формирования (Кун)» гарантирует ему его право собственности всякий раз, когда установлено, что публикация его.',
 small:'Тот, кто пишет под своим настоящим именем, как в официальных документах, — мы записываем его имя здесь и гарантируем право собственности на его идеи на его имя.',
 owner:'Это страница Мохаммеда Фади Аль-Хаффара, владельца сайта «Кораническая методология Формирования (Кун)». Его идеи и публикации здесь — его ответственность и ответственность всего сайта, а права собственности сохранены за ним и за сайтом.'},
he:{unnamed:'דף זה והפרסומים בו שייכים לבעליו, הזכויות על רעיונותיו שמורות לו, והאחריות על מה שהוא מפרסם היא שלו בלבד. אתר מתודולוגיית ההתהוות הקוראנית (Kun) מבטיח לו את בעלותו בכל פעם שיוכח שהפרסום שלו.',
 named:'דף זה והפרסומים בו שייכים ל{name}, הזכויות על רעיונותיו שמורות לו, והאחריות על מה שהוא מפרסם היא שלו בלבד. אתר מתודולוגיית ההתהוות הקוראנית (Kun) מבטיח לו את בעלותו בכל פעם שיוכח שהפרסום שלו.',
 small:'מי שכותב בשמו האמיתי, כפי שהוא במסמכיו הרשמיים, אנו רושמים את שמו כאן ומבטיחים לו את בעלותו על רעיונותיו בשמו.',
 owner:'זהו הדף של מוחמד פאדי אל-חפאר, בעל אתר מתודולוגיית ההתהוות הקוראנית (Kun). רעיונותיו ופרסומיו כאן הם באחריותו ובאחריות האתר כולו, וזכויות הבעלות שמורות לו ולאתר.'},
de:{unnamed:'Diese Seite und ihre Beiträge gehören ihrem Inhaber, die Rechte an seinen Ideen bleiben ihm vorbehalten, und die Verantwortung für das, was er veröffentlicht, liegt allein bei ihm. Die Website Die koranische Bildungsmethodik (Kun) garantiert ihm sein Eigentum, sobald feststeht, dass der Beitrag seiner ist.',
 named:'Diese Seite und ihre Beiträge gehören {name}, die Rechte an seinen Ideen bleiben ihm vorbehalten, und die Verantwortung für das, was er veröffentlicht, liegt allein bei ihm. Die Website Die koranische Bildungsmethodik (Kun) garantiert ihm sein Eigentum, sobald feststeht, dass der Beitrag seiner ist.',
 small:'Wer unter seinem wirklichen Namen schreibt, wie in seinen amtlichen Dokumenten, dessen Namen tragen wir hier ein und garantieren ihm das Eigentum an seinen Ideen auf seinen Namen.',
 owner:'Dies ist die Seite von Mohammed Fadi Al-Haffar, Inhaber der Website Die koranische Bildungsmethodik (Kun). Seine Ideen und Beiträge hier sind seine Verantwortung und die Verantwortung der ganzen Website, und die Eigentumsrechte bleiben ihm und der Website vorbehalten.'},
fr:{unnamed:"Cette page et ses publications appartiennent à son propriétaire, les droits sur ses idées lui sont réservés, et la responsabilité de ce qu'il publie lui incombe à lui seul. Le site La Méthodologie coranique de la Formation (Kun) lui garantit sa propriété chaque fois qu'il est établi que la publication est la sienne.",
 named:"Cette page et ses publications appartiennent à {name}, les droits sur ses idées lui sont réservés, et la responsabilité de ce qu'il publie lui incombe à lui seul. Le site La Méthodologie coranique de la Formation (Kun) lui garantit sa propriété chaque fois qu'il est établi que la publication est la sienne.",
 small:'Celui qui écrit sous son vrai nom, comme dans ses documents officiels, nous inscrivons son nom ici et nous lui garantissons la propriété de ses idées à son nom.',
 owner:'Ceci est la page de Mohammed Fadi Al-Haffar, propriétaire du site La Méthodologie coranique de la Formation (Kun). Ses idées et ses publications ici relèvent de sa responsabilité et de celle de tout le site, et les droits de propriété lui sont réservés ainsi qu’au site.'},
uk:{unnamed:'Ця сторінка та її публікації належать її власникові, права на його ідеї збережено за ним, а відповідальність за те, що він публікує, лежить лише на ньому. Сайт «Коранична методологія Становлення (Кун)» гарантує йому його право власності щоразу, коли встановлено, що публікація його.',
 named:'Власник цієї сторінки та її публікацій — {name}, права на його ідеї збережено за ним, а відповідальність за те, що він публікує, лежить лише на ньому. Сайт «Коранична методологія Становлення (Кун)» гарантує йому його право власності щоразу, коли встановлено, що публікація його.',
 small:'Того, хто пише під своїм справжнім ім’ям, як в офіційних документах, ми записуємо тут на його ім’я і гарантуємо право власності на його ідеї на його ім’я.',
 owner:'Це сторінка Мохаммеда Фаді Аль-Хаффара, власника сайту «Коранична методологія Становлення (Кун)». Його ідеї та публікації тут — його відповідальність і відповідальність усього сайту, а права власності збережено за ним і за сайтом.'}
};
/* أسماء معروفة ثابتة بلغة القارئ، متل أسماء الأعضاء بالموقع */
var NM={'محمد فادي الحفار':{en:'Mohammed Fadi Al-Haffar',it:'Mohammed Fadi Al-Haffar',ru:'Мохаммед Фади Аль-Хаффар',he:'מוחמד פאדי אל-חפאר',de:'Mohammed Fadi Al-Haffar',fr:'Mohammed Fadi Al-Haffar',uk:'Мохаммед Фаді Аль-Хаффар'},
'إيهاب عمر':{en:'Ihab Omar',it:'Ihab Omar',ru:'Ихаб Омар',he:'איהאב עומר',de:'Ihab Omar',fr:'Ihab Omar',uk:'Іхаб Омар'},
'ايهاب عمر':{en:'Ihab Omar',it:'Ihab Omar',ru:'Ихаб Омар',he:'איהאב עומר',de:'Ihab Omar',fr:'Ihab Omar',uk:'Іхаб Омар'},
'بسام مصطفى':{en:'Bassam Mustafa',it:'Bassam Mustafa',ru:'Бассам Мустафа',he:'בסאם מוסטפא',de:'Bassam Mustafa',fr:'Bassam Mustafa',uk:'Бассам Мустафа'},
'عزيز لبراهمي':{en:'Aziz Labrahmi',it:'Aziz Labrahmi',ru:'Азиз Лабрахми',he:'עזיז לבראהמי',de:'Aziz Labrahmi',fr:'Aziz Labrahmi',uk:'Азіз Лабрахмі'},
'فوزان ملاس':{en:'Fawzan Malas',it:'Fawzan Malas',ru:'Фавзан Малас',he:'פאוזאן מלאס',de:'Fawzan Malas',fr:'Fawzan Malas',uk:'Фавзан Малас'},
'Deniz issa':{en:'Deniz Issa',it:'Deniz Issa',ru:'Дениз Исса',he:'דניז עיסא',de:'Deniz Issa',fr:'Deniz Issa',uk:'Деніз Ісса'}};
/* اسم حقيقي معروف لمعرّف العضو ولو الخلاصة كاتبة الاسم الأول بس */
var KNOWN_REAL={'ehab':'إيهاب عمر','deniz':'Deniz issa','bassam-mustafa':'بسام مصطفى','aziz-labrahmi':'عزيز لبراهمي'};
/* مستعار أو كنية: يضل «ملك لصاحبها» ولو صار كلمتين */
var ALIAS={'فيوجن':1,'اندماج':1,'fusion':1,'يزيد':1,'أبو مهند':1,'ابو مهند':1,'abu muhannad':1,'abu-mohannad':1};
var ALIAS_SLUG={'fusion':1,'abu-mohannad':1};
function norm(v){return String(v||'').trim().toLowerCase().replace(/\s+/g,' ');}
function isOwner(slug,name){return slug==='mohammed-fadi-alhaffar'||norm(name)==='محمد فادي الحفار';}
function realName(slug,name){
  name=String(name||'').trim().replace(/\s+/g,' ');
  if(ALIAS_SLUG[slug])return '';
  if(KNOWN_REAL[slug]&&(!name||norm(name)===norm(KNOWN_REAL[slug])||norm(KNOWN_REAL[slug]).indexOf(norm(name))===0))return KNOWN_REAL[slug];
  if(!name||ALIAS[norm(name)])return '';
  var w=name.split(' ');
  if(w.length<2)return '';
  for(var i=0;i<w.length;i++){if(w[i].length<2)return '';}
  if(/عضو|ساحة|المنهج/.test(name))return '';
  return name;
}
function nameInLang(name,l){
  if(l==='ar')return name;
  var keys=Object.keys(NM).sort(function(a,b){return b.length-a.length;});
  for(var i=0;i<keys.length;i++){if(NM[keys[i]][l]&&name.indexOf(keys[i])>=0)return name.split(keys[i]).join(NM[keys[i]][l]);}
  return name;
}
function phrase(slug,name,l){
  var t=T[l]||T.ar;
  if(isOwner(slug,name))return{main:t.owner,small:''};
  var rn=realName(slug,name);
  if(rn){
    var dn=nameInLang(rn,l);
    if(l==='ar')dn=(/^[؀-ۿ]/.test(dn)?'ل':'لـ')+dn;
    return{main:t.named.split('{name}').join(dn),small:t.small};
  }
  return{main:t.unnamed,small:t.small};
}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function html(p){
  return '<p class="own252-main">'+esc(p.main)+'</p>'+(p.small?'<p class="own252-small">'+esc(p.small)+'</p>':'');
}
var st=document.createElement('style');
st.textContent='.own252{max-width:860px;margin:0 auto;padding:0 16px 10px;text-align:center;line-height:1.8}'
+'.own252-main{margin:0;font-size:.98rem;opacity:.92}'
+'.own252-small{margin:4px 0 0;font-size:.85rem;opacity:.75}'
+'footer .own252-main,footer .own252-small{text-align:center}'
+'body[data-sahati-view="live"] .own252{display:none!important}';
(document.head||document.documentElement).appendChild(st);

var path=location.pathname;
if(/member\.html$/.test(path)){
  var slug='';try{slug=(new URLSearchParams(location.search).get('member')||'').trim().toLowerCase();}catch(e){}
  var ALIAS2={'ihab':'ehab','إيهاب':'ehab','mohammed':'mohammed-fadi-alhaffar','mohammad':'mohammed-fadi-alhaffar','محمد':'mohammed-fadi-alhaffar','محمد فادي':'mohammed-fadi-alhaffar','محمد فادي الحفار':'mohammed-fadi-alhaffar'};
  slug=ALIAS2[slug]||slug;
  var foot=document.querySelector('footer');
  if(foot){
    foot.classList.add('own252');foot.setAttribute('data-ownership252','1');
    if(!slug){
      /* قائمة الأعضاء: سطر المنهج بلغة القارئ */
      var METH={ar:'المنهج الكوني القرآني — الباحث محمد فادي الحفار',en:'The Quranic Formation Methodology (Kun) — Mohammed Fadi Al-Haffar',it:'La Metodologia coranica della Formazione (Kun) — Mohammed Fadi Al-Haffar',ru:'Кораническая методология Формирования (Кун) — Мохаммед Фади Аль-Хаффар',he:'מתודולוגיית ההתהוות הקוראנית (Kun) — מוחמד פאדי אל-חפאר',de:'Die koranische Bildungsmethodik (Kun) — Mohammed Fadi Al-Haffar',fr:'La Méthodologie coranique de la Formation (Kun) — Mohammed Fadi Al-Haffar',uk:'Коранична методологія Становлення (Кун) — Мохаммед Фаді Аль-Хаффар'};
      foot.innerHTML='<p class="own252-main">'+esc(METH[lang()]||METH.ar)+'</p>';
    }else{
      foot.innerHTML=html(phrase(slug,'',lang()));
      fetch('members-feed.json?t='+Date.now(),{cache:'no-store'})
        .then(function(r){return r.json();})
        .then(function(d){
          var members=(d&&d.members)||[],member=null;
          members.forEach(function(m){if(m&&m.slug===slug)member=m;});
          var name=member?member.name:'';
          try{
            var ownId=localStorage.getItem('sahatiMemberId')||'';
            var ownName=(localStorage.getItem('sahatiName')||localStorage.getItem('arenaName')||'').trim();
            if(ownId===slug&&ownName&&!(slug!=='mohammed-fadi-alhaffar'&&/محمد فادي/.test(ownName)))name=ownName;
          }catch(e){}
          foot.innerHTML=html(phrase(slug,name,lang()));
        }).catch(function(){});
    }
  }
}else if(/sahati\.html$/.test(path)){
  var box=document.createElement('section');
  box.className='own252';box.setAttribute('data-ownership252','1');
  var foot2=document.querySelector('footer.site-footer')||document.querySelector('footer');
  if(foot2&&foot2.parentNode)foot2.parentNode.insertBefore(box,foot2);
  else document.body.appendChild(box);
  var last='';
  function render(){
    var id='',name='';
    try{id=localStorage.getItem('sahatiMemberId')||'';name=(localStorage.getItem('sahatiName')||localStorage.getItem('arenaName')||'').trim();}catch(e){}
    var key=id+'|'+name+'|'+lang();
    if(key===last)return;last=key;
    box.innerHTML=html(phrase(id,name,lang()));
  }
  render();setInterval(render,2000);
}
})();
