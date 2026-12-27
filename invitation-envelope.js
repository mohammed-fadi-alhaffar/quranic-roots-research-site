// ظرف بطاقة الدعوة فقط. لا يضيف هذا السكربت أي رابط إلى النسخ أو المشاركة؛
// نص الدعوة سطر قصير ورابط واحد من invitation-cards.js، والظرف من og:image.
/* live256-mail-invite-lang: الظرف و«دعوة من» بلغة القارئ باللغات الثماني. */
(function () {
  'use strict';
  var T256 = {
    ar:{alt:'ظرف بطاقة دعوة',from:'دعوة من: ',member:'عضو في موقعنا'},
    en:{alt:'Invitation card envelope',from:'Invitation from: ',member:'A member of our site'},
    it:{alt:'Busta della carta di invito',from:'Invito da: ',member:'Un membro del nostro sito'},
    ru:{alt:'Конверт пригласительной карточки',from:'Приглашение от: ',member:'Участник нашего сайта'},
    he:{alt:'מעטפת כרטיס הזמנה',from:'הזמנה מ: ',member:'חבר באתר שלנו'},
    de:{alt:'Umschlag der Einladungskarte',from:'Einladung von: ',member:'Ein Mitglied unserer Website'},
    fr:{alt:'Enveloppe de la carte d’invitation',from:'Invitation de : ',member:'Un membre de notre site'},
    uk:{alt:'Конверт запрошувальної картки',from:'Запрошення від: ',member:'Учасник нашого сайту'}
  };
  var NAMES256 = {
    'محمد فادي الحفار':{en:'Mohammed Fadi Al-Haffar',it:'Mohammed Fadi Al-Haffar',ru:'Мохаммед Фади Аль-Хаффар',he:'מוחמד פאדי אל-חפאר',de:'Mohammed Fadi Al-Haffar',fr:'Mohammed Fadi Al-Haffar',uk:'Мохаммед Фаді Аль-Хаффар'},
    'إيهاب':{en:'Ihab',it:'Ihab',ru:'Ихаб',he:'איהאב',de:'Ihab',fr:'Ihab',uk:'Іхаб'},
    'ايهاب':{en:'Ihab',it:'Ihab',ru:'Ихаб',he:'איהאב',de:'Ihab',fr:'Ihab',uk:'Іхаб'},
    'يزيد':{en:'Yazid',it:'Yazid',ru:'Язид',he:'יזיד',de:'Yazid',fr:'Yazid',uk:'Язід'},
    'اندماج':{en:'Fusion',it:'Fusion',ru:'Фьюжн',he:'פיוז׳ן',de:'Fusion',fr:'Fusion',uk:'Фьюжн'},
    'أبو مهند':{en:'Abu Muhannad',it:'Abu Muhannad',ru:'Абу Муханнад',he:'אבו מוהנד',de:'Abu Muhannad',fr:'Abu Muhannad',uk:'Абу Муханнад'},
    'لين':{en:'Leen',it:'Leen',ru:'Лин',he:'לין',de:'Leen',fr:'Leen',uk:'Лін'},
    'نوف':{en:'Nouf',it:'Nouf',ru:'Нуф',he:'נוף',de:'Nouf',fr:'Nouf',uk:'Нуф'},
    'فوزان':{en:'Fawzan',it:'Fawzan',ru:'Фавзан',he:'פאוזאן',de:'Fawzan',fr:'Fawzan',uk:'Фавзан'}
  };
  function lang256() {
    var l = '';
    try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || document.documentElement.lang || 'ar'; } catch (e) {}
    l = String(l).slice(0, 2);
    return T256[l] ? l : 'ar';
  }
  function memberName() {
    try { return (localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || '').trim(); } catch (e) { return ''; }
  }
  function displayName256(name, l) {
    if (!name) return T256[l].member;
    if (l !== 'ar' && NAMES256[name] && NAMES256[name][l]) return NAMES256[name][l];
    return name;
  }
  var painted256 = '';
  function envelope(name) {
    var l = lang256();
    painted256 = l;
    var fig = document.createElement('figure');
    fig.id = 'invitation-envelope';
    fig.style.cssText = 'position:relative;margin:0 auto 1rem;max-width:640px';
    var img = document.createElement('img');
    img.src = 'invitation-envelope.png';
    img.alt = T256[l].alt;
    img.style.cssText = 'display:block;width:100%;height:auto;border-radius:16px;border:1px solid #c9a227';
    var cap = document.createElement('figcaption');
    cap.style.cssText = 'position:absolute;right:1rem;left:1rem;bottom:1rem;text-align:center;background:rgba(0,0,0,.55);color:#fff;border-radius:12px;padding:.5rem';
    cap.textContent = T256[l].from;
    var span = document.createElement('span');
    span.id = 'invite-inviter-name';
    span.textContent = displayName256(name, l);
    cap.appendChild(span);
    fig.appendChild(img);
    fig.appendChild(cap);
    return fig;
  }
  function repaint256() {
    var l = lang256();
    if (l === painted256) return;
    var old = document.getElementById('invitation-envelope');
    if (!old || !old.parentNode) return;
    old.parentNode.replaceChild(envelope(memberName()), old);
  }
  function initSahati() {
    var host = document.getElementById('invitations');
    if (!host || document.getElementById('invitation-envelope')) return;
    var fig = envelope(memberName());
    host.insertBefore(fig, host.firstChild);
    var old = document.getElementById('invite-share-link');
    if (old) old.remove();
  }
  function initArena() {
    var panel = document.getElementById('invite');
    if (!panel || document.getElementById('invitation-envelope')) return;
    panel.insertBefore(envelope(memberName()), panel.firstChild);
  }
  function init() { initSahati(); initArena(); setInterval(repaint256, 1200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
