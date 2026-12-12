/* Lashes on Me proposal: back office DEMO.
   (c) Finesse Media LLC. All rights reserved.
   Press and hold the logo for 5 seconds -> PIN pad (demo PIN 1234) -> back office with sample stats,
   quick edits and guided tips. Nothing here is saved: it only shows Eydie what her real back office does. */
(function () {
  "use strict";
  var HOLD_MS = 5000, SHOW_RING_AFTER = 900, PIN = "1234";
  var lang = "en";
  var TX = {
    en: {
      hold: "Keep holding", title: "Owner access", enter: "Enter your PIN", demoPin: "Demo PIN: 1234", wrong: "That PIN didn't match. Try 1234 for the demo.",
      cancel: "Cancel", del: "Delete", opening: "Opening your back office",
      office: "Back office", demo: "Demo", close: "Close", help: "Tips", stats: "Stats", edit: "Edit card",
      d7: "Last 7 days", d30: "Last 30 days", views: "Card views", saves: "Contacts saved", books: "Book presses", shares: "Shares",
      perDay: "Views per day", top: "Most booked from your card", from: "How people found your card",
      qr: "QR code scan", ig: "Instagram link", link: "Shared link",
      status: "Status", s1: "Taking new clients", s2: "Booked up this week", s3: "On vacation",
      banner: "Announcement banner", bannerOn: "Show it on my card", bannerPh: "Holiday special: 15% off lash lifts through December 31",
      hours: "Business hours", closed: "Closed", ig2: "Instagram", booking: "Booking link", bookingNote: "Booksy. Each service opens already selected.",
      media: "Profile photo or video", change: "Change photo or video", preview: "Preview on my card", reset: "Undo demo changes",
      demoNote: "This is a demo. Changes show on the card so you can see them, but nothing is saved.",
      notSaved: "Demo: in your real back office this would upload your new photo or video.", applied: "Showing your changes on the card. Close the back office to see them.",
      undone: "Demo changes removed.",
      next: "Next", back: "Back", done: "Got it", skip: "Skip tips",
      t0h: "Welcome, Eydie", t0: "This is the back office that comes with your card. Only you can open it: press and hold your logo for 5 seconds and enter your PIN. Let me show you around. It takes about a minute.",
      t1h: "Your numbers", t1: "See how many people viewed your card, saved your contact, pressed Book or shared it.",
      t2h: "What people book", t2: "Your most booked services and how people found your card: QR code, Instagram or a shared link.",
      t3h: "Edit your card", t3: "Change your status, post a special, update your hours or your photo. It shows on your card right away.",
      t4h: "Tips anytime", t4: "Press the question mark button to see this walkthrough again.",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    },
    es: {
      hold: "Sigue presionando", title: "Acceso de la dueña", enter: "Escribe tu PIN", demoPin: "PIN de prueba: 1234", wrong: "Ese PIN no coincide. Usa 1234 para la prueba.",
      cancel: "Cancelar", del: "Borrar", opening: "Abriendo tu panel",
      office: "Tu panel", demo: "Prueba", close: "Cerrar", help: "Consejos", stats: "Estadísticas", edit: "Editar tarjeta",
      d7: "Últimos 7 días", d30: "Últimos 30 días", views: "Visitas", saves: "Contactos guardados", books: "Reservas iniciadas", shares: "Veces compartida",
      perDay: "Visitas por día", top: "Lo más reservado desde tu tarjeta", from: "Cómo encontraron tu tarjeta",
      qr: "Código QR", ig: "Enlace de Instagram", link: "Enlace compartido",
      status: "Estado", s1: "Aceptando clientas nuevas", s2: "Agenda llena esta semana", s3: "De vacaciones",
      banner: "Anuncio", bannerOn: "Mostrarlo en mi tarjeta", bannerPh: "Especial de temporada: 15% de descuento en lash lift hasta el 31 de diciembre",
      hours: "Horario", closed: "Cerrado", ig2: "Instagram", booking: "Enlace de reservas", bookingNote: "Booksy. Cada servicio se abre ya seleccionado.",
      media: "Foto o video de perfil", change: "Cambiar foto o video", preview: "Ver en mi tarjeta", reset: "Quitar cambios de prueba",
      demoNote: "Esto es una prueba. Los cambios se ven en la tarjeta para que los veas, pero no se guardan.",
      notSaved: "Prueba: en tu panel real aquí subirías tu nueva foto o video.", applied: "Tus cambios ya se ven en la tarjeta. Cierra el panel para verlos.",
      undone: "Cambios de prueba quitados.",
      next: "Siguiente", back: "Atrás", done: "Entendido", skip: "Saltar consejos",
      t0h: "Bienvenida, Eydie", t0: "Este es el panel privado que viene con tu tarjeta. Solo tú puedes abrirlo: mantén presionado tu logo 5 segundos y escribe tu PIN. Te muestro cómo funciona. Toma como un minuto.",
      t1h: "Tus números", t1: "Mira cuántas personas vieron tu tarjeta, guardaron tu contacto, presionaron Reservar o la compartieron.",
      t2h: "Lo que reservan", t2: "Tus servicios más reservados y cómo encontraron tu tarjeta: código QR, Instagram o un enlace compartido.",
      t3h: "Edita tu tarjeta", t3: "Cambia tu estado, publica un especial, actualiza tu horario o tu foto. Se ve en tu tarjeta al instante.",
      t4h: "Consejos cuando quieras", t4: "Presiona el botón del signo de pregunta para ver este recorrido otra vez.",
      days: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
    }
  };
  function t(k) { return TX[lang][k]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function cardLang() { var c = document.querySelector("main.card:not([hidden])"); return c && c.dataset.lang === "es" ? "es" : "en"; }

  /* sample data */
  var DATA = {
    d7: { views: 312, saves: 47, books: 68, shares: 19, perDay: [31, 38, 29, 44, 57, 71, 42] },
    d30: { views: 1284, saves: 186, books: 271, shares: 74, perDay: [212, 268, 301, 503] }
  };
  var TOP = [["Hybrid set", 21], ["Classic fill (2 weeks)", 16], ["Lash lift and tint", 12], ["Brow lamination", 9], ["Teeth whitening", 6]];
  var FROM = [["qr", 41], ["ig", 33], ["link", 26]];
  var HOURS = [["10:00 AM", "7:00 PM"], ["10:00 AM", "7:00 PM"], ["10:00 AM", "7:00 PM"], ["10:00 AM", "7:00 PM"], ["9:00 AM", "6:00 PM"], ["9:00 AM", "3:00 PM"], null];
  var TIMES = []; (function () { for (var h = 7; h <= 21; h++) [0, 30].forEach(function (m) { var hh = h % 12 || 12; TIMES.push(hh + ":" + (m ? "30" : "00") + " " + (h < 12 ? "AM" : "PM")); }); })();

  var state = { range: "d7", tab: "stats", status: "s1", bannerOn: true, banner: "", ig: "@lashesonme.please" };

  /* ---------- hold the logo ---------- */
  var SEL = "main.card .logo, main.card .medal";
  var ring = null, tip = null, timer = null, raf = null, start = 0, fired = false, swallow = false, holding = false, sx = 0, sy = 0, target = null;
  function place() {
    if (!ring || !target) return;
    var r = target.getBoundingClientRect(), size = Math.min(Math.max(r.width, r.height) + 22, 240);
    ring.style.left = (r.left + r.width / 2 - size / 2) + "px"; ring.style.top = (r.top + r.height / 2 - size / 2) + "px";
    ring.style.width = ring.style.height = size + "px";
    var half = (tip.offsetWidth || 120) / 2 + 8;
    tip.style.left = Math.min(Math.max(r.left + r.width / 2, half), window.innerWidth - half) + "px";
    tip.style.top = Math.min(r.top + r.height / 2 + size / 2 + 10, window.innerHeight - 50) + "px";
  }
  function build() {
    if (ring) return;
    ring = document.createElement("div"); ring.className = "ob-ring"; ring.setAttribute("aria-hidden", "true");
    ring.innerHTML = '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" class="obr-bg"/><circle cx="24" cy="24" r="21" class="obr-fg" pathLength="100"/></svg>';
    tip = document.createElement("div"); tip.className = "ob-holdtip"; tip.setAttribute("aria-hidden", "true");
    document.body.appendChild(ring); document.body.appendChild(tip);
  }
  function resetHold() {
    clearTimeout(timer); cancelAnimationFrame(raf); timer = null; holding = false;
    if (ring) { ring.classList.remove("on"); tip.classList.remove("on"); ring.querySelector(".obr-fg").style.strokeDashoffset = "100"; }
  }
  function tick() {
    var el = Date.now() - start;
    if (el > SHOW_RING_AFTER) {
      build(); lang = cardLang(); tip.textContent = t("hold");
      ring.classList.add("on"); tip.classList.add("on"); place();
      ring.querySelector(".obr-fg").style.strokeDashoffset = String(100 - Math.min(100, (el - SHOW_RING_AFTER) / (HOLD_MS - SHOW_RING_AFTER) * 100));
    }
    raf = requestAnimationFrame(tick);
  }
  document.addEventListener("pointerdown", function (e) {
    var lg = e.target.closest && e.target.closest(SEL);
    if (!lg || (e.button !== undefined && e.button !== 0)) return;
    if (e.pointerType && e.pointerType !== "mouse" && lg.setPointerCapture) { try { lg.setPointerCapture(e.pointerId); } catch (x) {} }
    resetHold(); target = lg; holding = true; fired = false; sx = e.clientX; sy = e.clientY; start = Date.now();
    raf = requestAnimationFrame(tick);
    timer = setTimeout(function () {
      fired = true; swallow = true; resetHold();
      if (navigator.vibrate) { try { navigator.vibrate(40); } catch (x) {} }
      openPad();
    }, HOLD_MS);
  });
  document.addEventListener("pointermove", function (e) {
    if (!holding || fired) return;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (dx * dx + dy * dy > 28 * 28) resetHold();
  });
  ["pointerup", "pointercancel"].forEach(function (ev) { document.addEventListener(ev, function () { if (holding && !fired) resetHold(); }); });
  document.addEventListener("click", function (e) { if (swallow && e.target.closest && e.target.closest(SEL)) { e.preventDefault(); e.stopImmediatePropagation(); swallow = false; } }, true);
  document.addEventListener("contextmenu", function (e) { if (e.target.closest && e.target.closest(SEL)) e.preventDefault(); });
  window.addEventListener("scroll", function () { if (holding) place(); }, { passive: true });

  /* ---------- shared layer helpers ---------- */
  var layer = null, lastFocus = null, mode = null;
  function openLayer(cls, label) {
    lastFocus = document.activeElement;
    layer = document.createElement("div"); layer.className = cls;
    layer.setAttribute("role", "dialog"); layer.setAttribute("aria-modal", "true"); layer.setAttribute("aria-label", label);
    document.body.appendChild(layer); document.body.classList.add("ob-lock");
  }
  function closeLayer() {
    if (!layer) return;
    endTour(); layer.remove(); layer = null; mode = null; document.body.classList.remove("ob-lock");
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (x) {}
  }
  function focusables() { return Array.prototype.filter.call(layer.querySelectorAll("button,input,select,textarea,[href]"), function (el) { return !el.disabled && el.offsetParent !== null; }); }

  /* ---------- PIN pad ---------- */
  var entry = "";
  function openPad() {
    lang = cardLang(); entry = ""; mode = "pad";
    openLayer("ob-gate", t("title")); renderPad();
    var k = layer.querySelector(".ob-k"); if (k) k.focus();
  }
  function renderPad(msg, bad) {
    var dots = ""; for (var i = 0; i < 4; i++) dots += '<i class="' + (i < entry.length ? "on" : "") + '"></i>';
    var keys = "";
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].forEach(function (k) {
      if (!k) { keys += "<span></span>"; return; }
      keys += k === "del"
        ? '<button type="button" class="ob-k ob-k-del" data-ok="del" aria-label="' + t("del") + '"><svg viewBox="0 0 24 24"><path d="M9 6h11v12H9l-5-6z"/><path d="M12 10l4 4M16 10l-4 4"/></svg></button>'
        : '<button type="button" class="ob-k" data-ok="' + k + '">' + k + "</button>";
    });
    layer.innerHTML = '<div class="ob-gcard"><img class="ob-glogo" src="images/logo.png" alt="" width="720" height="545">' +
      "<h2>" + t("title") + '</h2><p class="ob-gsub">' + t("enter") + "</p>" +
      '<div class="ob-dots' + (bad ? " shake" : "") + '" aria-label="' + entry.length + ' / 4">' + dots + "</div>" +
      '<p class="ob-gmsg" role="status" aria-live="polite">' + (msg || t("demoPin")) + "</p>" +
      '<div class="ob-keys">' + keys + '</div><button type="button" class="ob-gcancel" data-ok="cancel">' + t("cancel") + "</button></div>";
  }
  function press(k) {
    if (k === "cancel") return closeLayer();
    if (k === "del") { entry = entry.slice(0, -1); renderPad(); return; }
    if (entry.length >= 4) return;
    entry += k; renderPad();
    if (entry.length === 4) {
      if (entry === PIN) {
        layer.querySelector(".ob-gcard").innerHTML = '<div class="ob-go"><span class="ob-spin"></span>' + t("opening") + "</div>";
        setTimeout(function () { closeLayer(); openOffice(); }, 450);
      } else {
        entry = ""; if (navigator.vibrate) { try { navigator.vibrate([30, 40, 30]); } catch (x) {} }
        renderPad(t("wrong"), true);
      }
    }
  }

  /* ---------- back office ---------- */
  function openOffice(fromButton) {
    lang = cardLang(); mode = "office"; state.tab = "stats";
    if (!state.banner) state.banner = t("bannerPh");
    openLayer("ob-office", t("office")); renderOffice();
    var x = layer.querySelector("[data-ob=close]"); if (x) x.focus();
    var seen = false; try { seen = sessionStorage.getItem("lom-ob-tips") === "1"; } catch (e) {}
    if (!seen) { try { sessionStorage.setItem("lom-ob-tips", "1"); } catch (e) {} setTimeout(function () { startTour(); }, 350); }
  }
  window.LOM_OPEN_OFFICE = openOffice;

  function kpi(k, v) { return '<div class="ob-kpi" data-kpi="' + k + '"><b>' + v.toLocaleString("en-US") + "</b><span>" + t(k) + "</span></div>"; }
  function chart() {
    var d = DATA[state.range].perDay, max = Math.max.apply(null, d), labels;
    if (state.range === "d7") labels = t("days");
    else labels = lang === "es" ? ["Sem 1", "Sem 2", "Sem 3", "Sem 4"] : ["Week 1", "Week 2", "Week 3", "Week 4"];
    var bars = d.map(function (v, i) {
      return '<div class="ob-bar"><em>' + v + '</em><i style="height:' + Math.round(v / max * 100) + '%"></i><small>' + labels[i] + "</small></div>";
    }).join("");
    return '<div class="ob-chart" role="img" aria-label="' + esc(t("perDay")) + ": " + d.join(", ") + '">' + bars + "</div>";
  }
  function statsHTML() {
    var d = DATA[state.range];
    return '<div class="ob-range" role="group">' +
      ["d7", "d30"].map(function (r) { return '<button type="button" class="ob-chip' + (state.range === r ? " on" : "") + '" data-ob-range="' + r + '" aria-pressed="' + (state.range === r) + '">' + t(r) + "</button>"; }).join("") + "</div>" +
      '<div class="ob-kpis" id="obKpis">' + kpi("views", d.views) + kpi("saves", d.saves) + kpi("books", d.books) + kpi("shares", d.shares) + "</div>" +
      '<section class="ob-panel"><h3>' + (state.range === "d7" ? t("perDay") : (lang === "es" ? "Visitas por semana" : "Views per week")) + "</h3>" + chart() + "</section>" +
      '<section class="ob-panel" id="obTop"><h3>' + t("top") + '</h3><ol class="ob-top">' +
      TOP.map(function (r) { var n = state.range === "d7" ? r[1] : r[1] * 4; return "<li><span>" + esc(r[0]) + "</span><b>" + n + "</b></li>"; }).join("") + "</ol>" +
      "<h3>" + t("from") + '</h3><ul class="ob-from">' +
      FROM.map(function (r) { return '<li><span>' + t(r[0]) + '</span><span class="ob-meter"><i style="width:' + r[1] + '%"></i></span><b>' + r[1] + "%</b></li>"; }).join("") + "</ul></section>";
  }
  function timeSel(v, label) {
    return '<select aria-label="' + esc(label) + '">' + TIMES.map(function (x) { return "<option" + (x === v ? " selected" : "") + ">" + x + "</option>"; }).join("") + "</select>";
  }
  function editHTML() {
    var days = t("days");
    return '<p class="ob-note">' + t("demoNote") + "</p>" +
      '<section class="ob-panel" id="obStatus"><h3>' + t("status") + '</h3><div class="ob-seg" role="radiogroup" aria-label="' + esc(t("status")) + '">' +
      ["s1", "s2", "s3"].map(function (s) { return '<button type="button" role="radio" aria-checked="' + (state.status === s) + '" class="' + (state.status === s ? "on" : "") + '" data-ob-status="' + s + '">' + t(s) + "</button>"; }).join("") + "</div></section>" +
      '<section class="ob-panel"><h3>' + t("banner") + '</h3><textarea id="obBanner" rows="2" maxlength="120" aria-label="' + esc(t("banner")) + '">' + esc(state.banner) + "</textarea>" +
      '<label class="ob-switch"><input type="checkbox" id="obBannerOn"' + (state.bannerOn ? " checked" : "") + '><span></span>' + t("bannerOn") + "</label></section>" +
      '<section class="ob-panel"><h3>' + t("hours") + '</h3><ul class="ob-hours">' +
      HOURS.map(function (h, i) {
        return "<li><b>" + days[i] + "</b>" + (h ? timeSel(h[0], days[i] + " open") + "<span>&ndash;</span>" + timeSel(h[1], days[i] + " close") : '<span class="ob-closed">' + t("closed") + "</span>") + "</li>";
      }).join("") + "</ul></section>" +
      '<section class="ob-panel"><h3>' + t("media") + '</h3><div class="ob-media"><video muted playsinline loop autoplay poster="images/eydie-live.jpg?v=3" width="540" height="676"><source src="images/eydie-live.mp4?v=3" type="video/mp4"></video>' +
      '<button type="button" class="ob-btn ghost" data-ob="media">' + t("change") + "</button></div></section>" +
      '<section class="ob-panel"><h3>' + t("ig2") + '</h3><input type="text" id="obIg" value="' + esc(state.ig) + '" aria-label="' + esc(t("ig2")) + '" autocomplete="off">' +
      "<h3>" + t("booking") + '</h3><p class="ob-fixed">booksy.com &middot; Lashes on Me, Please!</p><p class="ob-small">' + t("bookingNote") + "</p></section>" +
      '<div class="ob-actions"><button type="button" class="ob-btn" data-ob="apply">' + t("preview") + '</button><button type="button" class="ob-btn ghost" data-ob="undo">' + t("reset") + "</button></div>";
  }
  function renderOffice() {
    layer.innerHTML = '<div class="ob-shell">' +
      '<header class="ob-top-bar"><img src="images/icon-192.png" alt="" width="40" height="40"><div class="ob-ttl"><b>' + t("office") + '</b><span class="ob-pill">' + t("demo") + "</span></div>" +
      '<button type="button" class="ob-ico" data-ob="lang" aria-label="' + (lang === "es" ? "Switch to English" : "Cambiar a español") + '">' + (lang === "es" ? "EN" : "ES") + "</button>" +
      '<button type="button" class="ob-ico" data-ob="tips" id="obTips" aria-label="' + t("help") + '"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8"/><path d="M12 17.2v.1"/></svg></button>' +
      '<button type="button" class="ob-ico" data-ob="close" aria-label="' + t("close") + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<nav class="ob-tabs" role="tablist">' +
      ["stats", "edit"].map(function (k) { return '<button type="button" role="tab" id="obTab-' + k + '" aria-selected="' + (state.tab === k) + '" class="' + (state.tab === k ? "on" : "") + '" data-ob-tab="' + k + '">' + t(k) + "</button>"; }).join("") + "</nav>" +
      '<div class="ob-body" role="tabpanel">' + (state.tab === "stats" ? statsHTML() : editHTML()) + "</div></div>";
  }

  /* demo edits shown on the card */
  function clearCardDemo() { document.querySelectorAll(".ob-cardnote").forEach(function (n) { n.remove(); }); }
  function applyToCards() {
    clearCardDemo();
    var esL = lang === "es", stTxt = t(state.status);
    document.querySelectorAll("main.card").forEach(function (card) {
      var host = card.querySelector(".railmain") || card;
      var n = document.createElement("div"); n.className = "ob-cardnote";
      n.innerHTML = '<span class="ob-dot ' + state.status + '"></span><b>' + esc(stTxt) + "</b>" + (state.bannerOn && state.banner ? '<p>' + esc(state.banner) + "</p>" : "") +
        '<small>' + (esL ? "Vista previa del panel" : "Back office preview") + "</small>";
      host.insertBefore(n, host.firstChild);
    });
  }

  function toast(msg) {
    var el = document.getElementById("toast"); if (!el) return;
    el.textContent = msg; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { el.hidden = true; }, 3200);
  }

  function readEdits() {
    if (!layer) return;
    var b = layer.querySelector("#obBanner"), on = layer.querySelector("#obBannerOn"), ig = layer.querySelector("#obIg");
    if (b) state.banner = b.value; if (on) state.bannerOn = on.checked; if (ig) state.ig = ig.value;
  }

  document.addEventListener("click", function (e) {
    if (!layer) return;
    if (mode === "pad") { var k = e.target.closest("[data-ok]"); if (k) { e.preventDefault(); press(k.getAttribute("data-ok")); } return; }
    if (mode !== "office") return;
    var el = e.target.closest("[data-ob],[data-ob-tab],[data-ob-range],[data-ob-status],[data-tour]");
    if (!el) return;
    if (el.hasAttribute("data-tour")) { tourGo(el.getAttribute("data-tour")); return; }
    readEdits();
    if (el.hasAttribute("data-ob-tab")) { state.tab = el.getAttribute("data-ob-tab"); renderOffice(); layer.querySelector("#obTab-" + state.tab).focus(); return; }
    if (el.hasAttribute("data-ob-range")) { state.range = el.getAttribute("data-ob-range"); renderOffice(); layer.querySelector('[data-ob-range="' + state.range + '"]').focus(); return; }
    if (el.hasAttribute("data-ob-status")) { state.status = el.getAttribute("data-ob-status"); renderOffice(); layer.querySelector('[data-ob-status="' + state.status + '"]').focus(); return; }
    var a = el.getAttribute("data-ob");
    if (a === "close") closeLayer();
    else if (a === "lang") { lang = lang === "es" ? "en" : "es"; if (state.banner === TX[lang === "es" ? "en" : "es"].bannerPh) state.banner = t("bannerPh"); renderOffice(); layer.querySelector('[data-ob="lang"]').focus(); }
    else if (a === "tips") startTour();
    else if (a === "media") toast(t("notSaved"));
    else if (a === "apply") { applyToCards(); toast(t("applied")); }
    else if (a === "undo") { clearCardDemo(); toast(t("undone")); }
  });

  document.addEventListener("keydown", function (e) {
    if (!layer) return;
    if (mode === "pad") {
      if (e.key === "Escape") closeLayer();
      else if (/^[0-9]$/.test(e.key)) { press(e.key); e.preventDefault(); }
      else if (e.key === "Backspace") { press("del"); e.preventDefault(); }
      return;
    }
    if (e.key === "Escape") { if (tour) endTour(); else closeLayer(); return; }
    if (e.key === "Tab") {
      var f = focusables(); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });

  /* ---------- guided tips ---------- */
  var tour = null, step = 0;
  var STEPS = [
    { h: "t0h", d: "t0", sel: null, tab: "stats" },
    { h: "t1h", d: "t1", sel: "#obKpis", tab: "stats" },
    { h: "t2h", d: "t2", sel: "#obTop", tab: "stats" },
    { h: "t3h", d: "t3", sel: "#obStatus", tab: "edit" },
    { h: "t4h", d: "t4", sel: "#obTips", tab: null }
  ];
  function startTour() { if (!layer || mode !== "office") return; endTour(); step = 0; tour = document.createElement("div"); tour.className = "ob-tour"; layer.appendChild(tour); showStep(); }
  function endTour() { if (tour) { tour.remove(); tour = null; } }
  function tourGo(a) {
    if (a === "skip" || (a === "next" && step === STEPS.length - 1)) { endTour(); state.tab = "stats"; renderOffice(); return; }
    step += a === "next" ? 1 : -1; showStep();
  }
  function showStep() {
    var s = STEPS[step];
    if (s.tab && state.tab !== s.tab) { state.tab = s.tab; var keep = tour; renderOffice(); layer.appendChild(keep); }
    var el = s.sel ? layer.querySelector(s.sel) : null;
    if (el) el.scrollIntoView({ block: "center" });
    var last = step === STEPS.length - 1;
    tour.innerHTML = '<div class="ob-hole' + (el ? "" : " none") + '"></div><div class="ob-tbox' + (el ? "" : " center") + '" role="dialog" aria-live="polite">' +
      '<p class="ob-tcount">' + (step + 1) + " / " + STEPS.length + "</p><h4>" + t(s.h) + "</h4><p>" + t(s.d) + "</p>" +
      '<div class="ob-tnav">' + (step ? '<button type="button" class="ob-btn ghost sm" data-tour="back">' + t("back") + "</button>" : '<button type="button" class="ob-btn ghost sm" data-tour="skip">' + t("skip") + "</button>") +
      '<button type="button" class="ob-btn sm" data-tour="next">' + (last ? t("done") : t("next")) + "</button></div></div>";
    requestAnimationFrame(function () {
      if (!tour) return;
      var hole = tour.querySelector(".ob-hole"), box = tour.querySelector(".ob-tbox");
      if (el) {
        var r = el.getBoundingClientRect();
        hole.style.left = (r.left - 6) + "px"; hole.style.top = (r.top - 6) + "px"; hole.style.width = (r.width + 12) + "px"; hole.style.height = (r.height + 12) + "px";
        var below = r.bottom + 14 + box.offsetHeight < window.innerHeight;
        box.style.top = (below ? r.bottom + 14 : Math.max(12, r.top - box.offsetHeight - 14)) + "px";
      }
      var n = tour.querySelector('[data-tour="next"]'); if (n) n.focus();
    });
  }
  window.addEventListener("resize", function () { if (tour) showStep(); });

  /* footer button opens the demo straight away (no PIN) */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-office-demo]");
    if (b) { e.preventDefault(); if (!layer) openOffice(true); }
  });
})();
