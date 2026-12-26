// share125: Facebook must build the card of the post itself, not maqalat.html.
const fs = require('fs');
const assert = require('assert');
for (const n of [2, 3, 100, 286]) {
  const card = fs.readFileSync(`public/share/post-${n}.html`, 'utf8');
  const own = `https://mohammed-fadi-alhaffar.github.io/quranic-roots-research-site/share/post-${n}.html?v=20261224`;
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
