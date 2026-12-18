/* ساحتي: صور الأعضاء المعتمدة من members-feed.json تظهر على كل الأجهزة.
   الصورة التي يختارها العضو تظهر له فورا على جهازه، وترسل نسخة منها
   بالبريد الى محمد ونورا للمراجعة؛ بعد الاعتماد يكتب رابطها في حقل
   photo الخاص بالعضو في members-feed.json فتظهر للجميع. قبل ذلك يظهر
   الحرف الاول من اسمه. */
(function () {
  'use strict';
  var FORM_ENDPOINT = 'https://formsubmit.co/8c275967c12ba9d380f6a86345b89500';

  function injectStyle() {
    if (document.getElementById('sahati-members-style')) return;
    var style = document.createElement('style');
    style.id = 'sahati-members-style';
    style.textContent =
      '.sahati,.sahati *{box-sizing:border-box}' +
      '.sahati{max-width:min(760px,100%)!important}' +
      '.members{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:.8rem!important;width:100%;max-width:100%;overflow:visible!important;margin-inline:auto}' +
      '.member{min-width:0!important;width:100%!important;max-width:100%!important;overflow:hidden}' +
      '.member img{object-fit:cover}' +
      '.sahati-photo-note{margin:.6rem auto 1rem;padding:.7rem .9rem;border:1px solid #d8bd7a;border-radius:14px;background:#fff8e6;color:#4c3d12;line-height:1.9;text-align:center}' +
      '#sahati-photo-status{margin:.6rem auto;line-height:1.9;text-align:center}' +
      '@media(max-width:640px){.sahati{padding-inline:.75rem!important}' +
      '.members{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:.65rem!important}' +
      '.member{padding:.8rem .45rem!important}' +
      '.member img,.member .initials{width:min(120px,34vw)!important;height:min(120px,34vw)!important}' +
      '.member .actions{grid-template-columns:repeat(2,minmax(0,1fr))!important}' +
      '.member .actions button,.member .actions a{width:100%!important;min-width:0!important;padding-inline:.25rem!important}}' +
      '@media(max-width:340px){.members{grid-template-columns:minmax(0,1fr)!important}}';
    document.head.appendChild(style);
  }

  function simplifyPresence() {
    document.querySelectorAll('p').forEach(function (p) {
      if (p.textContent.indexOf('خادم حضور') !== -1) {
        p.textContent = '🟢 أنت هنا الآن. حضور البقية يظهر عند دخولهم البث المباشر.';
      }
    });
  }

  function addPhotoNote() {
    var members = membersBox();
    if (!members || document.querySelector('.sahati-photo-note')) return;
    var note = document.createElement('p');
    note.className = 'sahati-photo-note';
    note.textContent = '📷 صورتك تظهر لك فوراً، وتصل نسخة منها إلى محمد ونورا للمراجعة؛ بعد اعتمادها تظهر في بطاقتك عند الجميع على كل الأجهزة. حتى الاعتماد يظهر الحرف الأول من الاسم.';
    members.parentNode.insertBefore(note, members);
  }

  function ownName() {
    try {
      return localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') ||
        localStorage.getItem('memberName') || '';
    } catch (e) { return ''; }
  }

  function cardName(card) {
    var h = card.querySelector('h2,h3');
    return h ? h.textContent.trim() : '';
  }

  function matches(card, member) {
    var name = cardName(card);
    return name === member.name || name.indexOf(member.name + ' ') === 0 ||
      member.name.indexOf(name + ' ') === 0;
  }

  function applyApprovedPhoto(card, member) {
    if (!member.photo) return;
    var img = card.querySelector('img');
    var isOwn = ownName() && matches(card, { name: ownName() });
    if (img && isOwn && /^data:/.test(img.getAttribute('src') || '')) return;
    if (img) {
      img.src = member.photo;
      img.alt = 'صورة ' + member.name;
      return;
    }
    var photo = document.createElement('img');
    photo.src = member.photo;
    photo.alt = 'صورة ' + member.name;
    photo.loading = 'lazy';
    var initials = card.querySelector('.initials,.avatar,.member-initials');
    if (initials) initials.replaceWith(photo);
    else card.insertBefore(photo, card.firstChild);
  }

  function createCard(member) {
    var card = document.createElement('article');
    card.className = 'member';
    card.setAttribute('data-member-slug', member.slug || '');
    if (member.photo) {
      var img = document.createElement('img');
      img.src = member.photo;
      img.alt = 'صورة ' + member.name;
      img.loading = 'lazy';
      card.appendChild(img);
    } else {
      var initials = document.createElement('div');
      initials.className = 'initials';
      initials.textContent = member.initials || member.name.charAt(0);
      initials.setAttribute('aria-label', member.name);
      card.appendChild(initials);
    }
    var h = document.createElement('h2');
    h.textContent = member.name;
    card.appendChild(h);
    if (member.role) {
      var role = document.createElement('p');
      role.textContent = member.role;
      card.appendChild(role);
    }
    if (member.bio) {
      var bio = document.createElement('p');
      bio.textContent = member.bio;
      card.appendChild(bio);
    }
    var presence = document.createElement('p');
    presence.textContent = '⚪ الحضور يظهر في البث المباشر';
    card.appendChild(presence);
    return card;
  }

  function loadApprovedMembers() {
    var container = membersBox();
    if (!container) return;
    fetch('members-feed.json?v=20261218a', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var members = (data && data.members) || [];
        var missing = [];
        members.forEach(function (member) {
          if (!member.name) return;
          var cards = memberCards(container);
          var card = cards.filter(function (c) { return matches(c, member); })[0];
          if (card) {
            card.setAttribute('data-member-slug', member.slug || '');
            applyApprovedPhoto(card, member);
          } else {
            missing.push(member);
          }
        });
        missing.reverse().forEach(function (member) {
          container.insertBefore(createCard(member), container.firstChild);
        });
      })
      .catch(function () { /* تبقى البطاقات والحروف كما هي عند تعذر التحميل */ });
  }

  function photoStatus(text) {
    var status = document.getElementById('sahati-photo-status');
    if (!status) {
      status = document.createElement('p');
      status.id = 'sahati-photo-status';
      status.setAttribute('role', 'status');
      var input = document.getElementById('photo-input');
      var anchor = input && input.parentNode ? input.parentNode : document.querySelector('.members');
      if (anchor) anchor.appendChild(status);
    }
    status.textContent = text;
  }

  function resizedPhoto(file) {
    return new Promise(function (resolve) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var scale = Math.min(1, 800 / Math.max(img.naturalWidth, img.naturalHeight));
          var canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          if (canvas.toBlob) {
            canvas.toBlob(function (blob) { resolve(blob || file); }, 'image/jpeg', 0.85);
          } else resolve(file);
        } catch (e) { URL.revokeObjectURL(url); resolve(file); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });
  }

  function sendPhotoForApproval(file) {
    var name = ownName() || 'عضو في ساحتي';
    photoStatus('📷 صورتك تظهر لك الآن على جهازك. جارٍ إرسال نسخة إلى محمد ونورا للمراجعة؛ بعد اعتمادها ستظهر في بطاقتك عند الجميع.');
    resizedPhoto(file).then(function (photo) {
      var data = new FormData();
      data.append('name', name);
      data.append('_subject', 'صورة عضو في ساحتي للمراجعة والاعتماد: ' + name);
      data.append('message', 'اختار العضو «' + name + '» هذه الصورة في ساحتي. بعد الاعتماد: احفظ الصورة في public/images/ ثم اكتب رابطها في حقل photo الخاص بهذا العضو في public/members-feed.json، فتظهر في بطاقته على كل الأجهزة.');
      data.append('_captcha', 'false');
      data.append('_template', 'table');
      data.append('attachment', photo, 'sahati-member-photo.jpg');
      return fetch(FORM_ENDPOINT, { method: 'POST', body: data, mode: 'no-cors' });
    }).then(function () {
      photoStatus('✅ أُرسلت نسخة من صورتك إلى محمد ونورا للمراجعة. تظهر لك الآن، وبعد اعتمادها وإضافتها إلى بيانات الموقع ستظهر في بطاقتك عند الجميع على كل الأجهزة.');
    }).catch(function () {
      photoStatus('⚠️ صورتك محفوظة على جهازك، لكن تعذّر إرسال نسخة المراجعة الآن. حاول مرة أخرى باتصال أفضل.');
    });
  }

  function watchPhotoInput() {
    var input = document.getElementById('photo-input');
    if (!input || input.getAttribute('data-approval-watched')) return;
    input.setAttribute('data-approval-watched', '1');
    input.addEventListener('change', function () {
      if (input.files && input.files[0]) sendPhotoForApproval(input.files[0]);
    });
  }

  function memberCards(box){return Array.prototype.slice.call(box?box.children:[]).filter(function(c){return c.querySelector&&c.querySelector('h2,h3');});} function membersBox(){var names=['لين','إيهاب','أبو مهند','فوزان','محمد'];var found=null;document.querySelectorAll('h2,h3').forEach(function(h){var t=h.textContent.trim();if(!found&&names.some(function(n){return t===n||t.indexOf(n+' ')===0;})){var c=h.closest('article,li,div');if(c&&c.parentNode)found=c.parentNode;}});var m=document.querySelector('.members');return m||found;} function layoutCards(){var box=membersBox();if(!box)return;box.style.setProperty('display','grid','important');box.style.setProperty('grid-template-columns',window.innerWidth<=640?'repeat(2,minmax(0,1fr))':'repeat(3,minmax(0,1fr))','important');box.style.setProperty('gap','.8rem','important');box.style.setProperty('width','100%','important');box.style.setProperty('max-width','100%','important');box.style.setProperty('overflow','visible','important');box.style.setProperty('box-sizing','border-box','important');if(box.parentNode){box.parentNode.style.setProperty('overflow-x','visible','important');box.parentNode.style.setProperty('max-width','100%','important');}memberCards(box).forEach(function(c){c.style.setProperty('min-width','0','important');c.style.setProperty('width','auto','important');c.style.setProperty('max-width','100%','important');c.style.setProperty('box-sizing','border-box','important');});var note=document.querySelector('.sahati-photo-note');if(note&&box.parentNode)box.parentNode.insertBefore(note,box);} function init() { layoutCards(); window.addEventListener('resize',layoutCards); setTimeout(layoutCards,900);
    injectStyle();
    simplifyPresence();
    addPhotoNote();
    loadApprovedMembers();
    watchPhotoInput();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
