/* ساحتي: صور الأعضاء المعتمدة من members-feed.json تظهر على كل الأجهزة.
   الصورة التي يختارها العضو تظهر له فورا على جهازه، وترسل نسخة منها
   بالبريد الى محمد ونورا للمراجعة؛ بعد الاعتماد يكتب رابطها في حقل
   photo الخاص بالعضو في members-feed.json فتظهر للجميع. قبل ذلك يظهر
   الحرف الاول من اسمه. */
(function () {
  'use strict';(function(){function paginate(){var groups=[];document.querySelectorAll('.member-chip,[data-sahati-member-name]').forEach(function(card){var p=card.parentElement;if(!p)return;var g=null;groups.forEach(function(x){if(x.parent===p)g=x;});if(!g){g={parent:p,cards:[]};groups.push(g);}g.cards.push(card);});groups.forEach(function(g){var parent=g.parent,cards=g.cards;
    /* live225-members-order: محمد أول صورة دائماً، بعده VIP (إيهاب، يزيد/اندماج، أبو مهند)، بعدهم المعتمدون بترتيبهم */
    var R225={'mohammed-fadi-alhaffar':0,'ehab':1,'fusion':2,'abu-mohannad':3,'deniz':4,'lain':5} /* live270-leen-vip */; /* live239-deniz-vip */
    function rank225(card){var slug=card.getAttribute('data-member-slug')||card.getAttribute('data-member-id')||'';if(slug in R225)return R225[slug];
      var t=card.textContent||'';if(/محمد فادي/.test(t))return 0;if(/إيهاب|ايهاب/.test(t))return 1;
      if(/اندماج|يزيد|Fusion/i.test(t))return 2;if(/أبو مهند|ابو مهند/.test(t))return 3;return 10;}
    var sorted225=cards.map(function(c,i){return [rank225(c),i,c];}).sort(function(x,y){return x[0]-y[0]||x[1]-y[1];}).map(function(x){return x[2];});
    if(sorted225.some(function(c,i){return c!==cards[i];})){sorted225.forEach(function(c){parent.appendChild(c);});cards=sorted225;g.cards=cards;}
    var pages=Math.ceil(cards.length/9),page=parseInt(parent.dataset.sahatiPage||'0',10);if(isNaN(page)||page<0)page=0;if(page>=pages)page=Math.max(0,pages-1);parent.dataset.sahatiPage=String(page);parent.style.setProperty('justify-content','flex-start','important');cards.forEach(function(card,i){card.style.setProperty('display',(i>=page*9&&i<page*9+9)?'flex':'none','important');});var pager=parent.nextElementSibling;if(!pager||!pager.classList.contains('sahati-members-pager')){pager=document.createElement('div');pager.className='sahati-members-pager';if(parent.parentNode)parent.parentNode.insertBefore(pager,parent.nextSibling);}if(pages<=1){pager.style.display='none';return;}var state=page+'/'+pages;if(pager.dataset.state===state)return;pager.dataset.state=state;pager.style.cssText='display:flex;gap:.5rem;justify-content:flex-start;align-items:center;margin:.45rem 0;font-weight:700';pager.innerHTML='';var prev=document.createElement('button');prev.type='button';prev.textContent='السابق';prev.disabled=page===0;var label=document.createElement('span');label.textContent='صفحة '+(page+1)+' من '+pages;var next=document.createElement('button');next.type='button';next.textContent='التالي';next.disabled=page>=pages-1;[prev,next].forEach(function(b){b.style.cssText='padding:.35rem .8rem;border-radius:999px;border:1px solid #0b6b3a;background:#0b6b3a;color:#fff;font:inherit;cursor:pointer';if(b.disabled)b.style.opacity='.45';pager.appendChild(b);if(b===prev)pager.appendChild(label);});prev.onclick=function(){parent.dataset.sahatiPage=String(page-1);paginate();};next.onclick=function(){parent.dataset.sahatiPage=String(page+1);paginate();};});}function apply(){document.querySelectorAll('.member-chip,[data-sahati-member-name]').forEach(function(card){try{card.classList.add('sahati-tiny-square');var leaves=card.querySelectorAll('b,strong,span,div,small');for(var i=0;i<leaves.length;i++){var el=leaves[i],t=(el.textContent||'').trim();if(t.indexOf('محمد فادي')===0){el.textContent='محمد';el.classList.add('sahati-short-name');break;}if(el.children.length!==0)continue;if(!t||/متصل|🟢|⚪|عضو|مشرف|مؤسس/.test(t))continue;if(t.split(/\s+/).length>1&&t.length<40){el.textContent=t.indexOf('أبو مهند')===0?'أبو مهند':t.split(/\s+/)[0];el.classList.add('sahati-short-name');break;}}var txt=card.textContent||'',slug=card.getAttribute('data-member-slug')||card.getAttribute('data-member-id')||card.getAttribute('data-sahati-member-name')||((card.querySelector('b,strong')||{}).textContent||''),on=false;try{on=!!(window.SahatiPresence&&window.SahatiPresence.isOnline((SLUGS[slug]||slug)));}catch(e){}if(!on)on=/🟢|أنت هنا|متصل الآن/.test(txt);card.setAttribute('data-presence',on?'online':'offline');card.classList.toggle('sahati-online',on);card.style.setProperty('position','relative','important');card.style.setProperty('overflow','visible','important');var dot=card.querySelector(':scope > .sahati-corner-dot');if(!dot){dot=document.createElement('span');dot.className='sahati-corner-dot';dot.setAttribute('aria-hidden','true');card.appendChild(dot);}dot.classList.toggle('is-off',!on);dot.title=on?'متصل':'غير متصل';dot.style.cssText='display:block!important;position:absolute!important;top:1px!important;inset-inline-end:calc(50% - 25px)!important;width:14px!important;height:14px!important;min-width:14px!important;border-radius:50%!important;background:'+(on?'#22c55e':'#9ca3af')+'!important;border:2px solid #fff!important;box-shadow:0 1px 4px rgba(0,0,0,.35)!important;z-index:5!important;padding:0!important;margin:0!important;pointer-events:none!important';}catch(e){}});paginate();}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);setInterval(apply,700);try{apply();}catch(e){}})();
  var FORM_ENDPOINT = 'https://formsubmit.co/8c275967c12ba9d380f6a86345b89500';
  var NAMES = ['محمد','لين', 'إيهاب عمر', 'إيهاب عيسى', 'ايهاب عيسى', 'إيهاب', 'ايهاب', 'أبو مهند', 'فوزان','محمد فادي الحفار','Deniz','يزيد','نوف','عزيز لبراهمي','عزيز','Rabia','رابيا','عصام','ايوب سفاري']; /* live250-rabia-member */ /* live288-members */ /* live208-aziz-approved: عزيز لبراهمي عضو مميز بقبول محمد 26 كانون الأول 2026 */   /* هوية واحدة لإيهاب مهما اختلفت صيغة الاسم المحفوظة على جهازه */   function canonMember(name) {     var k = String(name || '').trim().replace(/\s+/g, ' ').replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي');     return ['ايهاب', 'ايهاب عمر', 'ايهاب عيسي', 'ايهاب عمر عيسي', 'ايهاب عيسي عمر'].indexOf(k) > -1 ? 'إيهاب عمر' : String(name || '').trim();   }   function cardHasPhoto(card) {     var img = card.querySelector('img');     return !!(img && (img.getAttribute('src') || '').trim());   }

  var SLUGS = {'محمد':'mohammed-fadi-alhaffar','mohammed':'mohammed-fadi-alhaffar','mohammad':'mohammed-fadi-alhaffar','ihab':'ehab','إيهاب عمر':'ehab','إيهاب عيسى':'ehab','محمد فادي الحفار':'mohammed-fadi-alhaffar','لين':'lain','إيهاب':'ehab','ايهاب':'ehab','إيهاب عمر':'ehab','إيهاب عيسى':'ehab','ايهاب عيسى':'ehab','أبو مهند':'abu-mohannad','فوزان':'fawzan','Deniz':'deniz','يزيد':'fusion','fusion':'fusion','Yazid':'fusion','نوف':'nouf','Nouf':'nouf','عزيز لبراهمي':'aziz-labrahmi','عزيز':'aziz-labrahmi','Rabia':'rabia','رابيا':'rabia','rabia':'rabia','عصام':'issam','ايوب سفاري':'ayoub-safari','ايوب':'ayoub-safari'}; /* live250-rabia-member */ /* live288-members */ function memberHref(slug) { return 'member.html?member=' + encodeURIComponent(slug); } function wrapMemberLink(el, slug, label) { if (!el || !el.parentNode) return; var parent = el.parentNode; if (parent.tagName === 'A' && parent.classList.contains('member-page-link')) { parent.href = memberHref(slug); return; } if (el.tagName === 'A') { el.href = memberHref(slug); el.classList.add('member-page-link'); return; } var a = document.createElement('a'); a.className = 'member-page-link'; a.href = memberHref(slug); if (label) a.setAttribute('aria-label', label); a.style.cssText = 'display:block;text-align:center;margin:0 auto;color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent'; parent.insertBefore(a, el); a.appendChild(el); } function linkifyCard(card, member) { if (!card || !member || !member.slug) return; var text = card.textContent || ''; if (!card.classList.contains('member') && !/حضور|غير معروف|أنت هنا|متصل الآن/.test(text)) return; card.setAttribute('data-member-slug', member.slug); var label = 'فتح ساحة ' + (member.name || 'العضو') + ' العامة'; var pic = card.querySelector('img,.initials,[data-member-initial],.sahati-member-photo'); if (!pic) { var leaves = card.querySelectorAll('div,span,strong,b'); for (var i = 0; i < leaves.length; i++) { var t = (leaves[i].textContent || '').trim(); if (leaves[i].children.length === 0 && t.length >= 1 && t.length <= 2 && NAMES.indexOf(t) < 0 && !leaves[i].closest('button')) { pic = leaves[i]; break; } } } if (pic && !pic.closest('button')) wrapMemberLink(pic, member.slug, label); var heads = card.querySelectorAll('h2,h3,div,span,p,strong,b,a'); for (var j = 0; j < heads.length; j++) { var ht = (heads[j].textContent || '').trim(); if ((NAMES.indexOf(ht) >= 0 || ht === member.name) && !heads[j].querySelector('div,span,p,strong,b,a')) { if (heads[j].tagName === 'A') { heads[j].href = memberHref(member.slug); heads[j].classList.add('member-page-link'); } else if (heads[j].children.length === 0) { wrapMemberLink(heads[j], member.slug, label); } else { var a2 = document.createElement('a'); a2.className = 'member-page-link'; a2.href = memberHref(member.slug); a2.setAttribute('aria-label', label); a2.style.cssText = 'color:inherit;text-decoration:none;cursor:pointer'; while (heads[j].firstChild) a2.appendChild(heads[j].firstChild); heads[j].appendChild(a2); } break; } } } function linkifyKnownCards() { var leaves = nameLeaves(); leaves.forEach(function (leaf) { var name = (leaf.textContent || '').trim(); var slug = SLUGS[name]; if (!slug) return; var card = cardFor(leaf, leaves); if (card) linkifyCard(card, { name: name, slug: slug }); }); } function injectStyle() {
    function injectStyle() { if (document.getElementById('sahati-members-style')) return;
    var style = document.createElement('style');
    style.id = 'sahati-members-style';
    style.textContent =
      '.sahati,.sahati *{box-sizing:border-box}' + '.member-page-link{display:block!important;text-align:center;color:inherit;text-decoration:none;cursor:pointer}.member-page-link:hover{text-decoration:underline}.member-page-link img,.member-page-link .initials{margin-left:auto!important;margin-right:auto!important}' +
      '.sahati-photo-note{margin:.6rem auto 1rem;padding:.7rem .9rem;border:1px solid #d8bd7a;border-radius:14px;background:#fff8e6;color:#4c3d12;line-height:1.9;text-align:center}' +
      '#sahati-photo-status{margin:.6rem auto;line-height:1.9;text-align:center}' +
      '.sahati-members-box [data-sahati-member-name]>div:last-child{display:none!important}'+'.sahati-members-box{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(78px,1fr))!important;gap:.5rem!important}'+'[data-sahati-member-name],.member-chip{padding:.4rem!important;min-height:0!important;text-align:center!important}'+'[data-sahati-member-name] img,.member-chip img{width:40px!important;height:40px!important;border-radius:50%!important;object-fit:cover!important}'+'[data-sahati-member-name] p,[data-sahati-member-name] small,[data-sahati-member-name] span:not(.sahati-presence-dot),.member-chip small{display:none!important}'+'[data-sahati-member-name]>div:first-child{width:40px!important;height:40px!important;font-size:1.1rem!important;margin:0 auto!important}'+'.sahati-member-photo{width:40px;height:40px;border-radius:50%;object-fit:cover;display:block;margin:0 auto}' + '.sahati-members-box [data-sahati-member-name]>div:last-child{display:none!important}'+'.sahati-members-box{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:.8rem!important;width:100%!important;max-width:100%!important;overflow:visible!important;box-sizing:border-box!important}' + '.sahati-members-box>*{min-width:0!important;width:auto!important;max-width:100%!important;box-sizing:border-box!important}' + '@media(max-width:640px){.sahati-members-box{grid-template-columns:repeat(2,minmax(0,1fr))!important}}' + '.sahati-members-box>*{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;text-align:center!important;gap:.35rem!important;overflow:hidden!important}' + '.sahati-members-box .member-page-link{display:block!important;margin:0 auto!important;text-align:center!important;max-width:100%!important}' + '.sahati-members-box img,.sahati-members-box .ini,.sahati-members-box .initials,.sahati-members-box .member-avatar,.sahati-members-box .sahati-member-photo{display:flex!important;align-items:center!important;justify-content:center!important;margin:0 auto!important;float:none!important;position:static!important;flex:0 0 auto!important}' + '.sahati-members-box b,.sahati-members-box strong{display:block!important;text-align:center!important;margin:.2rem auto 0!important;max-width:100%!important;overflow-wrap:break-word!important}' + '.sahati-members-box .sahati-presence-dot{display:block!important;text-align:center!important;margin:.15rem auto 0!important}';
    document.head.appendChild(style);
  }

  function shortenNames() { var map = {'محمد فادي الحفار':'محمد','إيهاب عمر':'إيهاب','إيهاب عيسى':'إيهاب','ايهاب عيسى':'إيهاب'}; document.querySelectorAll('[data-sahati-member-name] *, .member-chip *').forEach(function(el){ var t = el.textContent.trim(); if (el.children.length === 0 && map[t]) el.textContent = map[t]; }); document.querySelectorAll('.sahati-presence-dot, .presence-dot, .member-chip small').forEach(function(el){ if (/غير متصل|أنت هنا|🟢|⚪/.test(el.textContent)) el.textContent = el.textContent.indexOf('🟢') !== -1 ? '🟢' : '⚪'; el.style.fontSize = '.65rem'; el.style.lineHeight = '1'; }); document.querySelectorAll('[data-sahati-member-name], .member-chip').forEach(function(card){ var w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT); var n; while ((n = w.nextNode())) { var t = n.nodeValue; Object.keys(map).forEach(function(k){ t = t.split(k).join(map[k]); }); t = t.replace(/غير متصل الآن/g, '⚪').replace(/أنت هنا الآن/g, '🟢'); n.nodeValue = t; } }); var heads = document.querySelectorAll('h2,h3'); for (var hi = 0; hi < heads.length; hi++) { if (heads[hi].textContent.trim() === 'الأعضاء') { var box = heads[hi].closest('section') || heads[hi].parentElement.parentElement || heads[hi].parentElement; var walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT); var node; while ((node = walker.nextNode())) { var txt = node.nodeValue; Object.keys(map).forEach(function(k){ txt = txt.split(k).join(map[k]); }); txt = txt.replace(/غير متصل الآن/g, '⚪').replace(/أنت هنا الآن/g, '🟢'); node.nodeValue = txt; } } } var bodyWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); var bodyNode; while ((bodyNode = bodyWalker.nextNode())) { var bt = bodyNode.nodeValue.trim(); if (map[bt]) bodyNode.nodeValue = map[bt]; else if (bt === 'غير متصل الآن' || bt === '⚪') bodyNode.nodeValue = '⚪'; else if (bt === 'أنت هنا الآن' || bt === '🟢 أنت هنا الآن') bodyNode.nodeValue = '🟢'; } document.querySelectorAll('p,div,small').forEach(function(el){ if ((el.textContent.indexOf('حضور البقية يظهر') !== -1 || el.textContent.indexOf('حضور الأعضاء يظهر هنا') !== -1)) el.style.display = 'none'; }); } function simplifyPresence() { shortenNames();
    document.querySelectorAll('p,div').forEach(function (el) {
      if (el.children.length === 0 && el.textContent.indexOf('خادم حضور') !== -1) {
        el.style.display = 'none'; el.textContent = 'حضور الأعضاء يظهر هنا مباشرة من نفس قناة Firebase في لوحة الدعوات: 🟢 متصل الآن، ⚪ غير متصل الآن. اضغط بطاقة أي عضو لفتح صفحته.';
      }
    });
  }

  function simplifyPresence() { shortenNames(); } function nameLeaves() {
    return Array.prototype.slice.call(document.querySelectorAll('div,span,p,strong,b,a,button'))
      .filter(function (el) {
        var t = el.textContent.trim(); return NAMES.indexOf(t) !== -1 && !Array.prototype.slice.call(el.querySelectorAll('*')).some(function (c) { return c.textContent.trim() === t; });
      });
  }

  function cardFor(leaf, leaves) {
    var card = leaf.parentNode;
    while (card && card.parentNode && card.parentNode !== document.body) {
      var parent = card.parentNode;
      var others = leaves.filter(function (other) {
        return other !== leaf && parent.contains(other);
      });
      if (others.length) break;
      card = parent;
    }
    return card;
  }

  function compactCards() {
    var leaves = nameLeaves();
    var cards = [];
    leaves.forEach(function (leaf) {
      var card = cardFor(leaf, leaves);
      if (card && cards.indexOf(card) === -1) {
        var canon = canonMember(leaf.textContent); leaf.textContent=canon==='محمد فادي الحفار'?'محمد':(canon.indexOf('إيهاب')===0?'إيهاب':canon); card.setAttribute('data-sahati-member-name', canon); if (SLUGS[canon]) card.setAttribute('data-member-id', SLUGS[canon]); var existing = null; cards.forEach(function (c) { if (c.getAttribute('data-sahati-member-name') === canon) existing = c; }); if (existing && cardHasPhoto(card) && !cardHasPhoto(existing)) { existing.style.setProperty('display', 'none', 'important'); card.style.removeProperty('display'); cards[cards.indexOf(existing)] = card; } else if (existing) { card.style.setProperty('display', 'none', 'important'); } else cards.push(card);
        /* الإضافة تتم بعد فحص التكرار أعلاه */
      }
    });
    return cards;
  }

  function membersBox() {
    var cards = compactCards();
    var best = null, bestCount = 0; cards.forEach(function (c) { var p = c.parentNode; var n = cards.filter(function (x) { return x.parentNode === p; }).length; if (n > bestCount) { bestCount = n; best = p; } }); return bestCount >= 3 ? best : null;
  }

  function layoutCards() {
    var box = membersBox();
    if (!box) return;
    box.classList.add('sahati-members-box'); box.style.setProperty('display', 'grid', 'important');
    box.style.setProperty('grid-template-columns',
      'repeat(auto-fill,minmax(78px,1fr))', 'important');
    box.style.setProperty('gap', '.8rem', 'important');
    box.style.setProperty('width', '100%', 'important');
    box.style.setProperty('max-width', '100%', 'important');
    box.style.setProperty('overflow', 'visible', 'important');
    box.style.setProperty('box-sizing', 'border-box', 'important');
    if (box.parentNode) {
      box.parentNode.style.setProperty('overflow-x', 'visible', 'important');
      box.parentNode.style.setProperty('max-width', '100%', 'important');
    }
    compactCards().forEach(function (card) {
      card.style.setProperty('min-width', '0', 'important');
      card.style.setProperty('width', 'auto', 'important');
      card.style.setProperty('max-width', '100%', 'important');
      card.style.setProperty('box-sizing', 'border-box', 'important');
    });
    compactCards().forEach(function (card) { var seen = null; Array.prototype.slice.call(card.querySelectorAll('span,small,div,p')).forEach(function (el) { if (el.children.length) return; var t = el.textContent.trim(); if (/حضوره غير معروف|أنت هنا|متصل الآن|غير متصل/.test(t)) { if (seen) { el.remove(); } else { seen = el; el.classList.add('sahati-presence-dot'); } } }); }); var note = document.querySelector('.sahati-photo-note');
    if (note && box.parentNode) box.parentNode.insertBefore(note, box);
  }

  function addPhotoNote() {
    var box = membersBox();
    if (!box || document.querySelector('.sahati-photo-note')) return;
    var note = document.createElement('p');
    note.className = 'sahati-photo-note';
    note.textContent = '📷 صورتك تظهر على كل الأجهزة فوراً، وتصل نسخة منها إلى محمد ونورا للمراجعة؛ بعد اعتمادها تظهر في بطاقتك عند الجميع على كل الأجهزة. حتى الاعتماد يظهر الحرف الأول من الاسم.';
    box.parentNode.insertBefore(note, box);
  }

  function ownName() {
    try {
      return localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') ||
        localStorage.getItem('memberName') || '';
    } catch (e) { return ''; }
  }

  function cardMatches(card, member) {
    var name = card.getAttribute('data-sahati-member-name') || '';
    return canonMember(name) === canonMember(member.name) || name === member.name || name.indexOf(member.name + ' ') === 0 ||
      member.name.indexOf(name + ' ') === 0 ||
      (card.textContent || '').indexOf(member.name) !== -1;
  }

  function applyApprovedPhoto(card, member) {
    if (!member.photo) return;
    var img = card.querySelector('img');
    var isOwn = ownName() && cardMatches(card, { name: ownName() });
    if (img && isOwn && /^data:/.test(img.getAttribute('src') || '')) return;
    if (img) { img.src = member.photo; img.alt = 'صورة ' + member.name; return; }
    var photo = document.createElement('img');
    photo.src = member.photo;
    photo.alt = 'صورة ' + member.name;
    photo.loading = 'lazy';
    photo.className = 'sahati-member-photo';
    var leaves = Array.prototype.slice.call(card.querySelectorAll('div,span,p,strong'))
      .filter(function (el) { return el.children.length === 0; });
    var initial = leaves.filter(function (el) {
      return el.textContent.trim().length <= 3 &&
        NAMES.indexOf(el.textContent.trim()) === -1;
    })[0];
    if (initial) initial.replaceWith(photo);
    else card.insertBefore(photo, card.firstChild);
  }

  function createCard(member, box) {
    var card = document.createElement('div');
    card.setAttribute('data-sahati-member-name', canonMember(member.name)); if (member.slug || SLUGS[canonMember(member.name)]) card.setAttribute('data-member-id', member.slug || SLUGS[canonMember(member.name)]);
    card.style.cssText = 'border:1px solid #d8bd7a;border-radius:18px;padding:1rem .5rem;text-align:center;background:rgba(255,255,255,.55);min-width:0;box-sizing:border-box';
    if (member.photo) {
      var img = document.createElement('img');
      img.src = member.photo; img.alt = 'صورة ' + member.name;
      img.className = 'sahati-member-photo';
      card.appendChild(img);
    } else {
      var initial = document.createElement('div');
      initial.textContent = member.initials || member.name.charAt(0);
      initial.style.cssText = 'width:40px;height:40px;border-radius:50%;margin:0 auto;display:flex;align-items:center;justify-content:center;background:#14532d;color:#f5d67b;font-size:1.8rem;font-weight:700';
      card.appendChild(initial);
    }
    var name = document.createElement('div');
    name.textContent = canonMember(member.name);
    name.style.cssText = 'font-weight:800;margin-top:.5rem';
    card.appendChild(name);
    var role = document.createElement('div');
    role.textContent = member.role || 'عضو مميز'; role.style.display = 'none';
    card.appendChild(role);
    var presence = document.createElement('div');
    presence.className = 'sahati-presence-dot'; presence.textContent = window.SahatiPresence && window.SahatiPresence.isOnline(member.slug || member.name) ? '🟢' : '⚪';
    card.appendChild(presence);
    linkifyCard(card, member); box.insertBefore(card, box.firstChild);
  }

  function loadApprovedMembers() {
    var box = membersBox();
    if (!box) return;
    fetch('members-feed.json?v=20261227live225', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var members = (data && data.members) || [];
        var missing = [];
        members.forEach(function (member) {
          if (!member.name) return;
          var cards = compactCards().filter(function (c) { return cardMatches(c, member); });
          var articles = Array.prototype.slice.call(document.querySelectorAll('article.member'))
            .filter(function (c) { return (c.textContent || '').indexOf(member.name) !== -1; });
          cards.concat(articles).forEach(function (card) { applyApprovedPhoto(card, member); linkifyCard(card, member); });
          if (!cards.length) missing.push(member);
        });
        missing.reverse().forEach(function (member) { createCard(member, box); }); linkifyKnownCards();
        layoutCards();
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
      var anchor = input && input.parentNode ? input.parentNode : membersBox();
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
          var scale = Math.min(1, 320 / Math.max(img.naturalWidth, img.naturalHeight));
          var canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          if (canvas.toBlob) canvas.toBlob(function (blob) { resolve(blob || file); }, 'image/jpeg', 0.85);
          else resolve(file);
        } catch (e) { URL.revokeObjectURL(url); resolve(file); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });
  }

  function sendPhotoForApproval(file) {
    var name = ownName() || 'عضو في ساحتي';
    photoStatus('📷 صورتك تظهر الآن على كل الأجهزة. جارٍ إرسال نسخة إلى محمد ونورا للمراجعة؛ بعد اعتمادها ستظهر في بطاقتك عند الجميع.');
    resizedPhoto(file).then(function (photo) { try { var reader = new FileReader(); reader.onload = function () { var keyName = name.trim().toLowerCase(); var h = 5381; for (var i = 0; i < keyName.length; i++) { h = ((h << 5) + h + keyName.charCodeAt(i)) >>> 0; } fetch('https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/members/m-' + h.toString(36) + '.json', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name, photo: reader.result, ts: Date.now() }) }).catch(function(){}); }; reader.readAsDataURL(photo); } catch (e) {}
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

  function init() {
    injectStyle();
    simplifyPresence();
    addPhotoNote();
    layoutCards();
    linkifyKnownCards(); window.addEventListener('resize', layoutCards);
    setInterval(function () { simplifyPresence(); addPhotoNote(); layoutCards(); linkifyKnownCards(); }, 800);
    loadApprovedMembers();
    watchPhotoInput();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); (function(){function shortName(t){t=(t||'').trim();if(!t)return t;if(t.indexOf('أبو مهند')===0)return 'أبو مهند';return t.split(/\s+/)[0];}function paginateMembers(){var groups=[];document.querySelectorAll('.member-chip,[data-sahati-member-name]').forEach(function(card){var p=card.parentElement;if(!p)return;var g=null;groups.forEach(function(x){if(x.parent===p)g=x;});if(!g){g={parent:p,cards:[]};groups.push(g);}g.cards.push(card);});groups.forEach(function(g){var parent=g.parent,cards=g.cards,pages=Math.ceil(cards.length/9),page=parseInt(parent.dataset.sahatiPage||'0',10);if(isNaN(page)||page<0)page=0;if(page>=pages)page=Math.max(0,pages-1);parent.dataset.sahatiPage=String(page);parent.style.setProperty('justify-content','flex-start','important');cards.forEach(function(card,i){card.style.setProperty('display',(i>=page*9&&i<page*9+9)?'flex':'none','important');});var pager=parent.nextElementSibling;if(!pager||!pager.classList.contains('sahati-members-pager')){pager=document.createElement('div');pager.className='sahati-members-pager';parent.parentNode.insertBefore(pager,parent.nextSibling);}if(pages<=1){pager.style.display='none';return;}var state=page+'/'+pages;if(pager.dataset.state===state)return;pager.dataset.state=state;pager.style.cssText='display:flex;gap:.5rem;justify-content:flex-start;align-items:center;margin:.45rem 0;font-weight:700';pager.innerHTML='';var prev=document.createElement('button');prev.type='button';prev.textContent='السابق';prev.disabled=page===0;var label=document.createElement('span');label.textContent='صفحة '+(page+1)+' من '+pages;var next=document.createElement('button');next.type='button';next.textContent='التالي';next.disabled=page>=pages-1;[prev,next].forEach(function(b){b.style.cssText='padding:.35rem .8rem;border-radius:999px;border:1px solid #0b6b3a;background:#0b6b3a;color:#fff;font:inherit;cursor:pointer';if(b.disabled)b.style.opacity='.45';pager.appendChild(b);if(b===prev)pager.appendChild(label);});prev.onclick=function(){parent.dataset.sahatiPage=String(page-1);paginateMembers();};next.onclick=function(){parent.dataset.sahatiPage=String(page+1);paginateMembers();};});}function applyTinySquares(){document.querySelectorAll('.member-chip,[data-sahati-member-name]').forEach(function(card){card.classList.add('sahati-tiny-square');var leaves=card.querySelectorAll('b,strong,span,div,small');for(var i=0;i<leaves.length;i++){var el=leaves[i];if((el.textContent||'').trim().indexOf('محمد فادي')===0){el.textContent='محمد';el.classList.add('sahati-short-name');break;}if(el.children.length!==0)continue;var t=(el.textContent||'').trim();if(!t||/متصل|🟢|⚪|عضو|مشرف|مؤسس/.test(t))continue;if(t.split(/\s+/).length>1&&t.length<40){el.textContent=shortName(t);el.classList.add('sahati-short-name');break;}}var txt=card.textContent||'',slug=card.getAttribute('data-member-slug')||card.getAttribute('data-member-id')||card.getAttribute('data-sahati-member-name')||((card.querySelector('b,strong')||{}).textContent||''),on=false;try{on=!!(window.SahatiPresence&&window.SahatiPresence.isOnline((SLUGS[slug]||slug)));}catch(e){}if(!on)on=/🟢|أنت هنا|متصل الآن/.test(txt);card.setAttribute('data-presence',on?'online':'offline');card.style.setProperty('position','relative','important');card.style.setProperty('overflow','visible','important');var dot=card.querySelector(':scope > .sahati-corner-dot');if(!dot){dot=document.createElement('span');dot.className='sahati-corner-dot';dot.setAttribute('aria-hidden','true');card.appendChild(dot);}dot.classList.toggle('is-off',!on);card.classList.toggle('sahati-online',on);dot.title=on?'متصل':'غير متصل';dot.style.cssText='display:block!important;position:absolute!important;top:1px!important;inset-inline-end:calc(50% - 25px)!important;width:14px!important;height:14px!important;min-width:14px!important;border-radius:50%!important;background:'+(on?'#22c55e':'#9ca3af')+'!important;border:2px solid #fff!important;box-shadow:0 1px 4px rgba(0,0,0,.35)!important;z-index:5!important;padding:0!important;margin:0!important;pointer-events:none!important';});paginateMembers();}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',applyTinySquares);applyTinySquares();setInterval(applyTinySquares,700);})();
  if(document.readyState!=='loading')init();
})();

/* مزامنة تسجيل الأعضاء عبر Firebase: العضو الجديد يظهر لجميع الزوار لا على جهازه فقط. */
(function () {
  'use strict';(function(){function paginate(){var groups=[];document.querySelectorAll('.member-chip,[data-sahati-member-name]').forEach(function(card){var p=card.parentElement;if(!p)return;var g=null;groups.forEach(function(x){if(x.parent===p)g=x;});if(!g){g={parent:p,cards:[]};groups.push(g);}g.cards.push(card);});groups.forEach(function(g){var parent=g.parent,cards=g.cards,pages=Math.ceil(cards.length/9),page=parseInt(parent.dataset.sahatiPage||'0',10);if(isNaN(page)||page<0)page=0;if(page>=pages)page=Math.max(0,pages-1);parent.dataset.sahatiPage=String(page);parent.style.setProperty('justify-content','flex-start','important');cards.forEach(function(card,i){card.style.setProperty('display',(i>=page*9&&i<page*9+9)?'flex':'none','important');});var pager=parent.nextElementSibling;if(!pager||!pager.classList.contains('sahati-members-pager')){pager=document.createElement('div');pager.className='sahati-members-pager';if(parent.parentNode)parent.parentNode.insertBefore(pager,parent.nextSibling);}if(pages<=1){pager.style.display='none';return;}var state=page+'/'+pages;if(pager.dataset.state===state)return;pager.dataset.state=state;pager.style.cssText='display:flex;gap:.5rem;justify-content:flex-start;align-items:center;margin:.45rem 0;font-weight:700';pager.innerHTML='';var prev=document.createElement('button');prev.type='button';prev.textContent='السابق';prev.disabled=page===0;var label=document.createElement('span');label.textContent='صفحة '+(page+1)+' من '+pages;var next=document.createElement('button');next.type='button';next.textContent='التالي';next.disabled=page>=pages-1;[prev,next].forEach(function(b){b.style.cssText='padding:.35rem .8rem;border-radius:999px;border:1px solid #0b6b3a;background:#0b6b3a;color:#fff;font:inherit;cursor:pointer';if(b.disabled)b.style.opacity='.45';pager.appendChild(b);if(b===prev)pager.appendChild(label);});prev.onclick=function(){parent.dataset.sahatiPage=String(page-1);paginate();};next.onclick=function(){parent.dataset.sahatiPage=String(page+1);paginate();};});}function apply(){document.querySelectorAll('.member-chip,[data-sahati-member-name]').forEach(function(card){try{card.classList.add('sahati-tiny-square');var leaves=card.querySelectorAll('b,strong,span,div,small');for(var i=0;i<leaves.length;i++){var el=leaves[i],t=(el.textContent||'').trim();if(t.indexOf('محمد فادي')===0){el.textContent='محمد';el.classList.add('sahati-short-name');break;}if(el.children.length!==0)continue;if(!t||/متصل|🟢|⚪|عضو|مشرف|مؤسس/.test(t))continue;if(t.split(/\s+/).length>1&&t.length<40){el.textContent=t.indexOf('أبو مهند')===0?'أبو مهند':t.split(/\s+/)[0];el.classList.add('sahati-short-name');break;}}var txt=card.textContent||'',slug=card.getAttribute('data-member-slug')||card.getAttribute('data-member-id')||card.getAttribute('data-sahati-member-name')||((card.querySelector('b,strong')||{}).textContent||''),on=false;try{on=!!(window.SahatiPresence&&window.SahatiPresence.isOnline((SLUGS[slug]||slug)));}catch(e){}if(!on)on=/🟢|أنت هنا|متصل الآن/.test(txt);card.setAttribute('data-presence',on?'online':'offline');card.classList.toggle('sahati-online',on);card.style.setProperty('position','relative','important');card.style.setProperty('overflow','visible','important');var dot=card.querySelector(':scope > .sahati-corner-dot');if(!dot){dot=document.createElement('span');dot.className='sahati-corner-dot';dot.setAttribute('aria-hidden','true');card.appendChild(dot);}dot.classList.toggle('is-off',!on);dot.title=on?'متصل':'غير متصل';dot.style.cssText='display:block!important;position:absolute!important;top:1px!important;inset-inline-end:calc(50% - 25px)!important;width:14px!important;height:14px!important;min-width:14px!important;border-radius:50%!important;background:'+(on?'#22c55e':'#9ca3af')+'!important;border:2px solid #fff!important;box-shadow:0 1px 4px rgba(0,0,0,.35)!important;z-index:5!important;padding:0!important;margin:0!important;pointer-events:none!important';}catch(e){}});paginate();}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);setInterval(apply,700);try{apply();}catch(e){}})();
  var DB = 'https://quranic-arena-live-default-rtdb.asia-southeast1.firebasedatabase.app/sahatiLive/members';
  var APPROVED = ['محمد فادي الحفار', 'محمد', 'فوزان', 'أبو مهند', 'إيهاب عمر', 'إيهاب','لين','Deniz','يزيد','fusion','Yazid','نوف','Nouf','عزيز لبراهمي','عزيز','Rabia','رابيا','rabia']; /* live250-rabia-member */
  function canon(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function memberKey(name) {
    var h = 5381, i;
    for (i = 0; i < name.length; i++) { h = ((h << 5) + h + name.charCodeAt(i)) >>> 0; }
    return 'm-' + h.toString(36);
  }
  function memberCards() {     var direct = document.querySelectorAll('.members > .member, article.member'); if (direct.length) { return Array.prototype.slice.call(direct); } var hs = document.querySelectorAll('h2, h3, h4'), i, j, box, sibs, withHead;     for (i = 0; i < hs.length; i++) {       box = hs[i].parentNode;       while (box && box !== document.body) {         var tx = canon(box.textContent);         if ((tx.indexOf('عضو مميز') > -1 || tx.indexOf('صاحب الموقع') > -1) && box.parentNode && box.parentNode.children.length >= 3) {           sibs = box.parentNode.children; withHead = 0;           for (j = 0; j < sibs.length; j++) { if (sibs[j].querySelector && sibs[j].querySelector('h2, h3, h4')) { withHead++; } }           if (withHead >= 3) { return Array.prototype.slice.call(sibs); }         }         box = box.parentNode;       }     }     return [];   }   function cardExists(name, username) {
    var cards = memberCards(), i, t;
    for (i = 0; i < cards.length; i++) {
      t = canon(cards[i].textContent);
      if (t.indexOf(canon(name)) > -1) { return true; }
      if (username && t.indexOf(canon(username)) > -1) { return true; }
    }
    return false;
  }
  function addCard(m) {
    var first = memberCards()[0];
    if (!first || !first.parentNode) { return; }
    var card = first.cloneNode(true);
    card.removeAttribute('data-sahati-member-name');
    card.setAttribute('data-server-member', canon(m.name));
    var img = card.querySelector('img');
    if (img && m.photo) { img.src = m.photo; img.alt = m.name; } else if (img && img.parentNode) { img.parentNode.textContent = m.name.charAt(0); }
    var h = card.querySelector('h2, h3, h4, strong'); var leaves = card.querySelectorAll('div, span, p'); for (var li = 0; li < leaves.length; li++) { var lt = leaves[li].children.length === 0 ? canon(leaves[li].textContent) : ''; if (APPROVED.indexOf(leaves[li].textContent.trim()) > -1) { leaves[li].textContent = m.name; } else if ((lt.indexOf('عضو مميز') > -1 || lt === 'vip') /* live212-member-vip */ || lt.indexOf('صاحب الموقع') > -1) { leaves[li].textContent = (m.username ? m.username + ' · ' : '') + 'عضو جديد'; } }
    if (h) { h.textContent = m.name; }
    var ps = card.querySelectorAll('p');
    if (ps.length) { ps[0].textContent = (m.username ? m.username + ' · ' : '') + (['عصام','ايوب سفاري'].indexOf(m.name) > -1 ? 'عضو معتمد' /* live288-members */ : (['عصام','ايوب سفاري'].indexOf(m.name) > -1 ? 'عضو معتمد' /* live288-members */ : (['عصام','ايوب سفاري'].indexOf(m.name) > -1 ? 'عضو معتمد' /* live288-members */ : (['عصام','ايوب سفاري'].indexOf(m.name) > -1 ? 'عضو معتمد' /* live288-members */ : (APPROVED.indexOf(m.name) > -1 ? 'عضو مميز' : 'عضو جديد'))))); }
    var els = card.querySelectorAll('span, small, button, a'), i;
    for (i = els.length - 1; i >= 0; i--) {
      var tx = canon(els[i].textContent);
      if (els[i].tagName === 'BUTTON' || els[i].tagName === 'A' || tx.indexOf('متصل') > -1 || tx.indexOf('دعوة') > -1) {
        if (els[i].parentNode) { els[i].parentNode.removeChild(els[i]); }
      } else if (tx.indexOf('معتمد') > -1 || tx === 'أنت') {
        els[i].textContent = APPROVED.indexOf(m.name) > -1 ? 'معتمد' : 'جديد';
      }
    }
    first.parentNode.appendChild(card);
  }
  function sync() {
    if (!window.fetch) { return; }
    fetch(DB + '.json').then(function (r) { return r.json(); }).then(function (data) {
      var server = (data && typeof data === 'object') ? data : {};
      var seen = {}, list = [], id;
      for (id in server) {
        if (Object.prototype.hasOwnProperty.call(server, id) && server[id] && server[id].name) {
          seen[canon(server[id].name)] = true;
          if (server[id].username) { seen[canon(server[id].username)] = true; }
          list.push(server[id]);
        }
      }
      list.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
      list.forEach(function (m) {
        if (!cardExists(m.name, m.username)) { addCard(m); } else { memberCards().forEach(function(card){ if (canon(card.textContent).indexOf(canon(m.name)) > -1) { var im = card.querySelector('img'); if (im && m.photo && im.src !== m.photo) { im.src = m.photo; im.alt = m.name; } if (APPROVED.indexOf(m.name) > -1) { card.querySelectorAll('p, span, small').forEach(function(el){ if (el.textContent.trim() === 'عضو جديد') el.textContent = 'عضو مميز'; else if (el.textContent.trim() === 'جديد' || el.textContent.trim() === 'معتمد') el.textContent = 'عضو مميز'; }); } } }); document.querySelectorAll('.member-chip').forEach(function(chip){ if (canon(chip.textContent).indexOf(canon(m.name)) > -1 && m.photo) { var ci = chip.querySelector('img'); if (!ci) { ci = document.createElement('img'); chip.insertBefore(ci, chip.firstChild); } if (ci.src !== m.photo) { ci.src = m.photo; ci.alt = m.name; } } }); }
      });
      var own = '';
      try { own = (localStorage.getItem('sahatiName') || localStorage.getItem('arenaName') || '').trim(); } catch (e) { own = ''; }
      if (!own || seen[canon(own)] || APPROVED.indexOf(own) > -1) { return; }
      fetch(DB + '/' + memberKey(canon(own)) + '.json', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: own, ts: Date.now() })
      }).then(function () {
        if (!cardExists(own, '')) { addCard({ name: own }); }
      }).catch(function () {});
    }).catch(function () {});
  }
  setTimeout(sync, 800); setInterval(sync, 4000);
})();
