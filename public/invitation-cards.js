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
    return siteFile('invite.html') + '?invite=' + encodeURIComponent(code) + '&code=' + encodeURIComponent(code) + '&from=' + encodeURIComponent(person) + '&inviter=' + encodeURIComponent(name);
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
  function inviteText() {
    return INVITE235[inviteLang235()][0] + '\n' + inviteLink();
  }
  var section = document.createElement('section');
  section.id = 'invitation-cards';
  section.className = 'panel open invitation-cards';
  section.setAttribute('aria-label', 'بطاقات الدعوة');
  section.innerHTML =
    '<h2>🎟️ دعواتي للإرسال — بطاقات الدعوة</h2>' +
    '<figure style="margin:10px auto;text-align:center">' +
    '<img class="invite-cards-envelope" src="invitation-envelope.png" ' +
    'alt="ظرف دعوة خاصة للانضمام إلى موقعنا" width="1080" height="1350" loading="lazy" ' +
    'style="display:block;margin:auto;width:100%;max-width:320px;height:auto;border-radius:16px">' +
    '<figcaption>ظرف بطاقة الدعوة، ويظهر أيضاً في معاينة الرابط عند إرسالها كرسالة خاصة.</figcaption></figure>' +
    '<p class="invite-cards-count"></p>' +
    '<p>أرسل بطاقة دعوة إلى من تثق به، بالبريد الإلكتروني أو بنسخ رابط الدعوة أو بإرسالها كرسالة خاصة إلى شخص واحد، ولا تنشرها في منشور عام، مع صورة الظرف.</p>' +
    '<label style="display:block;margin:8px 0">بريد المدعو الإلكتروني (اختياري)' +
    '<input type="email" class="invite-cards-email" dir="ltr" placeholder="name@example.com" ' +
    'style="display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:10px;border-radius:10px"></label>' +
    '<label style="display:block;margin:8px 0">رابط الدعوة الحالي' +
    '<input type="text" class="invite-cards-link" dir="ltr" readonly ' +
    'style="display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:10px;border-radius:10px"></label>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
    '<button type="button" class="btn primary invite-cards-share">📤 إرسال البطاقة كرسالة خاصة</button>' +
    '<button type="button" class="btn invite-cards-mail">📧 إرسال بالبريد</button>' +
    '<button type="button" class="btn invite-cards-copy">🔗 نسخ رابط الدعوة</button>' +
    '<button type="button" class="btn invite-cards-new">بطاقة جديدة</button>' +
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
  function render() {
    linkEl.value = inviteLink();
    if (isMohammed) {
      countEl.textContent = 'حصتك يا محمد فادي الحفار: بطاقات دعوة بلا حد ∞، فأرسل ما تشاء بالبريد أو بالرابط.';
    } else {
      countEl.textContent = 'حصتك يا ' + name + ': ' + QUOTA + ' بطاقات دعوة، والمتبقي لك الآن ' + left() + ' من ' + QUOTA + '.';
    }
    var canSend = isMember && (isMohammed || consumed || left() > 0);
    shareBtn.disabled = !canSend;
    mailBtn.disabled = !canSend;
    copyBtn.disabled = !canSend;
    newBtn.disabled = !isMember || (!isMohammed && left() <= 0);
    if (!isMohammed && left() <= 0 && consumed) {
      statusEl.textContent = 'لقد استعملت بطاقات الدعوة العشر كلها، فلا بطاقات متبقية الآن.';
    }
  }
  function consume() {
    if (consumed || isMohammed) { consumed = true; return true; }
    if (left() <= 0) { render(); return false; }
    setLs(usedKey, String(used() + 1));
    consumed = true;
    return true;
  }
  function sentStatus(verb) {
    statusEl.textContent = verb + ' بطاقة الدعوة، والمتبقي لك ' +
      (isMohammed ? 'بلا حد ∞' : left() + ' من ' + QUOTA) + '.';
  }
  function copyInvite() {
    var text = inviteText();
    function done() { sentStatus('نُسخ رابط'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { window.prompt('انسخ رابط الدعوة:', text); done(); });
    } else {
      window.prompt('انسخ رابط الدعوة:', text);
      done();
    }
  }
  shareBtn.addEventListener('click', function () {
    if (!consume()) return;
    render();
    var data = { title: inviteTitle235(), text: inviteText() };
    function sharePlain() {
      if (window.open) {
        window.open('https://wa.me/?text=' + encodeURIComponent(data.text), '_blank'); sentStatus('فُتحت رسالة خاصة لإرسال');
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
    sentStatus('فُتح بريدك لإرسال');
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
    statusEl.textContent = 'أُنشئت بطاقة دعوة جديدة بظرفها، فشاركها أو أرسلها بالبريد أو انسخ رابطها.';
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
    setInterval(ensureVisible, 900);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
