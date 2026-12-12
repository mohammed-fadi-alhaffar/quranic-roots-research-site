/* قلم التصحيح الخاص بالباحث فقط.
   لا يظهر للزائر العادي: يظهر فقط بعد فتح الرابط الخاص مرة واحدة،
   فيُحفظ المفتاح في جهاز الباحث نفسه. يكبس القلم، يصلح الكلمات،
   يكبس «احفظ التصحيح»، فيُحفظ فوراً على خادم Cloudflare الصغير
   ويظهر على الموقع مباشرة. زر «أرسل بالبريد» يبقى احتياطاً. */
(function () {
  "use strict";

  var ADMIN_KEY = "mfadi-aiqxrtchbb";
  var STORAGE_KEY = "adminKey";
  // ⚠️ بعد نشر الخادم: ضع هنا رابط workers.dev نفسه الموجود في overrides.js
  var WORKER_URL = "https://corrections.mohammed-fadi-alhaffar.workers.dev";
  var SITE_BASE = "https://mohammed-fadi-alhaffar.github.io/quranic-roots-research-site/";

  var overlay = null;
  var dialogTitle = null;
  var textarea = null;
  var statusBox = null;
  var sendButton = null;
  var mailButton = null;
  var cancelButton = null;
  var current = null;
  var sending = false;
  var lastFocused = null;
  var previousOverflow = "";

  function storageGet() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function storageSet(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {}
  }

  function storageRemove() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  function activateAdminMode() {
    var activated = false;
    try {
      var url = new URL(window.location.href);
      if (url.searchParams.has("admin")) {
        var value = url.searchParams.get("admin");
        if (value === "off") {
          storageRemove();
          if (document.body) document.body.classList.remove("admin");
        } else if (value === ADMIN_KEY) {
          storageSet(ADMIN_KEY);
          activated = true;
        }
        url.searchParams.delete("admin");
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      }
    } catch (e) {}

    if ((activated || storageGet() === ADMIN_KEY) && document.body) {
      document.body.classList.add("admin");
    }
  }

  var BLOCK_TAGS = {
    ADDRESS: true, ARTICLE: true, ASIDE: true, BLOCKQUOTE: true,
    DIV: true, DL: true, FIELDSET: true, FIGCAPTION: true, FIGURE: true,
    FOOTER: true, FORM: true, H1: true, H2: true, H3: true, H4: true,
    H5: true, H6: true, HEADER: true, HR: true, MAIN: true, NAV: true,
    OL: true, P: true, PRE: true, SECTION: true, TABLE: true, UL: true
  };

  function extractPlainText(root) {
    if (!root) return "";
    var out = "";

    function appendBreaks(count) {
      out = out.replace(/[ \t]+\n/g, "\n");
      if (!out) return;
      var existing = (out.match(/\n*$/) || [""])[0].length;
      if (existing < count) out += "\n".repeat(count - existing);
    }

    function walk(node) {
      if (!node) return;
      if (node.nodeType === 3) {
        out += node.nodeValue.replace(/\u00a0/g, " ");
        return;
      }
      if (node.nodeType !== 1) return;

      var tag = node.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "IMG") return;
      if (node.hidden || (node.style && node.style.display === "none")) return;
      if (tag === "BR") {
        appendBreaks(1);
        return;
      }

      var isBlock = !!BLOCK_TAGS[tag];
      if (tag === "LI") {
        appendBreaks(1);
        out += "• ";
      } else if (isBlock) {
        appendBreaks(2);
      }

      Array.prototype.forEach.call(node.childNodes, walk);

      if (tag === "TD" || tag === "TH") {
        out = out.replace(/[ \t]+$/g, "") + "\t";
      } else if (tag === "TR" || tag === "LI") {
        appendBreaks(1);
      } else if (isBlock) {
        appendBreaks(2);
      }
    }

    walk(root);
    return out
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function ensureModal() {
    if (overlay) return;

    overlay = document.createElement("div");
    overlay.className = "admin-edit-overlay";
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="admin-edit-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-edit-title" dir="rtl" lang="ar">' +
        '<h2 class="admin-edit-title" id="admin-edit-title"></h2>' +
        '<label class="admin-edit-label" for="admin-edit-text">النص</label>' +
        '<textarea class="admin-edit-textarea" id="admin-edit-text" dir="rtl" lang="ar"></textarea>' +
        '<p class="admin-edit-status" role="status" aria-live="polite" hidden></p>' +
        '<div class="admin-edit-actions">' +
          '<button type="button" class="admin-edit-send">احفظ التصحيح</button>' +
          '<button type="button" class="admin-edit-mail">أرسل بالبريد</button>' +
          '<button type="button" class="admin-edit-cancel">إلغاء</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    dialogTitle = overlay.querySelector(".admin-edit-title");
    textarea = overlay.querySelector(".admin-edit-textarea");
    statusBox = overlay.querySelector(".admin-edit-status");
    sendButton = overlay.querySelector(".admin-edit-send");
    mailButton = overlay.querySelector(".admin-edit-mail");
    cancelButton = overlay.querySelector(".admin-edit-cancel");

    cancelButton.addEventListener("click", closeModal);
    sendButton.addEventListener("click", sendCorrection);
    mailButton.addEventListener("click", sendByMail);
    overlay.addEventListener("mousedown", function (event) {
      if (event.target === overlay) closeModal();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && overlay && !overlay.hidden) closeModal();
    });
  }

  function itemText(button) {
    var anchor = button.getAttribute("data-edit-anchor") || "";
    var card = anchor ? document.getElementById(anchor) : null;
    if (!card) card = button.closest("section, details, article");
    if (!card) return "";

    if (button.getAttribute("data-edit-kind") === "قصيدة") {
      var original = card.querySelector(".poem-original");
      if (original) return original.textContent.trim();
      var poemText = card.querySelector(".poem-text");
      return poemText ? poemText.textContent.trim() : "";
    }

    // المقالات: القلم يحرّر النص العربي الأصلي دائماً، حتى في عرض
    // الإنجليزية/الإيطالية (الجسم المترجم في .article-translated-body منفصل).
    var arabicBody = card.querySelector(".article-body");
    var arabicText = extractPlainText(arabicBody);
    if (arabicText) return arabicText;
    var tpl = card.querySelector("template.article-template");
    if (tpl) {
      var holder = document.createElement("div");
      holder.appendChild(tpl.content.cloneNode(true));
      return extractPlainText(holder);
    }
    return "";
  }

  function openModal(button) {
    ensureModal();
    var title = button.getAttribute("data-edit-title") || "";
    var kind = button.getAttribute("data-edit-kind") || "";
    var anchor = button.getAttribute("data-edit-anchor") || "";
    var text = itemText(button);

    current = {
      title: title,
      kind: kind,
      anchor: anchor,
      original: text
    };
    lastFocused = document.activeElement;
    dialogTitle.textContent = "تصحيح: " + title;
    textarea.value = text;
    statusBox.hidden = true;
    statusBox.textContent = "";
    statusBox.className = "admin-edit-status";
    sendButton.disabled = false;
    mailButton.disabled = false;
    cancelButton.disabled = false;
    sendButton.textContent = "احفظ التصحيح";
    sending = false;

    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlay.hidden = false;
    window.setTimeout(function () {
      textarea.focus();
      textarea.setSelectionRange(0, 0);
      textarea.scrollTop = 0;
    }, 0);
  }

  function closeModal() {
    if (!overlay || overlay.hidden || sending) return;
    overlay.hidden = true;
    document.body.style.overflow = previousOverflow;
    current = null;
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function anchoredUrl(anchor) {
    var page = window.location.pathname.split("/").pop() || "index.html";
    return SITE_BASE + page + "#" + encodeURIComponent(anchor);
  }

  function showStatus(message, isError) {
    statusBox.textContent = message;
    statusBox.className = "admin-edit-status" + (isError ? " admin-edit-status-error" : " admin-edit-status-success");
    statusBox.hidden = false;
  }

  // بديل احتياطي موثوق: يفتح بريد الباحث نفسه جاهزاً إلى بريد الموقع،
  // فيكبس إرسال هناك. يُستخدم إذا تأخرت خدمة الإرسال أو لم يصل البريد.
  function sendByMail() {
    if (!current || sending) return;
    var header =
      "النوع: " + current.kind + "\n" +
      "العنوان: " + current.title + "\n" +
      "الرابط: " + anchoredUrl(current.anchor) + "\n\n" +
      "النص المصحح:\n";
    var text = textarea.value;
    var limit = 6000 - header.length;
    if (text.length > limit) {
      text = text.slice(0, Math.max(0, limit - 40)) +
        "\n\n[النص طويل وقُصّ هنا، الباقي عند الباحث]";
    }
    var subject = "تصحيح من الباحث: " + current.title;
    showStatus("فتحنا بريدك جاهزاً، اكبس إرسال هناك حتى يصل التصحيح إلى دينا.", false);
    window.location.href =
      "mailto:quran.roots@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(header + text);
  }

  function sendCorrection() {
    if (!current || sending) return;
    var text = textarea.value;
    if (!text.trim()) {
      showStatus("النص فارغ، اكتب التصحيح أولاً.", true);
      return;
    }
    sending = true;
    sendButton.disabled = true;
    mailButton.disabled = true;
    cancelButton.disabled = true;
    sendButton.textContent = "جارٍ الحفظ…";
    statusBox.hidden = true;

    function fail() {
      sending = false;
      sendButton.disabled = false;
      mailButton.disabled = false;
      cancelButton.disabled = false;
      sendButton.textContent = "احفظ التصحيح";
      showStatus("تعذّر الحفظ الآن، يمكن النت ضعيف. حاول مرة أخرى، أو اكبس «أرسل بالبريد» حتى لا يضيع تصحيحك.", true);
    }

    if (WORKER_URL.indexOf("REPLACE-ME") !== -1) {
      fail();
      return;
    }

    var controller = window.AbortController ? new AbortController() : null;
    var timer = controller
      ? window.setTimeout(function () { controller.abort(); }, 15000)
      : null;

    fetch(WORKER_URL + "/correct", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        key: storageGet() || ADMIN_KEY,
        kind: current.kind,
        title: current.title,
        anchor: current.anchor,
        text: text
      }),
      signal: controller ? controller.signal : undefined
    })
      .then(function (res) {
        return res.json().catch(function () { return null; }).then(function (data) {
          if (!res.ok || !data || data.ok !== true) throw new Error("save failed");
        });
      })
      .then(function () {
        if (timer) window.clearTimeout(timer);
        // يرى الباحث تصحيحه على الصفحة فوراً، قبل إغلاق النافذة.
        if (window.applyCorrectionOverride) {
          window.applyCorrectionOverride(current.anchor, current.kind, text);
        }
        showStatus("تم الحفظ، صار تصحيحك على الموقع", false);
        sendButton.textContent = "تم الحفظ ✓";
        window.setTimeout(function () {
          sending = false;
          closeModal();
        }, 1800);
      })
      .catch(function () {
        if (timer) window.clearTimeout(timer);
        fail();
      });
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest(".edit-pencil") : null;
    if (!button || !document.body.classList.contains("admin")) return;
    event.preventDefault();
    openModal(button);
  });

  if (document.body) {
    activateAdminMode();
  } else {
    document.addEventListener("DOMContentLoaded", activateAdminMode);
  }
})();
