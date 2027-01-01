/* Selah & Covenant Wellness vCard engine: content, language, pop-ups, requests, breathing minute, contact.
   (c) Finesse Media LLC. All rights reserved. */
(function () {
  "use strict";
  var SC = window.SC = {};
  var KEY = "sc-card-content", $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  SC.$ = $; SC.$$ = $$;
  SC.copy = function (o) { return JSON.parse(JSON.stringify(o)); };
  SC.get = function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  SC.set = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  SC.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var esc = SC.esc;
  SC.ic = function (n, c) { return '<svg class="ic ' + (c || "") + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var ic = SC.ic;

  /* ---------- content ---------- */
  SC.loadContent = function () {
    var saved = SC.get(KEY, null), c = SC.copy(window.SC_DEFAULTS);
    if (saved && typeof saved === "object") Object.keys(c).forEach(function (k) { if (saved[k] != null) c[k] = Array.isArray(c[k]) ? saved[k] : Object.assign(c[k], saved[k]); });
    return c;
  };
  SC.saveContent = function (c) { var ok = SC.set(KEY, c); if (ok) { SC.C = SC.loadContent(); SC.render(); } return ok; };
  SC.C = SC.loadContent();

  /* ---------- language ---------- */
  var q = new URLSearchParams(location.search);
  SC.lang = q.get("lang") || SC.get("sc-lang", null) || (/^en/i.test(navigator.language || "") ? "en" : "es");
  if (SC.lang !== "en") SC.lang = "es";
  SC.t = function (es, en) { return SC.lang === "es" ? es : en; };
  var t = SC.t;
  SC.tx = function (k) { return esc(SC.C.text[k][SC.lang] || SC.C.text[k].es); };
  SC.setLang = function (l) { SC.lang = l; SC.set("sc-lang", l); document.documentElement.lang = l; SC.render(); };

  /* ---------- time: always Florida time, always AM/PM ---------- */
  var DAYS = { es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] };
  var MON = { es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"], en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] };
  SC.DAYS = DAYS;
  SC.day = function (i) { var d = DAYS[SC.lang][i]; return d.charAt(0).toUpperCase() + d.slice(1); };
  SC.ampm = function (hm) { var p = hm.split(":"), h = +p[0]; return ((h % 12) || 12) + ":" + p[1] + " " + (h < 12 ? "AM" : "PM"); };
  var ampm = SC.ampm;
  SC.now = function () {
    var p = {}; new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
    return new Date(p.year, p.month - 1, p.day, p.hour, p.minute);
  };
  function mins(hm) { var p = hm.split(":"); return +p[0] * 60 + +p[1]; }
  /* open or closed, for the spas that carry the mist and for Dee's own hours when they are turned on */
  SC.openNow = function (H) {
    var n = SC.now(), h = H[n.getDay()], m = n.getHours() * 60 + n.getMinutes();
    if (h === "call") return { open: null, txt: t("Llama para confirmar", "Call to confirm"), sub: t("el horario de hoy", "today's hours") };
    if (h && m >= mins(h.o) && m < mins(h.c)) return { open: true, txt: t("Abierto ahora", "Open now"), sub: t("hasta las ", "until ") + ampm(h.c) };
    for (var i = 0; i < 8; i++) { var d = (n.getDay() + i) % 7, x = H[d]; if (x && x.o && (i > 0 || m < mins(x.o))) return { open: false, txt: t("Cerrado ahora", "Closed now"), sub: (i === 0 ? t("abre hoy a las ", "opens today at ") : t("abre el ", "opens ") + DAYS[SC.lang][d] + t(" a las ", " at ")) + ampm(x.o) }; }
    return { open: false, txt: t("Cerrado", "Closed"), sub: "" };
  };
  function dateText(d) { return SC.lang === "es" ? DAYS.es[d.getDay()] + ", " + d.getDate() + " de " + MON.es[d.getMonth()] + " de " + d.getFullYear() : DAYS.en[d.getDay()] + ", " + MON.en[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(); }

  /* ---------- stats and requests (kept on this device in the preview) ---------- */
  SC.track = function (k, detail) {
    if (document.body.classList.contains("office-open")) return;
    var s = SC.get("sc-stats", []); s.push([Date.now(), k, detail || ""]); SC.set("sc-stats", s.slice(-3000));
  };
  SC.addRequest = function (r) { var l = SC.get("sc-requests", []); r.id = "r" + Date.now(); r.at = Date.now(); r.st = "new"; l.unshift(r); SC.set("sc-requests", l.slice(0, 300)); };

  /* ---------- links ---------- */
  var digits = function (p) { return String(p).replace(/\D/g, "").replace(/^1(?=\d{10}$)/, ""); };
  SC.tel = function (p) { return "tel:+1" + digits(p); };
  SC.sms = function (p, b) { return "sms:+1" + digits(p) + "?&body=" + encodeURIComponent(b || ""); };
  SC.wa = function (p, b) { return "https://wa.me/1" + digits(p) + "?text=" + encodeURIComponent(b || ""); };
  SC.spaNote = function (s) { return s.mine ? (s.inside ? t("En ", "At ") + s.inside : "") : t("Bruma SELAH a la venta", "SELAH mist sold here"); };
  SC.addr = function (s) { return s.street + ", " + s.city; };
  SC.spas = function () { return SC.C.stockists.filter(function (s) { return s.on; }); };
  SC.servs = function () { return SC.C.services.filter(function (s) { return s.on; }); };
  SC.serv = function (id) { return SC.C.services.filter(function (s) { return s.id === id; })[0]; };
  SC.pic = function (src, small) { if (small && /^images\/ig\/[\w-]+\.webp$/.test(src) && !/\/v-/.test(src)) return src.replace(".webp", "-s.webp"); return (SC.blobs && SC.blobs[src]) || src; };
  var hello = function () { return t("Hola Dee, vi tu tarjeta digital y quiero hacerte una pregunta.", "Hi Dee, I saw your digital card and have a question."); };
  SC.hello = hello;

  /* ---------- pop-up sheet ---------- */
  var stack = [];
  SC.sheet = function (title, html, o) {
    o = o || {};
    var el = document.createElement("div"), last = document.activeElement;
    el.className = "sheet " + (o.cls || ""); el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", title);
    el.innerHTML = '<div class="sheet-box"><header class="sheet-h"><h2>' + esc(title) + '</h2><button type="button" class="sheet-x" aria-label="' + t("Cerrar", "Close") + '">' + ic("x") + '</button></header><div class="sheet-b">' + html + "</div>" + (o.foot ? '<footer class="sheet-f">' + o.foot + "</footer>" : "") + "</div>";
    var host = o.host || $("#stage"); host.appendChild(el); document.documentElement.classList.add("locked");
    var api = { el: el, close: function () {
      if (!el.isConnected) return; el.remove(); stack = stack.filter(function (x) { return x !== api; });
      if (!stack.length) document.documentElement.classList.remove("locked");
      if (o.onClose) o.onClose(); if (last && last.isConnected) last.focus();
    } };
    el.addEventListener("click", function (e) { if (e.target === el || e.target.closest(".sheet-x")) api.close(); });
    stack.push(api); $(".sheet-x", el).focus(); return api;
  };
  SC.closeAll = function () { stack.slice().forEach(function (s) { s.close(); }); };
  document.addEventListener("keydown", function (e) {
    var top = stack[stack.length - 1]; if (!top) return;
    if (e.key === "Escape") { top.close(); return; }
    if (e.key === "Tab") {
      var f = $$('button:not([disabled]),a[href]:not([aria-disabled="true"]),input,select,textarea,iframe,video', top.el).filter(function (x) { return x.offsetParent; });
      if (!f.length) return; var a = document.activeElement, i = f.indexOf(a);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus(); }
    }
  });
  SC.toast = function (m) { var n = $("#toast"); n.textContent = m; n.classList.add("on"); clearTimeout(SC._tt); SC._tt = setTimeout(function () { n.classList.remove("on"); }, 2600); };

  /* iframe with loading and slow-load messages */
  function frame(src, titleText, outUrl, outLabel, cls) {
    return '<div class="frame ' + (cls || "") + '"><p class="frame-load">' + t("Cargando", "Loading") + '</p><iframe src="' + esc(src) + '" title="' + esc(titleText) + '" loading="eager" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
      (outUrl ? '<p class="frame-out"><a href="' + esc(outUrl) + '" target="_blank" rel="noopener">' + outLabel + "</a></p>" : "");
  }
  function watchFrame(el) {
    var f = $("iframe", el), p = $(".frame-load", el); if (!f) return;
    var timer = setTimeout(function () { if (p) p.textContent = t("Está tardando un poco. Puedes abrirlo con el enlace de abajo.", "This is taking a while. You can open it with the link below."); }, 9000);
    f.addEventListener("load", function () { clearTimeout(timer); if (p) p.hidden = true; });
  }

  /* ---------- what Dee offers ---------- */
  SC.openServ = function (id) {
    var p = SC.serv(id); if (!p) return; var x = p[SC.lang]; SC.track("service", id);
    var b = '<button type="button" class="btn" data-act="talk" data-about="' + p.id + '">' + ic("text") + t("Preguntarle a Dee", "Ask Dee") + "</button>";
    if (p.kind === "mist") b = '<button type="button" class="btn" data-act="map" data-spa="mist">' + ic("pin") + t("Dónde comprarla", "Where to buy it") + "</button>" + b.replace('class="btn"', 'class="btn alt"');
    SC.sheet(x.t, (p.img ? '<img class="sv-img" src="' + esc(SC.pic(p.img)) + '" alt="">' : "") + (p.price ? '<p class="sv-p">' + esc(p.price) + "</p>" : "") + '<p class="big">' + esc(x.d) + '</p><div class="send">' + b + "</div>" +
      (p.link ? '<div class="sv-out"><p>' + t("Esta tienda no abre dentro de otras páginas, así que se abre aparte. El pago y el envío son con ellos.", "This store doesn't open inside other pages, so it opens separately. Payment and shipping are with them.") + '</p><a class="btn alt" href="' + esc(p.link) + '" target="_blank" rel="noopener" data-track="shop">' + t("Abrir la tienda", "Open the store") + "</a></div>" : ""));
  };

  /* ---------- a minute to breathe: 4 in, 4 held, 4 out, five times ---------- */
  SC.breathe = function () {
    SC.track("breathe");
    var P = [t("Inhala", "Breathe in"), t("Sostén", "Hold"), t("Exhala", "Breathe out")], n = -1, timer;
    var s = SC.sheet(t("Un minuto de pausa", "A minute of pause"), '<div class="br"><div class="br-o"><i></i><i></i><i></i><img class="mono" src="images/logo-mono.webp" width="360" height="372" alt="" draggable="false"></div><p class="br-w" role="status"></p><p class="br-n" aria-hidden="true"></p></div>', { cls: "breath", onClose: function () { clearInterval(timer); } });
    var o = $(".br-o", s.el), w = $(".br-w", s.el), c = $(".br-n", s.el);
    function tick() {
      n++; if (n >= 60) { clearInterval(timer); o.className = "br-o"; w.textContent = t("Ya estás de vuelta. Sigue a tu ritmo.", "You're back. Go at your own pace."); c.innerHTML = '<button type="button" class="btn" data-again>' + t("Otra vez", "Again") + "</button>"; c.removeAttribute("aria-hidden"); return; }
      var k = Math.floor(n / 4) % 3; if (n % 4 === 0) { o.className = "br-o p" + k; w.textContent = P[k]; } c.textContent = 4 - n % 4;
    }
    function go() { n = -1; c.setAttribute("aria-hidden", "true"); tick(); timer = setInterval(tick, 1000); }
    s.el.addEventListener("click", function (e) { if (e.target.closest("[data-again]")) go(); });
    requestAnimationFrame(function () { requestAnimationFrame(go); });
  };

  /* ---------- pick a day and time to talk ---------- */
  function sendFoot() {
    var b = SC.C.biz, L = [];
    if (b.wa) L.push('<a class="btn wa" data-send="wa" target="_blank" rel="noopener" aria-disabled="true">' + ic("wa") + "WhatsApp</a>");
    if (b.phone) L.push('<a class="btn" data-send="sms" aria-disabled="true">' + ic("text") + t("Texto", "Text") + "</a>");
    if (L.length < 2) L.push('<a class="btn' + (L.length ? " alt" : "") + '" data-send="dm" target="_blank" rel="noopener" aria-disabled="true">' + ic("ig") + t("Copiar y abrir Instagram", "Copy and open Instagram") + "</a>");
    return '<p class="foot-hint" data-hint></p><div class="send' + (L.length < 2 ? " one" : "") + '">' + L.join("") + "</div>";
  }
  function setSend(el, msg) {
    var b = SC.C.biz, H = { wa: function () { return SC.wa(b.wa, msg); }, sms: function () { return SC.sms(b.phone, msg); }, dm: function () { return b.dm; } };
    $$("[data-send]", el).forEach(function (a) { if (msg) { a.removeAttribute("aria-disabled"); a.href = H[a.dataset.send](); } else { a.setAttribute("aria-disabled", "true"); a.removeAttribute("href"); } });
    $("[data-hint]", el).textContent = !msg ? t("Escoge el día y la hora para enviar.", "Pick the day and time to send.") : $('[data-send="dm"]', el) ? t("Tu mensaje se copia solo. Pégalo en el chat con Dee.", "Your message copies itself. Paste it in the chat with Dee.") : t("Listo. ¿Cómo lo enviamos?", "Ready. How should we send it?");
  }
  SC.talk = function (about) {
    SC.track("talk");
    var n = SC.now(), today = new Date(n.getFullYear(), n.getMonth(), n.getDate()), view = new Date(today.getFullYear(), today.getMonth(), 1), sel = { d: null, h: null, t: about || null }, O = SC.servs(), own = SC.C.talk.on;
    if (view.getMonth() === today.getMonth() && new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1).getMonth() !== today.getMonth()) view = new Date(today.getFullYear(), today.getMonth() + 1, 1);
    var s = SC.sheet(t("Coordina con Dee", "Set a time with Dee"),
      (SC.C.away.on ? '<p class="note">' + esc(SC.C.away[SC.lang]) + "</p>" : "") + '<h3 class="step">' + t("¿De qué quieres hablar?", "What would you like to talk about?") + '</h3><div class="chips" data-types></div><h3 class="step">' + t("Escoge el día", "Pick the day") + '</h3><div class="cal"></div><h3 class="step">' + t("Escoge la hora", "Pick the time") + '</h3><div class="slots"></div><div class="fields"><label>' + t("Tu nombre", "Your name") + '<input name="n" autocomplete="name"></label><label>' + t("Algo más que deba saber", "Anything else I should know") + '<textarea name="x" rows="2"></textarea></label></div><p class="fine">' + t("Es una solicitud. Dee te confirma por mensaje.", "This is a request. Dee confirms it by message.") + "</p>", { foot: sendFoot(), cls: "tall" });
    function cal() {
      var y = view.getFullYear(), m = view.getMonth(), lead = view.getDay(), dim = new Date(y, m + 1, 0).getDate(), h = "";
      for (var i = 0; i < lead; i++) h += "<span></span>";
      for (var d = 1; d <= dim; d++) { var x = new Date(y, m, d); h += '<button type="button" data-day="' + d + '"' + (x <= today || (own && !SC.C.hours[x.getDay()]) ? " disabled" : "") + ' aria-pressed="' + !!(sel.d && +sel.d === +x) + '" aria-label="' + dateText(x) + '">' + d + "</button>"; }
      $(".cal", s.el).innerHTML = '<div class="cal-h"><button type="button" data-mv="-1" aria-label="' + t("Mes anterior", "Previous month") + '"' + (view <= today ? " disabled" : "") + ">" + ic("left") + "</button><b>" + MON[SC.lang][m] + " " + y + '</b><button type="button" data-mv="1" aria-label="' + t("Mes siguiente", "Next month") + '"' + (view >= new Date(today.getFullYear() + 1, today.getMonth(), 1) ? " disabled" : "") + ">" + ic("right") + '</button></div><div class="cal-d">' + DAYS[SC.lang].map(function (x) { return "<span>" + x.slice(0, 3) + "</span>"; }).join("") + '</div><div class="cal-g">' + h + "</div>";
    }
    function chips() {
      var h = "", r = own && sel.d && SC.C.hours[sel.d.getDay()] || { o: SC.C.slots.from, c: SC.C.slots.to };
      for (var i = mins(r.o); i <= mins(r.c) - (own ? 60 : 0); i += 60) { var v = ("0" + Math.floor(i / 60)).slice(-2) + ":" + ("0" + i % 60).slice(-2); h += '<button type="button" class="chip" data-h="' + v + '" aria-pressed="' + (sel.h === v) + '">' + ampm(v) + "</button>"; }
      $(".slots", s.el).innerHTML = h;
      $("[data-types]", s.el).innerHTML = O.map(function (x) { return '<button type="button" class="chip" data-ty="' + x.id + '" aria-pressed="' + (sel.t === x.id) + '">' + esc(x[SC.lang].t) + "</button>"; }).join("");
    }
    function val(k) { return $("[name=" + k + "]", s.el).value.trim(); }
    function msg() {
      var no = t("Por confirmar", "To be confirmed"), a = sel.t && SC.serv(sel.t);
      return t("Hola Dee, quiero coordinar contigo.", "Hi Dee, I'd like to set a time with you.") + "\n" + t("Tema: ", "About: ") + (a ? a[SC.lang].t : no) + "\n" + t("Fecha: ", "Date: ") + dateText(sel.d) + "\n" + t("Hora: ", "Time: ") + ampm(sel.h) + "\n" + t("Nombre: ", "Name: ") + (val("n") || no) + (val("x") ? "\n" + t("Notas: ", "Notes: ") + val("x") : "");
    }
    function upd() { setSend(s.el, sel.d && sel.h ? msg() : null); }
    s.el.addEventListener("input", upd);
    s.el.addEventListener("click", function (e) {
      var b = e.target.closest("button,a"); if (!b) return; var k = b.dataset, f = "";
      if (k.mv) { view = new Date(view.getFullYear(), view.getMonth() + +k.mv, 1); cal(); f = '[data-mv="' + k.mv + '"]'; }
      else if (k.day) { sel.d = new Date(view.getFullYear(), view.getMonth(), +k.day); if (own) sel.h = null; cal(); chips(); f = '[data-day="' + k.day + '"]'; }
      else if (k.h) { sel.h = k.h; chips(); f = '[data-h="' + k.h + '"]'; }
      else if (k.ty) { sel.t = sel.t === k.ty ? null : k.ty; chips(); f = '[data-ty="' + k.ty + '"]'; }
      else if (k.send && b.getAttribute("aria-disabled") !== "true") {
        if (k.send === "dm" && navigator.clipboard) navigator.clipboard.writeText(msg()).then(function () { SC.toast(t("Mensaje copiado", "Message copied")); }, function () {});
        SC.addRequest({ type: "talk", about: sel.t, name: val("n"), msg: msg() });
      }
      if (f && $(f, s.el)) $(f, s.el).focus({ preventScroll: true });
      if (!k.send) upd();
    });
    cal(); chips(); upd();
  };

  /* ---------- the spas that carry the mist ---------- */
  SC.week = function (H) { return '<table class="hrs"><caption>' + t("Horario", "Hours") + "</caption>" + [1, 2, 3, 4, 5, 6, 0].map(function (i) { var h = H[i]; return "<tr" + (i === SC.now().getDay() ? ' class="now"' : "") + '><th scope="row">' + SC.day(i) + "</th><td" + (h ? "" : ' class="cl"') + ">" + (h === "call" ? t("Llama para confirmar", "Call to confirm") : h ? ampm(h.o) + t(" a ", " to ") + ampm(h.c) : t("Cerrado", "Closed")) + "</td></tr>"; }).join("") + "</table>"; };
  SC.map = function (id) {
    SC.track("map"); var L = SC.spas(); if (!L.length) return SC.contact();
    var cur = L.filter(function (x) { return id === "mist" ? !x.mine : x.id === id; })[0] || L[0];
    var s = SC.sheet(t("Ubicaciones", "Locations"), '<div class="spa"></div>', { cls: "tall" });
    function draw() {
      var a = encodeURIComponent((cur.mine ? "" : cur.name + ", ") + cur.street.replace(/,.*/, "") + ", " + cur.city), st = SC.openNow(cur.hours);
      $(".spa", s.el).innerHTML = (L.length > 1 ? '<div class="tabs" role="tablist">' + L.map(function (x) { return '<button type="button" role="tab" data-spa="' + x.id + '" aria-selected="' + (x === cur) + '">' + esc(x.mine ? t("Dee en ", "Dee in ") + x.city.split(",")[0] : x.name.replace(" & More", "")) + "</button>"; }).join("") + "</div>" : "") + frame("https://www.google.com/maps?q=" + a + "&output=embed", t("Mapa", "Map"), "", "", "map") + '<p class="addr"><b>' + esc(cur.name) + "</b><br>" + (SC.spaNote(cur) ? esc(SC.spaNote(cur)) + "<br>" : "") + esc(cur.street) + "<br>" + esc(cur.city) + '</p><p class="status ' + (st.open ? "open" : st.open === null ? "ask" : "") + '"><i></i><b>' + st.txt + "</b> " + esc(st.sub) + '</p><div class="send"><a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=' + a + '" target="_blank" rel="noopener">Google Maps</a><a class="btn alt" href="https://maps.apple.com/?daddr=' + a + '" target="_blank" rel="noopener">Apple Maps</a></div>' + (cur.phone ? '<div class="send one"><a class="btn alt" href="' + SC.tel(cur.phone) + '" data-track="callspa">' + ic("phone") + (cur.mine ? t("Llamar a Dee ", "Call Dee ") : t("Llamar al spa ", "Call the spa ")) + '<span style="white-space:nowrap">' + esc(cur.phone) + "</span>" + "</a></div>" : "") + (cur.hours.every(function (h) { return h === "call"; }) ? "" : SC.week(cur.hours)) + '<p class="fine">' + (cur.mine ? t("Llama o escribe antes de venir para coordinar tu visita.", "Call or message before you come so we can set up your visit.") : t("Llama antes de ir para confirmar que hay bruma. Los horarios cambian en días de fiesta.", "Call before you go to check the mist is in stock. Hours change on holidays.")) + "</p>";
      watchFrame(s.el);
    }
    s.el.addEventListener("click", function (e) { var b = e.target.closest("[data-spa]"); if (!b) return; cur = L.filter(function (x) { return x.id === b.dataset.spa; })[0]; draw(); $('[data-spa="' + cur.id + '"]', s.el).focus(); });
    draw();
  };

  /* ---------- contact and share ---------- */
  SC.contact = function () {
    var b = SC.C.biz, h = "";
    if (b.phone) h += '<div class="crow"><b>' + esc(b.phone) + '</b><a class="btn" href="' + SC.tel(b.phone) + '" data-track="call">' + ic("phone") + t("Llamar", "Call") + '</a><a class="btn alt" href="' + esc(SC.sms(b.phone, hello())) + '" data-track="text">' + ic("text") + t("Texto", "Text") + "</a></div>";
    if (b.wa) h += '<div class="crow"><b>WhatsApp</b><a class="btn wa" href="' + esc(SC.wa(b.wa, hello())) + '" target="_blank" rel="noopener" data-track="whatsapp">' + ic("wa") + t("Escribir", "Message") + "</a></div>";
    if (b.email) h += '<div class="crow"><b class="em">' + esc(b.email) + '</b><a class="btn alt" href="mailto:' + esc(b.email) + '" data-track="email">' + ic("mail") + t("Correo", "Email") + "</a></div>";
    h += '<div class="crow"><b class="em">Instagram ' + esc(b.handle) + '</b><a class="btn' + (b.phone || b.wa ? " alt" : "") + '" href="' + esc(b.dm) + '" target="_blank" rel="noopener" data-track="dm">' + ic("ig") + t("Mandar mensaje", "Send a message") + "</a></div>";
    SC.sheet(t("Escríbele a Dee", "Message Dee"), (SC.C.away.on ? '<p class="note">' + esc(SC.C.away[SC.lang]) + "</p>" : "") + h + '<div class="crow"><b>' + t("¿Prefieres escoger un día?", "Rather pick a day?") + '</b><button type="button" class="btn alt" data-act="talk">' + ic("cal") + t("Coordinar una hora", "Set a time") + "</button></div>");
  };
  SC.cardUrl = "https://okunami.pro/proposals/selah-covenant-wellness/";
  SC.share = function () {
    SC.track("share"); var m = t("Mira la tarjeta de Dee Garcia, Selah & Covenant Wellness: ", "Check out Dee Garcia's card, Selah & Covenant Wellness: ") + SC.cardUrl, e = encodeURIComponent(m);
    return SC.sheet(t("Comparte la tarjeta", "Share the card"), '<button type="button" class="qrb" data-act="qr" aria-label="' + t("Ver el código en pantalla completa", "Show the code full screen") + '"><img src="images/qr.png" width="200" height="200" alt="' + t("Código QR de la tarjeta", "QR code for this card") + '"></button><p class="fine c">' + t("Presiona el código para verlo en pantalla completa", "Press the code to show it full screen") + '</p><div class="send w"><button type="button" class="btn" data-copy="' + SC.cardUrl + '">' + ic("copy") + t("Copiar enlace", "Copy link") + '</button><a class="btn alt" href="sms:?&body=' + e + '">' + ic("text") + t("Texto", "Text") + '</a><a class="btn alt" href="https://wa.me/?text=' + e + '" target="_blank" rel="noopener">' + ic("wa") + 'WhatsApp</a><a class="btn alt" href="mailto:?subject=Selah%20%26%20Covenant%20Wellness&body=' + e + '">' + ic("mail") + t("Correo", "Email") + "</a></div>");
  };
  SC.qrFull = function () {
    var s = SC.sheet("QR", '<img src="images/qr.png" alt="' + t("Código QR", "QR code") + '"><p><b>' + t("Escanea para guardar la tarjeta de Dee Garcia", "Scan to save Dee Garcia's card") + "</b></p>", { cls: "qrfull" });
    $(".sheet-b", s.el).addEventListener("click", s.close);
  };

  /* ---------- gallery and video ---------- */
  SC.media = function () { return SC.C.gallery.filter(function (g) { return g.on && !g.trash; }); };
  SC.lightbox = function (i) {
    var L = SC.media(), x0 = null;
    var s = SC.sheet(t("Galería", "Gallery"), '<figure class="lb"></figure>', { cls: "lbx" });
    function draw() {
      var g = L[i]; $(".lb", s.el).innerHTML = (g.video ? '<video src="' + esc(SC.pic(g.src)) + '"' + (g.poster ? ' poster="' + esc(g.poster) + '"' : "") + ' controls playsinline autoplay></video>' : '<img src="' + esc(SC.pic(g.src)) + '" alt="' + esc(g[SC.lang]) + '">') + "<figcaption>" + esc(g[SC.lang]) + "<small>" + (i + 1) + " / " + L.length + '</small></figcaption><button type="button" class="nav p" data-go="-1" aria-label="' + t("Anterior", "Previous") + '">' + ic("left") + '</button><button type="button" class="nav n" data-go="1" aria-label="' + t("Siguiente", "Next") + '">' + ic("right") + "</button>";
    }
    function go(d) { i = (i + d + L.length) % L.length; draw(); }
    s.el.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (b) { go(+b.dataset.go); $('[data-go="' + b.dataset.go + '"]', s.el).focus(); } });
    s.el.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
    s.el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    s.el.addEventListener("touchend", function (e) { var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) go(d < 0 ? 1 : -1); });
    draw();
  };
  /* ---------- save contact ---------- */
  SC.save = function () {
    SC.track("save"); var b = SC.C.biz;
    fetch("images/vcard-photo.jpg").then(function (r) { return r.ok ? r.blob() : Promise.reject(); }).then(function (bl) { return new Promise(function (ok) { var f = new FileReader(); f.onload = function () { ok(String(f.result).split(",")[1]); }; f.readAsDataURL(bl); }); }).catch(function () { return ""; }).then(function (ph) {
      var v = function (s) { return String(s).replace(/([,;\\])/g, "\\$1"); }, w = b.owner.trim().split(/\s+/), last = w.length > 1 ? w.pop() : "";
      var L = ["BEGIN:VCARD", "VERSION:3.0", "N:" + v(last) + ";" + v(w.join(" ")) + ";;;", "FN:" + v(b.owner), "ORG:" + v(b.name), "TITLE:" + v(SC.C.text.role[SC.lang])];
      if (b.phone) L.push("TEL;TYPE=CELL,VOICE,PREF:" + SC.tel(b.phone).slice(4));
      if (b.email) L.push("EMAIL;TYPE=INTERNET:" + b.email);
      SC.spas().filter(function (s) { return s.mine; }).forEach(function (s) { var c = s.city.match(/^(.*), (\w\w) (\d{5})$/) || ["", s.city, "", ""]; L.push("ADR;TYPE=WORK:;;" + [s.street, c[1], c[2], c[3]].map(v).join(";") + ";USA"); });
      L.push("URL:" + SC.cardUrl, "X-SOCIALPROFILE;TYPE=instagram:" + b.ig, "NOTE:" + v(SC.C.text.tagline[SC.lang] + " Instagram " + b.handle + ". " + SC.spas().map(function (s) { return s.name + ", " + SC.addr(s); }).join(". ")));
      if (ph) L.push(("PHOTO;ENCODING=b;TYPE=JPEG:" + ph).replace(/(.{74})(?=.)/g, "$1\r\n "));
      L.push("END:VCARD", "");
      var u = URL.createObjectURL(new Blob([L.join("\r\n")], { type: "text/vcard;charset=utf-8" })), a = document.createElement("a");
      a.href = u; a.download = "Dee-Garcia-Selah-Covenant-Wellness.vcf"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 2000);
      SC.toast(t("Contacto guardado en tus descargas", "Contact saved to your downloads"));
    });
  };

  /* ---------- clicks ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act],[data-serv],[data-copy],[data-lb],[aria-disabled=true],[data-track]"); if (!b) return;
    if (b.getAttribute("aria-disabled") === "true") { e.preventDefault(); return; }
    var d = b.dataset;
    if (d.track) SC.track(d.track);
    if (d.copy) { var ok = function () { SC.toast(t("Copiado", "Copied")); }; (navigator.clipboard ? navigator.clipboard.writeText(d.copy) : Promise.reject()).then(ok, function () { window.prompt(t("Copia esto:", "Copy this:"), d.copy); }); }
    else if (d.lb) SC.lightbox(+d.lb);
    else if (d.serv) SC.openServ(d.serv);
    else if (d.act) ({ talk: function () { SC.talk(d.about); }, breathe: SC.breathe, map: function () { SC.map(d.spa); }, contact: SC.contact, share: SC.share, qr: SC.qrFull, save: SC.save, lang: function () { SC.setLang(SC.lang === "es" ? "en" : "es"); }, office: function () { SC.officeDoor(); } }[d.act] || function () {})();
  });

})();
