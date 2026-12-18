# بناء صفحة «مقالات محمد فادي الحفار» من مدونة بلوجر — من الصفر، بلا أي كود منسوخ.
# يقرأ data/blog-posts.json (مقالات كاملة من تغذية بلوجر) ويولّد public/maqalat.html.
# الاستعمال:
#   python3 scripts/build-maqalat.py
# لا يخترع أي محتوى: كل كلمة في الصفحة من التغذية المجلوبة.
import html
import json
import re
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "blog-posts.json"
TRANSLATIONS = ROOT / "data" / "article-translations.json"
OUT = ROOT / "public" / "maqalat.html"
PENCIL_SVG = (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>'
)

ALLOWED_TAGS = {
    "a", "b", "strong", "i", "em", "u", "s", "strike", "sub", "sup",
    "p", "div", "span", "br", "font",
    "h1", "h2", "h3", "h4", "h5", "h6",
    "ul", "ol", "li", "blockquote",
    "table", "thead", "tbody", "tr", "th", "td",
    "img",
}
VOID_TAGS = {"br", "img"}
ALLOWED_ATTRS = {
    "a": {"href", "name", "title", "target", "rel"},
    "img": {"src", "alt", "title", "width", "height", "border", "referrerpolicy", "loading"},
    "font": {"color", "face", "size"},
    "td": {"colspan", "rowspan", "align", "valign"},
    "th": {"colspan", "rowspan", "align", "valign"},
    "table": {"border", "cellpadding", "cellspacing", "align", "width"},
    "div": {"dir", "style", "align"},
    "p": {"dir", "style", "align"},
    "span": {"dir", "style"},
    "blockquote": {"dir"},
}
# سمات تُقبل على أي وسم مسموح به (تنسيق نص المدونة الأصلي).
GLOBAL_ATTRS = {"dir", "style"}
STRIP_TAGS = {"script", "iframe", "object", "embed", "form", "style", "link", "meta", "noscript"}


def safe_url(value):
    v = (value or "").strip()
    if v.startswith(("http://", "https://", "#", "/", "mailto:")):
        return v
    if v.startswith("images/") and ".." not in v:
        return v
    return ""


class Sanitiser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.out = []
        self.skip_depth = 0

    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        if tag in STRIP_TAGS:
            self.skip_depth += 1
            return
        if self.skip_depth:
            return
        if tag not in ALLOWED_TAGS:
            return
        kept = {}
        allowed = set(ALLOWED_ATTRS.get(tag, set())) | GLOBAL_ATTRS
        for name, value in attrs:
            name = name.lower()
            if name.startswith("on"):
                continue
            if name not in allowed:
                continue
            if name in ("href", "src"):
                value = safe_url(value)
                if not value:
                    continue
            kept[name] = value
        if tag == "img":
            kept["loading"] = "lazy"
            kept["decoding"] = "async"
            kept.setdefault("alt", "")
        attr_text = "".join(
            f' {k}="{html.escape(v, quote=True)}"' for k, v in kept.items()
        )
        self.out.append(f"<{tag}{attr_text}>")

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag in STRIP_TAGS:
            self.skip_depth = max(0, self.skip_depth - 1)
            return
        if self.skip_depth:
            return
        if tag in ALLOWED_TAGS and tag not in VOID_TAGS:
            self.out.append(f"</{tag}>")

    def handle_data(self, data):
        if self.skip_depth:
            return
        self.out.append(data)

    def handle_entityref(self, name):
        if not self.skip_depth:
            self.out.append(f"&{name};")

    def handle_charref(self, name):
        if not self.skip_depth:
            self.out.append(f"&#{name};")


def sanitise(content):
    parser = Sanitiser()
    parser.feed(content or "")
    parser.close()
    return "".join(parser.out)


# ترقيم الموقع التسلسلي (1..284) بألفاظ عربية ترتيبية للمذكر (المنشور).
# أرقام المدونة الأصلية (2..284 مع تكرار 172) لا تظهر للزائر بعد الآن؛
# تبقى في data/blog-posts.json كما هي، والمراسي post-N ثابتة لا تتغير.
_ORDINALS_1_9 = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس",
                 "السادس", "السابع", "الثامن", "التاسع"]
_ORDINALS_TENS = {20: "العشرون", 30: "الثلاثون", 40: "الأربعون",
                  50: "الخمسون", 60: "الستون", 70: "السبعون",
                  80: "الثمانون", 90: "التسعون"}


def _ordinal_under_100(n):
    if n < 10:
        return _ORDINALS_1_9[n - 1]
    if n == 10:
        return "العاشر"
    if n < 20:
        unit = "الحادي" if n == 11 else _ORDINALS_1_9[n - 11]
        return f"{unit} عشر"
    tens, unit = divmod(n, 10)
    if unit == 0:
        return _ORDINALS_TENS[n]
    unit_word = "الحادي" if unit == 1 else _ORDINALS_1_9[unit - 1]
    return f"{unit_word} و{_ORDINALS_TENS[tens * 10]}"


def arabic_ordinal(n):
    """اللفظ الترتيبي العربي للمذكر: 1 الأول، 21 الحادي والعشرون،
    101 الحادي والمئة، 284 الرابع والثمانون والمئتان."""
    if n < 100:
        return _ordinal_under_100(n)
    hundreds, rest = divmod(n, 100)
    hundred_word = "المئة" if hundreds == 1 else "المئتان"
    if rest == 0:
        return hundred_word
    # الواحد في المركّب «الحادي» لا «الأول»: الحادي والمئة.
    rest_word = "الحادي" if rest == 1 else _ordinal_under_100(rest)
    return f"{rest_word} و{hundred_word}"


def clean_title(title):
    """عنوان نظيف للعرض: بلا :::: وبلا «المنشور "N"» المكررة وبلا قوسين
    يحيطان بالعنوان كله. النص الأصلي في blog-posts.json لا يُمسّ."""
    t = re.sub(r"\s+", " ", title or "").strip()
    t = re.sub(r"^:{2,}\s*", "", t)
    t = re.sub(r"\s*:{2,}$", "", t)
    # بادئة الترقيم الأصلي بصيغها المختلفة (ومعها أخطاء إملائية في المدونة).
    t = re.sub(
        r"^(?:المنشور|المتشور|النشور|المنشو|منشور)\s*ا?\s*\"?\d+\"?\s*",
        "", t)
    t = t.strip()
    if t.startswith("("):
        # قوس يفتح العنوان: نأخذ ما بداخله، وما بعده (؟ أو . أو «مكرر»...)
        # يلتصق به أو يتبعه بمسافة إن كان كلاماً.
        depth = 0
        for i, ch in enumerate(t):
            if ch == "(":
                depth += 1
            elif ch == ")":
                depth -= 1
                if depth == 0:
                    inner, suffix = t[1:i].strip(), t[i + 1:].strip()
                    if suffix and suffix[0] not in "؟?.!…":
                        return f"{inner} {suffix}"
                    return inner + suffix
    # عنوان محاط كله بعلامتي اقتباس (مثل المنشور 283).
    if len(t) >= 2 and t.startswith('"') and t.endswith('"'):
        t = t[1:-1].strip()
    return t or re.sub(r"\s+", " ", title or "").strip()


def main():
    posts = json.loads(DATA.read_text(encoding="utf-8"))
    # ترجمات المقالات (EN/IT) بمفتاح المرساة post-N؛ تُضمَّن المترجمة فقط.
    translations = {}
    if TRANSLATIONS.exists():
        translations = json.loads(TRANSLATIONS.read_text(encoding="utf-8"))
    posts.sort(key=lambda p: p["published"])
    # طلب الباحث 2026-12-14: تبديل موضعي «النفس والتنافس» و«النفس ام النفش»
    # حتى يأتي موضوع النفس قبل موضوع النفش، رغم ترتيب تاريخي النشر.
    # التبديل بالعنوان لا برقم ثابت، وترجماتهما مبدّلة بالمفاتيح نفسها
    # (post-160 للنفس والتنافس، post-278 للنفس ام النفش).
    _nafs = next(i for i, p in enumerate(posts)
                 if "النفس و التنافس" in p["title"])
    _nafash = next(i for i, p in enumerate(posts)
                   if "النفس ام النفش" in p["title"])
    posts[_nafs], posts[_nafash] = posts[_nafash], posts[_nafs]
    items = []
    for i, post in enumerate(posts, start=1):
        date = post["published"][:10]
        title = clean_title(post["title"])
        items.append({
            "idx": i,
            "title": title,
            # الترقيم التسلسلي للموقع: «1. المنشور الأول: ...»
            # البادئة بلون النص (أبيض في الداكن) واسم المنشور بالأخضر،
            # حتى لا تندمج الجملة على القارئ (طلب الباحث 2026-12-13).
            "prefix": f"{i}. المنشور {arabic_ordinal(i)}:",
            "label": f"{i}. المنشور {arabic_ordinal(i)}: {title}",
            "date": date,
            "display_date": f"{date[8:10]}-{date[5:7]}-{date[0:4]}",
            "url": post["url"],
            "content": sanitise(post["content"]),
        })

    toc_rows = []
    article_cards = []
    for it in items:
        search_text = html.escape(
            f"{it['title']} {it['label']}", quote=True)
        label_html = (
            f'<span class="post-prefix">{html.escape(it["prefix"])}</span> '
            f'<span class="post-name">{html.escape(it["title"])}</span>')
        toc_rows.append(
            f'<li data-anchor="post-{it["idx"]}" data-search="{search_text}">'
            f'<a href="#post-{it["idx"]}">{label_html}</a> '
            f'<span class="muted">({it["display_date"]})</span></li>'
        )
        article_cards.append(
            f'<details class="card article" id="post-{it["idx"]}" data-search="{search_text}">\n'
            f'<summary><span class="article-title">{label_html}</span> '
            f'<span class="muted">({it["display_date"]})</span></summary>\n'
            # جسم المقال داخل <template>: لا يُرسم ولا تُحمَّل صوره حتى يُفتح المقال،
            # فيخفّ تحميل الصفحة على الهاتف. يُنقل إلى .article-body عند الفتح.
            f'<div class="article-body"></div>\n'
            f'<template class="article-template">\n{it["content"]}\n</template>\n'
            # الترجمة (إن وجدت): جسم مترجم منفصل عن العربي، مع زر النص الأصلي.
            # غير المترجم: ملاحظة صغيرة تظهر في العرض الإنجليزي/الإيطالي فقط.
            + (f'<div class="article-translated-body" hidden></div>\n'
               f'<button type="button" class="article-original-toggle" hidden>النص العربي الأصلي</button>\n'
               if f"post-{it['idx']}" in translations else
               f'<p class="article-coming-soon muted" hidden></p>\n')
            # قلم التصحيح: لا يراه إلا الباحث في جهازه بعد فتح الرابط الخاص.
            + f'<button type="button" class="edit-pencil" '
            f'data-edit-title="{html.escape(it["label"], quote=True)}" '
            f'data-edit-kind="مقال" data-edit-anchor="post-{it["idx"]}" '
            f'aria-label="تصحيح {html.escape(it["label"], quote=True)}">'
            f'{PENCIL_SVG}<span>تصحيح</span></button>\n'
            f'</details>'
        )

    first_date = items[0]["date"]
    last_date = items[-1]["date"]
    total = len(items)

    article_i18n_json = json.dumps(
        {k: v for k, v in translations.items()
         if any(it["idx"] == int(k.split("-")[1]) for it in items)},
        ensure_ascii=False).replace("</script", "<\\/script")
    page = f"""<!DOCTYPE html>
<html lang="ar" dir="rtl" translate="no" data-i18n-title="maqalat_page_title">
<head>
<meta charset="utf-8"><meta name="google" content="notranslate">
<script>try{{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.classList.add("dark");else if(t==="light")document.documentElement.classList.add("light")}}catch(e){{}}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مقالات محمد فادي الحفار — المنهج الكوني القرآني | الباحث محمد فادي الحفار</title>
<meta name="description" content="جميع مقالات الباحث محمد فادي الحفار في المنهج الكوني القرآني، منقولة كاملة من مدونته: {total} مقالاً من {first_date} إلى {last_date}.">
<meta property="og:title" content="مقالات محمد فادي الحفار — المنهج الكوني القرآني">
<meta property="og:description" content="جميع مقالات الباحث محمد فادي الحفار في المنهج الكوني القرآني، منقولة كاملة من مدونته: {total} مقالاً.">
<meta property="og:type" content="website">
<link rel="canonical" href="https://mohammed-fadi-alhaffar.github.io/quranic-roots-research-site/maqalat.html">
<meta property="og:url" content="https://mohammed-fadi-alhaffar.github.io/quranic-roots-research-site/maqalat.html">
<link rel="stylesheet" href="styles.css?v=13">
<link rel="manifest" href="manifest.webmanifest?v=3">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png?v=3">
<link rel="apple-touch-icon" sizes="192x192" href="icon-192.png?v=3">
<meta name="theme-color" content="#1e6b4a">
<style>
.article {{ content-visibility: auto; contain-intrinsic-size: auto 90px; }}
.article[open] {{ contain-intrinsic-size: auto 600px; }}
.article summary {{ cursor: pointer; font-size: 1.15rem; font-weight: 700; color: var(--ink); line-height: 1.8; }}
/* بادئة «1. المنشور الأول:» بلون النص — أبيض تقريباً في الداكن وداكن واضح
   في الفاتح — واسم المنشور بالأخضر، حتى لا تندمج الجملة. */
.post-prefix {{ color: var(--ink); }}
.post-name {{ color: var(--green); }}
.article-body {{ line-height: 2; font-size: 1.1rem; overflow-wrap: break-word; color: var(--ink); }}
.article-body * {{ color: inherit !important; background-color: transparent !important; }}
.article-body a {{ color: var(--green) !important; }}
.article-body img {{ max-width: 100%; height: auto; display: block; margin: 1rem auto; }}
.article-body a {{ color: var(--green); }}
.article-translated-body {{ line-height: 2; font-size: 1.1rem; overflow-wrap: break-word; color: var(--ink); white-space: pre-line; text-align: start; }}
.article-original-toggle {{ margin: .5rem 0 1rem; padding: .45rem 1rem; border: 2px solid #1e6b4a; border-radius: 10px; background: #1e6b4a; color: #fff; font-family: inherit; font-size: 1rem; font-weight: 700; cursor: pointer; }}
.article-original-toggle:hover {{ background: #14532d; border-color: #14532d; }}
.article-original-toggle:focus-visible {{ outline: 3px solid #1e6b4a; outline-offset: 2px; }}
.article-coming-soon {{ font-style: italic; }}
.toc {{ columns: 1; list-style: none; padding-inline-start: 0; }}
.toc li {{ margin: .35rem 0; line-height: 1.9; }}
.toc a {{ color: var(--ink); text-decoration: none; font-weight: 700; }}
.toc a:hover {{ text-decoration: underline; }}
#maqalat-search {{ width: 100%; padding: .7rem 1rem; font-size: 1.1rem; border: 2px solid var(--green); border-radius: 10px; font-family: inherit; }}
</style>
</head>
<body>
<header>
<div class="topbar">
<div class="brand">
<span class="brand-icon"><svg width="44" height="36" viewBox="0 0 120 84" role="img" aria-label="المصحف الشريف: كتاب مفتوح"><path d="M60 14 C48 6 28 6 12 12 L12 70 C28 64 48 64 60 72 C72 64 92 64 108 70 L108 12 C92 6 72 6 60 14 Z" fill="none" stroke="#1e6b4a" stroke-width="3"/><path d="M60 14 L60 72" fill="none" stroke="#1e6b4a" stroke-width="2.5"/><path d="M22 26 H50 M22 36 H50 M22 46 H50 M70 26 H98 M70 36 H98 M70 46 H98" fill="none" stroke="#2e7d5b" stroke-width="2"/></svg><svg class="mushaf-stand" width="34" height="11" viewBox="0 0 60 20" aria-hidden="true"><path d="M9 2 L51 14 M51 2 L9 14" fill="none" stroke="#1e6b4a" stroke-width="3.5" stroke-linecap="round"/><path d="M7 18 H53" fill="none" stroke="#14532d" stroke-width="3" stroke-linecap="round"/></svg></span>
<div class="brand-text"><div class="brand-name" data-i18n="brand_person">محمد فادي الحفار</div><div class="brand-sub"><a href="manhaj.html" style="color:inherit;text-decoration:none" data-i18n="brand_name">المنهج الكوني القرآني</a></div></div>
</div>
<span class="top-icons"><a class="top-icon" href="search.html" aria-label="البحث" title="البحث">🔍</a><details class="lang-menu"><summary class="lang-menu-btn" aria-label="اللغة / Language / Lingua / Язык / שפה"><span aria-hidden="true">🌐</span> <span class="lang-current">اللغة</span></summary><div class="lang-switch" role="group" aria-label="اللغة / Language / Lingua / Язык / שפה"><button type="button" class="lang-btn" data-lang="ar">العربية</button><button type="button" class="lang-btn" data-lang="en">English</button><button type="button" class="lang-btn" data-lang="it">Italiano</button><button type="button" class="lang-btn" data-lang="ru">Русский</button><button type="button" class="lang-btn" data-lang="he">עברית</button></div></details><button id="theme-toggle" type="button" class="top-icon" aria-label="الوضع الليلي" title="الوضع الليلي">🌙</button><label for="nav-menu-toggle" class="top-icon" aria-label="القائمة" title="القائمة">☰</label><a class="top-donate" href="donate.html" data-i18n="nav_donate">تبرع</a></span><span class="refresh-wrap"><button type="button" class="refresh-btn" aria-label="تحديث الصفحة" title="تحديث الصفحة" onclick="location.reload()">↻</button><span class="refresh-label" data-i18n="refresh_label">تحديث</span></span>
</div>
</header>
<nav><input type="checkbox" id="nav-menu-toggle" class="nav-menu-toggle"><div class="nav-links"><a href="index.html" data-i18n="nav_home">الرئيسية</a><a href="search.html" data-i18n="nav_search">البحث</a><a href="jadwal.html" data-i18n="nav_jadwal">جدول الأوامر الكونية (كن)</a><a class="active" href="maqalat.html" data-i18n="nav_articles">مقالات محمد فادي الحفار</a><a href="qasaid.html" data-i18n="nav_poems">قصائد محمد فادي الحفار</a><a href="videos.html" data-i18n="nav_videos">فيديوهات محمد فادي</a><a href="researcher.html" data-i18n="nav_researcher">حول الباحث</a><a href="about.html" data-i18n="nav_about">من نحن</a><a href="donate.html" data-i18n="nav_donate">تبرع</a><a href="stats.html" data-i18n="nav_stats">الإحصائيات</a><a href="sahati.html" data-i18n="nav_sahati">صفحتي</a><button type="button" class="install-menu-item" data-i18n="install_menu">📱 أضف الموقع إلى هاتفك</button></div></nav>
<main>
<section class="hero">
<h1 class="hero-title" data-i18n="maqalat_heading">مقالات محمد فادي الحفار</h1>
<p class="hero-subtitle" data-i18n="maqalat_subtitle">جميع مقالات الباحث محمد فادي الحفار في المنهج الكوني القرآني، منقولة كاملة من مدونته</p>
<p class="muted">{total} <span data-i18n="maqalat_count_suffix">مقالاً — من</span> {first_date} <span data-i18n="maqalat_count_to">إلى</span> {last_date} — <span data-i18n="maqalat_count_hint">اضغط على عنوان أي مقال لقراءته كاملاً</span></p>
</section>
<section class="card">
<label for="maqalat-search"><strong data-i18n="maqalat_search_label">ابحث في المقالات بالعنوان أو الرقم أو كلمة من النص:</strong></label>
<input id="maqalat-search" type="search" data-i18n-placeholder="maqalat_search_placeholder" placeholder="مثال: الإرهاب، أو 11، أو السلام…" autocomplete="off">
<p class="muted" id="maqalat-count"><span data-i18n="maqalat_showing">عرض</span> {total} <span data-i18n="maqalat_of">من</span> {total} <span data-i18n="maqalat_articles_word">مقالاً</span></p>
</section>
<section class="card">
<h2 data-i18n="maqalat_toc_heading">فهرس المقالات</h2>
<ol class="toc" id="maqalat-toc">
{chr(10).join(toc_rows)}
</ol>
</section>
{chr(10).join(article_cards)}
</main>
<footer data-i18n-html="maqalat_footer">الإحصاء القرآني — بحث علمي رائد في خدمة القرآن الكريم — محمد فادي الحفار — <a href="https://mohammedfadialhaffar.blogspot.com/" target="_blank" rel="noopener">المدونة الأصلية</a><br>© جميع الحقوق محفوظة لمحمد فادي الحفار 2026 — <a href="privacy.html">سياسة الخصوصية وحقوق الملكية</a> — <a href="https://www.facebook.com/mohammed.fadi.alhaffar3">تابع الباحث على فيسبوك</a></footer>
<script src="admin-edit.js"></script>
<script src="overrides.js?v=5"></script>
<script>window.ARTICLE_I18N = {article_i18n_json};</script>
<script>
(function () {{
  var input = document.getElementById("maqalat-search");
  var count = document.getElementById("maqalat-count");
  var rows = Array.prototype.slice.call(document.querySelectorAll("#maqalat-toc li"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("details.article"));
  var total = {total};
  // بحث نصّي كامل: العنوان والرقم وجسم المقال العربي وترجماته (EN/IT/RU/HE).
  // الفهرس يُبنى من DOM الموجود أصلاً في الصفحة (قوالب الأجسام + ARTICLE_I18N)
  // على دفعات في وقت الخمول حتى لا يثقل التحميل، ويُستكمل فوراً عند أول كتابة.
  // التطبيع بلا همزة/تشكيل: «الإرهاب» و«الارهاب» نتيجة واحدة.
  var NORM_MAP = {{"أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ؤ": "و", "ئ": "ي",
    "ة": "ه", "ى": "ي", "ء": "",
    "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
    "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
    "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4",
    "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9"}};
  function normSearch(s) {{
    // مرور واحد فقط: النصوص كلها ~11 مليون حرف، فلا نكرر المسح.
    return String(s || "").toLowerCase().replace(
      /[\\u064b-\\u065f\\u0670\\u0640\\u06d6-\\u06ed\\u05b0-\\u05bd\\u05bf-\\u05c7أإآٱؤئةىء٠-٩۰-۹]/g,
      function (c) {{ return NORM_MAP[c] !== undefined ? NORM_MAP[c] : ""; }});
  }}
  var searchIndex = {{}};
  var indexedUpTo = 0;
  function indexCard(card) {{
    var parts = [card.getAttribute("data-search") || ""];
    var tpl = card.querySelector("template.article-template");
    if (tpl && tpl.content) parts.push(tpl.content.textContent || "");
    var body = card.querySelector(".article-body");
    if (body && body.textContent) parts.push(body.textContent);
    var tr = (window.ARTICLE_I18N || {{}})[card.id];
    if (tr) {{
      ["en", "it", "ru", "he"].forEach(function (lang) {{
        if (tr["title_" + lang]) parts.push(tr["title_" + lang]);
        if (tr["body_" + lang]) parts.push(tr["body_" + lang].join(" "));
      }});
    }}
    searchIndex[card.id] = normSearch(parts.join(" "));
  }}
  function buildIndexChunk(deadline) {{
    while (indexedUpTo < cards.length) {{
      indexCard(cards[indexedUpTo++]);
      if (deadline && deadline.timeRemaining && deadline.timeRemaining() < 5) break;
    }}
    if (indexedUpTo < cards.length && window.requestIdleCallback) {{
      window.requestIdleCallback(buildIndexChunk, {{ timeout: 3000 }});
    }}
  }}
  if (window.requestIdleCallback) {{
    window.requestIdleCallback(buildIndexChunk, {{ timeout: 3000 }});
  }}
  function ensureIndex() {{
    while (indexedUpTo < cards.length) indexCard(cards[indexedUpTo++]);
  }}
  input.addEventListener("input", function () {{
    var q = normSearch(input.value.trim());
    var shown = 0;
    // رقم وحده = بحث بالرقم/العنوان كما كان، حتى لا تغرق النتائج بأرقام النصوص.
    var numericOnly = /^\\d+$/.test(q);
    if (q && !numericOnly) ensureIndex();
    var tokens = q ? q.split(" ") : [];
    function hitFor(id, titleText) {{
      if (!q) return true;
      var hay = numericOnly ? normSearch(titleText) : (searchIndex[id] || "");
      return tokens.every(function (tok) {{ return hay.indexOf(tok) !== -1; }});
    }}
    rows.forEach(function (row) {{
      var hit = hitFor(row.getAttribute("data-anchor"), row.getAttribute("data-search") || "");
      row.style.display = hit ? "" : "none";
      if (hit) shown++;
    }});
    cards.forEach(function (card) {{
      var hit = hitFor(card.id, card.getAttribute("data-search") || "");
      card.style.display = hit ? "" : "none";
    }});
    count.textContent = ((window.t && window.t("maqalat_showing")) || "عرض") + " " + shown + " " + ((window.t && window.t("maqalat_of")) || "من") + " " + total + " " + ((window.t && window.t("maqalat_articles_word")) || "مقالاً");
  }});
  // نقل جسم المقال من <template> إلى مكانه عند أول فتح فقط.
  // إن كان تصحيح الباحث الفوري (overrides.js) قد ملأ الجسم قبله، لا نلمسه.
  function hydrate(card) {{
    if (!card || card.dataset.hydrated) return;
    card.dataset.hydrated = "1";
    var body = card.querySelector(".article-body");
    var tpl = card.querySelector("template.article-template");
    if (body && tpl && !body.firstChild) {{
      body.appendChild(tpl.content.cloneNode(true));
    }}
    if (tpl) tpl.remove();
  }}
  cards.forEach(function (card) {{
    card.addEventListener("toggle", function () {{ if (card.open) hydrate(card); }});
  }});
  // فتح المقال المطلوب مباشرة عند القدوم برابط فيه #post-N:
  // مثلاً من بطاقة الزبانية في صفحة البحث، يفتح المنشور 29 كاملاً.
  function openFromHash() {{
    var target = document.getElementById((location.hash || "").slice(1));
    if (target && target.tagName === "DETAILS") {{
      hydrate(target);
      target.open = true;
      target.scrollIntoView();
    }}
  }}
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
  // ترجمة المقالات: المترجم يظهر مترجماً في EN/IT مع زر «النص العربي الأصلي»،
  // وغير المترجم يبقى عربياً مع ملاحظة «الترجمة قادمة». القلم والتصحيحات
  // الفورية تعمل على الجسم العربي (.article-body) دائماً.
  var ARTICLE_I18N = window.ARTICLE_I18N || {{}};
  // عنوان ملوّن: البادئة بلون النص واسم المنشور بالأخضر (عربياً ومترجماً).
  function paintTitle(el, text) {{
    var i = text.indexOf(": ");
    el.textContent = "";
    if (i === -1) {{ el.textContent = text; return; }}
    var pre = document.createElement("span");
    pre.className = "post-prefix";
    pre.textContent = text.slice(0, i + 1);
    var name = document.createElement("span");
    name.className = "post-name";
    name.textContent = text.slice(i + 2);
    el.appendChild(pre);
    el.appendChild(document.createTextNode(" "));
    el.appendChild(name);
  }}
  function renderTranslated(card, lang) {{
    var tr = ARTICLE_I18N[card.id];
    var box = card.querySelector(".article-translated-body");
    if (!tr || !box) return;
    var rtl = lang === "he" || lang === "ar";
    box.setAttribute("dir", rtl ? "rtl" : "ltr");
    box.setAttribute("lang", lang);
    box.style.textAlign = rtl ? "right" : "left";
    if (box.dataset.lang === lang) return;
    box.dataset.lang = lang;
    box.textContent = "";
    (tr["body_" + lang] || []).forEach(function (para) {{
      var p = document.createElement("p");
      p.setAttribute("dir", rtl ? "rtl" : "ltr");
      p.setAttribute("lang", lang);
      p.style.textAlign = rtl ? "right" : "left";
      p.textContent = para;
      box.appendChild(p);
    }});
  }}
  function applyArticleLang(lang) {{
    if (lang !== "en" && lang !== "it" && lang !== "ru" && lang !== "he") lang = "ar";
    cards.forEach(function (card) {{
      var tr = ARTICLE_I18N[card.id];
      var titleEl = card.querySelector(".article-title");
      var body = card.querySelector(".article-body");
      var box = card.querySelector(".article-translated-body");
      var toggle = card.querySelector(".article-original-toggle");
      var soon = card.querySelector(".article-coming-soon");
      if (titleEl && !titleEl.dataset.arTitle) titleEl.dataset.arTitle = titleEl.textContent;
      var rtl = lang === "he" || lang === "ar";
      var dir = rtl ? "rtl" : "ltr";
      var align = rtl ? "right" : "left";
      if (body) {{ body.setAttribute("dir", "rtl"); body.setAttribute("lang", "ar"); body.style.textAlign = "right"; }}
      if (box) {{ box.setAttribute("dir", dir); box.setAttribute("lang", lang); box.style.textAlign = align; }}
      if (soon) {{ soon.setAttribute("dir", dir); soon.setAttribute("lang", lang); soon.style.textAlign = align; }}
      if (lang === "ar" || !tr || !tr["body_" + lang]) {{
        if (titleEl) {{ titleEl.setAttribute("dir", "rtl"); titleEl.setAttribute("lang", "ar"); titleEl.style.textAlign = "right"; paintTitle(titleEl, titleEl.dataset.arTitle); }}
        if (body) body.hidden = false;
        if (box) box.hidden = true;
        if (toggle) {{ toggle.hidden = true; toggle.dataset.showing = ""; }}
      }} else {{
        renderTranslated(card, lang);
        if (titleEl) {{ titleEl.setAttribute("dir", dir); titleEl.setAttribute("lang", lang); titleEl.style.textAlign = align; paintTitle(titleEl, tr["title_" + lang] || titleEl.dataset.arTitle); }}
        var showingArabic = toggle && toggle.dataset.showing === "1";
        if (box) box.hidden = !!showingArabic;
        if (body) body.hidden = !showingArabic;
        if (toggle) toggle.hidden = false;
      }}
      if (soon) {{
        soon.hidden = lang === "ar" || !!(tr && tr["body_" + lang]);
        soon.textContent = lang === "it" ? "Traduzione in arrivo — il testo qui sotto è in arabo." :
          lang === "ru" ? "Перевод скоро появится — текст ниже на арабском." :
          lang === "he" ? "התרגום יגיע בקרוב — הטקסט שלהלן בערבית." :
          "Translation coming soon — the text below is in Arabic.";
      }}
    }});
    rows.forEach(function (row) {{
      var link = row.querySelector("a");
      if (!link) return;
      if (!link.dataset.arText) link.dataset.arText = link.textContent;
      var tr = ARTICLE_I18N[row.getAttribute("data-anchor")];
      if (lang !== "ar" && tr && tr["title_" + lang]) {{
        link.setAttribute("dir", lang === "he" ? "rtl" : "ltr");
        link.setAttribute("lang", lang);
        paintTitle(link, tr["title_" + lang]);
      }} else {{
        link.setAttribute("dir", "rtl");
        link.setAttribute("lang", "ar");
        paintTitle(link, link.dataset.arText);
      }}
    }});
  }}
  cards.forEach(function (card) {{
    var toggle = card.querySelector(".article-original-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {{
      var showing = toggle.dataset.showing === "1";
      toggle.dataset.showing = showing ? "" : "1";
      if (!showing) hydrate(card);
      applyArticleLang(window.currentLang || siteLang());
    }});
  }});
  document.querySelectorAll(".lang-btn").forEach(function (b) {{
    b.addEventListener("click", function () {{ applyArticleLang(b.getAttribute("data-lang")); }});
  }});
  function siteLang() {{
    try {{
      var saved = localStorage.getItem("lang");
      if (saved === "ar" || saved === "en" || saved === "it" || saved === "ru" || saved === "he") return saved;
    }} catch (e) {{}}
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < langs.length; i++) {{
      var code = String(langs[i] || "").toLowerCase().split("-")[0];
      if (code === "iw") code = "he";
      if (code === "ar" || code === "en" || code === "it" || code === "ru" || code === "he") return code;
    }}
    return "ar";
  }}
  applyArticleLang(siteLang());
}})();
</script>
<script src="i18n.js?v=17"></script>
<script data-goatcounter="https://mohammedfadi.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<script src="install.js"></script>
</body>
</html>
"""
    OUT.write_text(page, encoding="utf-8")
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes, {total} articles)")


if __name__ == "__main__":
    main()
