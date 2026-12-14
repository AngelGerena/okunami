/* Kings 4 Speed back office (proposal stage: saves in this browser). (c) Finesse Media LLC. All rights reserved.
   Owner door: press and hold the logo for 5 seconds (ring shows after 0.9s), or the "Open your back office" button.
   Demo PIN on the proposal: 1234. The live card moves all of this to the server with real sign-in. */
(function () {
  "use strict";
  var D = window.K4S, STORE = "k4s-office-v1", HIST = "k4s-office-hist-v1", STATS = "k4s-stats-v1", REQS = "k4s-requests-v1", TIPS = "k4s-tips-off", LOCK = "k4s-lock";
  var PIN = "1234", HOLD = 5000, RING = 900;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function ampm(hm) { var p = hm.split(":"), h = +p[0]; return ((h % 12) || 12) + ":" + p[1] + " " + (h < 12 ? "AM" : "PM"); }
  function es() { return document.getElementById("card").dataset.lang === "es"; }
  function T(en, sp) { return es() ? sp : en; }
  var toast = function (m) { window.K4SToast && window.K4SToast(m); };

  /* ---------- hold the logo ---------- */
  var ring = document.createElement("div"); ring.className = "ob-ring"; ring.hidden = true;
  ring.innerHTML = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" class="bg"/><circle cx="20" cy="20" r="16" class="fg" pathLength="100"/></svg><span></span>';
  document.body.appendChild(ring);
  var timer = null, t0 = 0, raf = null, fired = false, sx = 0, sy = 0;
  function stopHold() { clearTimeout(timer); cancelAnimationFrame(raf); ring.hidden = true; timer = null; }
  function tick() {
    var el = Date.now() - t0;
    if (el > RING) { ring.hidden = false; ring.querySelector(".fg").style.strokeDashoffset = String(100 - Math.min(100, (el - RING) / (HOLD - RING) * 100)); ring.querySelector("span").textContent = T("Keep holding", "Sigue presionando"); }
    raf = requestAnimationFrame(tick);
  }
  document.addEventListener("pointerdown", function (e) {
    var logo = e.target.closest && e.target.closest(".logo"); if (!logo) return;
    fired = false; t0 = Date.now(); sx = e.clientX; sy = e.clientY;
    var r = logo.getBoundingClientRect(); ring.style.left = (r.left + r.width / 2) + "px"; ring.style.top = (r.top + r.height / 2) + "px";
    tick(); timer = setTimeout(function () { fired = true; stopHold(); openPad(); }, HOLD);
  });
  document.addEventListener("pointermove", function (e) { if (timer && (Math.abs(e.clientX - sx) > 14 || Math.abs(e.clientY - sy) > 14)) stopHold(); });
  ["pointerup", "pointercancel"].forEach(function (ev) { document.addEventListener(ev, function () { if (timer && !fired) stopHold(); }); });
  document.addEventListener("contextmenu", function (e) { if (e.target.closest && e.target.closest(".logo")) e.preventDefault(); });
  document.addEventListener("click", function (e) { if (e.target.closest("[data-office]")) openPad(); });

  /* ---------- layer ---------- */
  var layer = null, last = null, mode = "";
  function openLayer(html, cls, label) {
    closeLayer(true); last = document.activeElement;
    layer = document.createElement("div"); layer.className = "ob-layer " + cls; layer.setAttribute("role", "dialog"); layer.setAttribute("aria-modal", "true"); layer.setAttribute("aria-label", label);
    layer.innerHTML = html; document.body.appendChild(layer); document.body.classList.add("locked");
  }
  function closeLayer(force) {
    if (!layer) return;
    if (!force && mode === "office" && dirty && !confirm(T("You have changes that aren't saved. Close anyway?", "Tienes cambios sin guardar. ¿Cerrar de todos modos?"))) return;
    layer.remove(); layer = null; mode = ""; document.body.classList.remove("locked"); if (last && last.focus) last.focus();
  }
  document.addEventListener("keydown", function (e) {
    if (!layer) return;
    if (e.key === "Escape") { closeLayer(); return; }
    if (mode === "pad" && /^[0-9]$/.test(e.key)) press(e.key);
    if (mode === "pad" && e.key === "Backspace") press("del");
    if (e.key === "Tab") {
      var f = $$("button,input,textarea,select,a[href]", layer).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- PIN pad ---------- */
  var entry = "";
  function lockLeft() { var l = read(LOCK, { n: 0, until: 0 }); return Math.max(0, l.until - Date.now()); }
  function openPad() {
    entry = ""; mode = "pad";
    openLayer('<div class="ob-pad"><button class="ob-x" data-ob="close" aria-label="Close">&times;</button><img src="images/logo.webp" alt="" class="ob-plogo"><h3>' + T("Owner access", "Acceso del dueño") + '</h3><p class="ob-msg">' + T("Enter your PIN", "Escribe tu PIN") + '</p><div class="ob-dots"><i></i><i></i><i></i><i></i></div><div class="ob-keys"></div><button class="ob-cancel" data-ob="close">' + T("Cancel", "Cancelar") + '</button><p class="ob-demo">' + T("Proposal demo PIN: 1234", "PIN de demostración: 1234") + "</p></div>", "pad", T("Owner access", "Acceso del dueño"));
    var k = $(".ob-keys", layer);
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].forEach(function (x) {
      k.insertAdjacentHTML("beforeend", x === "" ? "<span></span>" : '<button class="ob-k" data-k="' + x + '" aria-label="' + (x === "del" ? T("Delete", "Borrar") : x) + '">' + (x === "del" ? "&#9003;&#xFE0E;" : x) + "</button>");
    });
    var left = lockLeft(); if (left) msg(T("Too many tries. Try again in a minute.", "Demasiados intentos. Intenta en un minuto."), true);
    setTimeout(function () { var b = $(".ob-k", layer); if (b) b.focus(); }, 30);
  }
  function msg(m, bad) { var p = $(".ob-msg", layer); p.textContent = m; p.classList.toggle("bad", !!bad); }
  function dots() { $$(".ob-dots i", layer).forEach(function (d, i) { d.classList.toggle("on", i < entry.length); }); }
  function press(k) {
    if (!layer || mode !== "pad") return;
    if (lockLeft()) { msg(T("Too many tries. Try again in a minute.", "Demasiados intentos. Intenta en un minuto."), true); return; }
    if (k === "del") entry = entry.slice(0, -1); else if (entry.length < 4) entry += k;
    dots();
    if (entry.length === 4) {
      if (entry === PIN) { write(LOCK, { n: 0, until: 0 }); setTimeout(who, 200); }
      else {
        var l = read(LOCK, { n: 0, until: 0 }); l.n++; if (l.n >= 5) { l.n = 0; l.until = Date.now() + 60000; }
        write(LOCK, l); entry = ""; dots(); msg(l.until > Date.now() ? T("Too many tries. Try again in a minute.", "Demasiados intentos. Intenta en un minuto.") : T("That PIN didn't match. Try again.", "Ese PIN no coincide. Intenta otra vez."), true);
      }
    }
  }
  function who() {
    mode = "who";
    $(".ob-pad", layer).innerHTML = '<button class="ob-x" data-ob="close" aria-label="Close">&times;</button><h3>' + T("Who's signing in?", "¿Quién entra?") + '</h3><div class="ob-who"><button data-who="Owner">' + T("Owner", "Dueño") + '</button><button data-who="Shop staff">' + T("Shop staff", "Personal del taller") + '</button></div><button class="ob-cancel" data-ob="close">' + T("Cancel", "Cancelar") + "</button>";
    $(".ob-who button", layer).focus();
  }

  /* ---------- office ---------- */
  var state = { tab: "dash", user: "Owner" }, draft = null, dirty = false;
  function loadDraft() {
    var s = read(STORE, {}) || {};
    draft = {
      edits: s.edits || {}, banner: s.banner || { on: false, en: "", es: "", until: "" }, status: s.status || { on: false, v: "open" },
      services: JSON.parse(JSON.stringify(D.services)), hours: JSON.parse(JSON.stringify(D.hours)),
      galleryHidden: s.galleryHidden || [], galleryOrder: s.galleryOrder || null, uploads: s.uploads || []
    };
    dirty = false;
  }
  var TABS = [["dash", "Dashboard", "Inicio"], ["reqs", "Requests", "Solicitudes"], ["edit", "Edit card", "Editar tarjeta"], ["svc", "Services", "Servicios"], ["gal", "Gallery", "Galería"], ["hrs", "Booking and hours", "Citas y horario"], ["hist", "Saved versions", "Versiones"]];
  var TIP = {
    dash: ["Your numbers from the card: views, contacts saved, Book presses and requests. The checklist shows what's left to set up.", "Tus números: visitas, contactos guardados, botones de Reservar y solicitudes. La lista muestra lo que falta."],
    reqs: ["Every booking request sent from your card lands here. Press Text back to answer the customer.", "Cada solicitud enviada desde tu tarjeta llega aquí. Presiona Responder por texto."],
    edit: ["Change any wording in English and Spanish, post an announcement with an end date, or show your status. Nothing changes on the card until you press Save.", "Cambia cualquier texto en inglés y español, publica un anuncio con fecha final o muestra tu estado. Nada cambia hasta que presiones Guardar."],
    svc: ["Rename services, add prices, or hide one you don't offer right now.", "Cambia nombres, añade precios u oculta un servicio que no ofreces ahora."],
    gal: ["Hide a photo, move it up or down, or upload new work from your phone.", "Oculta una foto, muévela o sube trabajos nuevos desde tu teléfono."],
    hrs: ["Set your open days and hours. The booking calendar only offers times inside these hours.", "Pon tus días y horas. El calendario de citas solo ofrece horas dentro de este horario."],
    hist: ["Every save is kept. Bring back an earlier version anytime.", "Cada cambio se guarda. Recupera una versión anterior cuando quieras."]
  };
  function openOffice() {
    loadDraft(); mode = "office";
    openLayer('<div class="ob-office"><header class="ob-top"><div><b>' + T("Back office", "Back office") + "</b><small>Kings 4 Speed &middot; " + esc(T(state.user, state.user === "Owner" ? "Dueño" : "Personal")) + '</small></div><div class="ob-top-r"><button class="ob-tipbtn" data-ob="tips" aria-label="Tips">?</button><button class="ob-x" data-ob="close" aria-label="Close">&times;</button></div></header><nav class="ob-tabs"></nav><div class="ob-body"></div><footer class="ob-foot"><button class="ob-discard" data-ob="discard">' + T("Discard", "Descartar") + '</button><button class="ob-save" data-ob="save">' + T("Save changes", "Guardar cambios") + "</button></footer></div>", "office", T("Back office", "Back office"));
    renderTabs(); renderBody(); $(".ob-x", layer).focus();
  }
  function renderTabs() {
    $(".ob-tabs", layer).innerHTML = TABS.map(function (t) { return '<button data-tab="' + t[0] + '" aria-pressed="' + (state.tab === t[0]) + '">' + (es() ? t[2] : t[1]) + (t[0] === "reqs" && unread() ? ' <i class="ob-badge">' + unread() + "</i>" : "") + "</button>"; }).join("");
  }
  function unread() { return read(REQS, []).filter(function (r) { return !r.read; }).length; }
  function tipHtml() { return read(TIPS, false) ? "" : '<div class="ob-tip"><p>' + esc(TIP[state.tab][es() ? 1 : 0]) + '</p><button data-ob="tipsoff">' + T("Turn tips off", "Apagar consejos") + "</button></div>"; }
  function svcName(sid) { var s = D.services.filter(function (x) { return x.sid === sid; })[0]; return s ? (es() ? s.es : s.en) : T("Not picked", "Sin elegir"); }
  function renderBody() {
    var b = $(".ob-body", layer), h = tipHtml();
    $(".ob-foot", layer).hidden = state.tab === "dash" || state.tab === "reqs" || state.tab === "hist";
    if (state.tab === "dash") {
      var st = read(STATS, { days: {}, svc: {} }), tot = { view: 0, save: 0, book: 0, request: 0, call: 0, share: 0 }, cut = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
      Object.keys(st.days).forEach(function (d) { if (d >= cut) Object.keys(tot).forEach(function (k) { tot[k] += st.days[d][k] || 0; }); });
      var top = Object.keys(st.svc).filter(function (k) { return k !== "general"; }).sort(function (a, c) { return st.svc[c] - st.svc[a]; }).slice(0, 3);
      var s = read(STORE, {}) || {};
      var check = [[!!(s.hours), T("Confirm your shop hours", "Confirma el horario del taller")], [D.services.some(function (x) { return x.price; }), T("Add prices to your services (optional)", "Añade precios a tus servicios (opcional)")], [!!(s.banner && s.banner.on), T("Post your first announcement", "Publica tu primer anuncio")], [read(REQS, []).length > 0, T("Get your first booking request", "Recibe tu primera solicitud")]];
      h += '<p class="ob-h">' + T("Last 30 days", "Últimos 30 días") + '</p><div class="ob-kpis">' + [["view", "Card views", "Visitas"], ["save", "Contacts saved", "Contactos guardados"], ["book", "Book presses", "Reservar presionado"], ["request", "Requests sent", "Solicitudes"], ["call", "Calls", "Llamadas"], ["share", "Shares", "Compartidas"]].map(function (k) { return '<div class="ob-kpi"><b>' + tot[k[0]] + "</b><span>" + (es() ? k[2] : k[1]) + "</span></div>"; }).join("") + "</div>" +
        '<p class="ob-h">' + T("Most booked", "Más reservados") + "</p>" + (top.length ? "<ol class='ob-list'>" + top.map(function (k) { return "<li>" + esc(svcName(k)) + " <b>" + st.svc[k] + "</b></li>"; }).join("") + "</ol>" : '<p class="ob-empty">' + T("Nothing yet. Share your card and your numbers show up here.", "Nada aún. Comparte tu tarjeta y aquí verás tus números.") + "</p>") +
        '<p class="ob-h">' + T("Setup checklist", "Lista para empezar") + '</p><ul class="ob-check">' + check.map(function (c) { return '<li class="' + (c[0] ? "done" : "") + '">' + esc(c[1]) + "</li>"; }).join("") + "</ul>";
    } else if (state.tab === "reqs") {
      var r = read(REQS, []);
      h += r.length ? r.map(function (q, i) {
        var d = q.day ? new Date(q.day).toLocaleDateString(es() ? "es-US" : "en-US", { weekday: "short", month: "short", day: "numeric" }) : "";
        var body = (es() ? "Hola" : "Hi") + (q.name ? " " + q.name : "") + ", " + T("this is Kings 4 Speed about your request for ", "es Kings 4 Speed sobre tu cita del ") + d + (q.time ? " " + ampm(q.time) : "") + ".";
        return '<div class="ob-req' + (q.read ? "" : " new") + '"><b>' + esc(q.name || T("No name", "Sin nombre")) + "</b><span>" + esc(svcName(q.svc)) + " &middot; " + esc(d) + (q.time ? " &middot; " + ampm(q.time) : "") + "</span>" + (q.bike ? "<span>" + esc(q.bike) + "</span>" : "") + (q.notes ? "<p>" + esc(q.notes) + "</p>" : "") + '<small>' + T("Sent ", "Enviada ") + new Date(q.at).toLocaleString(es() ? "es-US" : "en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true }) + '</small><div class="ob-row"><button data-read="' + i + '">' + (q.read ? T("Mark unread", "Marcar sin leer") : T("Mark read", "Marcar leída")) + '</button><button data-delreq="' + i + '">' + T("Delete", "Borrar") + "</button></div></div>";
      }).join("") + '<p class="ob-note">' + T("Proposal stage: requests show here when sent from this phone. On the live card every customer's request lands here.", "En la propuesta: las solicitudes aparecen si se envían desde este teléfono. En la tarjeta final llegan las de todos los clientes.") + "</p>" : '<p class="ob-empty">' + T("No requests yet. Try the Book service button on your card.", "Aún no hay solicitudes. Prueba el botón Reservar servicio.") + "</p>";
    } else if (state.tab === "edit") {
      h += '<p class="ob-h">' + T("Status", "Estado") + '</p><label class="ob-sw"><input type="checkbox" data-f="status.on"' + (draft.status.on ? " checked" : "") + "> " + T("Show my status on my card", "Mostrar mi estado en la tarjeta") + '</label><select data-f="status.v">' + [["open", "Taking new bikes this week", "Recibiendo motos esta semana"], ["busy", "Booked up this week", "Lleno esta semana"], ["closed", "Closed for the holiday", "Cerrado por el feriado"]].map(function (o) { return '<option value="' + o[0] + '"' + (draft.status.v === o[0] ? " selected" : "") + ">" + (es() ? o[2] : o[1]) + "</option>"; }).join("") + "</select>" +
        '<p class="ob-h">' + T("Announcement", "Anuncio") + '</p><label class="ob-sw"><input type="checkbox" data-f="banner.on"' + (draft.banner.on ? " checked" : "") + "> " + T("Show it on my card", "Mostrarlo en la tarjeta") + '</label><div class="ob-two"><label>English<textarea data-f="banner.en" rows="2" placeholder="Holiday special: 10% off powder coating through January 31">' + esc(draft.banner.en) + '</textarea></label><label>Español<textarea data-f="banner.es" rows="2" placeholder="Especial: 10% de descuento en powder coating hasta el 31 de enero">' + esc(draft.banner.es) + '</textarea></label></div><label class="ob-lab">' + T("Hide it after (optional)", "Ocultarlo después de (opcional)") + '<input type="date" data-f="banner.until" value="' + esc(draft.banner.until) + '"></label>' +
        '<p class="ob-h">' + T("Card wording", "Textos de la tarjeta") + "</p>" + $$("#card [data-edit]").map(function (el) {
          var k = el.dataset.edit, e = draft.edits[k] || {};
          return '<div class="ob-two"><label>English<textarea rows="2" data-edit-en="' + k + '">' + esc(e.en || el.dataset.en) + '</textarea></label><label>Español<textarea rows="2" data-edit-es="' + k + '">' + esc(e.es || el.dataset.origEs) + "</textarea></label></div>";
        }).join("") + '<p class="ob-h">' + T("Start over", "Empezar de nuevo") + '</p><p class="ob-note">' + T("Type RESET and press the button to put the card back to how Angel delivered it.", "Escribe RESET y presiona el botón para volver la tarjeta a como la entregó Angel.") + '</p><div class="ob-row"><input id="obReset" placeholder="RESET" autocomplete="off"><button data-ob="reset">' + T("Reset card", "Reiniciar tarjeta") + "</button></div>";
    } else if (state.tab === "svc") {
      h += draft.services.map(function (s, i) {
        return '<div class="ob-svc"><div class="ob-two"><label>English<input data-svc="' + i + '" data-k="en" value="' + esc(s.en) + '"></label><label>Español<input data-svc="' + i + '" data-k="es" value="' + esc(s.es) + '"></label></div><div class="ob-two"><label>' + T("Price (optional)", "Precio (opcional)") + '<input data-svc="' + i + '" data-k="price" value="' + esc(s.price || "") + '" placeholder="From $89"></label><label class="ob-sw"><input type="checkbox" data-svc="' + i + '" data-k="hidden"' + (s.hidden ? " checked" : "") + "> " + T("Hide from card", "Ocultar") + "</label></div></div>";
      }).join("");
    } else if (state.tab === "gal") {
      var all = D.gallery.concat(draft.uploads), order = draft.galleryOrder || all.map(function (g) { return g.src; });
      all.sort(function (a, c) { return order.indexOf(a.src) - order.indexOf(c.src); });
      h += '<label class="ob-up">' + T("Upload a photo", "Subir una foto") + '<input type="file" accept="image/*" id="obUp"></label><div class="ob-gal">' + all.map(function (g, i) {
        var off = draft.galleryHidden.indexOf(g.src) > -1;
        return '<div class="ob-gi' + (off ? " off" : "") + '"><img src="' + esc(g.t === "v" ? g.poster : g.src) + '" alt=""><div class="ob-row"><button data-mv="' + i + '" data-d="-1" aria-label="Move up">&uarr;&#xFE0E;</button><button data-mv="' + i + '" data-d="1" aria-label="Move down">&darr;&#xFE0E;</button><button data-hide="' + esc(g.src) + '">' + (off ? T("Show", "Mostrar") : T("Hide", "Ocultar")) + "</button>" + (g.up ? '<button data-trash="' + esc(g.src) + '">' + T("Trash", "Borrar") + "</button>" : "") + "</div></div>";
      }).join("") + "</div>";
      state.galAll = all;
    } else if (state.tab === "hrs") {
      var DN = es() ? ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"] : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
      h += draft.hours.map(function (x, i) {
        return '<div class="ob-hr"><b>' + DN[i] + '</b><label class="ob-sw"><input type="checkbox" data-open="' + i + '"' + (x ? " checked" : "") + "> " + T("Open", "Abierto") + '</label><input type="time" data-hr="' + i + '" data-k="o" value="' + (x ? x.o : "09:00") + '"' + (x ? "" : " disabled") + '><input type="time" data-hr="' + i + '" data-k="c" value="' + (x ? x.c : "17:00") + '"' + (x ? "" : " disabled") + "></div>";
      }).join("") + '<p class="ob-note">' + T("Booking requests go to your phone by text at (386) 315-6374. Times show in AM/PM on the card.", "Las solicitudes llegan por texto al (386) 315-6374. Las horas salen en AM/PM en la tarjeta.") + "</p>";
    } else if (state.tab === "hist") {
      var hs = read(HIST, []);
      h += hs.length ? hs.map(function (v, i) { return '<div class="ob-req"><b>' + new Date(v.at).toLocaleString(es() ? "es-US" : "en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true }) + '</b><div class="ob-row"><button data-restore="' + i + '">' + T("Bring back", "Recuperar") + "</button></div></div>"; }).join("") : '<p class="ob-empty">' + T("No saves yet.", "Aún no hay cambios guardados.") + "</p>";
      h += '<div class="ob-row"><button data-ob="signout">' + T("Sign out", "Salir") + "</button></div>";
    }
    b.innerHTML = h; b.scrollTop = 0;
  }
  function setPath(obj, path, v) { var p = path.split("."); obj[p[0]][p[1]] = v; }
  function save() {
    var cur = read(STORE, null), hs = read(HIST, []);
    if (cur) { hs.unshift({ at: Date.now(), data: cur }); write(HIST, hs.slice(0, 15)); }
    var out = { edits: draft.edits, banner: draft.banner, status: draft.status, services: draft.services, hours: draft.hours, galleryHidden: draft.galleryHidden, galleryOrder: draft.galleryOrder, uploads: draft.uploads };
    if (!write(STORE, out)) { toast(T("Couldn't save. The photo may be too big.", "No se pudo guardar. La foto puede ser muy grande.")); return; }
    dirty = false; window.K4SRender(); loadDraft(); renderBody(); toast(T("Saved. Your card is updated.", "Guardado. Tu tarjeta está al día."));
  }

  document.addEventListener("click", function (e) {
    if (!layer) return; var t = e.target, a;
    if (t === layer) { closeLayer(); return; }
    if ((a = t.closest("[data-ob]"))) {
      var w = a.dataset.ob;
      if (w === "close") closeLayer();
      else if (w === "save") save();
      else if (w === "discard") { loadDraft(); renderBody(); toast(T("Changes discarded.", "Cambios descartados.")); }
      else if (w === "tips") { write(TIPS, !read(TIPS, false)); renderBody(); }
      else if (w === "tipsoff") { write(TIPS, true); renderBody(); }
      else if (w === "signout") { dirty = false; closeLayer(true); toast(T("Signed out.", "Sesión cerrada.")); }
      else if (w === "reset") { if (($("#obReset", layer).value || "").trim().toUpperCase() !== "RESET") { toast(T("Type RESET first.", "Escribe RESET primero.")); return; } var c = read(STORE, null); if (c) { var hs = read(HIST, []); hs.unshift({ at: Date.now(), data: c }); write(HIST, hs.slice(0, 15)); } localStorage.removeItem(STORE); location.reload(); }
      return;
    }
    if ((a = t.closest(".ob-k"))) { press(a.dataset.k); return; }
    if ((a = t.closest("[data-who]"))) { state.user = a.dataset.who; state.tab = "dash"; closeLayer(true); openOffice(); return; }
    if ((a = t.closest("[data-tab]"))) { state.tab = a.dataset.tab; renderTabs(); renderBody(); return; }
    if ((a = t.closest("[data-read]"))) { var r = read(REQS, []); r[+a.dataset.read].read = !r[+a.dataset.read].read; write(REQS, r); renderTabs(); renderBody(); return; }
    if ((a = t.closest("[data-delreq]"))) { var r2 = read(REQS, []); r2.splice(+a.dataset.delreq, 1); write(REQS, r2); renderTabs(); renderBody(); return; }
    if ((a = t.closest("[data-hide]"))) { var s = a.dataset.hide, ix = draft.galleryHidden.indexOf(s); if (ix > -1) draft.galleryHidden.splice(ix, 1); else draft.galleryHidden.push(s); dirty = true; renderBody(); return; }
    if ((a = t.closest("[data-mv]"))) { var all = state.galAll.map(function (g) { return g.src; }), i = +a.dataset.mv, j = i + +a.dataset.d; if (j < 0 || j >= all.length) return; var tmp = all[i]; all[i] = all[j]; all[j] = tmp; draft.galleryOrder = all; dirty = true; renderBody(); return; }
    if ((a = t.closest("[data-trash]"))) { draft.uploads = draft.uploads.filter(function (u) { return u.src !== a.dataset.trash; }); dirty = true; renderBody(); return; }
    if ((a = t.closest("[data-restore]"))) { var hs2 = read(HIST, []), v = hs2[+a.dataset.restore]; if (v) { write(STORE, v.data); window.K4SRender(); loadDraft(); renderBody(); toast(T("Done. Your card is back to that version.", "Listo. Tu tarjeta volvió a esa versión.")); } return; }
  });
  document.addEventListener("input", function (e) {
    if (!layer || mode !== "office") return; var t = e.target;
    if (t.dataset.f) { setPath(draft, t.dataset.f, t.type === "checkbox" ? t.checked : t.value); dirty = true; }
    else if (t.dataset.editEn || t.dataset.editEs) { var k = t.dataset.editEn || t.dataset.editEs; draft.edits[k] = draft.edits[k] || {}; draft.edits[k][t.dataset.editEn ? "en" : "es"] = t.value; dirty = true; }
    else if (t.dataset.svc) { var s = draft.services[+t.dataset.svc]; s[t.dataset.k] = t.type === "checkbox" ? t.checked : t.value; dirty = true; }
    else if (t.dataset.open) { var i = +t.dataset.open; draft.hours[i] = t.checked ? { o: "09:00", c: "17:00" } : null; dirty = true; renderBody(); }
    else if (t.dataset.hr) { var x = draft.hours[+t.dataset.hr]; if (x) { x[t.dataset.k] = t.value; dirty = true; } }
  });
  document.addEventListener("change", function (e) {
    if (!layer || e.target.id !== "obUp" || !e.target.files[0]) return;
    var f = e.target.files[0], img = new Image(), u = URL.createObjectURL(f);
    img.onload = function () {
      var k = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      draft.uploads.push({ t: "p", up: true, src: c.toDataURL("image/jpeg", .78), en: "New work from the shop.", es: "Trabajo nuevo del taller." }); dirty = true; renderBody();
      toast(T("Added. Press Save changes to put it on your card.", "Añadida. Presiona Guardar cambios para ponerla en tu tarjeta."));
    };
    img.src = u;
  });
})();
