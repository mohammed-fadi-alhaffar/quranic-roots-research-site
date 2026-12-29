/* live241-like-comment: محمد 27 كانون الأول 09:02-09:07 CET (ملاحظة
   Deniz): لايك وتعليق وسؤال على فيديوهات محمد، ولايك وتعليق على
   مقالات كل عضو. الانتشار عبر قناة الحضور نفسها كمقاطع قصيرة
   (84 حرفاً، id تحت 120) كما الصور والمقالات والمداخلات، لا مسار
   messages المرفوض ولا interactions المرفوض. الزائر يقرأ فقط،
   والمشاركة للأعضاء المعتمدين، ومحمد يحذف أي تعليق مسيء وصاحب
   التعليق يحذف تعليقه. التعليق باسم صاحبه وصورته إن وجدت،
   ويُترجم بلغة القارئ كالنصوص (translate229). */
(function(){'use strict';if(window.__live241Interact)return;window.__live241Interact=true;
var FB241='https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/presence';
var NAME241={'ehab':'ايهاب عمر','fawzan':'فوزان ملص','fusion':'يزيد','lain':'لين','nouf':'نوف','abu-mohannad':'أبو مهند','deniz':'Deniz','bassam-mustafa':'بسام مصطفى','aziz-labrahmi':'عزيز لبراهمي','rabia':'Rabia','ilham':'Ilham' /* live270-ilham-member */,'issam':'عصام','ayoub-safari':'ايوب سفاري' /* live288-members */,'issam':'عصام','ayoub-safari':'ايوب سفاري' /* live288-members */,'issam':'عصام','ayoub-safari':'ايوب سفاري' /* live288-members */,'issam':'عصام','ayoub-safari':'ايوب سفاري' /* live288-members */,'mohammed-fadi-alhaffar' /* live250-rabia-member */:'محمد فادي الحفار','noura':'نورا'}; /* live277-owner-rules */
var SLUG241={'ايهاب':'ehab','فوزان':'fawzan','يزيد':'fusion','اندماج':'fusion','لين':'lain','نوف':'nouf','ابو':'abu-mohannad','ابومهند':'abu-mohannad','بسام':'bassam-mustafa','عزيز':'aziz-labrahmi','rabia':'rabia','رابيا':'rabia', /* live250-rabia-member */'deniz':'deniz','دينيز':'deniz','ehab':'ehab','ihab':'ehab','yazid':'fusion','fawzan':'fawzan','abu':'abu-mohannad','mohammed':'mohammed-fadi-alhaffar','محمد':'mohammed-fadi-alhaffar','نورا':'noura','نورة':'noura','noura':'noura','ايوب':'ayoub-safari','issam':'issam','ayoub':'ayoub-safari'}; /* live277-owner-rules */ /* live288-members */
var CODE241={'ehab':'eh','fawzan':'fw','fusion':'fu','lain':'ln','nouf':'nf','abu-mohannad':'am','deniz':'dz','bassam-mustafa':'bm','aziz-labrahmi':'az','rabia':'rb','ilham':'il' /* live270-ilham-member */,'issam':'is','ayoub-safari':'ay' /* live288-members */,'issam':'is','ayoub-safari':'ay' /* live288-members */,'issam':'is','ayoub-safari':'ay' /* live288-members */,'issam':'is','ayoub-safari':'ay' /* live288-members */, /* live250-rabia-member */'mohammed-fadi-alhaffar':'mf','noura':'nr'}; /* live277-owner-rules */
var CODE241R={};for(var ck in CODE241)CODE241R[CODE241[ck]]=ck;
var L241={
 ar:{like:'إعجاب',comments:'التعليقات',write:'اكتب تعليقك أو سؤالك هنا…',publish:'انشر',del:'احذف',none:'لا تعليقات بعد.',visitor:'القراءة للجميع، والإعجاب والتعليق للأعضاء المعتمدين.'},
 en:{like:'Like',comments:'Comments',write:'Write your comment or question here…',publish:'Post',del:'Delete',none:'No comments yet.',visitor:'Reading is for everyone; liking and commenting are for approved members.'},
 it:{like:'Mi piace',comments:'Commenti',write:'Scrivi qui il tuo commento o la tua domanda…',publish:'Pubblica',del:'Elimina',none:'Ancora nessun commento.',visitor:'La lettura è per tutti; mi piace e commenti sono per i membri approvati.'},
 ru:{like:'Нравится',comments:'Комментарии',write:'Напишите здесь комментарий или вопрос…',publish:'Опубликовать',del:'Удалить',none:'Комментариев пока нет.',visitor:'Читать могут все; лайки и комментарии — для одобренных участников.'},
 he:{like:'אהבתי',comments:'תגובות',write:'כתבו כאן את התגובה או השאלה…',publish:'פרסום',del:'מחיקה',none:'אין עדיין תגובות.',visitor:'הקריאה לכולם; לייקים ותגובות לחברים מאושרים.'},
 de:{like:'Gefällt mir',comments:'Kommentare',write:'Schreiben Sie hier Ihren Kommentar oder Ihre Frage…',publish:'Posten',del:'Löschen',none:'Noch keine Kommentare.',visitor:'Lesen ist für alle; Likes und Kommentare sind für zugelassene Mitglieder.'},
 fr:{like:'J’aime',comments:'Commentaires',write:'Écrivez ici votre commentaire ou votre question…',publish:'Publier',del:'Supprimer',none:'Aucun commentaire pour le moment.',visitor:'La lecture est pour tous ; likes et commentaires sont réservés aux membres approuvés.'},
 uk:{like:'Подобається',comments:'Коментарі',write:'Напишіть тут свій коментар або запитання…',publish:'Опублікувати',del:'Видалити',none:'Коментарів поки немає.',visitor:'Читати можуть усі; вподобайки й коментарі — для схвалених учасників.'}}; /* live253-ukrainian */
function lang241(){var l='';try{l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('manhaj-lang')||localStorage.getItem('lang')||document.documentElement.lang||'ar';}catch(e){l='ar';}l=String(l).slice(0,2).toLowerCase();return L241[l]?l:'ar';}
function ls241(k){try{return (localStorage.getItem(k)||'').trim();}catch(e){return '';}}
function c241(v){return String(v||'').trim().toLowerCase().replace(/\s+/g,' ').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي');}
function slugOf241(name,id){
  if(id&&NAME241[id.toLowerCase()])return id.toLowerCase();
  var first=c241(name).split(' ')[0];
  if(SLUG241[first])return SLUG241[first];
  for(var k in SLUG241){if(c241(name).indexOf(k)===0)return SLUG241[k];}
  var st=ls241('sahatiSlug212');if(CODE241[st])return st;
  return '';
}
function own241(){
  var cand250=[ls241('sahatiName'),ls241('arenaName'),ls241('sahatiMemberName'),ls241('memberName'),ls241('sahatiMember'),ls241('ownName')].filter(Boolean);var real250=cand250.filter(function(n){return !/^(محمد فادي الحفار|محمد فادي)$/.test(n);})[0];var name=(real250&&cand250.some(function(n){return /^(محمد فادي الحفار|محمد فادي)$/.test(n);}))?real250:(cand250[0]||''); /* live250-rabia-member */
  var id=ls241('sahatiMemberId');
  if(name&&NAME241[name.toLowerCase()]){id=name.toLowerCase();name=NAME241[id];}
  if(!name&&id)name=NAME241[id.toLowerCase()]||'';
  var slug=slugOf241(name,id);
  return {name:name,id:id||slug,slug:slug,member:!!CODE241[slug]&&!!name};
}
function hash241(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36);}
function b64_241(s){return btoa(unescape(encodeURIComponent(s)));}
function unb64_241(s){return decodeURIComponent(escape(atob(s)));}
function esc241(v){return String(v||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function read241(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v;}catch(e){return d;}}
function write241(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
/* ---- الحالة: cache مجمّعة من الجميع + تفاعلاتي أنا للبث ---- */
var cache241=read241('interact241Cache',{});
var ownList241=read241('interact241Own',[]);
if(!Array.isArray(ownList241))ownList241=[];
function slot241(target){if(!cache241[target])cache241[target]={likes:{},comments:{},deleted:{}};return cache241[target];}
function apply241(p){
  if(!p||!p.target||!CODE241[p.slug])return false;
  var s=slot241(p.target),changed=false;
  if(p.k==='like'){
    var cur=s.likes[p.slug];
    if(!cur||(p.ts||0)>cur.ts){s.likes[p.slug]={on:!!p.on,ts:p.ts||0,name:p.name||NAME241[p.slug]};changed=true;}
  }else if(p.k==='comment'&&p.cid&&p.text){
    if(!s.comments[p.cid]){s.comments[p.cid]={cid:p.cid,slug:p.slug,name:p.name||NAME241[p.slug],text:String(p.text).slice(0,500),ts:p.ts||0};changed=true;}
  }else if(p.k==='del'&&p.cid){
    var curD=s.deleted[p.cid];
    if(!curD||(p.ts||0)>curD.ts){s.deleted[p.cid]={by:p.slug,ts:p.ts||0};changed=true;}
  }
  if(changed)write241('interact241Cache',cache241);
  return changed;
}
function visible241(target){
  var s=slot241(target);
  var likes=Object.keys(s.likes).filter(function(k){return s.likes[k].on;});
  var comments=Object.keys(s.comments).map(function(k){return s.comments[k];})
    .filter(function(c){var d=s.deleted[c.cid];return !(d&&(d.by==='mohammed-fadi-alhaffar'||d.by===c.slug)&&(d.ts||0)>=(c.ts||0));})
    .sort(function(a,b){return (a.ts||0)-(b.ts||0);});
  return {likes:likes,comments:comments};
}
/* ---- الإرسال: مقاطع حضور 84 حرفاً في خانات مستقلة تبقى محفوظة ---- */
var sending241=false,pending241=false;
function broadcast241(force){
  if(sending241){pending241=true;return;}
  var me=own241();if(!me.member||!ownList241.length)return;
  var mark=me.slug+'|'+ownList241.map(function(p){return p.k+p.target+(p.cid||'')+(p.ts||0);}).join(',');
  var sent=read241('interact241Sent',{});
  if(!force&&sent.mark===mark&&Date.now()-(sent.ts||0)<21600000)return;
  sending241=true;
  var jobs=[];
  ownList241.slice(-60).forEach(function(p){
    var payload=b64_241(JSON.stringify(p));
    var hash=hash241(payload),chunks=[];
    for(var j=0;j<payload.length;j+=84)chunks.push(payload.slice(j,j+84));
    chunks.forEach(function(data,i){jobs.push({p:p,hash:hash,i:i,total:chunks.length,data:data});});
  });
  var done=0,failed=0;
  function one(job,cb){
    var slotId=me.id+'-x241-'+job.hash+'-'+job.i;
    var id='x.'+CODE241[me.slug]+'.'+hash241(job.p.target)+'.'+job.i+'.'+job.total+'.'+job.hash+'.'+job.data;
    fetch(FB241+'/'+encodeURIComponent(slotId)+'.json',{method:'PUT',headers:{'Content-Type':'text/plain'},
      body:JSON.stringify({t:'presence',id:id,from:me.name,fromId:slotId,ts:Date.now()})})
      .then(function(r){cb(r.ok);}).catch(function(){cb(false);});
  }
  function next(){
    if(done+failed>=jobs.length){sending241=false;
      if(!failed)write241('interact241Sent',{mark:mark,ts:Date.now()});
      if(pending241){pending241=false;broadcast241(true);}return;}
    var batch=jobs.slice(done+failed,done+failed+8),left=batch.length;
    batch.forEach(function(job){one(job,function(ok){if(ok)done++;else failed++;
      if(--left===0)setTimeout(next,25);});});
  }
  next();
}
function emit241(p){
  apply241(p);
  ownList241.push(p);ownList241=ownList241.slice(-60);
  write241('interact241Own',ownList241);
  broadcast241(true);
  renderAll241();
}
/* ---- الاستقبال: تجميع المقاطع من حضور الجميع ---- */
var partial241={};
function collect241(){
  fetch(FB241+'.json',{cache:'no-cache'}).then(function(r){return r.json();}).then(function(j){
    var changed=false;
    Object.keys(j||{}).forEach(function(k){
      var v=j[k];if(!v||typeof v.id!=='string')return;
      var m=v.id.match(/^x\.([a-z]{2})\.([a-z0-9]+)\.(\d+)\.(\d+)\.([a-z0-9]+)\.([A-Za-z0-9+/=]+)$/);
      if(!m)return;
      var slug=CODE241R[m[1]];if(!slug)return;
      var idx=+m[3],total=+m[4],hash=m[5],data=m[6];
      if(total<1||total>40||idx>=total)return;
      var key=slug+'|'+hash;
      if(!partial241[key])partial241[key]={total:total,parts:{}};
      partial241[key].parts[idx]=data;
      if(Object.keys(partial241[key].parts).length===total){
        var b64='';for(var i=0;i<total;i++)b64+=partial241[key].parts[i];
        try{var p=JSON.parse(unb64_241(b64));
          if(p&&p.slug===slug&&apply241(p))changed=true;}catch(e){}
        delete partial241[key];
      }
    });
    if(changed)renderAll241();
  }).catch(function(){});
}
/* ---- الواجهة ---- */
var css241='.lc241{margin:12px 0;padding:12px;min-height:64px;box-sizing:border-box; /* live247-no-shake-comments: ارتفاع محجوز فلا تقفز الصفحة */border:1px solid rgba(201,162,39,.55);border-radius:14px;text-align:start;font:inherit}'
 +'.lc241-row{display:flex;gap:8px;flex-wrap:wrap}'
 +'.lc241-btn{padding:8px 18px;border:2px solid #1e7a46;border-radius:999px;background:transparent;color:inherit;font:inherit;font-weight:900;cursor:pointer}'
 +'.lc241-btn[aria-pressed="true"]{background:#c62828;border-color:#c62828;color:#fff}'
 +'.lc241-panel{margin-top:10px}.lc241-item{display:flex;gap:10px;padding:9px 0;border-top:1px solid rgba(127,127,127,.3);align-items:flex-start}'
 +'.lc241-ph{width:40px;height:40px;border-radius:50%;object-fit:cover;flex:0 0 40px}'
 +'.lc241-ini{width:40px;height:40px;border-radius:50%;flex:0 0 40px;display:flex;align-items:center;justify-content:center;background:#1e7a46;color:#fff;font-weight:900}'
 +'.lc241-name{font-weight:900}.lc241-date{opacity:.65;font-size:.85em;margin-inline-start:8px}'
 +'.lc241-text{white-space:pre-wrap;word-break:break-word;margin-top:2px}'
 +'.lc241-del{margin-inline-start:auto;border:0;background:transparent;color:#c62828;font:inherit;font-weight:900;cursor:pointer}'
 +'.lc241-form{display:grid;gap:8px;margin-top:10px}'
 +'.lc241-form textarea{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid rgba(127,127,127,.5);border-radius:10px;background:transparent;color:inherit;font:inherit}'
 +'.lc241-submit{justify-self:start;padding:9px 22px;border:0;border-radius:999px;background:#1e7a46;color:#fff;font:inherit;font-weight:900;cursor:pointer}'
 +'.lc241-note{opacity:.75;margin-top:8px}.lc241-empty{opacity:.7;padding:8px 0}';
var st241=document.createElement('style');st241.textContent=css241;document.head.appendChild(st241);
function photo241(slug){
  var me=own241();
  if(me.slug===slug){var own=ls241('sahatiPhoto');if(/^data:image\//.test(own))return own;
    if(slug==='mohammed-fadi-alhaffar')return 'mohammed-fadi-alhaffar.jpg';}
  var cache=read241('sahatiPhotoCache200',{});
  if(cache[slug])return cache[slug];
  if(slug==='mohammed-fadi-alhaffar')return 'mohammed-fadi-alhaffar.jpg';
  return '';
}
function name241(name){try{return window.__name240?window.__name240(name):name;}catch(e){return name;}}
var mounts241=[];
function mount241(host,target){
  var existing241=host?host.querySelector(':scope > .lc241'):null;
  if(!host||(existing241&&!existing241.hasAttribute('data-lc247-placeholder')))return;
  var L=L241[lang241()],me=own241();
  var wrap=existing241||document.createElement('div'); /* live247-no-shake-comments: تبنّي المكان المحجوز نفسه فلا يختفي ولا يقفز */
  wrap.removeAttribute('data-lc247-placeholder');wrap.removeAttribute('aria-hidden');wrap.removeAttribute('style');
  wrap.className='lc241';wrap.setAttribute('data-lc241',target);
  wrap.innerHTML='<div class="lc241-row">'
    +'<button type="button" class="lc241-btn lc241-like" aria-pressed="false"></button>'
    +'<button type="button" class="lc241-btn lc241-toggle" aria-expanded="false"></button></div>'
    +'<div class="lc241-panel" hidden><div class="lc241-list"></div>'
    +(me.member
      ?'<form class="lc241-form"><textarea rows="3" maxlength="500" required placeholder="'+esc241(L.write)+'" aria-label="'+esc241(L.write)+'"></textarea>'
       +'<button type="submit" class="lc241-submit">'+esc241(L.publish)+'</button></form>'
      :'<div class="lc241-note">'+esc241(L.visitor)+'</div>')
    +'</div>';
  if(!existing241)host.appendChild(wrap);
  var likeBtn=wrap.querySelector('.lc241-like'),tog=wrap.querySelector('.lc241-toggle'),
      panel=wrap.querySelector('.lc241-panel'),list=wrap.querySelector('.lc241-list');
  var sig243='';
  function render(){
    var L2=L241[lang241()],me2=own241(),v=visible241(target);
    /* live243-no-shake: لا إعادة بناء قائمة التعليقات إن لم يتغيّر شيء */
    var sigNow243=lang241()+'|'+me2.slug+'|'+v.likes.join(',')+'|'+v.comments.map(function(c){return c.cid+c.ts;}).join(',');
    if(sigNow243===sig243)return;sig243=sigNow243;
    var liked=me2.member&&v.likes.indexOf(me2.slug)>-1;
    likeBtn.textContent=(liked?'❤️':'🤍')+' '+L2.like+(v.likes.length?' ('+v.likes.length+')':'');
    likeBtn.setAttribute('aria-pressed',liked?'true':'false');
    likeBtn.disabled=!me2.member;
    var ta241=wrap.querySelector('.lc241-form textarea');if(ta241)ta241.placeholder=L2.write;
    tog.textContent='💬 '+L2.comments+(v.comments.length?' ('+v.comments.length+')':'');
    list.innerHTML='';
    if(!v.comments.length){var e=document.createElement('div');e.className='lc241-empty';e.textContent=L2.none;list.appendChild(e);}
    v.comments.forEach(function(c){
      var item=document.createElement('div');item.className='lc241-item';
      var ph=photo241(c.slug);
      var head=ph?'<img class="lc241-ph" alt="" src="'+esc241(ph)+'">'
                 :'<span class="lc241-ini">'+esc241((c.name||'?').charAt(0))+'</span>';
      var canDel=me2.member&&(me2.slug==='mohammed-fadi-alhaffar'||me2.slug==='noura'||me2.slug===c.slug); /* live277-owner-rules: محمد ونورا يحذفان أي تعليق مخالف */
      item.innerHTML=head+'<div style="flex:1;min-width:0"><span class="lc241-name"></span>'
        +(c.ts?'<span class="lc241-date">'+esc241(new Date(c.ts).toLocaleDateString(lang241()==='ar'?'ar-EG':lang241(),{year:'numeric',month:'long',day:'numeric'}))+'</span>':'')
        +'<div class="lc241-text"></div></div>'
        +(canDel?'<button type="button" class="lc241-del" aria-label="'+esc241(L2.del)+'">🗑️ '+esc241(L2.del)+'</button>':'');
      item.querySelector('.lc241-name').textContent=name241(c.name||NAME241[c.slug]||'');
      item.querySelector('.lc241-text').textContent=c.text;
      var del=item.querySelector('.lc241-del');
      if(del)del.addEventListener('click',function(){
        emit241({k:'del',target:target,cid:c.cid,slug:me2.slug,name:me2.name,ts:Date.now()});
      });
      list.appendChild(item);
    });
    if(window.__translate229Scan)try{window.__translate229Scan();}catch(e){}
  }
  likeBtn.addEventListener('click',function(){
    var me2=own241();if(!me2.member)return;
    var v=visible241(target);
    emit241({k:'like',target:target,on:v.likes.indexOf(me2.slug)<0,slug:me2.slug,name:me2.name,ts:Date.now()});
  });
  tog.addEventListener('click',function(){
    panel.hidden=!panel.hidden;
    tog.setAttribute('aria-expanded',panel.hidden?'false':'true');
    if(!panel.hidden){render();collect241();}
  });
  var form=wrap.querySelector('.lc241-form');
  if(form)form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var me2=own241();if(!me2.member)return;
    var ta=form.querySelector('textarea'),text=ta.value.trim();
    if(!text)return;
    ta.value='';
    emit241({k:'comment',target:target,cid:'c'+Date.now().toString(36)+hash241(me2.slug+text),
      slug:me2.slug,name:me2.name,text:text.slice(0,500),ts:Date.now()});
    panel.hidden=false;tog.setAttribute('aria-expanded','true');
  });
  mounts241.push({target:target,render:render,wrap:wrap}); /* live247-no-shake-comments */
  render();
}
function renderAll241(){mounts241=mounts241.filter(function(m){return m.wrap&&m.wrap.isConnected;});mounts241.forEach(function(m){m.render();});} /* live247-no-shake-comments: لا تراكم صناديق ميتة */
function memberSlug241(){
  var slug='';try{slug=new URLSearchParams(location.search).get('member')||'';}catch(e){}
  if(CODE241[slug])return slug;
  var h1=document.querySelector('.member-head h1');
  slug=slugOf241(h1?h1.textContent.replace('ساحة ',''):'','');
  return CODE241[slug]?slug:own241().slug;
}
function scan241(){mounts241=mounts241.filter(function(m){return m.wrap&&m.wrap.isConnected;}); /* live247-no-shake-comments */
  document.querySelectorAll('.video-card').forEach(function(card){
    var th=card.querySelector('[data-video]');
    if(th)mount241(card,'vid:'+th.getAttribute('data-video'));
  });
  var ms=memberSlug241();
  document.querySelectorAll('.article200[data-aid]').forEach(function(art){
    mount241(art,'art:'+ms+':'+art.getAttribute('data-aid'));
  });
}
ownList241.forEach(apply241);
scan241();collect241();broadcast241(false);
setInterval(function(){scan241();collect241();},4000);
if('MutationObserver' in window){
  var t241=null;
  new MutationObserver(function(){clearTimeout(t241);t241=setTimeout(scan241,60);}) /* live247-no-shake-comments: رجوع فوري إن أعيد رسم مقال */
    .observe(document.documentElement,{childList:true,subtree:true});
}
window.__interact241={visible:visible241,collect:collect241,scan:scan241};
})();
