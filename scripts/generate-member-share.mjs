// Member post/video share pages: one static OG page per members-feed post.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(ROOT, 'public');
const SITE = 'https://mohammed-fadi-alhaffar.com';
const BRAND = 'المنهج الكوني القرآني';
const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const abs = p => /^https?:\/\//.test(p) ? p : SITE + (String(p).startsWith('/') ? p : '/' + p);
const cleanTitle = (t, author) => {
  let s = String(t || '').replace(/\.(mp4|mov|webm|m4v|jpg|jpeg|png)$/i,'').replace(/[_-]+/g,' ').trim();
  if (!s || /^(vid|img|mov|video|clip|recording)\s*\d+/i.test(s) || /^[\d\s.,:;()\[\]]+$/.test(s))
    s = 'منشور من ' + BRAND + (author ? ' — ' + author : '');
  return s.includes(BRAND) ? s : s + ' | ' + BRAND;
};
const feed = JSON.parse(readFileSync(join(PUBLIC,'members-feed.json'),'utf8'));
const dir = join(PUBLIC,'share'); mkdirSync(dir,{recursive:true});
let count = 0, videos = 0;
for (const p of feed.posts || []) {
  const m = String(p.link || '').match(/member\.html\?member=([^&#]+)(?:#([^?&#]+))?/);
  if (p.status && p.status !== 'approved') continue;
  const slug = p.memberSlug || (m ? decodeURIComponent(m[1]) : 'member');
  const pid = String(p.id || (m ? m[2] : '') || '');
  if (!slug || !pid) continue;
  const title = cleanTitle(p.title, p.name || p.author);
  const desc = String(p.excerpt || p.description || title).slice(0,300);
  const image = abs(p.videoPoster || p.poster || p.image || '/images/og-image.jpg');
  const target = /^(member|maqalat|qasaid)\.html/.test(p.link||'') ? '/' + p.link : '/member.html?member=' + encodeURIComponent(slug);
  const shareUrl = SITE + '/share/member-' + slug + '-' + pid + '.html';
  let video = String(p.video || p.videoUrl || '');
  const yt = String(p.youtube || video || p.link || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) video = 'https://www.youtube.com/embed/' + yt[1];
  else if (/^(data:|blob:)/.test(video)) video = '';
  else if (video) video = abs(video);
  const isYt = video.includes('youtube.com/embed/');
  if (video) videos++;
  const videoTags = video ? [
    '<meta property="og:type" content="video.other">',
    '<meta property="og:video" content="'+esc(video)+'">',
    '<meta property="og:video:secure_url" content="'+esc(video)+'">',
    '<meta property="og:video:type" content="'+(isYt?'text/html':'video/mp4')+'">',
    '<meta property="og:video:width" content="1280"><meta property="og:video:height" content="720">',
    '<meta name="twitter:card" content="player">',
    '<meta name="twitter:player" content="'+esc(video)+'">',
    '<meta name="twitter:player:width" content="1280"><meta name="twitter:player:height" content="720">'
  ].join('\n') : '<meta property="og:type" content="article">\n<meta name="twitter:card" content="summary_large_image">';
  const html = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'
    + '<title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'">'
    + '<link rel="canonical" href="'+esc(shareUrl)+'">'
    + '<meta property="og:site_name" content="'+BRAND+'">'
    + '<meta property="og:title" content="'+esc(title)+'">'
    + '<meta property="og:description" content="'+esc(desc)+'">'
    + '<meta property="og:url" content="'+esc(shareUrl)+'">'
    + '<meta property="og:image" content="'+esc(image)+'">'
    + '<meta property="og:image:alt" content="'+esc(title)+'">'
    + '<meta name="twitter:title" content="'+esc(title)+'">'
    + '<meta name="twitter:description" content="'+esc(desc)+'">'
    + '<meta name="twitter:image" content="'+esc(image)+'">'
    + videoTags
    + '<meta http-equiv="refresh" content="0;url='+esc(target)+'">'
    + '<script>location.replace('+JSON.stringify(target)+')</script></head>'
    + '<body style="font-family:system-ui;text-align:center;padding:2rem;background:#fff8ec">'
    + '<img src="'+esc(image)+'" alt="'+esc(title)+'" style="max-width:min(92vw,720px);border-radius:16px">'
    + '<h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p>'
    + '<p><a href="'+esc(target)+'">فتح المنشور في '+BRAND+'</a></p></body></html>\n';
  writeFileSync(join(dir,'member-'+slug+'-'+pid+'.html'), html);
  count++;
}
console.log('member share pages:', count, 'with og:video:', videos);
