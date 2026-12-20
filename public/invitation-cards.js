/* بطاقات الدعوة في ساحتي: لكل عضو 10 بطاقات، ولمحمد بلا حد.
   تُرسل البطاقة بالبريد أو بنسخ رابط الدعوة.
   هذا القسم ظاهر دائماً في ساحتي ولا يُخفى خلف لوحة أو زر. */
(function () {
  'use strict';
  var QUOTA = 10;
  function ls(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function setLs(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var params = new URLSearchParams(location.search);
  var name = ls('sahatiName') || ls('arenaName') || ls('ownName') || '';
  var isMohammed = params.get('member') === 'mohammed' ||
    /محمد|الحفار|mohammed|mohammad/i.test(name);
  var isMember = isMohammed || !!name || ls('sahatiMember') === '1' || ls('arenaMember') === '1';
  if (isMohammed) name = 'محمد فادي الحفار';
  if (!name && isMember) name = 'عضو معتمد';
  var usedKey = 'inviteCardsUsed:' + (name || 'guest');
  function used() { return Math.max(0, parseInt(ls(usedKey), 10) || 0); }
  function left() { return isMohammed ? Infinity : Math.max(0, QUOTA - used()); }
  function makeCode() {
    var s = '';
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    for (var i = 0; i < 8; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return 'INV-' + s;
  }
  var code = makeCode();
  var consumed = false;
  function inviteLink() {
    var base = location.origin + location.pathname.replace(/[^/]*$/, 'arena.html');
    return base + '?invite=' + encodeURIComponent(code) +
      '&from=' + encodeURIComponent(name || 'عضو');
  }
  function inviteText() {
    return 'دعوة للانضمام إلى ساحة الحوار في موقع الإحصاء القرآني وأصول الكلمات.\n' +
      'رابط الدعوة: ' + inviteLink() + '\nرمز الدعوة: ' + code +
      (name ? '\nالدعوة من: ' + name : '');
  }
  var section = document.createElement('section');
  section.id = 'invitation-cards';
  section.className = 'panel open invitation-cards';
  section.setAttribute('aria-label', 'بطاقات الدعوة');
  section.innerHTML =
    '<h2>🎟️ بطاقات الدعوة</h2>' +
    '<p class="invite-cards-count"></p>' +
    '<p>أرسل بطاقة دعوة إلى من تثق به، بالبريد الإلكتروني أو بنسخ رابط الدعوة ومشاركته.</p>' +
    '<label style="display:block;margin:8px 0">بريد المدعو الإلكتروني (اختياري)' +
    '<input type="email" class="invite-cards-email" dir="ltr" placeholder="name@example.com" ' +
    'style="display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:10px;border-radius:10px"></label>' +
    '<label style="display:block;margin:8px 0">رابط الدعوة الحالي' +
    '<input type="text" class="invite-cards-link" dir="ltr" readonly ' +
    'style="display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:10px;border-radius:10px"></label>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
    '<button type="button" class="btn primary invite-cards-mail">📧 إرسال بالبريد</button>' +
    '<button type="button" class="btn invite-cards-copy">🔗 نسخ رابط الدعوة</button>' +
    '<button type="button" class="btn invite-cards-new">بطاقة جديدة</button>' +
    '</div>' +
    '<p class="invite-cards-status" role="status"></p>';
  var countEl = section.querySelector('.invite-cards-count');
  var linkEl = section.querySelector('.invite-cards-link');
  var emailEl = section.querySelector('.invite-cards-email');
  var statusEl = section.querySelector('.invite-cards-status');
  var mailBtn = section.querySelector('.invite-cards-mail');
  var copyBtn = section.querySelector('.invite-cards-copy');
  var newBtn = section.querySelector('.invite-cards-new');
  function render() {
    linkEl.value = inviteLink();
    if (isMohammed) {
      countEl.textContent = 'حصتك يا محمد فادي الحفار: بطاقات دعوة بلا حد ∞، فأرسل ما تشاء بالبريد أو بالرابط.';
    } else if (isMember) {
      countEl.textContent = 'حصتك: ' + QUOTA + ' بطاقات دعوة، والمتبقي لك الآن ' + left() + ' من ' + QUOTA + '.';
    } else {
      countEl.textContent = 'لكل عضو معتمد ' + QUOTA + ' بطاقات دعوة، ولمحمد فادي الحفار بطاقات بلا حد. سجّل دخولك كعضو لإرسال بطاقتك.';
    }
    var canSend = isMember && (isMohammed || consumed || left() > 0);
    mailBtn.disabled = !canSend;
    copyBtn.disabled = !canSend;
    newBtn.disabled = !isMember || (!isMohammed && left() <= 0);
    if (isMember && !isMohammed && left() <= 0 && consumed) {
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
  mailBtn.addEventListener('click', function () {
    if (!consume()) return;
    render();
    var to = (emailEl.value || '').trim();
    location.href = 'mailto:' + encodeURIComponent(to) +
      '?subject=' + encodeURIComponent('دعوة للانضمام إلى ساحة الحوار') +
      '&body=' + encodeURIComponent(inviteText());
    statusEl.textContent = 'فُتح بريدك لإرسال بطاقة الدعوة ' + code + '، والمتبقي لك ' +
      (isMohammed ? 'بلا حد ∞' : left() + ' من ' + QUOTA) + '.';
  });
  copyBtn.addEventListener('click', function () {
    if (!consume()) return;
    render();
    var text = inviteText();
    function done() {
      statusEl.textContent = 'نُسخ رابط الدعوة ' + code + '، فالصقه أين تشاء. المتبقي لك ' +
        (isMohammed ? 'بلا حد ∞' : left() + ' من ' + QUOTA) + '.';
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { window.prompt('انسخ رابط الدعوة:', text); done(); });
    } else {
      window.prompt('انسخ رابط الدعوة:', text);
      done();
    }
  });
  newBtn.addEventListener('click', function () {
    if (!isMohammed && left() <= 0) { render(); return; }
    code = makeCode();
    consumed = false;
    statusEl.textContent = 'أُنشئت بطاقة دعوة جديدة، فأرسلها بالبريد أو انسخ رابطها.';
    render();
  });
  function host() {
    return document.querySelector('.sahati') || document.querySelector('main') || document.body;
  }
  function ensureVisible() {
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
    section.style.setProperty('display', 'block', 'important');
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
