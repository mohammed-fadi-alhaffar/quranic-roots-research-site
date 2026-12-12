/* قلم التصحيح الخاص بالباحث فقط.
   لا يظهر للزائر العادي: يظهر فقط بعد فتح الرابط الخاص مرة واحدة،
   فيُحفظ المفتاح في جهاز الباحث نفسه. التصحيح لا يغيّر الموقع وحده،
   بل يصل إلى دينا بالبريد وهي تطبّقه على الموقع. */
(function () {
  "use strict";

  var ADMIN_KEY = "mfadi-aiqxrtchbb";
  var STORAGE_KEY = "adminKey";
  var FORM_ENDPOINT = "https://formsubmit.co/8c275967c12ba9d380f6a86345b89500";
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
          '<button type="button" class="admin-edit-send">أرسل التصحيح</button>' +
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

    return extractPlainText(card.querySelector(".article-body"));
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
    sendButton.textContent = "أرسل التصحيح";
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
    sending = true;
    sendButton.disabled = true;
    mailButton.disabled = true;
    cancelButton.disabled = true;
    sendButton.textContent = "جارٍ إرسال التصحيح…";
    statusBox.hidden = true;

    // الإرسال الكلاسيكي بنموذج مخفي إلى إطار مخفي، كما في صفحة الأسئلة:
    // طلبات fetch إلى FormSubmit كانت تعلق ولا يصل البريد.
    var frameName = "admin-edit-frame-" + Date.now();
    var iframe = document.createElement("iframe");
    iframe.name = frameName;
    iframe.style.display = "none";
    iframe.setAttribute("aria-hidden", "true");

    var form = document.createElement("form");
    form.method = "POST";
    form.action = FORM_ENDPOINT;
    form.target = frameName;
    form.style.display = "none";
    form.acceptCharset = "UTF-8";

    function addField(name, value) {
      var field = document.createElement("textarea");
      field.name = name;
      field.value = value;
      form.appendChild(field);
    }

    addField("_subject", "تصحيح من الباحث: " + current.title);
    addField("النوع", current.kind);
    addField("العنوان", current.title);
    addField("الرابط", anchoredUrl(current.anchor));
    addField("النص المصحح", textarea.value);
    if (current.kind === "قصيدة" && current.original.length <= 10000) {
      addField("النص الأصلي", current.original);
    }
    addField("_template", "table");
    addField("_captcha", "false");
    addField("_honey", "");

    var submitted = false;
    var finished = false;
    var successTimer = null;
    var errorTimer = null;

    function cleanup() {
      if (successTimer) window.clearTimeout(successTimer);
      if (errorTimer) window.clearTimeout(errorTimer);
      window.setTimeout(function () {
        if (form.parentNode) form.parentNode.removeChild(form);
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 1000);
    }

    function succeed() {
      if (finished) return;
      finished = true;
      cleanup();
      showStatus("وصل تصحيحك إلى دينا، ستطبّقه على الموقع قريباً", false);
      sendButton.textContent = "تم الإرسال";
      window.setTimeout(function () {
        sending = false;
        closeModal();
      }, 1800);
    }

    function fail() {
      if (finished) return;
      finished = true;
      cleanup();
      sending = false;
      sendButton.disabled = false;
      mailButton.disabled = false;
      cancelButton.disabled = false;
      sendButton.textContent = "أرسل التصحيح";
      showStatus("تعذّر إرسال التصحيح الآن، يمكن النت ضعيف. حاول مرة أخرى، وإذا ما مشي الحال قل لدينا التصحيح بالمحادثة وهي تطبّقه.", true);
    }

    iframe.addEventListener("load", function () {
      if (!submitted) {
        // أول تحميل هو الإطار الفارغ نفسه؛ نرسل النموذج بعده.
        submitted = true;
        form.submit();
        // ردّ FormSubmit داخل الإطار لا يُقرأ من موقعنا، فاكتمال
        // تحميله أو مرور 8 ثوانٍ على الإرسال يكفي لإعلان الوصول.
        successTimer = window.setTimeout(succeed, 8000);
        errorTimer = window.setTimeout(fail, 25000);
        return;
      }
      succeed();
    });

    document.body.appendChild(iframe);
    document.body.appendChild(form);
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
