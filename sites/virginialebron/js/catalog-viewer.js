/* In-card catalog viewer (OKUNAMI U-MUVO cards). Master copy: sites/virginialebron/js/catalog-viewer.js.
   Any link to the built-in One More catalog (files/one-more-catalog-en.pdf / -es.pdf, or the older
   files/catalog-en.pdf / -es.pdf names) opens here,
   inside the card, instead of a separate PDF tab: pages shown one under the other, press a page to
   read it up close, big "Back to the card" button, and the phone's own back gesture closes it.
   A catalog the owner uploads from the back office (another address) still opens as a normal PDF. */
(function () {
  "use strict";
  var PAGES = 26, DIR = "images/catalog/", V = "1";
  var T = {
    en: { back: "Back to the card", title: "U-MUVO catalog", sub: "One More International. Press a page to read it up close, or turn your phone sideways for bigger pages.",
          dl: "Download the PDF", page: "Page", close: "Close", zhint: "Move the page with your finger", lang: "Catalog language" },
    es: { back: "Volver a la tarjeta", title: "Catálogo U-MUVO", sub: "One More International. Presiona una página para leerla de cerca, o pon el teléfono de lado para verlas más grandes.",
          dl: "Descargar el PDF", page: "Página", close: "Cerrar", zhint: "Mueve la página con el dedo", lang: "Idioma del catálogo" }
  };
  var RX = /\/files\/((?:one-more-)?catalog)-(en|es)\.pdf$/;
  var ui = "en", cat = "en", base = "one-more-catalog", opener = null, pushed = 0, saved = { en: 0, es: 0 };

  function cardLang() { var c = document.querySelector(".card"); return c && c.dataset.lang === "es" ? "es" : "en"; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var ICO = {
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    dl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  var cv = document.createElement("div");
  cv.className = "cv"; cv.hidden = true; cv.setAttribute("role", "dialog"); cv.setAttribute("aria-modal", "true");
  var zm = document.createElement("div");
  zm.className = "cv-zoom"; zm.hidden = true; zm.setAttribute("role", "dialog"); zm.setAttribute("aria-modal", "true");
  document.body.appendChild(cv); document.body.appendChild(zm);

  function render() {
    var t = T[ui];
    cv.setAttribute("aria-label", t.title);
    var pages = "";
    for (var i = 1; i <= PAGES; i++) {
      var n = (i < 10 ? "0" : "") + i, sm = DIR + cat + "-" + n + "-sm.webp?v=" + V, lg = DIR + cat + "-" + n + "-lg.webp?v=" + V;
      pages += '<button class="cv-page" type="button" data-lg="' + lg + '" aria-label="' + esc(t.page + " " + i) + '">' +
        '<img src="' + sm + '" srcset="' + sm + ' 900w, ' + lg + ' 1800w" sizes="(min-width:924px) 900px, calc(100vw - 24px)" width="1820" height="1286" alt="' +
        esc(t.title + ", " + t.page.toLowerCase() + " " + i) + '"' + (i > 2 ? ' loading="lazy"' : "") + ' decoding="async">' +
        '<span class="cv-num">' + i + "</span></button>";
    }
    cv.innerHTML =
      '<div class="cv-bar"><button class="cv-back" type="button" data-cv-close>' + ICO.left + esc(t.back) + "</button>" +
      '<span class="cv-sp"></span>' +
      '<div class="cv-lang" role="group" aria-label="' + esc(t.lang) + '"><button type="button" data-cv-lang="en" aria-pressed="' + (cat === "en") + '">EN</button>' +
      '<button type="button" data-cv-lang="es" aria-pressed="' + (cat === "es") + '">ES</button></div>' +
      '<a class="cv-dl" href="files/' + base + "-" + cat + '.pdf" target="_blank" rel="noopener" data-cv-pdf aria-label="' + esc(t.dl) + '">' + ICO.dl + "</a></div>" +
      '<div class="cv-scroll"><div class="cv-head"><h2>' + esc(t.title) + "</h2><p>" + esc(t.sub) + "</p></div>" +
      '<div class="cv-pages">' + pages + "</div>" +
      '<div class="cv-end"><button class="cv-back" type="button" data-cv-close>' + ICO.left + esc(t.back) + "</button></div></div>";
  }
  function scroller() { return cv.querySelector(".cv-scroll"); }

  function open(lang, from, name) {
    if (!cv.hidden) return;
    ui = cardLang(); cat = lang; base = name || base; opener = from || document.activeElement;
    render(); cv.hidden = false;
    document.documentElement.classList.add("cv-open");
    scroller().scrollTop = saved[cat] || 0;
    try { history.pushState({ cv: 1 }, ""); pushed = 1; } catch (e) { pushed = 0; }
    var b = cv.querySelector(".cv-back"); if (b) b.focus();
  }
  function hide() {
    if (cv.hidden) return;
    zoomHide();
    saved[cat] = scroller().scrollTop;
    cv.hidden = true; cv.innerHTML = "";
    document.documentElement.classList.remove("cv-open");
    if (opener && opener.focus && document.contains(opener)) { try { opener.focus({ preventScroll: true }); } catch (e) { opener.focus(); } }
  }
  function close() {
    if (!zm.hidden) return zoomClose();
    if (pushed && history.state && history.state.cv) { history.back(); return; }   /* popstate hides it */
    pushed = 0; hide();
  }

  function zoomOpen(btn, ev) {
    var t = T[ui], r = btn.getBoundingClientRect();
    var fx = ev && ev.clientX ? (ev.clientX - r.left) / r.width : .5, fy = ev && ev.clientY ? (ev.clientY - r.top) / r.height : .5;
    zm.setAttribute("aria-label", btn.getAttribute("aria-label"));
    zm.innerHTML = '<button class="cv-zx" type="button" data-cv-zclose>' + ICO.x + esc(t.close) + '</button><img alt="' + esc(btn.querySelector("img").alt) + '"><span class="cv-zhint">' + esc(t.zhint) + "</span>";
    var img = zm.querySelector("img"); zm.hidden = false;
    function center() { zm.scrollLeft = Math.max(0, img.offsetWidth * fx - zm.clientWidth / 2); zm.scrollTop = Math.max(0, img.offsetHeight * fy - zm.clientHeight / 2); }
    img.onload = center; img.src = btn.dataset.lg; center();
    try { history.pushState({ cv: 2 }, ""); } catch (e) {}
    zm.querySelector(".cv-zx").focus();
    setTimeout(function () { var h = zm.querySelector(".cv-zhint"); if (h) h.style.opacity = "0"; }, 2600);
  }
  function zoomHide() { if (zm.hidden) return; zm.hidden = true; zm.innerHTML = ""; }
  function zoomClose() {
    if (history.state && history.state.cv === 2) { history.back(); return; }
    zoomHide();
  }

  window.addEventListener("popstate", function (e) {
    var s = e.state && e.state.cv;
    if (s === 1) { zoomHide(); return; }
    if (!s) { pushed = 0; hide(); }
  });

  /* Every link to the built-in catalog opens here: cover, both pills, product sheets, quiz results. */
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.hasAttribute("data-cv-pdf")) return;
    var m; try { m = new URL(a.href, location.href).pathname.match(RX); } catch (x) { m = null; }
    if (!m) return;
    e.preventDefault();
    open(m[2], a, m[1]);
  }, true);

  cv.addEventListener("click", function (e) {
    if (e.target.closest("[data-cv-close]")) return close();
    var l = e.target.closest("[data-cv-lang]");
    if (l) { var n = l.getAttribute("data-cv-lang"); if (n !== cat) { saved[cat] = scroller().scrollTop; cat = n; render(); scroller().scrollTop = saved[cat] || 0; cv.querySelector('[data-cv-lang="' + n + '"]').focus(); } return; }
    var p = e.target.closest(".cv-page"); if (p) zoomOpen(p, e);
  });
  zm.addEventListener("click", function (e) { if (e.target.closest("[data-cv-zclose]")) zoomClose(); });

  document.addEventListener("keydown", function (e) {
    if (cv.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === "Tab") {   /* keep focus inside the open layer */
      var box = zm.hidden ? cv : zm, f = box.querySelectorAll("button, a[href]");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!box.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  }, true);
})();
