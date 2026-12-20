// ظرف بطاقة الدعوة فقط. لا يضيف هذا السكربت أي رابط إلى النسخ أو المشاركة؛
// نص الدعوة سطر قصير ورابط واحد من invitation-cards.js، والظرف من og:image.
(function () {
  'use strict';
  function memberName() {
    try { return (localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || '').trim(); } catch (e) { return ''; }
  }
  function envelope(name) {
    var fig = document.createElement('figure');
    fig.id = 'invitation-envelope';
    fig.style.cssText = 'position:relative;margin:0 auto 1rem;max-width:640px';
    var img = document.createElement('img');
    img.src = 'invitation-envelope.png';
    img.alt = 'ظرف بطاقة دعوة';
    img.style.cssText = 'display:block;width:100%;height:auto;border-radius:16px;border:1px solid #c9a227';
    var cap = document.createElement('figcaption');
    cap.style.cssText = 'position:absolute;right:1rem;left:1rem;bottom:1rem;text-align:center;background:rgba(0,0,0,.55);color:#fff;border-radius:12px;padding:.5rem';
    cap.textContent = 'دعوة من: ';
    var span = document.createElement('span');
    span.id = 'invite-inviter-name';
    span.textContent = name || 'عضو في ساحة الحوار';
    cap.appendChild(span);
    fig.appendChild(img);
    fig.appendChild(cap);
    return fig;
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
  function init() { initSahati(); initArena(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
