/* Sender Retreat Foundation card. (c) Finesse Media LLC. All rights reserved. */
(function () {
  "use strict";
  var D = window.SRF, KEY = "srf-" + D.slug, STORE = KEY + "-office", STATS = KEY + "-stats", REQS = KEY + "-requests";
  var ANGEL_WA = "https://wa.me/14079609004?text=", ANGEL_SMS = "sms:+14079609004?&body=";
  var card = document.getElementById("card"), lang = "en";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function T(en, es) { return lang === "es" ? es : en; }
  function L(o) { return lang === "es" ? (o.es || o.en) : o.en; }
  function ampm(hm) { var p = hm.split(":"), h = +p[0]; return ((h % 12) || 12) + ":" + p[1] + " " + (h < 12 ? "AM" : "PM"); }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  /* ---------- saved back office changes ---------- */
  var KEYS = ["services", "words", "uploads", "hours", "photo"];
  var ORIG = {}; KEYS.forEach(function (k) { ORIG[k] = copy(D[k]); });
  var STATUS = { open: ["Scholarships open now", "Becas disponibles ahora"], busy: ["Scholarships full, ask about the waiting list", "Becas llenas, pregunta por la lista de espera"], away: ["Out of the office, back soon", "Fuera de la oficina, regreso pronto"] };
  function applySaved() {
    var s = read(STORE, {}) || {};
    KEYS.forEach(function (k) { D[k] = s[k] || copy(ORIG[k]); });
    $$("[data-edit]").forEach(function (el) {
      if (el.dataset.en == null) { el.dataset.en = el.textContent; el.dataset.origEs = el.dataset.es || ""; }
      var e = (s.edits || {})[el.dataset.edit] || {};
      el.textContent = lang === "es" ? (e.es || el.dataset.origEs) : (e.en || el.dataset.en);
    });
    var b = $("#banner"), n = s.banner || {}, on = n.on && (n.en || n.es) && (!n.until || n.until >= iso(new Date()));
    b.hidden = !on; if (on) b.textContent = T(n.en || n.es, n.es || n.en);
    var st = $("#statusBar"), q = s.status || { on: false, v: "open" };
    st.hidden = !q.on || !STATUS[q.v]; if (!st.hidden) { st.className = "ob-status " + q.v; st.textContent = STATUS[q.v][lang === "es" ? 1 : 0]; }
  }

  /* ---------- counts (proposal stage: this browser only, never what anyone picked to talk about) ---------- */
  function track(kind) { var s = read(STATS, {}), d = iso(new Date()); s[d] = s[d] || {}; s[d][kind] = (s[d][kind] || 0) + 1; write(STATS, s); }

  /* ---------- render ---------- */
  var group = "care", wI = 0, dayI = 0, webLast = null;
  function live() { return D.services.filter(function (s) { return !s.hidden; }); }
  function use(n) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function renderHelp() {
    $$("#seg button").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.g === group)); });
    var P = { "#apply": "data-apply", "#lines": "data-lines", "#donate": "data-donate", "#check": "data-check", "#share": "data-share" };
    $("#tiles").innerHTML = D.paths[group].map(function (p) {
      var sv = D.services.filter(function (x) { return x.sid === p[0]; })[0]; if (sv && sv.hidden) return "";
      return '<button type="button" class="tile" ' + (P[p[0]] || 'data-book="' + esc(p[0]) + '"') + "><span><b>" + esc(sv ? L(sv) : T(p[1], p[2])) + "</b><small>" + esc(sv ? T(sv.den, sv.des) : T(p[3], p[4])) + "</small></span><em>" + use("right") + "</em></button>";
    }).join("");
    $("#dayChips").innerHTML = D.day.map(function (d, i) { return '<button type="button" data-day-i="' + i + '" aria-pressed="' + (i === dayI) + '">' + esc(T(d[0], d[1])) + "</button>"; }).join("");
    $("#dayText").textContent = T(D.day[dayI][2], D.day[dayI][3]);
    $$("[data-portrait]").forEach(function (i) { if (i.getAttribute("src") !== D.photo) i.src = D.photo; });
  }
  function renderWords() { var a = D.words; $(".s-words").hidden = !a.length; if (!a.length) return; var w = a[wI % a.length]; $("#wText").textContent = L(w); $("#wBy").textContent = w.by; }
  function renderGal() { $(".s-gal").hidden = !D.uploads.length; $("#ownPh").innerHTML = D.uploads.map(function (u) { return '<img src="' + esc(u.src) + '" alt="' + esc(T("Photo from the Foundation", "Foto de la Fundación")) + '">'; }).join(""); }
  function flip() { var k = $("#deck"); if (k.classList.contains("go")) return; k.classList.add("go"); setTimeout(function () { wI++; renderWords(); k.classList.remove("go"); }, 220); track("words"); }
  $("#deck").addEventListener("click", flip); $("#wNext").addEventListener("click", flip);
  $("#seg").addEventListener("click", function (e) { var b = e.target.closest("[data-g]"); if (b) { group = b.dataset.g; renderHelp(); } });
  $("#dayChips").addEventListener("click", function (e) { var b = e.target.closest("[data-day-i]"); if (b) { dayI = +b.dataset.dayI; renderHelp(); $$("#dayChips button")[dayI].focus({ preventScroll: true }); } });
  function renderAll() { applySaved(); renderHelp(); renderWords(); renderGal(); }

  /* ---------- language ---------- */
  function setLang(l) {
    lang = l; card.dataset.lang = l; document.documentElement.lang = l;
    $$("[data-es]").forEach(function (el) { if (el.hasAttribute("data-edit")) return; if (el.dataset.en == null) el.dataset.en = el.textContent; el.textContent = l === "es" ? el.dataset.es : el.dataset.en; });
    var b = $("[data-langbtn]"); b.textContent = T("ES", "EN"); b.setAttribute("aria-label", T("Cambiar a español", "Switch to English"));
    $$(".qr-hint").forEach(function (h) { h.textContent = T("Press the code to show it full screen", "Presiona el código para verlo en pantalla completa"); });
    renderAll(); setNote();
  }
  $("[data-langbtn]").addEventListener("click", function () { setLang(lang === "es" ? "en" : "es"); });

  /* ---------- picker ---------- */
  // One big smooth divider shape per look: drawn so the filled side is below the line.
  var WAVES = {
    l1: "M0 56V40C90 6 210 2 400 44V56Z", l2: "M0 56V20C120 70 270 40 400 4V56Z", l3: "M0 56V50C140 40 280 22 400 2V56Z", l4: "M0 56V4L400 52V56Z", l5: "M0 56V48C100 48 140 6 200 6S300 48 400 48V56Z", l6: "M0 56V10C110 56 290 56 400 10V56Z",
    a1: "M0 56V46C110 14 290 14 400 46V56Z", a2: "M0 56V52C60 10 150 -2 230 14S360 50 400 30V56Z", a3: "M0 56V34C130 60 270 -6 400 24V56Z", a4: "M0 56V50C40 4 160 4 200 40C240 4 360 4 400 50V56Z", a5: "M0 56V44C120 2 270 4 400 34V56Z", a6: "M0 56V28C70 60 170 52 240 26S360 0 400 14V56Z"
  };
  var scheme = "sky";
  function parse() { var h = location.hash.slice(1).split("."); return { look: h[0], sch: D.schemes.some(function (x) { return x[0] === h[1]; }) ? h[1] : "sky" }; }
  function hash() { try { history.replaceState(null, "", location.pathname + location.search + "#" + document.body.dataset.look + (scheme === "sky" ? "" : "." + scheme)); } catch (e) {} }
  function schemeRow() { return D.schemes.filter(function (x) { return x[0] === scheme; })[0]; }
  function setScheme(s) {
    scheme = s; if (s === "sky") document.documentElement.removeAttribute("data-scheme"); else document.documentElement.dataset.scheme = s;
    $$(".swt").forEach(function (b) { var on = b.dataset.sw === s; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
    setNote(); hash();
  }
  $$(".swt").forEach(function (b, i, all) {
    b.addEventListener("click", function () { setScheme(b.dataset.sw); });
    b.addEventListener("keydown", function (e) { var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); var n = all[(i + d + all.length) % all.length]; setScheme(n.dataset.sw); n.focus(); });
  });
  function setNote() {
    var k = D.looks[document.body.dataset.look]; $("#note").textContent = L(k);
    var m = "Hi Angel, this is " + D.clientName + ". I want the \"" + k.name + "\" design in the " + schemeRow()[1] + " colors for my digital card."; $("#swName").textContent = T(schemeRow()[1], schemeRow()[2]);
    $("#pickWa").href = ANGEL_WA + encodeURIComponent(m); $("#pickSms").href = ANGEL_SMS + encodeURIComponent(m);
  }
  function setLook(look, scroll) {
    if (!D.looks[look]) look = Object.keys(D.looks)[0];
    document.body.dataset.look = look;
    $$(".tab").forEach(function (t) { t.setAttribute("aria-selected", String(t.dataset.look === look)); });
    $$(".wave path").forEach(function (p) { p.setAttribute("d", WAVES[look]); });
    setNote();
    hash();
    if (scroll) window.scrollTo(0, 0);
  }
  $$(".tab").forEach(function (t) { t.addEventListener("click", function () { setLook(t.dataset.look, true); var r = t.parentElement; r.scrollLeft = t.offsetLeft - r.clientWidth / 2 + t.offsetWidth / 2; }); });
  window.addEventListener("hashchange", function () { var h = parse(); if (D.looks[h.look]) { if (h.sch !== scheme) setScheme(h.sch); if (h.look !== document.body.dataset.look) setLook(h.look, true); } });

  /* ---------- sheets ---------- */
  var sheet = null, last = null;
  function open(id) { if (sheet) sheet.hidden = true; else last = document.activeElement; sheet = document.getElementById(id); sheet.hidden = false; sheet.firstElementChild.scrollTop = 0; document.body.classList.add("locked"); $("[data-close]", sheet).focus({ preventScroll: true }); }
  function close() { if (!sheet) return; if (sheet.id === "webSheet") { $("#webFrame").removeAttribute("src"); webLast = null; } sheet.hidden = true; sheet = null; document.body.classList.remove("locked"); if (last && last.focus) last.focus({ preventScroll: true }); }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-close]") || (sheet && e.target === sheet)) close(); });
  document.addEventListener("keydown", function (e) {
    if (!sheet) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key !== "Tab") return;
    var f = $$("button,a[href],input,select,iframe", sheet).filter(function (x) { return !x.disabled && x.offsetParent !== null; }), a = document.activeElement;
    if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  function toast(m) { var t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 3400); }

  /* ---------- booking ---------- */
  var MON = { en: "January February March April May June July August September October November December".split(" "), es: "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(" ") };
  var WD = { en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], es: ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"] };
  var WHERE = [["deland", "Sender Retreat, DeLand", "Sender Retreat, DeLand"], ["orange", "Stay For A Day, Orange City", "Stay For A Day, Orange City"]];
  var PAY = [["1", "Just me", "Solo yo"], ["2", "2 people", "2 personas"], ["3", "3 or 4 people", "3 o 4 personas"], ["5", "5 or more", "5 o más"]];
  var bk = {};
  function hoursFor(d) { return D.hours[(d.getDay() + 6) % 7]; }
  function chips(sel, list, cur, key) { $(sel).innerHTML = list.map(function (o) { return '<button type="button" class="bchip" data-' + key + '="' + esc(o[0]) + '" aria-pressed="' + (cur === o[0]) + '">' + esc(T(o[1], o[2])) + "</button>"; }).join(""); }
  function drawBook() {
    chips("#bkSvc", live().map(function (s) { return [s.sid, s.en, s.es]; }), bk.svc, "sid"); chips("#bkWhere", WHERE, bk.where, "where");
    var v = bk.view, now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate()), max = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());
    $("#calMonth").textContent = T(MON.en[v.getMonth()] + " " + v.getFullYear(), MON.es[v.getMonth()] + " de " + v.getFullYear());
    var h = WD[lang].map(function (w) { return '<span class="wd">' + w + "</span>"; }).join("") + new Array(v.getDay() + 1).join("<span></span>"), n = new Date(v.getFullYear(), v.getMonth() + 1, 0).getDate();
    for (var d = 1; d <= n; d++) { var dt = new Date(v.getFullYear(), v.getMonth(), d), off = dt <= today || dt > max || !hoursFor(dt), on = bk.day && +bk.day === +dt; h += '<button type="button" class="day' + (on ? " on" : "") + '" data-day="' + dt.getTime() + '"' + (off ? " disabled" : "") + ' aria-pressed="' + !!on + '">' + d + "</button>"; }
    $("#cal").innerHTML = h;
    $("#calPrev").disabled = v <= today; $("#calNext").disabled = v.getFullYear() === max.getFullYear() && v.getMonth() === max.getMonth();
    var hr = (bk.day && hoursFor(bk.day)) || D.hours.filter(Boolean)[0] || { o: "09:00", c: "17:00" }, out = "";
    for (var m = +hr.o.slice(0, 2) * 60 + +hr.o.slice(3), end = +hr.c.slice(0, 2) * 60 + +hr.c.slice(3); m + 60 <= end; m += 60) { var t = ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + m % 60).slice(-2); out += '<button type="button" class="slot' + (bk.time === t ? " on" : "") + '" data-time="' + t + '" aria-pressed="' + (bk.time === t) + '"' + (bk.day ? "" : " disabled") + ">" + ampm(t) + "</button>"; }
    $("#slots").innerHTML = out; updateSend();
  }
  function pick(list, k) { var f = list.filter(function (o) { return o[0] === k; })[0]; return f && k ? T(f[1], f[2]) : T("To be confirmed", "Por confirmar"); }
  function message() {
    var s = live().filter(function (x) { return x.sid === bk.svc; })[0], n = $("#bkName").value.trim(), tbc = T("To be confirmed", "Por confirmar");
    var date = bk.day.toLocaleDateString(T("en-US", "es-US"), { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    return T("Hi " + D.first + (n ? ", this is " + n : "") + ". I'd like to set up a day with the Sender Retreat Foundation.\nFor: ", "Hola " + D.first + (n ? ", soy " + n : "") + ". Quisiera coordinar un día con Sender Retreat Foundation.\nPara: ") + (s ? L(s) : tbc) + T("\nCenter: ", "\nCentro: ") + pick(WHERE, bk.where) + T("\nDate: ", "\nFecha: ") + date + T("\nTime: ", "\nHora: ") + ampm(bk.time) + ($("#bkPhone").value.trim() ? T("\nPhone: ", "\nTeléfono: ") + $("#bkPhone").value.trim() : "") + T("\nPeople: ", "\nPersonas: ") + pick(PAY, $("#bkPay").value);
  }
  function updateSend() {
    var ok = !!(bk.day && bk.time), m = ok ? encodeURIComponent(message()) : "";
    [["#bkSms", "sms:" + D.textPhone + "?&body=" + m], ["#bkMail", "mailto:" + D.email + "?subject=" + encodeURIComponent(T("Request from your card", "Solicitud desde tu tarjeta")) + "&body=" + m.replace(/%0A/g, "%0D%0A")]].forEach(function (p) { var a = $(p[0]); a.setAttribute("aria-disabled", String(!ok)); if (ok) a.href = p[1]; else a.removeAttribute("href"); });
    $("#bkHint").hidden = ok;
  }
  function openBook(sid) {
    var n = new Date(); bk = { svc: sid || null, where: null, day: null, time: null, view: new Date(n.getFullYear(), n.getMonth(), 1) };
    if (!live().some(function (s) { return s.sid === sid; })) bk.svc = null;
    $("#bkName").value = $("#bkPhone").value = ""; $("#bkPay").innerHTML = PAY.map(function (o) { return '<option value="' + o[0] + '">' + T(o[1], o[2]) + "</option>"; }).join("");
    drawBook(); open("bookSheet"); track("book");
  }
  $("#bookSheet").addEventListener("click", function (e) {
    var b = e.target.closest("button,#bkSms,#bkMail"); if (!b || b.disabled) return; var x = b.dataset;
    if (b.id === "bkSms" || b.id === "bkMail") {
      if (!b.hasAttribute("href")) { e.preventDefault(); toast(T("Pick a day and a time first.", "Elige primero un día y una hora.")); return; }
      var r = read(REQS, []); r.unshift({ id: Date.now(), at: new Date().toISOString(), svc: bk.svc, where: bk.where, day: iso(bk.day), time: bk.time, name: $("#bkName").value.trim(), phone: $("#bkPhone").value.trim(), pay: $("#bkPay").value, st: "new" }); write(REQS, r.slice(0, 200)); track("request"); return;
    }
    if (x.sid) bk.svc = x.sid; else if (x.where) bk.where = x.where; else if (x.day) { bk.day = new Date(+x.day); bk.time = null; } else if (x.time) bk.time = x.time;
    else if (b.id === "calPrev" || b.id === "calNext") bk.view = new Date(bk.view.getFullYear(), bk.view.getMonth() + (b.id === "calNext" ? 1 : -1), 1); else return;
    var sc = $("#bookSheet .sheet-in").scrollTop; drawBook(); $("#bookSheet .sheet-in").scrollTop = sc;
  });
  $("#bkName").addEventListener("input", updateSend); $("#bkPhone").addEventListener("input", updateSend); $("#bkPay").addEventListener("change", updateSend);

  /* ---------- pages that open inside the card ---------- */
  var webT;
  function web(kind) {
    var W = {
      donate: [D.donate, T("Give today", "Dona hoy"), T("Secure form by Zeffy. You'll get a tax receipt by email.", "Formulario seguro de Zeffy. Recibes tu recibo por correo."), D.donate.replace("/embed/", "/en-US/"), "Zeffy"],
      cares: [T("https://senderretreatcares.com/", "https://senderretreatcares.com/es/"), "Sender Retreat Cares", T("Our free resource center for caregivers.", "Nuestro centro gratis de recursos para cuidadores."), T("https://senderretreatcares.com/", "https://senderretreatcares.com/es/"), "senderretreatcares.com"]
    }[kind], f = $("#webFrame"), l = $("#webLoad");
    $("#webTitle").textContent = W[1]; $("#webSub").textContent = W[2]; $("#webOut").textContent = T("Not loading? Open it on ", "¿No carga? Ábrelo en ") + W[4]; $("#webOut").href = W[3];
    if (webLast !== W[0]) {
      webLast = W[0]; l.hidden = false; l.textContent = T("Loading", "Cargando"); f.title = W[1]; clearTimeout(webT);
      webT = setTimeout(function () { l.textContent = T("This is taking a while. Use the link below if it doesn't show.", "Está tardando. Usa el enlace de abajo si no aparece."); }, 9000);
      f.onload = function () { if (f.getAttribute("src")) { clearTimeout(webT); l.hidden = true; } }; f.src = W[0];
    }
    open("webSheet"); track(kind);
  }

  /* ---------- map, share, save ---------- */
  function openMap(i) {
    var p = D.places[+i || 0], f = $("#mapFrame"), l = $("#mapSheet .loading"), u = "https://www.google.com/maps?q=" + p.q + "&output=embed";
    $("#mapTitle").textContent = p.name; $("#mapAddr").textContent = p.street + ", " + p.city; $("#mapA").href = "https://maps.apple.com/?daddr=" + p.q; $("#mapG").href = "https://www.google.com/maps/dir/?api=1&destination=" + p.q;
    $("#mapTel").href = "tel:" + p.tel; $("#mapTel span").textContent = p.telp;
    if (f.getAttribute("src") !== u) { l.hidden = false; l.textContent = T("Loading the map", "Cargando el mapa"); f.src = u; var s = setTimeout(function () { l.textContent = T("The map is slow to load. Use the buttons below for directions.", "El mapa está tardando. Usa los botones de abajo para llegar."); }, 9000); f.onload = function () { clearTimeout(s); l.hidden = true; }; }
    open("mapSheet"); track("map");
  }
  var TITLE = D.name + " | Sender Retreat Foundation";
  function shareText() { return T(D.name + ", " + D.title.en + " of the Sender Retreat Foundation. Adult day care scholarships and caregiver support in Volusia County.", D.name + ", " + D.title.es + " de Sender Retreat Foundation. Becas para cuidado diurno y apoyo a cuidadores en el condado de Volusia."); }
  function doShare() { track("share"); if (navigator.share) navigator.share({ title: TITLE, text: shareText(), url: D.url }).catch(function (e) { if (!e || e.name !== "AbortError") shareSheet(); }); else shareSheet(); }
  function shareSheet() { var t = encodeURIComponent(shareText() + " " + D.url); $("#shSms").href = "sms:?&body=" + t; $("#shWa").href = "https://wa.me/?text=" + t; $("#shMail").href = "mailto:?subject=" + encodeURIComponent(TITLE) + "&body=" + t; open("shareSheet"); }
  $("#shCopy").addEventListener("click", function () { (navigator.clipboard ? navigator.clipboard.writeText(D.url) : Promise.reject()).then(function () { toast(T("Link copied.", "Enlace copiado.")); }, function () { toast(D.url); }); });
  var photo = "";
  fetch("images/contact.jpg").then(function (r) { return r.blob(); }).then(function (b) { var f = new FileReader(); f.onload = function () { photo = String(f.result).split(",")[1]; }; f.readAsDataURL(b); }).catch(function () {});
  function saveContact() {
    var c = function (x) { return x.replace(/([,;])/g, "\\$1"); };
    var v = ["BEGIN:VCARD", "VERSION:3.0", "N:" + D.family + ";" + D.given + ";;;" + c(D.suffix), "FN:" + c(D.name + (D.suffix ? ", " + D.suffix : "")), "ORG:Sender Retreat Foundation", "TITLE:" + c(D.title.en), "TEL;TYPE=WORK,VOICE:" + D.phone, "TEL;TYPE=CELL,TEXT:" + D.textPhone, "EMAIL;TYPE=WORK:" + D.email, "ADR;TYPE=WORK:;;1270 Orange Camp Rd;DeLand;FL;32724;USA", "URL:" + D.url, "URL:https://senderretreat.org", "NOTE:No Senior Left Behind. 501(c)(3) nonprofit\\, Volusia County\\, FL."];
    if (photo) v.push("PHOTO;ENCODING=b;TYPE=JPEG:" + photo);
    var u = URL.createObjectURL(new Blob([v.concat("END:VCARD", "").join("\r\n")], { type: "text/vcard;charset=utf-8" })), a = document.createElement("a");
    a.href = u; a.download = D.slug + ".vcf"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
    track("save"); toast(T("Open the file to save the contact.", "Abre el archivo para guardar el contacto."));
  }
  $("#ckCopy").addEventListener("click", function () { var a = "Sender Retreat Foundation, Inc., 1270 Orange Camp Rd, DeLand, FL 32724"; (navigator.clipboard ? navigator.clipboard.writeText(a) : Promise.reject()).then(function () { toast(T("Address copied.", "Dirección copiada.")); }, function () { toast(a); }); });

  var GO = { book: openBook, donate: function () { web("donate"); }, cares: function () { web("cares"); }, apply: function () { open("applySheet"); track("apply"); }, lines: function () { open("linesSheet"); track("lines"); }, check: function () { open("checkSheet"); }, map: openMap, share: doShare, save: saveContact };
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-book],[data-donate],[data-cares],[data-apply],[data-lines],[data-check],[data-map],[data-share],[data-save],.card a[href^='tel:+1386'],.card a[href^='sms:+1386'],.card a[href^='mailto:']"); if (!b) return;
    for (var k in GO) if (k in b.dataset) { GO[k](b.dataset[k]); return; }
    track(b.protocol === "tel:" ? "call" : b.protocol === "sms:" ? "text" : "mail");
  });

  var own = "Hi Angel, I really like the vCard you made for " + D.clientName + ", and I would like you to create one for me as well. Please contact me at your earliest convenience. Thank you!";
  $("#ownWa").href = ANGEL_WA + encodeURIComponent(own); $("#ownSms").href = ANGEL_SMS + encodeURIComponent(own);

  window.SRFApp = { render: renderAll, toast: toast, setLang: setLang, orig: ORIG, status: STATUS, where: WHERE, pay: PAY, ampm: ampm, iso: iso, shareText: shareText, share: doShare };
  renderAll(); var start = parse(); setLook(start.look, false); setScheme(start.sch);
  setTimeout(function () { track("view"); }, 800);
})();
