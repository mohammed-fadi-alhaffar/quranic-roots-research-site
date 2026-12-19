// ظرف بطاقة الدعوة: اسم الداعي لكل عضو، ورابط مشاركة يحمل رمز الدعوة.
// الحصة (10 لكل عضو، ومحمد بلا حد) تُدار في سكربت الدعوات في sahati.html.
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
    cap.style.cssText = 'position:absolute;right:1rem;left:1rem;bottom:1rem;text-align:center;background:rgba(6,40,28,.9);color:#f7f1da;border:1px solid #c9a227;border-radius:999px;padding:.55rem 1rem;font-weight:800';
    cap.textContent = 'دعوة من: ';
    var span = document.createElement('span');
    span.id = 'invite-inviter-name';
    span.textContent = name || 'عضو في ساحة الحوار';
    cap.appendChild(span);
    fig.appendChild(img);
    fig.appendChild(cap);
    return fig;
  }
  function shareLink(code, name) {
    return location.origin + location.pathname.replace(/[^/]*$/, '') + 'arena.html?apply=1&invite=' + encodeURIComponent(code) + '&inviter=' + encodeURIComponent(name);
  }
  function showLink(link) {
    var host = document.getElementById('invitations');
    if (!host) return;
    var p = document.getElementById('invite-share-link');
    if (!p) {
      p = document.createElement('p');
      p.id = 'invite-share-link';
      p.dir = 'ltr';
      p.style.cssText = 'word-break:break-all;text-align:center;margin:.6rem 0';
      host.appendChild(p);
    }
    p.textContent = '';
    var a = document.createElement('a');
    a.href = link;
    a.textContent = link;
    a.style.color = '#e8c766';
    p.appendChild(a);
  }
  function withLink(text) {
    if (typeof text !== 'string') return text;
    var match = text.match(/INV-[A-Za-z0-9_-]+/);
    if (!match) return text;
    var link = shareLink(match[0], memberName());
    showLink(link);
    if (text.indexOf(link) > -1) return text;
    if (/arena\.html/.test(text)) return text.replace(/https?:\/\/[^\s]*arena\.html[^\s]*/, link);
    return text + '\n' + link;
  }
  function wrapShareAndCopy() {
    if (navigator.share && !navigator.share.__inviteWrapped) {
      var originalShare = navigator.share.bind(navigator);
      var wrappedShare = function (data) {
        data = data || {};
        if (data.text) data.text = withLink(data.text);
        var urlMatch = (data.text || '').match(/https?:\/\/[^\s]+/);
        if (urlMatch) data.url = urlMatch[0];
        return originalShare(data);
      };
      wrappedShare.__inviteWrapped = true;
      try { navigator.share = wrappedShare; } catch (e) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText && !navigator.clipboard.writeText.__inviteWrapped) {
      var originalWrite = navigator.clipboard.writeText.bind(navigator.clipboard);
      var wrappedWrite = function (text) { return originalWrite(withLink(text)); };
      wrappedWrite.__inviteWrapped = true;
      try { navigator.clipboard.writeText = wrappedWrite; } catch (e) {}
    }
  }
  function initSahati() {
    var host = document.getElementById('invitations');
    if (!host) return;
    if (!document.getElementById('invitation-envelope')) host.insertBefore(envelope(memberName()), host.firstChild);
    wrapShareAndCopy();
    setInterval(function () {
      var span = document.getElementById('invite-inviter-name');
      var name = memberName();
      if (span && name) span.textContent = name;
    }, 1000);
  }
  function initArena() {
    var params = new URLSearchParams(location.search);
    var code = params.get('invite');
    var inviter = (params.get('inviter') || '').trim();
    if (!code && !inviter) return;
    var input = document.getElementById('arena-invite');
    if (input && code && !input.value) {
      input.value = code;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (input && inviter && !document.getElementById('invitation-envelope')) {
      var form = input.closest('form') || input.parentElement;
      if (form && form.parentElement) form.parentElement.insertBefore(envelope(inviter), form);
    }
  }
  function init() { initSahati(); initArena(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
