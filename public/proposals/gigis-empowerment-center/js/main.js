/* Gigi's Empowerment Center card. (c) Finesse Media LLC. All rights reserved. */
(function () {
  "use strict";
  var D = window.GEC, STORE = "gec-office-v1", STATS = "gec-stats-v1", REQS = "gec-requests-v1";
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
  var KEYS = ["services", "insurance", "affirmations", "posts", "uploads", "hours"];
  var ORIG = {}; KEYS.forEach(function (k) { ORIG[k] = copy(D[k]); });
  var STATUS = { open: ["Welcoming new clients", "Aceptando clientes nuevos"], busy: ["Full this week, ask about next week", "Semana llena, pregunta por la próxima"], away: ["Out of the office, back soon", "Fuera de la oficina, regreso pronto"] };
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
    var st = $("#statusBar"), q = s.status || { on: true, v: "open" };
    st.hidden = !q.on || !STATUS[q.v]; if (!st.hidden) { st.className = "ob-status " + q.v; st.textContent = STATUS[q.v][lang === "es" ? 1 : 0]; }
  }

  /* ---------- counts (proposal stage: this browser only, never what anyone picked to talk about) ---------- */
  function track(kind) { var s = read(STATS, {}), d = iso(new Date()); s[d] = s[d] || {}; s[d][kind] = (s[d][kind] || 0) + 1; write(STATS, s); }

  /* ---------- render ---------- */
  var group = "adults", affI = 0, postI = 0, igOn = false;
  function live() { return D.services.filter(function (s) { return !s.hidden; }); }
  function renderHelp() {
    $("#topics").innerHTML = D.topics[group].map(function (t) { return '<button type="button" data-book="' + t[0] + '">' + esc(T(t[1], t[2])) + "</button>"; }).join("");
    $$("#seg button").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.g === group)); });
    $("#tiles").innerHTML = live().map(function (s) { return '<button type="button" class="tile" data-book="' + esc(s.sid) + '"><span><b>' + esc(L(s)) + "</b><small>" + esc(T(s.den, s.des)) + "</small></span><em>" + esc(s.price || T("Book", "Reservar")) + "</em></button>"; }).join("");
    $("#ins").innerHTML = D.insurance.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
  }
  function renderAff() { var a = D.affirmations; if (!a.length) { $(".s-aff").hidden = true; return; } $(".s-aff").hidden = false; $("#affText").textContent = L(a[affI % a.length]); }
  function renderGal() {
    $("#ownPh").innerHTML = D.uploads.map(function (u) { return '<img src="' + esc(u.src) + '" alt="' + esc(T("Photo of the center", "Foto del centro")) + '">'; }).join("");
    var P = D.posts.filter(function (p) { return !p.hidden; });
    $("#igf").hidden = $(".ignav").hidden = !P.length; $(".s-gal").hidden = !P.length && !D.uploads.length;
    if (!P.length) return;
    postI = (postI + P.length) % P.length; $("#igCap").textContent = L(P[postI]);
    if (igOn) loadPost(P[postI].id);
  }
  var slowT;
  function loadPost(id) {
    var f = $("#igFrame"), l = $("#igLoad"), u = "https://www.instagram.com/p/" + id + "/embed/";
    if (f.getAttribute("src") === u) return;
    l.textContent = T("Loading the photo", "Cargando la foto"); f.style.visibility = "hidden"; f.setAttribute("src", u);
    clearTimeout(slowT); slowT = setTimeout(function () { l.textContent = T("This photo is slow to load. Try the arrows, or see it on Instagram with the button above.", "Esta foto está tardando. Prueba las flechas o mírala en Instagram con el botón de arriba."); }, 9000);
    f.onload = function () { clearTimeout(slowT); f.style.visibility = "visible"; };
  }
  function go(n) { postI += n; renderGal(); track("photos"); }
  $("#igPrev").addEventListener("click", function () { go(-1); }); $("#igNext").addEventListener("click", function () { go(1); });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e, o) { if (e.some(function (x) { return x.isIntersecting; })) { igOn = true; renderGal(); o.disconnect(); } }, { rootMargin: "500px" }).observe($("#igf")); else igOn = true;
  function flip() { var k = $("#deck"); if (k.classList.contains("go")) return; k.classList.add("go"); setTimeout(function () { affI++; renderAff(); k.classList.remove("go"); }, 220); track("aff"); }
  $("#deck").addEventListener("click", flip); $("#affNext").addEventListener("click", flip);
  $("#seg").addEventListener("click", function (e) { var b = e.target.closest("[data-g]"); if (b) { group = b.dataset.g; renderHelp(); } });

  /* ---------- breathe ---------- */
  var brT = null, round = 0;
  function cue(en, es) { var c = $("#bcue"); c.dataset.a = en; c.dataset.b = es; c.textContent = T(en, es); }
  function brStop(done) { clearTimeout(brT); brT = null; $("#breathe").className = "breathe"; cue(done ? "Nicely done." : "", done ? "Muy bien." : ""); brBtn(); }
  function brBtn() { $("#bstartT").textContent = brT ? T("Stop", "Parar") : T("Start", "Empezar"); }
  function brStep(p) {
    var b = $("#breathe");
    if (p === 0) { if (round++ >= 5) { brStop(true); return; } b.className = "breathe in"; cue("Breathe in", "Inhala"); }
    if (p === 1) cue("Hold softly", "Sostén suave");
    if (p === 2) { b.className = "breathe out"; cue("Breathe out", "Exhala"); }
    brT = setTimeout(function () { brStep((p + 1) % 3); }, [4000, 2000, 6000][p]);
  }
  $("#bstart").addEventListener("click", function () { if (brT) { brStop(); return; } round = 0; brStep(0); brBtn(); track("breathe"); });

  function renderAll() { applySaved(); renderHelp(); renderAff(); renderGal(); }

  /* ---------- language ---------- */
  function setLang(l) {
    lang = l; card.dataset.lang = l; document.documentElement.lang = l;
    $$("[data-es]").forEach(function (el) { if (el.hasAttribute("data-edit")) return; if (el.dataset.en == null) el.dataset.en = el.textContent; el.textContent = l === "es" ? el.dataset.es : el.dataset.en; });
    var b = $("[data-langbtn]"); b.textContent = T("ES", "EN"); b.setAttribute("aria-label", T("Cambiar a español", "Switch to English"));
    $$(".qr-hint").forEach(function (h) { h.textContent = T("Press the code to show it full screen", "Presiona el código para verlo en pantalla completa"); });
    var c = $("#bcue"); if (c.dataset.a) c.textContent = T(c.dataset.a, c.dataset.b); brBtn();
    renderAll(); setNote();
  }
  $("[data-langbtn]").addEventListener("click", function () { setLang(lang === "es" ? "en" : "es"); });

  /* ---------- picker ---------- */
  // One big smooth divider shape per look: drawn so the filled side is below the line.
  var WAVES = {
    l1: "M0 56V30C60 2 130 4 200 26S340 58 400 20V56Z", l2: "M0 56V44C120 -14 280 -14 400 44V56Z", l3: "M0 56V16C90 44 150 10 220 22S350 46 400 12V56Z",
    l4: "M0 56V54L400 4V56Z", l5: "M0 56V8C130 62 270 62 400 8V56Z", l6: "M0 56V46C150 50 250 4 400 6V56Z"
  };
  function setNote() {
    var k = D.looks[document.body.dataset.look]; $("#note").textContent = L(k);
    var m = "Hi Angel, this is " + D.clientName + ". I want the \"" + k.name + "\" design for my digital card.";
    $("#pickWa").href = ANGEL_WA + encodeURIComponent(m); $("#pickSms").href = ANGEL_SMS + encodeURIComponent(m);
  }
  function setLook(look, scroll) {
    if (!D.looks[look]) look = "l1";
    document.body.dataset.look = look;
    $$(".tab").forEach(function (t) { t.setAttribute("aria-selected", String(t.dataset.look === look)); });
    $$(".wave path").forEach(function (p) { p.setAttribute("d", WAVES[look]); });
    setNote();
    try { history.replaceState(null, "", location.pathname + location.search + "#" + look); } catch (e) {}
    if (scroll) window.scrollTo(0, 0);
  }
  $$(".tab").forEach(function (t) { t.addEventListener("click", function () { setLook(t.dataset.look, true); var r = t.parentElement; r.scrollLeft = t.offsetLeft - r.clientWidth / 2 + t.offsetWidth / 2; }); });
  window.addEventListener("hashchange", function () { var h = location.hash.slice(1); if (D.looks[h] && h !== document.body.dataset.look) setLook(h, true); });

  /* ---------- sheets ---------- */
  var sheet = null, last = null;
  function open(id) { if (sheet) sheet.hidden = true; else last = document.activeElement; sheet = document.getElementById(id); sheet.hidden = false; sheet.firstElementChild.scrollTop = 0; document.body.classList.add("locked"); $("[data-close]", sheet).focus({ preventScroll: true }); }
  function close() { if (!sheet) return; sheet.hidden = true; sheet = null; document.body.classList.remove("locked"); if (last && last.focus) last.focus({ preventScroll: true }); }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-close]") || (sheet && e.target === sheet)) close(); });
  document.addEventListener("keydown", function (e) {
    if (!sheet) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key !== "Tab") return;
    var f = $$("button,a[href],input,select", sheet).filter(function (x) { return !x.disabled && x.offsetParent !== null; }), a = document.activeElement;
    if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  function toast(m) { var t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 3400); }

  /* ---------- booking ---------- */
  var MON = { en: "January February March April May June July August September October November December".split(" "), es: "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(" ") };
  var WD = { en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], es: ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"] };
  var WHERE = [["office", "In person, Orange City", "Presencial, Orange City"], ["video", "Telehealth (video)", "Telesalud (video)"]];
  var PAY = [["", "Not sure yet", "Todavía no sé"], ["ins", "Insurance or EAP", "Seguro o EAP"], ["self", "Self-pay", "Pago directo"], ["slide", "Ask about sliding scale", "Preguntar por tarifa según ingresos"]];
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
    return T("Hi Gilarys" + (n ? ", this is " + n : "") + ". I'd like to request a session.\nSession: ", "Hola Gilarys" + (n ? ", soy " + n : "") + ". Quisiera pedir una sesión.\nSesión: ") + (s ? L(s) : tbc) + T("\nWhere: ", "\nDónde: ") + pick(WHERE, bk.where) + T("\nDate: ", "\nFecha: ") + date + T("\nTime: ", "\nHora: ") + ampm(bk.time) + ($("#bkPhone").value.trim() ? T("\nPhone: ", "\nTeléfono: ") + $("#bkPhone").value.trim() : "") + T("\nPayment: ", "\nPago: ") + pick(PAY, $("#bkPay").value);
  }
  function updateSend() { var ok = !!(bk.day && bk.time), a = $("#bkSms"); a.setAttribute("aria-disabled", String(!ok)); if (ok) a.href = "sms:" + D.phone + "?&body=" + encodeURIComponent(message()); else a.removeAttribute("href"); $("#bkHint").hidden = ok; }
  function openBook(sid) {
    var n = new Date(); bk = { svc: sid || null, where: null, day: null, time: null, view: new Date(n.getFullYear(), n.getMonth(), 1) };
    if (!live().some(function (s) { return s.sid === sid; })) bk.svc = null;
    $("#bkName").value = $("#bkPhone").value = ""; $("#bkPay").innerHTML = PAY.map(function (o) { return '<option value="' + o[0] + '">' + T(o[1], o[2]) + "</option>"; }).join("");
    drawBook(); open("bookSheet"); track("book");
  }
  $("#bookSheet").addEventListener("click", function (e) {
    var b = e.target.closest("button,#bkSms"); if (!b || b.disabled) return; var x = b.dataset;
    if (b.id === "bkSms") {
      if (!b.hasAttribute("href")) { e.preventDefault(); toast(T("Pick a day and a time first.", "Elige primero un día y una hora.")); return; }
      var r = read(REQS, []); r.unshift({ id: Date.now(), at: new Date().toISOString(), svc: bk.svc, where: bk.where, day: iso(bk.day), time: bk.time, name: $("#bkName").value.trim(), phone: $("#bkPhone").value.trim(), pay: $("#bkPay").value, st: "new" }); write(REQS, r.slice(0, 200)); track("request"); return;
    }
    if (x.sid) bk.svc = x.sid; else if (x.where) bk.where = x.where; else if (x.day) { bk.day = new Date(+x.day); bk.time = null; } else if (x.time) bk.time = x.time;
    else if (b.id === "calPrev" || b.id === "calNext") bk.view = new Date(bk.view.getFullYear(), bk.view.getMonth() + (b.id === "calNext" ? 1 : -1), 1); else return;
    var sc = $("#bookSheet .sheet-in").scrollTop; drawBook(); $("#bookSheet .sheet-in").scrollTop = sc;
  });
  $("#bkName").addEventListener("input", updateSend); $("#bkPhone").addEventListener("input", updateSend); $("#bkPay").addEventListener("change", updateSend);
  $("#hwGo").href = D.headway; $("#hwGo").addEventListener("click", function () { track("headway"); });

  /* ---------- map, share, save ---------- */
  function openMap() {
    var f = $("#mapSheet iframe"), l = $("#mapSheet .loading");
    if (!f.getAttribute("src")) { f.src = f.dataset.src; var s = setTimeout(function () { l.textContent = T("The map is slow to load. Use the buttons below for directions.", "El mapa está tardando. Usa los botones de abajo para llegar."); }, 9000); f.addEventListener("load", function () { clearTimeout(s); l.hidden = true; }, { once: true }); }
    open("mapSheet"); track("map");
  }
  var TITLE = "Gilarys Garcia, LCSW | Gigi's Empowerment Center";
  function shareText() { return T("Gilarys Garcia, LCSW, at Gigi's Empowerment Center. Counseling in English and Spanish, in Orange City and by telehealth.", "Gilarys Garcia, LCSW, de Gigi's Empowerment Center. Consejería en español e inglés, en Orange City y por telesalud."); }
  function doShare() { track("share"); if (navigator.share) navigator.share({ title: TITLE, text: shareText(), url: D.url }).catch(function (e) { if (!e || e.name !== "AbortError") shareSheet(); }); else shareSheet(); }
  function shareSheet() { var t = encodeURIComponent(shareText() + " " + D.url); $("#shSms").href = "sms:?&body=" + t; $("#shWa").href = "https://wa.me/?text=" + t; $("#shMail").href = "mailto:?subject=" + encodeURIComponent(TITLE) + "&body=" + t; open("shareSheet"); }
  $("#shCopy").addEventListener("click", function () { (navigator.clipboard ? navigator.clipboard.writeText(D.url) : Promise.reject()).then(function () { toast(T("Link copied.", "Enlace copiado.")); }, function () { toast(D.url); }); });
  var photo = "";
  fetch("images/vcf-photo.jpg").then(function (r) { return r.blob(); }).then(function (b) { var f = new FileReader(); f.onload = function () { photo = String(f.result).split(",")[1]; }; f.readAsDataURL(b); }).catch(function () {});
  function saveContact() {
    var v = ["BEGIN:VCARD", "VERSION:3.0", "N:Garcia;Gilarys;;;LCSW", "FN:Gilarys Garcia, LCSW", "ORG:Gigi's Empowerment Center", "TITLE:CEO\\, Licensed Clinical Social Worker", "TEL;TYPE=WORK,VOICE:" + D.phone, "ADR;TYPE=WORK:;;2401 E Graves Ave Ste 24;Orange City;FL;32763;USA", "URL:" + D.url, "X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/gigis_empowerment_center/", "NOTE:Counseling in English and Spanish\\, in person and by telehealth."];
    if (photo) v.push("PHOTO;ENCODING=b;TYPE=JPEG:" + photo);
    var u = URL.createObjectURL(new Blob([v.concat("END:VCARD", "").join("\r\n")], { type: "text/vcard;charset=utf-8" })), a = document.createElement("a");
    a.href = u; a.download = "Gilarys-Garcia-LCSW.vcf"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
    track("save"); toast(T("Open the file to save the contact.", "Abre el archivo para guardar el contacto."));
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-book],[data-headway],[data-map],[data-share],[data-save],.card a[href^='tel:+1386'],.card a[href^='sms:+1386']"); if (!b) return;
    if (b.hasAttribute("data-book")) openBook(b.dataset.book); else if (b.hasAttribute("data-headway")) open("hwSheet"); else if (b.hasAttribute("data-map")) openMap();
    else if (b.hasAttribute("data-share")) doShare(); else if (b.hasAttribute("data-save")) saveContact(); else track(b.protocol === "tel:" ? "call" : "text");
  });

  var own = "Hi Angel, I really like the vCard you made for " + D.clientName + ", and I would like you to create one for me as well. Please contact me at your earliest convenience. Thank you!";
  $("#ownWa").href = ANGEL_WA + encodeURIComponent(own); $("#ownSms").href = ANGEL_SMS + encodeURIComponent(own);

  window.GECApp = { render: renderAll, toast: toast, setLang: setLang, orig: ORIG, status: STATUS, where: WHERE, pay: PAY, ampm: ampm, iso: iso, shareText: shareText, share: doShare };
  renderAll(); brBtn(); setLook(location.hash.slice(1), false);
  setTimeout(function () { track("view"); }, 800);
})();
