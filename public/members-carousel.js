/* منشورات الأعضاء في الصفحة الرئيسية: بطاقات متحركة بالصور داخل صندوق الأعضاء.
   الاختيار اليومي: أحدث منشور محدّث لكل عضو، وتُستكمل البطاقات إلى عشر
   بمنشورات محمد الحقيقية بصورها، وكل منشور عضو معتمد يأخذ مكاناً من منشوراته حتى تكون الحركة واضحة. */
(function () {
  'use strict';
  var list = document.getElementById('members-public-list');
  if (!list) return;
  var feed = document.getElementById('members-public-feed');  var isEn = false;  try { var q = location.search.match(/[?&]lang=([a-z]+)/); isEn = q ? q[1] === 'en' : localStorage.getItem('lang') === 'en'; } catch (e) {}

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) {
    if (!u) return '';
    u = String(u).trim();
    if (/^https:\/\//i.test(u)) return u;
    if (/^[a-z0-9_\-.\/]+(\?[a-z0-9_\-=&%]+)?(#[a-z0-9_\-]+)?$/i.test(u)) return u;
    return '';
  }
  function timeOf(v) { var t = Date.parse(v || ''); return isNaN(t) ? 0 : t; }
  function dateAr(p) {
    var t = timeOf(p.at);
    if (!t) return '';
    try { return new Date(t).toLocaleDateString(isEn ? 'en-GB' : 'ar', { day: 'numeric', month: 'long', year: 'numeric' }); }
    catch (e) { return ''; }
  }
  function memberPage(p) {
    var slug = p.memberSlug || p.slug || '';
    return slug ? 'member.html?member=' + encodeURIComponent(slug) : 'member.html';
  }

  function posterOf(p) { return p ? (p.videoPoster || p.poster || p.image || '') : ''; } function videoOf(p) { return p ? safeUrl(p.video) : ''; } function selectPosts(posts) {
    var approved = posts.filter(function (p) { var poster = posterOf(p); return p && (!p.status || p.status === 'approved') && !/ytimg|youtube/.test(poster); });
    var byRecency = approved.slice().sort(function (a, b) {
      return (timeOf(b.at) - timeOf(a.at)) || (timeOf(b.updatedAt) - timeOf(a.updatedAt));
    });
    var seen = {}, selected = [];
    byRecency.forEach(function (p) {
      var key = p.memberSlug || p.slug || p.name || '';
      if (!seen[key]) { seen[key] = 1; selected.push(p); }
    });
    if (selected.length < 10) {
      var fill = approved.filter(function (p) { return selected.indexOf(p) < 0; }).sort(function (a, b) {
        return ((posterOf(b) ? 1 : 0) - (posterOf(a) ? 1 : 0)) ||
          ((a.homepageOrder || 999) - (b.homepageOrder || 999)) ||
          (timeOf(b.at) - timeOf(a.at));
      });
      while (selected.length < 10 && fill.length) selected.push(fill.shift());
    }
    selected = selected.slice(0, 10);
    selected.sort(function (a, b) {
      return ((a.homepageOrder || 999) - (b.homepageOrder || 999)) || (timeOf(b.at) - timeOf(a.at));
    });
    return byRecency;
  }

  function injectStyle() {
    if (document.getElementById('members-carousel-style')) return;
    var st = document.createElement('style');
    st.id = 'members-carousel-style';
    st.textContent = [
      '.mc{position:relative;container-type:inline-size}.mc *{box-sizing:border-box}',
      '#members-online-box,#members-online-box *{animation:none!important;transition:none!important}.mc-viewport{overflow:hidden;border-radius:18px;background:#fff;color:#17301f;border:1px solid rgba(212,175,55,.35)}',
      '.mc-viewport:focus{outline:2px solid #d4af37;outline-offset:2px}',
      '.mc-track{display:flex;transition:none;will-change:transform}',
      '.mc-slide{flex:0 0 100%;width:100%;min-width:0;margin:0;padding:0}',
      '.mc-imglink{display:block;position:relative;aspect-ratio:16/9;width:100%;overflow:hidden;background:linear-gradient(135deg,#14532d,#052e22 60%,#7c5a10)}',
      '.mc-ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:3.2rem}',
      '.mc-imglink img{position:relative;z-index:1;width:100%;height:100%;object-fit:cover;display:block}', '.mc-video-badge{position:absolute;inset-inline-start:12px;bottom:12px;z-index:2;background:rgba(3,32,24,.85);color:#fff8e6;border:1px solid rgba(212,175,55,.85);border-radius:999px;padding:6px 12px;font-weight:800;line-height:1.4}',
      '.mc-slide{display:flex;flex-direction:column;height:100%}.mc-body{padding:14px 16px 16px;flex:1;display:flex;flex-direction:column;height:196px;overflow:hidden;box-sizing:border-box}.mc-member{margin-top:auto}.mc-title{min-height:2.6em}.mc-excerpt{min-height:3.9em}',
      '.mc-title{margin:0 0 6px;color:#064e2a;font-size:1.35rem;line-height:1.55}',
      '.mc-title a{color:inherit;text-decoration:none}',
      '.mc-excerpt{margin:0 0 12px;opacity:.88;line-height:1.8;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
      '.mc-member{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
      '.mc-member a{display:inline-flex;align-items:center;gap:8px;color:inherit;text-decoration:none;font-weight:700}',
      '.mc-member img{width:42px;height:42px;border-radius:50%;object-fit:cover;border:2px solid rgba(212,175,55,.7)}',
      '.mc-date{opacity:.75;font-size:.9rem}',
      '.mc-read{margin-inline-start:auto;color:#0b6b3a;font-weight:700;text-decoration:none}',
      '.mc-arrow{position:absolute;top:110px;top:calc(28.125cqw - 22px);z-index:3;width:44px;height:44px;border-radius:50%;border:1px solid rgba(212,175,55,.65);background:rgba(3,32,24,.72);color:#f5d76e;font-size:1.7rem;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}',
      '.mc-prev{right:10px;left:auto}.mc-next{left:10px;right:auto}',
      '.mc-controls{display:flex;align-items:center;justify-content:center;gap:10px;padding:10px 4px 2px}',
      '.mc-dot{width:10px;height:10px;border-radius:99px;border:0;padding:0;background:rgba(6,78,42,.28);cursor:pointer;transition:all .3s}',
      '.mc-dot.on{width:26px;background:#d4af37}',
      '.mc-count{opacity:.8;font-size:.9rem;min-width:44px;text-align:center}',
      '.mc-pause{border:1px solid rgba(212,175,55,.5);background:transparent;color:inherit;border-radius:99px;width:34px;height:34px;cursor:pointer}',
      '@media (prefers-reduced-motion:reduce){.mc-track{transition:none}}'
    ].join('');
    document.head.appendChild(st);
  }

  function card(p) {
    var video = videoOf(p), img = safeUrl(posterOf(p)), link = safeUrl(p.link) || video || memberPage(p);
    var photo = safeUrl(p.authorPhoto || p.photo), name = p.name || p.author || (isEn ? 'Member' : 'عضو');
    var title = p.title || p.text || (isEn ? 'Member post' : 'منشور عضو'); var lcId = ((String(p.link || '').match(/#(post-[\w-]+)/) || [])[1]) || p.id || '';
    return '<article class="mc-slide" aria-roledescription="'+(isEn?'Post card':'بطاقة منشور')+'">' +
      '<a class="mc-imglink" href="' + esc(link) + '" aria-label="' + esc(title) + '">' +
        '<span class="mc-ph" aria-hidden="true">🌿</span>' +
        (img ? '<img src="' + esc(img) + '" alt="' + esc(p.videoPosterAlt || p.imageAlt || (video ? (isEn ? 'Post video thumbnail: ' : 'صورة مصغرة لفيديو المنشور: ') + title : title)) + '" loading="lazy">' + (video ? '<span class="mc-video-badge">▶ ' + (isEn ? 'Video' : 'فيديو') + '</span>' : '') : '') +
      '</a>' +
      '<div class="mc-body">' +
        '<h3 class="mc-title"><a href="' + esc(link) + '">' + esc(title) + '</a></h3>' +
        (p.excerpt ? '<p class="mc-excerpt">' + esc(p.excerpt) + '</p>' : '') +
        '<div class="mc-member">' +
          '<a href="' + esc(memberPage(p)) + '" title="' + (isEn ? 'Space of ' : 'ساحة ') + esc(name) + '">' +
            (photo ? '<img src="' + esc(photo) + '" alt="' + esc(name) + '" loading="lazy">' : '') +
            '<span>' + esc(name) + '</span></a>' +
          (dateAr(p) ? '<span class="mc-date">' + esc(dateAr(p)) + '</span>' : '') +
          '<a class="mc-read" href="' + esc(link) + '">' + (video ? (isEn ? 'Watch the video ▶' : 'شاهد الفيديو ▶') : (isEn ? 'Read the post →' : 'اقرأ المنشور ←')) + '</a>' + (lcId ? '<div data-like-comment="' + esc(lcId) + '"></div>' : '') +
        '</div>' +
      '</div></article>';
  }

  function cloneCard(p) { return card(p).replace('mc-slide', 'mc-slide mc-clone" aria-hidden="true').replace(/<a /g, '<a tabindex="-1" ').replace('loading="lazy"', 'loading="eager"'); } function render(posts) {
    if (!posts.length) return;
    injectStyle();
    var dots = posts.map(function (_, i) {
      return '<button type="button" class="mc-dot' + (i === 0 ? ' on' : '') + '" data-i="' + i + '" aria-label="'+(isEn?'Post ':'المنشور ') + (i + 1) + '"></button>';
    }).join('');
    list.innerHTML =
      '<div class="mc" dir="rtl">' +
        '<div class="mc-viewport" tabindex="0" role="region" aria-roledescription="'+(isEn?'Post viewer':'عارض منشورات')+'" aria-label="'+(isEn?'Members’ posts carousel':'منشورات الأعضاء المتحركة')+'">' +
          '<div class="mc-track">' + (posts.length > 1 ? cloneCard(posts[posts.length - 1]) + posts.map(card).join('') + cloneCard(posts[0]) : posts.map(card).join('')) + '</div>' +
        '</div>' +
        (posts.length > 1 ?
          '<button type="button" class="mc-arrow mc-prev" aria-label="'+(isEn?'Previous post':'المنشور السابق')+'">›</button>' +
          '<button type="button" class="mc-arrow mc-next" aria-label="'+(isEn?'Next post':'المنشور التالي')+'">‹</button>' +
          '<div class="mc-controls">' + dots +
            '<span class="mc-count" aria-live="polite"></span>' +
            '<button type="button" class="mc-pause" aria-label="'+(isEn?'Pause auto motion':'إيقاف الحركة التلقائية')+'">⏸</button>' +
          '</div>' : '') +
      '</div>';

    var track = list.querySelector('.mc-track');
    var viewport = list.querySelector('.mc-viewport');
    var count = list.querySelector('.mc-count');
    var dotEls = list.querySelectorAll('.mc-dot');
    var index = 0, pos = posts.length > 1 ? 1 : 0, paused = false, userPaused = false, justSwiped = false;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    list.querySelectorAll('.mc-imglink img,.mc-member img').forEach(function (im) {
      im.addEventListener('error', function () { im.remove(); });
    });

    function num(n) { try { return n.toLocaleString(isEn?'en-GB':'ar-EG'); } catch (e) { return String(n); } }
    function paintPos(animate) { if (!animate) track.style.transition = 'none'; track.style.transform = 'translateX(' + (pos * 100) + '%)'; if (!animate) { void track.offsetWidth; track.style.transition = ''; } } function normalizePos() { if (posts.length > 1 && (pos === 0 || pos === posts.length + 1)) { pos = index + 1; paintPos(false); } } function go(i) {
      normalizePos(); var target = ((i % posts.length) + posts.length) % posts.length; if (posts.length > 1 && index === posts.length - 1 && target === 0) { index = 0; pos = posts.length + 1; } else if (posts.length > 1 && index === 0 && target === posts.length - 1) { index = target; pos = 0; } else { index = target; pos = posts.length > 1 ? index + 1 : index; }
      /* اتجاه RTL: البطاقة التالية على اليسار، لذا الإزاحة موجبة */
      paintPos(true); if (pos === 0 || pos === posts.length + 1) setTimeout(normalizePos, 620);
      dotEls.forEach(function (d, j) { d.classList.toggle('on', j === index); });
      if (count) count.textContent = num(index + 1) + ' / ' + num(posts.length);
    }
    function next() { go(index + 1); }
    function prev() { go(index - 1); }
    paintPos(false); go(0);

    var prevBtn = list.querySelector('.mc-prev'), nextBtn = list.querySelector('.mc-next');
    if (prevBtn) prevBtn.addEventListener('click', prev);
    if (nextBtn) nextBtn.addEventListener('click', next);
    dotEls.forEach(function (d) { d.addEventListener('click', function () { go(+d.getAttribute('data-i')); }); });

    var pauseBtn = list.querySelector('.mc-pause');
    if (pauseBtn) pauseBtn.addEventListener('click', function () {
      userPaused = !userPaused;
      pauseBtn.textContent = userPaused ? '▶' : '⏸';
      pauseBtn.setAttribute('aria-label', userPaused ? (isEn ? 'Resume auto motion' : 'تشغيل الحركة التلقائية') : (isEn ? 'Pause auto motion' : 'إيقاف الحركة التلقائية'));
    });

    viewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); next(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); prev(); }
    });
    ['pointerenter', 'focusin'].forEach(function (ev) { list.addEventListener(ev, function () { paused = true; }); });
    ['pointerleave', 'focusout'].forEach(function (ev) { list.addEventListener(ev, function () { paused = false; }); });

    var sx = 0, sy = 0;
    viewport.addEventListener('touchstart', function (e) {
      var t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; paused = true;
    }, { passive: true });
    viewport.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        justSwiped = true;
        if (dx < 0) next(); else prev();
        setTimeout(function () { justSwiped = false; }, 350);
      }
      setTimeout(function () { paused = false; }, 2500);
    }, { passive: true });
    viewport.addEventListener('click', function (e) {
      if (justSwiped) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    if (false) { /* لا تبدل تلقائي: الصندوق ثابت، والتبديل يدوي فقط */
      setInterval(function () {
        if (paused || userPaused || document.hidden) return;
        if (feed && feed.hidden) return;
        if (!list.offsetParent) return;
        next();
      }, 4500);
    }
  }

  fetch('members-feed.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var posts = Array.isArray(d) ? d : (d.posts || []);
      render(selectPosts(posts));
    })
    .catch(function () { /* تبقى البطاقات الثابتة الاحتياطية في الصفحة */ });
})();
