/* Kings 4 Speed Powersports card. (c) Finesse Media LLC. All rights reserved. */
(function () {
  "use strict";
  var D = window.K4S, STORE = "k4s-office-v1", STATS = "k4s-stats-v1", REQS = "k4s-requests-v1";
  var ANGEL_WA = "https://wa.me/14079609004?text=", ANGEL_SMS = "sms:+14079609004?&body=";
  var card = document.getElementById("card");
  var lang = "en";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function L(o) { return lang === "es" ? (o.es || o.en) : o.en; }
  function ampm(hm) { var p = hm.split(":"), h = +p[0]; return ((h % 12) || 12) + ":" + p[1] + " " + (h < 12 ? "AM" : "PM"); }
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- saved back office changes ---------- */
  var ORIGINAL = JSON.parse(JSON.stringify({ services: D.services, gallery: D.gallery, hours: D.hours }));
  function saved() { return read(STORE, null); }
  function applySaved() {
    var s = saved() || {};
    D.services = s.services || JSON.parse(JSON.stringify(ORIGINAL.services));
    D.hours = s.hours || JSON.parse(JSON.stringify(ORIGINAL.hours));
    var gal = JSON.parse(JSON.stringify(ORIGINAL.gallery));
    if (s.uploads) gal = gal.concat(s.uploads);
    if (s.galleryOrder) gal.sort(function (a, b) { return s.galleryOrder.indexOf(a.src) - s.galleryOrder.indexOf(b.src); });
    if (s.galleryHidden) gal = gal.filter(function (g) { return s.galleryHidden.indexOf(g.src) < 0; });
    D.galleryLive = gal;
    $$("[data-edit]").forEach(function (el) {
      if (!el.dataset.en) { el.dataset.en = el.textContent; el.dataset.origEs = el.dataset.es || ""; }
      var e = s.edits && s.edits[el.dataset.edit];
      el.dataset.es = e && e.es ? e.es : el.dataset.origEs;
      el.dataset.enCur = e && e.en ? e.en : el.dataset.en;
      el.textContent = lang === "es" ? el.dataset.es : el.dataset.enCur;
    });
    var b = $("#banner"), now = new Date().toISOString().slice(0, 10);
    if (s.banner && s.banner.on && (s.banner.en || s.banner.es) && (!s.banner.until || s.banner.until >= now)) {
      b.hidden = false; b.dataset.en = s.banner.en || s.banner.es; b.dataset.es = s.banner.es || s.banner.en; b.textContent = lang === "es" ? b.dataset.es : b.dataset.en;
    } else b.hidden = true;
    var st = $("#statusBar"), ST = { open: ["Taking new bikes this week", "Recibiendo motos esta semana"], busy: ["Booked up this week, request next week", "Lleno esta semana, pide la próxima"], closed: ["Shop closed for the holiday", "Taller cerrado por el feriado"] };
    if (s.status && s.status.on && ST[s.status.v]) { st.hidden = false; st.className = "ob-status " + s.status.v; st.textContent = ST[s.status.v][lang === "es" ? 1 : 0]; } else st.hidden = true;
  }

  /* ---------- stats (proposal stage: this browser) ---------- */
  function track(kind, detail) {
    var s = read(STATS, { days: {}, svc: {} }), d = new Date().toISOString().slice(0, 10);
    s.days[d] = s.days[d] || {}; s.days[d][kind] = (s.days[d][kind] || 0) + 1;
    if (detail) s.svc[detail] = (s.svc[detail] || 0) + 1;
    write(STATS, s);
  }
  window.K4STrack = track;

  /* ---------- render ---------- */
  function renderTiles() {
    $("#tiles").innerHTML = D.services.filter(function (s) { return !s.hidden; }).map(function (s) {
      return '<button type="button" class="tile" data-book="' + esc(s.sid) + '"><svg class="tic" aria-hidden="true"><use href="#' + esc(s.icon || "s-wrench") + '"/></svg><span class="tt"><b>' + esc(L(s)) + "</b><small>" + esc(lang === "es" ? s.des : s.den) + "</small></span>" +
        (s.price ? '<span class="pr">' + esc(s.price) + "</span>" : '<span class="go">' + (lang === "es" ? "Reservar" : "Book") + "</span>") + "</button>";
    }).join("");
  }
  function renderGallery() {
    $("#gal").innerHTML = D.galleryLive.map(function (g, i) {
      var th = g.t === "v" ? g.poster : g.src;
      return '<button type="button" class="gi' + (g.t === "v" ? " vid" : "") + '" data-gi="' + i + '" aria-label="' + esc(L(g)) + '"><img src="' + esc(th) + '" alt="' + esc(L(g)) + '" loading="lazy" width="400" height="500">' +
        (g.t === "v" ? '<span class="play"><svg class="ico"><use href="#i-play"/></svg></span>' : "") + "</button>";
    }).join("");
  }
  var vi = 0;
  function renderVerse() {
    var v = D.verses[vi % D.verses.length];
    $("#verse p").textContent = lang === "es" ? v.es : v.en;
    $("#verse cite").textContent = (lang === "es" ? v.refEs + " (RV 1909)" : v.ref + " (KJV)");
  }
  var DN = { en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], es: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"] };
  function renderHours() {
    var today = (new Date().getDay() + 6) % 7;
    $("#hours").innerHTML = '<p class="h-t"><svg class="ico"><use href="#i-clock"/></svg>' + (lang === "es" ? "Horario" : "Hours") + "</p><ul>" + D.hours.map(function (h, i) {
      return '<li' + (i === today ? ' class="today"' : "") + "><span>" + DN[lang][i] + "</span><b>" + (h ? ampm(h.o) + " – " + ampm(h.c) : (lang === "es" ? "Cerrado" : "Closed")) + "</b></li>";
    }).join("") + "</ul>";
  }
  function renderAll() { applySaved(); renderTiles(); renderGallery(); renderVerse(); renderHours(); }
  window.K4SRender = function () { renderAll(); };

  /* ---------- language ---------- */
  function setLang(l) {
    lang = l; card.dataset.lang = l; document.documentElement.lang = l;
    $$("[data-es]").forEach(function (el) {
      if (el.hasAttribute("data-edit")) return;
      if (el.dataset.en == null) el.dataset.en = el.textContent;
      el.textContent = l === "es" ? el.dataset.es : el.dataset.en;
    });
    var b = $("[data-langbtn]"); b.textContent = l === "es" ? "EN" : "ES"; b.setAttribute("aria-label", l === "es" ? "Switch to English" : "Cambiar a español");
    renderAll(); setNote(); if (!$("#bookSheet").hidden) { renderSvcChips(); renderCal(); renderSlots(); updateSend(); }
  }
  $("[data-langbtn]").addEventListener("click", function () { setLang(lang === "es" ? "en" : "es"); });

  /* ---------- picker ---------- */
  var LOOKNAMES = {};
  $$(".tab").forEach(function (t) { LOOKNAMES[t.dataset.look] = t.textContent; });
  function setNote() {
    var look = document.body.dataset.look;
    $("#note").textContent = D.looks[look][lang === "es" ? "es" : "en"];
    var msg = "Hi Angel, this is " + D.clientName + ". I want the \"" + LOOKNAMES[look] + "\" design for my digital card.";
    $("#pickWa").href = ANGEL_WA + encodeURIComponent(msg);
    $("#pickSms").href = ANGEL_SMS + encodeURIComponent(msg);
  }
  function setLook(look, scroll) {
    if (!D.looks[look]) look = "l1";
    document.body.dataset.look = look;
    $$(".tab").forEach(function (t) { t.setAttribute("aria-selected", String(t.dataset.look === look)); });
    var g = $(".gauge"); if (g) { g.classList.remove("sweep"); void g.getBoundingClientRect(); if (look === "l5") g.classList.add("sweep"); }
    setNote();
    try { history.replaceState(null, "", "#" + look); } catch (e) {}
    if (scroll) window.scrollTo({ top: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });
  }
  $$(".tab").forEach(function (t) { t.addEventListener("click", function () { setLook(t.dataset.look, true); t.scrollIntoView({ block: "nearest", inline: "center" }); }); });

  /* gauge ticks for Redline */
  (function () {
    var g = $(".g-ticks"); if (!g) return; var out = "";
    for (var i = 0; i <= 12; i++) {
      var a = Math.PI - i * Math.PI / 12, r1 = 130, r2 = i % 3 ? 118 : 110;
      out += '<line x1="' + (160 + r1 * Math.cos(a)).toFixed(1) + '" y1="' + (170 - r1 * Math.sin(a)).toFixed(1) + '" x2="' + (160 + r2 * Math.cos(a)).toFixed(1) + '" y2="' + (170 - r2 * Math.sin(a)).toFixed(1) + '"' + (i > 9 ? ' class="hot"' : "") + "/>";
    }
    g.innerHTML = out;
  })();

  /* ---------- sheets ---------- */
  var openSheet = null, lastFocus = null;
  function focusables(el) { return $$("button,a[href],input,textarea,select,iframe", el).filter(function (x) { return !x.disabled && x.offsetParent !== null; }); }
  function open(id) {
    if (openSheet) close();
    lastFocus = document.activeElement; openSheet = document.getElementById(id);
    openSheet.hidden = false; document.body.classList.add("locked");
    setTimeout(function () { var x = openSheet && openSheet.querySelector("[data-close]"); if (x) x.focus(); }, 30);
  }
  function close() {
    if (!openSheet) return;
    $$("video", openSheet).forEach(function (v) { v.pause(); });
    openSheet.hidden = true; openSheet = null; document.body.classList.remove("locked");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.K4SClose = close;
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) { close(); return; }
    if (openSheet && (e.target === openSheet)) close();
  });
  document.addEventListener("keydown", function (e) {
    if (!openSheet) return;
    if (e.key === "Escape") { close(); return; }
    if (openSheet.id === "lb" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { show(cur + (e.key === "ArrowRight" ? 1 : -1)); return; }
    if (e.key === "Tab") {
      var f = focusables(openSheet); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  function toast(m) { var t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 3200); }
  window.K4SToast = toast;

  /* ---------- booking ---------- */
  var MON = { en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], es: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"] };
  var WD = { en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], es: ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"] };
  var bk = { svc: null, day: null, time: null, view: null };
  function startOf(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function hoursFor(d) { return D.hours[(d.getDay() + 6) % 7]; }
  function renderSvcChips() {
    $("#bkSvc").innerHTML = D.services.filter(function (s) { return !s.hidden; }).map(function (s) {
      return '<button type="button" class="bchip" data-sid="' + esc(s.sid) + '" aria-pressed="' + (bk.svc === s.sid) + '">' + esc(L(s)) + "</button>";
    }).join("");
  }
  function renderCal() {
    var v = bk.view, today = startOf(new Date()), max = new Date(today); max.setFullYear(max.getFullYear() + 1);
    $("#calMonth").textContent = (lang === "es" ? MON.es[v.getMonth()] + " de " : MON.en[v.getMonth()] + " ") + v.getFullYear();
    var first = new Date(v.getFullYear(), v.getMonth(), 1), days = new Date(v.getFullYear(), v.getMonth() + 1, 0).getDate();
    var h = WD[lang].map(function (w) { return '<span class="wd">' + w + "</span>"; }).join("");
    for (var i = 0; i < first.getDay(); i++) h += "<span></span>";
    for (var d = 1; d <= days; d++) {
      var dt = new Date(v.getFullYear(), v.getMonth(), d), off = dt <= today || dt > max || !hoursFor(dt);
      var sel = bk.day && +bk.day === +dt;
      h += '<button type="button" class="day' + (sel ? " on" : "") + '" data-day="' + dt.getTime() + '"' + (off ? " disabled" : "") + ' aria-pressed="' + !!sel + '">' + d + "</button>";
    }
    $("#cal").innerHTML = h;
    $("#calPrev").disabled = v.getFullYear() === today.getFullYear() && v.getMonth() === today.getMonth();
    $("#calNext").disabled = v.getFullYear() === max.getFullYear() && v.getMonth() === max.getMonth();
  }
  function renderSlots() {
    var hrs = bk.day ? hoursFor(bk.day) : { o: "09:00", c: "17:00" }, out = "";
    var o = +hrs.o.split(":")[0], c = +hrs.c.split(":")[0];
    for (var h = o; h < c; h++) {
      var hm = (h < 10 ? "0" : "") + h + ":00";
      out += '<button type="button" class="slot' + (bk.time === hm ? " on" : "") + '" data-time="' + hm + '" aria-pressed="' + (bk.time === hm) + '"' + (bk.day ? "" : " disabled") + ">" + ampm(hm) + "</button>";
    }
    $("#slots").innerHTML = out;
  }
  function dateText() {
    if (!bk.day) return lang === "es" ? "Por confirmar" : "To be confirmed";
    return bk.day.toLocaleDateString(lang === "es" ? "es-US" : "en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  }
  function message() {
    var s = D.services.filter(function (x) { return x.sid === bk.svc; })[0];
    var tbc = lang === "es" ? "Por confirmar" : "To be confirmed";
    var name = $("#bkName").value.trim(), bike = $("#bkBike").value.trim(), notes = $("#bkNotes").value.trim();
    if (lang === "es") return "Hola Kings 4 Speed" + (name ? ", soy " + name : "") + ". Quiero separar una cita.\nServicio: " + (s ? s.es : tbc) + "\nFecha: " + dateText() + "\nHora: " + (bk.time ? ampm(bk.time) : tbc) + "\nMoto: " + (bike || tbc) + "\nDetalles: " + (notes || tbc);
    return "Hi Kings 4 Speed" + (name ? ", this is " + name : "") + ". I'd like to book service.\nService: " + (s ? s.en : tbc) + "\nDate: " + dateText() + "\nTime: " + (bk.time ? ampm(bk.time) : tbc) + "\nBike: " + (bike || tbc) + "\nDetails: " + (notes || tbc);
  }
  function updateSend() {
    var ok = !!(bk.day && bk.time), a = $("#bkSms");
    a.setAttribute("aria-disabled", String(!ok));
    if (ok) a.href = "sms:" + D.phone + "?&body=" + encodeURIComponent(message()); else a.removeAttribute("href");
    $("#bkHint").hidden = ok;
  }
  function openBook(sid) {
    bk = { svc: sid || null, day: null, time: null, view: new Date(new Date().getFullYear(), new Date().getMonth(), 1) };
    $("#bkName").value = ""; $("#bkBike").value = ""; $("#bkNotes").value = "";
    renderSvcChips(); renderCal(); renderSlots(); updateSend();
    open("bookSheet"); track("book", sid || "general");
  }
  $("#bookSheet").addEventListener("click", function (e) {
    var c = e.target.closest(".bchip"); if (c) { bk.svc = bk.svc === c.dataset.sid ? null : c.dataset.sid; renderSvcChips(); updateSend(); return; }
    var d = e.target.closest(".day"); if (d && !d.disabled) { bk.day = new Date(+d.dataset.day); bk.time = null; renderCal(); renderSlots(); updateSend(); return; }
    var t = e.target.closest(".slot"); if (t && !t.disabled) { bk.time = t.dataset.time; renderSlots(); updateSend(); return; }
    if (e.target.closest("#calPrev")) { bk.view = new Date(bk.view.getFullYear(), bk.view.getMonth() - 1, 1); renderCal(); return; }
    if (e.target.closest("#calNext")) { bk.view = new Date(bk.view.getFullYear(), bk.view.getMonth() + 1, 1); renderCal(); return; }
    var send = e.target.closest("#bkSms");
    if (send) {
      if (send.getAttribute("aria-disabled") === "true") { e.preventDefault(); toast(lang === "es" ? "Elige un día y una hora primero." : "Pick a day and a time first."); return; }
      var r = read(REQS, []); r.unshift({ at: new Date().toISOString(), svc: bk.svc, day: bk.day && bk.day.toISOString(), time: bk.time, name: $("#bkName").value.trim(), bike: $("#bkBike").value.trim(), notes: $("#bkNotes").value.trim(), lang: lang, read: false });
      write(REQS, r.slice(0, 200)); track("request", bk.svc);
    }
  });
  ["#bkName", "#bkBike", "#bkNotes"].forEach(function (s) { $(s).addEventListener("input", updateSend); });

  /* ---------- map ---------- */
  function openMap() {
    var f = $("#mapSheet iframe"), ld = $("#mapSheet .loading");
    if (!f.src) {
      ld.hidden = false; f.src = f.dataset.src;
      var slow = setTimeout(function () { ld.textContent = lang === "es" ? "El mapa está tardando. Usa los botones de abajo para ir." : "The map is slow to load. Use the buttons below for directions."; }, 9000);
      f.addEventListener("load", function () { clearTimeout(slow); ld.hidden = true; }, { once: true });
    }
    open("mapSheet"); track("map");
  }

  /* ---------- share ---------- */
  function shareText() { return lang === "es" ? "Kings 4 Speed Powersports, reparación de motos y powder coating en Orange City, FL" : "Kings 4 Speed Powersports, motorcycle repair and powder coating in Orange City, FL"; }
  function shareUrl() { return location.origin.indexOf("okunami.pro") > -1 ? location.origin + location.pathname : D.url; }
  function doShare() {
    track("share");
    if (navigator.share) { navigator.share({ title: "Kings 4 Speed Powersports", text: shareText(), url: shareUrl() }).catch(function (err) { if (err && err.name !== "AbortError") openShareSheet(); }); return; }
    openShareSheet();
  }
  function openShareSheet() {
    var t = shareText() + " " + shareUrl();
    $("#shSms").href = "sms:?&body=" + encodeURIComponent(t);
    $("#shWa").href = "https://wa.me/?text=" + encodeURIComponent(t);
    $("#shMail").href = "mailto:?subject=" + encodeURIComponent("Kings 4 Speed Powersports") + "&body=" + encodeURIComponent(t);
    open("shareSheet");
  }
  $("#shCopy").addEventListener("click", function () {
    var u = shareUrl();
    (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast(lang === "es" ? "Enlace copiado." : "Link copied."); }).catch(function () { window.prompt("Copy", u); });
  });

  /* ---------- save contact ---------- */
  var photo64 = null;
  fetch("images/vcf-photo.jpg").then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) {
    if (!b) return; var fr = new FileReader(); fr.onload = function () { photo64 = String(fr.result).split(",")[1]; }; fr.readAsDataURL(b);
  }).catch(function () {});
  function vcf() {
    var lines = ["BEGIN:VCARD", "VERSION:3.0", "N:;;;;", "FN:Kings 4 Speed Powersports", "ORG:Kings 4 Speed Powersports", "TITLE:Motorcycle & Powersports Repair · Powder Coating",
      "TEL;TYPE=WORK,VOICE:+1 386-315-6374", "ADR;TYPE=WORK:;;196 S Industrial Dr;Orange City;FL;32763;USA",
      "URL:" + D.url, "X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/kings4speedfl/", "X-SOCIALPROFILE;TYPE=facebook:https://www.facebook.com/kings4speed",
      "NOTE:Repair · Maintenance · Custom work · Powder coating"];
    if (photo64) lines.push("PHOTO;ENCODING=b;TYPE=JPEG:" + photo64);
    lines.push("END:VCARD");
    return lines.join("\r\n");
  }
  function saveContact() {
    track("save");
    var blob = new Blob([vcf()], { type: "text/vcard;charset=utf-8" }), u = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = u; a.download = "Kings4Speed-Powersports.vcf"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
    toast(lang === "es" ? "Abre el archivo para guardar el contacto." : "Open the file to save the contact.");
  }

  /* ---------- gallery lightbox ---------- */
  var cur = 0, sx = null;
  function show(i) {
    var n = D.galleryLive.length; cur = (i + n) % n; var g = D.galleryLive[cur], m = $("#lbMedia");
    $$("video", m).forEach(function (v) { v.pause(); });
    m.innerHTML = g.t === "v" ? '<video src="' + esc(g.src) + '" poster="' + esc(g.poster) + '" controls playsinline autoplay preload="metadata"></video>' : '<img src="' + esc(g.src) + '" alt="' + esc(L(g)) + '">';
    $("#lbCap").textContent = L(g);
    var link = $("#lbLink"); if (g.post) { link.hidden = false; link.href = g.post; } else link.hidden = true;
  }
  $("#gal").addEventListener("click", function (e) { var b = e.target.closest(".gi"); if (!b) return; show(+b.dataset.gi); open("lb"); track("gallery"); });
  $(".lb .prev").addEventListener("click", function () { show(cur - 1); });
  $(".lb .next").addEventListener("click", function () { show(cur + 1); });
  $("#lb").addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  $("#lb").addEventListener("touchend", function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); sx = null; });
  $("#lb").addEventListener("click", function (e) { if (e.target.id === "lb" || e.target.id === "lbMedia") close(); });

  /* ---------- wiring ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-book]"); if (b) { e.preventDefault(); openBook(b.dataset.book || null); return; }
    if (e.target.closest("[data-map]")) { e.preventDefault(); openMap(); return; }
    if (e.target.closest("[data-share]")) { e.preventDefault(); doShare(); return; }
    if (e.target.closest("[data-save]")) { e.preventDefault(); saveContact(); return; }
    var a = e.target.closest('a[href^="tel:"]'); if (a && card.contains(a)) track("call");
    a = e.target.closest('a[href^="sms:"]'); if (a && card.contains(a) && a.id !== "bkSms") track("text");
  });
  $("#verseNext").addEventListener("click", function () { vi++; renderVerse(); });

  var own = "Hi Angel, I really like the vCard you made for " + D.clientName + ", and I would like you to create one for me as well. Please contact me at your earliest convenience. Thank you!";
  $("#ownWa").href = ANGEL_WA + encodeURIComponent(own);
  $("#ownSms").href = ANGEL_SMS + encodeURIComponent(own);

  vi = Math.floor(Date.now() / 864e5) % D.verses.length;
  renderAll();
  setLook((location.hash || "").replace("#", "") || "l1", false);
  window.addEventListener("hashchange", function () { var h = location.hash.replace("#", ""); if (D.looks[h] && h !== document.body.dataset.look) setLook(h, true); });
  setTimeout(function () { track("view"); }, 800);
})();
