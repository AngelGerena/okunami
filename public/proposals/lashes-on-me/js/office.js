/* Lashes on Me: Eydie's back office (OKUNAMI card back office).
   (c) Finesse Media LLC. All rights reserved.
   Visitors: the card loads Eydie's saved changes (status, announcement, hours, Instagram) and counts
   anonymous events (views, contact saves, Book presses, shares) so she sees real stats.
   Eydie: press and hold the logo for 5 seconds (or the footer button), enter her PIN, and the back
   office opens. PIN checks, sessions, saves and stats all run on the server (cb_* functions). */
(function () {
  "use strict";
  var C = window.CB_CONFIG, rpc = window.cbRpc;
  if (!C || !rpc) return;
  var HOLD_MS = 5000, SHOW_RING_AFTER = 900, TOKEN_KEY = "lom-cb-token";
  var lang = "en";
  var DAYS_EN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], DAYS_ES = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  var TX = {
    en: {
      hold: "Keep holding", title: "Owner access", enter: "Enter your PIN", wrong: "That PIN didn't match. Try again.",
      locked: "Too many tries. Try again in {m} minutes.", offline: "Couldn't reach your back office. Check your connection and try again.",
      cancel: "Cancel", del: "Delete", opening: "Opening your back office",
      office: "Back office", close: "Close", help: "Tips", stats: "Stats", edit: "Edit card",
      d7: "Last 7 days", d30: "Last 30 days", views: "Card views", saves: "Contacts saved", books: "Book presses", shares: "Shares",
      perDay: "Views per day", perWeek: "Views per week", top: "Most booked from your card", from: "How people found your card",
      qr: "QR code scan", ig: "Instagram link", link: "Shared link", none: "Nothing yet. Share your card and your numbers show up here.",
      loading: "Loading your numbers", statsErr: "Couldn't load your stats. Try again in a moment.", retry: "Try again",
      status: "Status", s1: "Taking new clients", s2: "Booked up this week", s3: "On vacation", showStatus: "Show my status on my card",
      banner: "Announcement", bannerOn: "Show it on my card", bannerPh: "Example: Holiday special, 15% off lash lifts through December 31",
      hours: "Business hours", hoursOn: "Show today's hours on my card", closed: "Closed", open: "Open",
      ig2: "Instagram", igNote: "Your username, without the @.",
      booking: "Booking", bookingNote: "Booksy. Each service on your card opens already selected.",
      media: "Profile photo or video", mediaNote: "Want a new photo or live portrait? Send it to Angel and he'll put it on your card.",
      wa: "WhatsApp Angel", sms: "Text Angel",
      save: "Save changes", saving: "Saving", saved: "Saved. Your card is updated.", saveErr: "Couldn't save. Check your connection and try again.",
      unsaved: "You have changes that aren't saved yet.", closeAnyway: "Close anyway?",
      history: "History", historyNote: "Every save is kept. Bring back an earlier version anytime.", restore: "Bring back", original: "Back to the original card",
      restored: "Done. Your card is back to that version.", noHistory: "No saves yet.",
      pin: "Change PIN", pinOld: "Current PIN", pinNew: "New PIN (4 numbers)", pinSave: "Change PIN", pinDone: "PIN changed.", pinWrong: "Current PIN didn't match.", pinFormat: "Use 4 numbers.",
      signout: "Sign out", signedOut: "Signed out.",
      next: "Next", back: "Back", done: "Got it", skip: "Skip tips",
      t0h: "Welcome, Eydie", t0: "This is your back office. Only you can open it: press and hold your logo for 5 seconds and enter your PIN. Let me show you around. It takes about a minute.",
      t1h: "Your numbers", t1: "See how many people viewed your card, saved your contact, pressed Book or shared it.",
      t2h: "What people book", t2: "Your most booked services and how people found your card: QR code, Instagram or a shared link.",
      t3h: "Edit your card", t3: "Change your status, post a special, set your hours. Press Save changes and your card updates right away.",
      t4h: "Tips anytime", t4: "Press the question mark button to see this walkthrough again.",
      todayOpen: "Open today {a} to {b}", todayClosed: "Closed today", opens: "opens", closes: "closes"
    },
    es: {
      hold: "Sigue presionando", title: "Acceso de la dueña", enter: "Escribe tu PIN", wrong: "Ese PIN no coincide. Intenta otra vez.",
      locked: "Demasiados intentos. Intenta de nuevo en {m} minutos.", offline: "No se pudo conectar con tu panel. Revisa tu conexión e intenta otra vez.",
      cancel: "Cancelar", del: "Borrar", opening: "Abriendo tu panel",
      office: "Tu panel", close: "Cerrar", help: "Consejos", stats: "Estadísticas", edit: "Editar tarjeta",
      d7: "Últimos 7 días", d30: "Últimos 30 días", views: "Visitas", saves: "Contactos guardados", books: "Reservas iniciadas", shares: "Veces compartida",
      perDay: "Visitas por día", perWeek: "Visitas por semana", top: "Lo más reservado desde tu tarjeta", from: "Cómo encontraron tu tarjeta",
      qr: "Código QR", ig: "Enlace de Instagram", link: "Enlace compartido", none: "Todavía nada. Comparte tu tarjeta y aquí verás tus números.",
      loading: "Cargando tus números", statsErr: "No se pudieron cargar tus estadísticas. Intenta otra vez en un momento.", retry: "Intentar otra vez",
      status: "Estado", s1: "Aceptando clientas nuevas", s2: "Agenda llena esta semana", s3: "De vacaciones", showStatus: "Mostrar mi estado en mi tarjeta",
      banner: "Anuncio", bannerOn: "Mostrarlo en mi tarjeta", bannerPh: "Ejemplo: Especial de temporada, 15% de descuento en lash lift hasta el 31 de diciembre",
      hours: "Horario", hoursOn: "Mostrar el horario de hoy en mi tarjeta", closed: "Cerrado", open: "Abierto",
      ig2: "Instagram", igNote: "Tu usuario, sin la @.",
      booking: "Reservas", bookingNote: "Booksy. Cada servicio en tu tarjeta se abre ya seleccionado.",
      media: "Foto o video de perfil", mediaNote: "¿Quieres una foto o retrato en vivo nuevo? Mándaselo a Angel y él lo pone en tu tarjeta.",
      wa: "WhatsApp a Angel", sms: "Texto a Angel",
      save: "Guardar cambios", saving: "Guardando", saved: "Guardado. Tu tarjeta ya está al día.", saveErr: "No se pudo guardar. Revisa tu conexión e intenta otra vez.",
      unsaved: "Tienes cambios sin guardar.", closeAnyway: "¿Cerrar de todos modos?",
      history: "Historial", historyNote: "Cada vez que guardas queda una copia. Puedes volver a una versión anterior cuando quieras.", restore: "Volver a esta", original: "Volver a la tarjeta original",
      restored: "Listo. Tu tarjeta volvió a esa versión.", noHistory: "Todavía no has guardado.",
      pin: "Cambiar PIN", pinOld: "PIN actual", pinNew: "PIN nuevo (4 números)", pinSave: "Cambiar PIN", pinDone: "PIN cambiado.", pinWrong: "El PIN actual no coincide.", pinFormat: "Usa 4 números.",
      signout: "Cerrar sesión", signedOut: "Sesión cerrada.",
      next: "Siguiente", back: "Atrás", done: "Entendido", skip: "Saltar consejos",
      t0h: "Bienvenida, Eydie", t0: "Este es tu panel. Solo tú puedes abrirlo: mantén presionado tu logo 5 segundos y escribe tu PIN. Te muestro cómo funciona. Toma como un minuto.",
      t1h: "Tus números", t1: "Mira cuántas personas vieron tu tarjeta, guardaron tu contacto, presionaron Reservar o la compartieron.",
      t2h: "Lo que reservan", t2: "Tus servicios más reservados y cómo encontraron tu tarjeta: código QR, Instagram o un enlace compartido.",
      t3h: "Edita tu tarjeta", t3: "Cambia tu estado, publica un especial, pon tu horario. Presiona Guardar cambios y tu tarjeta se actualiza al instante.",
      t4h: "Consejos cuando quieras", t4: "Presiona el botón del signo de pregunta para ver este recorrido otra vez.",
      todayOpen: "Hoy abierto de {a} a {b}", todayClosed: "Hoy cerrado", opens: "abre", closes: "cierra"
    }
  };
  function t(k, l) { return TX[l || lang][k]; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function cardLang() { var c = document.querySelector("main.card:not([hidden])"); return c && c.dataset.lang === "es" ? "es" : "en"; }
  function token() { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; } }
  function setToken(v) { try { if (v) localStorage.setItem(TOKEN_KEY, v); else localStorage.removeItem(TOKEN_KEY); } catch (e) {} }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }

  /* ---------- times (stored as 24h, always shown in AM/PM) ---------- */
  function ampm(hm) { var p = hm.split(":"), h = +p[0], m = p[1]; return ((h % 12) || 12) + ":" + m + " " + (h < 12 ? "AM" : "PM"); }
  var TIMES = []; for (var hh = 6; hh <= 22; hh++) { TIMES.push((hh < 10 ? "0" : "") + hh + ":00"); if (hh < 22) TIMES.push((hh < 10 ? "0" : "") + hh + ":30"); }
  function validHM(v) { return typeof v === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(v); }

  /* ---------- content: defaults, cleaning, showing it on the card ---------- */
  var ORIGINAL_IG = "lashesonme.please";
  var DEFAULT_HOURS = [{ o: "10:00", c: "19:00" }, { o: "10:00", c: "19:00" }, { o: "10:00", c: "19:00" }, { o: "10:00", c: "19:00" }, { o: "09:00", c: "18:00" }, { o: "09:00", c: "15:00" }, null];
  function blank() { return { status: "s1", showStatus: false, banner: { on: false, text: "" }, hours: null, showHours: false, ig: ORIGINAL_IG }; }
  function cleanContent(d) {
    var c = blank(); d = d && typeof d === "object" ? d : {};
    if (["s1", "s2", "s3"].indexOf(d.status) >= 0) c.status = d.status;
    c.showStatus = !!d.showStatus;
    if (d.banner && typeof d.banner === "object") c.banner = { on: !!d.banner.on, text: String(d.banner.text || "").slice(0, 160) };
    if (Array.isArray(d.hours) && d.hours.length === 7) c.hours = d.hours.map(function (x) { return x && validHM(x.o) && validHM(x.c) && x.o < x.c ? { o: x.o, c: x.c } : null; });
    c.showHours = !!d.showHours && !!c.hours;
    if (typeof d.ig === "string" && /^[A-Za-z0-9._]{1,30}$/.test(d.ig)) c.ig = d.ig;
    return c;
  }
  var live = blank();   // what the card is showing now

  function nyDayIndex() {   // 0 = Monday, Eastern Time
    try { return DAYS_EN.indexOf(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short" }).format(new Date())); }
    catch (e) { return (new Date().getDay() + 6) % 7; }
  }
  function span(en, es) { return '<span data-es="' + esc(es) + '" data-en="' + esc(en) + '">' + esc(en) + "</span>"; }
  function applyToCards(c) {
    live = c;
    document.querySelectorAll(".ob-cardnote").forEach(function (n) { n.remove(); });
    document.querySelectorAll('a[href*="instagram.com/"]').forEach(function (a) {
      if (a.closest(".ob-office")) return;
      a.setAttribute("href", "https://www.instagram.com/" + c.ig + "/");
    });
    document.querySelectorAll("a.more").forEach(function (a) {
      a.childNodes.forEach(function (n) { if (n.nodeType === 3 && /@[\w.]+/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/@[\w.]+/, "@" + c.ig); });
    });
    var parts = [];
    if (c.showStatus) parts.push('<p class="ob-st"><span class="ob-dot ' + c.status + '"></span>' + span(t(c.status, "en"), t(c.status, "es")) + "</p>");
    if (c.showHours && c.hours) {
      var d = c.hours[nyDayIndex()];
      parts.push('<p class="ob-hr">' + (d ? span(t("todayOpen", "en").replace("{a}", ampm(d.o)).replace("{b}", ampm(d.c)), t("todayOpen", "es").replace("{a}", ampm(d.o)).replace("{b}", ampm(d.c)))
                                        : span(t("todayClosed", "en"), t("todayClosed", "es"))) + "</p>");
    }
    if (c.banner.on && c.banner.text.trim()) parts.push('<p class="ob-bn">' + esc(c.banner.text.trim()) + "</p>");
    if (!parts.length) return;
    document.querySelectorAll("main.card").forEach(function (card) {
      var host = card.querySelector(".railmain") || card;
      var n = document.createElement("div"); n.className = "ob-cardnote"; n.setAttribute("role", "status");
      n.innerHTML = parts.join("");
      if (card.dataset.lang === "es") n.querySelectorAll("[data-es]").forEach(function (el) { el.textContent = el.dataset.es; });
      host.insertBefore(n, host.firstChild);
    });
  }
  function loadPublic() {
    if (!window.cbContent) return;
    window.cbContent().then(function (row) { if (row && row.data) applyToCards(cleanContent(row.data)); }).catch(function () {});
  }

  /* ---------- anonymous stats (not counted on Eydie's own phone once she has signed in) ---------- */
  var SRC = (function () {
    var q = new URLSearchParams(location.search), s = (q.get("s") || q.get("src") || "").toLowerCase();
    if (s === "qr") return "qr";
    if (s === "ig" || s === "instagram" || /instagram\.com/i.test(document.referrer || "")) return "ig";
    return "link";
  })();
  function track(kind, detail) {
    if (token()) return;
    try { rpc("cb_event_add", { p_slug: C.slug, p_kind: kind, p_detail: detail || null, p_src: kind === "view" ? SRC : null }).catch(function () {}); } catch (e) {}
  }
  function svcName(el) {
    var v = el.dataset && el.dataset.variant, m = window.SVC || {};
    if (v && m[v]) return m[v];
    var tile = el.closest(".tile");
    var h = tile && tile.querySelector("h3, h4");
    return h ? (h.dataset.en || h.textContent).trim().slice(0, 60) : "";
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-book], [data-req], #pick .mrow, [data-save], [data-share]");
    if (!el || (layer && layer.contains(el))) return;
    if (el.hasAttribute("data-save")) return track("save");
    if (el.hasAttribute("data-share")) return track("share");
    track("book", svcName(el));
  }, true);
  (function () {
    try { if (sessionStorage.getItem("lom-viewed")) return; sessionStorage.setItem("lom-viewed", "1"); } catch (e) {}
    setTimeout(function () { track("view"); }, 1200);
  })();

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
      enter();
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
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-office-demo]");
    if (b) { e.preventDefault(); if (!layer) enter(); }
  });

  /* ---------- layers ---------- */
  var layer = null, lastFocus = null, mode = null, dirty = false;
  function openLayer(cls, label) {
    lastFocus = document.activeElement;
    layer = document.createElement("div"); layer.className = cls;
    layer.setAttribute("role", "dialog"); layer.setAttribute("aria-modal", "true"); layer.setAttribute("aria-label", label);
    document.body.appendChild(layer); document.body.classList.add("ob-lock");
  }
  function closeLayer(force) {
    if (!layer) return;
    if (!force && mode === "office" && dirty && !window.confirm(t("unsaved") + " " + t("closeAnyway"))) return;
    endTour(); layer.remove(); layer = null; mode = null; dirty = false; document.body.classList.remove("ob-lock");
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (x) {}
  }
  function focusables() { return Array.prototype.filter.call(layer.querySelectorAll("button,input,select,textarea,[href]"), function (el) { return !el.disabled && el.offsetParent !== null; }); }
  function toast(msg) {
    var el = document.getElementById("toast"); if (!el) return;
    el.textContent = msg; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { el.hidden = true; }, 3400);
  }

  /* ---------- sign in ---------- */
  function enter() {
    lang = cardLang();
    var tok = token();
    if (!tok) return openPad();
    rpc("cb_me", { p_token: tok }).then(function (r) {
      if (r && r.ok) openOffice(); else { setToken(""); openPad(); }
    }).catch(function () { openPad(); });
  }
  var entry = "", busy = false;
  function openPad() {
    lang = cardLang(); entry = ""; busy = false; mode = "pad";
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
      '<p class="ob-gmsg" role="status" aria-live="polite">' + (msg ? esc(msg) : "&nbsp;") + "</p>" +
      '<div class="ob-keys">' + keys + '</div><button type="button" class="ob-gcancel" data-ok="cancel">' + t("cancel") + "</button></div>";
  }
  function press(k) {
    if (k === "cancel") return closeLayer();
    if (busy) return;
    if (k === "del") { entry = entry.slice(0, -1); renderPad(); return; }
    if (entry.length >= 4) return;
    entry += k; renderPad();
    if (entry.length !== 4) return;
    busy = true;
    var pin = entry;
    layer.querySelector(".ob-gmsg").innerHTML = '<span class="ob-spin sm"></span>';
    rpc("cb_login", { p_slug: C.slug, p_user: C.user, p_pin: pin }).then(function (r) {
      busy = false;
      if (!layer || mode !== "pad") return;
      if (r && r.ok && r.token) {
        setToken(r.token);
        layer.querySelector(".ob-gcard").innerHTML = '<div class="ob-go"><span class="ob-spin"></span>' + t("opening") + "</div>";
        setTimeout(function () { closeLayer(true); openOffice(); }, 350);
        return;
      }
      entry = ""; if (navigator.vibrate) { try { navigator.vibrate([30, 40, 30]); } catch (x) {} }
      if (r && r.error === "locked") renderPad(t("locked").replace("{m}", Math.max(1, Math.ceil((r.seconds || 300) / 60))), true);
      else renderPad(t("wrong"), true);
    }).catch(function () { busy = false; entry = ""; if (layer && mode === "pad") renderPad(t("offline"), true); });
  }

  /* ---------- back office ---------- */
  var state = { range: "d7", tab: "stats", stats: null, statsErr: false, draft: null, history: null };
  function openOffice() {
    lang = cardLang(); mode = "office"; state.tab = "stats"; state.stats = null; state.statsErr = false; state.history = null; dirty = false;
    state.draft = copy(live);
    openLayer("ob-office", t("office")); renderOffice(); loadStats();
    var x = layer.querySelector("[data-ob=close]"); if (x) x.focus();
    var seen = false; try { seen = localStorage.getItem("lom-ob-tips") === "1"; } catch (e) {}
    if (!seen) { try { localStorage.setItem("lom-ob-tips", "1"); } catch (e) {} setTimeout(startTour, 450); }
  }
  function signedOut() { setToken(""); closeLayer(true); toast(t("signedOut")); }
  function call(fn, args) {
    return rpc(fn, Object.assign({ p_token: token() }, args || {})).catch(function (e) {
      if (/not signed in/i.test(e.message || "")) { signedOut(); openPad(); }
      throw e;
    });
  }
  function loadStats() {
    state.statsErr = false;
    call("cb_stats").then(function (s) { state.stats = s; if (layer && mode === "office" && state.tab === "stats" && !tour) renderBody(); })
      .catch(function () { state.statsErr = true; if (layer && mode === "office" && state.tab === "stats" && !tour) renderBody(); });
  }
  function sum(days, k, n) { return days.slice(-n).reduce(function (a, d) { return a + (+d[k] || 0); }, 0); }
  function kpi(k, v) { return '<div class="ob-kpi" data-kpi="' + k + '"><b>' + v.toLocaleString("en-US") + "</b><span>" + t(k) + "</span></div>"; }
  function chart(days) {
    var vals, labels;
    if (state.range === "d7") {
      var d7 = days.slice(-7); vals = d7.map(function (d) { return +d.view || 0; });
      labels = d7.map(function (d) { var dt = new Date(d.day + "T12:00:00"); return (lang === "es" ? DAYS_ES : DAYS_EN)[(dt.getDay() + 6) % 7]; });
    } else {
      var d30 = days.slice(-28);
      vals = [0, 1, 2, 3].map(function (w) { return d30.slice(w * 7, w * 7 + 7).reduce(function (a, d) { return a + (+d.view || 0); }, 0); });
      labels = lang === "es" ? ["Sem 1", "Sem 2", "Sem 3", "Sem 4"] : ["Week 1", "Week 2", "Week 3", "Week 4"];
    }
    var max = Math.max.apply(null, vals.concat([1]));
    return '<div class="ob-chart" role="img" aria-label="' + esc(state.range === "d7" ? t("perDay") : t("perWeek")) + ": " + vals.join(", ") + '">' +
      vals.map(function (v, i) { return '<div class="ob-bar"><em>' + v + '</em><i style="height:' + Math.max(2, Math.round(v / max * 100)) + '%"></i><small>' + labels[i] + "</small></div>"; }).join("") + "</div>";
  }
  function statsHTML() {
    var chips = '<div class="ob-range" role="group">' + ["d7", "d30"].map(function (r) { return '<button type="button" class="ob-chip' + (state.range === r ? " on" : "") + '" data-ob-range="' + r + '" aria-pressed="' + (state.range === r) + '">' + t(r) + "</button>"; }).join("") + "</div>";
    if (state.statsErr) return chips + '<p class="ob-note">' + t("statsErr") + '</p><div class="ob-actions"><button type="button" class="ob-btn ghost" data-ob="retry">' + t("retry") + "</button></div>";
    if (!state.stats) return chips + '<div class="ob-kpis" id="obKpis"><div class="ob-go"><span class="ob-spin"></span>' + t("loading") + '</div></div><section class="ob-panel" id="obTop"></section>';
    var s = state.stats, days = s.days || [], n = state.range === "d7" ? 7 : 30;
    var top = (state.range === "d7" ? s.top7 : s.top30) || [], src = (state.range === "d7" ? s.src7 : s.src30) || {};
    var srcTotal = (src.qr || 0) + (src.ig || 0) + (src.link || 0);
    return chips +
      '<div class="ob-kpis" id="obKpis">' + kpi("views", sum(days, "view", n)) + kpi("saves", sum(days, "save", n)) + kpi("books", sum(days, "book", n)) + kpi("shares", sum(days, "share", n)) + "</div>" +
      '<section class="ob-panel"><h3>' + (state.range === "d7" ? t("perDay") : t("perWeek")) + "</h3>" + chart(days) + "</section>" +
      '<section class="ob-panel" id="obTop"><h3>' + t("top") + "</h3>" +
      (top.length ? '<ol class="ob-top">' + top.map(function (r) { return "<li><span>" + esc(r.name) + "</span><b>" + r.n + "</b></li>"; }).join("") + "</ol>" : '<p class="ob-small">' + t("none") + "</p>") +
      "<h3>" + t("from") + "</h3>" +
      (srcTotal ? '<ul class="ob-from">' + ["qr", "ig", "link"].map(function (k) { var p = Math.round((src[k] || 0) / srcTotal * 100); return "<li><span>" + t(k) + '</span><span class="ob-meter"><i style="width:' + p + '%"></i></span><b>' + p + "%</b></li>"; }).join("") + "</ul>" : '<p class="ob-small">' + t("none") + "</p>") +
      "</section>";
  }
  function timeSel(v, label, attr) {
    return "<select " + attr + ' aria-label="' + esc(label) + '">' + TIMES.map(function (x) { return '<option value="' + x + '"' + (x === v ? " selected" : "") + ">" + ampm(x) + "</option>"; }).join("") + "</select>";
  }
  function sw(id, on, label) { return '<label class="ob-switch"><input type="checkbox" id="' + id + '"' + (on ? " checked" : "") + "><span></span>" + label + "</label>"; }
  function editHTML() {
    var d = state.draft, days = lang === "es" ? DAYS_ES : DAYS_EN;
    var hours = d.hours || DEFAULT_HOURS;
    var msg = encodeURIComponent("Hi Angel, this is Eydie from Lashes on Me, Please! I'd like to change the photo or live portrait on my card. Here it is:");
    return '<section class="ob-panel" id="obStatus"><h3>' + t("status") + '</h3><div class="ob-seg" role="radiogroup" aria-label="' + esc(t("status")) + '">' +
      ["s1", "s2", "s3"].map(function (s) { return '<button type="button" role="radio" aria-checked="' + (d.status === s) + '" class="' + (d.status === s ? "on" : "") + '" data-ob-status="' + s + '">' + t(s) + "</button>"; }).join("") + "</div>" +
      sw("obShowStatus", d.showStatus, t("showStatus")) + "</section>" +
      '<section class="ob-panel"><h3>' + t("banner") + '</h3><textarea id="obBanner" rows="2" maxlength="160" placeholder="' + esc(t("bannerPh")) + '" aria-label="' + esc(t("banner")) + '">' + esc(d.banner.text) + "</textarea>" +
      sw("obBannerOn", d.banner.on, t("bannerOn")) + "</section>" +
      '<section class="ob-panel"><h3>' + t("hours") + '</h3><ul class="ob-hours">' +
      hours.map(function (h, i) {
        return '<li data-day="' + i + '"><b>' + days[i] + "</b>" +
          '<label class="ob-open"><input type="checkbox" data-h-open' + (h ? " checked" : "") + ' aria-label="' + esc(days[i] + " " + t("open")) + '"><span></span></label>' +
          (h ? timeSel(h.o, days[i] + " " + t("opens"), "data-h-o") + "<span>&ndash;</span>" + timeSel(h.c, days[i] + " " + t("closes"), "data-h-c") : '<span class="ob-closed">' + t("closed") + "</span>") + "</li>";
      }).join("") + "</ul>" + sw("obShowHours", d.showHours, t("hoursOn")) + "</section>" +
      '<section class="ob-panel"><h3>' + t("ig2") + '</h3><div class="ob-at"><span>@</span><input type="text" id="obIg" value="' + esc(d.ig) + '" aria-label="' + esc(t("ig2")) + '" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="30"></div><p class="ob-small">' + t("igNote") + "</p>" +
      "<h3>" + t("booking") + '</h3><p class="ob-small">' + t("bookingNote") + "</p></section>" +
      '<section class="ob-panel"><h3>' + t("media") + '</h3><div class="ob-media"><video muted playsinline loop autoplay poster="images/eydie-live.jpg?v=3" width="540" height="676"><source src="images/eydie-live.mp4?v=3" type="video/mp4"></video>' +
      '<div class="ob-mtext"><p class="ob-small">' + t("mediaNote") + '</p><a class="ob-btn ghost sm" href="https://wa.me/14079609004?text=' + msg + '" target="_blank" rel="noopener">' + t("wa") + '</a><a class="ob-btn ghost sm" href="sms:+14079609004?&body=' + msg + '">' + t("sms") + "</a></div></div></section>" +
      '<div class="ob-actions"><button type="button" class="ob-btn" data-ob="save">' + t("save") + "</button></div>" +
      '<section class="ob-panel"><h3>' + t("history") + '</h3><p class="ob-small">' + t("historyNote") + '</p><ul class="ob-hist" id="obHist">' + histHTML() + '</ul><button type="button" class="ob-btn ghost sm" data-ob="original">' + t("original") + "</button></section>" +
      '<section class="ob-panel"><h3>' + t("pin") + '</h3><div class="ob-pin"><input type="password" inputmode="numeric" maxlength="4" id="obPinOld" placeholder="' + esc(t("pinOld")) + '" aria-label="' + esc(t("pinOld")) + '" autocomplete="current-password">' +
      '<input type="password" inputmode="numeric" maxlength="4" id="obPinNew" placeholder="' + esc(t("pinNew")) + '" aria-label="' + esc(t("pinNew")) + '" autocomplete="new-password"></div>' +
      '<button type="button" class="ob-btn ghost sm" data-ob="pin">' + t("pinSave") + "</button></section>" +
      '<div class="ob-actions"><button type="button" class="ob-btn ghost" data-ob="signout">' + t("signout") + "</button></div>";
  }
  function histHTML() {
    if (!state.history) return '<li><span class="ob-spin sm"></span></li>';
    if (!state.history.length) return '<li class="ob-small">' + t("noHistory") + "</li>";
    return state.history.slice(0, 8).map(function (h) {
      var dt = new Date(h.saved_at), when = dt.toLocaleDateString(lang === "es" ? "es-US" : "en-US", { month: "short", day: "numeric" }) + ", " + dt.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
      return "<li><span>" + esc(when) + '</span><button type="button" class="ob-btn ghost sm" data-ob-restore="' + (+h.id) + '">' + t("restore") + "</button></li>";
    }).join("");
  }
  function loadHistory() {
    call("cb_content_history_list").then(function (rows) { state.history = rows || []; var ul = layer && layer.querySelector("#obHist"); if (ul) ul.innerHTML = histHTML(); })
      .catch(function () { state.history = []; var ul = layer && layer.querySelector("#obHist"); if (ul) ul.innerHTML = histHTML(); });
  }
  function renderBody() {
    var b = layer && layer.querySelector(".ob-body"); if (!b) return;
    b.innerHTML = state.tab === "stats" ? statsHTML() : editHTML();
  }
  function renderOffice() {
    layer.innerHTML = '<div class="ob-shell">' +
      '<header class="ob-top-bar"><img src="images/icon-192.png" alt="" width="40" height="40"><div class="ob-ttl"><b>' + t("office") + "</b></div>" +
      '<button type="button" class="ob-ico" data-ob="lang" aria-label="' + (lang === "es" ? "Switch to English" : "Cambiar a español") + '">' + (lang === "es" ? "EN" : "ES") + "</button>" +
      '<button type="button" class="ob-ico" data-ob="tips" id="obTips" aria-label="' + t("help") + '"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8"/><path d="M12 17.2v.1"/></svg></button>' +
      '<button type="button" class="ob-ico" data-ob="close" aria-label="' + t("close") + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<nav class="ob-tabs" role="tablist">' +
      ["stats", "edit"].map(function (k) { return '<button type="button" role="tab" id="obTab-' + k + '" aria-selected="' + (state.tab === k) + '" class="' + (state.tab === k ? "on" : "") + '" data-ob-tab="' + k + '">' + t(k) + "</button>"; }).join("") + "</nav>" +
      '<div class="ob-body" role="tabpanel"></div></div>';
    renderBody();
    if (state.tab === "edit" && !state.history) loadHistory();
  }
  function readEdits() {
    if (!layer || mode !== "office" || state.tab !== "edit") return;
    var d = state.draft, q = function (s) { return layer.querySelector(s); };
    if (!q("#obBanner")) return;
    d.banner.text = q("#obBanner").value.slice(0, 160);
    d.banner.on = q("#obBannerOn").checked;
    d.showStatus = q("#obShowStatus").checked;
    d.showHours = q("#obShowHours").checked;
    var v = q("#obIg").value.trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/\/.*$/, "");
    if (/^[A-Za-z0-9._]{1,30}$/.test(v)) d.ig = v;
    var rows = layer.querySelectorAll(".ob-hours li");
    if (rows.length === 7) {
      d.hours = Array.prototype.map.call(rows, function (li, i) {
        if (!li.querySelector("[data-h-open]").checked) return null;
        var o = li.querySelector("[data-h-o]"), c = li.querySelector("[data-h-c]");
        var prev = (d.hours || DEFAULT_HOURS)[i] || { o: "10:00", c: "19:00" };
        return { o: o ? o.value : prev.o, c: c ? c.value : prev.c };
      });
    }
  }
  function saveNow(btn) {
    readEdits();
    var bad = (state.draft.hours || []).some(function (x) { return x && x.o >= x.c; });
    if (bad) { toast(lang === "es" ? "Revisa tu horario: la hora de cierre va después de la de abrir." : "Check your hours: closing time comes after opening time."); return; }
    var d = cleanContent(state.draft);
    btn.disabled = true; btn.textContent = t("saving");
    call("cb_content_save", { p_data: d }).then(function () {
      dirty = false; applyToCards(d); state.draft = copy(d); state.history = null; loadHistory();
      btn.disabled = false; btn.textContent = t("save"); toast(t("saved"));
    }).catch(function () { btn.disabled = false; btn.textContent = t("save"); toast(t("saveErr")); });
  }
  function restore(id) {
    call("cb_content_restore", { p_id: id }).then(function (data) {
      var d = cleanContent(data || {}); applyToCards(d); state.draft = copy(d); dirty = false; state.history = null;
      renderBody(); loadHistory(); toast(t("restored"));
    }).catch(function () { toast(t("saveErr")); });
  }

  document.addEventListener("input", function (e) { if (layer && mode === "office" && layer.contains(e.target) && !e.target.matches("#obPinOld, #obPinNew")) dirty = true; });
  document.addEventListener("change", function (e) {
    if (!layer || mode !== "office" || !layer.contains(e.target)) return;
    if (e.target.matches("#obPinOld, #obPinNew")) return;
    dirty = true;
    if (e.target.matches("[data-h-open]")) { readEdits(); var y = layer.scrollTop; renderBody(); layer.scrollTop = y; }
  });

  document.addEventListener("click", function (e) {
    if (!layer) return;
    if (mode === "pad") { var k = e.target.closest("[data-ok]"); if (k) { e.preventDefault(); press(k.getAttribute("data-ok")); } return; }
    if (mode !== "office") return;
    var el = e.target.closest("[data-ob],[data-ob-tab],[data-ob-range],[data-ob-status],[data-ob-restore],[data-tour]");
    if (!el) return;
    if (el.hasAttribute("data-tour")) { tourGo(el.getAttribute("data-tour")); return; }
    readEdits();
    if (el.hasAttribute("data-ob-tab")) { state.tab = el.getAttribute("data-ob-tab"); renderOffice(); layer.querySelector("#obTab-" + state.tab).focus(); return; }
    if (el.hasAttribute("data-ob-range")) { state.range = el.getAttribute("data-ob-range"); renderBody(); layer.querySelector('[data-ob-range="' + state.range + '"]').focus(); return; }
    if (el.hasAttribute("data-ob-status")) { state.draft.status = el.getAttribute("data-ob-status"); state.draft.showStatus = true; dirty = true; renderBody(); layer.querySelector('[data-ob-status="' + state.draft.status + '"]').focus(); return; }
    if (el.hasAttribute("data-ob-restore")) { restore(+el.getAttribute("data-ob-restore")); return; }
    var a = el.getAttribute("data-ob");
    if (a === "close") closeLayer();
    else if (a === "lang") { lang = lang === "es" ? "en" : "es"; renderOffice(); layer.querySelector('[data-ob="lang"]').focus(); }
    else if (a === "tips") startTour();
    else if (a === "retry") { state.stats = null; renderBody(); loadStats(); }
    else if (a === "save") saveNow(el);
    else if (a === "original") restore(null);
    else if (a === "signout") { var tk = token(); rpc("cb_logout", { p_token: tk }).catch(function () {}); signedOut(); }
    else if (a === "pin") {
      var o = layer.querySelector("#obPinOld").value, n = layer.querySelector("#obPinNew").value;
      if (!/^\d{4}$/.test(n)) { toast(t("pinFormat")); return; }
      call("cb_change_pin", { p_old: o, p_new: n }).then(function (r) {
        if (r && r.ok) { toast(t("pinDone")); layer.querySelector("#obPinOld").value = ""; layer.querySelector("#obPinNew").value = ""; }
        else toast(r && r.error === "format" ? t("pinFormat") : t("pinWrong"));
      }).catch(function () { toast(t("saveErr")); });
    }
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
  function endTour() { if (tour) { tour.remove(); tour = null; if (layer && mode === "office" && state.tab === "stats") renderBody(); } }
  function tourGo(a) {
    if (a === "skip" || (a === "next" && step === STEPS.length - 1)) { endTour(); if (state.tab !== "stats") { state.tab = "stats"; renderOffice(); } return; }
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

  loadPublic();
})();
