/* live227-article-editor: محرر كتابة المقال — نوع الخط وحجمه وتعريضه
   وإمالته وتلوين الكلمة المحددة وحرف واحد منها، بألوان الميزان
   (أحمر/أخضر/أسود/ذهبي). التنسيق يُحفظ HTML منقّى بقائمة بيضاء صارمة
   (خط/حجم/عريض/مائل/لون فقط، بلا سكربتات ولا روابط) وينتشر مع المقال. */
(function(){
"use strict";
if(window.__editor227)return;
var COLORS={"#d32f2f":"أحمر","#1e7d32":"أخضر","#111111":"أسود","#b8860b":"ذهبي","#1565c0":"أزرق","#6a1b9a":"بنفسجي"};
var RGB2HEX={"rgb(211, 47, 47)":"#d32f2f","rgb(30, 125, 50)":"#1e7d32","rgb(17, 17, 17)":"#111111","rgb(184, 134, 11)":"#b8860b","rgb(21, 101, 192)":"#1565c0","rgb(106, 27, 154)":"#6a1b9a"};
var FONTS=[
 ["خط الموقع",""],
 ["أميري","Amiri,'Traditional Arabic',serif"],
 ["نسخي","'Noto Naskh Arabic','Traditional Arabic',serif"],
 ["كوفي","'Noto Kufi Arabic','Segoe UI',sans-serif"],
 ["بسيط","Tahoma,Arial,sans-serif"]
];
var FONTSET={};FONTS.forEach(function(f){if(f[1])FONTSET[f[1].toLowerCase()]=f[1];});
var SIZES=[0.8,0.9,1,1.15,1.3,1.5,1.8,2.1];
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function normColor(v){
  v=String(v||"").trim().toLowerCase();
  if(COLORS[v])return v;
  if(RGB2HEX[v])return RGB2HEX[v];
  var m=v.match(/^#([0-9a-f]{3})$/);if(m){var h="#"+m[1].split("").map(function(c){return c+c;}).join("");if(COLORS[h])return h;}
  return "";
}
function cleanStyle(el){
  var out=[],st=el.style||{};
  var c=normColor(st.color);if(c)out.push("color:"+c);
  var fs=String(st.fontSize||"").trim().toLowerCase();
  var fm=fs.match(/^([0-9.]+)em$/);
  if(fm&&SIZES.indexOf(parseFloat(fm[1]))>=0)out.push("font-size:"+parseFloat(fm[1])+"em");
  var ff=String(st.fontFamily||"").trim().toLowerCase().replace(/["']/g,"").replace(/\s*,\s*/g,",");
  Object.keys(FONTSET).forEach(function(k){if(ff===k.replace(/["']/g,"").replace(/\s*,\s*/g,","))out.push("font-family:"+FONTSET[k]);});
  if(/^(bold|[6-9]00)$/.test(String(st.fontWeight||"").trim()))out.push("font-weight:700");
  if(String(st.fontStyle||"").trim()==="italic")out.push("font-style:italic");
  return out.join(";");
}
function walk(node){
  var out="";
  node.childNodes.forEach(function(n){
    if(n.nodeType===3){out+=esc(n.nodeValue);return;}
    if(n.nodeType!==1)return;
    var tag=n.tagName.toLowerCase();
    if(tag==="script"||tag==="style"||tag==="iframe"||tag==="img"||tag==="video"||tag==="object"||tag==="embed"||tag==="form"||tag==="input"||tag==="button")return;
    if(tag==="br"){out+="<br>";return;}
    var inner=walk(n);
    if(tag==="b"||tag==="strong"){out+=inner?"<b>"+inner+"</b>":"";return;}
    if(tag==="i"||tag==="em"){out+=inner?"<i>"+inner+"</i>":"";return;}
    if(tag==="div"||tag==="p"){out+=inner+"<br>";return;}
    if(tag==="span"||tag==="font"){
      var sty=cleanStyle(n);
      if(tag==="font"){var fc=normColor(n.getAttribute("color"));if(fc&&sty.indexOf("color:")<0)sty=(sty?sty+";":"")+"color:"+fc;}
      out+=sty&&inner?'<span style="'+sty+'">'+inner+"</span>":inner;return;
    }
    out+=inner; /* أي وسم آخر (روابط وغيرها): النص فقط، بلا رابط مخفي */
  });
  return out;
}
function sanitize(html){
  if(!html)return "";
  var t=document.createElement("template");
  t.innerHTML=String(html).slice(0,30000);
  var out=walk(t.content).replace(/(<br>\s*)+$/,"").trim();
  return out.slice(0,12000);
}
function plainOf(html){
  var t=document.createElement("template");
  t.innerHTML=sanitize(html).replace(/<br>/g,"\n");
  return (t.content.textContent||"").trim();
}
function hasFormat(html){return /<(b|i|span)[ >]/.test(sanitize(html));}

/* ---------- واجهة المحرر فوق مؤلفات المقال/المنشور ---------- */
var css=".editor227{width:100%;box-sizing:border-box;border:2px solid #d9b45b;border-radius:14px;padding:.9rem;font:inherit;font-size:1.25rem;line-height:1.9;min-height:130px;background:#fff;color:#111;text-align:right;white-space:pre-wrap;overflow-wrap:break-word;outline:none}"
+".editor227:empty:before{content:attr(data-ph);color:#888}"
+".toolbar227{display:flex;flex-wrap:wrap;gap:.45rem;margin:.2rem 0 .55rem;align-items:stretch}"
+".toolbar227 button,.toolbar227 select{font:inherit;font-weight:900;cursor:pointer;border:2px solid #d9b45b;background:#fff8e6;color:#17301f;border-radius:12px;min-height:52px;padding:.45rem .8rem;font-size:1.05rem}"
+".toolbar227 select{flex:1 1 130px}"
+".toolbar227 .color227{background:#fff;min-width:74px}"
+".hint227{font-size:.95rem;line-height:1.7;color:#5a4a12;margin:.1rem 0 .5rem;text-align:right}"
+"html.dark .hint227{color:#e8d9a0}";
function injectCss(){if(document.getElementById("editor227-css"))return;var s=document.createElement("style");s.id="editor227-css";s.textContent=css;document.head.appendChild(s);}

function enhance(ta){
  if(!ta||ta.dataset.editor227)return;ta.dataset.editor227="1";injectCss();
  var bar=document.createElement("div");bar.className="toolbar227";bar.setAttribute("role","toolbar");
  var fontSel=document.createElement("select");fontSel.setAttribute("aria-label","نوع الخط");
  FONTS.forEach(function(f){var o=document.createElement("option");o.value=f[1];o.textContent=f[0];if(f[1])o.style.fontFamily=f[1];fontSel.appendChild(o);});
  bar.appendChild(fontSel);
  function btn(label,fn,cls,style){
    var b=document.createElement("button");b.type="button";b.textContent=label;
    if(cls)b.className=cls;if(style)b.style.cssText=style;
    b.addEventListener("mousedown",function(e){e.preventDefault();});
    b.addEventListener("click",function(e){e.preventDefault();fn();});
    bar.appendChild(b);return b;
  }
  var ed=document.createElement("div");
  ed.className="editor227 post-text";ed.contentEditable="true";ed.dir="auto";
  ed.setAttribute("data-ph",ta.getAttribute("placeholder")||"اكتب هنا…");
  ed.setAttribute("aria-label",ta.getAttribute("aria-label")||"اكتب هنا");
  var hint=document.createElement("p");hint.className="hint227";
  hint.textContent="حدّد كلمة لتلوينها، أو ضع المؤشر بعد حرف واحد واضغط اللون فيتلوّن الحرف وحده.";
  function sync(){ta.value=ed.innerText.replace(/\n{3,}/g,"\n\n").trim();}
  ed.addEventListener("input",sync);
  ed.addEventListener("paste",function(e){
    e.preventDefault();
    var txt=(e.clipboardData||window.clipboardData).getData("text/plain");
    document.execCommand("insertText",false,txt);sync();
  });
  function selRange(){
    var sel=window.getSelection();
    if(!sel.rangeCount)return null;
    var r=sel.getRangeAt(0);
    if(!ed.contains(r.commonAncestorContainer))return null;
    return r;
  }
  function flashHint(){hint.style.fontWeight="900";setTimeout(function(){hint.style.fontWeight="";},1600);ed.focus();}
  function wrap(makeEl,wholeIfCollapsed){
    var r=selRange();if(!r){flashHint();return;}
    if(r.collapsed){
      if(wholeIfCollapsed){
        if(!ed.textContent.trim()){flashHint();return;}
        r=document.createRange();r.selectNodeContents(ed);
      }else{
        /* حرف واحد: الحرف قبل المؤشر مباشرة */
        var node=r.startContainer,off=r.startOffset;
        if(node.nodeType!==3||off===0){flashHint();return;}
        r=document.createRange();r.setStart(node,off-1);r.setEnd(node,off);
      }
    }
    var el=makeEl();if(!el)return;
    try{el.appendChild(r.extractContents());}catch(e){return;}
    r.insertNode(el);
    var sel=window.getSelection();sel.removeAllRanges();
    var nr=document.createRange();nr.selectNodeContents(el);sel.addRange(nr);
    sync();
  }
  function spanWith(style){return function(){var s=document.createElement("span");s.setAttribute("style",style);return s;};}
  function curSize(){
    var r=selRange();if(!r)return 1;
    var n=r.startContainer;if(n.nodeType===3)n=n.parentElement;
    while(n&&n!==ed){var m=/font-size:\s*([0-9.]+)em/.exec(n.getAttribute&&n.getAttribute("style")||"");if(m)return parseFloat(m[1]);n=n.parentElement;}
    return 1;
  }
  function stepSize(dir){
    var cur=curSize(),i=SIZES.indexOf(cur);if(i<0)i=2;
    var next=SIZES[Math.max(0,Math.min(SIZES.length-1,i+dir))];
    wrap(spanWith("font-size:"+next+"em"),true);
  }
  btn("أكبر ＋",function(){stepSize(1);});
  btn("أصغر －",function(){stepSize(-1);});
  btn("عريض",function(){wrap(function(){return document.createElement("b");},false);},"","font-weight:900");
  btn("مائل",function(){wrap(function(){return document.createElement("i");},false);},"","font-style:italic");
  Object.keys(COLORS).forEach(function(hex){
    btn(COLORS[hex],function(){wrap(spanWith("color:"+hex),false);},"color227","color:"+hex);
  });
  fontSel.addEventListener("change",function(){
    if(fontSel.value)wrap(spanWith("font-family:"+fontSel.value),true);
    fontSel.selectedIndex=0;
  });
  ta.parentNode.insertBefore(bar,ta);
  ta.parentNode.insertBefore(hint,ta);
  ta.parentNode.insertBefore(ed,ta);
  ta.style.display="none";
  ta.__ed227=ed;ta.__sync227=sync;
  if(ta.value)ed.textContent=ta.value;
}
function scan(){
  ["live201-body","article-body200","composer-text"].forEach(function(id){
    var ta=document.getElementById(id);if(ta)enhance(ta);
  });
}
window.__editor227={
  sanitize:sanitize,plain:plainOf,hasFormat:hasFormat,scan:scan,
  getHtml:function(ta){if(!ta||!ta.__ed227)return "";ta.__sync227();var h=sanitize(ta.__ed227.innerHTML);return hasFormat(h)?h:"";},
  setHtml:function(ta,html,plain){if(!ta)return;enhance(ta);if(!ta.__ed227)return;
    ta.__ed227.innerHTML=html?sanitize(html):esc(plain||"").replace(/\n/g,"<br>");ta.__sync227();},
  clear:function(ta){if(ta&&ta.__ed227){ta.__ed227.innerHTML="";ta.__sync227();}}
};
scan();setInterval(scan,700);
})();
