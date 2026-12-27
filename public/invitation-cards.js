/* بطاقات الدعوة في ساحتي للمؤهلين فقط: محمد بلا حد، ويزيد/Fusion 10،
   وإيهاب 10، وأبو مهند 10، وDeniz 10، ولين 10، ونوف 10. لا تظهر لأي شخص آخر، بمن فيهم فوزان.
   نص المشاركة سطر قصير ورابط دعوة واحد قصير فقط، والظرف من og:image. */
(function () {
  'use strict';
  var QUOTA = 10;
  function ls(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function setLs(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u0652]/g, '')
      .replace(/[إأآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  }
  function removeOldCards() {
    document.querySelectorAll('section').forEach(function (s) {
      if (s.id === 'invitation-cards') return;
      var h = s.querySelector('h2');
      if (h && h.textContent.indexOf('بطاقات دعوة') !== -1) s.remove();
    });
    var oldLink = document.getElementById('invite-share-link');
    if (oldLink) oldLink.remove();
  }
  /* live225-invite-identity: يزيد مسجّل «اندماج» (Fusion)؛ صندوق البريد يعرفه
     باندماج وبطاقات الدعوة لم تكن تعرفه فبقي الصندوق فارغاً عنده. التعرف الآن
     من هوية الجهاز وحدها: الاسم بكل صوره (اندماج/يزيد/Fusion) والمعرّف
     المحفوظ (sahatiSlug212/sahatiMemberId)، ولا يمنح رابط صفحة عضو آخر بطاقاته. */
  var rawName = [ls('sahatiName'), ls('arenaName'), ls('ownName'), ls('sahatiMemberName'),
    ls('memberName'), ls('arenaMemberName'), ls('sahatiUserName'), ls('userName'),
    ls('displayName')].join(' ');
  var who = norm(rawName);
  var slugId = norm(ls('sahatiSlug212') || ls('sahatiMemberId') || ls('memberId') || '');
  var person = '';
  if (/فوزان|fawzan/.test(who) || slugId === 'fawzan') person = '';
  else if (slugId === 'mohammed-fadi-alhaffar' || slugId === 'mohammed' || /محمد فادي|الحفار|mohammed|mohammad/.test(who)) person = 'mohammed';
  else if (slugId === 'fusion' || slugId === 'yazid' || slugId === 'yazeed' || /اندماج|يزيد|fusion|yazid|yazeed/.test(who)) person = 'yazid';
  else if (slugId === 'ehab' || slugId === 'ihab' || /ايهاب|ihab|ehab|eihab/.test(who)) person = 'ihab';
  else if (slugId === 'abu-mohannad' || slugId === 'abu-muhannad' || /ابو مهند|abu muhannad|abu mohannad|muhannad|mohannad/.test(who)) person = 'abu';
  else if (slugId === 'lain' || slugId === 'leen' || /لين|leen|lain/.test(who)) person = 'leen';
  else if (slugId === 'deniz' || /deniz|دينيز/.test(who)) person = 'deniz';
  else if (slugId === 'nouf' || /نوف|nouf|nof/.test(who)) person = 'nouf';
  if (!person) {
    removeOldCards();
    setInterval(removeOldCards, 900);
    return;
  }
  var names = { mohammed: 'محمد فادي الحفار', yazid: 'يزيد', ihab: 'إيهاب', abu: 'أبو مهند', leen: 'لين', deniz: 'Deniz', nouf: 'نوف' };
  var name = names[person];
  var isMohammed = person === 'mohammed';
  var isMember = true;
  var usedKey = 'inviteCardsUsed:' + person;
  function used() { return Math.max(0, parseInt(ls(usedKey), 10) || 0); }
  function left() { return isMohammed ? Infinity : Math.max(0, QUOTA - used()); }
  function makeCode() {
    var s = '';
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    for (var i = 0; i < 8; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  }
  var code = makeCode();
  var consumed = false;
  function siteFile(file) {
    return location.origin + location.pathname.replace(/[^/]*$/, file);
  }
  function envelopeUrl() { return siteFile('invitation-envelope.png'); }
  function inviteLink() {
    var l = inviteLang235();
    var file = l === 'ar' ? 'invite.html' : 'invite-' + l + '.html';
    return siteFile(file) + '?invite=' + encodeURIComponent(code) + '&code=' + encodeURIComponent(code) + '&from=' + encodeURIComponent(person) + '&inviter=' + encodeURIComponent(name) + '&lang=' + l;
  }
  /* live235-invite-our-site: محمد 27 كانون الأول 06:25 CET نص الدعوة
     الخاصة «دعوة خاصة للانضمام إلى موقعنا» بكل اللغات. */
  var INVITE235 = {
    ar: ['رسالة خاصة لك فقط، لا تنشرها علنًا: دعوة خاصة للانضمام إلى موقعنا', 'دعوة خاصة للانضمام إلى موقعنا'],
    en: ['A private message for you only, do not publish it: a special invitation to join our site', 'A special invitation to join our site'],
    it: ['Un messaggio privato solo per te, non pubblicarlo: un invito speciale a unirti al nostro sito', 'Un invito speciale a unirti al nostro sito'],
    ru: ['Личное сообщение только для вас, не публикуйте его: особое приглашение присоединиться к нашему сайту', 'Особое приглашение присоединиться к нашему сайту'],
    he: ['הודעה פרטית רק בשבילך, אל תפרסם אותה: הזמנה מיוחדת להצטרף לאתר שלנו', 'הזמנה מיוחדת להצטרף לאתר שלנו'],
    de: ['Eine private Nachricht nur für dich, veröffentliche sie nicht: eine besondere Einladung, unserer Website beizutreten', 'Eine besondere Einladung, unserer Website beizutreten'],
    fr: ['Un message privé pour vous seul, ne le publiez pas : une invitation spéciale à rejoindre notre site', 'Une invitation spéciale à rejoindre notre site'],
    uk: ['Особисте повідомлення тільки для вас, не публікуйте його: особливе запрошення приєднатися до нашого сайту', 'Особливе запрошення приєднатися до нашого сайту']
  }; /* live253-ukrainian */
  function inviteLang235() {
    var l = '';
    try { l = new URLSearchParams(location.search).get('lang') || ls('lang') || document.documentElement.lang || 'ar'; } catch (e) {}
    l = String(l).slice(0, 2);
    return INVITE235[l] ? l : 'ar';
  }
  function inviteTitle235() { return INVITE235[inviteLang235()][1]; }

  /* live256-mail-invite-lang: محمد 27 كانون الأول 22:52 CET قلب الموقع
     للإيطالي فبقي بريده ودعواته وبطاقة دعوته عربياً فلم يرسل دعوة
     غابرييل. كل لغة موقع مستقل: واجهة البطاقة كلها بلغة القارئ
     باللغات الثماني، ورابطها ووصفها بلغة القارئ الحالية. */
  var NAMES256 = {
    mohammed: {ar:'محمد فادي الحفار',en:'Mohammed Fadi Al-Haffar',it:'Mohammed Fadi Al-Haffar',ru:'Мохаммед Фади Аль-Хаффар',he:'מוחמד פאדי אל-חפאר',de:'Mohammed Fadi Al-Haffar',fr:'Mohammed Fadi Al-Haffar',uk:'Мохаммед Фаді Аль-Хаффар'},
    yazid: {ar:'يزيد',en:'Yazid',it:'Yazid',ru:'Язид',he:'יזיד',de:'Yazid',fr:'Yazid',uk:'Язід'},
    ihab: {ar:'إيهاب',en:'Ihab',it:'Ihab',ru:'Ихаб',he:'איהאב',de:'Ihab',fr:'Ihab',uk:'Іхаб'},
    abu: {ar:'أبو مهند',en:'Abu Muhannad',it:'Abu Muhannad',ru:'Абу Муханнад',he:'אבו מוהנד',de:'Abu Muhannad',fr:'Abu Muhannad',uk:'Абу Муханнад'},
    leen: {ar:'لين',en:'Leen',it:'Leen',ru:'Лин',he:'לין',de:'Leen',fr:'Leen',uk:'Лін'},
    deniz: {ar:'Deniz',en:'Deniz',it:'Deniz',ru:'Дениз',he:'דניז',de:'Deniz',fr:'Deniz',uk:'Деніз'},
    nouf: {ar:'نوف',en:'Nouf',it:'Nouf',ru:'Нуф',he:'נוף',de:'Nouf',fr:'Nouf',uk:'Нуф'}
  };
  var CARD256 = {
    ar:{aria:'بطاقات الدعوة',h2:'🎟️ دعواتي للإرسال — بطاقات الدعوة',alt:'ظرف دعوة خاصة للانضمام إلى موقعنا',caption:'ظرف بطاقة الدعوة، ويظهر أيضاً في معاينة الرابط عند إرسالها كرسالة خاصة.',intro:'أرسل بطاقة دعوة إلى من تثق به، بالبريد الإلكتروني أو بنسخ رابط الدعوة أو بإرسالها كرسالة خاصة إلى شخص واحد، ولا تنشرها في منشور عام، مع صورة الظرف.',email:'بريد المدعو الإلكتروني (اختياري)',link:'رابط الدعوة الحالي',share:'📤 إرسال البطاقة كرسالة خاصة',mail:'📧 إرسال بالبريد',copy:'🔗 نسخ رابط الدعوة',fresh:'بطاقة جديدة',countMoh:'حصتك يا {name}: بطاقات دعوة بلا حد ∞، فأرسل ما تشاء بالبريد أو بالرابط.',count:'حصتك يا {name}: {quota} بطاقات دعوة، والمتبقي لك الآن {left} من {quota}.',usedAll:'لقد استعملت بطاقات الدعوة العشر كلها، فلا بطاقات متبقية الآن.',sentCopied:'نُسخ رابط بطاقة الدعوة، والمتبقي لك {left}.',sentOpened:'فُتحت رسالة خاصة لإرسال بطاقة الدعوة، والمتبقي لك {left}.',sentMail:'فُتح بريدك لإرسال بطاقة الدعوة، والمتبقي لك {left}.',unlimited:'بلا حد ∞',prompt:'انسخ رابط الدعوة:',newStatus:'أُنشئت بطاقة دعوة جديدة بظرفها، فشاركها أو أرسلها بالبريد أو انسخ رابطها.'},
    en:{aria:'Invitation cards',h2:'🎟️ Invitations to send — invitation cards',alt:'Envelope of a special invitation to join our site',caption:'The invitation card envelope; it also appears in the link preview when sent as a private message.',intro:'Send an invitation card to someone you trust, by email, by copying the invitation link, or as a private message to one person. Do not publish it in a public post. The envelope picture goes with it.',email:'Invitee email (optional)',link:'Current invitation link',share:'📤 Send the card as a private message',mail:'📧 Send by email',copy:'🔗 Copy the invitation link',fresh:'New card',countMoh:'Your share, {name}: unlimited invitation cards ∞ — send as many as you wish by email or link.',count:'Your share, {name}: {quota} invitation cards; you now have {left} of {quota} left.',usedAll:'You have used all ten invitation cards; none are left now.',sentCopied:'The invitation card link was copied; you have {left} left.',sentOpened:'A private message was opened to send the invitation card; you have {left} left.',sentMail:'Your email was opened to send the invitation card; you have {left} left.',unlimited:'unlimited ∞',prompt:'Copy the invitation link:',newStatus:'A new invitation card with its envelope was created; share it, email it, or copy its link.'},
    it:{aria:'Carte di invito',h2:'🎟️ Inviti da inviare — carte di invito',alt:'Busta di un invito speciale a unirti al nostro sito',caption:'La busta della carta di invito; appare anche nell’anteprima del link quando viene inviata come messaggio privato.',intro:'Invia una carta di invito a una persona di cui ti fidi, per email, copiando il link di invito o come messaggio privato a una sola persona. Non pubblicarla in un post pubblico. L’immagine della busta l’accompagna.',email:'Email dell’invitato (facoltativa)',link:'Link di invito attuale',share:'📤 Invia la carta come messaggio privato',mail:'📧 Invia per email',copy:'🔗 Copia il link di invito',fresh:'Nuova carta',countMoh:'La tua quota, {name}: carte di invito illimitate ∞ — inviane quante vuoi per email o tramite link.',count:'La tua quota, {name}: {quota} carte di invito; te ne restano ora {left} su {quota}.',usedAll:'Hai usato tutte e dieci le carte di invito; non ne restano.',sentCopied:'Il link della carta di invito è stato copiato; te ne restano {left}.',sentOpened:'È stato aperto un messaggio privato per inviare la carta di invito; te ne restano {left}.',sentMail:'La tua email è stata aperta per inviare la carta di invito; te ne restano {left}.',unlimited:'illimitate ∞',prompt:'Copia il link di invito:',newStatus:'È stata creata una nuova carta di invito con la sua busta; condividila, inviala per email o copia il suo link.'},
    ru:{aria:'Пригласительные карточки',h2:'🎟️ Приглашения для отправки — пригласительные карточки',alt:'Конверт особого приглашения присоединиться к нашему сайту',caption:'Конверт пригласительной карточки; он также появляется в предпросмотре ссылки при отправке личным сообщением.',intro:'Отправьте пригласительную карточку тому, кому доверяете: по электронной почте, скопировав ссылку приглашения или личным сообщением одному человеку. Не публикуйте её в открытом посте. Картинка конверта прилагается.',email:'Электронная почта приглашённого (необязательно)',link:'Текущая ссылка приглашения',share:'📤 Отправить карточку личным сообщением',mail:'📧 Отправить по почте',copy:'🔗 Скопировать ссылку приглашения',fresh:'Новая карточка',countMoh:'Ваша доля, {name}: пригласительные карточки без предела ∞ — отправляйте сколько хотите по почте или ссылкой.',count:'Ваша доля, {name}: {quota} пригласительных карточек; у вас осталось {left} из {quota}.',usedAll:'Вы использовали все десять пригласительных карточек; больше не осталось.',sentCopied:'Ссылка пригласительной карточки скопирована; у вас осталось {left}.',sentOpened:'Открыто личное сообщение для отправки пригласительной карточки; у вас осталось {left}.',sentMail:'Ваша почта открыта для отправки пригласительной карточки; у вас осталось {left}.',unlimited:'без предела ∞',prompt:'Скопируйте ссылку приглашения:',newStatus:'Создана новая пригласительная карточка с конвертом; поделитесь ею, отправьте по почте или скопируйте ссылку.'},
    he:{aria:'כרטיסי הזמנה',h2:'🎟️ הזמנות לשליחה — כרטיסי הזמנה',alt:'מעטפת הזמנה מיוחדת להצטרף לאתר שלנו',caption:'מעטפת כרטיס ההזמנה; היא מופיעה גם בתצוגה המקדימה של הקישור כששולחים אותה בהודעה פרטית.',intro:'שלח כרטיס הזמנה למי שאתה סומך עליו, בדוא״ל, בהעתקת קישור ההזמנה או בהודעה פרטית לאדם אחד. אל תפרסם אותו בפוסט ציבורי. תמונת המעטפה מצורפת.',email:'דוא״ל המוזמן (אופציונלי)',link:'קישור ההזמנה הנוכחי',share:'📤 שלח את הכרטיס בהודעה פרטית',mail:'📧 שלח בדוא״ל',copy:'🔗 העתק את קישור ההזמנה',fresh:'כרטיס חדש',countMoh:'החלק שלך, {name}: כרטיסי הזמנה בלי הגבלה ∞ — שלח כמה שתרצה בדוא״ל או בקישור.',count:'החלק שלך, {name}: {quota} כרטיסי הזמנה; נשארו לך עכשיו {left} מתוך {quota}.',usedAll:'השתמשת בכל עשרת כרטיסי ההזמנה; לא נשארו כרטיסים.',sentCopied:'קישור כרטיס ההזמנה הועתק; נשארו לך {left}.',sentOpened:'נפתחה הודעה פרטית לשליחת כרטיס ההזמנה; נשארו לך {left}.',sentMail:'הדוא״ל שלך נפתח לשליחת כרטיס ההזמנה; נשארו לך {left}.',unlimited:'בלי הגבלה ∞',prompt:'העתק את קישור ההזמנה:',newStatus:'נוצר כרטיס הזמנה חדש עם המעטפה שלו; שתף אותו, שלח בדוא״ל או העתק את הקישור.'},
    de:{aria:'Einladungskarten',h2:'🎟️ Einladungen zum Senden — Einladungskarten',alt:'Umschlag einer besonderen Einladung, unserer Website beizutreten',caption:'Der Umschlag der Einladungskarte; er erscheint auch in der Linkvorschau, wenn sie als private Nachricht gesendet wird.',intro:'Sende eine Einladungskarte an jemanden, dem du vertraust: per E-Mail, durch Kopieren des Einladungslinks oder als private Nachricht an eine Person. Veröffentliche sie nicht in einem öffentlichen Beitrag. Das Umschlagbild ist dabei.',email:'E-Mail des Eingeladenen (optional)',link:'Aktueller Einladungslink',share:'📤 Karte als private Nachricht senden',mail:'📧 Per E-Mail senden',copy:'🔗 Einladungslink kopieren',fresh:'Neue Karte',countMoh:'Dein Anteil, {name}: Einladungskarten ohne Limit ∞ — sende so viele du möchtest per E-Mail oder Link.',count:'Dein Anteil, {name}: {quota} Einladungskarten; dir bleiben jetzt {left} von {quota}.',usedAll:'Du hast alle zehn Einladungskarten verwendet; es sind keine mehr übrig.',sentCopied:'Der Link der Einladungskarte wurde kopiert; dir bleiben {left}.',sentOpened:'Eine private Nachricht zum Senden der Einladungskarte wurde geöffnet; dir bleiben {left}.',sentMail:'Deine E-Mail zum Senden der Einladungskarte wurde geöffnet; dir bleiben {left}.',unlimited:'ohne Limit ∞',prompt:'Kopiere den Einladungslink:',newStatus:'Eine neue Einladungskarte mit ihrem Umschlag wurde erstellt; teile sie, sende sie per E-Mail oder kopiere ihren Link.'},
    fr:{aria:'Cartes d’invitation',h2:'🎟️ Invitations à envoyer — cartes d’invitation',alt:'Enveloppe d’une invitation spéciale à rejoindre notre site',caption:'L’enveloppe de la carte d’invitation ; elle apparaît aussi dans l’aperçu du lien lorsqu’elle est envoyée en message privé.',intro:'Envoyez une carte d’invitation à une personne de confiance, par e-mail, en copiant le lien d’invitation ou en message privé à une seule personne. Ne la publiez pas dans un message public. L’image de l’enveloppe l’accompagne.',email:'E-mail de l’invité (facultatif)',link:'Lien d’invitation actuel',share:'📤 Envoyer la carte en message privé',mail:'📧 Envoyer par e-mail',copy:'🔗 Copier le lien d’invitation',fresh:'Nouvelle carte',countMoh:'Votre part, {name} : des cartes d’invitation sans limite ∞ — envoyez-en autant que vous voulez par e-mail ou par lien.',count:'Votre part, {name} : {quota} cartes d’invitation ; il vous en reste {left} sur {quota}.',usedAll:'Vous avez utilisé les dix cartes d’invitation ; il n’en reste plus.',sentCopied:'Le lien de la carte d’invitation a été copié ; il vous en reste {left}.',sentOpened:'Un message privé a été ouvert pour envoyer la carte d’invitation ; il vous en reste {left}.',sentMail:'Votre e-mail a été ouvert pour envoyer la carte d’invitation ; il vous en reste {left}.',unlimited:'sans limite ∞',prompt:'Copiez le lien d’invitation :',newStatus:'Une nouvelle carte d’invitation avec son enveloppe a été créée ; partagez-la, envoyez-la par e-mail ou copiez son lien.'},
    uk:{aria:'Запрошувальні картки',h2:'🎟️ Запрошення для надсилання — запрошувальні картки',alt:'Конверт особливого запрошення приєднатися до нашого сайту',caption:'Конверт запрошувальної картки; він також з’являється у попередньому перегляді посилання, коли її надсилають особистим повідомленням.',intro:'Надішліть запрошувальну картку тому, кому довіряєте: електронною поштою, скопіювавши посилання запрошення або особистим повідомленням одній людині. Не публікуйте її у відкритому дописі. Зображення конверта додається.',email:'Електронна пошта запрошеного (необов’язково)',link:'Поточне посилання запрошення',share:'📤 Надіслати картку особистим повідомленням',mail:'📧 Надіслати поштою',copy:'🔗 Скопіювати посилання запрошення',fresh:'Нова картка',countMoh:'Ваша частка, {name}: запрошувальні картки без обмеження ∞ — надсилайте скільки хочете поштою або посиланням.',count:'Ваша частка, {name}: {quota} запрошувальних карток; у вас залишилося {left} з {quota}.',usedAll:'Ви використали всі десять запрошувальних карток; більше не залишилося.',sentCopied:'Посилання запрошувальної картки скопійовано; у вас залишилося {left}.',sentOpened:'Відкрито особисте повідомлення для надсилання запрошувальної картки; у вас залишилося {left}.',sentMail:'Вашу пошту відкрито для надсилання запрошувальної картки; у вас залишилося {left}.',unlimited:'без обмеження ∞',prompt:'Скопіюйте посилання запрошення:',newStatus:'Створено нову запрошувальну картку з її конвертом; поділіться нею, надішліть поштою або скопіюйте посилання.'}
  };
  function card256() { return CARD256[inviteLang235()] || CARD256.ar; }
  function fill256(t) {
    return String(t).replace('{name}', NAMES256[person][inviteLang235()] || name)
      .replace(/\{quota\}/g, String(QUOTA)).replace(/\{left\}/g, String(left()));
  }

  function inviteText() {
    return INVITE235[inviteLang235()][0] + '\n' + inviteLink();
  }
  var section = document.createElement('section');
  section.id = 'invitation-cards';
  section.className = 'panel open invitation-cards';
  section.innerHTML =
    '<h2 class="invite-cards-h2"></h2>' +
    '<figure style="margin:10px auto;text-align:center">' +
    '<img class="invite-cards-envelope" src="invitation-envelope.png" ' +
    'width="1080" height="1350" loading="lazy" ' +
    'style="display:block;margin:auto;width:100%;max-width:320px;height:auto;border-radius:16px">' +
    '<figcaption class="invite-cards-caption"></figcaption></figure>' +
    '<p class="invite-cards-count"></p>' +
    '<p class="invite-cards-intro"></p>' +
    '<label style="display:block;margin:8px 0"><span class="invite-cards-email-label"></span>' +
    '<input type="email" class="invite-cards-email" dir="ltr" placeholder="name@example.com" ' +
    'style="display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:10px;border-radius:10px"></label>' +
    '<label style="display:block;margin:8px 0"><span class="invite-cards-link-label"></span>' +
    '<input type="text" class="invite-cards-link" dir="ltr" readonly ' +
    'style="display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:10px;border-radius:10px"></label>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
    '<button type="button" class="btn primary invite-cards-share"></button>' +
    '<button type="button" class="btn invite-cards-mail"></button>' +
    '<button type="button" class="btn invite-cards-copy"></button>' +
    '<button type="button" class="btn invite-cards-new"></button>' +
    '</div>' +
    '<p class="invite-cards-status" role="status"></p>';
  var countEl = section.querySelector('.invite-cards-count');
  var linkEl = section.querySelector('.invite-cards-link');
  var emailEl = section.querySelector('.invite-cards-email');
  var statusEl = section.querySelector('.invite-cards-status');
  var shareBtn = section.querySelector('.invite-cards-share');
  var mailBtn = section.querySelector('.invite-cards-mail');
  var copyBtn = section.querySelector('.invite-cards-copy');
  var newBtn = section.querySelector('.invite-cards-new');
  var paintedLang256 = '';
  function paint256() {
    var t = card256();
    paintedLang256 = inviteLang235();
    section.setAttribute('aria-label', t.aria);
    section.querySelector('.invite-cards-h2').textContent = t.h2;
    section.querySelector('.invite-cards-envelope').alt = t.alt;
    section.querySelector('.invite-cards-caption').textContent = t.caption;
    section.querySelector('.invite-cards-intro').textContent = t.intro;
    section.querySelector('.invite-cards-email-label').textContent = t.email;
    section.querySelector('.invite-cards-link-label').textContent = t.link;
    shareBtn.textContent = t.share;
    mailBtn.textContent = t.mail;
    copyBtn.textContent = t.copy;
    newBtn.textContent = t.fresh;
  }
  function render() {
    if (paintedLang256 !== inviteLang235()) paint256();
    linkEl.value = inviteLink();
    countEl.textContent = fill256(isMohammed ? card256().countMoh : card256().count);
    var canSend = isMember && (isMohammed || consumed || left() > 0);
    shareBtn.disabled = !canSend;
    mailBtn.disabled = !canSend;
    copyBtn.disabled = !canSend;
    newBtn.disabled = !isMember || (!isMohammed && left() <= 0);
    if (!isMohammed && left() <= 0 && consumed) {
      statusEl.textContent = card256().usedAll;
    }
  }
  function consume() {
    if (consumed || isMohammed) { consumed = true; return true; }
    if (left() <= 0) { render(); return false; }
    setLs(usedKey, String(used() + 1));
    consumed = true;
    return true;
  }
  function sentStatus(kind256) {
    var t = card256();
    var leftTxt = isMohammed ? t.unlimited : left() + ' / ' + QUOTA;
    statusEl.textContent = t[kind256].replace('{left}', leftTxt);
  }
  function copyInvite() {
    var text = inviteText();
    function done() { sentStatus('sentCopied'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { window.prompt(card256().prompt, text); done(); });
    } else {
      window.prompt(card256().prompt, text);
      done();
    }
  }
  shareBtn.addEventListener('click', function () {
    if (!consume()) return;
    render();
    var data = { title: inviteTitle235(), text: inviteText() };
    function sharePlain() {
      if (window.open) {
        window.open('https://wa.me/?text=' + encodeURIComponent(data.text), '_blank'); sentStatus('sentOpened');
      } else {
        copyInvite();
      }
    }
    if (false && window.fetch && window.File) {
      fetch(envelopeUrl()).then(function (r) { return r.blob(); }).then(function (blob) {
        var file = new File([blob], 'invitation-envelope.png', { type: 'image/png' });
        var withFile = { title: data.title, text: inviteText(), files: [file] };
        if (navigator.canShare && navigator.canShare(withFile)) {
          sharePlain(); return;
        }
        sharePlain();
      }).catch(sharePlain);
    } else {
      sharePlain();
    }
  });
  mailBtn.addEventListener('click', function () {
    if (!consume()) return;
    render();
    var to = (emailEl.value || '').trim();
    location.href = 'mailto:' + encodeURIComponent(to) +
      '?subject=' + encodeURIComponent(inviteTitle235()) +
      '&body=' + encodeURIComponent(inviteText());
    sentStatus('sentMail');
  });
  copyBtn.addEventListener('click', function () {
    if (!consume()) return;
    render();
    copyInvite();
  });
  newBtn.addEventListener('click', function () {
    if (!isMohammed && left() <= 0) { render(); return; }
    code = makeCode();
    consumed = false;
    statusEl.textContent = card256().newStatus;
    render();
  });
  function host() {
    return document.querySelector('.sahati') || document.querySelector('main') || document.body;
  }
  function ensureVisible() {
    removeOldCards();
    var slot144 = document.getElementById('mail144-cards-slot');
    if (slot144) { if (section.parentNode !== slot144) slot144.appendChild(section); if(!section.classList.contains('open'))section.classList.add('open'); var disp243=document.body.getAttribute('data-sahati-view') === 'mail' ? 'block' : 'none'; if(section.style.getPropertyValue('display')!==disp243)section.style.setProperty('display', disp243, 'important'); /* live243-no-shake */ return; }
    var h = host();
    if (!h) return;
    if (section.parentNode !== h) {
      var posts = null;
      var heads = h.querySelectorAll('h2');
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].textContent.indexOf('منشورات الأعضاء') !== -1) {
          posts = heads[i].closest('section') || heads[i];
          break;
        }
      }
      if (posts && posts.parentNode === h) h.insertBefore(section, posts);
      else h.appendChild(section);
    }
    section.classList.add('open');
    section.style.setProperty('display', document.body.getAttribute('data-sahati-view') === 'mail' ? 'block' : 'none', 'important');
    section.style.setProperty('visibility', 'visible', 'important');
    section.style.setProperty('opacity', '1', 'important');
    section.removeAttribute('hidden');
  }
  function init() {
    render();
    ensureVisible();
    setInterval(function () { ensureVisible(); if (paintedLang256 !== inviteLang235()) render(); }, 900); /* live256-mail-invite-lang */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
