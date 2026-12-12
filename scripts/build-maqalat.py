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


def post_number(title):
    m = re.search(r'"(\d+)"', title)
    if m:
        return int(m.group(1))
    m = re.search(r"المنشور\s*\"?(\d+)", title)
    if m:
        return int(m.group(1))
    return None


def main():
    posts = json.loads(DATA.read_text(encoding="utf-8"))
    posts.sort(key=lambda p: p["published"])
    items = []
    for i, post in enumerate(posts, start=1):
        num = post_number(post["title"])
        date = post["published"][:10]
        items.append({
            "idx": i,
            "num": num,
            "title": post["title"],
            "date": date,
            "url": post["url"],
            "content": sanitise(post["content"]),
        })

    toc_rows = []
    article_cards = []
    for it in items:
        label = f"المنشور {it['num']}" if it["num"] is not None else f"مقال {it['idx']}"
        toc_rows.append(
            f'<li data-search="{html.escape(it["title"] + " " + label + " " + str(it["num"] or ""), quote=True)}">'
            f'<a href="#post-{it["idx"]}">{html.escape(label)} — {html.escape(it["title"])}</a> '
            f'<span class="muted">({it["date"]})</span></li>'
        )
        article_cards.append(
            f'<details class="card article" id="post-{it["idx"]}" data-search="{html.escape(it["title"] + " " + label + " " + str(it["num"] or ""), quote=True)}">\n'
            f'<summary><span class="article-title">{html.escape(it["title"])}</span> '
            f'<span class="muted">— {it["date"]}</span></summary>\n'
            # جسم المقال داخل <template>: لا يُرسم ولا تُحمَّل صوره حتى يُفتح المقال،
            # فيخفّ تحميل الصفحة على الهاتف. يُنقل إلى .article-body عند الفتح.
            f'<div class="article-body"></div>\n'
            f'<template class="article-template">\n{it["content"]}\n</template>\n'
            # قلم التصحيح: لا يراه إلا الباحث في جهازه بعد فتح الرابط الخاص.
            f'<button type="button" class="edit-pencil" '
            f'data-edit-title="{html.escape(it["title"], quote=True)}" '
            f'data-edit-kind="مقال" data-edit-anchor="post-{it["idx"]}" '
            f'aria-label="تصحيح مقال {html.escape(it["title"], quote=True)}">'
            f'{PENCIL_SVG}<span>تصحيح</span></button>\n'
            f'</details>'
        )

    first_date = items[0]["date"]
    last_date = items[-1]["date"]
    total = len(items)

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
<link rel="stylesheet" href="styles.css">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#1e6b4a">
<style>
.article {{ content-visibility: auto; contain-intrinsic-size: auto 90px; }}
.article[open] {{ contain-intrinsic-size: auto 600px; }}
.article summary {{ cursor: pointer; font-size: 1.15rem; font-weight: 700; color: var(--green-dark); line-height: 1.8; }}
.article summary:hover {{ color: var(--green); }}
.article-body {{ line-height: 2; font-size: 1.1rem; overflow-wrap: break-word; color: var(--text); }}
.article-body * {{ color: inherit !important; background-color: transparent !important; }}
.article-body a {{ color: var(--green) !important; }}
.article-body img {{ max-width: 100%; height: auto; display: block; margin: 1rem auto; }}
.article-body a {{ color: var(--green); }}
.toc {{ columns: 1; }}
.toc li {{ margin: .35rem 0; line-height: 1.9; }}
.toc a {{ color: var(--green-dark); text-decoration: none; font-weight: 700; }}
.toc a:hover {{ color: var(--green); text-decoration: underline; }}
#maqalat-search {{ width: 100%; padding: .7rem 1rem; font-size: 1.1rem; border: 2px solid var(--green); border-radius: 10px; font-family: inherit; }}
</style>
</head>
<body>
<header>
<div class="topbar">
<div class="brand">
<svg width="44" height="36" viewBox="0 0 120 84" role="img" aria-label="المصحف الشريف: كتاب مفتوح"><path d="M60 14 C48 6 28 6 12 12 L12 70 C28 64 48 64 60 72 C72 64 92 64 108 70 L108 12 C92 6 72 6 60 14 Z" fill="none" stroke="#1e6b4a" stroke-width="3"/><path d="M60 14 L60 72" fill="none" stroke="#1e6b4a" stroke-width="2.5"/><path d="M22 26 H50 M22 36 H50 M22 46 H50 M70 26 H98 M70 36 H98 M70 46 H98" fill="none" stroke="#2e7d5b" stroke-width="2"/></svg>
<div><div class="brand-name"><a href="manhaj.html" style="color:inherit;text-decoration:none" data-i18n="brand_name">المنهج الكوني القرآني</a></div><div class="brand-sub" data-i18n="brand_sub">وأصول الكلمات من الجذور الثنائية</div></div>
</div>
</div>
</header>
<nav><input type="checkbox" id="nav-menu-toggle" class="nav-menu-toggle"><div class="nav-row"><label for="nav-menu-toggle" class="nav-menu-btn" data-i18n="nav_menu">☰ القائمة</label><div class="lang-switch" role="group" aria-label="اللغة / Language / Lingua"><span class="lang-globe" aria-hidden="true">🌐</span><button type="button" class="lang-btn" data-lang="ar">العربية</button><button type="button" class="lang-btn" data-lang="en">English</button><button type="button" class="lang-btn" data-lang="it">Italiano</button></div></div><div class="nav-links"><a href="index.html" data-i18n="nav_home">الرئيسية</a><a href="search.html" data-i18n="nav_search">البحث</a><a href="root.html" data-i18n="nav_stats">الإحصائيات</a><a class="active" href="maqalat.html" data-i18n="nav_articles">مقالات محمد فادي الحفار</a><a href="qasaid.html" data-i18n="nav_poems">قصائد محمد فادي الحفار</a><a href="researcher.html" data-i18n="nav_researcher">حول الباحث</a><a href="about.html" data-i18n="nav_about">من نحن</a><a href="donate.html" data-i18n="nav_donate">تبرع</a><button type="button" class="install-menu-item" data-i18n="install_menu">📱 أضف الموقع إلى هاتفك</button></div></nav>
<main>
<section class="hero">
<h1 class="hero-title" data-i18n="maqalat_heading">مقالات محمد فادي الحفار</h1>
<p class="hero-subtitle" data-i18n="maqalat_subtitle">جميع مقالات الباحث محمد فادي الحفار في المنهج الكوني القرآني، منقولة كاملة من مدونته</p>
<p class="muted">{total} <span data-i18n="maqalat_count_suffix">مقالاً — من</span> {first_date} <span data-i18n="maqalat_count_to">إلى</span> {last_date} — <span data-i18n="maqalat_count_hint">اضغط على عنوان أي مقال لقراءته كاملاً</span></p>
</section>
<section class="card">
<label for="maqalat-search"><strong data-i18n="maqalat_search_label">ابحث في المقالات بالعنوان أو الرقم:</strong></label>
<input id="maqalat-search" type="search" data-i18n-placeholder="maqalat_search_placeholder" placeholder="مثال: دبر، أو 103، أو السلام…" autocomplete="off">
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
<script src="overrides.js"></script>
<script>
(function () {{
  var input = document.getElementById("maqalat-search");
  var count = document.getElementById("maqalat-count");
  var rows = Array.prototype.slice.call(document.querySelectorAll("#maqalat-toc li"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("details.article"));
  var total = {total};
  input.addEventListener("input", function () {{
    var q = input.value.trim();
    var shown = 0;
    rows.forEach(function (row) {{
      var hit = !q || (row.getAttribute("data-search") || "").indexOf(q) !== -1;
      row.style.display = hit ? "" : "none";
      if (hit) shown++;
    }});
    cards.forEach(function (card) {{
      var hit = !q || (card.getAttribute("data-search") || "").indexOf(q) !== -1;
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
}})();
</script>
<script src="i18n.js?v=2"></script>
<script data-goatcounter="https://mohammedfadi.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<script src="install.js"></script>
</body>
</html>
"""
    OUT.write_text(page, encoding="utf-8")
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes, {total} articles)")


if __name__ == "__main__":
    main()
