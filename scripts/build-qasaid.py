# بناء صفحة «قصائد محمد فادي الحفار» من مدونة «نفحات من عبير الحب» — من الصفر، بلا أي كود منسوخ.
# يقرأ data/poems.json (قصائد كاملة من صفحات المدونة نفسها) ويولّد public/qasaid.html.
# الاستعمال:
#   python3 scripts/build-qasaid.py
# لا يخترع أي محتوى: نص كل قصيدة كما نُشر حرفاً بحرف، بلا تصحيح ولا اختصار.
# قصيدة لم يُجلب نصها (text = null) تظهر بعنوانها وتاريخها فقط،
# مع تنويه صريح أن نصها تعذّر جلبه، ولا يُخترع لها أي نص.
import html
import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "poems.json"
OUT = ROOT / "public" / "qasaid.html"
PENCIL_SVG = (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>'
)


# قصيدتان طلب الباحث (2026-12-13) إبقاءهما مخفيتين عن كل الزوار،
# لا يراهما إلا هو ونورا: لا تظهران في qasaid.html العامة أبداً،
# حتى لو أُضيفتا لاحقاً إلى data/poems.json. سجلّهما محفوظ في
# hidden_files/hidden-poems.md عند الباحث.
HIDDEN_TITLES = {
    "رسول قريش كان ويبقى سفاحا",
    "طلع الجهل علينا",
}


def _normalize_title(title):
    title = unicodedata.normalize("NFKD", title or "")
    title = re.sub(r"[ً-ٰٟ]", "", title)  # التشكيل
    title = title.replace("اً", "ا").replace("إ", "ا").replace("أ", "ا")
    return re.sub(r"\s+", " ", title).strip()


def _is_hidden(poem):
    return bool(poem.get("hidden")) or _normalize_title(poem.get("title")) in HIDDEN_TITLES


def main():
    poems = [p for p in json.loads(DATA.read_text(encoding="utf-8")) if not _is_hidden(p)]
    # الترتيب في الملف: قصائد الحب أولاً ثم قصائد الزجر والمواجهة (طلب محمد 2026-12-12).
    total = len(poems)

    poem_cards = []
    current_section = None
    for i, poem in enumerate(poems, start=1):
        if poem.get("section") != current_section:
            current_section = poem.get("section")
            if current_section == "love":
                poem_cards.append(
                    '<h2 class="section-title" data-i18n="qasaid_section_love">قصائد الحب</h2>'
                )
            elif current_section == "rebuke":
                poem_cards.append(
                    '<h2 class="section-title" data-i18n="qasaid_section_rebuke">'
                    'قصائد الزجر والمواجهة</h2>'
                )
        date_line = (
            f'<span data-i18n="qasaid_published">نُشرت في المدونة:</span> {html.escape(poem["published"])}'
        )
        if poem.get("signed"):
            date_line += (
                f' — <span data-i18n="qasaid_signed">تاريخ التوقيع:</span> {html.escape(poem["signed"])}'
            )
        if poem.get("text"):
            body = (
                f'<div class="poem-text" dir="rtl" lang="ar">'
                f'{html.escape(poem["text"])}</div>\n'
                '<div class="poem-original-wrap" hidden>'
                '<button type="button" class="poem-original-toggle" '
                'data-i18n="qasaid_original_toggle">النص العربي الأصلي</button>'
                f'<div class="poem-original" dir="rtl" lang="ar" hidden>'
                f'{html.escape(poem["text"])}</div></div>'
            )
        else:
            body = (
                '<p class="muted">تعذّر جلب نص هذه القصيدة من المدونة حالياً.</p>'
            )
        image_html = ""
        if poem.get("image"):
            image_html = (
                f'<img class="poem-image" src="{html.escape(poem["image"], quote=True)}" '
                f'alt="{html.escape(poem["title"], quote=True)}" loading="lazy">\n'
            )
        audio_html = ""
        if poem.get("audio"):
            audio_html = (
                '<div class="poem-audio">'
                '<p class="poem-audio-label" data-i18n="qasaid_listen">اسمعها بصوت الشاعر</p>'
                f'<audio controls preload="none" src="{html.escape(poem["audio"], quote=True)}"></audio>'
                '</div>\n'
            )
        poem_cards.append(
            f'<section class="card poem" id="poem-{i}">\n'
            f'{image_html}'
            f'<h2 class="poem-title" dir="rtl" lang="ar">{html.escape(poem["title"])}</h2>\n'
            f'<p class="muted">{date_line}</p>\n'
            f'{body}\n'
            f'{audio_html}'
            # قلم التصحيح: لا يراه إلا الباحث في جهازه بعد فتح الرابط الخاص.
            f'<button type="button" class="edit-pencil" '
            f'data-edit-title="{html.escape(poem["title"], quote=True)}" '
            f'data-edit-kind="قصيدة" data-edit-anchor="poem-{i}" '
            f'aria-label="تصحيح قصيدة {html.escape(poem["title"], quote=True)}">'
            f'{PENCIL_SVG}<span>تصحيح</span></button>\n'
            f'</section>'
        )

    poem_i18n = {}
    for i, poem in enumerate(poems, start=1):
        if poem.get("text_en") or poem.get("text_it") or poem.get("text_ru") or poem.get("text_he"):
            poem_i18n[f"poem-{i}"] = {
                "en": {"title": poem.get("title_en", ""), "text": poem.get("text_en", "")},
                "it": {"title": poem.get("title_it", ""), "text": poem.get("text_it", "")},
                "ru": {"title": poem.get("title_ru", ""), "text": poem.get("text_ru", "")},
                "he": {"title": poem.get("title_he", ""), "text": poem.get("text_he", "")},
            }
    poem_i18n_js = json.dumps(poem_i18n, ensure_ascii=False).replace("</", "<\\/")

    page = f"""<!DOCTYPE html>
<html lang="ar" dir="rtl" translate="no" data-i18n-title="qasaid_title">
<head>
<meta charset="utf-8"><meta name="google" content="notranslate">
<script>try{{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.classList.add("dark");else if(t==="light")document.documentElement.classList.add("light")}}catch(e){{}}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>قصائد محمد فادي الحفار — المنهج الكوني القرآني | الباحث محمد فادي الحفار</title>
<meta name="description" content="قصائد الباحث محمد فادي الحفار، جُمعت من مدونته «نفحات من عبير الحب» لتُحفظ كلها في مكان واحد: {total} قصيدة.">
<meta property="og:title" content="قصائد محمد فادي الحفار — المنهج الكوني القرآني">
<meta property="og:description" content="قصائد الباحث محمد فادي الحفار، جُمعت من مدونته «نفحات من عبير الحب» لتُحفظ كلها في مكان واحد: {total} قصيدة.">
<meta property="og:type" content="website">
<link rel="canonical" href="https://mohammed-fadi-alhaffar.github.io/quranic-roots-research-site/qasaid.html">
<meta property="og:url" content="https://mohammed-fadi-alhaffar.github.io/quranic-roots-research-site/qasaid.html">
<link rel="stylesheet" href="styles.css?v=13">
<link rel="manifest" href="manifest.webmanifest?v=3">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png?v=3">
<link rel="apple-touch-icon" sizes="192x192" href="icon-192.png?v=3">
<meta name="theme-color" content="#1e6b4a">
<style>
.poem-text {{ white-space: pre-line; line-height: 2.1; font-size: 1.15rem; overflow-wrap: break-word; }}
.poem .muted a {{ color: var(--green); }}
.poem-image {{ display: block; width: 100%; max-width: 520px; height: auto; margin: 0 auto 1rem; border-radius: 14px; }}
.poem-audio {{ margin: 1rem 0 .5rem; padding: .8rem 1rem; background: var(--bg-soft); border: 1px solid var(--pink-border); border-radius: 14px; }}
.poem-audio-label {{ margin: 0 0 .5rem; font-weight: 700; color: var(--green-dark); }}
.poem-audio audio {{ display: block; width: 100%; accent-color: var(--green); }}
.poem-original-wrap {{ margin: .8rem 0 .2rem; }}
.poem-original-toggle {{ background: #1e6b4a; color: #fff; border: 2px solid #1e6b4a; border-radius: 999px; padding: .45rem 1.1rem; font: inherit; font-weight: 700; cursor: pointer; }}
.poem-original-toggle:hover {{ background: #14532d; border-color: #14532d; }}
.poem-original-toggle:focus-visible {{ outline: 3px solid #1e6b4a; outline-offset: 2px; }}
.poem-original {{ white-space: pre-line; line-height: 2.1; font-size: 1.1rem; margin-top: .8rem; padding: .8rem 1rem; background: var(--bg-soft); border: 1px solid var(--pink-border); border-radius: 14px; overflow-wrap: break-word; }}
[hidden] {{ display: none !important; }}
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
<nav><input type="checkbox" id="nav-menu-toggle" class="nav-menu-toggle"><div class="nav-links"><a href="index.html" data-i18n="nav_home">الرئيسية</a><a href="search.html" data-i18n="nav_search">البحث</a><a href="jadwal.html" data-i18n="nav_jadwal">جدول الأوامر الكونية (كن)</a><a href="maqalat.html" data-i18n="nav_articles">مقالات محمد فادي الحفار</a><a class="active" href="qasaid.html" data-i18n="nav_poems">قصائد محمد فادي الحفار</a><a href="videos.html" data-i18n="nav_videos">فيديوهات محمد فادي</a><a href="researcher.html" data-i18n="nav_researcher">حول الباحث</a><a href="about.html" data-i18n="nav_about">من نحن</a><a href="donate.html" data-i18n="nav_donate">تبرع</a><a href="stats.html" data-i18n="nav_stats">الإحصائيات</a><a href="sahati.html" data-i18n="nav_sahati">صفحتي</a><button type="button" class="install-menu-item" data-i18n="install_menu">📱 أضف الموقع إلى هاتفك</button></div></nav>
<main>
<section class="hero">
<h1 class="hero-title" data-i18n="qasaid_heading">قصائد محمد فادي الحفار</h1>
<p class="hero-subtitle" data-i18n="qasaid_intro">قصائد الباحث محمد فادي الحفار، جُمعت من مدونته «نفحات من عبير الحب» لتُحفظ كلها في مكان واحد</p>
<p class="muted" data-i18n="qasaid_count">{total} قصيدة — قصائد الحب أولاً ثم قصائد الزجر والمواجهة</p>
<p class="muted poem-translation-note" data-i18n="qasaid_translation_note" hidden>القصائد مترجمة ترجمةَ معنى، والنص العربي الأصلي على بُعد لمسة واحدة تحت كل قصيدة.</p>
</section>
{chr(10).join(poem_cards)}
</main>
<footer data-i18n-html="footer">الإحصاء القرآني — بحث علمي رائد في خدمة القرآن الكريم — محمد فادي الحفار — <a href="maqalat.html">مقالات محمد فادي الحفار</a><br>© جميع الحقوق محفوظة لمحمد فادي الحفار 2026 — <a href="privacy.html">سياسة الخصوصية وحقوق الملكية</a> — <a href="https://www.facebook.com/mohammed.fadi.alhaffar3">تابع الباحث على فيسبوك</a></footer>
<script>window.POEM_I18N = {poem_i18n_js};</script>
<script src="i18n.js?v=16"></script>
<script src="admin-edit.js"></script>
<script src="overrides.js?v=5"></script>
<script data-goatcounter="https://mohammedfadi.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<script src="install.js"></script>
</body>
</html>
"""
    OUT.write_text(page, encoding="utf-8")
    with_text = sum(1 for p in poems if p.get("text"))
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes, {total} poems, {with_text} with full text)")


if __name__ == "__main__":
    main()
