/* Like + comment component: episode video and posts.
   Shared storage: Firebase RTDB sahatiLive/interactions/{id}
   (requires RTDB rules allowing read/write on that path).
   Until then it gracefully falls back to localStorage on this device. */
(function () {
  'use strict';try{var landStyle=document.createElement('style');landStyle.textContent='section.poem,article[id^="post-"],section[id^="post-"]{scroll-margin-top:10px}';document.head.appendChild(landStyle);var userMoved=false;addEventListener('wheel',function(){userMoved=true;},{once:true,passive:true});addEventListener('touchstart',function(){userMoved=true;},{once:true,passive:true});var land=function(){if(userMoved)return;var id=location.hash.slice(1);if(!/^(poem|post)-\d+$/.test(id))return;var el=document.getElementById(id);if(el)window.scrollTo(0,Math.max(0,el.getBoundingClientRect().top+window.scrollY-10));};addEventListener('load',function(){land();setTimeout(land,400);setTimeout(land,1200);});}catch(e){}try{if(/qasaid\.html/.test(location.pathname)){var pb=document.querySelectorAll('button[aria-label^="تصحيح قصيدة"]');for(var pi=0;pi<pb.length;pi++){var ph=document.createElement('div');ph.setAttribute('data-like-comment','poem-'+(pi+1));pb[pi].parentNode.insertBefore(ph,pb[pi].nextSibling);}}}catch(e){}try{if(!/sahati\.html|admin\.html/.test(location.pathname)&&document.querySelector('.topbar .brand')){[['header-layout.js?v=9','header-layout'],['calm-music.js?v=13','calm-music']].forEach(function(p){if(document.querySelector('script[src*="'+p[1]+'"]'))return;var s=document.createElement('script');s.src=p[0];s.defer=true;(document.body||document.head).appendChild(s);});}}catch(e){}
  var DB = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/interactions/';
  var uid = localStorage.getItem('manhaj-uid');
  if (!uid) {
    uid = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    try { localStorage.setItem('manhaj-uid', uid); } catch (e) {}
  }
  var css = '.lc-wrap{margin:14px 0;padding:12px;border:1px solid rgba(127,127,127,.4);border-radius:14px;text-align:right;font:inherit}' +
    '.lc-row{display:flex;gap:8px;flex-wrap:wrap}' +
    '.lc-btn{padding:8px 16px;border:1px solid rgba(127,127,127,.5);border-radius:999px;background:transparent;color:inherit;font:inherit;font-weight:700;cursor:pointer}' +
    '.lc-btn:hover{opacity:.85}.lc-btn[aria-pressed="true"]{background:#c62828;border-color:#c62828;color:#fff}' +
    '.lc-panel{margin-top:12px}.lc-item{padding:8px 0;border-top:1px solid rgba(127,127,127,.3)}' +
    '.lc-name{font-weight:700}.lc-date{opacity:.65;font-size:.85em;margin-inline-start:8px}' +
    '.lc-text{white-space:pre-wrap;word-break:break-word;margin-top:2px}' +
    '.lc-empty{opacity:.7;padding:8px 0}.lc-note{opacity:.65;font-size:.85em;margin-top:8px}' +
    '.lc-form{display:grid;gap:8px;margin-top:10px}' +
    '.lc-form input,.lc-form textarea{width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid rgba(127,127,127,.5);border-radius:10px;background:transparent;color:inherit;font:inherit}' +
    '.lc-submit{justify-self:start;padding:8px 18px;border:0;border-radius:999px;background:#1e7a46;color:#fff;font:inherit;font-weight:700;cursor:pointer}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  function localKey(id) { return 'manhaj-interactions:' + id; }
  function readLocal(id) {
    try { return JSON.parse(localStorage.getItem(localKey(id))) || { likes: {}, comments: [] }; }
    catch (e) { return { likes: {}, comments: [] }; }
  }
  function writeLocal(id, data) { try { localStorage.setItem(localKey(id), JSON.stringify(data)); } catch (e) {} }
  function normalize(data) {
    data = data || {};
    var comments = [];
    if (Array.isArray(data.comments)) comments = data.comments;
    else if (data.comments) Object.keys(data.comments).forEach(function (k) { var c = data.comments[k]; if (c && c.text) comments.push(c); });
    comments.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
    return { likes: data.likes || {}, comments: comments };
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function mount(host, id) {
    if (!host || ((host.hasAttribute && host.hasAttribute('data-like-comment') && (host.closest('article, .member-post-card') || host)) || host).querySelector('.lc-wrap')) return;
    var wrap = el('div', 'lc-wrap');
    wrap.setAttribute('data-lc-id', id);
    var row = el('div', 'lc-row');
    var likeBtn = el('button', 'lc-btn', '🤍 إعجاب');
    likeBtn.type = 'button'; likeBtn.setAttribute('aria-pressed', 'false'); likeBtn.setAttribute('aria-label', 'إعجاب');
    var commentBtn = el('button', 'lc-btn', '💬 التعليقات');
    commentBtn.type = 'button'; commentBtn.setAttribute('aria-expanded', 'false');
    row.appendChild(likeBtn); row.appendChild(commentBtn); var shareBtn=document.createElement('button');shareBtn.type='button';shareBtn.className='lc-btn';shareBtn.textContent='🔗 مشاركة';shareBtn.addEventListener('click',function(){var url=location.href.split('#')[0]+'#'+id;var card=host.closest('section,article,.mc-slide,li');var h=card?card.querySelector('.poem-title,.mc-title,h1,h2,h3'):null;var title=h?h.textContent.trim():document.title;if(/^(poem|post)-\d+$/.test(id))url=location.href.split('#')[0].replace(/[^/]*$/,'')+'share/'+id+'.html';if(navigator.share){navigator.share({title:title,url:url}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){shareBtn.textContent='✓ نُسخ الرابط';});}});if(!/^(post|poem)-\d+$/.test(id))row.appendChild(shareBtn);/* share125: زر مشاركة واحد تحت المنشور/القصيدة (زر install.js الكبير)، وزر الإعجاب/التعليقات يبقى بلا مشاركة مكررة */var own='';try{own=localStorage.getItem('sahatiName')||'';}catch(e){}var card=host.closest('article,section,div');if(own&&card&&card.textContent.indexOf(own)>-1){var editBtn=document.createElement('button');editBtn.type='button';editBtn.className='lc-btn';editBtn.textContent='✏️ تعديل';editBtn.addEventListener('click',function(){location.href='sahati.html#view-write';});row.appendChild(editBtn);}
    var panel = el('div', 'lc-panel'); panel.hidden = true;
    var list = el('div', 'lc-list');
    var form = el('form', 'lc-form');
    var nameInput = el('input');
    nameInput.type = 'text'; nameInput.maxLength = 40; nameInput.placeholder = 'اسمك (اختياري)';
    nameInput.setAttribute('aria-label', 'اسمك');
    try { nameInput.value = localStorage.getItem('manhaj-comment-name') || ''; } catch (e) {}
    var textInput = el('textarea');
    textInput.rows = 3; textInput.maxLength = 500; textInput.required = true;
    textInput.placeholder = 'اكتب تعليقك هنا…'; textInput.setAttribute('aria-label', 'تعليقك');
    var submit = el('button', 'lc-submit', 'نشر التعليق'); submit.type = 'submit';
    form.appendChild(nameInput); form.appendChild(textInput); form.appendChild(submit);
    var note = el('div', 'lc-note');
    panel.appendChild(list); panel.appendChild(form); panel.appendChild(note);
    wrap.appendChild(row); wrap.appendChild(panel);
    host.appendChild(wrap);
    var data = { likes: {}, comments: [] };
    var shared = null; var loaded = false;
    function render() {
      var likeCount = Object.keys(data.likes).length;
      var liked = !!data.likes[uid];
      likeBtn.textContent = (liked ? '❤️' : '🤍') + ' إعجاب' + (likeCount ? ' (' + likeCount + ')' : '');
      likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
      commentBtn.textContent = '💬 التعليقات' + (data.comments.length ? ' (' + data.comments.length + ')' : '');
      list.textContent = '';
      if (!data.comments.length) list.appendChild(el('div', 'lc-empty', 'لا توجد تعليقات بعد. كن أول من يعلّق!'));
      data.comments.forEach(function (c) {
        var item = el('div', 'lc-item');
        item.appendChild(el('span', 'lc-name', c.name || 'زائر'));
        if (c.ts) item.appendChild(el('span', 'lc-date', new Date(c.ts).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })));
        item.appendChild(el('div', 'lc-text', c.text));
        list.appendChild(item);
      });
      note.textContent = shared === false ? 'تظهر تفاعلاتك على هذا الجهاز حاليًا.' : '';
    }
    function load() {
      if (loaded) return Promise.resolve();
      loaded = true;
      return fetch(DB + encodeURIComponent(id) + '.json', { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('db'); return r.json(); })
        .then(function (json) { shared = true; data = normalize(json); render(); })
        .catch(function () { shared = false; data = normalize(readLocal(id)); render(); });
    }
    likeBtn.addEventListener('click', function () {
      load().then(function () {
        var liked = !!data.likes[uid];
        if (liked) delete data.likes[uid]; else data.likes[uid] = true;
        render();
        if (shared) {
          fetch(DB + encodeURIComponent(id) + '/likes/' + encodeURIComponent(uid) + '.json', liked ? { method: 'DELETE' } : { method: 'PUT', body: 'true' })
            .then(function (r) { if (!r.ok) throw new Error('db'); })
            .catch(function () { shared = false; writeLocal(id, data); render(); });
        } else writeLocal(id, data);
      });
    });
    commentBtn.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      commentBtn.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
      if (!panel.hidden) load();
    });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var text = textInput.value.trim();
      if (!text) return;
      var comment = { name: nameInput.value.trim().slice(0, 40) || 'زائر', text: text.slice(0, 500), ts: Date.now() };
      try { localStorage.setItem('manhaj-comment-name', nameInput.value.trim()); } catch (e) {}
      load().then(function () {
        data.comments.push(comment); textInput.value = ''; render();
        if (shared) {
          fetch(DB + encodeURIComponent(id) + '/comments.json', { method: 'POST', body: JSON.stringify(comment) })
            .then(function (r) { if (!r.ok) throw new Error('db'); })
            .catch(function () { shared = false; writeLocal(id, data); render(); });
        } else writeLocal(id, data);
      });
    });
    render();
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); load(); }
      }, { rootMargin: '200px' });
      io.observe(wrap);
    } else load();
  }
  function init() {
    document.querySelectorAll('[data-like-comment]').forEach(function (host) { mount(host, host.getAttribute('data-like-comment')); });
    document.querySelectorAll('a[href*="#post-"]').forEach(function (a) {
      var m = (a.getAttribute('href') || '').match(/#(post-[\w-]+)/);
      var card = a.closest('article, li, section, .post-card, .member-post-card') || a.closest('div');
      if (m && card) mount(card, m[1]);
    });
    document.querySelectorAll('[id^="post-"]').forEach(function (post) {
      if (/^post-[\w-]+$/.test(post.id)) mount(post, post.id);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init(); if ('MutationObserver' in window) { var t = null; new MutationObserver(function () { clearTimeout(t); t = setTimeout(init, 300); }).observe(document.documentElement, { childList: true, subtree: true }); }
})();
