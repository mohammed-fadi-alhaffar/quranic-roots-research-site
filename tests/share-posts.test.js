// share125: Facebook must build the card of the post itself, not maqalat.html.
const fs = require('fs');
const assert = require('assert');
for (const n of [2, 3, 100, 286]) {
  const card = fs.readFileSync(`public/share/post-${n}.html`, 'utf8');
  const own = `https://mohammed-fadi-alhaffar.com/share/post-${n}.html?v=20261224`;
  assert(card.includes(`property="og:url" content="${own}"`), `post-${n} og:url is its own versioned card`);
  assert(card.includes(`rel="canonical" href="${own}"`), `post-${n} canonical is itself, not maqalat.html`);
  assert(!card.includes('http-equiv="refresh"'), `post-${n} no meta refresh for crawlers to follow`);
  assert(card.includes(`maqalat.html#post-${n}`), `post-${n} still lands humans on the post`);
}
const fix = fs.readFileSync('public/share-fix.js', 'utf8');
assert(fix.includes('?v=20261224'), 'sharePageUrl versions post cards for a fresh Facebook object');
const lc = fs.readFileSync('public/like-comment.js', 'utf8');
assert(lc.includes("if(!/^(post|poem)-\\d+$/.test(id))row.appendChild(shareBtn)"), 'one share button under posts/poems');
console.log('share-posts.test.js PASS');

// live222-site-share-visible: مشاركة الموقع ظاهرة بالرئيسية والقائمة والدائرة
{
  const fs222=require('fs'), path222=require('path');
  const pub222=path222.join(__dirname,'..','public');
  const read222=f=>fs222.existsSync(path222.join(pub222,f))?fs222.readFileSync(path222.join(pub222,f),'utf8'):'';
  const idx222=read222('index.html');
  if(idx222){
    if(!idx222.includes('site-share-pill222')) throw new Error('live222: visible share pill missing on homepage');
    if(!idx222.includes('مشاركة الموقع')) throw new Error('live222: share label missing on homepage');
    if((idx222.match(/data-share-site222/g)||[]).length<2) throw new Error('live222: pill + menu share items required');
  }
  const inst222=read222('install.js');
  if(inst222){
    if(!inst222.includes('live222-site-share-visible')) throw new Error('live222 marker missing in install.js');
    if(!inst222.includes('shareWholeSite222')) throw new Error('live222: self-contained share helper missing');
    if((inst222.match(/shareLabels\(\)\.shareSite/g)||[]).length!==1) throw new Error('live222: share button must not depend on share-fix.js');
  }
}

// live223-share-before-my-page: مشاركة الموقع بالنهاية قبل صفحتي، بعد الأعضاء
{
  const fs223=require('fs'), path223=require('path');
  const pub223=path223.join(__dirname,'..','public');
  const read223=f=>fs223.existsSync(path223.join(pub223,f))?fs223.readFileSync(path223.join(pub223,f),'utf8'):'';
  const idx223=read223('index.html');
  if(idx223){
    const members223=idx223.indexOf('data-i18n="nav_members212"');
    const share223=idx223.indexOf('data-share-order223');
    const mine223=idx223.indexOf('data-i18n="nav_sahati"');
    if(!(members223>-1&&share223>members223&&mine223>share223))
      throw new Error('live223: menu order must be members -> share site -> my page');
    if(!idx223.includes('live223-share-before-my-page')) throw new Error('live223 marker missing in index.html');
  }
  const inst223=read223('install.js');
  if(inst223){
    if(!inst223.includes('live223-share-before-my-page')) throw new Error('live223 marker missing in install.js');
    if(!inst223.includes('anchor223')) throw new Error('live223: nav order anchor missing');
    if(!inst223.includes('mine223')) throw new Error('live223: share injection before my page missing');
  }
}

// live226-french + live226-page-i18n: الفرنسية كاملة وترجمة صفحتي عدا القرآن
{
  const fs226=require('fs'), path226=require('path');
  const pub226=path226.join(__dirname,'..','public');
  const read226=f=>fs226.existsSync(path226.join(pub226,f))?fs226.readFileSync(path226.join(pub226,f),'utf8'):'';
  const i18n226=read226('i18n.js');
  if(!i18n226.includes('live226-french')) throw new Error('live226 marker missing in i18n.js');
  if(!/fr: \{/.test(i18n226)||!i18n226.includes('Français')) throw new Error('live226: fr dict/name missing');
  const idx226=read226('index.html');
  if(!idx226.includes('data-lang="fr"')) throw new Error('live226: fr selector button missing on index');
  const mod226=read226('page-i18n226.js');
  if(!mod226.includes('live226-page-i18n')) throw new Error('live226 page i18n module missing');
  if(!mod226.includes('Мохаммед Фади Аль-Хаффар')||!mod226.includes('Publier une vidéo')) throw new Error('live226: fixed name/video translations missing');
  if(!mod226.includes('[data-quran]')) throw new Error('live226: Quran exclusion missing');
  const inst226=read226('install.js');
  if(!inst226.includes('page-i18n226.js?v=20261228live275')) throw new Error('live226: module injection missing');
  if(!inst226.includes('swPurge20261228live275')) throw new Error('live226 purge marker missing');
  if(!read226('sw.js').includes('manhaj-v305-live275')) throw new Error('live226 cache version missing');
  if(!read226('fr.html').includes('lang=fr')) throw new Error('live226 fr.html landing missing');
  for(const f226 of ['sahati.html','member.html','arena.html']){
    const s226=read226(f226);
    if(f226!=='sahati.html'&&!s226.includes('page-i18n226.js')) throw new Error('live226 module not loaded in '+f226);
  }
}
/* live264-domain-share */
{
  const fs264=require('fs'),path264=require('path');
  const walk264=d=>fs264.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk264(path264.join(d,e.name)):[path264.join(d,e.name)]);
  let bad264=0,dom264=0;
  for(const f of walk264('public')){let s;try{s=fs264.readFileSync(f,'utf8')}catch(e){continue}
    if(s.includes('github'+'.io'))bad264++;
    if(s.includes('https://mohammed-fadi-alhaffar.com'))dom264++;}
  if(bad264)throw new Error('live264: old domain remains in '+bad264+' public files');
  if(dom264<300)throw new Error('live264: domain links too few '+dom264);
  if(!fs264.readFileSync('public/share-fix.js','utf8').includes('var BASE = "https://mohammed-fadi-alhaffar.com/"'))throw new Error('live264 share BASE');
  if(!fs264.readFileSync('public/sw.js','utf8').includes('manhaj-v305-live275'))throw new Error('live264 cache');
  console.log('live264 ok domainFiles='+dom264);
}
