const fs = require('fs');
const assert = require('assert');
const invite = fs.readFileSync('public/live-invite.js', 'utf8');
const live = fs.readFileSync('public/live.js', 'utf8');
const stageFix = fs.readFileSync('public/live-stage-fix.js', 'utf8');
const receiver172 = fs.readFileSync('public/live-receiver.js', 'utf8');
const sahati = fs.readFileSync('public/sahati.html', 'utf8');
['lain', 'ehab', 'abu-mohannad', 'fawzan', 'fusion', 'deniz', 'nouf'].forEach((id) => {
assert.ok(invite.includes("id: '" + id + "'"), 'missing member ' + id);
});
assert.ok(invite.includes("label: 'فوزان'"), 'Fawzan full name missing');
assert.ok(invite.includes("n.indexOf('فوزان') === 0"), 'Fawzan prefix match missing');
assert.ok(invite.includes("n.indexOf('اندماج') === 0"), 'Fusion prefix match missing');
const myId = invite.slice(invite.indexOf('function myId'), invite.indexOf('function isHost'));
assert.ok(myId.indexOf('var byName') > -1 && myId.indexOf('var byName') < myId.indexOf("sessionGet('sahatiInviteMemberId')"), 'byName must beat session id');
assert.ok(myId.indexOf('var byName') < myId.indexOf("localStorage.getItem('sahatiMemberId')"), 'byName must beat stored id');
assert.ok(!invite.includes("localStorage.setItem('sahatiMemberId', id)"), 'invite link must not persist identity');
assert.ok(invite.includes('var fromId = idForName(msg.fromId) || idForName(msg.from) || msg.fromId'), 'canonical sender id missing');
assert.ok(!invite.includes('presence[fromId] = Date.now()'), 'stale ack/accept must not revive presence');
assert.ok(invite.includes('Date.now() - msg.ts < 180000'), 'presence freshness window missing');
assert.ok(invite.includes('live251-presence-invite'), 'live251 presence/invite marker');
assert.ok(!invite.includes('prev142'), 'live251 auto invite not session-suppressed');
assert.ok(invite.includes('inviteSlotFresh251'), 'live251 ping must not overwrite live invite');
assert.ok(stageFix.includes('live251-record-full'), 'live251 full recording marker');
assert.ok(live.includes('__live238OnEnd(silent)'), 'live251 silent restart keeps recording');
assert.ok(invite.includes('publishOffline') && invite.includes("msg.t === 'offline'"), 'offline presence missing');
assert.ok(!invite.includes('if (!isHost() && def.id !== HOST_ID) return;'), 'invite list must show all members');
assert.ok(invite.includes("presenceFresh(def.id) ? '1' : '.55'"), 'offline member must be dimmed');
assert.ok(invite.includes('panel.dataset.ownerId184'), 'panel must rebuild on identity change');
assert.ok(invite.includes('|| idForName(g.label))'), 'invite auto-admit for known member missing');
assert.ok(live.includes('window.SahatiPresence.idForName(g.label)'), 'stage auto-admit for known member missing');
assert.ok(/live\.js\?v=20261228live286/.test(sahati), 'live.js cache version (live124)');
assert.ok(/live-invite\.js\?v=20261228live286/.test(sahati), 'live-invite.js cache version');
assert(!invite.includes('كل الأعضاء') && !invite.includes('دعوة إلى الساحة'), 'picker must be photos only, no text rows');
assert(invite.includes('live-presence-dot') && invite.includes('#22c55e') && invite.includes('#5b6b60'), 'presence dot green online dim offline');
assert(invite.includes('width:40px;height:40px;border-radius:50%') && invite.includes('font-size:10px'), 'small photo, tiny name');
assert(invite.includes('members-feed.json') && invite.includes('photoById[def.id]'), 'member photos from feed');
assert(invite.includes('live-empty-seat') && invite.includes('onSeatTap'), 'empty + seats clickable');
assert(invite.includes('if(isHost()){openPanel();return;}'), 'host seat tap opens invite picker');
assert(invite.includes("window.startLive('guest')"),'guest seat tap requests stage');const cards=fs.readFileSync('public/invitation-cards.js','utf8');const members=fs.readFileSync('public/sahati-members.js','utf8');const feed=JSON.parse(fs.readFileSync('public/members-feed.json','utf8'));assert(cards.includes('wa.me')&&cards.includes('رسالة خاصة لك فقط')&&!cards.includes('navigator.share'),'invite share must be private message');['leen','deniz','nouf'].forEach((id)=>assert(cards.includes(id),'missing invite cards '+id));['lain','deniz','nouf'].forEach((slug)=>assert(feed.members.find((m)=>m.slug===slug).inviteCards===10,'10 cards '+slug));assert(members.includes('يزيد')&&members.includes('نوف')&&members.includes('عضو مميز'),'Yazid/Nouf approved');assert(sahati.includes('member-chip{flex:0 0 72px'),'compact members list');assert(invite.includes('sahatiLive/members.json'),'cross-device photos');

assert(stageFix.includes('live163-presence-invite')&&stageFix.includes('__sahatiLive163'),'live163 invite via host presence');
assert(!stageFix.includes("messages') + '/' + encodeURIComponent(inv.id"),'live163 no messages invite write (401)');
console.log('live163 assertions ok');
assert(receiver172.includes('live172-sticky-invite-bar')&&receiver172.includes('live172-online-everywhere'),'live172 sticky bar + online everywhere');

const feed208=JSON.parse(fs.readFileSync('public/members-feed.json','utf8'));
const aziz208=feed208.members.find((m)=>m.slug==='aziz-labrahmi');
assert(aziz208&&aziz208.name==='عزيز لبراهمي'&&aziz208.role==='عضو مميز'&&aziz208.inviteCards===0,'live208 Aziz approved member, no invite cards');
assert(fs.readFileSync('public/sahati-members.js','utf8').includes('live208-aziz-approved'),'live208 Aziz in sahati-members');
assert(fs.readFileSync('public/live-invite.js','utf8').includes("'aziz-labrahmi'"),'live208 Aziz in live-invite defs');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v316-live286'),'live208 cache version');
console.log('live208 assertions ok');

/* live252-member-ownership: عبارة الملكية تحت كل صفحة عضو */
const own252=fs.readFileSync('public/ownership252.js','utf8');
const member252=fs.readFileSync('public/member.html','utf8');
assert(own252.includes('live252-member-ownership'),'live252 ownership marker');
assert(own252.includes('هذه الصفحة ومنشوراتها ملك لصاحبها، وحقوق أفكاره محفوظة له، ومسؤولية ما ينشره عليه وحده. موقع المنهج الكوني القرآني يضمن له ملكيته متى ثبت أن المنشور له.'),'live252 unnamed ownership phrase exact');
assert(own252.includes('من يكتب باسمه الحقيقي كما في وثائقه الرسمية، نثبت اسمه هنا ونضمن له ملكية أفكاره باسمه.'),'live252 real-name small line exact');
assert(own252.includes('هذه صفحة محمد فادي الحفار، صاحب موقع المنهج الكوني القرآني. أفكاره ومنشوراته هنا مسؤوليته ومسؤولية الموقع كله، وحقوق ملكيتها محفوظة له وللموقع.'),'live252 owner phrase exact');
assert(own252.includes("'ehab':'إيهاب عمر'")&&own252.includes("'fusion':1"),'live252 real name in phrase, alias stays owner');
['ar','en','it','ru','he','de','fr','uk'].forEach((l)=>assert(own252.includes(l+':{unnamed:'),'live252 ownership language '+l));
assert(member252.includes('ownership252.js?v=20261228live286'),'live252 member page loads ownership');
assert(sahati.includes('ownership252.js?v=20261228live286'),'live252 sahati loads ownership');
assert(!member252.includes('<footer>المنهج الكوني القرآني — الباحث محمد فادي الحفار</footer>'),'live252 old footer line replaced on member page');
console.log('live252 assertions ok');

/* live253-stop-war-song + live253-ukrainian */
const music253=fs.readFileSync('public/music228.js','utf8');
assert(music253.includes('live253-stop-war-song')&&music253.includes('video: "H7098tJ6pKM"'),'live253 stop-war official YouTube track');
assert(music253.indexOf('"stop-war"')<music253.indexOf('"peace"')&&music253.indexOf('"peace"')<music253.indexOf('"bach-air"'),'live254 stop-war first, peace after');
assert(music253.includes('live254-stop-war-first')&&music253.includes('setTrack(TRACKS[0], false)'),'live254 stop-war default on open');
assert(music253.includes('ЗУПИНІТЬ ВІЙНУ')&&music253.includes('أوقفوا الحرب'),'live253 stop-war titles');
assert(!/stop-war[^}]*file:/.test(music253),'live253 stop-war not copied to site');
assert(music253.includes('ytFallback')&&music253.includes('https://www.youtube.com/watch?v='),'live253 embed-blocked YouTube link fallback');
assert(music253.includes('uk: "🇺🇦"')&&music253.includes('Дивитися відео з музикою'),'live253 ukrainian flag + music UI');
const i18n253=fs.readFileSync('public/i18n.js','utf8');
assert(i18n253.includes('live253-ukrainian')&&/\n    uk: \{/.test(i18n253),'live253 ukrainian dictionary');
assert(i18n253.includes('Мохаммед Фаді Аль-Хаффар'),'live253 Mohammed name in Ukrainian');
assert(/\n    ru: \{/.test(i18n253),'live253 Russian stays');
const index253=fs.readFileSync('public/index.html','utf8');
assert(index253.includes('data-lang="uk"')&&index253.includes('Українська')&&index253.includes('data-lang="ru"'),'live253 uk button, ru stays');
const opening253=fs.readFileSync('public/opening.html','utf8');
assert(opening253.includes('Відкриття сайту'),'live253 opening Ukrainian');
assert(fs.existsSync('public/opening-uk.html')&&fs.readFileSync('public/opening-uk.html','utf8').includes('opening.html?lang=uk'),'live253 opening-uk share page');
const share253=fs.readFileSync('public/share-card234.js','utf8');
assert(share253.includes('Коранична методологія Становлення (Кун)'),'live253 share card Ukrainian');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v316-live286'),'live253 cache version');
assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261228live286'),'live253 sw purge');
assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261228live286'),'live253 receiver version');
console.log('live254 assertions ok');

/* live279-record-toggle: recording automatic, counter button stops/saves/restarts */
const fix255=fs.readFileSync('public/live-stage-fix.js','utf8');
assert(fix255.includes('live255-auto-record-all'),'live255 auto-record marker');
assert(fix255.includes("document.createElement('button');recInd.type='button';recInd.id='live238-rec'"),'live279 counter is stop/start button');
assert(!fix255.includes("rec.addEventListener('pointerdown'"),'live255 no record button handler to stop by mistake');
assert(fix255.includes('userStopped238=true;stopRec238()'),'live279 tap stops and saves');
assert(fix255.includes('إيقاف التسجيل')&&fix255.includes('ابدأ التسجيل'),'live279 stop/start labels');
assert(fix255.includes('live279-record-toggle'),'live279 marker');
assert(fix255.includes("role==='host'&&!recInd")&&fix255.includes("role!=='host'&&recInd"),'live255 indicator host-only, removed for guest');
assert(fix255.includes('if(!rec238&&!userStopped238)startRec238(keep255)'),'live279 auto-start, no restart after manual stop');
assert(fix255.includes('live251-record-full'),'live255 keeps live251 full recording');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v316-live286'),'live255 cache version');
assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261228live286'),'live255 sw purge');
assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261228live286'),'live255 receiver version');
console.log('live255 assertions ok');

/* live256-mail-invite-lang: mailbox, invitations and invitation card in reader language */
const cards256=fs.readFileSync('public/invitation-cards.js','utf8');
const env256=fs.readFileSync('public/invitation-envelope.js','utf8');
const invite256=fs.readFileSync('public/invite.html','utf8');
assert(cards256.includes('live256-mail-invite-lang')&&cards256.includes('Inviti da inviare')&&cards256.includes('Запрошення для надсилання'),'live256 card Italian+Ukrainian');
assert(cards256.includes("'invite-' + l + '.html'")&&cards256.includes("'&lang=' + l"),'live256 card link in reader language');
assert(env256.includes('live256-mail-invite-lang')&&env256.includes('Invito da:')&&env256.includes('Запрошення від:'),'live256 envelope Italian+Ukrainian');
assert(fix255.includes('live256-mail-invite-lang')&&fix255.includes('✉️ Posta')&&fix255.includes('✉️ Пошта'),'live256 mailbox Italian+Ukrainian');
assert(invite256.includes('live256-mail-invite-lang')&&invite256.includes('Codice di invito:')&&invite256.includes('Код запрошення:'),'live256 invite page Italian+Ukrainian');
for(const l of ['en','it','ru','he','de','fr','uk']){
  assert(fs.existsSync('public/invite-'+l+'.html'),'live256 invite share page '+l);
  const pg=fs.readFileSync('public/invite-'+l+'.html','utf8');
  assert(pg.includes('og:locale')&&pg.includes("q.set('lang','"+l+"')")&&pg.includes('invitation-envelope.png'),'live256 invite share meta '+l);
}
assert(fs.readFileSync('public/invite-it.html','utf8').includes('Un invito speciale a unirti al nostro sito'),'live256 invite-it description');
assert(fs.readFileSync('public/invite-uk.html','utf8').includes('Особливе запрошення приєднатися до нашого сайту'),'live256 invite-uk description');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v316-live286'),'live256 cache version');
assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261228live286'),'live256 sw purge');
assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261228live286'),'live256 receiver version');
console.log('live256 assertions ok');

/* live257-mail-clean: mail page only inbox, outbox, invitations to send */
const fix257=fs.readFileSync('public/live-stage-fix.js','utf8');
assert(fix257.includes('live257-mail-clean'),'live257 marker');
assert(fix257.includes('بريدي ودعواتي')&&fix257.includes('La mia posta e i miei inviti'),'live257 my mail Arabic+Italian');
assert(fix257.includes('📥 البريد الوارد')&&fix257.includes('📤 البريد الصادر')&&fix257.includes('📥 Posta in arrivo')&&fix257.includes('📤 Posta in uscita'),'live257 inbox/outbox Arabic+Italian');
assert(fix257.includes('body[data-sahati-view="mail"] .sahati>*:not(#mail144-panel){display:none!important}'),'live257 mail view shows only mailbox panel');
assert(fix257.includes('mail257-photo')&&fix257.includes('mail257-name'),'live257 photo and name header');
assert(!fix257.includes('mail257-photo')||!/mail257-head[\s\S]{0,400}✏️/.test(fix257),'live257 no pencil in mail header');
assert(fix257.includes("id=\"mail144-list-in\"")&&fix257.includes("id=\"mail144-list-out\"")&&fix257.includes("id=\"mail144-cards-slot\""),'live257 three sections kept');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v316-live286'),'live257 cache version');
assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261228live286'),'live257 sw purge');
assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261228live286'),'live257 receiver version');
console.log('live257 assertions ok');

/* live258-menu-refresh-fit: menu word and refresh pill separated, refresh centered */
{
  const inst258=fs.readFileSync('public/install.js','utf8');
  assert(inst258.includes('live258-menu-refresh-fit'),'live258 marker');
  assert(inst258.includes('#sahati-inline-menu>button{padding-left:142px'),'live258 reserved menu space');
  assert(inst258.includes('obs258')&&inst258.includes('translateY(-50%)'),'live258 refresh centered observer');
  assert(inst258.includes('swPurge20261228live286')&&inst258.includes('live-receiver.js?v=20261228live286'),'live258 markers');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v316-live286'),'live258 cache version');
  console.log('live258 assertions ok');
}
assert(fs.readFileSync('public/live-stage-fix.js','utf8').includes('live259-guest-self-fullscreen'),'live259 guest self square');
assert(fs.readFileSync('public/live-stage-fix.js','utf8').includes('live259-end-leave-send'),'live259 end/leave/send');
assert(fs.readFileSync('public/live.js','utf8').includes('live261-two-pictures'),'live261 two pictures canvas');
assert(fs.readFileSync('public/live-stage-fix.js','utf8').includes('live261-two-pictures'),'live261 two pictures button');
assert(fs.readFileSync('public/live-stage-fix.js','utf8').includes('صورتان')&&fs.readFileSync('public/live-stage-fix.js','utf8').includes('Два кадри'),'live261 labels ar+uk');
assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v316-live286'),'live261 cache version');
assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261228live286'),'live261 sw purge');
assert(fs.readFileSync('public/install.js','utf8').includes('live-receiver.js?v=20261228live286'),'live261 receiver version');
console.log('live261 assertions ok');
assert(fs.readFileSync('public/identity262.js','utf8').includes('live262-member-recovery'),'live262 recovery marker');
assert(fs.readFileSync('public/sahati.html','utf8').includes('identity262.js?v=20261228live286'),'live262 sahati loads recovery');
assert(fs.readFileSync('public/arena.html','utf8').includes('identity262.js?v=20261228live286'),'live262 arena loads recovery');
assert(fs.readFileSync('public/identity262.js','utf8').includes('أنا عضو مسجل')&&fs.readFileSync('public/identity262.js','utf8').includes('Я зареєстрований'),'live262 labels ar+uk');
console.log('live262 assertions ok');

/* live265-readable-register: footer readable, identity in-flow, register button */
{
  const css265=fs.readFileSync('public/styles.css','utf8');
  assert(css265.includes('live265-readable-register'),'live265 marker css');
  assert(css265.includes('footer .footer-links a')&&css265.includes('color:#14532d!important'),'live265 footer links dark green');
  const id265=fs.readFileSync('public/identity262.js','utf8');
  assert(id265.includes('live265-readable-register'),'live265 marker identity');
  assert(!id265.includes('#live262-btn{position:fixed'),'live265 identity button not fixed over footer');
  assert(id265.includes('main262.insertBefore'),'live265 identity button in page flow');
  const reg265=fs.readFileSync('public/register265.js','utf8');
  assert(reg265.includes('live265-readable-register'),'live265 register marker');
  assert(reg265.includes('سجّل اسمك / الانضمام إلى الموقع')&&reg265.includes('Зареєструйте'),'live265 register labels ar+uk');
  assert(reg265.includes('#join265'),'live265 register links to join form');
  assert(fs.readFileSync('public/index.html','utf8').includes('register265.js?v=20261228live286'),'live265 home loads register');
  const arena265=fs.readFileSync('public/arena.html','utf8');
  assert(arena265.includes('register265.js?v=20261228live286')&&arena265.includes('id="join265"'),'live265 arena register + anchor');
  assert(fs.readFileSync('public/sw.js','utf8').includes('manhaj-v316-live286'),'live265 cache version');
  assert(fs.readFileSync('public/install.js','utf8').includes('swPurge20261228live286'),'live265 sw purge');
  console.log('live265 assertions ok');
}
