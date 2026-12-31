/* البث المباشر — بنية بسيطة واحدة:
   المضيف/الضيف: إطار push مخفي بصرياً يفتح الكاميرا بنفسه
   (&webcam&autostart&autoplay&playsinline&hidehome&nomirror)، وإطار scene لعرض المسرح،
   وإطار director مخفي بلا كاميرا لإدارة قائمة الانتظار فقط.
   لا تفتح الصفحة الأم الكاميرا أبداً، فلا تنافس بين مستهلكَين
   للكاميرا على أندرويد، ولا حيل خارجية تعدّل المسرح أو الصورة. */
(function () {
  'use strict';
  var ROOM = 'sahatiArena8Kq4Zx7Pm2Nv9Rt5Wy'; /* 29 حرفاً: VDO يرفض أسماء الغرف فوق 30 ويعرض نافذة إنجليزية بيضاء فوق المقعد */
  var PASS = 'L9pQ4xZ7mK2vN8rT5wY3bH6sD1fG';
  var HOST = 'محمد فادي الحفّار';
  var HOST_STREAM = 'sahatiHost';
  var VDO = 'https://vdo.ninja/';

  var role = '';
  var liveMode = 'visual';
  var pushFrame = null;
  var sceneFrame = null;
  var directorFrame = null;
  var poll = null;
  var micOn = true;
  var admitted = {};
  var guestMic = {};

  /* live286-guest-control: المضيف (أي عضو صاحب بثه) يتحكم بكل ضيف
     على مسرحه من بلاطته نفسها وبكل الأشكال: كتم/فتح الميكروفون،
     وإنزال الضيف من المسرح دون إنهاء البث. الأمر يركب قناة مقاطع
     الحضور المثبتة نفسها (live235) فيصل الضيف وكل المشاهدين،
     فيُكتم صوته فعلاً عنده وتختفي بلاطته عند الجميع، ويبقى
     مشاهداً يكتب بالشات. الإعادة من قائمة الضيوف عند المضيف. */
  var guestCtl286 = {}; /* streamId -> {muted,removed,ts} */
  var guestCtlSeen286 = {};
  var hostMuted286 = false; /* كتم المضيف لي يبقى حتى يفتحه هو */
  var L286 = {
    ar:{mute:'كتم ميكروفون الضيف',unmute:'فتح ميكروفون الضيف',remove:'إنزال الضيف من المسرح',restore:'إعادة الضيف إلى المسرح',mutedByHost:'كتم المضيف ميكروفونك',removedByHost:'أنزلك المضيف من المسرح، تبقى مشاهداً'},
    en:{mute:'Mute guest microphone',unmute:'Unmute guest microphone',remove:'Remove guest from stage',restore:'Return guest to stage',mutedByHost:'The host muted your microphone',removedByHost:'The host removed you from the stage; you remain a viewer'},
    it:{mute:'Silenzia il microfono dell’ospite',unmute:'Riattiva il microfono dell’ospite',remove:'Rimuovi l’ospite dal palco',restore:'Riporta l’ospite sul palco',mutedByHost:'L’host ha silenziato il tuo microfono',removedByHost:'L’host ti ha rimosso dal palco; resti spettatore'},
    ru:{mute:'Выключить микрофон гостя',unmute:'Включить микрофон гостя',remove:'Убрать гостя со сцены',restore:'Вернуть гостя на сцену',mutedByHost:'Ведущий выключил ваш микрофон',removedByHost:'Ведущий убрал вас со сцены; вы остаётесь зрителем'},
    he:{mute:'השתקת מיקרופון האורח',unmute:'ביטול השתקת מיקרופון האורח',remove:'הורדת האורח מהבמה',restore:'החזרת האורח לבמה',mutedByHost:'המארח השתיק את המיקרופון שלך',removedByHost:'המארח הוריד אותך מהבמה; אתה נשאר צופה'},
    de:{mute:'Gastmikrofon stummschalten',unmute:'Gastmikrofon einschalten',remove:'Gast von der Bühne entfernen',restore:'Gast auf die Bühne zurückholen',mutedByHost:'Der Host hat dein Mikrofon stummgeschaltet',removedByHost:'Der Host hat dich von der Bühne entfernt; du bleibst Zuschauer'},
    fr:{mute:'Couper le micro de l’invité',unmute:'Rétablir le micro de l’invité',remove:'Retirer l’invité de la scène',restore:'Remettre l’invité sur scène',mutedByHost:'L’hôte a coupé votre micro',removedByHost:'L’hôte vous a retiré de la scène ; vous restez spectateur'},
    uk:{mute:'Вимкнути мікрофон гостя',unmute:'Увімкнути мікрофон гостя',remove:'Прибрати гостя зі сцени',restore:'Повернути гостя на сцену',mutedByHost:'Ведучий вимкнув ваш мікрофон',removedByHost:'Ведучий прибрав вас зі сцени; ви залишаєтеся глядачем'}
  };
  function lang286(){var L='ar';try{L=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||document.documentElement.lang||'ar';}catch(e){}L=String(L).slice(0,2).toLowerCase();return L286[L]?L:'ar';}
  function clean286(id){return String(id||'').replace(/[-_]/g,'');}
  function ctl286(id){return guestCtl286[clean286(id)]||{};}
  function myMember286(){try{return localStorage.getItem('sahatiMemberId')||'';}catch(e){return '';}}
  function sendGuestCtl286(streamId,patch){
    if(role!=='host')return;
    var id=clean286(streamId); if(!id||id===clean286(HOST_STREAM))return;
    var cur=Object.assign({},ctl286(id),patch,{ts:Date.now()});
    guestCtl286[id]=cur; window.__live286GuestCtl=guestCtl286;
    var m={t:'guest286',id:'guest286-'+session124+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),
      target:id,muted:!!cur.muted,removed:!!cur.removed,from:myChatName124(),fromId:myMember286(),ts:cur.ts};
    guestCtlSeen286[m.id]=1;
    fbPut124(m.id,m);
    /* أوامر المخرج أيضاً حيث تنفع: الكتم عند VDO، والإنزال إلغاء تفعيل */
    post(directorFrame,{action:'mic',target:id,value:!cur.muted});
    if(cur.removed){post(directorFrame,{action:'deactivateQueuedGuest',target:id});
      post(directorFrame,{function:'deactivateQueuedGuest',target:id});}
    if(cur.removed&&window.__sahatiStageGuests){
      window.__sahatiStageGuests=String(window.__sahatiStageGuests).split(',').filter(function(g){return clean286(g)!==id;}).join(',');
      if(sceneFrame)sceneFrame.src=sceneSrc();
    }
    refreshRemotes164(); syncGuestControls286(); requestGuestList();
  }
  function applyGuestCtl286(m){
    if(!m||m.t!=='guest286'||!m.target)return;
    if(m.id&&guestCtlSeen286[m.id])return;
    if(m.id)guestCtlSeen286[m.id]=1;
    if((m.ts||0)<channelStart124-5000)return;
    var id=clean286(m.target),prev=ctl286(id);
    if(prev.ts&&(m.ts||0)<prev.ts)return;
    guestCtl286[id]={muted:!!m.muted,removed:!!m.removed,ts:m.ts||Date.now()};
    window.__live286GuestCtl=guestCtl286;
    if(role==='guest'&&id===clean286(pushStreamId)){
      if(m.removed){
        hostMuted286=false;
        try{sessionStorage.removeItem('liveGuestStarted');}catch(e){}
        var mode286=liveMode;
        endLive(true);
        startLive('viewer',mode286);
        setStatus(L286[lang286()].removedByHost);
        return;
      }
      hostMuted286=!!m.muted;
      micOn=!m.muted;
      if(window.__live161AudioTrack)window.__live161AudioTrack.enabled=micOn;
      post(pushFrame,{mic:micOn});
      if(micBtn){micBtn.textContent=micOn?'🎙️ الميكروفون':'🔇 صامت';
        micBtn.style.background=micOn?'#0b6e4f':'#b00020';}
      if(m.muted)setStatus(L286[lang286()].mutedByHost);
    }
    if(m.removed&&window.__sahatiStageGuests){
      window.__sahatiStageGuests=String(window.__sahatiStageGuests).split(',').filter(function(g){return clean286(g)!==id;}).join(',');
      if(sceneFrame&&role!=='guest')sceneFrame.src=sceneSrc();
    }
    refreshRemotes164(); syncGuestControls286();
  }
  function guestIds286(){
    var ids=[];
    String(window.__sahatiStageGuests||'').split(',').filter(Boolean)
      .concat(window.__remote164Listing||[]).forEach(function(g){
        g=clean286(g);
        if(g&&g!==clean286(HOST_STREAM)&&g!==clean286(pushStreamId)&&ids.indexOf(g)<0&&!ctl286(g).removed)ids.push(g);
      });
    return ids;
  }
  function syncGuestControls286(){
    var stage=document.getElementById('live-stage');
    document.querySelectorAll('.live286-guest-ctl').forEach(function(el){el.remove();});
    if(!stage||role!=='host')return;
    var T=L286[lang286()],sr=stage.getBoundingClientRect();
    guestIds286().forEach(function(id,i){
      var v=stage.querySelector('video[data-remote164="'+id+'"]');
      var seat=v?(+v.dataset.seat169||i+1):i+1;
      var left,top;
      if(v){left=v.style.left||'0%';top=v.style.top||'0%';}
      else{
        var circle=stage.querySelector('.live-audio-circle[data-seat="'+seat+'"]');
        if(circle){var cr=circle.getBoundingClientRect();
          left=((cr.left-sr.left)/Math.max(1,sr.width)*100)+'%';
          top=((cr.top-sr.top)/Math.max(1,sr.height)*100)+'%';}
        else{var seats=seats184();if(!seats[seat])return;
          left=seats[seat][0]+'%';top=seats[seat][1]+'%';}
      }
      var muted=!!ctl286(id).muted;
      var box=document.createElement('div');
      box.className='live286-guest-ctl';box.dataset.guest286=id;box.dataset.seat286=String(seat);
      box.style.cssText='position:absolute;left:'+left+';top:'+top+';transform:translate(6px,6px);z-index:10006;display:flex;gap:5px;direction:ltr';
      function mk(icon,label,bg,fn){
        var b=document.createElement('button');b.type='button';b.textContent=icon;
        b.setAttribute('aria-label',label);b.title=label;
        b.style.cssText='width:36px;height:36px;border-radius:50%;border:2px solid rgba(255,255,255,.9);background:'+bg+';color:#fff;font-size:17px;line-height:1;cursor:pointer;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.45);-webkit-tap-highlight-color:transparent;touch-action:manipulation';
        b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();fn();},true);
        b.addEventListener('pointerdown',function(ev){ev.stopPropagation();},true);
        return b;
      }
      var mb=mk(muted?'🔇':'🎙️',muted?T.unmute:T.mute,muted?'rgba(176,0,32,.92)':'rgba(11,107,58,.92)',
        function(){sendGuestCtl286(id,{muted:!muted});});
      mb.className='live286-mute';mb.dataset.muted286=muted?'1':'0';
      var rb=mk('⬇️',T.remove,'rgba(176,0,32,.92)',
        function(){sendGuestCtl286(id,{removed:true,muted:true});});
      rb.className='live286-remove';
      box.appendChild(mb);box.appendChild(rb);stage.appendChild(box);
    });
  }
  window.__live286SendGuestCtl=sendGuestCtl286;
  window.__live286SyncGuestControls=syncGuestControls286;
  window.__live286ApplyGuestCtl=applyGuestCtl286;
  if(!window.__live286Timer)window.__live286Timer=setInterval(syncGuestControls286,700);
  var statusEl = null;
  var guestsEl = null;
  var chatLogEl = null;
  var micBtn = null;
  var frontCamBtn = null;
  var backCamBtn = null;
  var facingMode = 'user';
  var pushName = '';
  var canvas161=null,sdk161=null,srcStream161=null,srcVid161=null,raf161=0,canvasState161=''; /* live161-canvas-crop */
  var twoGen280=0; /* live280-two-pictures */
  var pushStreamId = '';
  var pushQueued = false;  var hostingOpen = true;  var layoutBtn = null;  var gridEl = null;  var photoEl = null;  var layoutListening = false; var stageEl = null;
  /* live124: تحت البث نظيف — عودة للمعاينة + عدد + شات + إعجاب فقط.
     الشات/الإعجاب/الحضور عبر عقدة messages في Firebase (القابلة للكتابة
     كالدعوات)، فتصل المضيف والضيف والمشاهد معاً. */
  var FB124 = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/messages';
  var countEl = null, likeBtn124 = null, likeCount124 = 0, likeSeen124 = {};
  var chatSeen124 = {}, hereMap124 = {}, session124 = 's' + Math.random().toString(36).slice(2, 10);
  var fbEs124 = null, heartbeat124 = null, appliedShape124 = '', previewEl124 = null, channelStart124 = 0;

  function myName() {
    try { return localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || ''; }
    catch (e) { return ''; }
  }
  function videoOff() {
    var c = document.querySelector('input[name="live-camera"]:checked');
    return liveMode === 'audio' || !!(c && c.value === 'off');
  }
  function setStatus(text) { if (statusEl) statusEl.textContent = text; }
  function post(frame, msg) {
    if (frame && frame.contentWindow) frame.contentWindow.postMessage(msg, '*');
  }
  function chatFrame() { return directorFrame || pushFrame || sceneFrame; }

  function frame(id, src, title, css) {
    var f = document.createElement('iframe');
    f.id = id;
    f.title = title;
    f.src = src;
    f.allow = 'camera *; microphone *; autoplay; fullscreen; display-capture';
    f.setAttribute('allowfullscreen', '');
    f.style.cssText = css;
    return f;
  }
  function btn(text, bg, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.style.cssText = 'background:' + bg + ';color:#fff;border:0;border-radius:999px;' +
      'padding:.45rem .8rem;font:inherit;font-size:.85rem;line-height:1.2;font-weight:800;cursor:pointer;margin:0;min-height:2.35rem;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;white-space:nowrap';
    b.onclick = fn;
    return b;
  }

  /* روابط VDO: كل إطار له وظيفة واحدة فقط. &nomirror يلغي انعكاس المعاينة الافتراضي فيظهر النص صحيحاً لا معكوساً. */
  /* live120 تأطير طبيعي: مصدر الكاميرا عريض (16:9 غالباً) وcover داخل
     مقعد مربع يقصّ الجانبين فيكبر الوجه 1.78 مرة عن عرضه الكامل.
     الحل الوسط: عنصر الفيديو بارتفاع 75% من المقعد (82% في الأحادي)
     متمركزاً على خلفية سوداء، فيُقصّ جانباً أقل ويصغر الوجه ربعاً،
     بلا أشرطة بيضاء وبلا تصغير الصورة إلى 56% كما في contain الكامل. */
  /* live127: تأطير طبيعي بلا قصّ في المقاعد الطويلة (contain). live123: هندسة المقاعد المرئية الخمس بالنسب المئوية (المضيف أولاً)،
     والحد الأقصى للاستضافة المرئية عشرة أشخاص مع المضيف. */
  var SEATS123 = {
    '1': [[0, 0, 100, 100]],
    '11': [[0, 0, 100, 100]], /* live178-tv-single live179-tv-experimental: تجربة 1 */
    '12': [[0, 0, 50, 100], [50, 0, 50, 100]], /* live179-tv-experimental: تجربة 2 */
    '13': [[0, 0, 66.667, 100], [66.667, 0, 33.333, 50], [66.667, 50, 33.333, 50]], /* live179-tv-experimental: تجربة 3 */
    '14': [[0, 0, 50, 50], [50, 0, 50, 50], [0, 50, 50, 50], [50, 50, 50, 50]], /* live179-tv-experimental: تجربة 4 */
    '15': [[0, 0, 50, 100], [50, 0, 25, 50], [75, 0, 25, 50], [50, 50, 25, 50], [75, 50, 25, 50]], /* live179-tv-experimental: تجربة 5 */
    '16': [[0, 0, 33.333, 50], [33.333, 0, 33.333, 50], [66.667, 0, 33.333, 50], [0, 50, 33.333, 50], [33.333, 50, 33.333, 50], [66.667, 50, 33.333, 50]], /* live179-tv-experimental: تجربة 6 */
    '17': [[0, 16.667, 50, 66.667], [50, 0, 25, 33.333], [75, 0, 25, 33.333], [50, 33.333, 25, 33.333], [75, 33.333, 25, 33.333], [50, 66.667, 25, 33.333], [75, 66.667, 25, 33.333]] /* live209-six-guests-half: محمد 26 كانون الأول 05:56-05:57 صورتي نصف الشاشة والنصف الثاني مربعين مربعين مربعين بالطول، وكل مقعد 4/5 كالشكل الرئيسي فالصورة طبيعية بلا قص ولا مد، والأسود فوق صورة المضيف قد اللي تحتها */, /* live179-tv-experimental: تجربة 7 */
    '18': [[0, 0, 25, 50], [25, 0, 25, 50], [50, 0, 25, 50], [75, 0, 25, 50], [0, 50, 25, 50], [25, 50, 25, 50], [50, 50, 25, 50], [75, 50, 25, 50]], /* live179-tv-experimental: تجربة 8 حد أقصى */
    '20': [[0, 0, 100, 100]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '21': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '22': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26], [75.5, 17.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '23': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26], [75.5, 17.5, 23, 13.26], [75.5, 31.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '24': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26], [75.5, 17.5, 23, 13.26], [75.5, 31.5, 23, 13.26], [75.5, 45.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '25': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26], [75.5, 17.5, 23, 13.26], [75.5, 31.5, 23, 13.26], [75.5, 45.5, 23, 13.26], [75.5, 59.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '26': [[0, 0, 100, 100], [75.5, 3.5, 23, 13.26], [75.5, 17.5, 23, 13.26], [75.5, 31.5, 23, 13.26], [75.5, 45.5, 23, 13.26], [75.5, 59.5, 23, 13.26], [75.5, 73.5, 23, 13.26]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '27': [[0, 0, 100, 100], [78.7, 3.0, 19.77, 11.4], [78.7, 15.2, 19.77, 11.4], [78.7, 27.4, 19.77, 11.4], [78.7, 39.6, 19.77, 11.4], [78.7, 51.8, 19.77, 11.4], [78.7, 64.0, 19.77, 11.4], [78.7, 76.2, 19.77, 11.4]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '28': [[0, 0, 100, 100], [80.8, 2.8, 17.69, 10.2], [80.8, 13.8, 17.69, 10.2], [80.8, 24.8, 17.69, 10.2], [80.8, 35.8, 17.69, 10.2], [80.8, 46.8, 17.69, 10.2], [80.8, 57.8, 17.69, 10.2], [80.8, 68.8, 17.69, 10.2], [80.8, 79.8, 17.69, 10.2]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '29': [[0, 0, 100, 100], [82.55, 2.5, 15.95, 9.2], [82.55, 12.5, 15.95, 9.2], [82.55, 22.5, 15.95, 9.2], [82.55, 32.5, 15.95, 9.2], [82.55, 42.5, 15.95, 9.2], [82.55, 52.5, 15.95, 9.2], [82.55, 62.5, 15.95, 9.2], [82.55, 72.5, 15.95, 9.2], [82.55, 82.5, 15.95, 9.2]], /* live232-fullscreen-host: وضع ملء الشاشة، المضيف قد الشاشة وعمود الضيوف راكب فوق صورته */
    '2': [[0, 0, 50, 100], [50, 0, 50, 100]],
    '3': [[0, 0, 50, 100], [50, 0, 50, 50], [50, 50, 50, 50]],
    '4': [[0, 0, 50, 50], [50, 0, 50, 50], [0, 50, 50, 50], [50, 50, 50, 50]],
    /* live124 تصحيح محمد: المضيف والضيف العلوي ثلاثة أرباع الشاشة
       مناصفة (نصف العرض × ثلاثة أرباع الارتفاع)، والثمانية الباقون
       تحت في ربع الارتفاع (ربع العرض × ثُمن الارتفاع لكلٍّ). */
    '10': [[0, 0, 50, 50], [50, 0, 50, 50], /* live162-ten-half: نصف علوي للاثنين ونصف سفلي للثمانية */
           [0, 50, 25, 25], [25, 50, 25, 25], [50, 50, 25, 25], [75, 50, 25, 25],
           [0, 75, 25, 25], [25, 75, 25, 25], [50, 75, 25, 25], [75, 75, 25, 25]]
  };
  var MAX_HOSTING123 = 10;
  function isExperimental179(sh){return ['11','12','13','14','15','16','17','18','20','21','22','23','24','25','26','27','28','29'].indexOf(String(sh||shape123()))>-1;} /* live232-fullscreen-host */ /* live179-tv-experimental */
  function experimentalAspect179(sh){return ({'11':'4/5','12':'8/5','13':'6/5','14':'4/5','15':'8/5','16':'6/5','17':'16/15' /* live209-six-guests-half */,'18':'8/5','20':'215/466','21':'215/466','22':'215/466','23':'215/466','24':'215/466','25':'215/466','26':'215/466','27':'215/466','28':'215/466','29':'215/466'}) /* live232-fullscreen-host: مسرح ملء الشاشة بنسبة الهاتف */[String(sh||shape123())]||'1/1';} /* live179-tv-experimental: كل مقعد 4/5 */
  window.__sahatiLive179=true;window.__sahatiLive180=true;window.__sahatiLive181=true;window.__sahatiLive182=true;window.__sahatiLive183=true;window.__sahatiLive184=true; /* live184-close-no-invite live184-three-division */ /* live182-guest-sees-both-presence live183-invite-no-401 */
  window.__sahatiMaxHosting = MAX_HOSTING123;
  function shape123() {
    var sh = document.body.dataset.liveShape || '4';
    try { if (sessionStorage.getItem('liveGuestStarted') === '1') sh = document.body.dataset.liveShape || sessionStorage.getItem('liveGuestShape') || localStorage.getItem('liveChosenShape') || '4'; } catch (e) {} /* live164-guest-shape */
    if (sh === 'solo') sh = '1';
    return SEATS123[sh] ? sh : '4';
  }
  function frameCss() {
    var sh = shape123();
    var base = 'html,body{margin:0!important;padding:0!important;overflow:hidden!important;background:#000!important}' +
      '#gridlayout,.vidcon,div{background-color:#000!important}';
    if (videoOff()) {
      return btoa(base + 'video{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:cover!important;object-position:center!important}');
    }
    /* live130 (fit130): المقعد الطويل (شخصان، مضيف 3، علويّا العشرة)
       تملأ صورته المستطيل كله طولاً وعرضاً؛ بمصدر مربع يقصّ cover
       جانبي الخلفية فقط وتبقى الجبهة والذقن كاملتين. المقعد المربع
       (واحد/أربعة وضيفا 3) يبقى contain ‏84% كما صار ممتازاً عند محمد. */
    var tall130 = sh === '2' || (sh === '3' && role === 'host') || (sh === '10' && role === 'host');
    /* live140: المقعد المربع في 3/4 كان وجهه كبيراً مقصوصاً على هاتف
       محمد (08:11 CET) رغم contain 84%: مصدر مربع يُقصّ من كاميرا
       عمودية فيملأ الوجه الإطار. الآن مصدر 4:5 (dims140) وعنصر 64%
       متمركز على أسود فيظهر الوجه كاملاً طبيعياً؛ الواحد يبقى 84%
       كما أكده ممتازاً، والطويل cover كما هو. */
    var square140 = sh === '4' || (sh === '3' && role === 'guest');
    var fit130 = 'cover'; var sq157 = sh === '1' || sh === '4' || (sh === '3' && role === 'guest'); var sz130 = 100; var szH157 = 100; var off130 = 0; var offT157 = 0; /* live158-match-preview: عنصر 100% فقط كالمعاينة، قصّ cover واحد لا قصّان */
    return btoa(base + '#gridlayout{height:100%!important}.vidcon{height:100%!important;overflow:hidden!important}.holder{top:0!important;height:100%!important}' +
      'video{position:absolute!important;left:' + off130 + '%!important;top:' + offT157 + '%!important;width:' + sz130 + '%!important;height:' + szH157 + '%!important;max-width:' + sz130 + '%!important;max-height:' + szH157 + '%!important;object-fit:' + fit130 + '!important;object-position:center!important;background:#000!important}');
  }
  /* مشهد VDO: كل حاوية فيديو تُفرض على مقعدها بالنسب الدقيقة، فلا
     شبكة منتظمة تكسر تقسيمي 3 و10. ترتيب الحاويات ترتيب view:
     المضيف ثم الضيوف بترتيب قبولهم. */
  function sceneCss() {
    var base = 'html,body{margin:0!important;padding:0!important;overflow:hidden!important;background:#000!important}' +
      '#gridlayout,.vidcon,div{background-color:#000!important}';
    if (videoOff()) return frameCss();
    var sh = shape123(), seats = SEATS123[sh];
    var css = base +
      '#gridlayout{position:relative!important;width:100%!important;height:100%!important}' +
      '.container_holder_video{position:absolute!important;transition:none!important;overflow:hidden!important;background:#000!important}' +
      '.holder{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;overflow:hidden!important}';
    seats.forEach(function (seat, i) {
      var wide = seat[2] > seat[3];
      var small130 = seat[3] <= 12.5;
      var tall130 = seat[3] >= 50 && seat[2] / seat[3] <= 0.75;
      var square140 = (sh === '4') || (sh === '3' && i > 0); /* live140: مقاعد 3/4 المربعة 64% contain، والواحد 84% */
      var vh = 100; var vw130 = 100; /* live158-match-preview: مشهد 100% كالمعاينة */
      var fit130 = 'cover'; /* live156-fill-no-bars */
      var vt = (100 - vh) / 2; var vl130 = (100 - vw130) / 2;
      css += '.container_holder_video:nth-child(' + (i + 1) + '){left:' + seat[0] + '%!important;top:' + seat[1] +
        '%!important;width:' + seat[2] + '%!important;height:' + seat[3] + '%!important}' +
        '.container_holder_video:nth-child(' + (i + 1) + ') video{position:absolute!important;left:' + vl130 + '%!important;top:' + vt +
        '%!important;width:' + vw130 + '%!important;height:' + vh + '%!important;max-width:' + vw130 + '%!important;max-height:' + vh + '%!important;object-fit:' + fit130 + '!important;object-position:center!important;background:#000!important}';
    });
    return btoa(css);
  }
  /* live146 (dims146) جذر قصّ المصدر: معامل نسبة-مفروضة في VDO.Ninja
     قيد نسبة دقيق على طلب الكاميرا، فيقصّ المتصفح حساس الكاميرا
     العمودي إلى النسبة المطلوبة (مربع 1 أو 0.75 أو 0.8) قبل أن
     تصلنا الصورة أصلاً — فيملأ الوجه الإطار المقصوص ويظهر زوماً
     مهما فعلنا بالعرض، وتصغير العنصر (live145) صغّر الصورة كلها
     إلى ثلث المقعد وبقي الوجه مقصوصاً داخلها. العلاج من المنبع:
     حذف نسبة-مفروضة نهائياً، وwidth/height حدّان أقصيان فقط
     (maximum) لا أبعاد دقيقة، بحدود توافق اتجاه المقعد، فيصل
     الإطار الكامل كما تراه كاميرا الهاتف بلا قصّ، ثم يملأ العنصر
     مقعده 100% cover فيقصّ العرضُ فقط فرقَ نسبة المقعد الصغير. */
  /* live151-no-double-zoom: مقعد طويل contain بارتفاع كامل بلا قص (هاتف محمد 13:19)؛ وقفزة الزوم بعد ثانيتين (هاتف محمد 11:24، شكل 4):
     وجه طبيعي أولاً ثم زوم يثبت. السبب: حدود أفقية 1280x720 للمقاعد
     المربعة تطلب من كاميرا هاتف عمودية إطاراً أفقياً، فيبدأ المسار
     عمودياً طبيعياً ثم يعيد المتصفح/VDO التفاوض بعد ~ثانيتين إلى
     وضع مقصوص فيكبر الوجه. التثبيت من أول ثانية: حدود عمودية طبيعية
     واحدة لكل الأشكال 1/2/3/4/10 كما يظهر أولاً، وجودة ومعدل إطارات
     ثابتان، فلا تبديل طبقة/أبعاد ولا إعادة تفاوض. الصورة تملأ مقعدها
     كاملة cover كما live146، بلا تصغير عنصر. */
  function dims132() {
    /* live151-no-double-zoom: جذرا الدبل زوم كانا (1) قيود أبعاد/نسبة
       تفرض على الكاميرا قصّاً بعد أول رفة طبيعية، و(2) معاملات تكيّف/
       تحجيم في الدفع والمشهد تبدّل الطبقة خطوة ثانية. العلاج: كاميرا
       طبيعية كما تفتح، بلا أي قيد أبعاد أو نسبة أو زوم أو تحجيم في
       رابطي الدفع والمشهد؛ العرض contain 100% بلا قصّ وجه. */
    /* live156-fixed-frame-true-zoom: مصدر أوسع يملأ الكادر الثابت؛
       مقعد مربع/عريض من مشهد أفقي كامل فالوجه أصغر ومشهد أوسع،
       ومقعد طويل من عمودي. حدّان أقصيان فقط بلا نسبة مفروضة. */
    var sh154 = shape123();
    var tall154 = sh154 === '2' || (sh154 === '3' && role === 'host') || (sh154 === '10' && role === 'host');
    /* live160-stage-16x9: المسرح كله 16:9 وتوزيع المقاعد كما هو؛
       مصدر كل مقعد بنسبة مقعده داخل المسرح فيملأ بلا أشرطة وبقصّ
       واحد فقط: 1 و4 وضيفا 3 بنسبة 16:9، نصفا 2 ومضيف 3 بنسبة
       8:9، علويّا 10 بنسبة 32:27، وضيوف 10 السفليون 2:1 وسطاً
       لأن مقعدهم 32:9 ولا يُعرف ترتيب الضيف عند بدء الدفع. */
    var sh159=shape123();
    if(sh159==='2'||(sh159==='3'&&role==='host'))return '&width=960&height=1080'; /* live168-frozen161 */ /* live160-natural-source: حدان أقصيان بلا قيد نسبة دقيق يقص الحساس */
    if(sh159==='10')return role==='host'?'&width=1280&height=1080':'&width=1440&height=720'; /* live168-frozen161 */
    return '&width=1280&height=720';
  }
  function zoom151Own() { try { localStorage.removeItem('live151Zoom'); } catch (e) {} return 1; } /* live158-natural-tv: لا زوم نهائياً */
  function zoom151Seat(i) { return 1; } /* live158-natural-tv */

  /* live161-canvas-crop: قصّ مركزي واحد عبر Canvas بأبعاد ثابتة بنسبة
     المقعد. المعاينة (live-stage-fix) ترسم القصّ نفسه، والبث يرسل
     مخرجات Canvas عبر VDO.Ninja SDK، فلا يفتح إطار VDO الكاميرا
     بنفسه ولا يقصّ الحساس بمعاملاته. أكبر مستطيل من المصدر بنسبة
     الإطار، مركزاً، زوم افتراضي 1، بلا contain/fill/transform. */
  function spotLayout184(total){if(parseInt(shape123(),10)>=20)return null; /* live232-fullscreen-host: لا تكبير نصف شاشة بوضع ملء الشاشة */ var spot=window.__live184Spot;if(spot==null||spot<0||spot>=total||total<4)return null;var rem=total-1,rows=Math.ceil(rem/2),aspect=rows<=2?1.6:16/15,spotH=rows<=2?100:200/3,remH=100/rows,seats=[],others=[],i;for(i=0;i<total;i++)if(i!==spot)others.push(i);seats[spot]=[0,(100-spotH)/2,50,spotH];others.forEach(function(seatIdx,idx){var row=Math.floor(idx/2),col=idx%2,x=50+col*25;if(rem%2===1&&idx===rem-1)x=62.5;seats[seatIdx]=[x,row*remH,25,remH];});return{aspect:aspect,seats:seats};} /* live184-spotlight-half: المكبّر نصف الشاشة والباقون بالنصف الثاني، وكل مقعد 4/5 فلا تتغير مقاييس الصورة */
  window.__live184SpotLayout=spotLayout184;
  function seats184(){var base=SEATS123[shape123()];var sp=isExperimental179()?spotLayout184(base.length):null;if(sp)return sp.seats;if(shape123()==='12'){var W195=(window.__live195Stage&&window.__live195Stage.width)||Math.min(window.innerWidth*0.98,560),H195=(window.__live195Stage&&window.__live195Stage.height)||Math.max(1,window.innerHeight/2-54),h195=Math.min(100,(W195/2/0.8)/H195*100),t195=(100-h195)/2;return [[0,t195,50,h195],[50,t195,50,h195]];}return base;} /* live195-main-shape-everywhere: محمد 23:24-23:25 الشاشة الرئيسية نفسها تنجاب قدامها تانية وتالتة ورابعة بنفس المقاسات، شكل ما يتغير من قرنة لقرنة؛ مربعا الشخصين 4/5 كالفرادي متوسّطين بمساحة نص الشاشة فالخطوط السود صغيرة متل الفرادي */ /* live184-spotlight-half */
  function ownSeat164(){var seats=seats184();return seats[role==='host'?0:Math.min(1,seats.length-1)];} /* live164-seat-order: المضيف أولاً يساراً عند الجميع والضيف في المقعد التالي يميناً */
  function seatRatio161(){if(parseInt(shape123(),10)>=20)return 215/466; /* live263-natural-camera: لوحة ملء الشاشة بنسبة الهاتف الطويلة فلا قصّ ثانٍ عند العرض */ if(isExperimental179())return 0.8; /* live195-main-shape-everywhere: كل مربع بكل التقسيمات 4/5 كالشكل الفرادي الرئيسي */ /* live179-tv-experimental */ if(shape123()==='11')return 0.8; /* live178-tv-single: إطار 4/5 */ var seat=ownSeat164();return seat[2]/seat[3]; /* live161-square-stage */}
  function ideal161(){var sh=shape123();if(parseInt(sh,10)>=20)return{width:720,height:1280}; /* live266-camera-portrait: عمودي 9/16 ككاميرا الهاتف، كتفان وصدر */if(sh==='2'||(sh==='3'&&role==='host'))return{width:1152,height:1440}; /* live170-tall-wide-source: مصدر واسع كالرباعية لا قصّ حساس ضيق */if(sh==='10')return role==='host'?{width:1080,height:1620}:{width:1600,height:900};return{width:1440,height:1800};} /* live260-clarity: محمد 28 كانون الأول 00:07 صورته بالواتساب واضحة وبالبث مغبشة، المشكلة من برمجيات البث لا إضاءته؛ طلب دقة كاميرا أعلى ما يتحمله الهاتف */ /* live161-square-stage live168-frozen161: كاميرا المجمّدة حرفياً */
  function stopCanvas161(){if(raf161)cancelAnimationFrame(raf161);raf161=0;srcVid161=null;twoGen280++;try{if(window.__live280StreetStream)window.__live280StreetStream.getTracks().forEach(function(t){try{t.stop();}catch(e){}});}catch(e){}window.__live280StreetStream=null;window.__live280StreetVid=null;if(window.__live261){window.__live261.on=false;window.__live261.street='off';} /* live280-two-pictures */if(sdk161){try{sdk161.stopPublishing&&sdk161.stopPublishing();}catch(e){}try{sdk161.disconnect&&sdk161.disconnect();}catch(e){}sdk161=null;}if(srcStream161){srcStream161.getTracks().forEach(function(t){t.stop();});srcStream161=null;}}
  function loadSdk161(){return new Promise(function(res,rej){if(window.VDONinjaSDK)return res();var sc=document.createElement('script');sc.src='https://sdk.vdo.ninja/vdoninja-sdk.min.js';sc.onload=function(){window.VDONinjaSDK?res():rej(new Error('sdk missing'));};sc.onerror=rej;document.head.appendChild(sc);});}

  /* live181-channel-flag-bars: شريطا شاشة التجربة عند محمد 15:13-15:16 —
     فوق أخضر من لون الموقع مكتوب بالذهبي «قناة المنهج الكوني القرآني»
     عند الجميع، وتحت أبيض نصفين: العلم مرسوماً و«القناة الأولى» مع صفة
     البلد المختار. المضيف وحده يختار علمه وعلم ضيفه لأنه يعرف دولته،
     ويصل اختياره إلى الضيف برسالة flags181. مقاييس الصورة لا تُلمس. */
  var DEMONYM181={KURD:'الكردية',SY:'السورية',IL:'الإسرائيلية',DZ:'الجزائرية',IT:'الإيطالية',US:'الأمريكية',SA:'السعودية',AE:'الإماراتية',GB:'البريطانية',KR:'الكورية الجنوبية',KP:'الكورية الشمالية',ZA:'الجنوب أفريقية',BA:'البوسنية',MK:'المقدونية',ME:'المونتينيغرية',PS:'الفلسطينية',AF:'الأفغانية',AM:'الأرمنية',AT:'النمساوية',KZ:'الكازاخية',UZ:'الأوزبكية',TM:'التركمانية',TJ:'الطاجيكية',KG:'القيرغيزية',PE:'البيروفية',KM:'القمرية',EU:'الأوروبية',XK:'الكوسوفية',VA:'الفاتيكانية',TW:'التايوانية',HK:'الهونغ كونغية',MO:'الماكاوية',PR:'البورتوريكية',GL:'الغرينلاندية',FO:'الفاروية',SJ:'السفالباردية',AQ:'القطبية الجنوبية'};
  function countryName181(code){if(code==='KURD')return 'كردستان';try{return new Intl.DisplayNames(['ar'],{type:'region'}).of(code)||code;}catch(e){return code;}}
  function demonym181(code){
    code=String(code||'SY').toUpperCase();
    if(DEMONYM181[code])return DEMONYM181[code];
    var n=countryName181(code).replace(/^جمهورية\s+/,'').replace(/^مملكة\s+/,'');
    if(/ية$/.test(n))return n.indexOf('ال')===0?n:'ال'+n;
    if(/يا$/.test(n))n=n.slice(0,-2)+'ية';
    else if(/ة$/.test(n))n=n.slice(0,-1)+'ية';
    else if(/ا$/.test(n))n=n.slice(0,-1)+'ية';
    else if(/ي$/.test(n))n=n+'ة';
    else n=n+'ية';
    return n.indexOf('ال')===0?n:'ال'+n;
  }
  function flagEmoji181(code){if(String(code).toUpperCase()==='KURD')return '☀️';return String(code||'SY').toUpperCase().replace(/./g,function(c){return String.fromCodePoint(127397+c.charCodeAt(0));});}
  function seatFlags181(){
    if(window.__live181SeatFlags)return window.__live181SeatFlags;
    try{var f=JSON.parse(localStorage.getItem('live181SeatFlags')||'{}');window.__live181SeatFlags=f&&typeof f==='object'?f:{};}
    catch(e){window.__live181SeatFlags={};}
    return window.__live181SeatFlags;
  }
  function flagForSeat181(i){return seatFlags181()[i]||seatFlags181()[String(i)]||'SY';}
  function drawFlagHalf181(ctx,x,y,w,h,code){ /* live187-bars-equal-flag-inside: محمد 18:42 العلم أصغر من الخط، داخل المستطيل لا ملزوق بأطرافه */
    var padX=Math.round(w*0.14),padY=Math.round(h*0.17),fw=w-padX*2,fh=h-padY*2;
    if(String(code).toUpperCase()==='KURD'){ /* live187-flags-wanted-only: العلم الكردي مرسوماً أحمر أبيض أخضر وشمس صفراء */
      ctx.save();ctx.beginPath();ctx.rect(x+padX,y+padY,fw,fh);ctx.clip();
      ctx.fillStyle='#ed2024';ctx.fillRect(x+padX,y+padY,fw,fh/3);
      ctx.fillStyle='#fff';ctx.fillRect(x+padX,y+padY+fh/3,fw,fh/3);
      ctx.fillStyle='#278e43';ctx.fillRect(x+padX,y+padY+fh*2/3,fw,fh/3);
      ctx.fillStyle='#fdb813';ctx.beginPath();ctx.arc(x+w/2,y+h/2,fh*0.21,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#fdb813';ctx.lineWidth=Math.max(2,fh*0.045);
      for(var ri=0;ri<21;ri++){var ra=ri*Math.PI*2/21;ctx.beginPath();ctx.moveTo(x+w/2+Math.cos(ra)*fh*0.23,y+h/2+Math.sin(ra)*fh*0.23);ctx.lineTo(x+w/2+Math.cos(ra)*fh*0.34,y+h/2+Math.sin(ra)*fh*0.34);ctx.stroke();}
      ctx.restore();return {x:x+padX,y:y+padY,w:fw,h:fh,padX:padX,padY:padY};}
    ctx.save();ctx.beginPath();ctx.rect(x+padX,y+padY,fw,fh);ctx.clip();
    ctx.font=Math.round(fh*1.55)+'px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';
    var em=flagEmoji181(code),tw=ctx.measureText(em).width||fh;
    ctx.translate(x+w/2,y+h/2);ctx.scale(fw/Math.max(tw,1),1);
    ctx.fillText(em,0,fh*0.06);ctx.restore();
    return {x:x+padX,y:y+padY,w:fw,h:fh,padX:padX,padY:padY};
  }
  function drawBottomBar181(ctx,W,y0,botH,code){
    ctx.fillStyle='#14915e';ctx.fillRect(0,y0,W,botH); /* live181: خلفية الشريطين خضراء فاتحة كلون الترويسة، لا بيضاء ولا غامقة */
    ctx.fillStyle='#c9a227';ctx.fillRect(0,y0,W,3);
    var flag187=drawFlagHalf181(ctx,0,y0,W/2,botH,code); /* live187-bars-equal-flag-inside */
    ctx.fillStyle='#ffe9a8';ctx.textAlign='center';ctx.textBaseline='middle';
    var label='القناة '+demonym181(code) /* live189-channel-label: محمد 19:33 كلمة «الأولى» تُلغى بالمرة — القناة الليبية، القناة الأمريكية، القناة الإسرائيلية */,fs=Math.min(botH*0.52,W/13);
    ctx.font='900 '+fs+'px Arial, sans-serif';
    while(ctx.measureText(label).width>W*0.46&&fs>10){fs*=0.92;ctx.font='900 '+fs+'px Arial, sans-serif';}
    ctx.fillText(label,W*0.75,y0+botH/2+1);
    return flag187;
  }
  function drawBars181(ctx,W,H,dy,dh,code){
    /* live189-picture-down-no-black: محمد 19:31 — خط أسود فوق الشريط
       الأخضر السفلي؛ الصورة تُنزَّل ضمن الإطار نفسه بلا لعب بالزوم
       حتى تلتصق بالشريط السفلي فيزول الفراغ. ارتفاع الشريطين يبقى
       كما كان قبل التنزيل تماماً (من موضع الصورة القديم)، فلا يكبر
       الشريط العلوي ولا يتغير مقاس الصورة. */
    var dyOld189=Math.max(0,(H-dh)*0.32);
    var topH=Math.min(Math.round(H*0.22),Math.max(Math.round(dyOld189),72)); /* live195-main-shape-everywhere: الشريطان كما الفرادي تماماً */
    var botH=topH; /* live187-bars-equal-flag-inside: محمد 18:42 الشريطان الأخضران قد بعض بتصغير اللي تحت، اللي فوق ممتاز لا يُكبَّر */
    ctx.fillStyle='#14915e';ctx.fillRect(0,0,W,topH);
    ctx.fillStyle='#c9a227';ctx.fillRect(0,topH-3,W,3);
    ctx.fillStyle='#ffe9a8';ctx.textAlign='center';ctx.textBaseline='middle';
    var fs=Math.min(topH*0.62,W/10);
    ctx.font='900 '+fs+'px Arial, sans-serif';
    while(ctx.measureText('قناة المنهج الكوني القرآني').width>W*0.94&&fs>10){fs*=0.92;ctx.font='900 '+fs+'px Arial, sans-serif';}
    ctx.fillText('قناة المنهج الكوني القرآني',W/2,topH/2+1);
    var flagBox187=drawBottomBar181(ctx,W,H-botH,botH,code);
    return {topH:topH,botH:botH,flag:code,flagBox:flagBox187,label:'القناة '+demonym181(code),picDy:Math.round(dy),picDh:Math.round(dh),blackBelow189:Math.max(0,Math.round((H-botH)-(dy+dh))),blackAbove190:Math.max(0,Math.round(dy-topH)),blackBelow190:Math.max(0,Math.round((H-botH)-(dy+dh)))}; /* live187-bars-equal-flag-inside live189-picture-down-no-black live190-picture-centered */
  }

  function ownSeatIndex181(){var seats=SEATS123[shape123()];return role==='host'?0:Math.min(1,seats.length-1);}
  var lastFlagsSent181=0;
  function sendFlags181(force){ /* live181-channel-flag-bars: اختيار المضيف وحده يصل الضيف */
    if(role!=='host'||videoOff()||!isExperimental179())return;
    var now=Date.now();if(!force&&now-lastFlagsSent181<8000)return;lastFlagsSent181=now;
    var id='flags181-'+session124+'-'+now.toString(36);
    fbPut124(id,{t:'flags181',id:id,flags:seatFlags181(),from:myChatName124(),ts:now});
  }
  window.__live181SetSeatFlag=function(seat,code){
    var f=seatFlags181();f[seat]=String(code||'SY').toUpperCase();window.__live181SeatFlags=f;
    try{localStorage.setItem('live181SeatFlags',JSON.stringify(f));}catch(e){}
    sendFlags181(true);
  };
  window.__live181SeatFlagsGet=seatFlags181;
  window.__live181Demonym=demonym181;
  window.__live181DrawBars=drawBars181;
  window.__live181DrawBottomBar=drawBottomBar181;
  function startCanvas161(canvas,name,streamId){
    stopCanvas161();canvas161=canvas;canvasState161='starting';window.__live161Canvas=canvasState161;window.__live162Canvas=canvasState161;
    var R=seatRatio161(),W=parseInt(shape123(),10)>=20?720:((isExperimental179()||R>=0.6)?1080:360), /* live269-back-send: لوحة ملء الشاشة 720 بدل 1080x2341 فلا تتجمد الصورة وتشتغل */ /* live260-clarity: لوحة البث 1080 بدل 960 */ /* live194-two-half-screen */H=Math.max(2,Math.round(W/R)); /* live171-tall-natural: Canvas طويل 360x720 حتى يصل إطاره للطرف الآخر */canvas.width=W;canvas.height=H; /* live168-frozen161 */
    var ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;try{ctx.imageSmoothingQuality='medium';}catch(e260){} /* live269-back-send: تنعيم أخف */ /* live260-clarity */ ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
    var vid=document.createElement('video');vid.muted=true;vid.playsInline=true;vid.autoplay=true;srcVid161=vid; /* live280-guest-flip */
    var ideal=ideal161();
    navigator.mediaDevices.getUserMedia({video:parseInt(shape123(),10)>=20?{facingMode:facingMode,width:{ideal:720},height:{ideal:1280},aspectRatio:{ideal:9/16},resizeMode:'none',frameRate:{ideal:30,max:30}}:{facingMode:facingMode,width:{ideal:ideal.width},height:{ideal:ideal.height},aspectRatio:{ideal:R<0.6?0.8:ideal.width/ideal.height},frameRate:{ideal:30,max:30}},audio:true}) /* live266-camera-portrait: طلب عمودي صريح، لا أفقي يصير شريطاً */ /* live260-clarity */ /* live175-upright-no-rotate: نسبة عمودية للمقعد الطويل */.then(function(stream){
      srcStream161=stream;try{if(window.__live238OnStream)window.__live238OnStream(stream);}catch(e238){} /* live238-record: تيار جديد يصل التسجيل فلا ينقطع الصوت */try{var tr176=stream.getVideoTracks()[0],cap176=tr176.getCapabilities?tr176.getCapabilities():null;if(cap176&&cap176.zoom&&isFinite(cap176.zoom.min))tr176.applyConstraints({advanced:[{zoom:cap176.zoom.min}]}).catch(function(){});}catch(e176){} /* live176-zoom-out: أبعد زوم تتيحه الكاميرا إن وجد */vid.srcObject=stream;vid.onloadedmetadata=function(){vid.play().catch(function(){});};return vid.play().catch(function(){return new Promise(function(r){setTimeout(r,300);});}); /* live263-record-not-black: تشغيل مصدر الكاميرا مضمون وإلا لوحة سوداء وتسجيل أسود */
    }).then(function(){
      var lastDraw170=0;var draw=function(ts170){if(canvas161!==canvas)return;if(parseInt(shape123(),10)>=20&&ts170&&ts170-lastDraw170<41){raf161=requestAnimationFrame(draw);return;} /* live269-back-send: رسم ملء الشاشة بسقف 24 إطاراً بالثانية */ if(R<0.6&&parseInt(shape123(),10)<20&&ts170&&ts170-lastDraw170<100) /* live263-natural-camera: ملء الشاشة رسم كامل السرعة */{raf161=requestAnimationFrame(draw);return;}lastDraw170=ts170||0; /* live171-tall-natural: رسم أخف حتى يصل الإطار */var swap289=!!(window.__live261&&window.__live261.on&&window.__live261.swapped289&&window.__live280StreetVid&&window.__live280StreetVid.videoWidth);var vid280=swap289?window.__live280StreetVid:(srcVid161||vid);var sw=vid280.videoWidth,sh=vid280.videoHeight; /* live280-guest-flip */
        if(sw&&sh){var cw,ch,src171=vid280,sw171=sw,sh171=sh; /* live280-guest-flip */ /* live175-upright-no-rotate: لا دوران أبداً، محتوى المصدر قائم كما هو ولو أبعاده أفقية */
          /* live176-zoom-out live175-smooth-fill live171-tall-single: إبعاد الزوم شوي — الإطار كاملاً أصغر فيظهر الجسم أكثر كالفيديوهات الطبيعية، بلا قصّ وجه ولا مدّ ولا خطوط ولا وجه مكرر؛ ما حوله غسل لوني ناعم مموّه بقوة */
          var zoom176=(isExperimental179()?0.94:(R<0.6?0.88:0.94)),fit176=Math.min(W/sw171,H/sh171)*zoom176,dw176=sw171*fit176,dh176=sh171*fit176,dx176=(W-dw176)/2,dy176=(H-dh176)*0.32,blur176=Math.max(24,Math.round(W/6)),sx266=0,sy266=0,scw266=sw171,sch266=sh171;
          /* live266-camera-portrait: هاتف محمد 12:45 — التيار أفقي فصار
             contain شريطاً وسطياً ووجهاً ضخماً مقصوص الذقن. ملء الشاشة:
             قصّ عمودي وسطي 3/4 من الأفقي (أو الإطار العمودي كاملاً)
             مرسوم بعرض 78% فقط ومتموضع أعلى الوسط، فالوجه والكتفان
             والصدر بنسب طبيعية أصغر، والضبابي من نفس التيار يملأ
             الباقي — لا أشرطة ولا وجه يملأ العرض. */
          var rot266=0;
          if(parseInt(shape123(),10)>=20){
            /* live266-camera-portrait: تصحيح محمد — الوجه مو ضخم،
               مقصوص: الهاتف عمودي والتيار أفقي، الكاميرا مخربطة
               بين الطول والعرض. إن اختلف اتجاه التيار عن اتجاه
               الشاشة نرسمه مدوّراً 90 درجة فيظهر الإطار العمودي
               كاملاً بلا قصّ، بعرض 78% وأعلى الوسط. */
            var scrPortrait266=true;
            try{scrPortrait266=(window.screen&&screen.height&&screen.width)?screen.height>=screen.width:window.innerHeight>=window.innerWidth;}catch(e266){} /* live280-guest-flip: لوحة المفاتيح تصغّر النافذة فلا تدير الصورة ولا تسوّدها */
            if((sw171>sh171&&scrPortrait266)||(sw171<sh171&&!scrPortrait266)){
              rot266=(sw171>sh171)?Math.PI/2:-Math.PI/2;
            }
            /* live267-fill-screen: محمد 28 كانون الأول 13:03 وافق تملأ
               الشاشة بنفس المواصفات والدقة وبلا زوم. الإطار المدوّر
               كاملاً contain بأقصى مقاس: العرض حتى 100% والارتفاع حتى
               100%، أيهما يحدّ أولاً، متمركزاً؛ الضبابي يملأ الحواف
               الباقية فقط. لا قصّ ولا تكبير فوق إطار الكاميرا. */
            /* live268-full-bleed: محمد 28 كانون الأول 13:27 — فراغ
               كبير فوقه وتحته مرفوض. cover على اللوحة الطويلة:
               الصورة تملأ العرض والارتفاع كاملين بلا فراغ ولا
               أشرطة، بلا مدّ (النسبة محفوظة). القصّ من الجوانب/
               الخلفية فقط؛ أفقياً الوجه متمركز، وعمودياً البؤرة
               أعلى الوسط (32%) فلا يُقصّ جبين ولا ذقن، والقصّ
               الأكبر من الأسفل. التسجيل يرسم اللوحة نفسها فيطابق. */
            var effW268=rot266?sh171:scw266,effH268=rot266?sw171:sch266;
            var fit268=Math.max(W/effW268,H/effH268);
            dw176=Math.round(effW268*fit268);dh176=Math.round(effH268*fit268);
            dx176=Math.round((W-dw176)/2);dy176=Math.round((H-dh176)*0.32);
          }
          if(isExperimental179()&&parseInt(shape123(),10)<20){var barH189= /* live233-true-fullscreen */Math.min(Math.round(H*0.22),Math.max(Math.round(dy176),72)); /* live195-main-shape-everywhere */ /* live194-two-half-screen */dy176=barH189+Math.max(0,(H-2*barH189-dh176)/2);} /* live190-picture-centered: محمد 19:52 — توسيط الصورة بين الشريطين بنفس مقاسها وزومها، فالخط الأسود فوقها قد اللي تحتها تماماً (حل وسط) */
          /* live177-no-blur-fill: المقعد الطويل بلا تشفير/غسل فوق الصورة وتحتها — خلفية خضراء داكنة صلبة بنفس حجم الصورة وموضعها وزومها، بلا قصّ ولا مدّ ولا وجه مكرر؛ المربعات كما هي */
          if(parseInt(shape123(),10)>=20&&dw176>=W&&dh176>=H){/* live269-back-send: الصورة cover تملأ اللوحة كلها، الخلفية الضبابية تحتها غير مرئية فرسمها كل إطار هدر يجمّد الصورة */}else if((R<0.6||isExperimental179())&&parseInt(shape123(),10)<20){ctx.fillStyle='#04150d'; /* live263-natural-camera: ملء الشاشة خلفيته ضبابية مموّهة من نفس الصورة */ /* live179-tv-experimental: بلا تشفير */ctx.fillRect(0,0,W,H);}else{ /* live178-tv-single: بلا تشفير */
          var bg176=Math.max(W/sw171,H/sh171)*1.18,bw176=sw171*bg176,bh176=sh171*bg176;
          ctx.save();try{ctx.filter='blur('+blur176+'px)';}catch(e176){}
          ctx.drawImage(src171,0,0,sw171,sh171,(W-bw176)/2,(H-bh176)/2,bw176,bh176);
          ctx.restore();ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fillRect(0,0,W,H);}
          if(rot266){ctx.save();ctx.translate(dx176+dw176/2,dy176+dh176/2);ctx.rotate(rot266);
            ctx.drawImage(src171,0,0,sw171,sh171,-dh176/2,-dw176/2,dh176,dw176);ctx.restore();}
          else ctx.drawImage(src171,sx266,sy266,scw266,sch266,dx176,dy176,dw176,dh176); /* live266-camera-portrait: تدوير الاتجاه */
          var bars181=(isExperimental179()&&parseInt(shape123(),10)<20)?drawBars181(ctx,W,H,dy176,dh176,flagForSeat181(ownSeatIndex181())):null;
          /* live261-two-pictures: محمد 28 كانون الأول 08:13 — الخلفية كبيرة (الاحتفالات أمامه ويشوف الشاشة طبيعي) ووشّه بمربع صغير 4/5 بمقاس صحيح متل ضيف، مرسوم على اللوحة نفسها فالضيوف والتسجيل المحفوظ يشوفوا الصورة المركبة */
          try{var fv261=swap289?(srcVid161||vid):(window.__live280StreetVid||window.__live261FaceVid);if(window.__live261&&window.__live261.on&&fv261&&fv261.videoWidth>16&&fv261.readyState>=2){ /* live280-two-pictures: وجهه الأمامي كبير والشارع الخلفي صغير */
            /* live283-live-rule: صورة الشارع الصغيرة على يسار شاشة
               المضيف فوق أيقونات مشاركة/قلب/إعجاب (#live235-icons
               يساراً أسفل ملء الشاشة)، بعيدة عن صف الشات وخدمات.
               لوحة المضيف معروضة معكوسة scaleX(-1) فاليسار على
               شاشته هو يمين اللوحة؛ الضيف/التسجيل يريانها يميناً.
               كبسها يكبّرها من نفس المرساة (تكبر لأعلى ويميناً على
               شاشته) وكبسة ثانية ترجعها صغيرة لمكانها فوق الأيقونات.
               بملء الشاشة قاعها فوق قمة عمود الأيقونات (92+190+12)
               مهما كان طول الشاشة، وبالشكل العادي قاعها أسفل المسرح
               فوق صف الشات. */ 
            var big280=!!window.__live261.enlarged;var fw261=Math.round(W*(big280?0.62:0.26)),fh261=Math.round(fw261*1.25),fx261=W-fw261-Math.round(W*0.03),bot283=(parseInt(shape123(),10)>=20)?Math.round(H*(1-294/Math.max(480,window.innerHeight||915))):H-Math.round(H*0.03),fy261=Math.max(Math.round(H*0.12),bot283-fh261);if(window.__live261.pos283){fx261=Math.max(0,Math.min(W-fw261,Math.round(window.__live261.pos283.x*W)));fy261=Math.max(0,Math.min(H-fh261,Math.round(window.__live261.pos283.y*H)));} /* live283-live-rule: مكان السحب يبقى، مقيّداً داخل اللوحة/الشاشة */
            var fr261=0.8,vr261=fv261.videoWidth/fv261.videoHeight,cw261=fv261.videoWidth,ch261=fv261.videoHeight;
            if(vr261>fr261)cw261=Math.round(ch261*fr261);else ch261=Math.round(cw261/fr261);
            ctx.save();ctx.beginPath();
            if(ctx.roundRect)ctx.roundRect(fx261,fy261,fw261,fh261,18);else ctx.rect(fx261,fy261,fw261,fh261);
            ctx.clip(); /* live280-two-pictures: الشارع طبيعي بلا عكس للضيوف والتسجيل */
            ctx.drawImage(fv261,(fv261.videoWidth-cw261)/2,(fv261.videoHeight-ch261)/2,cw261,ch261,fx261,fy261,fw261,fh261);
            ctx.restore();ctx.save();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=Math.max(3,Math.round(W*0.004));
            ctx.beginPath();if(ctx.roundRect)ctx.roundRect(fx261,fy261,fw261,fh261,18);else ctx.rect(fx261,fy261,fw261,fh261);ctx.stroke();ctx.restore();
            window.__live261.rect={x:fx261,y:fy261,w:fw261,h:fh261,canvasW:W,canvasH:H,enlarged:big280,spot283:'left-above-icons'}; /* live283-live-rule */window.__live261.street='on';window.__live261.face='main';
          }}catch(e261){} /* live181-channel-flag-bars live233-true-fullscreen: لا شريط قناة ولا أخضر بوضع ملء الشاشة، عند المضيف والضيف */
            window.__live162Source={bars181:bars181,w:sw171,h:sh171,canvasW:W,canvasH:H,ratio:R,mode:(isExperimental179()?'tv179':(shape123()==='11'?'tv178':(R<0.6?'tall177':'zoom176'))),noBlur177:(R<0.6||isExperimental179()),tv178:shape123()==='11',tv179:isExperimental179(),experimental179:isExperimental179(),upright173:true,zoom176:zoom176,fgRatio176:+(dw176/W).toFixed(3),contain263:parseInt(shape123(),10)>=20,fg263:{x:Math.round(dx176),y:Math.round(dy176),w:Math.round(dw176),h:Math.round(dh176)},blurBg263:parseInt(shape123(),10)>=20,fg266:{x:Math.round(dx176),y:Math.round(dy176),w:Math.round(dw176),h:Math.round(dh176),wRatio:+(dw176/W).toFixed(3)},src266:{x:sx266,y:sy266,w:scw266,h:sch266},landscape266:sw171>sh171,portrait266:true,rotated266:!!rot266,rotDeg266:Math.round(rot266*180/Math.PI),fill267:true,fullBleed268:true,smooth269:{canvasW:W,canvasH:H,fpsCap:24,blurSkippedWhenCover:parseInt(shape123(),10)>=20&&dw176>=W&&dh176>=H},fg268:{x:Math.round(dx176),y:Math.round(dy176),w:Math.round(dw176),h:Math.round(dh176),wRatio:+(dw176/W).toFixed(3),hRatio:+(dh176/H).toFixed(3),covers:dw176>=W&&dh176>=H,dx:Math.round(dx176),dy:Math.round(dy176)}}; /* live268-full-bleed */
          window.__live161Source=window.__live162Source;}
        raf161=requestAnimationFrame(draw);};
      draw();
      var capTr260=canvas.captureStream(24).getVideoTracks()[0];try{capTr260.contentHint='motion';} /* live269-back-send: 24 إطاراً وحركة قبل دقة زائدة تجمّد */catch(e260){} /* live260-clarity: تفضيل الدقة على السلاسة */ var out=new MediaStream([capTr260]);
      srcStream161.getAudioTracks().forEach(function(t){t.enabled=micOn;out.addTrack(t);});
      window.__live161AudioTrack=srcStream161.getAudioTracks()[0]||null;
      return loadSdk161().then(function(){
        sdk161=new window.VDONinjaSDK({password:PASS,salt:'vdo.ninja',host:'wss://apibackup.vdo.ninja'}) /* live164-seat-order: نفس إشارة المشهد */;
        return sdk161.connect().then(function(){return sdk161.joinRoom({room:ROOM});}).then(function(){return sdk161.publish(out,{streamID:String(streamId) /* live164-seat-order */,label:name});}); /* live168-frozen161 */
      });
    }).then(function(){canvasState161='publishing';window.__live161Canvas=canvasState161;window.__live162Canvas=canvasState161;refreshRemotes164();try{sdk161.addEventListener('videoaddedtoroom',function(ev){var d=ev.detail||ev;var id=String(d.streamID||'').replace(/[-_]/g,'');if(/^guest[a-z0-9]+$/i.test(id)){window.__remote164Listing=[...new Set((window.__remote164Listing||[]).concat([id]))];refreshRemotes164();}});}catch(e){} /* live169-remote-retry */ try{sdk161.addEventListener('listing',function(ev){var d=ev.detail||ev;var list=d.list||d.raw||[];var ids=[];var walk=function(x){if(!x)return;if(typeof x==='string'){if(/^guest[a-z0-9]+$/i.test(x))ids.push(x);return;}if(Array.isArray(x)){x.forEach(walk);return;}if(typeof x==='object'){if(x.streamID&&/^guest[a-z0-9]+$/i.test(x.streamID))ids.push(x.streamID);Object.keys(x).forEach(function(k){if(/^guest[a-z0-9]+$/i.test(k))ids.push(k);walk(x[k]);});}};walk(list);ids=[...new Set(ids)];window.__remote164Listing=ids;ids.forEach(function(g,i){ensureRemote164(g,i+1);});});}catch(e){} /* live164-listing */
                if(!window.__remote164Timer)window.__remote164Timer=setInterval(refreshRemotes164,3000); /* live164-remote-retry */}) /* live164-seat-order */
    .catch(function(e){canvasState161='fallback:'+String(e&&e.message||e);window.__live161Canvas=canvasState161;window.__live162Canvas=canvasState161;
      /* رجوع آمن لإطار VDO حتى لا ينكسر البث إن تعذر SDK */
      if(canvas.isConnected&&pushFrame===canvas){var f=frame('live-push-frame',pushSrc(name,streamId,pushQueued),'كاميرتي',canvas.style.cssText);canvas.replaceWith(f);pushFrame=f;}});
  }

  var remote164={};
  function remoteFrames169(v){return !!(v&&v.videoWidth>16&&v.readyState>=2);} /* إطار 2x2 ليس صورة */ /* live169-remote-retry */
  function showRemote169(v){if(remoteFrames169(v)){v.style.opacity='1';v.dataset.frames169='1';}} /* live169-remote-retry: لا فيديو أسود فوق الزائد/المشهد قبل وصول صورة */
  function attachRemote169(v,stream){if(!stream)return;if(v.srcObject!==stream)v.srcObject=stream;v.play().catch(function(){});showRemote169(v);}
  function ensureRemote164(streamId,seatIndex){ /* live164-seat-order live169-remote-retry: صورة الطرف الآخر مباشرة في مقعدها، وإعادة اشتراك إن طُلب قبل نشره */
    streamId=String(streamId||'').replace(/[-_]/g,''); if(!streamId||streamId===String(pushStreamId).replace(/[-_]/g,''))return;
    var stage=document.getElementById('live-stage'); if(!stage)return;
    var seat=seats184()[seatIndex];
    if(!seat&&parseInt(shape123(),10)>=20&&seatIndex>=1)seat=[75.5,3.5+(seatIndex-1)*14,23,13.26]; /* live249-guest-seat-fullscreen: مقعد الضيف بعمود ملء الشاشة ولو لم يكبر الشكل بعد من 20 */
    if(!seat)return; /* live184-spotlight-half */
    var v=remote164[streamId];
    if(!v){v=document.createElement('video');v.autoplay=true;v.playsInline=true;v.dataset.remote164=streamId;v.style.cssText='position:absolute;display:block;background:transparent;z-index:6;object-fit:cover;pointer-events:none;opacity:0';v.addEventListener('loadeddata',function(){showRemote169(v);});v.addEventListener('playing',function(){showRemote169(v);});stage.appendChild(v);remote164[streamId]=v;}
    v.dataset.seat169=String(seatIndex);v.style.objectFit='cover';v.style.background='transparent';v.style.setProperty('z-index',parseInt(shape123(),10)>=20?'10':'6','important'); /* live249-guest-seat-fullscreen: فوق صورة المضيف الكاملة */
    v.style.setProperty('object-fit','cover','important'); /* live249-guest-seat-fullscreen: صورة المضيف تملأ شاشة الضيف بلا أشرطة سوداء */
    if(parseInt(shape123(),10)>=20&&seatIndex>=1){v.style.setProperty('outline','3px solid rgba(255,255,255,.85)','important');v.style.setProperty('outline-offset','-3px','important');v.style.setProperty('border-radius','10px','important');v.style.setProperty('box-sizing','border-box','important');} /* live249: إطار مقعد الضيف باين فوق صورة المضيف */ /* live195-main-shape-everywhere: صورة الضيف بمربعه الرئيسي كالفرادي */
    v.style.setProperty('left',seat[0]+'%','important');v.style.setProperty('top',seat[1]+'%','important');v.style.setProperty('width',seat[2]+'%','important');v.style.setProperty('height',seat[3]+'%','important'); /* live164-seat-order */
    showRemote169(v);
    if(!sdk161||canvasState161!=='publishing')return;
    var now169=Date.now();
    if(v.dataset.viewing164&&remoteFrames169(v))return;
    /* live249-guest-seat-fullscreen: إعادة الاشتراك كل 4 ثوانٍ كانت تقتل
       مسار الضيف (ended) قبل ما توصل صورته فيبقى 2x2 شفافاً والمضيف
       يسمعه ولا يشوف مقعده. لا قطع إلا لمسارات منتهية فعلاً وبعد مهلة. */
    var tracks249=v.srcObject?v.srcObject.getTracks():[];
    var live249=tracks249.some(function(t){return t.readyState==='live';});
    /* live280-guest-flip: مسارات منتهية = اشتراك ميت؛ إعادة الاشتراك
       فوراً لا بعد 8-20 ثانية شاشة سوداء بلا صوت */
    if(v.dataset.viewing164&&tracks249.length&&!live249){delete v.dataset.viewing164;delete v.dataset.viewAt169;v.style.opacity='0';}
    else if(v.dataset.viewing164&&live249&&now169-(+v.dataset.viewAt169||0)<20000)return;
    else if(v.dataset.viewing164&&now169-(+v.dataset.viewAt169||0)<8000)return;
    if(v.dataset.viewing164&&sdk161.stopViewing){try{sdk161.stopViewing(streamId);}catch(e){}}
    if(v.srcObject)tracks249.forEach(function(t){if(t.readyState==='ended')try{v.srcObject.removeTrack(t);}catch(e){}});
    v.dataset.viewing164='1';v.dataset.viewAt169=String(now169);
    if(!v.dataset.track169){v.dataset.track169='1';try{sdk161.addEventListener('track',function(ev){var d=ev.detail||ev;if(d.streamID===streamId&&d.track){if(!v.srcObject)v.srcObject=new MediaStream();v.srcObject.getTracks().forEach(function(t){if(t.kind===d.track.kind&&t.readyState==='ended')try{v.srcObject.removeTrack(t);}catch(e){}});if(v.srcObject.getTracks().indexOf(d.track)<0)v.srcObject.addTrack(d.track); /* live249-guest-seat-fullscreen */v.play().catch(function(){});showRemote169(v);}});}catch(e){}}
    try{Promise.resolve(sdk161.view(streamId,{audio:true,video:true})).then(function(pc){
      if(!pc)return;
      if(window.MediaStream&&pc instanceof MediaStream){attachRemote169(v,pc);return;}
      if(pc.ontrack!==undefined)pc.ontrack=function(ev){if(ev.streams&&ev.streams[0])attachRemote169(v,ev.streams[0]);else if(ev.track){if(!v.srcObject)v.srcObject=new MediaStream();v.srcObject.addTrack(ev.track);v.play().catch(function(){});}};
      try{(pc.getReceivers?pc.getReceivers():[]).forEach(function(r){if(r.track){if(!v.srcObject)v.srcObject=new MediaStream();if(v.srcObject.getTracks().indexOf(r.track)<0)v.srcObject.addTrack(r.track);}});v.play().catch(function(){});showRemote169(v);}catch(e){}
    }).catch(function(){delete v.dataset.viewing164;});}catch(e){delete v.dataset.viewing164;}
  }
  function refreshRemotes164(){if((role==='guest'||role==='viewer')&&(!window.__shape164At||Date.now()-window.__shape164At>4000)){window.__shape164At=Date.now();fetch(FB124.replace(/messages$/,'presence/mohammed-fadi-alhaffar')+'.json').then(function(r){return r.json();}).then(function(v){var m=v&&String(v.id||'').match(/(visual|audio)(\d+)/);var suf183=v&&String(v.id||'').match(/~183\.(\d+)\.([A-Za-z-]+)\.[A-Za-z0-9_-]+(?:\.(\d+))?/);if(suf183&&suf183[3]!=null){var hostSpot184=parseInt(suf183[3],10)-1;if(window.__live184HostSpot!==hostSpot184){window.__live184HostSpot=hostSpot184;window.__live184Spot=hostSpot184;}} /* live184-spotlight-half: تكبير المضيف يصل الضيف */var hostShape182=suf183?suf183[1]:((v&&v.shape)?String(v.shape):(m?m[2]:null));if(suf183){var fl183={};suf183[2].split('-').forEach(function(c,i){fl183[i]=c;});window.__live181SeatFlags=fl183;}else if(v&&v.flags&&typeof v.flags==='object')window.__live181SeatFlags=v.flags; /* live183-invite-no-401: الشكل والأعلام من ذيل معرّف الحضور لا حقول زائدة ترفضها القواعد */ /* live182-guest-sees-both-presence: أعلام المضيف من حضوره لا من messages المرفوضة */if(hostShape182&&SEATS123[hostShape182]){var cur180=shape123();if(isExperimental179(cur180)&&isExperimental179(hostShape182)&&parseInt(hostShape182,10)<parseInt(cur180,10)&&parseInt(cur180,10)<20&&parseInt(hostShape182,10)<20){ /* live232-fullscreen-host: دخول ملء الشاشة والخروج منه يصلان الضيف والمشاهد دائماً *//* live180-guest-sees-both: معرّف الدعوة بشكلها الأول لا يصغّر التجربة عند الضيف بعد تكبير المضيف لها، وإلا غطّت صورته صورة المضيف ورأى حاله بس */}else if(hostShape182!==cur180){try{sessionStorage.setItem('liveGuestShape',hostShape182);localStorage.setItem('liveChosenShape',hostShape182);}catch(e){}applyShapeLive124(hostShape182);refreshRemotes164();}}}) /* live182-guest-sees-both-presence: شكل المضيف الحالي من نبض حضوره ويُطبق كاملاً عند الضيف، لا dataset وحده */.catch(function(){});} /* live164-host-shape */try{if(pushFrame&&pushFrame.tagName==='CANVAS'){pushFrame.style.zIndex=(role==='guest'&&parseInt(shape123(),10)>=20)?'7':'3'; /* live232-fullscreen-host: صورة الضيف بعموده فوق صورة المضيف الكاملة */ var __os=ownSeat164();pushFrame.style.setProperty('left',__os[0]+'%','important');pushFrame.style.setProperty('top',__os[1]+'%','important');pushFrame.style.setProperty('width',__os[2]+'%','important');pushFrame.style.setProperty('height',__os[3]+'%','important');}}catch(e){} /* live164-reposition */
    syncExperimental179(); /* live249-guest-seat-fullscreen: كبّر الشكل قبل رسم مقاعد الضيوف لا بعدها */
    var guests=String(window.__sahatiStageGuests||'').split(',').filter(Boolean).map(function(g){return String(g).replace(/[-_]/g,'');});
    var desired169={};
    if(role==='guest'){desired169[String(HOST_STREAM).replace(/[-_]/g,'')]=0;ensureRemote164(HOST_STREAM,0);}
    guests=guests.filter(function(g){return !ctl286(g).removed;}); /* live286-guest-control */ guests.forEach(function(g,i){desired169[g]=i+1;ensureRemote164(g,i+1);});
    if(role==='host'&&sdk161&&sdk161.getStreams){try{var __gs=sdk161.getStreams()||[];var __ids=[];__gs.forEach(function(x){var id=String((x&&x.streamID)||x||'').replace(/[-_]/g,'');if(/^guest[a-z0-9]+$/i.test(id)&&__ids.indexOf(id)<0)__ids.push(id);});if(__ids.length)window.__remote164Listing=__ids;}catch(e){}} /* live169-remote-retry: اكتشاف الناشرين فعلاً، listing قد يفوت قبل تسجيل المستمع */
    if(role==='host')(window.__remote164Listing||[]).forEach(function(g){g=String(g).replace(/[-_]/g,'');if(ctl286(g).removed)return; /* live286-guest-control */ if(!(g in desired169)){var idx=guests.length+1+Object.keys(desired169).filter(function(k){return desired169[k]>guests.length;}).length;desired169[g]=idx;ensureRemote164(g,idx);}}); /* live169-remote-retry: الجالسون/الناشرون فقط، لا كل أونلاين */
    Object.keys(remote164).forEach(function(id){if(!(id in desired169)){remote164[id].remove();delete remote164[id];}}); /* live169-remote-retry: حذف فيديو أسود لغير جالس كان يغطي الزائد */
    if(typeof updateCount124==='function')updateCount124();
    syncExperimentalGuest180(); /* live180-guest-sees-both */
    sendFlags181(false); /* live181-channel-flag-bars */
    syncExperimental179(); /* live179-tv-experimental: يكبر وحده مع الضيوف حتى 8 */
    syncGuestControls286(); /* live286-guest-control */
  }
  function syncExperimentalGuest180(){ /* live180-guest-sees-both: ضيف في تجربة بمقعد واحد وهو جالس مع المضيف لا مقعد له، فتكبر شاشته بعدد الجالسين من نبض الحضور ولو فاتته رسالة الشكل */
    if(role!=='guest'||videoOff()||!isExperimental179()||window.__syncGuest180)return;
    var now180=Date.now(),stage180=0;
    Object.keys(hereMap124).forEach(function(k){var h=hereMap124[k];if(h&&now180-h.ts<=20000&&h.role!=='viewer')stage180++;});
    var hostVid182=remote164[String(HOST_STREAM).replace(/[-_]/g,'')];
    if(remoteFrames169(hostVid182))stage180=Math.max(stage180,2); /* live182-guest-sees-both-presence: صورة المضيف واصلة فعلاً فالمقعدان لازمان ولو مات النبض */
    if(channelStart124&&now180-channelStart124>8000)stage180=Math.max(stage180,2); /* live182-guest-sees-both-presence: ضيف جالس منذ ثوانٍ مع مضيفه لا يبقى بمقعد واحد يغطي المضيف */
    if(stage180<2)return; /* live180-guest-sees-both: لا تكبير قبل رؤية نبض المضيف حتى لا ينقطع اشتراك صورته */
    var occupied180=Math.min(parseInt(shape123(),10)>=20?10:7,stage180); /* live184-guest-count live232-fullscreen-host */
    var desired180=parseInt(shape123(),10)>=20?String(19+occupied180):String(10+occupied180);
    if(parseInt(desired180,10)>parseInt(shape123(),10)){window.__syncGuest180=1;try{applyShapeLive124(desired180);}finally{window.__syncGuest180=0;}}
  }
  function syncExperimental179(){
    if(role!=='host'||videoOff()||!isExperimental179())return;
    var guests=String(window.__sahatiStageGuests||'').split(',').filter(Boolean).length;
    var listed=(window.__remote164Listing||[]).length;
    var occupied=Math.min(parseInt(shape123(),10)>=20?10:7,1+Math.max(guests,listed)); /* live184-guest-count live232-fullscreen-host */
    var desired=parseInt(shape123(),10)>=20?String(19+occupied):String(10+occupied); /* live232-fullscreen-host: يكبر عمود الضيوف وحده حتى تسعة (عشرة كلياتن) والمضيف ثابت قد الشاشة */
    if(parseInt(desired,10)>parseInt(shape123(),10))applyShapeLive124(desired);
  }
  function refreshPush161(){if(!pushFrame||!pushStreamId||videoOff())return;
    if(pushFrame.tagName==='CANVAS'){var __st=ownSeat164();pushFrame.style.left=__st[0]+'%';pushFrame.style.top=__st[1]+'%';pushFrame.style.width=__st[2]+'%';pushFrame.style.height=__st[3]+'%'; /* live164-seat-order */startCanvas161(pushFrame,pushName,pushStreamId);}
    else{var src=pushSrc(pushName,pushStreamId,pushQueued);if(pushFrame.src!==src)pushFrame.src=src;}}
  function pushSrc(name, streamId, queued) {
    /* live120: &view العارية = نشر فقط. بلا هذا كان إطار الدفع الظاهر في
       مقعد صاحبه يعرض أيضاً فيديو الطرف الآخر مكدّساً فوق/تحت معاينته
       (انقسام المقعد أفقياً) بينما يعرضه المشهد ثانيةً في المقعد المجاور
       (التكرار)، وخلفيته البيضاء هي المستطيل الأبيض. الآن معاينة صاحب
       المقعد وحده في إطار الدفع، والطرف الآخر من المشهد وحده، والصوت
       من المشهد وحده (سماعة الدفع مكتومة دائماً فلا صدى ولا ازدواج). */
    var src = VDO + '?room=' + ROOM + '&push=' + streamId + '&view' +
      '&password=' + PASS + '&webcam&autostart&autoplay&playsinline&hidehome&nomirror&cleanoutput&nocontrols /* live158-match-preview: بلا قصّ VDO حتى لا يقصّ VDO ثانية */&hideheader&hidemenu&nosettings&mutemic=0&mutespeaker=1&base64css=' + frameCss() +
      '&label=' + encodeURIComponent(name);
    if (queued) src += '&queue';
    /* المضيف يسمع الضيف من المشهد غير المكتوم، فلا يكرر الصوت هنا؛ والضيف يسمع المضيف من push غير المكتوم وميكروفونه مفتوح. */
    /* صوت المضيف يخرج من push (بلا noaudio)؛ كتم السماعة يمنع الصدى والسماع من المشهد */
    /* live121: الصوتي ينشر صوتاً فقط فعلاً: vd=0 يعطّل الكاميرا وad=1 يختار
       الميكروفون الافتراضي، وبقاء &webcam&autostart هو ما يبدأ النشر
       (إزالة webcam كانت تترك إطار الدفع واقفاً بلا ميكروفون ولا صوت).
       الضيف يسمع المضيف من إطار دفعه نفسه (المشهد لا يعرض الصوت-فقط)،
       والمضيف يسمع الضيف من إطار الإدارة غير المكتوم في الصوتي. */
    if (videoOff()) {
      src = src.replace('&webcam', '&webcam&vd=0&ad=1') + '&novideo&audioonly';
      if (role === 'guest') src = src.replace('&view&', '&view=' + HOST_STREAM + '&').replace('&mutespeaker=1', '&mutespeaker=0');
    }
    else src += '&facing=' + facingMode + dims132(); /* live151-no-double-zoom: دفع طبيعي بلا قيود كاميرا/زوم/تحجيم */
    return src;
  }
  function sceneSrc() {
    var sh123 = shape123();
    var stageGuests = Object.keys(admitted).filter(function (k) { return admitted[k]; });
    var src = VDO + 'alpha/?scene=0&room=' /* live164-seat-order: مشهد alpha لنشر SDK */ + ROOM + '&password=' + PASS +
      '&wss2=apibackup.vdo.ninja&cleanoutput&slots=' /* live164-seat-order */ /* live158-match-preview: بلا قصّ بالمشهد */ + SEATS123[sh123].length + '&rows=1&structure' +
      '&holdercolor=000000&rounded=0&margin=0&nomirror&mutespeaker=0&autoplay&playsinline&volume=100' +
      '&base64css=' + sceneCss(); /* live151-no-double-zoom: مشهد بلا تحجيم/تكيّف */ /* live123: مقاعد المشهد بهندسة التقسيم الدقيقة عبر sceneCss، لا شبكة منتظمة */
    /* live123: ترتيب صريح للمشهد: المضيف أولاً ثم الضيوف بترتيب قبولهم،
       وصاحب المقعد لا يظهر في مشهده (صورته من إطار دفعه) فلا تكرار. */
    var knownGuests = String(window.__sahatiStageGuests || '').split(',').filter(Boolean);
    var viewList = [HOST_STREAM].concat(knownGuests.map(function(g){return String(g).replace(/[-_]/g,'');}) /* live164-seat-order */.filter(function (g) {
      return g && g !== HOST_STREAM && g !== pushStreamId && !ctl286(g).removed; /* live286-guest-control */
    }));
    if (!videoOff() && role !== 'viewer') src += '&view=' + viewList.join(',');
    /* live124: المشاهد يرى كل الناشرين على المسرح كما هم، بلا قائمة عرض
       تحجب الضيف عنه؛ المشاركة على المسرح للمعتمدين وحدهم. */
    if (role === 'guest' && pushStreamId) src += '&exclude=' + String(pushStreamId).replace(/[-_]/g,'') + '&excludeaudio=' + String(pushStreamId).replace(/[-_]/g,'') /* live164-seat-order */ + (videoOff() ? ',' + HOST_STREAM : '');
    if (role === 'host') src += '&excludeaudio=' + HOST_STREAM + (videoOff() && stageGuests.length ? ',' + stageGuests.join(',') : '');
    return src;
  }
  /* بلا queue هنا: وجودها على المخرج والضيف معاً وضع فرز يمنع التفعيل البسيط؛ queue على دفع الضيف وحده. */ function directorSrc() {
    return VDO + '?director=' + ROOM + '&password=' + PASS + '&codirector=' + PASS + '&cleanoutput' +
      (videoOff() ? '&mutespeaker=0&autoplay&playsinline&volume=100&exclude=' + HOST_STREAM : ''); /* صوتي: المضيف يسمع الضيف من هنا، فالمشهد لا يعرض الصوت-فقط؛ واستبعاد بثه نفسه حتى لا يسمع صدى صوته */
  }

  /* Intro: host alone fills the whole square stage. «افتح الاستضافة» shrinks the host into the first of six small boxes (slots=6, rows=3) with five empty + boxes in front for guests; «كبر الصورة» returns to the full stage. Layout is synced via live/layout so viewers and guests see the same stage as the host. */   function updateLayoutBtn() { if (layoutBtn) layoutBtn.textContent = hostingOpen ? '⛶ كبر الصورة' : '👥 افتح الاستضافة'; }   function applyLayout() { var __k=hostingOpen?'open':'solo'; if(window.__layoutKey===__k&&sceneFrame&&sceneFrame.style.width)return; window.__layoutKey=__k; var open = true; /* الضيف/المشاهد يرى المسرح كاملاً دائماً؛ قصّ المقدمة 300% للمضيف فقط، لأن مزامنة hostingOpen للضيف غير مضمونة وكان القصّ يخفي المضيف عنه */ /* لا إعادة تحميل للمشهد أبداً عند الدعوة أو فتح الاستضافة: نفس اتصال البث يبقى حياً ويتغير حجمه فقط، فلا يختفي */     if (gridEl) gridEl.style.display = open ? 'grid' : 'none'; if (stageEl) { stageEl.style.width = 'min(100%,560px)'; stageEl.style.aspectRatio = '1/1' /* live160-stage-16x9 */; } if (sceneFrame) { sceneFrame.style.width = open ? '100%' : '300%'; sceneFrame.style.height = open ? '100%' : '300%'; sceneFrame.style.opacity = '1'; sceneFrame.style.visibility = 'visible'; }      if (photoEl) { photoEl.style.display = videoOff() ? 'block' : 'none'; photoEl.style.width = open ? SEATS123[shape123()][0][2] + '%' : '100%'; photoEl.style.height = open ? SEATS123[shape123()][0][3] + '%' : '100%'; }     updateLayoutBtn(); var guestBtn = document.getElementById('live-guest-btn'); if (guestBtn && role !== 'host') { guestBtn.disabled = !open; guestBtn.style.opacity = hostingOpen ? '1' : '.55'; guestBtn.title = hostingOpen ? 'اطلب الانضمام إلى المسرح' : 'الاستضافة لم تُفتح بعد'; } /* المشهد 3×3 منذ البداية: قبل الاستضافة يُكبَّر الإطار 300% فتملأ خانة المضيف المسرح، وعندها يعود 100% فتظهر المربعات التسعة بلا أي إعادة تحميل */   }   function setHostingOpen(open, publish) {     var changed = hostingOpen !== !!open;     hostingOpen = !!open;     applyLayout(changed);     if (publish && typeof db !== 'undefined') { try { db.ref('live/layout').set({ hostingOpen: hostingOpen, at: Date.now() }); } catch (e) {} }   }   function listenLayout() {     if (layoutListening || typeof db === 'undefined') return;     layoutListening = true;     try { db.ref('live/layout').on('value', function (snap) { var v = snap.val(); setHostingOpen(!!(v && v.hostingOpen), false); }); } catch (e) {}   }   function buildStage(box) {
    box.innerHTML = '';
    statusEl = document.createElement('template');
    statusEl.id = 'live-status';
    statusEl.style.cssText = 'text-align:center;font-weight:800;margin:.4rem 0';
    box.appendChild(statusEl);

    var stage = document.createElement('div');
    stage.id='live-stage';stage.dir='ltr'; stageEl = stage;
    stage.style.cssText = 'position:relative;width:'+(isExperimental179()?'min(98vw,560px)':'min(98vw,560px)')+';aspect-ratio:'+(isExperimental179()?experimentalAspect179():'1/1')+' /* live161-square-stage live178-tv-single live179-tv-experimental */;box-sizing:border-box;margin:0 auto;direction:ltr;background:#000;border-radius:16px;overflow:hidden'; var fsStyle = document.createElement('style'); fsStyle.textContent = '/* live131: في ملء الشاشة يختفي الشريط العلوي بصور المتصلين وقائمته، ويبقى الشات والإعجاب والمشاركة تحت مفتوحين؛ وعند التصغير يعود الشريط والقائمة كما كانا */' +
      '#live-room:fullscreen,#live-room.live128-fs{width:100%!important;height:100dvh!important;max-height:none!important;background:#000!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;padding:0!important;margin:0!important;box-sizing:border-box!important}' +
      '#live-room.live128-fs{position:fixed!important;inset:0!important;z-index:9999!important}' +
      '#live-room:fullscreen #live127-topbar,#live-room.live128-fs #live127-topbar,#live-room:fullscreen #live127-members,#live-room.live128-fs #live127-members{display:none!important}' +
      '#live-room:fullscreen #live-toprow133,#live-room.live128-fs #live-toprow133{display:none!important}' + /* live133: صف العودة للمعاينة والعدد يختفي في التكبير فقط، والشات يكبر مكانه */
      '#live-room:fullscreen #live-stage,#live-room.live128-fs #live-stage{width:min(100vw,100dvh,560px)!important;aspect-ratio:1/1!important;flex:none!important;margin:0 auto!important;border-radius:0!important}' +
      'body[data-live-shape="11"] #live-room:fullscreen #live-stage,body[data-live-shape="11"] #live-room.live128-fs #live-stage{width:min(100vw,80dvh,560px)!important;aspect-ratio:4/5!important}' + /* live178-tv-single live179-tv-experimental */
      'body[data-live-shape="12"] #live-room:fullscreen #live-stage,body[data-live-shape="12"] #live-room.live128-fs #live-stage,body[data-live-shape="15"] #live-room:fullscreen #live-stage,body[data-live-shape="15"] #live-room.live128-fs #live-stage,body[data-live-shape="18"] #live-room:fullscreen #live-stage,body[data-live-shape="18"] #live-room.live128-fs #live-stage{width:min(100vw,160dvh,560px)!important;aspect-ratio:8/5!important}' + /* live179-tv-experimental */
      'body[data-live-shape="13"] #live-room:fullscreen #live-stage,body[data-live-shape="13"] #live-room.live128-fs #live-stage,body[data-live-shape="16"] #live-room:fullscreen #live-stage,body[data-live-shape="16"] #live-room.live128-fs #live-stage{width:min(100vw,120dvh,560px)!important;aspect-ratio:6/5!important}' +
      'body[data-live-shape="14"] #live-room:fullscreen #live-stage,body[data-live-shape="14"] #live-room.live128-fs #live-stage{width:min(100vw,80dvh,560px)!important;aspect-ratio:4/5!important}' +
      'body[data-live-shape="17"] #live-room:fullscreen #live-stage,body[data-live-shape="17"] #live-room.live128-fs #live-stage{width:min(100vw,106.667dvh,560px)!important;aspect-ratio:16/15!important} /* live209-six-guests-half */' +
      '#live-room:fullscreen #live-under124,#live-room.live128-fs #live-under124{flex:1 1 auto!important;min-height:0!important;display:flex!important;flex-direction:column!important;width:100%!important;max-width:560px!important;margin:0 auto!important;padding:0 6px 6px!important;box-sizing:border-box!important}' +
      '#live-room:fullscreen #live-chat-log,#live-room.live128-fs #live-chat-log{flex:1 1 auto!important;height:auto!important;min-height:56px!important;max-height:none!important}'; stage.appendChild(fsStyle);     gridEl = document.createElement('div'); gridEl.id = 'live-grid'; gridEl.setAttribute('aria-hidden', 'true');     gridEl.style.cssText = 'position:absolute;inset:0;display:none;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);background:#000;z-index:5';     for (var slotIndex = 0; slotIndex < 10; slotIndex++) { var cell = document.createElement('span'); cell.style.cssText = 'display:flex;align-items:center;justify-content:center;color:#52525b;font-size:2rem;font-weight:300;border:1px solid rgba(255,255,255,.16);box-sizing:border-box;background:#000'; if (slotIndex > 0) cell.textContent = '+'; gridEl.appendChild(cell); }     stage.appendChild(gridEl);
      /* Full stage by default; six-slot hosting grid appears only after «افتح الاستضافة». */

    /* صورة المضيف خلفية دائمة خلف المسرح الشفاف: تظهر قبل فتح
       الكاميرا وفي الوضع الصوتي، ولا يغطيها لون أخضر فارغ. */
    var photo = document.createElement('img');
    photo.id = 'live-host-photo';
    var ownPhoto = ''; try { ownPhoto = localStorage.getItem('sahatiPhoto') || ''; } catch (e) {} if (!ownPhoto) { var profileImg = document.querySelector('.member img'); if (profileImg) ownPhoto = profileImg.getAttribute('src') || ''; } var isMohammed = myName().indexOf('محمد فادي') === 0; if (!isMohammed && ownPhoto.indexOf('mohammed-fadi-alhaffar.jpg') > -1) ownPhoto = ''; photo.src = role === 'host' ? (ownPhoto || (isMohammed ? 'mohammed-fadi-alhaffar.jpg' : '')) : 'mohammed-fadi-alhaffar.jpg'; if (!photo.getAttribute('src')) photo.style.display = 'none';
    photo.alt = role === 'host' ? (myName() || HOST) : HOST;
    photo.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;' +
      'object-fit:cover;object-position:center;opacity:1;z-index:1';
    photoEl = photo; if (!videoOff()) photo.style.display = 'none'; stage.appendChild(photo);

    sceneFrame = frame('live-scene-frame', sceneSrc(), 'مسرح البث',
      'position:absolute;inset:0;width:100%;height:100%;display:block;border:0;overflow:hidden;background:transparent;z-index:2');
    if(videoOff()){sceneFrame.style.opacity='0';sceneFrame.style.pointerEvents='none';}stage.appendChild(sceneFrame);
    box.appendChild(stage); if (role === 'guest' || role === 'viewer') { box.style.cssText = 'position:fixed;inset:0;z-index:9998;background:#000;color:#fff;overflow-y:auto;padding:10px;box-sizing:border-box;margin:0'; } listenLayout(); applyLayout();
    return stage;
  }

  function addPush(stage, name, streamId, queued) {
    pushName = name;
    pushStreamId = streamId;
    try { window.__dims132 = dims132(); } catch (e) {}
    pushQueued = !!queued;
    /* إطار الدفع مخفي بصرياً (opacity:0) حتى لا يظهر صندوق صغير فوق المشهد:
       يبقى بحجم المسرح الكامل ومرسوماً حتى يفتح كروم أندرويد
       الكاميرا، والصورة الظاهرة تأتي من المشهد نفسه. */
    if(!videoOff()&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){pushFrame=document.createElement('canvas');pushFrame.id='live-push-frame';pushFrame.title='كاميرتي';pushFrame.dataset.seat164=(role==='host'?'host':'guest'); /* live164-seat-order */var __seat161=ownSeat164(); /* live164-seat-order */pushFrame.style.cssText='position:absolute;left:'+__seat161[0]+'%;top:'+__seat161[1]+'%;width:'+__seat161[2]+'%;height:'+__seat161[3]+'%;display:block;border:0;background:#000;z-index:3;opacity:1;pointer-events:none;object-fit:cover;transform:scaleX(-1)' /* live268-full-bleed: عرض يملأ الشاشة بلا أشرطة */ /* live168-mirror: عرض محمد كما يرى نفسه، يمينه يمين؛ المرسل للضيوف غير معكوس */;}else pushFrame = frame('live-push-frame', pushSrc(name, streamId, queued), 'كاميرتي',
      'position:absolute;inset:0;width:100%;height:100%;display:block;' +
      'border:0;background:transparent;z-index:3;opacity:0;pointer-events:none');if(streamId!==HOST_STREAM){var selfCss='position:fixed;right:12px;bottom:76px;width:min(28vw,180px);height:min(28vw,180px);aspect-ratio:1/1;display:block;border:2px solid #d4af37;border-radius:12px;background:#000;z-index:10000;opacity:1;pointer-events:none';pushFrame.style.cssText=selfCss;}
    if (streamId === HOST_STREAM) pushFrame.setAttribute('aria-hidden', 'true'); pushFrame.tabIndex = -1; stage.appendChild(pushFrame); if(pushFrame.tagName==='CANVAS')startCanvas161(pushFrame,name,streamId); var tap = document.createElement('button'); tap.type = 'button'; tap.id = 'live-own-tap'; tap.setAttribute('aria-label', 'تكبير صورتي ملء الشاشة'); tap.setAttribute('aria-expanded', 'false'); tap.style.cssText = 'display:block;position:absolute;top:8px;left:8px;z-index:12;background:rgba(0,0,0,.55);color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:999px;padding:.3rem .7rem;cursor:pointer;font:inherit;font-size:.78rem;font-weight:800;-webkit-tap-highlight-color:transparent'; tap.textContent = '⛶ تكبير'; var hint = document.createElement('span'); hint.textContent = ''; hint.style.cssText = 'display:none;position:absolute;bottom:8px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.55);color:#fff;font:inherit;font-size:.75rem;font-weight:800;padding:.25rem .7rem;border-radius:999px;white-space:nowrap;pointer-events:none'; tap.appendChild(hint); var expanded = false; function fsBox128() { return stage.parentNode || stage; } function setExpanded(next) { expanded = next; tap.setAttribute('aria-expanded', expanded ? 'true' : 'false'); tap.textContent = expanded ? '⛶ تصغير' : '⛶ تكبير'; stage.classList.toggle('live126-expanded', expanded); fsBox128().classList.toggle('live128-fs', expanded); } tap.onclick = function () { var next = !expanded; setExpanded(next); if (!next && document.fullscreenElement && document.exitFullscreen) { document.exitFullscreen(); } }; /* live141-fs-layer: تكبير بطبقة ثابتة فقط، بلا requestFullscreen فلا إشارة متصفح بيضاء طويلة باسم الموقع */ document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && expanded && stage.isConnected) setExpanded(false); }); /* live282-services-all: لا زر تكبير داخل البث بأي شكل، الشكل يُختار قبل البث */
  }

  function addDirector(box) {
    directorFrame = frame('live-director-frame', directorSrc(), 'إدارة البث',
      'position:absolute;width:1px;height:1px;opacity:0;border:0;pointer-events:none');
    box.appendChild(directorFrame);
    directorFrame.addEventListener('load', requestGuestList);
    poll = setInterval(requestGuestList, 3000);
  }
  function requestGuestList() { post(directorFrame, { getGuestList: true }); }

  /* live124: ما تحت المسرح — لا أيقونات، لا شريط كاميرا، لا قائمة/صفحتي.
     فقط: عودة للمعاينة، عدد الحاضرين، الشات، كتابة مداخلة، إعجاب.
     الإعدادات (ميكروفون/كاميرا/دعوة/إنهاء/تغيير الشكل) في صفحة المعاينة. */
  function fbPut124(key, obj) {
    /* live182-guest-sees-both-presence: كتابة messages الحقيقية مرفوضة 401،
       فالشات والإعجاب يركبان خانة حضور المرسل المثبتة ويقرأهما الطرف الآخر
       من قائمة الحضور؛ معرّف الدعوة في الخانة لا يُمس. */
    if (obj && (obj.t === 'livechat' || obj.t === 'livelike' || obj.t === 'liveheart' || obj.t === 'guest286')) { /* live286-guest-control */
      /* live235-chat-everyone: عيب «كل واحد يرى مداخلته فقط» سببه أن
         المداخلة كانت تُرمّز كاملة في ذيل معرّف الحضور، فيتجاوز المعرّف
         حد 120 حرفاً المثبت وتردّه القواعد 401 بصمت، ومن لا معرّف عضو
         عنده كان يسقط لمسار messages المرفوض أصلاً. الآن المداخلة
         والقلب والإعجاب تُقسّم مقاطع قصيرة في خانات حضور مستقلة
         (نفس قناة الصورة/المقال المثبتة live211) فيقرأها الجميع. */
      window.__chat182 = obj;
      var myId182 = '';
      try { myId182 = localStorage.getItem('sahatiMemberId') || ''; } catch (e) {}
      if (!myId182 && role === 'host') myId182 = 'mohammed-fadi-alhaffar';
      if (!myId182) myId182 = 'guest-' + String(session124 || 'x').replace(/[^a-zA-Z0-9-]/g, '');
      try {
        var pay235 = btoa(unescape(encodeURIComponent(JSON.stringify(obj))))
          .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        var hash235 = 5381;
        for (var hi235 = 0; hi235 < obj.id.length; hi235++) hash235 = ((hash235 << 5) + hash235 + obj.id.charCodeAt(hi235)) >>> 0;
        var h235 = hash235.toString(36);
        var chunks235 = [];
        for (var ci235 = 0; ci235 < pay235.length; ci235 += 84) chunks235.push(pay235.slice(ci235, ci235 + 84));
        var jobs235 = chunks235.map(function (data235, i235) {
          var slot235 = myId182 + '-c' + h235 + '-' + i235;
          return fetch(FB124.replace(/messages$/, 'presence/' + encodeURIComponent(slot235)) + '.json', {
            method: 'PUT', headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify({ t: 'presence', id: 'c.' + h235 + '.' + i235 + '.' + chunks235.length + '.' + data235, from: myChatName124(), fromId: slot235, ts: Date.now() })
          }).catch(function () {});
        });
        /* نبضة الحضور نفسها أيضاً حتى يبقى ذيل الشكل/الأعلام حياً */
        jobs235.push(fetch(FB124.replace(/messages$/, 'presence/' + encodeURIComponent(myId182)) + '.json', {
          method: 'PUT', headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({ t: 'presence', id: 'p' + Date.now().toString(36), from: myChatName124(), fromId: myId182, ts: Date.now() })
        }).catch(function () {}));
        return Promise.all(jobs235);
      } catch (e) { return Promise.resolve(); }
    }
    try {
      return fetch(FB124 + '/' + encodeURIComponent(key) + '.json', {
        method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(obj)
      }).catch(function () {});
    } catch (e) { return Promise.resolve(); }
  }
  function myChatName124() {
    return myName() || (role === 'host' ? HOST : (role === 'viewer' ? 'مشاهد' : 'ضيف'));
  }
  function updateCount124() {
    if (!countEl) return;
    var now = Date.now(), stage = 0, viewers = 0;
    Object.keys(hereMap124).forEach(function (k) {
      var h = hereMap124[k];
      if (!h || now - h.ts > 20000) { delete hereMap124[k]; return; }
      if (h.role === 'viewer') viewers++; else stage++;
    });
    var known169=role==='guest'?2: /* live185-two-guests-stay-three: عداد الضيف من الجالسين فعلاً لا من مقاعد الشكل، فالمقعد الفارغ لا يُعدّ شخصاً */(role==='host'?1+Math.max(String(window.__sahatiStageGuests||'').split(',').filter(Boolean).length,(window.__remote164Listing||[]).length):0); /* live169-count live182-guest-sees-both-presence: العداد من الجالسين/الناشرين فعلاً لا من نبض messages المرفوض */
    if (known169>stage) stage=known169;
    if (!stage && role) stage = 1;
    countEl.textContent = 'على المسرح: ' + stage + ' • المشاهدون: ' + viewers;
    countEl.dataset.stage = String(stage);
    countEl.dataset.viewers = String(viewers);
  }
  function handleFbMsg124(m) {
    if (!m || !m.t) return;
    if (m.t === 'guest286') { applyGuestCtl286(m); /* live286-guest-control */ }
    else if (m.t === 'livechat' && m.id && !chatSeen124[m.id]) {
      chatSeen124[m.id] = 1;
      addChat(m.from || 'مشاهد', m.text || '', m.ts || Date.now());
    } else if ((m.t === 'livelike' || m.t === 'liveheart') && m.id && !likeSeen124[m.id]) {
      likeSeen124[m.id] = 1;
      likeCount124++;
      if (likeBtn124) likeBtn124.textContent = '❤️' + (likeCount124 ? ' ' + likeCount124 : '');
      addChat(m.from || 'مشاهد', m.t === 'liveheart' ? '🤍 أرسل قلباً' : '👍 أعجب بالبث', m.ts || Date.now(), true);
      if (window.__live235Float) window.__live235Float(m.t); /* live235-side-icons */
    } else if (m.t === 'liveshape' && role && role !== 'host' && m.shape &&
        (m.ts || 0) >= channelStart124 - 5000 && String(m.shape) !== appliedShape124) {
      applyShapeLive124(String(m.shape));
    } else if (m.t === 'rise126' && role === 'host' && m.id && !chatSeen124[m.id] &&
        (m.ts || 0) >= channelStart124 - 5000) {
      chatSeen124[m.id] = 1;
      addChat(m.from || 'عضو', '✋ يطلب الصعود إلى المسرح', m.ts || Date.now(), true);
      var rb = document.createElement('button'); rb.type = 'button'; rb.className = 'live126-rise-accept';
      rb.textContent = 'قبول صعود ' + (m.from || 'العضو');
      rb.style.cssText = 'display:block;margin:.35rem auto;background:#0b6e4f;color:#fff;border:2px solid #d4af37;border-radius:999px;padding:.5rem 1rem;font:inherit;font-weight:900;cursor:pointer';
      rb.onclick = function () { rb.remove(); if (window.liveInvite && m.fromId) window.liveInvite.invite(m.fromId); };
      if (chatLogEl) chatLogEl.appendChild(rb);
    } else if (m.t === 'flags181' && role !== 'host' && m.flags && (m.ts || 0) >= channelStart124 - 5000) {
      window.__live181SeatFlags = m.flags; /* live181-channel-flag-bars: المضيف وحده يقرر علم كل مقعد */
    } else if (m.t === 'livehere' && m.session) {
      hereMap124[m.session] = { role: m.role || 'viewer', ts: m.ts || Date.now() };
      updateCount124();
    }
  }
  function startChatChannel124() {
    stopChatChannel124();
    channelStart124 = Date.now();
    var beat = function () {
      var m = { t: 'livehere', id: 'livehere-' + session124, session: session124,
        role: role || 'viewer', from: myChatName124(), ts: Date.now() };
      hereMap124[session124] = { role: m.role, ts: m.ts };
      updateCount124();
      fbPut124(m.id, m);
    };
    beat();
    heartbeat124 = setInterval(function () {
      beat(); updateCount124();
      /* احتياط إن انقطع البث الحي للأحداث: جلب آخر دقيقتين، والتكرار ممنوع بالمعرّف */
      try {
        fetch(FB124 + '.json?orderBy=%22ts%22&startAt=' + (Date.now() - 120000))
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (data) {
            if (!data) return;
            Object.keys(data).sort(function (a, b) { return (data[a].ts || 0) - (data[b].ts || 0); })
              .forEach(function (k) { handleFbMsg124(data[k]); });
          }).catch(function () {});
        /* live182-guest-sees-both-presence: شات/إعجاب الطرف الآخر من خانة حضوره */
        fetch(FB124.replace(/messages$/, 'presence') + '.json', { cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (data) {
            if (!data) return;
            var parts235 = {}; /* live235-chat-everyone: تجميع مقاطع مداخلات الجميع */ Object.keys(data).forEach(function (k) { var e = data[k]; if (!e) return; var pm235 = String(e.id || '').match(/^c\.([a-z0-9]+)\.(\d+)\.(\d+)\.([A-Za-z0-9_-]+)$/); if (pm235) { var g235 = parts235[pm235[1]] || (parts235[pm235[1]] = { n: +pm235[3], got: {} }); g235.got[+pm235[2]] = pm235[4]; return; } var cm183 = String(e.id || '').match(/~183\.\d+\.[A-Za-z-]+\.([A-Za-z0-9_-]+)(?:\.\d+)?$/); var chat183 = e.chat || null; if (!chat183 && cm183 && cm183[1] !== '-') { try { chat183 = JSON.parse(decodeURIComponent(escape(atob(cm183[1].replace(/-/g, '+').replace(/_/g, '/'))))); } catch (err183) {} } if (chat183 && (chat183.ts || 0) >= channelStart124 - 5000) handleFbMsg124(chat183); }); /* live183-invite-no-401: الشات من ذيل معرّف الحضور */
            Object.keys(parts235).forEach(function (h235) { var g235 = parts235[h235];
              if (Object.keys(g235.got).length !== g235.n) return;
              try { var joined235 = ''; for (var i235 = 0; i235 < g235.n; i235++) joined235 += g235.got[i235];
                var msg235 = JSON.parse(decodeURIComponent(escape(atob(joined235.replace(/-/g, '+').replace(/_/g, '/')))));
                if (msg235 && (msg235.ts || 0) >= channelStart124 - 5000) handleFbMsg124(msg235);
              } catch (err235) {} });
          }).catch(function () {});
      } catch (e) {}
    }, 5000);
    try {
      fetch(FB124 + '.json?orderBy=%22ts%22&startAt=' + (Date.now() - 600000))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          if (!data) return;
          Object.keys(data).sort(function (a, b) { return (data[a].ts || 0) - (data[b].ts || 0); })
            .forEach(function (k) { handleFbMsg124(data[k]); });
        }).catch(function () {});
    } catch (e) {}
    try {
      fbEs124 = new EventSource(FB124 + '.json');
      var onEv = function (e) {
        try {
          var d = JSON.parse(e.data);
          if (!d || !d.data) return;
          if (d.path && d.path !== '/') handleFbMsg124(d.data);
          else Object.keys(d.data).forEach(function (k) { handleFbMsg124(d.data[k]); });
        } catch (err) {}
      };
      fbEs124.addEventListener('put', onEv);
      fbEs124.addEventListener('patch', onEv);
    } catch (e) {}
  }
  function stopChatChannel124() {
    if (heartbeat124) clearInterval(heartbeat124);
    heartbeat124 = null;
    if (fbEs124) { try { fbEs124.close(); } catch (e) {} fbEs124 = null; }
  }
  function applyShapeLive124(sh) {
    if (document.body.dataset.liveShape !== sh) document.body.dataset.liveShape = sh; /* live236-no-fullscreen-lock: لا كتابة بنفس القيمة توقظ المراقبين */
    try { localStorage.setItem('liveChosenShape', sh); } catch (e) {}
    appliedShape124 = sh;
    if (role === 'host') {
      fbPut124('liveshape-' + session124 + '-' + Date.now().toString(36),
        { t: 'liveshape', id: 'liveshape-' + session124 + '-' + Date.now().toString(36),
          shape: sh, mode: liveMode, from: myChatName124(), ts: Date.now() });
    }
    if (sceneFrame) sceneFrame.src = sceneSrc();
    /* live235-no-dark-rectangle: هندسة إطار الكاميرا تتبع مقعد الشكل
       الجديد فوراً؛ بقاؤها على مقعد الشكل السابق (نصف الشاشة) كان
       المستطيل الغامق الخفيف فوق يسار ملء الشاشة على هاتف محمد */
    try { if (pushFrame && pushFrame.tagName === 'CANVAS') { var __os235 = ownSeat164();
      pushFrame.style.setProperty('left', __os235[0] + '%', 'important');
      pushFrame.style.setProperty('top', __os235[1] + '%', 'important');
      pushFrame.style.setProperty('width', __os235[2] + '%', 'important');
      pushFrame.style.setProperty('height', __os235[3] + '%', 'important'); } } catch (e235) {}
    sendFlags181(true); /* live181-channel-flag-bars */
    /* live132: عبور الشكل بين طويل ومربع يبدّل أبعاد المصدر، فيُعاد
       تحميل إطار الدفع وحده بالأبعاد الجديدة؛ داخل الفئة نفسها لا مساس. */
    if (pushFrame && pushStreamId && !videoOff()) {
      var __d146 = dims132();
      if (window.__dims132 && window.__dims132 !== __d146) refreshPush161();
      window.__dims132 = __d146;
    }
    window.dispatchEvent(new Event('resize'));
  }
  window.__live181ApplyShape = applyShapeLive124; /* live181-channel-flag-bars: الزائد يفتح شاشة ثانية ولو فاضية */
  window.__live151ApplyZoom = function () {
    /* live153-zoom-wysiwyg: قيمة التثبيت نفسها حرفياً في CSS المقعد،
       ولا إعادة تحميل إن لم يتغير الرابط فلا وميض */
    if (sceneFrame) { var __s153 = sceneSrc(); if (sceneFrame.src !== __s153) sceneFrame.src = __s153; }
    refreshPush161();
  };
  function closePreview124() {
    if (previewEl124) { previewEl124.remove(); previewEl124 = null; }
  }
  /* العودة للمعاينة أثناء البث: طبقة فوق الصفحة، إطارات البث لا تُنقل
     ولا تُعاد تحميلها فتستمر الصورة والصوت؛ تغيير الشكل يعيد تحميل
     المشهد وحده بالهندسة الجديدة، والشات يبقى كما هو. */
  function openPreview124() {
    closePreview124();
    var ov = document.createElement('div');
    ov.id = 'live-preview124';
    ov.style.cssText = 'position:fixed;inset:0;z-index:10002;background:#06281c;color:#fff;overflow-y:auto;padding:18px 14px 28px;box-sizing:border-box;text-align:center';
    var h = document.createElement('h2');
    h.textContent = videoOff() ? 'إعدادات البث الصوتي' : 'المعاينة وعدد المستضافين'; /* live184-guest-count */
    h.style.cssText = 'color:#e8c766;margin:.2rem 0 .4rem;font-size:1.5rem';
    ov.appendChild(h);
    var note = document.createElement('p');
    note.id = 'live-preview124-note';
    note.textContent = videoOff() ? 'البث الصوتي مستمر: عشرة أعضاء في دوائر متساوية، ولا وضع معاينة له.' : 'البث مستمر صورة وصوت. غيّر الشكل أو ادعُ ضيفاً ثم ارجع إلى البث.';
    note.style.cssText = 'margin:.2rem 0 1rem;line-height:1.8';
    ov.appendChild(note);
    var shapes = videoOff() ? [] : ['12', '13', '14', '15', '16', '20']; /* live232-fullscreen-host: وضع ملء الشاشة مكان ستة ضيوف بنفس الموضع والترتيب */ /* live184-guest-count: ضيف واحد حتى ستة ضيوف */ /* live178-tv-single live179-tv-experimental */ /* الصوتي حالة واحدة: لا اختيار شكل ولا معاينة */
    var labels = { '1': 'واحد', '2': 'اثنان', '3': 'ثلاثة', '4': 'أربعة', '10': 'عشرة', '12': 'ضيف واحد', '13': 'ضيفان', '14': 'ثلاثة ضيوف', '15': 'أربعة ضيوف', '16': 'خمسة ضيوف', '17': 'ستة ضيوف', '20': '⛶ وضع ملء الشاشة', /* live184-guest-count live232-fullscreen-host: مكان ستة ضيوف، حتى تسعة بعمود المربعات */
      'solo': 'دائرة واحدة', 'duo': 'عشر دوائر', '9': 'تسع دوائر', '16': 'ست عشرة دائرة' };
    if (videoOff()) { labels['2'] = 'دائرتان'; labels['4'] = 'أربع دوائر'; }
    var row = document.createElement('div');
    row.id = 'live-preview124-shapes';
    row.style.cssText = 'display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;margin:.6rem auto 1.1rem;max-width:520px';
    shapes.forEach(function (sh) {
      var b = btn(labels[sh] || sh, document.body.dataset.liveShape === sh ? '#c9a227' : '#0b6e4f', function () {
        applyShapeLive124(sh);
        row.querySelectorAll('button').forEach(function (x) {
          x.style.background = x.dataset.shape124 === sh ? '#c9a227' : '#0b6e4f';
          x.setAttribute('aria-pressed', x.dataset.shape124 === sh ? 'true' : 'false');
        });
      });
      b.dataset.shape124 = sh;
      b.setAttribute('aria-pressed', document.body.dataset.liveShape === sh ? 'true' : 'false');
      b.style.minWidth = '5.2rem';
      row.appendChild(b);
    });
    ov.appendChild(row);
    var tools = document.createElement('div');
    tools.id = 'live-preview124-tools';
    tools.style.cssText = 'display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;max-width:520px;margin:0 auto';
    if (role !== 'viewer') {
      micBtn = btn(micOn ? '🎙️ الميكروفون' : '🔇 صامت', micOn ? '#0b6e4f' : '#b00020', toggleMic);
      micBtn.id = 'live-mic-btn124';
      tools.appendChild(micBtn);
      /* live280-two-pictures: لا عكس كاميرا ولا اختيار أمامية/خلفية؛ الوجه الأمامي هو الرئيسي دائماً */
      var inviteBtn = btn('📩 دعوة عضو', '#b45309', function () {
        if (window.liveInvite && window.liveInvite.openPanel) window.liveInvite.openPanel();
      });
      inviteBtn.id = 'live-invite-btn124';
      tools.appendChild(inviteBtn);
    }
    var endBtn = btn(role === 'viewer' ? '⏹️ مغادرة المشاهدة' : '⏹️ إنهاء البث', '#b00020', function () {
      closePreview124();
      endLive();
    });
    endBtn.id = 'live-end-btn124';
    tools.appendChild(endBtn);
    ov.appendChild(tools);
    var back = btn('الرجوع إلى البث', '#14532d', closePreview124);
    back.id = 'live-preview124-back';
    back.style.cssText += ';display:block;width:min(100%,520px);margin:1.2rem auto 0;padding:.9rem;font-size:1.15rem;border:2px solid #c9a227';
    ov.appendChild(back);
    document.body.appendChild(ov);
    previewEl124 = ov;
  }
  function addControls(box) {
    var under = document.createElement('div');
    under.id = 'live-under124';
    under.style.cssText = 'max-width:560px;margin:.3rem auto 0;box-sizing:border-box'; /* live210-no-experimental-row: الأيقونتان لزقوا بالصندوق وتحت مكان أكبر للشات */
    /* live283-live-rule: محمد 28 كانون الأول — لا زر «العودة للمعاينة»
       ولا مؤشر «على المسرح • المشاهدون» داخل البث بأي شكل وأي دور؛
       الشكل يُختار قبل البث ويُغيَّر من الصفحة السابقة، و⚙️ خدمات
       (live282) هي شريط المضيف الوحيد. countEl يبقى null فلا يخطئ
       updateCount124 (حارسه !countEl)، ولا صف فارغ تحت المسرح. */
    countEl = null;

    if (role === 'host') {
      guestsEl = document.createElement('template');
      guestsEl.id = 'live-guests';
      under.appendChild(guestsEl);
    }

    chatLogEl = document.createElement('div');
    chatLogEl.id = 'live-chat-log';
    chatLogEl.setAttribute('aria-label', 'شات البث');
    chatLogEl.style.cssText = 'height:150px;overflow:auto;text-align:start;background:rgba(6,40,28,.92);border:1px solid #d4af37;border-radius:14px;padding:.55rem .7rem;color:#fff;box-sizing:border-box';
    under.appendChild(chatLogEl);

    var chatRow = document.createElement('div'); chatRow.id = 'live-chat-row124';
    chatRow.style.cssText = 'display:flex;gap:.35rem;margin-top:.45rem;width:100%;box-sizing:border-box;align-items:stretch'; /* live130: حقل المداخلة يأخذ المساحة المتحررة من قلب الإعجاب الصغير */
    var input = document.createElement('input');
    input.id = 'live-chat-input';
    input.placeholder = 'اكتب مداخلتك…';
    input.setAttribute('aria-label', 'اكتب مداخلتك');
    input.style.cssText = 'flex:1 1 260px;min-width:200px;padding:.6rem .8rem;border-radius:999px;border:1px solid #d4af37;font:inherit;background:#fff;color:#123;box-sizing:border-box';
    var sendBtn = btn('↩', 'transparent', function () {
      var text = input.value.trim();
      if (!text) return;
      input.value = '';
      var m = { t: 'livechat', id: 'livechat-' + session124 + '-' + Date.now().toString(36) +
        Math.random().toString(36).slice(2, 6), from: myChatName124(), text: text.slice(0, 500), ts: Date.now() };
      chatSeen124[m.id] = 1;
      addChat(m.from, m.text, m.ts);
      fbPut124(m.id, m);
    });
    sendBtn.id = 'live-chat-send'; sendBtn.setAttribute('aria-label', 'إرسال'); sendBtn.title = 'إرسال';
    /* live130: سهم إرسال معكوف فقط بلا كبسولة، والمساحة لحقل المداخلة */
    sendBtn.style.cssText += ';flex:0 0 auto;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:.2rem .25rem!important;min-height:0!important;font-size:1.7rem!important;line-height:1!important;color:#22c55e!important';
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') sendBtn.click();
    });
    likeBtn124 = btn('❤️', 'transparent', function () {
      var m = { t: 'livelike', id: 'livelike-' + session124 + '-' + Date.now().toString(36) +
        Math.random().toString(36).slice(2, 6), from: myChatName124(), ts: Date.now() };
      handleFbMsg124(m);
      fbPut124(m.id, m);
    });
    likeBtn124.id = 'live-like-btn';
    likeBtn124.setAttribute('aria-label', 'إعجاب'); likeBtn124.title = 'إعجاب';
    /* live130: قلب فقط بلا إطار/كبسولة، والعدد صغير بجانبه عند وجوده */
    likeBtn124.style.cssText += ';background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:.2rem .15rem!important;min-height:0!important;font-size:1.35rem!important;line-height:1!important;flex:0 0 auto!important';
    chatRow.appendChild(input);
    chatRow.appendChild(sendBtn);
    chatRow.appendChild(likeBtn124);
    var shareBtn128 = btn('🔗', 'transparent', function () {
      var url128 = location.origin + location.pathname + '#view-live';
      var data128 = { title: 'البث المباشر — محمد فادي الحفار', text: 'تعال شاهد البث المباشر وشارك بمداخلتك', url: url128 };
      if (navigator.share) { navigator.share(data128).catch(function () {}); }
      else if (navigator.clipboard) { navigator.clipboard.writeText(url128).catch(function () {}); shareBtn128.textContent = '✓'; setTimeout(function () { shareBtn128.textContent = '🔗'; }, 1800); }
    });
    shareBtn128.id = 'live-share-btn128'; shareBtn128.setAttribute('aria-label', 'مشاركة'); shareBtn128.title = 'مشاركة';
    /* live130: أيقونة مشاركة صغيرة فقط بلا كبسولة */
    shareBtn128.style.cssText += ';flex:0 0 auto;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:.2rem .25rem!important;min-height:0!important;font-size:1.3rem!important;line-height:1!important';
    chatRow.appendChild(shareBtn128);
    window.__live235Send = function (type235) { /* live235-side-icons: قلب/إعجاب الأيقونات البيضاء يصلان الجميع بنفس قناة المداخلات */
      var m235 = { t: type235, id: type235 + '-' + session124 + '-' + Date.now().toString(36) +
        Math.random().toString(36).slice(2, 6), from: myChatName124(), ts: Date.now() };
      handleFbMsg124(m235);
      fbPut124(m235.id, m235);
    };
    under.appendChild(chatRow);
    /* حاوية مخفية تستقبل حقن طبقة الدعوات القديمة فلا تتكاثر أزرارها
       ولا يظهر منها شيء تحت البث. */
    var sink124 = document.createElement('div');
    sink124.id = 'live-controls';
    sink124.setAttribute('aria-hidden', 'true');
    sink124.style.cssText = 'display:none!important';
    under.appendChild(sink124);
    box.appendChild(under);
    appliedShape124 = document.body.dataset.liveShape || '4';
    startChatChannel124();
  }

  function addChat(name, text, ts, isLike) {
    if (!chatLogEl || !text) return;
    var line = document.createElement('p');
    line.className = isLike ? 'live-chat-like' : 'live-chat-line';
    line.dataset.ts = String(ts || Date.now());
    line.style.cssText = 'margin:.25rem 0;line-height:1.55' + (isLike ? ';color:#fda4af;font-weight:800' : '');
    var who = document.createElement('b');
    who.textContent = (name || 'مشاهد') + ': ';
    who.style.color = '#e8c766';
    line.appendChild(who);
    line.appendChild(document.createTextNode(String(text)));
    var inserted = false;
    for (var i = 0; i < chatLogEl.children.length; i++) {
      if (+chatLogEl.children[i].dataset.ts > +line.dataset.ts) {
        chatLogEl.insertBefore(line, chatLogEl.children[i]);
        inserted = true;
        break;
      }
    }
    if (!inserted) chatLogEl.appendChild(line);
    chatLogEl.scrollTop = chatLogEl.scrollHeight;
  }

  /* live281-two-fix: S24 صورتان ثلاث كبسات بلا صورة ثانية؛ معاينة أمامية مكررة كانت تزاحم، ومرشح واحد فقط يُجرّب. live280-two-pictures: محمد 28 كانون الأول 19:10 CET — عكس
     الكاميرا يُحذف نهائياً (هو ما ضيّع إيهاب). «صورتان» صارت:
     وجهه بالكاميرا الأمامية هو الصورة الكبيرة الرئيسية دائماً لا
     يُمسّ، والكاميرا الخلفية (الشارع/الاحتفالات) صورة صغيرة
     مرسومة على اللوحة نفسها فتصل الضيوف والتسجيل. كبسة تشغّل
     الصغيرة وكبسة تطفيها وحدها.
     كاميرتان معاً على أندرويد قد ترفضان أو تقتلان الرئيسية، فالمحاولة
     متدرجة وآمنة: جهاز آخر بمعرّفه، ثم خلفية exact بدقة صغيرة، ثم
     ideal أصغر فأصغر؛ بعد كل محاولة يُتحقق أن الصغيرة ترسم إطارات
     فعلاً وأن الوجه الرئيسي ما زال حياً. إن مات الرئيسي تُطفأ
     الصغيرة فوراً ويُسترجع الأمامي بمكانه بلا فك اتصال SDK ولا
     قطع صوت. إن تعذرت كل المحاولات بقي وجهه وحده كاملاً مع رسالة،
     والزر يرجع «صورتان» للمحاولة من جديد. مراقب أثناء التشغيل:
     موت الصغيرة يعيد محاولتها مرتين ثم يطفيها وحدها، وموت الرئيسي
     يسترجعه فوراً. */
  window.__live238Facing = function () { return 'user'; };
  var twoWatch280 = 0, twoRestarts280 = 0, twoLastTime280 = -1, twoStall280 = 0;
  window.__live261 = { on:false, face:'main', street:'off', rect:null, attempts:0, error:'', enlarged:false, diag281:[], candidates281:[] };
  window.__live280TwoPic = window.__live261;
  function mainTrack280(){ return srcStream161 && srcStream161.getVideoTracks()[0]; }
  function mainAlive280(){
    var t = mainTrack280();
    return !!(t && t.readyState === 'live' && srcVid161 && srcVid161.readyState >= 2 && srcVid161.videoWidth > 16);
  }
  function stopStreet280(){
    try { if (window.__live280StreetStream) window.__live280StreetStream.getTracks().forEach(function(t){ try{t.stop();}catch(e){} }); } catch(e){}
    window.__live280StreetStream = null; window.__live280StreetVid = null;
    window.__live261FaceStream = null; window.__live261FaceVid = null;
    window.__live261.rect = null;
  }
  function restoreFront280(done280){
    var audio280 = srcStream161 ? srcStream161.getAudioTracks() : [];
    var tries280 = [
      { video:{ facingMode:{exact:'user'}, width:{ideal:720}, height:{ideal:1280}, frameRate:{ideal:30,max:30} }, audio:false },
      { video:{ facingMode:{ideal:'user'} }, audio:false }
    ];
    var attempt280 = function(i280){
      if (i280 >= tries280.length) { if (done280) done280(false); return; }
      navigator.mediaDevices.getUserMedia(tries280[i280]).then(function(stream280){
        var nv280 = document.createElement('video');
        nv280.muted = true; nv280.playsInline = true; nv280.autoplay = true; nv280.srcObject = stream280;
        return nv280.play().catch(function(){ return new Promise(function(r){ setTimeout(r,300); }); })
          .then(function(){ return { stream:stream280, vid:nv280 }; });
      }).then(function(got280){
        var old280 = srcStream161;
        audio280.forEach(function(t){ t.enabled = micOn; });
        srcVid161 = got280.vid;
        srcStream161 = new MediaStream(got280.stream.getVideoTracks().concat(audio280));
        window.__live161AudioTrack = audio280[0] || null;
        try { if (window.__live238OnStream) window.__live238OnStream(srcStream161); } catch(e){}
        if (old280) old280.getVideoTracks().forEach(function(t){ try{t.stop();}catch(e){} });
        facingMode = 'user';
        if (done280) done280(true);
      }).catch(function(){ attempt280(i280 + 1); });
    };
    attempt280(0);
  }

  var mainSaved281=null;
  function diag281(x){try{var st=window.__live261;st.diag281=(st.diag281||[]).concat([x]).slice(-30);}catch(e){}}
  function releaseMain281(){
    var t=mainTrack280(); if(!t||!t.applyConstraints)return Promise.resolve(false);
    try{var set=t.getSettings?t.getSettings():{};mainSaved281={width:set.width||720,height:set.height||1280,frameRate:set.frameRate||30};
      var land=mainSaved281.width>mainSaved281.height;
      return t.applyConstraints({width:{ideal:land?854:480},height:{ideal:land?480:854},frameRate:{ideal:24,max:24},resizeMode:'none'})
        .then(function(){diag281('main-released');return new Promise(function(r){setTimeout(function(){r(true);},350);});})
        .catch(function(e){diag281('main-release-fail:'+(e&&e.name||e));return false;});
    }catch(e){return Promise.resolve(false);}
  }
  function restoreMain281(){
    var t=mainTrack280(); if(!t||!t.applyConstraints||!mainSaved281)return;
    var m=mainSaved281;mainSaved281=null;
    t.applyConstraints({width:{ideal:m.width},height:{ideal:m.height},frameRate:{ideal:Math.min(30,m.frameRate||30),max:30},resizeMode:'none'}).catch(function(){});
  }
  function streetFail280(gen280, why280){
    if (gen280 !== twoGen280) return;
    stopStreet280();
    var st = window.__live261;
    st.on = false; st.street = 'unavailable'; st.enlarged = false; st.error = why280 || ''; restoreMain281();
    if (!mainAlive280()) {
      setStatus('تعذرت الكاميرتان معاً؛ أسترجع وجهك وحده…');
      restoreFront280(function(ok280){
        setStatus(ok280 ? 'هاتفك لا يفتح الكاميرتين معاً؛ بقي وجهك وحده كاملاً'
                        : 'تعذر فتح الكاميرا الأمامية؛ أعد فتح البث');
      });
    } else {
      setStatus('هاتفك لا يفتح الكاميرتين معاً ('+(st.error||'رفض')+')؛ بقي وجهك وحده كاملاً');
    }
  }
  function tryStreet280(gen280, steps280, i280){
    var st = window.__live261;
    if (gen280 !== twoGen280 || !st.on) return;
    if (i280 >= steps280.length) { streetFail280(gen280, st.lastError281||'all-steps'); return; }
    st.attempts = i280 + 1;
    var step281=steps280[i280];
    navigator.mediaDevices.getUserMedia(step281.con).then(function(stream280){
      var v280 = document.createElement('video');
      v280.muted = true; v280.playsInline = true; v280.autoplay = true; v280.srcObject = stream280;
      return v280.play().catch(function(){ return new Promise(function(r){ setTimeout(r,300); }); })
        .then(function(){ return { stream:stream280, vid:v280 }; });
    }).then(function(got280){
      if (gen280 !== twoGen280 || !st.on) {
        got280.stream.getTracks().forEach(function(t){ try{t.stop();}catch(e){} }); return;
      }
      var track280 = got280.stream.getVideoTracks()[0];
      var settings281={}; try{settings281=track280&&track280.getSettings?track280.getSettings():{};}catch(e){}
      var mainSet281={}; try{var mt281=mainTrack280();mainSet281=mt281&&mt281.getSettings?mt281.getSettings():{};}catch(e){}
      if((settings281.deviceId&&mainSet281.deviceId&&settings281.deviceId===mainSet281.deviceId)||settings281.facingMode==='user'){
        diag281(step281.name+':same-or-front');st.lastError281='same-or-front';
        got280.stream.getTracks().forEach(function(t){try{t.stop();}catch(e){}});
        tryStreet280(gen280,steps280,i280+1);return;
      }
      var t0 = Date.now(), startTime280 = got280.vid.currentTime || 0, frames281=0;
      if(got280.vid.requestVideoFrameCallback){var rvfc281=function(){frames281++;if(gen280===twoGen280&&st.on&&frames281<5)got280.vid.requestVideoFrameCallback(rvfc281);};got280.vid.requestVideoFrameCallback(rvfc281);}
      var check280 = function(){
        if (gen280 !== twoGen280 || !st.on) {
          got280.stream.getTracks().forEach(function(t){ try{t.stop();}catch(e){} }); return;
        }
        var advancing281=frames281>=2||(got280.vid.currentTime||0)>startTime280+0.05;
        var frames280 = got280.vid.videoWidth > 16 && got280.vid.readyState >= 2 && advancing281;
        if (track280 && track280.readyState === 'live' && !track280.muted && frames280 && mainAlive280()) {
          window.__live280StreetStream = got280.stream; window.__live280StreetVid = got280.vid;
          window.__live261FaceStream = got280.stream; window.__live261FaceVid = got280.vid;
          st.street = 'on'; st.error = ''; twoLastTime280 = -1; twoStall280 = 0;
          diag281(step281.name+':ok '+(settings281.width||got280.vid.videoWidth)+'x'+(settings281.height||got280.vid.videoHeight));
          try{var cap281=track280.getCapabilities?track280.getCapabilities():null;
            if(cap281&&cap281.zoom&&isFinite(cap281.zoom.min))track280.applyConstraints({advanced:[{zoom:cap281.zoom.min}]}).catch(function(){});
          }catch(e){}
          setStatus('صورتان: وجهك كبير والشارع صغير');
          return;
        }
        if (!mainAlive280() || !track280 || track280.readyState !== 'live' || Date.now() - t0 > 4000) {
          diag281(step281.name+':no-frames main='+(mainAlive280()?'live':'dead'));
          st.lastError281=!mainAlive280()?'main-died':'no-frames';
          got280.stream.getTracks().forEach(function(t){ try{t.stop();}catch(e){} });
          if (!mainAlive280()) { streetFail280(gen280, 'main-died'); return; }
          tryStreet280(gen280, steps280, i280 + 1); return;
        }
        setTimeout(check280, 200);
      };
      check280();
    }).catch(function(e281){
      st.lastError281=(e281&&e281.name)||'error';
      diag281(step281.name+':'+st.lastError281+((e281&&e281.constraint)?'/'+e281.constraint:''));
      if(!mainAlive280()){streetFail280(gen280,'main-died');return;}
      setTimeout(function(){tryStreet280(gen280, steps280, i280 + 1);},250);
    });
  }
  function startStreet280(gen280){
    var st=window.__live261; st.diag281=[]; st.lastError281='';
    var begin281=function(){
      if(gen280!==twoGen280||!st.on)return;
      var build281=function(cands281){
        st.candidates281=cands281.map(function(d){return d.label||d.deviceId;});
        var steps280=[];
        cands281.forEach(function(d,idx281){
          steps280.push({name:'dev'+idx281+'-bare',con:{video:{deviceId:{exact:d.deviceId}},audio:false}});
          steps280.push({name:'dev'+idx281+'-640',con:{video:{deviceId:{exact:d.deviceId},width:{ideal:640},height:{ideal:480},frameRate:{ideal:15,max:24}},audio:false}});
          steps280.push({name:'dev'+idx281+'-320',con:{video:{deviceId:{exact:d.deviceId},width:{ideal:320},height:{ideal:240},frameRate:{ideal:15,max:24}},audio:false}});
        });
        steps280.push({name:'env-exact-bare',con:{video:{facingMode:{exact:'environment'}},audio:false}});
        steps280.push({name:'env-ideal-bare',con:{video:{facingMode:{ideal:'environment'}},audio:false}});
        steps280.push({name:'env-640',con:{video:{facingMode:{exact:'environment'},width:{ideal:640},height:{ideal:480},frameRate:{ideal:15,max:24}},audio:false}});
        tryStreet280(gen280,steps280,0);
      };
      if(navigator.mediaDevices&&navigator.mediaDevices.enumerateDevices){
        navigator.mediaDevices.enumerateDevices().then(function(devs281){
          var cur281='';try{var mt281=mainTrack280();cur281=(mt281&&mt281.getSettings&&mt281.getSettings().deviceId)||'';}catch(e){}
          var cams281=(devs281||[]).filter(function(d){return d.kind==='videoinput'&&d.deviceId&&d.deviceId!==cur281;});
          var score281=function(d){
            var lab=String(d.label||'').toLowerCase(),m=lab.match(/camera2\s*(\d+)/),idx=m?parseInt(m[1],10):99;
            if(/back|rear|environment|خلف/.test(lab))return idx;
            if(/front|user|selfie|أمام/.test(lab))return 1000+idx;
            return 100+idx;
          };
          cams281.sort(function(a,b){return score281(a)-score281(b);});
          /* لا نجرّب كاميرا أمامية معروفة؛ إن غابت التسميات نجرّب الكل عدا الرئيسية */
          var rear281=cams281.filter(function(d){return score281(d)<1000;});
          build281(rear281.length?rear281:cams281);
        }).catch(function(e){diag281('enumerate:'+(e&&e.name||e));build281([]);});
      }else build281([]);
    };
    /* حرّر المعاينة المكررة وقيود الوجه قبل طلب الثانية */
    try{if(window.__live281StopPreview)window.__live281StopPreview();}catch(e){}
    releaseMain281().then(function(){setTimeout(begin281,150);});
  }
  function watchTwo280(){
    var st = window.__live261;
    if (!st.on) return;
    if (!mainAlive280()) { streetFail280(twoGen280, 'main-died-watch'); return; }
    if (st.street !== 'on') return;
    var stream280 = window.__live280StreetStream, vid280 = window.__live280StreetVid;
    var track280 = stream280 && stream280.getVideoTracks()[0];
    var stalled280 = false;
    if (vid280) {
      if ((vid280.currentTime || 0) === twoLastTime280) { twoStall280++; stalled280 = twoStall280 >= 3; }
      else { twoStall280 = 0; twoLastTime280 = vid280.currentTime || 0; }
    }
    if (!track280 || track280.readyState !== 'live' || track280.muted || stalled280) {
      stopStreet280(); st.street = 'starting';
      if (twoRestarts280 < 2) { twoRestarts280++; startStreet280(twoGen280); }
      else streetFail280(twoGen280, 'street-died');
    }
  }
  window.__live261SetTwoPic = function(on){
    var st = window.__live261;
    twoGen280++;
    if (on) {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !canvas161) {
        st.on = false; st.street = 'unavailable';
        setStatus('الكاميرتان معاً غير متاحتين هنا؛ بقي وجهك وحده');
        return st;
      }
      st.on = true; st.street = 'starting'; st.error = ''; st.enlarged = false; st.pos283 = null; twoRestarts280 = 0; /* live283-live-rule: كل تشغيل يبدأ صغيرة يساراً فوق الأيقونات */
      setStatus('جارٍ فتح كاميرا الشارع صغيرةً مع وجهك…');
      startStreet280(twoGen280);
      if (!twoWatch280) twoWatch280 = setInterval(watchTwo280, 1000);
    } else {
      st.on = false; st.street = 'off'; st.enlarged = false; st.pos283 = null; /* live283-live-rule */
      stopStreet280(); restoreMain281();
      if (!mainAlive280()) restoreFront280(function(){});
      setStatus('صورة واحدة: وجهك');
    }
    return st;
  };
  /* live283-live-rule: صورة الشارع الصغيرة تُسحب بالإصبع لأي
     مكان بالشاشة وتبقى حيث تُترك (مقيّدة داخل الشاشة)، وكبستان
     عليها تكبّرانها وكبستان تصغّرانها؛ الكبسة الواحدة لا تفعل
     شيئاً فلا يبدّل السحب المقاس. مرسومة على اللوحة نفسها فالضيوف
     والتسجيل يتبعان مكانها ومقاسها. التحويل يحسب قصّ cover وعكس
     عرض المضيف، وأزرار خدمات/الشات/الأيقونات لا تُسرق كبساتها. */
  var drag283 = null, lastTap283 = 0, lastTapX283 = 0, lastTapY283 = 0;
  function smallPoint283(clientX283, clientY283) {
    var st = window.__live261;
    if (!st.on || st.street !== 'on' || !st.rect || !canvas161) return null;
    var stage283 = document.getElementById('live-stage');
    if (!stage283) return null;
    var r283 = stage283.getBoundingClientRect();
    var scale283 = Math.max(r283.width / canvas161.width, r283.height / canvas161.height);
    var offX283 = r283.left + (r283.width - canvas161.width * scale283) / 2;
    var offY283 = r283.top + (r283.height - canvas161.height * scale283) / 2;
    var cx283 = (clientX283 - offX283) / scale283;
    var cy283 = (clientY283 - offY283) / scale283;
    if (role === 'host' || window.__live126Role === 'host') cx283 = canvas161.width - cx283;
    var rect283 = st.rect;
    return { x: cx283, y: cy283, scale: scale283,
      inside: cx283 >= rect283.x && cx283 <= rect283.x + rect283.w &&
              cy283 >= rect283.y && cy283 <= rect283.y + rect283.h };
  }
  function clampSmall283(fx283, fy283, fw283, fh283) {
    var minX283 = 0, maxX283 = canvas161.width - fw283;
    var minY283 = 0, maxY283 = canvas161.height - fh283;
    var stage283 = document.getElementById('live-stage');
    if (stage283) {
      var r283 = stage283.getBoundingClientRect();
      var scale283 = Math.max(r283.width / canvas161.width, r283.height / canvas161.height);
      var offX283 = r283.left + (r283.width - canvas161.width * scale283) / 2;
      var offY283 = r283.top + (r283.height - canvas161.height * scale283) / 2;
      /* قيد على الشاشة فعلاً مع قصّ cover وعكس المضيف */
      maxX283 = Math.min(maxX283, canvas161.width - fw283 - (r283.left - offX283) / scale283);
      minX283 = Math.max(minX283, canvas161.width - (r283.right - offX283) / scale283);
      minY283 = Math.max(minY283, (r283.top - offY283) / scale283);
      maxY283 = Math.min(maxY283, (r283.bottom - offY283) / scale283 - fh283);
      if (maxX283 < minX283) maxX283 = minX283;
      if (maxY283 < minY283) maxY283 = minY283;
    }
    return { x: Math.max(minX283, Math.min(maxX283, fx283)),
             y: Math.max(minY283, Math.min(maxY283, fy283)) };
  }
  function toggleEnlarge283() {
    var st = window.__live261;
    st.enlarged = !st.enlarged;
    if (st.rect && canvas161) {
      var fw283 = Math.round(canvas161.width * (st.enlarged ? 0.62 : 0.26));
      var fh283 = Math.round(fw283 * 1.25);
      var right283 = st.rect.x + st.rect.w, bottom283 = st.rect.y + st.rect.h;
      var cl283 = clampSmall283(right283 - fw283, bottom283 - fh283, fw283, fh283);
      var fx283 = cl283.x, fy283 = cl283.y;
      st.pos283 = { x: fx283 / canvas161.width, y: fy283 / canvas161.height };
      st.rect = { x: fx283, y: fy283, w: fw283, h: fh283,
        canvasW: canvas161.width, canvasH: canvas161.height,
        enlarged: st.enlarged, spot283: 'left-above-icons' };
    }
    setStatus(st.enlarged ? 'صورة الشارع مكبّرة؛ كبستان لتصغيرها، واسحبها لأي مكان'
                          : 'صورة الشارع صغيرة؛ اسحبها لأي مكان، وكبستان لتكبيرها');
    return st.enlarged;
  }
  window.__live283ToggleEnlarge = toggleEnlarge283;
  window.__live280TapSmall = function (clientX280, clientY280) {
    var p283 = smallPoint283(clientX280, clientY280);
    if (!p283 || !p283.inside) return false;
    toggleEnlarge283();
    return true;
  };
  function uiTarget283(t283) {
    return t283 && t283.closest && t283.closest('button,input,textarea,#live238-tools,#live278-topbar,#live-under124,#live235-icons,#live235-chat');
  }
  document.addEventListener('pointerdown', function (ev283) {
    if ((role !== 'host' && window.__live126Role !== 'host') || !window.__live261.on) return;
    if (uiTarget283(ev283.target)) return;
    var p283 = smallPoint283(ev283.clientX, ev283.clientY);
    if (!p283 || !p283.inside) return;
    ev283.preventDefault();
    try { if (ev283.target.setPointerCapture) ev283.target.setPointerCapture(ev283.pointerId); } catch (e283) {}
    drag283 = { id: ev283.pointerId, x0: ev283.clientX, y0: ev283.clientY,
      fx: window.__live261.rect.x, fy: window.__live261.rect.y,
      scale: p283.scale, moved: false };
  }, true);
  document.addEventListener('pointermove', function (ev283) {
    if (!drag283 || ev283.pointerId !== drag283.id) return;
    var dx283 = ev283.clientX - drag283.x0, dy283 = ev283.clientY - drag283.y0;
    if (!drag283.moved && Math.hypot(dx283, dy283) < 7) return;
    drag283.moved = true;
    ev283.preventDefault(); ev283.stopPropagation();
    var st = window.__live261;
    if (!st.rect || !canvas161) return;
    /* عرض المضيف معكوس: يمين شاشته يسار اللوحة */
    var cl283 = clampSmall283(drag283.fx - dx283 / drag283.scale,
                              drag283.fy + dy283 / drag283.scale, st.rect.w, st.rect.h);
    var fx283 = cl283.x, fy283 = cl283.y;
    st.pos283 = { x: fx283 / canvas161.width, y: fy283 / canvas161.height };
    st.rect.x = Math.round(fx283); st.rect.y = Math.round(fy283);
  }, true);
  function endDrag283(ev283) {
    if (!drag283 || ev283.pointerId !== drag283.id) return;
    var d283 = drag283; drag283 = null;
    if (d283.moved) { ev283.preventDefault(); ev283.stopPropagation(); lastTap283 = 0; return; }
    var now283 = Date.now();
    if (now283 - lastTap283 < 380 &&
        Math.hypot(ev283.clientX - lastTapX283, ev283.clientY - lastTapY283) < 48) {
      lastTap283 = 0;
      ev283.preventDefault(); ev283.stopPropagation();
      toggleEnlarge283();
    } else { lastTap283 = now283; lastTapX283 = ev283.clientX; lastTapY283 = ev283.clientY; }
  }
  document.addEventListener('pointerup', endDrag283, true);
  document.addEventListener('pointercancel', function (ev283) {
    if (drag283 && ev283.pointerId === drag283.id) drag283 = null;
  }, true);
  window.__live238Canvas = function () { return canvas161; };
  window.__live238MicStream = function () { return srcStream161; };
  window.__live238Role = function () { return role; };
  function toggleMic() {
    if (hostMuted286 && !micOn) { setStatus(L286[lang286()].mutedByHost); return; } /* live286-guest-control */
    micOn = !micOn;
    if(window.__live161AudioTrack)window.__live161AudioTrack.enabled=micOn; else post(pushFrame, { mic: micOn });
    if (micBtn) {
      micBtn.textContent = micOn ? '🎙️ الميكروفون' : '🔇 صامت';
      micBtn.style.background = micOn ? '#0b6e4f' : '#b00020';
    }
  }

  function admitGuest(slot) {
    /* live123: عشرة أشخاص مع المضيف هو الحد الأقصى للاستضافة المرئية؛
       الحادي عشر لا يُقبل على المسرح ويظهر سبب واضح بدل كسر التقسيم. */
    var cap179=parseInt(shape123(),10)>=20?10:(isExperimental179()?7:MAX_HOSTING123); /* live232-fullscreen-host: تسعة ضيوف بملء الشاشة فقط */ /* live184-guest-count: ماكسيموم ستة مستضافين */
    if (!admitted[slot] &&
        Object.keys(admitted).filter(function (k) { return admitted[k]; }).length >= cap179-1) {
      window.__sahatiHostingCapBlocked = parseInt(shape123(),10)>=20?'اكتمل عدد المستضافين: تسعة ضيوف هو الحد الأقصى بوضع ملء الشاشة':(isExperimental179()?'اكتمل عدد المستضافين: ستة ضيوف هو الحد الأقصى':'اكتملت الاستضافة: عشرة أشخاص مع المضيف هو الحد الأقصى'); document.body.dataset.hostingCapBlocked = window.__sahatiHostingCapBlocked;
      setStatus(window.__sahatiHostingCapBlocked);
      return;
    }
    admitted[slot] = true; window.__sahatiAdmittedCount = Object.keys(admitted).filter(function (k) { return admitted[k]; }).length; guestMic[slot] = true; post(sceneFrame, { speaker: true }); post(sceneFrame, { mute: false });
    post(directorFrame, { action: 'activateQueuedGuest', target: slot });
    if (videoOff()) post(directorFrame, { mute: false });
    post(directorFrame, { function: 'activateQueuedGuest', target: slot }); post(directorFrame, { action: 'mic', target: slot, value: guestMic[slot] !== false }); setTimeout(function () { post(directorFrame, { function: 'activateQueuedGuest', target: slot }); post(directorFrame, { action: 'mic', target: slot, value: guestMic[slot] !== false }); }, 2500); setTimeout(function () { post(directorFrame, { function: 'activateQueuedGuest', target: slot }); post(directorFrame, { action: 'mic', target: slot, value: guestMic[slot] !== false }); }, 6000);
    requestGuestList();
  }
  function toggleGuestMic(slot) {
    guestMic[slot] = guestMic[slot] === false ? true : false;
    post(directorFrame, { action: 'mic', target: slot, value: guestMic[slot] });
    requestGuestList();
  }

  function renderGuests(list) {
    if (!guestsEl) return;
    var wasOpen = !!(guestsEl.querySelector('details') && guestsEl.querySelector('details').open); guestsEl.innerHTML = ''; var drop = document.createElement('template'); drop.open = wasOpen; drop.style.cssText = 'margin:.4rem auto;max-width:640px;text-align:right'; var summary = document.createElement('template'); summary.style.cssText = 'cursor:pointer;font-weight:800;padding:.45rem .7rem;border:1px solid #cbd5e1;border-radius:999px;background:transparent;display:none'; summary.textContent = '⏳ قائمة الانتظار'; drop.appendChild(summary); var dropBody = document.createElement('div'); dropBody.style.cssText = 'padding:.3rem .6rem'; drop.appendChild(dropBody); guestsEl.appendChild(drop); var waitingCount = 0;
    var slots = Object.keys(list || {});
    slots.forEach(function (slot) {
      var g = list[slot] || {};
      if (g.streamID === HOST_STREAM) return;
      var onStage = !!(admitted[slot] || g.active || g.activated || g.onStage || (g.label && window.SahatiPresence && window.SahatiPresence.idForName(g.label)));
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:.4rem;flex-wrap:nowrap;background:#0b6b3a;border:2px solid #d4af37;border-radius:14px;padding:.35rem;gap:.3rem;margin:.3rem 0';
      var name = document.createElement('b');
      name.textContent = g.label || 'ضيف';
      row.appendChild(name);
      var sid286=clean286(g.streamID||slot); /* live286-guest-control */
      if (ctl286(sid286).removed) row.appendChild(btn('⬆️ '+L286[lang286()].restore, '#0b6e4f',
        function () { sendGuestCtl286(sid286,{removed:false,muted:false}); admitGuest(slot); }));
      else if (!onStage) row.appendChild(btn('قبول على المسرح', '#0b6e4f', function () { admitGuest(slot); }));
      else { row.appendChild(btn(ctl286(sid286).muted ? '🎙️ '+L286[lang286()].unmute : '🔇 '+L286[lang286()].mute, '#555',
        function () { sendGuestCtl286(sid286,{muted:!ctl286(sid286).muted}); }));
        row.appendChild(btn('⬇️ '+L286[lang286()].remove, '#b00020',
        function () { sendGuestCtl286(sid286,{removed:true,muted:true}); })); }
      if (!onStage) waitingCount++; dropBody.appendChild(row);
    });
    summary.textContent = '⏳ قائمة الانتظار (' + waitingCount + ')'; if (!dropBody.children.length) dropBody.textContent = 'لا ضيوف في الانتظار بعد.';
  }

  function onGuestList(list) {
    var hostOnStage = false;
    Object.keys(list || {}).forEach(function (slot) {
      var g = list[slot] || {};
      if (g.streamID === HOST_STREAM) {
        hostOnStage = true; } else if (role === 'host' && !ctl286(g.streamID||slot).removed && g.label && window.SahatiPresence && window.SahatiPresence.idForName(g.label)) { if (hostOnStage && !admitted[slot]) admitGuest(slot); /* live286-guest-control */ /* عضو معروف مثل فوزان ملص يُقبل فوراً حتى يراه المضيف ويسمعه */ } if (g.streamID === HOST_STREAM && !admitted[slot]) admitGuest(slot); if (false) {
        if (hostOnStage && !admitted[slot]) admitGuest(slot);
      }
    });
    if (role === 'host') {
      setStatus(hostOnStage
        ? '🔴 أنت على المسرح الآن. اقبل الضيوف من القائمة أسفل المسرح.'
        : 'جارٍ فتح الكاميرا… إن ظهر طلب إذن فاسمح به.');
    }
    var stageIds = []; Object.keys(list || {}).sort().forEach(function (slot) { var g = list[slot] || {}; if (g.streamID && g.streamID !== HOST_STREAM && g.streamID !== pushStreamId && !ctl286(g.streamID).removed && (admitted[slot] || g.active || g.activated || g.onStage || (g.label && window.SahatiPresence && window.SahatiPresence.idForName(g.label))) && stageIds.indexOf(g.streamID) < 0 /* live286-guest-control */) stageIds.push(g.streamID); }); var stageKey = stageIds.join(','); if (sceneFrame && stageKey && window.__sahatiStageGuests !== stageKey) { window.__sahatiStageGuests = stageKey; sceneFrame.src = sceneSrc(); refreshRemotes164(); /* live164-seat-order */ } renderGuests(list);
  }

  window.addEventListener('message', function (e) {
    if (!e.data || typeof e.data !== 'object') return;
    if (e.data.guestList) onGuestList(e.data.guestList);
    var chat = e.data.chat || e.data.sendChat || e.data.chatMessage || (e.data.action === 'chat' ? (e.data.value || e.data.message || e.data.text) : null) || ((e.data.message || e.data.text) && (e.data.label || e.data.name || e.data.from) ? (e.data.message || e.data.text) : null);
    if (typeof chat === 'string' && chat) addChat(e.data.label || e.data.name, chat);
    else if (chat && typeof chat === 'object') addChat(chat.label || chat.name, chat.message || chat.text);
  });

  function startLive(nextRole, mode, admittedGuest) {
    /* live269-recording-notice: اتفاق محمد وسلام — الضيف/المشاهد
       يشوف قبل الدخول أن البث يُسجَّل ويُحفظ عند المضيف، ويقبل
       أو يغادر؛ لا دخول قبل القبول. المضيف صاحب التسجيل بلا بوابة. */
    if((nextRole==='guest'||nextRole==='viewer')&&!window.__live269RecAccepted){
      if(window.__live269RecGate){window.__live269RecGate(function(){startLive(nextRole,mode,admittedGuest);});return;}
      var tries269=window.__live269GateTries=(window.__live269GateTries||0)+1;
      if(tries269<=10){setTimeout(function(){startLive(nextRole,mode,admittedGuest);},300);return;}
    }
    if (mode) setLiveMode(mode);
    if (role === nextRole && sceneFrame && document.body.contains(sceneFrame)) { var openBox = document.getElementById('live-room'); if (openBox) { if (nextRole === 'guest' || nextRole === 'viewer') openBox.style.cssText = 'position:fixed;inset:0;z-index:9998;background:#000;color:#fff;overflow-y:auto;padding:10px;box-sizing:border-box;margin:0'; openBox.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
    endLive(true);
    role = nextRole || 'viewer'; window.__live126Role = role; if(role==='host'){try{sessionStorage.removeItem('liveGuestStarted');}catch(e){}} /* live170-member-host-plus */    if (role === 'host') setHostingOpen(false, true);
    micOn = true;
    admitted = {};
    guestMic = {};
    if (nextRole === 'host') { guestCtl286 = {}; guestCtlSeen286 = {}; } /* live286-guest-control: بث مضيف جديد يبدأ نظيفاً */
    hostMuted286 = false;
    var box = document.getElementById('live-room');
    if (!box) return;
    if (role === 'guest') { try { document.body.dataset.liveShape = sessionStorage.getItem('liveGuestShape') || localStorage.getItem('liveChosenShape') || document.body.dataset.liveShape || '4'; } catch (e) {} } /* live164-guest-shape */ if (role === 'guest') pushStreamId = 'guest' + String((window.SahatiPresence&&window.SahatiPresence.myId&&window.SahatiPresence.myId())||localStorage.getItem('sahatiMemberId')||Math.random().toString(36).slice(2,10)).replace(/[^a-zA-Z0-9]/g,''); /* live164-seat-order: معرّف ثابت يعرفه المضيف */ var stage = buildStage(box);

    if (role === 'host') {
      addPush(stage, myName() || HOST, HOST_STREAM, false);
      addDirector(box);
      setStatus('جارٍ فتح الكاميرا…');
    } else if (role === 'guest') {
      var name = myName();
      if (!name) {
        name = (window.prompt('ما اسمك الذي سيظهر للمضيف؟') || 'ضيف').trim() || 'ضيف';
        try { localStorage.setItem('sahatiName', name); } catch (e) {}
      }
      var streamId = pushStreamId;
      addPush(stage, name, streamId, !admittedGuest); /* المدعو المقبول يدخل الغرفة مباشرة؛ queue يخفيه عن المضيف */
      [4000].forEach(function (ms) { setTimeout(function () { if (role === 'guest' && sceneFrame && document.body.contains(sceneFrame)){} }, ms); }); setStatus(admittedGuest ? 'قبلت الدعوة؛ أنت الآن على المسرح مع المضيف.' : 'أنت في قائمة الانتظار؛ سيقبلك المضيف على المسرح. ستظهر صورتك على المسرح عند قبولك.');
    } else {
      setStatus('أنت تشاهد المسرح.');
      if (videoOff()) {
        /* مشاهد الصوتي يسمع المضيف من إطار استماع مخفي، والدوائر أمامه. */
        var listen = frame('live-listen-frame', VDO + '?view=' + HOST_STREAM + '&room=' + ROOM +
          '&password=' + PASS + '&audioonly&novideo&autoplay&playsinline&cleanoutput&nocontrols&hideheader&hidemenu&mutespeaker=0&volume=100',
          'الاستماع إلى البث', 'position:absolute;width:1px;height:1px;opacity:0;border:0;pointer-events:none');
        stage.appendChild(listen);
      }
    }
    /* مزامنة شكل المضيف عند الضيف/المشاهد: إن غيّر المضيف الشكل أثناء
       البث (نبض الحضور يحدّث dataset) يُطبَّق هنا دون قطع البث. */
    if (window.__live124ShapeTimer) clearInterval(window.__live124ShapeTimer);
    window.__live124ShapeTimer = setInterval(function () {
      if (!role || role === 'host') return;
      var sh = document.body.dataset.liveShape || '';
      if (sh && appliedShape124 && sh !== appliedShape124 &&
          (SEATS123[sh] || ['solo', 'duo', '9', '16'].indexOf(sh) > -1)) {
        applyShapeLive124(sh);
      }
    }, 1500);
    var sb=document.getElementById('live-start-btn'); if(sb)sb.style.display='none'; addControls(box); if (role === 'host') setTimeout(function(){ if (window.__live126Role === 'host' && window.liveInvite && window.liveInvite.autoInviteAll126) window.liveInvite.autoInviteAll126(); }, 1500);
    window.scrollTo(0,0);
  }

  function endLive(silent) { try { if (window.__live238OnEnd) window.__live238OnEnd(silent); } catch (e238) {} /* live251-record-full: إعادة بدء داخلية لا تقطع التسجيل */ /* live238-record: انتهاء البث يحفظ التسجيل كاملاً على الهاتف */ var wasRole126 = role; if (role === 'host') setHostingOpen(false, true); if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    if (poll) clearInterval(poll);
    poll = null;
    stopCanvas161(); [pushFrame, sceneFrame, directorFrame].forEach(function (f) {
      post(f, { hangup: true });
      if (f && f.parentNode) f.parentNode.removeChild(f);
    });
    pushFrame = sceneFrame = directorFrame = null;
    statusEl = guestsEl = chatLogEl = micBtn = layoutBtn = gridEl = photoEl = null;
    stopChatChannel124(); closePreview124();
    if (window.__live124ShapeTimer) { clearInterval(window.__live124ShapeTimer); window.__live124ShapeTimer = null; }
    try { fetch(FB124 + '/' + encodeURIComponent('livehere-' + session124) + '.json', { method: 'DELETE' }).catch(function () {}); } catch (e) {}
    countEl = likeBtn124 = null; likeCount124 = 0; likeSeen124 = {}; chatSeen124 = {}; hereMap124 = {};
    admitted = {};
    guestMic = {};
    window.__live126Role = ''; if (wasRole126 === 'host' && window.liveInvite && window.liveInvite.endAutoInvite126) window.liveInvite.endAutoInvite126(); var wasRole = role; var sb2=document.getElementById('live-start-btn'); if(sb2)sb2.style.display=''; var endBox = document.getElementById('live-room'); if (endBox) endBox.removeAttribute('style');
    role = '';
    if (!silent && wasRole) {
      var box = document.getElementById('live-room');
      if (box) box.innerHTML = '<p style="text-align:center;font-weight:800">انتهى البث. يمكنك البدء من جديد متى شئت.</p>';
    }
  }

  function setLiveMode(mode) {
    liveMode = mode === 'audio' ? 'audio' : 'visual';
    /* قاعدة محمد 24 كانون الأول 03:59: البث الصوتي حالة واحدة فقط —
       عشرة أعضاء بما فيهم صاحب البث في دوائر متساوية، ولا معاينة له.
       الشكل الصوتي ثابت '10' دائماً بلا اختيار. */
    if (liveMode === 'audio') {
      try { if (document.body.dataset.liveShape !== '10') document.body.dataset.liveShape = '10'; } catch (e) {} /* live236-no-fullscreen-lock */
    }
    window.liveMode = liveMode;
  window.openLivePreview124 = openPreview124;
    window.__liveMode = liveMode;
    try { document.body.dataset.liveMode = liveMode; } catch (e) {}
    var audio = liveMode === 'audio'; if(sceneFrame){sceneFrame.style.opacity=audio?'0':'1';sceneFrame.style.pointerEvents=audio?'none':'auto';} if(pushFrame&&pushStreamId&&pushFrame.tagName!=='CANVAS'){var __ps=pushSrc(pushName,pushStreamId,pushQueued);if(pushFrame.src!==__ps)pushFrame.src=__ps;}
    var hostBtn = document.getElementById('live-start-btn');
    if (hostBtn) hostBtn.textContent = '🔴 ابدأ البث';
    var guestBtn = document.getElementById('live-guest-btn');
    if (guestBtn) guestBtn.textContent = audio ? '🎙️ اطلب الانضمام صوتياً' : '✋ اطلب الانضمام إلى المسرح';
  }

  function setup() {
    var hostBtn = document.getElementById('live-start-btn');
    if (hostBtn) hostBtn.addEventListener('click', function () { startLive('host'); });
    var guestBtn = document.getElementById('live-guest-btn');
    if (!guestBtn && hostBtn && hostBtn.parentNode) {
      guestBtn = document.createElement('button');
      guestBtn.type = 'button';
      guestBtn.id = 'live-guest-btn';
      guestBtn.style.cssText = hostBtn.getAttribute('style') || '';
      hostBtn.parentNode.insertBefore(guestBtn, hostBtn.nextSibling);
    }
    listenLayout(); applyLayout();    if (guestBtn) guestBtn.addEventListener('click', function () { if (!hostingOpen) { window.alert('الاستضافة لم تُفتح بعد؛ انتظر حتى يفتحها المضيف.'); return; } startLive('guest'); });
    /* زر المضيف له وحده، وزر الضيف لغيره. */
    var isHost = myName().indexOf('محمد فادي') === 0;
    if (hostBtn) hostBtn.style.display = '';
    if (guestBtn) guestBtn.style.display = 'none';
    document.querySelectorAll('input[name="live-camera"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        setLiveMode(radio.value === 'off' ? 'audio' : 'visual');
      });
    });
    setLiveMode(window.__liveMode || window.liveMode || 'visual');
    /* live124: دخول المشاهد ببساطة — زر مشاهدة واحد، بلا تسجيل ولا رابط.
       المشاهد يشاهد/يسمع ويكتب مداخلات؛ المسرح للمعتمدين وحدهم. */
    var panel124 = document.getElementById('live-panel');
    if (panel124 && !document.getElementById('live-watch-btn')) {
      var watchBtn = btn('👁 مشاهدة البث المباشر', '#14532d', function () {
        startLive('viewer', window.__liveMode || window.liveMode || 'visual');
      });
      watchBtn.id = 'live-watch-btn';
      watchBtn.style.cssText += ';display:block;width:min(100%,520px);margin:.7rem auto;padding:.85rem;font-size:1.1rem;border:2px solid #c9a227';
      if (isHost) watchBtn.style.display = 'none';
      panel124.appendChild(watchBtn);
    }
    /* كبسة واحدة على القائمة فوق أثناء البث ترجع للمعاينة دون الخروج منه. */
    if (!window.__live124MenuBound) {
      window.__live124MenuBound = true;
      document.addEventListener('click', function (e) {
        if (!role || !document.getElementById('live-stage')) return;
        var mb = e.target && e.target.closest ?
          e.target.closest('#sahati-menu-btn,#sahati-inline-menu>button') : null;
        if (!mb) return;
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
        openPreview124();
      }, true);
    }
  }

  window.startLive = startLive;
  window.endLive = endLive;
  window.setLiveMode = setLiveMode;
  window.liveAdmitGuest = admitGuest;
  window.liveToggleGuestMic = toggleGuestMic;
  window.liveMode = liveMode;
  window.openLivePreview124 = openPreview124;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();

try{window.__sahatiLive174=true;}catch(e){} /* live174-sahati-items */
try{window.__sahatiLive175=true;window.__sahatiLive176=true;window.__sahatiLive177=true;window.__sahatiLive178=true;window.__sahatiLive179=true;window.__sahatiLive180=true;window.__sahatiLive181=true;}catch(e){} /* live175-smooth-fill live176-zoom-out live177-no-blur-fill live178-tv-single */
