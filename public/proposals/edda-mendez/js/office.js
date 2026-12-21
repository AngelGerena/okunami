/* Sender Retreat Foundation back office, JA Paint Pro layout. (c) Finesse Media LLC. All rights reserved.
   Proposal stage: everything saves in this browser. Before real visitor information goes in, this moves to
   Supabase with real sign-in.
   Owner door: press and hold the logo 5 seconds (ring shows after 0.9s), or the button in the footer. Demo PIN 1234. */
(function () {
  "use strict";
  var D = window.SRF, A = window.SRFApp, KEY = "srf-" + D.slug, STORE = KEY + "-office", HIST = KEY + "-hist", STATS = KEY + "-stats", REQS = KEY + "-requests", LOCK = KEY + "-lock", PINK = KEY + "-pin", TIPS = KEY + "-tips", SEEDED = KEY + "-seeded";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function es() { return document.getElementById("card").dataset.lang === "es"; }
  function T(a, b) { return es() ? b : a; }
  var P = {
    home: "M3 11l9-7 9 7v9H3zM9 20v-6h6v6", inbox: "M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5", pen: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3", heart: "M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z",
    list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01", image: "M3 4h18v16H3zM21 17l-5-5-9 8M9 10h.01", cal: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4", mega: "M3 10v4h4l8 5V5L7 10zM18 9a4 4 0 0 1 0 6",
    gear: "M4 7h10M18 7h2M4 17h2M10 17h10M14 4.5v5M8 14.5v5", menu: "M4 7h16M4 12h16M4 17h16", x: "M6 6l12 12M18 6L6 18", up: "M12 19V6M6 11l6-6 6 6", down: "M12 5v13M6 13l6 6 6-6", help: "M9.5 9a2.5 2.5 0 0 1 5 .6c0 1.8-2.5 2.2-2.5 4M12 17.5h.01", trash: "M4 7h16M6 7l1 13h10l1-13M9 7V4h6v3"
  };
  function ic(n) { return '<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[n] + '"/></svg>'; }

  /* ---------- hold the logo ---------- */
  var ring = document.createElement("div"); ring.className = "bo-ring"; ring.hidden = true;
  ring.innerHTML = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" class="bg"/><circle cx="20" cy="20" r="17" class="fg" pathLength="100"/></svg><span></span>'; document.body.appendChild(ring);
  var hold = null, t0, raf, sx, sy;
  function stop() { clearTimeout(hold); cancelAnimationFrame(raf); hold = null; ring.hidden = true; }
  function tick() { var e = Date.now() - t0; if (e > 900) { ring.hidden = false; $("span", ring).textContent = T("Keep holding", "Sigue presionando"); $(".fg", ring).style.strokeDashoffset = 100 - Math.min(100, (e - 900) / 41); } raf = requestAnimationFrame(tick); }
  document.addEventListener("pointerdown", function (e) {
    var l = e.target.closest && e.target.closest(".card .logo"); if (!l || e.button) return; stop();
    var r = l.getBoundingClientRect(); ring.style.left = Math.max(80, r.left + r.width / 2) + "px"; ring.style.top = (r.top + r.height / 2) + "px"; t0 = Date.now(); sx = e.clientX; sy = e.clientY; tick(); hold = setTimeout(function () { stop(); pad(); }, 5000);
  });
  document.addEventListener("pointermove", function (e) { if (hold && Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 24) stop(); });
  ["pointerup", "pointercancel"].forEach(function (n) { document.addEventListener(n, function () { if (hold) stop(); }); });
  document.addEventListener("contextmenu", function (e) { if (e.target.closest && e.target.closest(".logo")) e.preventDefault(); });
  document.addEventListener("click", function (e) { if (e.target.closest("[data-office]")) pad(); });

  /* ---------- layer and PIN ---------- */
  var layer = null, mode = "", last = null, entry = "", dirty = false, draft = null, view = "dash";
  function show(html, cls, label) { if (layer) layer.remove(); else last = document.activeElement; layer = document.createElement("div"); layer.className = "bo-layer " + cls; layer.setAttribute("role", "dialog"); layer.setAttribute("aria-modal", "true"); layer.setAttribute("aria-label", label); layer.innerHTML = html; document.body.appendChild(layer); document.body.classList.add("locked"); }
  function leave() { endTrail(); if (layer) layer.remove(); layer = null; mode = ""; dirty = false; document.body.classList.remove("locked"); if (last && last.focus) last.focus({ preventScroll: true }); }
  function close() {
    if (mode === "office" && dirty) { ask(T("You have changes that aren't saved yet.", "Tienes cambios sin guardar."), T("Leave without saving", "Salir sin guardar"), leave); return; } leave();
  }
  function ask(q, yes, fn) { var d = document.createElement("div"); d.className = "bo-ask"; d.innerHTML = "<div><p>" + esc(q) + '</p><button class="b1" data-y>' + esc(yes) + '</button><button class="b2" data-n>' + T("Keep editing", "Seguir editando") + "</button></div>"; layer.appendChild(d); $("[data-n]", d).focus(); d.addEventListener("click", function (e) { if (e.target.closest("[data-y]")) { d.remove(); fn(); } else if (e.target === d || e.target.closest("[data-n]")) d.remove(); e.stopPropagation(); }); }
  function pad() {
    mode = "pad"; entry = "";
    show('<div class="bo-pad"><button class="bo-x" data-act="close" aria-label="' + T("Close", "Cerrar") + '">' + ic("x") + '</button><img src="images/logo.webp" alt="" width="720" height="720"><h3>' + T("Owner access", "Acceso de la dueña") + '</h3><p class="bo-msg">' + T("Enter your PIN", "Escribe tu PIN") + '</p><div class="bo-dots"><i></i><i></i><i></i><i></i></div><div class="bo-keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "del"].map(function (k) { return k === "" ? "<span></span>" : '<button data-k="' + k + '"' + (k === "del" ? ' aria-label="' + T("Delete", "Borrar") + '">' + ic("x") : ">" + k) + "</button>"; }).join("") + '</div><button class="b2" data-act="close">' + T("Cancel", "Cancelar") + "</button>" + (read(PINK, null) ? "" : '<p class="bo-demo">' + T("Proposal demo PIN: 1234", "PIN de demostración: 1234") + "</p>") + "</div>", "pad", T("Owner access", "Acceso de la dueña"));
    $("[data-k]", layer).focus(); if (locked()) say(LM());
  }
  function LM() { return T("Too many tries. Try again in a minute.", "Demasiados intentos. Intenta en un minuto."); }
  function locked() { return read(LOCK, { u: 0 }).u > Date.now(); }
  function say(m) { var p = $(".bo-msg", layer); p.textContent = m; p.classList.add("bad"); }
  function press(k) {
    if (mode !== "pad") return; if (locked()) { say(LM()); return; }
    entry = k === "del" ? entry.slice(0, -1) : (entry + k).slice(0, 4);
    $$(".bo-dots i", layer).forEach(function (d, i) { d.className = i < entry.length ? "on" : ""; });
    if (entry.length < 4) return;
    if (entry === read(PINK, "1234")) { write(LOCK, { n: 0, u: 0 }); mode = "in"; setTimeout(function () { if (mode === "in") office(); }, 160); return; }
    var l = read(LOCK, { n: 0, u: 0 }); l.n = (l.n || 0) + 1; l.u = 0; if (l.n >= 5) { l.n = 0; l.u = Date.now() + 60000; } write(LOCK, l); entry = "";
    $$(".bo-dots i", layer).forEach(function (d) { d.className = ""; }); say(l.u ? LM() : T("That PIN didn't match. Try again.", "Ese PIN no coincide. Intenta otra vez."));
  }

  /* ---------- data ---------- */
  function load() {
    var s = read(STORE, {}) || {};
    draft = { edits: copy(s.edits || {}), banner: copy(s.banner || { on: false, en: "", es: "", until: "" }), status: copy(s.status || { on: false, v: "open" }) };
    ["services", "words", "uploads", "hours", "photo"].forEach(function (k) { draft[k] = copy(D[k]); }); dirty = false;
  }
  function keep() { var c = read(STORE, {}), h = read(HIST, []); h.unshift({ at: Date.now(), d: c || {} }); while (h.length && !write(HIST, h.slice(0, 12))) h.pop(); }
  function save() {
    draft.words = draft.words.filter(function (a) { return (a.en || a.es || "").trim(); }).map(function (a) { return { en: a.en || a.es, es: a.es || a.en, by: a.by }; });
    for (var i = 0; i < 7; i++) if (draft.hours[i] && draft.hours[i].o >= draft.hours[i].c) { A.toast(T("Closing time has to be after opening time.", "La hora de cierre debe ser después de la de apertura.")); return; }
    keep(); if (!write(STORE, draft)) { A.toast(T("Couldn't save. The photos may be too big.", "No se pudo guardar. Las fotos pueden ser muy grandes.")); return; }
    A.render(); load(); draw(); A.toast(T("Saved. Your card is updated.", "Guardado. Tu tarjeta está al día."));
  }
  function touch() { dirty = true; bar(); }
  function bar() { var b = $(".bo-save", layer); if (b) b.hidden = !dirty; }
  function nextDay(n) { var d = new Date(); d.setDate(d.getDate() + n); while (d.getDay() % 6 === 0) d.setDate(d.getDate() + 1); return A.iso(d); }
  function seed() {
    if (read(SEEDED, false)) return; write(SEEDED, true);
    var r = read(REQS, []), now = new Date().toISOString();
    write(REQS, r.concat([{ id: 1, sample: true, at: now, name: "Sample visitor A", svc: "tour", where: "deland", day: nextDay(2), time: "10:00", pay: "2", st: "new" }, { id: 2, sample: true, at: now, name: "Sample visitor B", svc: "volunteer", where: "orange", day: nextDay(8), time: "14:00", pay: "1", st: "ok" }, { id: 3, sample: true, at: now, name: "Sample visitor C", svc: "scholarship", where: "deland", day: nextDay(6), time: "11:00", pay: "2", st: "new" }]));
  }
  function reqs() { return read(REQS, []); }
  function isNew(r) { return r.st === "new"; }
  function nm(sid) { var s = D.services.filter(function (x) { return x.sid === sid; })[0]; return s ? T(s.en, s.es) : T("Reason to confirm", "Motivo por confirmar"); }
  function opt(list, k) { var f = list.filter(function (o) { return o[0] === k; })[0]; return f ? T(f[1], f[2]) : ""; }
  function day(isoD) { var p = isoD.split("-"); return new Date(+p[0], p[1] - 1, +p[2]); }
  function fmt(d, o) { return d.toLocaleString(T("en-US", "es-US"), o); }

  /* ---------- shell ---------- */
  var NAV = [["dash", "home", "Dashboard", "Inicio"], ["reqs", "inbox", "Requests", "Solicitudes"], ["edit", "pen", "Edit card", "Editar"], ["aff", "heart", "Thanks", "Gracias"], ["svc", "list", "Ways to help", "Formas de ayudar"], ["pics", "image", "Photos", "Fotos"], ["hrs", "cal", "Visiting hours", "Horario"], ["kit", "mega", "Share kit", "Para compartir"], ["set", "gear", "Settings", "Ajustes"]];
  function navBtn(n) { var c = n[0] === "reqs" ? reqs().filter(isNew).length : 0; return '<button data-go="' + n[0] + '"' + (view === n[0] ? ' aria-current="page"' : "") + ">" + ic(n[1]) + "<span>" + T(n[2], n[3]) + "</span>" + (c ? '<i class="bdg">' + c + "</i>" : "") + "</button>"; }
  function office() {
    seed(); load(); mode = "office"; view = "dash";
    show('<div class="bo"><aside class="side"><img src="images/logo.webp" alt="Sender Retreat Foundation" width="720" height="720"><nav></nav><small>' + T("Demo: saved on this device", "Demo: se guarda en este equipo") + '</small></aside><div class="bmain"><header class="btop"><img src="images/logo.webp" alt="" width="720" height="720"><b class="crumb"></b><button class="rnd" data-act="tips" aria-label="' + T("Help tips", "Consejos") + '">' + ic("help") + '</button><button class="rnd lg" data-act="lang"></button><button class="b2 sm" data-act="close"></button></header><div class="bview" tabindex="-1"></div><div class="bo-save" hidden><button class="b2" data-act="discard"></button><button class="b1" data-act="save"></button></div><nav class="btabs"></nav></div></div>', "office", T("Back office", "Panel"));
    draw(); $(".bview", layer).focus(); trail();
  }
  function frame() {
    $(".side nav", layer).innerHTML = NAV.map(navBtn).join("");
    var more = NAV.slice(4).some(function (n) { return n[0] === view; });
    $(".btabs", layer).innerHTML = NAV.slice(0, 4).map(navBtn).join("") + '<button data-act="more"' + (more ? ' aria-current="page"' : "") + ">" + ic("menu") + "<span>" + T("More", "Más") + "</span></button>";
    var n = NAV.filter(function (x) { return x[0] === view; })[0]; $(".crumb", layer).textContent = T(n[2], n[3]);
    $("[data-act=lang]", layer).textContent = T("ES", "EN"); $(".btop [data-act=close]", layer).textContent = T("View card", "Ver tarjeta");
    $("[data-act=discard]", layer).textContent = T("Discard", "Descartar"); $("[data-act=save]", layer).textContent = T("Save changes", "Guardar cambios"); bar();
  }
  function draw() { if (mode !== "office") return; frame(); var v = $(".bview", layer); v.innerHTML = V[view](); v.scrollTop = 0; if (view === "kit") cap(); }
  function panel(title, body, extra) { return '<section class="pn"><div class="pn-h"><h3>' + title + "</h3>" + (extra || "") + "</div>" + body + "</section>"; }
  function sw(attr, on, label) { return '<label class="sw"><input type="checkbox" ' + attr + (on ? " checked" : "") + "><i></i><span>" + label + "</span></label>"; }
  function two(a, b) { return '<div class="two2"><label>English' + a + "</label><label>Español" + b + "</label></div>"; }
  function row(r) {
    var d = day(r.day), st = { new: ["New", "Nueva"], ok: ["Confirmed", "Confirmada"], done: ["Done", "Lista"] }[r.st] || ["", ""];
    return '<button class="rq" data-go="reqs"><span class="dt"><b>' + d.getDate() + "</b>" + fmt(d, { month: "short" }) + "</span><span><b>" + esc(r.name || T("No name yet", "Sin nombre")) + "</b><small>" + esc(nm(r.svc)) + ", " + A.ampm(r.time) + '</small></span><em class="st ' + r.st + '">' + T(st[0], st[1]) + "</em></button>";
  }
  var LABEL = { tag: ["Tagline", "Frase principal"], role: ["What you do", "Qué hacen"], pathTitle: ["Help heading", "Título de ayuda"], dayTitle: ["Day of care heading", "Título del día de cuidado"], dayLede: ["Day of care intro", "Introducción del día de cuidado"], abTitle: ["About heading", "Título sobre ti"], ab1: ["About, first part", "Sobre ti, primera parte"], ab2: ["About, second part", "Sobre ti, segunda parte"], quote: ["Quote", "Cita"], wTitle: ["Notes heading", "Título de notas"], galTitle: ["Photos heading", "Título de fotos"], visTitle: ["Visit heading", "Título de visita"], visLede: ["Visit note", "Nota de visita"], say: ["Letter line", "Frase de la carta"] };
  var DN = [["Monday", "Lunes"], ["Tuesday", "Martes"], ["Wednesday", "Miércoles"], ["Thursday", "Jueves"], ["Friday", "Viernes"], ["Saturday", "Sábado"], ["Sunday", "Domingo"]];
  var V = {
    dash: function () {
      var h = new Date().getHours(), s = read(STATS, {}), cut = A.iso(new Date(Date.now() - 29 * 864e5)), k = {}, r = reqs(), today = A.iso(new Date()), wk = A.iso(new Date(Date.now() + 7 * 864e5)), st = read(STORE, {}) || {};
      Object.keys(s).forEach(function (d) { if (d >= cut) Object.keys(s[d]).forEach(function (x) { k[x] = (k[x] || 0) + s[d][x]; }); });
      var ck = [[!!st.hours && JSON.stringify(st.hours) !== JSON.stringify(A.orig.hours), "Check your visiting hours", "Revisa el horario", "hrs"], [!!st.words && JSON.stringify(st.words) !== JSON.stringify(A.orig.words), "Add a thank-you note from a family", "Añade una nota de una familia", "aff"], [D.uploads.length > 0, "Add photos from your events", "Añade fotos de tus eventos", "pics"], [!r.some(function (x) { return x.sample; }), "Clear the sample requests", "Borra las solicitudes de muestra", "reqs"], [!!read(PINK, null), "Choose your own PIN", "Escoge tu propio PIN", "set"]];
      var n = ck.filter(function (c) { return c[0]; }).length, up = r.filter(function (x) { return x.st !== "done" && x.day >= today; }).sort(function (a, b) { return (a.day + a.time).localeCompare(b.day + b.time); });
      var days = []; for (var i = 13; i >= 0; i--) { var dt = new Date(Date.now() - i * 864e5); days.push([fmt(dt, { month: "short", day: "numeric" }), (s[A.iso(dt)] || {}).view || 0]); }
      var mx = Math.max.apply(null, days.map(function (d) { return d[1]; }).concat(1));
      return "<h2>" + (h < 12 ? T("Good morning", "Buenos días") : h < 18 ? T("Good afternoon", "Buenas tardes") : T("Good evening", "Buenas noches")) + ', ' + esc(D.first) + '</h2><p class="sub2">' + T("Here's what's happening with your card.", "Esto es lo que pasa con tu tarjeta.") + '</p><div class="kpis">' +
        [[r.filter(isNew).length, "New requests", "Solicitudes nuevas"], [r.filter(function (x) { return x.st === "ok" && x.day >= today && x.day <= wk; }).length, "Visits in 7 days", "Visitas en 7 días"], [k.view || 0, "Card views, 30 days", "Vistas, 30 días"], [k.save || 0, "Contacts saved", "Contactos guardados"]].map(function (x) { return "<div><b>" + x[0] + "</b><span>" + T(x[1], x[2]) + "</span></div>"; }).join("") + "</div>" +
        (n < ck.length ? panel(T("Finish setting up", "Termina de configurar"), '<div class="pg"><i style="width:' + n / ck.length * 100 + '%"></i></div><ul class="ck">' + ck.map(function (c) { return '<li><button data-go="' + c[3] + '" class="' + (c[0] ? "ok" : "") + '"><i></i>' + T(c[1], c[2]) + "</button></li>"; }).join("") + "</ul>", "<span>" + n + T(" of ", " de ") + ck.length + "</span>") : "") +
        panel(T("Coming up", "Próximas"), up.length ? up.slice(0, 4).map(row).join("") : '<p class="em">' + T("Nothing scheduled. New requests from your card land here.", "Nada en agenda. Las solicitudes de tu tarjeta llegan aquí.") + "</p>", '<button class="lk" data-go="reqs">' + T("View all", "Ver todas") + "</button>") +
        panel(T("Card views, last 14 days", "Vistas, últimos 14 días"), '<div class="bars">' + days.map(function (d) { return '<i style="height:' + Math.max(4, d[1] / mx * 100) + '%" title="' + d[0] + ": " + d[1] + '"></i>'; }).join("") + '</div><div class="bax"><span>' + days[0][0] + "</span><span>" + T("Today: ", "Hoy: ") + days[13][1] + '</span></div><p class="nt">' + [["donate", "Donate presses", "Donar"], ["book", "Day requests opened", "Pedidos de día"], ["apply", "Scholarship info", "Becas"], ["call", "Calls", "Llamadas"], ["text", "Texts", "Textos"], ["share", "Shares", "Compartidas"]].map(function (x) { return "<span>" + T(x[1], x[2]) + " <b>" + (k[x[0]] || 0) + "</b></span>"; }).join("") + "</p>");
    },
    reqs: function () {
      var r = reqs(), g = [["new", "New", "Nuevas"], ["ok", "Confirmed", "Confirmadas"], ["done", "Done", "Listas"]];
      return "<h2>" + T("Requests", "Solicitudes") + '</h2><p class="sub2">' + T("Confirm a time, text back, then mark it done.", "Confirma la hora, responde por texto y márcala lista.") + "</p>" + (r.some(function (x) { return x.sample; }) ? '<div class="demo"><span>' + T("The sample visitors show you how this looks.", "Los visitantes de muestra enseñan cómo se ve.") + '</span><button class="lk" data-act="nosample">' + T("Clear samples", "Borrar muestras") + "</button></div>" : "") +
        g.map(function (x) {
          var l = r.filter(function (q) { return q.st === x[0]; }); if (!l.length && x[0] !== "new") return "";
          return panel(T(x[1], x[2]), l.length ? l.map(function (q) {
            var d = day(q.day), w = fmt(d, { weekday: "long", month: "long", day: "numeric" }), ph = (q.phone || "").replace(/\D/g, ""), m = T("Hi" + (q.name ? " " + q.name : "") + ", this is " + D.first + " at the Sender Retreat Foundation. You're set for " + w + " at " + A.ampm(q.time) + ". Reply here if you need to change it.", "Hola" + (q.name ? " " + q.name : "") + ", soy " + D.first + " de Sender Retreat Foundation. Quedamos para el " + w + " a las " + A.ampm(q.time) + ". Responde aquí si necesitas cambiarla.");
            return '<article class="rc"><div><b>' + esc(q.name || T("No name yet", "Sin nombre")) + "</b><small>" + w + ", " + A.ampm(q.time) + "</small><small>" + esc([nm(q.svc), opt(A.where, q.where), q.pay ? opt(A.pay, q.pay) : "", q.phone].filter(Boolean).join(", ")) + '</small></div><div class="ac">' + (q.st === "new" ? '<button class="b1 sm" data-st="ok" data-id="' + q.id + '">' + T("Confirm", "Confirmar") + "</button>" : "") + (ph.length >= 10 ? '<a class="b2 sm" href="sms:+' + (ph.length === 10 ? "1" : "") + ph + "?&body=" + encodeURIComponent(m) + '">' + T("Text back", "Responder") + "</a>" : "") + (q.st === "ok" ? '<button class="b2 sm" data-st="done" data-id="' + q.id + '">' + T("Mark done", "Marcar lista") + "</button>" : "") + '<button class="b2 sm" data-st="del" data-id="' + q.id + '">' + T("Delete", "Borrar") + "</button></div></article>";
          }).join("") : '<p class="em">' + T("You're all caught up.", "Estás al día.") + "</p>", "<span>" + l.length + "</span>");
        }).join("") + '<p class="nt">' + T("On this proposal, requests show up here only when they're sent from this same device. On your finished card, every request comes in.", "En esta propuesta, solo aparecen las solicitudes enviadas desde este mismo equipo. En tu tarjeta final llegan todas.") + "</p>";
    },
    edit: function () {
      return "<h2>" + T("Edit card", "Editar tarjeta") + '</h2><p class="sub2">' + T("Nothing changes on your card until you press Save changes.", "Nada cambia en tu tarjeta hasta que presiones Guardar cambios.") + "</p>" +
        panel(T("Availability", "Disponibilidad"), sw('data-f="status.on"', draft.status.on, T("Show it under my name", "Mostrarla bajo mi nombre")) + '<select data-f="status.v" aria-label="' + T("Availability", "Disponibilidad") + '">' + Object.keys(A.status).map(function (k) { return '<option value="' + k + '"' + (draft.status.v === k ? " selected" : "") + ">" + T(A.status[k][0], A.status[k][1]) + "</option>"; }).join("") + "</select>") +
        panel(T("Announcement", "Anuncio"), sw('data-f="banner.on"', draft.banner.on, T("Show it on my card", "Mostrarlo en mi tarjeta")) + two('<textarea rows="2" data-f="banner.en" placeholder="Our next caregiver workshop is January 15">' + esc(draft.banner.en) + "</textarea>", '<textarea rows="2" data-f="banner.es" placeholder="Próximo taller para cuidadores: 15 de enero">' + esc(draft.banner.es) + "</textarea>") + "<label>" + T("Take it down after (optional)", "Quitarlo después del (opcional)") + '<input type="date" data-f="banner.until" value="' + esc(draft.banner.until) + '"></label>') +
        panel(T("Words on your card", "Textos de tu tarjeta"), $$("#card [data-edit]").map(function (el) { var k = el.dataset.edit, e = draft.edits[k] || {}; return '<div class="fld"><b>' + T(LABEL[k][0], LABEL[k][1]) + "</b>" + two('<textarea rows="2" data-e="' + k + '" data-l="en">' + esc(e.en || el.dataset.en) + "</textarea>", '<textarea rows="2" data-e="' + k + '" data-l="es">' + esc(e.es || el.dataset.origEs) + "</textarea>") + "</div>"; }).join(""));
    },
    aff: function () {
      return "<h2>" + T("Thank-you notes", "Agradecimientos") + '</h2><p class="sub2">' + T("What families say on your card, and thank-you pictures for your donors.", "Lo que dicen las familias en tu tarjeta, e imágenes de gracias para tus donantes.") + "</p>" +
        panel(T("Thank a donor", "Dale las gracias a un donante"), "<label>" + T("Name to thank", "Nombre") + '<input id="boDonor" autocomplete="off" placeholder="The Garcia family"></label><button class="b1 sm" data-act="thank">' + T("Make the picture", "Crear la imagen") + "</button>") +
        draft.words.map(function (a, i) { return '<section class="pn">' + two('<textarea rows="2" data-a="' + i + '" data-l="en">' + esc(a.en) + "</textarea>", '<textarea rows="2" data-a="' + i + '" data-l="es">' + esc(a.es) + "</textarea>") + "<label>" + T("Who said it", "Quién lo dijo") + '<input data-a="' + i + '" data-l="by" value="' + esc(a.by) + '"></label><div class="ac"><button class="b1 sm" data-post="' + i + '">' + T("Make a post", "Hacer publicación") + '</button><button class="rnd" data-amv="' + i + '" aria-label="' + T("Move up", "Subir") + '"' + (i ? "" : " disabled") + ">" + ic("up") + '</button><button class="rnd" data-adel="' + i + '" aria-label="' + T("Delete", "Borrar") + '">' + ic("trash") + "</button></div></section>"; }).join("") +
        '<button class="b2" data-act="addaff">' + T("Add a note", "Añadir una nota") + "</button>";
    },
    svc: function () {
      return "<h2>" + T("Ways to help", "Formas de ayudar") + '</h2><p class="sub2">' + T("What people can ask for on your card.", "Lo que la gente puede pedir en tu tarjeta.") + "</p>" +
        draft.services.map(function (s, i) { return '<section class="pn">' + two('<input data-s="' + i + '" data-k="en" value="' + esc(s.en) + '">', '<input data-s="' + i + '" data-k="es" value="' + esc(s.es) + '">') + two('<input data-s="' + i + '" data-k="den" value="' + esc(s.den) + '">', '<input data-s="' + i + '" data-k="des" value="' + esc(s.des) + '">') + sw('data-s="' + i + '" data-k="hidden"', s.hidden, T("Hide from my card", "Ocultar de mi tarjeta")) + "</section>"; }).join("");
    },
    pics: function () {
      return "<h2>" + T("Photos", "Fotos") + '</h2><p class="sub2">' + T("Your portrait and photos from the Foundation.", "Tu retrato y fotos de la Fundación.") + "</p>" +
        panel(T("My portrait", "Mi retrato"), '<div class="pp"><span class="ph"><img src="' + esc(draft.photo) + '" alt=""></span><div class="ac"><label class="b2 upl">' + T("Change it", "Cambiarlo") + '<input type="file" id="boMe" accept="image/*"></label></div></div><p class="em">' + T("A photo with a clear or white background looks best.", "Una foto con fondo blanco o transparente se ve mejor.") + "</p>") +
        panel(T("Gallery", "Galería"), '<label class="b1 upl">' + T("Upload photos", "Subir fotos") + '<input type="file" id="boUp" accept="image/*" multiple></label>' + (draft.uploads.length ? '<div class="pgd">' + draft.uploads.map(function (u, i) { return '<div><img src="' + esc(u.src) + '" alt=""><button class="rnd" data-udel="' + i + '" aria-label="' + T("Delete photo", "Borrar foto") + '">' + ic("trash") + "</button></div>"; }).join("") + "</div>" : '<p class="em">' + T("Events, volunteers and activities. Ask permission before posting someone's face.", "Eventos, voluntarios y actividades. Pide permiso antes de publicar la cara de alguien.") + "</p>"));
    },
    hrs: function () {
      return "<h2>" + T("Visiting hours", "Horario de visitas") + '</h2><p class="sub2">' + T("Your calendar only offers times inside these hours.", "Tu calendario solo ofrece horas dentro de este horario.") + "</p>" + panel(T("Weekly hours", "Horario semanal"), draft.hours.map(function (h, i) { return '<div class="hr2">' + sw('data-h="' + i + '" data-k="on"', !!h, T(DN[i][0], DN[i][1])) + (h ? '<select data-h="' + i + '" data-k="o" aria-label="' + T("Opens", "Abre") + '">' + times(h.o) + '</select><select data-h="' + i + '" data-k="c" aria-label="' + T("Closes", "Cierra") + '">' + times(h.c) + "</select>" : "<em>" + T("Closed", "Cerrado") + "</em>") + "</div>"; }).join("")) + '<p class="nt">' + T("These come from the Foundation's website. Change them here any time.", "Vienen de la página de la Fundación. Cámbialas aquí cuando quieras.") + "</p>";
    },
    kit: function () {
      return "<h2>" + T("Share kit", "Para compartir") + '</h2><p class="sub2">' + T("Ready to post, print or send.", "Listo para publicar, imprimir o enviar.") + "</p>" +
        panel(T("Your card link", "El enlace de tu tarjeta"), '<p class="url">' + esc(D.url.replace("https://", "")) + '</p><div class="ac"><button class="b1 sm" data-act="copylink">' + T("Copy link", "Copiar enlace") + '</button><button class="b2 sm" data-act="share">' + T("Share", "Compartir") + "</button></div>") +
        panel(T("Your QR code", "Tu código QR"), '<div class="kq"><img src="images/qr.svg" alt="QR" width="130" height="130"><p>' + T("Print it for your front desk, flyers and event tables.", "Imprímelo para tu recepción, volantes y mesas de eventos.") + '</p></div><div class="ac"><button class="b2 sm" data-act="qrpng">' + T("Download to print", "Descargar para imprimir") + "</button></div>") +
        panel(T("Caption to paste", "Texto para publicar"), '<select id="boCap" aria-label="' + T("Pick a caption", "Escoge un texto") + '">' + CAP.map(function (c, i) { return '<option value="' + i + '">' + T(c[0], c[1]) + "</option>"; }).join("") + '</select><textarea id="boCapT" rows="7" readonly></textarea><button class="b1 sm" data-act="copycap">' + T("Copy caption", "Copiar texto") + "</button>");
    },
    set: function () {
      var h = read(HIST, []);
      return "<h2>" + T("Settings", "Ajustes") + "</h2>" + panel(T("Help tips", "Consejos"), sw("data-tipsw", read(TIPS, {}).off !== true, T("Show tips when I open a page", "Mostrar consejos al abrir una página"))) +
        panel(T("Change your PIN", "Cambia tu PIN"), "<label>" + T("New PIN, 4 numbers", "PIN nuevo, 4 números") + '<input id="boPin" inputmode="numeric" maxlength="4" autocomplete="off"></label><button class="b2 sm" data-act="pin">' + T("Change PIN", "Cambiar PIN") + "</button>") +
        panel(T("Saved versions", "Versiones guardadas"), h.length ? h.map(function (x, i) { return '<div class="pr"><span>' + fmt(new Date(x.at), { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true }) + '</span><button class="b2 sm" data-restore="' + i + '">' + T("Bring back", "Recuperar") + "</button></div>"; }).join("") : '<p class="em">' + T("Each time you save, the earlier version is kept here.", "Cada vez que guardas, la versión anterior queda aquí.") + "</p>") +
        panel(T("Start over", "Empezar de nuevo"), "<label>" + T("Type RESET to put the card back to how Angel delivered it", "Escribe RESET para volver a como Angel la entregó") + '<input id="boReset" autocomplete="off"></label><button class="b2 sm" data-act="reset">' + T("Reset my card", "Reiniciar mi tarjeta") + "</button>") +
        panel(T("Need a hand?", "¿Necesitas ayuda?"), '<div class="ac"><a class="b1 sm" href="https://wa.me/14079609004?text=' + encodeURIComponent("Hi Angel, this is " + D.first + " from the Sender Retreat Foundation. I need a hand with my card.") + '" target="_blank" rel="noopener">WhatsApp Angel</a><a class="b2 sm" href="sms:+14079609004?&body=' + encodeURIComponent("Hi Angel, this is " + D.first + " from the Sender Retreat Foundation. I need a hand with my card.") + '">' + T("Text Angel", "Texto a Angel") + '</a></div>') + '<button class="b2" data-act="close">' + T("Sign out", "Cerrar sesión") + "</button>";
    }
  };
  function times(v) { var o = ""; for (var m = 420; m <= 1260; m += 30) { var t = ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + m % 60).slice(-2); o += '<option value="' + t + '"' + (t === v ? " selected" : "") + ">" + A.ampm(t) + "</option>"; } return o; }
  var CAP = [["Scholarships", "Becas", "Caring for a parent, a spouse or a veteran, and worn out? The Sender Retreat Foundation offers scholarships for up to two days a week of adult day care in Volusia County, while funds last. Start here: {u}", "¿Cuidas a tu mamá, a tu pareja o a un veterano y ya no puedes más? Sender Retreat Foundation ofrece becas de hasta dos días por semana de cuidado diurno en el condado de Volusia, mientras haya fondos. Empieza aquí: {u}"], ["Give", "Donar", "No senior left behind. Your gift pays for a day of meals, care and company for a senior who couldn't afford it. Everyone at the Foundation is a volunteer. Give here: {u}", "Ningún adulto mayor se queda atrás. Tu donación paga un día de comida, cuidado y compañía para alguien que no puede pagarlo. Todos en la Fundación somos voluntarios. Dona aquí: {u}"], ["Volunteers", "Voluntarios", "Got an hour for crafts, dominoes, music or a good conversation? Our seniors would love to meet you. No experience needed, we train you: {u}", "¿Tienes una hora para manualidades, dominó, música o una buena conversación? Nuestros adultos mayores quieren conocerte. No necesitas experiencia, te entrenamos: {u}"]];
  function cap() { var c = CAP[+$("#boCap", layer).value]; $("#boCapT", layer).value = T(c[2], c[3]).replace("{u}", D.url); }
  function clip(t, m) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { A.toast(m); }, function () { A.toast(t.slice(0, 90)); }); }

  /* ---------- picture downloads ---------- */
  function give(canvas, name) {
    canvas.toBlob(function (b) {
      var f = window.File ? new File([b], name, { type: "image/png" }) : null;
      if (f && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).catch(function () {}); return; }
      var u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
    }, "image/png");
  }
  function img(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); }
  function post(i, l) {
    var a = typeof i === "string" ? { en: "Thank you, " + i + ". Because of you, no senior is left behind.", es: "Gracias, " + i + ". Por ti, ningún adulto mayor se queda atrás.", by: "" } : draft.words[i], txt = (l === "es" ? a.es || a.en : a.en || a.es) || "", c = document.createElement("canvas"); c.width = c.height = 1080; var x = c.getContext("2d");
    return Promise.all([img("images/logo.webp"), document.fonts.load('600 64px Literata')]).then(function (r) {
      var g = x.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, "#A9D8F2"); g.addColorStop(1, "#F1F9FE"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
      x.fillStyle = "#DDA83A"; x.fillRect(0, 1052, 1080, 28); x.drawImage(r[0], 380, 70, 320, 320);
      x.fillStyle = "#17406B"; x.textAlign = "center"; var size = 76, lines;
      do { x.font = "600 " + size + "px Literata,Georgia,serif"; lines = []; var ln = ""; txt.split(/\s+/).forEach(function (w) { if (x.measureText(ln + " " + w).width > 880 && ln) { lines.push(ln); ln = w; } else ln = (ln + " " + w).trim(); }); lines.push(ln); size -= 4; } while (lines.length * size * 1.3 > 440 && size > 34);
      var lh = size * 1.32; lines.forEach(function (t, n) { x.fillText(t, 540, 690 - (lines.length - 1) * lh / 2 + n * lh); });
      x.font = '600 34px "Atkinson Hyperlegible Next",sans-serif'; x.fillStyle = "#7E570B"; x.fillText(a.by || "Sender Retreat Foundation", 540, 990); return c;
    });
  }
  function postBox(i, l) {
    post(i, l).then(function (c) {
      var d = $(".bo-ask", layer) || document.createElement("div"); d.className = "bo-ask";
      d.innerHTML = '<div class="pst"><img src="' + c.toDataURL("image/jpeg", .9) + '" alt="' + T("Your picture", "Tu imagen") + '"><div class="seg2"><button data-pl="en"' + (l === "en" ? ' class="on"' : "") + '>English</button><button data-pl="es"' + (l === "es" ? ' class="on"' : "") + '>Español</button></div><button class="b1" data-dl>' + T("Save or share picture", "Guardar o compartir") + '</button><button class="b2" data-n>' + T("Close", "Cerrar") + "</button></div>";
      d.onclick = function (e) { e.stopPropagation(); var p = e.target.closest("[data-pl]"); if (p) postBox(i, p.dataset.pl); else if (e.target.closest("[data-dl]")) give(c, "sender-retreat-thank-you-" + l + ".png"); else if (e.target === d || e.target.closest("[data-n]")) d.remove(); };
      layer.appendChild(d); $("[data-dl]", d).focus();
    }).catch(function () { A.toast(T("Couldn't make the picture. Try again.", "No se pudo crear la imagen. Intenta otra vez.")); });
  }

  /* ---------- tip trails ---------- */
  var TR = {
    dash: [[null, "Welcome to your back office, " + D.first, "Te damos la bienvenida, " + D.first, "This is where you run your card. Here's a quick look around. You can turn these tips off any time.", "Aquí manejas tu tarjeta. Te doy un recorrido corto. Puedes apagar estos consejos cuando quieras."], ["[data-act=lang]", "English or Spanish", "Inglés o español", "Press this to switch the whole office and your card.", "Presiona aquí para cambiar el panel y tu tarjeta."], [".kpis", "Your numbers", "Tus números", "New requests, visits this week, and how many people opened or saved your card.", "Solicitudes nuevas, visitas de la semana y cuántas personas vieron o guardaron tu tarjeta."], [".ck", "Finish setting up", "Termina de configurar", "Press each one to go right to it. They check themselves off.", "Presiona cada una para ir directo. Se marcan solas."]],
    reqs: [[".pn", "Requests land here", "Aquí llegan las solicitudes", "Press Confirm to hold the time, then Text back to let them know. The message is already written.", "Presiona Confirmar para apartar la hora y luego Responder para avisarle. El mensaje ya está escrito."]],
    edit: [[".pn", "Change any words you like", "Cambia los textos que quieras", "English and Spanish sit side by side. Nothing goes live until you press Save changes.", "Inglés y español van juntos. Nada se publica hasta que presiones Guardar cambios."]],
    aff: [["#boDonor", "Thank someone by name", "Da las gracias por nombre", "Type a donor's name and you get a picture with your logo, ready to text or post.", "Escribe el nombre de un donante y recibes una imagen con tu logo, lista para enviar o publicar."]],
    svc: [[".pn", "Ways to help", "Formas de ayudar", "Rename one or hide it for now. The request form follows along.", "Cambia el nombre u ocúltala por ahora. El formulario se actualiza solo."]],
    pics: [[".upl", "Add your own photos", "Añade tus fotos", "Pick them from your phone. A photo section appears on your card once you save.", "Escógelas de tu teléfono. La sección de fotos aparece en tu tarjeta al guardar."]],
    hrs: [[".pn", "Set your week", "Organiza tu semana", "Turn a day off or change its hours. People can only ask for times that fit.", "Apaga un día o cambia sus horas. La gente solo puede pedir horas que quepan."]],
    kit: [[".pn", "Get the word out", "Da a conocer la Fundación", "Copy your link, print your QR, or paste a ready caption.", "Copia tu enlace, imprime tu QR o pega un texto listo."]]
  };
  var tt = null, ti = 0;
  function trail(force) { var s = read(TIPS, {}); endTrail(); if (!TR[view] || (!force && (s.off || s[view]))) return; ti = 0; tip(); }
  function endTrail() { if (tt) tt.remove(); tt = null; $$(".bo-hl").forEach(function (x) { x.classList.remove("bo-hl"); }); }
  function seenTip(off) { var s = read(TIPS, {}); s[view] = 1; if (off) s.off = true; write(TIPS, s); endTrail(); }
  function tip() {
    endTrail(); var L = TR[view], s = L[ti], el = s[0] && $(s[0], layer); if (s[0] && (!el || !el.offsetParent)) { if (ti < L.length - 1) { ti++; tip(); } else seenTip(); return; }
    if (el) { el.classList.add("bo-hl"); if (el.closest(".bview")) el.scrollIntoView({ block: "center" }); }
    tt = document.createElement("div"); tt.className = "bo-tip"; tt.innerHTML = '<div class="tbox"><div class="tdots">' + (L.length > 1 ? L.map(function (_, i) { return "<i" + (i === ti ? ' class="on"' : "") + "></i>"; }).join("") : "") + "</div><h4>" + T(s[1], s[2]) + "</h4><p>" + T(s[3], s[4]) + '</p><div class="ac"><button class="lk" data-toff>' + T("Turn off tips", "Apagar consejos") + '</button><button class="b1 sm" data-tnext>' + (ti < L.length - 1 ? T("Next", "Siguiente") : T("Got it", "Entendido")) + "</button></div></div>";
    layer.appendChild(tt); var bx = $(".tbox", tt);
    if (el) { var r = el.getBoundingClientRect(), bh = bx.offsetHeight, y = r.bottom + 14; if (y + bh > innerHeight - 10) y = r.top - bh - 14; if (y < 10) y = innerHeight - bh - 90; bx.style.top = y + "px"; } else bx.style.top = Math.max(20, (innerHeight - bx.offsetHeight) / 2) + "px";
    $("[data-tnext]", tt).focus({ preventScroll: true });
  }

  /* ---------- events ---------- */
  function go(v) { view = v; draw(); trail(); }
  function guarded(fn) { if (dirty) ask(T("Save your changes first?", "¿Guardar tus cambios primero?") + " " + T("You have changes that aren't saved.", "Tienes cambios sin guardar."), T("Leave them", "Descartarlos"), function () { load(); fn(); }); else fn(); }
  function more() { var d = document.createElement("div"); d.className = "bo-ask mr"; d.innerHTML = "<div>" + NAV.slice(4).map(navBtn).join("") + "</div>"; d.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); e.stopPropagation(); d.remove(); if (b) guarded(function () { go(b.dataset.go); }); }); layer.appendChild(d); $("button", d).focus(); }
  var ACT = {
    close: close, save: save, more: more, tips: function () { if (TR[view]) trail(true); else A.toast(T("No tips on this page.", "Esta página no tiene consejos.")); },
    discard: function () { load(); draw(); A.toast(T("Changes discarded.", "Cambios descartados.")); },
    lang: function () { guarded(function () { A.setLang(es() ? "en" : "es"); load(); draw(); }); },
    nosample: function () { write(REQS, reqs().filter(function (r) { return !r.sample; })); draw(); },
    addaff: function () { draft.words.push({ en: "", es: "", by: "" }); touch(); draw(); var v = $(".bview", layer); v.scrollTop = v.scrollHeight; var t = $$("[data-a]", layer); t[t.length - 3].focus(); },
    thank: function () { var n = $("#boDonor", layer).value.trim(); if (!n) { A.toast(T("Type a name first.", "Escribe un nombre primero.")); return; } postBox(n, es() ? "es" : "en"); },
    copylink: function () { clip(D.url, T("Link copied.", "Enlace copiado.")); }, copycap: function () { clip($("#boCapT", layer).value, T("Caption copied.", "Texto copiado.")); },
    share: function () { if (navigator.share) navigator.share({ title: D.name + " | Sender Retreat Foundation", text: A.shareText(), url: D.url }).catch(function () {}); else clip(A.shareText() + " " + D.url, T("Copied, ready to paste.", "Copiado, listo para pegar.")); },
    qrpng: function () { img("images/qr.svg").then(function (i) { var c = document.createElement("canvas"); c.width = c.height = 1600; var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 1600, 1600); x.imageSmoothingEnabled = false; x.drawImage(i, 0, 0, 1600, 1600); give(c, D.slug + "-qr.png"); }); },
    pin: function () { var v = $("#boPin", layer).value; if (!/^\d{4}$/.test(v)) { A.toast(T("Use 4 numbers.", "Usa 4 números.")); return; } write(PINK, v); draw(); A.toast(T("PIN changed.", "PIN cambiado.")); },
    reset: function () { if ($("#boReset", layer).value.trim().toUpperCase() !== "RESET") { A.toast(T("Type RESET first.", "Escribe RESET primero.")); return; } keep(); try { localStorage.removeItem(STORE); } catch (e) {} A.render(); load(); draw(); A.toast(T("Your card is back to the original.", "Tu tarjeta volvió al original.")); }
  };
  document.addEventListener("click", function (e) {
    if (!layer || !layer.contains(e.target)) return; var b = e.target.closest("button,a"); if (e.target === layer && mode === "pad") { leave(); return; } if (!b) return; var x = b.dataset;
    if (x.k && mode === "pad") press(x.k);
    else if ("toff" in x) { seenTip(true); A.toast(T("Tips are off. Turn them back on in Settings.", "Consejos apagados. Los activas en Ajustes.")); }
    else if ("tnext" in x) { if (ti < TR[view].length - 1) { ti++; tip(); } else seenTip(); }
    else if (x.act) ACT[x.act](); else if (x.go) { if (x.go !== view) guarded(function () { go(x.go); }); }
    else if (x.st) { var r = reqs(); if (x.st === "del") r = r.filter(function (q) { return String(q.id) !== x.id; }); else r.forEach(function (q) { if (String(q.id) === x.id) q.st = x.st; }); write(REQS, r); draw(); }
    else if (x.post) postBox(+x.post, es() ? "es" : "en");
    else if (x.amv) { var a = draft.words; a.splice(+x.amv - 1, 0, a.splice(+x.amv, 1)[0]); touch(); draw(); }
    else if (x.adel) { draft.words.splice(+x.adel, 1); touch(); draw(); }
    else if (x.udel) { draft.uploads.splice(+x.udel, 1); touch(); draw(); }
    else if (x.restore) { var v = read(HIST, [])[+x.restore]; if (v) { keep(); write(STORE, v.d); A.render(); load(); draw(); A.toast(T("Done. Your card is back to that version.", "Listo. Tu tarjeta volvió a esa versión.")); } }
  });
  function input(e) {
    if (mode !== "office" || !layer.contains(e.target)) return; var t = e.target, x = t.dataset, v = t.type === "checkbox" ? t.checked : t.value;
    if (x.f) { var p = x.f.split("."); draft[p[0]][p[1]] = v; } else if (x.e) { (draft.edits[x.e] = draft.edits[x.e] || {})[x.l] = v; } else if (x.a) draft.words[+x.a][x.l] = v; else if (x.s) draft.services[+x.s][x.k] = v;
    else if (x.h) { if (e.type !== "change") return; if (x.k === "on") { draft.hours[+x.h] = v ? { o: "08:00", c: "17:00" } : null; touch(); var sc = $(".bview", layer).scrollTop; draw(); $(".bview", layer).scrollTop = sc; return; } draft.hours[+x.h][x.k] = v; }
    else if ("tipsw" in x) { write(TIPS, v ? {} : { off: true }); return; } else if (t.id === "boCap") { cap(); return; } else return;
    touch();
  }
  document.addEventListener("input", input); document.addEventListener("change", input);
  document.addEventListener("change", function (e) {
    if (e.target.id === "boMe" && e.target.files[0]) { var mu = URL.createObjectURL(e.target.files[0]); img(mu).then(function (i) { var k = Math.min(1, 900 / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = i.width * k; c.height = i.height * k; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); draft.photo = c.toDataURL("image/webp", .85); touch(); draw(); }).catch(function () { A.toast(T("That file isn't a picture this browser can open.", "Ese archivo no es una imagen que este navegador pueda abrir.")); }).then(function () { URL.revokeObjectURL(mu); }); return; }
    if (e.target.id !== "boUp") return; var fs = Array.prototype.slice.call(e.target.files), n = fs.length;
    fs.forEach(function (f) { var u = URL.createObjectURL(f); img(u).then(function (i) { var k = Math.min(1, 1000 / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = i.width * k; c.height = i.height * k; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); draft.uploads.push({ src: c.toDataURL("image/jpeg", .8) }); touch(); }).catch(function () { A.toast(T("That file isn't a picture this browser can open.", "Ese archivo no es una imagen que este navegador pueda abrir.")); }).then(function () { URL.revokeObjectURL(u); if (!--n) draw(); }); });
  });
  document.addEventListener("keydown", function (e) {
    if (!layer) return; var d = $(".bo-ask", layer);
    if (e.key === "Escape") { e.preventDefault(); if (tt) seenTip(); else if (d) d.remove(); else close(); return; }
    if (mode === "pad" && /^\d$/.test(e.key)) press(e.key); if (mode === "pad" && e.key === "Backspace") press("del");
    if (e.key === "Tab") { var f = $$("button,input,textarea,select,a[href]", tt || d || layer).filter(function (x) { return !x.disabled && x.offsetParent !== null; }); if (!f.length) return; var i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i < 0 || i === f.length - 1)) { e.preventDefault(); f[0].focus(); } }
  });
})();
