/* Member post/video sharing for everyone — المنهج الكوني القرآني.
   Facebook uses the static OG share page. YouTube/TikTok have no public
   web share intent for uploading someone else's video, so those buttons
   share/download the file with a clean title and open the upload page;
   on phones the system share sheet can hand the file to those apps. */
(function(){
'use strict';
var BRAND='المنهج الكوني القرآني';
function badTitle(s){s=String(s||'').replace(/\.(mp4|mov|webm|m4v)$/i,'').trim();return !s||/^(vid|img|mov|video|clip|recording)[-_ ]?\d+/i.test(s)||/^[\d\s\-_.]+$/.test(s);}
function cleanTitle(s){s=String(s||'').replace(/\.(mp4|mov|webm|m4v)$/i,'').replace(/[_-]+/g,' ').trim();if(badTitle(s))s='منشور من '+BRAND;return s.indexOf(BRAND)>-1?s:s+' | '+BRAND;}
function toast(msg){var t=document.createElement('div');t.textContent=msg;t.setAttribute('role','status');t.style.cssText='position:fixed;inset-inline:16px;bottom:18px;z-index:99999;background:#123524;color:#fff;padding:12px 16px;border-radius:14px;text-align:center;font:600 15px system-ui;box-shadow:0 8px 30px #0005';document.body.appendChild(t);setTimeout(function(){t.remove();},4200);}
function copy(text,msg){function done(){toast(msg||'تم نسخ العنوان والرابط');}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback();});}else fallback();function fallback(){var a=document.createElement('textarea');a.value=text;document.body.appendChild(a);a.select();try{document.execCommand('copy');}catch(e){}a.remove();done();}}
function slugFrom(url){try{return new URL(url,location.href).searchParams.get('member')||'';}catch(e){return '';}}
function shareUrlFor(card){var y=ytId(card);if(y)return location.origin+'/share/video-'+y+'.html';
  var slug=slugFrom(location.href),id=card.id||'';
  if(!slug||!id){var a=card.querySelector('a[href*="member.html"]');if(a){slug=slugFrom(a.href);var h=(a.href.split('#')[1]||'');if(h)id=h;}}
  if(slug&&id)return location.origin+'/share/member-'+encodeURIComponent(slug)+'-'+encodeURIComponent(id)+'.html';
  return location.href.split('#')[0]+(id?'#'+id:'');
}
function titleFor(card){var h=card.querySelector('h1,h2,h3,h4,[class*="title"]');return cleanTitle(h?h.textContent:document.title);}
function videoSrc(card){var v=card.querySelector('video');if(v)return v.currentSrc||v.src||(v.querySelector('source')||{}).src||'';return '';}
function ytId(card){var f=card.querySelector('iframe[src*="youtube"],a[href*="youtube"],a[href*="youtu.be"],img[src*="ytimg.com/vi/"]');var m=f&&String(f.src||f.href).match(/(?:embed\/|vi\/|watch\?v=|youtu\.be\/)([\w-]{6,})/);return m?m[1]:'';}
function fileName(title,src){var ext=(String(src).match(/\.(mp4|mov|webm|m4v)(\?|#|$)/i)||[])[1]||'mp4';return title.replace(/[\\/:*?"<>|]+/g,' ').slice(0,90).trim()+'.'+ext.toLowerCase();}
function downloadVideo(card,title){var src=videoSrc(card);if(!src)return false;var a=document.createElement('a');a.href=src;a.download=fileName(title,src);document.body.appendChild(a);a.click();a.remove();return true;}
async function shareFile(card,title,url){
  var src=videoSrc(card);if(!src||!navigator.share)return false;
  try{var r=await fetch(src);var b=await r.blob();var f=new File([b],fileName(title,src),{type:b.type||'video/mp4'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:title,text:title+'\n'+url});return true;}}catch(e){if(e&&e.name==='AbortError')return true;}
  return false;
}
function btn(label,title,fn){var b=document.createElement('button');b.type='button';b.textContent=label;b.title=title;b.style.cssText='border:1px solid #c9a227;background:#fff8ec;color:#123524;border-radius:999px;padding:8px 13px;font:700 14px system-ui;cursor:pointer';b.addEventListener('click',fn);return b;}
function addBar(card){
  if(!card||card.querySelector(':scope > .member-share-bar'))return;
  if(!(card.querySelector('video,iframe,img,h1,h2,h3,h4')||(card.textContent||'').trim().length>30))return;
  var bar=document.createElement('div');bar.className='member-share-bar';bar.dir='rtl';
  bar.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px 0;padding:10px;border-top:1px solid #e7d9b8';
  var label=document.createElement('strong');label.textContent='مشاركة تحت '+BRAND+':';label.style.cssText='font:700 14px system-ui;color:#123524';bar.appendChild(label);
  bar.appendChild(btn('فيسبوك','مشاركة صفحة المنشور بعنوانه وصورته على فيسبوك',function(){var u=shareUrlFor(card);window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u),'_blank','noopener,width=680,height=640');}));
  bar.appendChild(btn('مشاركة','مشاركة بالعنوان والرابط، وملف الفيديو إن أتاحه الجهاز',async function(){var title=titleFor(card),url=shareUrlFor(card);if(await shareFile(card,title,url))return;if(navigator.share){try{await navigator.share({title:title,text:title,url:url});return;}catch(e){if(e&&e.name==='AbortError')return;}}copy(title+'\n'+url);}));
  bar.appendChild(btn('يوتيوب','فتح الفيديو على يوتيوب أو تنزيله بعنوان نظيف لرفعه',async function(){var title=titleFor(card),url=shareUrlFor(card),id=ytId(card);copy(title+'\n'+url,'تم نسخ العنوان والرابط');if(id){window.open('https://www.youtube.com/watch?v='+id,'_blank','noopener');return;}if(await shareFile(card,title,url))return;downloadVideo(card,title);window.open('https://www.youtube.com/upload','_blank','noopener');toast('نُزّل الفيديو بعنوان نظيف — ارفعه في يوتيوب والصق العنوان المنسوخ');}));
  bar.appendChild(btn('تيك توك','مشاركة ملف الفيديو أو تنزيله بعنوان نظيف لرفعه إلى تيك توك',async function(){var title=titleFor(card),url=shareUrlFor(card);copy(title+'\n'+url,'تم نسخ العنوان والرابط');if(await shareFile(card,title,url))return;if(downloadVideo(card,title))toast('نُزّل الفيديو بعنوان نظيف — ارفعه في تيك توك والصق العنوان المنسوخ');else toast('هذا فيديو يوتيوب مضمّن: انسخ العنوان والرابط، ويلزم ملف الفيديو الأصلي للرفع إلى تيك توك');window.open('https://www.tiktok.com/upload','_blank','noopener');}));
  bar.appendChild(btn('نسخ الرابط','نسخ العنوان ورابط المشاركة',function(){copy(titleFor(card)+'\n'+shareUrlFor(card));}));
  card.appendChild(bar);
}
function fixVideos(root){
  root.querySelectorAll('video').forEach(function(v){
    v.setAttribute('playsinline','');if(!v.getAttribute('preload'))v.setAttribute('preload','metadata');
    v.style.background='transparent';v.style.objectFit=v.style.objectFit||'contain';
    if(!v.poster){var card=v.closest('[id^="post-"],article,section,div');var img=card&&card.querySelector('img');v.poster=(img&&(img.currentSrc||img.src))||'/images/og-image.jpg';}
  });
}
function fixTitleInputs(root){
  root.querySelectorAll('input[type="text"],input:not([type])').forEach(function(i){
    if(badTitle(i.value)&&/^(vid|img|mov|video|clip|recording)/i.test(i.value.trim())){i.value='';i.placeholder='اكتب عنوانًا واضحًا — '+BRAND;}
  });
}
function scan(){if(!document.getElementById('member-share-style')){var st=document.createElement('style');st.id='member-share-style';st.textContent='.post-img,.post-media,.video-wrap,video{background:#fff8ec!important}';document.head.appendChild(st);}
  fixVideos(document);fixTitleInputs(document);
  var cards=document.querySelectorAll('[id^="post-"],article.post,article[class*="post"],.post-card,.member-post,.grid > .post,.grid > article,main article');
  cards.forEach(addBar);
}
var timer;function queue(){clearTimeout(timer);timer=setTimeout(scan,250);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true});
})();
