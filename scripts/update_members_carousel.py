# -*- coding: utf-8 -*-
"""تحديث بطاقات شريط الأعضاء في الصفحة الرئيسية.

يستبدل بطاقات الفيديو (صور يوتيوب المصغرة الرمادية) بمقالات وقصائد
لمحمد فادي الحفار لها صور حقيقية، ويبقي عشر بطاقات كلها بصور حقيقية.
يتحقق من تحميل كل صورة قبل الكتابة، ويفشل دون تعديل إن تعذر أي منها.
"""
import html
import json
import re
import unicodedata
import urllib.request
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
FEED = ROOT / "public" / "members-feed.json"
ARTICLES = ROOT / "data" / "blog-posts.json"
POEMS = ROOT / "data" / "poems.json"
NOW = datetime.now(ZoneInfo("Europe/Rome")).isoformat(timespec="seconds")

# ترتيب البطاقات 4..10: مقالات وقصائد متناوبة، كلها بصور حقيقية.
SELECTION = [
    ("poem", "جنتي شفتاها"),
    ("article", 283),
    ("poem", "ربتي عشتار"),
    ("poem", "سدرة المنتهى"),
    ("poem", "بشرى"),
    ("poem", "رسالة أمل"),
    ("poem", "فيك الله توحدا"),
]


def norm(s):
    s = unicodedata.normalize("NFKD", str(s or ""))
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[ً-ٰٟـ]", "", s).replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ى", "ي").replace("ة", "ه").strip()


def plain(markup, limit=160):
    text = re.sub(r"<[^>]+>", " ", markup or "")
    text = re.sub(r"\s+", " ", html.unescape(text)).strip()
    if len(text) > limit:
        text = text[:limit].rsplit(" ", 1)[0] + "…"
    return text


def bigger(url):
    return re.sub(r"/s\d+(-[a-z]+)?/", "/s800/", url or "")


def verify_image(url, title):
    if not url or "ytimg" in url or "youtube" in url:
        raise SystemExit(f"صورة غير مقبولة لبطاقة: {title} -> {url}")
    if not url.startswith("http"):
        path = ROOT / "public" / url
        if not path.is_file() or path.stat().st_size < 5000:
            raise SystemExit(f"صورة محلية مفقودة أو صغيرة: {title} -> {url}")
        print(f"OK local {path.stat().st_size} bytes | {title} | {url}")
        return
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
        ctype = resp.headers.get_content_type()
    if resp.status != 200 or not ctype.startswith("image/") or len(data) < 5000:
        raise SystemExit(f"صورة لا تحمل كصورة حقيقية: {title} -> {url} status={resp.status} type={ctype} bytes={len(data)}")
    print(f"OK {resp.status} {ctype} {len(data)} bytes | {title} | {url}")


def base(post_id, title, text, image, link, at):
    return {
        "id": post_id,
        "memberSlug": "mohammed-fadi-alhaffar",
        "name": "محمد فادي الحفار",
        "authorPhoto": "mohammed-fadi-alhaffar.jpg",
        "title": title,
        "text": text,
        "excerpt": plain(text),
        "image": image,
        "imageAlt": "صورة " + title,
        "link": link,
        "at": at,
        "updatedAt": NOW,
        "status": "approved",
        "homepage": True,
    }


def article_card(articles, number):
    for idx, art in enumerate(articles):
        title = str(art.get("title", "")).translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789"))
        if re.search(r"(?<!\d)" + str(number) + r"(?!\d)", title):
            m = re.search(r'<img[^>]+src="([^"]+)"', art.get("content", ""))
            if not m:
                raise SystemExit(f"المقال {number} بلا صورة: {title}")
            at = str(art.get("published") or NOW)
            if "T" not in at:
                at += "T12:00:00+01:00"
            return base(f"art-{number}", title, plain(art.get("content", ""), 320),
                        bigger(html.unescape(m.group(1))), f"maqalat.html#post-{idx + 1}", at)
    raise SystemExit(f"لم يوجد المقال رقم {number}")


def poem_card(poems, needle):
    for i, poem in enumerate(poems):
        if norm(needle) in norm(poem.get("title", "")):
            if not poem.get("image"):
                raise SystemExit(f"القصيدة بلا صورة: {poem.get('title')}")
            at = str(poem.get("published") or NOW)
            if "T" not in at:
                at += "T12:00:00+01:00"
            return base(f"poem-{i + 1}", str(poem["title"]), plain(poem.get("text", ""), 320),
                        bigger(poem["image"]), f"qasaid.html#poem-{i + 1}", at)
    raise SystemExit(f"لم توجد القصيدة: {needle}")


def main():
    feed = json.loads(FEED.read_text(encoding="utf-8"))
    articles = json.loads(ARTICLES.read_text(encoding="utf-8"))
    poems = json.loads(POEMS.read_text(encoding="utf-8"))
    if isinstance(articles, dict):
        articles = articles.get("posts") or articles.get("articles") or []
    if isinstance(poems, dict):
        poems = poems.get("poems") or []

    new_cards = [article_card(articles, key) if kind == "article" else poem_card(poems, key)
                 for kind, key in SELECTION]
    new_ids = {c["id"] for c in new_cards}

    kept, rest = [], []
    for post in feed.get("posts", []):
        if post.get("id") in new_ids:
            continue
        image = str(post.get("image", ""))
        is_video = str(post.get("id", "")).startswith("video-") or "ytimg" in image or "youtube" in str(post.get("link", ""))
        if is_video:
            post["homepage"] = False
            post.pop("homepageOrder", None)
            rest.append(post)
        elif post.get("homepage") and post.get("homepageOrder", 99) <= 3:
            post["link"] = str(post.get("link", "")).replace("#art-", "#post-")
            kept.append(post)
        else:
            rest.append(post)
    for post in rest: post["homepage"] = False if post.get("memberSlug") == "mohammed-fadi-alhaffar" else post.get("homepage", False); post.pop("homepageOrder", None) if post.get("memberSlug") == "mohammed-fadi-alhaffar" else None    kept.sort(key=lambda p: p.get("homepageOrder", 99))
    if len(kept) != 3:
        raise SystemExit(f"توقعنا 3 بطاقات أولى محفوظة، وجدنا {len(kept)}")

    cards = kept + new_cards
    assert len(cards) == 10, len(cards)
    for order, card in enumerate(cards, 1):
        card["homepage"] = True
        card["homepageOrder"] = order
        verify_image(card["image"], card["title"])

    feed["posts"] = cards + rest
    feed["updatedAt"] = NOW
    feed["selectionNote"] = "الصفحة الرئيسية تعرض عشر بطاقات لمحمد فادي الحفار، كلها مقالات وقصائد بصور حقيقية جميلة، بلا بطاقات فيديو يوتيوب وبلا صور رمادية. الحركة دائرية سلسة: بعد العاشرة تكمل الأولى بنفس الاتجاه."
    FEED.write_text(json.dumps(feed, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("تم تحديث", FEED, "بعشر بطاقات:")
    for card in cards:
        print(card["homepageOrder"], card["id"], card["title"])


if __name__ == "__main__":
    main()
