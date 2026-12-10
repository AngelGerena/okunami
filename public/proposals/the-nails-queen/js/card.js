/* © 2026 OKUNAMI by Finesse Media LLC. Camila Rojas vCard design proposal. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ANGEL_WA = "https://wa.me/14079609004?text=", ANGEL_SMS = "sms:+14079609004?&body=";
  var CAM_WA = "https://wa.me/18135310534?text=", CAM_SMS = "sms:+18135310534?&body=";
  var PAGE = "https://okunami.pro/proposals/the-nails-queen/";
  var store = { get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* ---------- looks ---------- */
  var LOOKS = [
    { id: "l1", n: "Couture", img: "desk.jpg", note: "Your office portrait full bleed, your name in your own script, soft blush glass buttons." },
    { id: "l2", n: "Porcelain Arch", img: "camila-arch.jpg", note: "Gallery white with your portrait in a tall arch and a fine plum outline. Quiet luxury." },
    { id: "l3", n: "Lacquer", img: "camila.jpg", note: "Inspired by a polish bottle: deep rose gloss, a glossy ring around your photo and candy gloss buttons." },
    { id: "l4", n: "Ballet Almond", img: "desk.jpg", note: "Ballet pink with your photo framed in an almond nail shape. Soft, feminine and modern." },
    { id: "l5", n: "Swatch", img: "camila.jpg", note: "Inspired by a nail color chart: your portrait beside a column of almond polish swatches in your colors, bold modern type." },
    { id: "l6", n: "Pearl Glass", img: "hero-cam.jpg", note: "Iridescent pearl colors with a frosted glass panel floating over your photo." }
  ];
  var PALS = [
    { n: "Look colors" },
    { n: "Queen Blush (her current colors)", bg: "#FFFFFF", surface: "#FDEEF2", brand: "#FFB6C7", soft: "#FFE3EA", deep: "#8E4A6B", accent: "#E4B99C", ink: "#3A2A30", muted: "#6E5A62", line: "#EFD7DF" },
    { n: "Champagne", bg: "#FFFFFF", surface: "#F8F1EC", brand: "#EBD2BF", soft: "#F6E8DE", deep: "#5E4535", accent: "#C4A06F", ink: "#2C231E", muted: "#6B5D54", line: "#EDE0D6" },
    { n: "Lilac & Butter", bg: "#FFFFFF", surface: "#F6F1FB", brand: "#D7C5EE", soft: "#EEE5F8", deep: "#5F4785", accent: "#E9CF7E", ink: "#2E2639", muted: "#655C72", line: "#E6DCF1" },
    { n: "Mauve & Mint", bg: "#FFFFFF", surface: "#F9F0F4", brand: "#E3B5CA", soft: "#F5E3EC", deep: "#7D3F5E", accent: "#A9D9C6", ink: "#33252C", muted: "#6C5961", line: "#EEDBE4" },
    { n: "Blush & Sage", bg: "#FFFFFF", surface: "#F2F5F0", brand: "#F3C3CD", soft: "#FBE5EA", deep: "#4F6B4C", accent: "#B7CFB3", ink: "#2C362D", muted: "#5D685E", line: "#DCE6D9" }
  ];
  var look = 0, pal = 0;
  var saved = store.get("nqc-pick"); if (saved) { look = Math.min(5, Math.max(0, saved.look | 0)); pal = Math.min(PALS.length - 1, Math.max(0, saved.pal | 0)); }

  $("#tabs").innerHTML = LOOKS.map(function (l, i) { return '<button class="tab" role="tab" type="button" data-i="' + i + '" aria-selected="false">' + l.n + "</button>"; }).join("");
  $("#pals").innerHTML = PALS.map(function (p, i) {
    var bg = i === 0 ? "conic-gradient(#F0C2CD 0 25%,#5B2C41 0 50%,#DCCDEB 0 75%,#B8924A 0)" : "linear-gradient(135deg," + p.brand + " 50%," + p.deep + " 50%)";
    return '<button type="button" role="radio" aria-checked="false" data-p="' + i + '" title="' + esc(p.n) + '" aria-label="' + esc(p.n) + '" style="background:' + bg + '"></button>';
  }).join("");

  function applyLook() {
    var L = LOOKS[look];
    document.body.setAttribute("data-look", L.id);
    $$(".tab").forEach(function (t) { t.setAttribute("aria-selected", String(+t.getAttribute("data-i") === look)); });
    $("#note").textContent = L.note;
    $("#heroImg").src = "images/" + L.img;
    applyPal(); updatePick();
    store.set("nqc-pick", { look: look, pal: pal });
  }
  function applyPal() {
    var P = PALS[pal], r = document.body.style;   /* on body so it wins over each look's own colors */
    ["bg", "surface", "brand", "soft", "deep", "accent", "ink", "muted", "line"].forEach(function (k) { if (P[k]) r.setProperty("--" + k, P[k]); else r.removeProperty("--" + k); });
    $$("#pals [data-p]").forEach(function (b) { b.setAttribute("aria-checked", String(+b.getAttribute("data-p") === pal)); });
    var tc = getComputedStyle(document.body).getPropertyValue("--brand").trim(); if (tc) $('meta[name="theme-color"]').content = tc;
    updatePick(); store.set("nqc-pick", { look: look, pal: pal });
  }
  function updatePick() {
    var m = "Hi Angel, this is Camila Rojas from The Nails Queen. I want the " + LOOKS[look].n + " design for my vCard" + (pal ? ", with the " + PALS[pal].n + " colors" : "") + ".";
    $("#pickWa").href = ANGEL_WA + encodeURIComponent(m); $("#pickSms").href = ANGEL_SMS + encodeURIComponent(m);
  }
  $("#tabs").addEventListener("click", function (e) { var t = e.target.closest(".tab"); if (!t) return; look = +t.getAttribute("data-i"); applyLook(); window.scrollTo({ top: 0 }); });
  $("#pals").addEventListener("click", function (e) { var b = e.target.closest("[data-p]"); if (!b) return; pal = +b.getAttribute("data-p"); applyPal(); });

  /* ---------- language + Card Editor text ---------- */
  var lang = "en";
  try { lang = localStorage.getItem("nqc-lang") === "es" ? "es" : "en"; } catch (e) {}
  var FM = {}; (window.JA_FIELDS || []).forEach(function (f) { FM[f.k] = f; });
  var T = {
    en: { call: "Call", text: "Text", email: "Email", share: "Send my card", track: "Track my order", trackS: "Live tracking on her store", studio: "From the studio", copied: "Link copied", saved: "Contact saved" },
    es: { call: "Llamar", text: "Texto", email: "Correo", share: "Enviar mi tarjeta", track: "Rastrear mi pedido", trackS: "Rastreo en vivo en su tienda", studio: "Desde el estudio", copied: "Enlace copiado", saved: "Contacto guardado" }
  };
  function txt(k) { var o = (store.get("nqc-site-content") || {})[k]; return (o && o[lang]) ? o[lang] : (FM[k] ? FM[k][lang] : ""); }
  function applyText() {
    document.documentElement.lang = lang;
    $("#card").setAttribute("data-lang", lang);
    $$("[data-k]").forEach(function (el) { var k = el.getAttribute("data-k"); if (FM[k]) el.innerHTML = esc(txt(k)).replace(/\n/g, "<br>"); });
    $$("[data-t]").forEach(function (el) { el.textContent = T[lang][el.getAttribute("data-t")]; });
    $("#langBtn").textContent = lang === "en" ? "ES" : "EN";
    $("#waBtn").href = CAM_WA + encodeURIComponent(lang === "es" ? "¡Hola Camila! Tengo una pregunta." : "Hi Camila! I have a question.");
    $$(".qr-hint").forEach(function (h) { h.textContent = lang === "es" ? "Presiona el código para verlo en pantalla completa" : "Press the code to show it full screen"; });
  }
  $("#langBtn").addEventListener("click", function () { lang = lang === "en" ? "es" : "en"; try { localStorage.setItem("nqc-lang", lang); localStorage.setItem("nqc-admin-lang", lang); } catch (e) {} applyText(); });
  window.addEventListener("storage", function (e) { if (e.key === "nqc-site-content") applyText(); });
  window.addEventListener("load", applyText);

  /* ---------- toast ---------- */
  var tt; function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("on"); }, 2200); }

  /* ---------- Get your own vCard (to Angel, always in English, with a text backup) ---------- */
  var own = "Hi Angel, I really like the vCard you made for Camila Rojas, and I would like you to create one for me as well. Please contact me at your earliest convenience. Thank you!";
  $$("[data-own]").forEach(function (a) { a.href = ANGEL_WA + encodeURIComponent(own); });
  $$("[data-own-sms]").forEach(function (a) { a.href = ANGEL_SMS + encodeURIComponent(own); });

  /* ---------- Save Contact ---------- */
  var vcf = ["BEGIN:VCARD", "VERSION:3.0", "N:Rojas;Camila;;;", "FN:Camila Rojas", "ORG:The Nails Queen", "TITLE:Founder and Nail Educator",
    "TEL;TYPE=CELL,VOICE:+18135310534", "EMAIL;TYPE=INTERNET:thenailsqueen@hotmail.com", "URL:https://thenailsqueen.com",
    "URL;TYPE=card:" + PAGE, "X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/thenailsqueen/",
    "NOTE:Pro products, masterclasses and strategy for nail artists. Magic Manicure, Hybrid Nails Artistry and Modern Nail Strategy.", "END:VCARD"].join("\r\n");
  $$("[data-save]").forEach(function (b) {
    b.addEventListener("click", function () {
      var url = URL.createObjectURL(new Blob([vcf], { type: "text/vcard;charset=utf-8" }));
      var a = document.createElement("a"); a.href = url; a.download = "Camila-Rojas.vcf"; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500); toast(T[lang].saved);
    });
  });

  /* ---------- Share ---------- */
  $("#shareBtn").addEventListener("click", function () {
    var data = { title: "Camila Rojas, The Nails Queen", text: lang === "es" ? "Esta es la tarjeta de Camila Rojas:" : "Here's Camila Rojas's card:", url: PAGE };
    if (navigator.share) { navigator.share(data).catch(function (e) { if (e && e.name !== "AbortError") copy(); }); } else copy();
    function copy() { try { navigator.clipboard.writeText(PAGE).then(function () { toast(T[lang].copied); }, function () { location.href = "sms:?&body=" + encodeURIComponent(data.text + " " + PAGE); }); } catch (e) { location.href = "sms:?&body=" + encodeURIComponent(data.text + " " + PAGE); } }
  });

  /* ---------- gallery: shows once Camila publishes photos from her back office ---------- */
  window.JA_GALLERY = [];
  window.JA_setGallery = function (list) {
    $("#gallerySec").hidden = !list.length;
    $("#galGrid").innerHTML = list.slice(0, 9).map(function (m) { return m.kind === "video" ? '<video src="' + m.src + '" muted playsinline controls preload="metadata"></video>' : '<img src="' + m.src + '" alt="' + esc(m.alt) + '" loading="lazy">'; }).join("");
  };

  /* ---------- booking pop-up (to Camila): calendar, AM/PM times, details ---------- */
  var bk = $("#bk"), lastBtn = null;
  var BT = {
    en: { kicker: "Book Camila Rojas", title: "Request a date", s1: "1. Pick the day", s2: "2. Pick the time", s3: "3. Tell her what you need", fName: "Your name", fCity: "City", fSize: "How many people",
      sms: "Text", close: "Close", prev: "Previous month", next: "Next month", months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      dow: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      types: ["Private class", "Salon training", "Mentorship call", "Collaboration", "Wholesale order", "Event or talk"], sizes: ["Just me", "2 to 5", "6 to 15", "16 or more"],
      pick: "Pick a day and a time to send your request.", at: "at", none: "To be confirmed" },
    es: { kicker: "Reserva con Camila Rojas", title: "Solicita una fecha", s1: "1. Elige el día", s2: "2. Elige la hora", s3: "3. Cuéntale qué necesitas", fName: "Tu nombre", fCity: "Ciudad", fSize: "Cuántas personas",
      sms: "Texto", close: "Cerrar", prev: "Mes anterior", next: "Mes siguiente", months: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
      dow: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"], days: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
      types: ["Clase privada", "Entrenamiento para salón", "Mentoría", "Colaboración", "Pedido al por mayor", "Evento o charla"], sizes: ["Solo yo", "2 a 5", "6 a 15", "16 o más"],
      pick: "Elige un día y una hora para enviar tu solicitud.", at: "a las", none: "Por confirmar" }
  };
  var HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
  function ampm(h) { return (h % 12 || 12) + ":00 " + (h < 12 ? "AM" : "PM"); }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var minDay = new Date(today); minDay.setDate(minDay.getDate() + 1);
  var view, maxView = new Date(today.getFullYear() + 1, today.getMonth(), 1), sel;
  function B() { return BT[lang]; }
  function drawCal() {
    var t = B(), grid = $("#calGrid");
    $("#calMonth").textContent = t.months[view.getMonth()] + " " + view.getFullYear();
    $("#calDow").innerHTML = t.dow.map(function (d) { return "<span>" + d + "</span>"; }).join("");
    grid.innerHTML = "";
    var lead = view.getDay(), dim = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    for (var i = 0; i < lead; i++) grid.appendChild(document.createElement("span"));
    for (var d = 1; d <= dim; d++) {
      var dt = new Date(view.getFullYear(), view.getMonth(), d), b = document.createElement("button");
      b.type = "button"; b.className = "day"; b.textContent = d;
      b.setAttribute("aria-label", t.days[dt.getDay()] + " " + d + " " + t.months[dt.getMonth()]);
      if (dt < minDay) b.disabled = true;
      b.setAttribute("aria-pressed", sel.date && +sel.date === +dt ? "true" : "false");
      (function (dt) { b.addEventListener("click", function () { sel.date = dt; drawCal(); update(); }); })(dt);
      grid.appendChild(b);
    }
    $("#calPrev").disabled = view <= new Date(minDay.getFullYear(), minDay.getMonth(), 1);
    $("#calNext").disabled = view >= maxView;
  }
  $("#calPrev").addEventListener("click", function () { view.setMonth(view.getMonth() - 1); drawCal(); });
  $("#calNext").addEventListener("click", function () { view.setMonth(view.getMonth() + 1); drawCal(); });
  function drawChips() {
    var t = B(), slots = $("#slots"), types = $("#evType"), size = $("#bkSize");
    slots.innerHTML = ""; types.innerHTML = "";
    HOURS.forEach(function (h) {
      var b = document.createElement("button"); b.type = "button"; b.className = "slot"; b.textContent = ampm(h);
      b.setAttribute("aria-pressed", sel.hour === h ? "true" : "false");
      b.addEventListener("click", function () { sel.hour = h; drawChips(); update(); }); slots.appendChild(b);
    });
    t.types.forEach(function (name, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = name;
      b.setAttribute("aria-pressed", sel.type === i ? "true" : "false");
      b.addEventListener("click", function () { sel.type = sel.type === i ? null : i; drawChips(); update(); }); types.appendChild(b);
    });
    var keep = size.selectedIndex;
    size.innerHTML = "<option value=''>-</option>" + t.sizes.map(function (s) { return "<option>" + s + "</option>"; }).join("");
    size.selectedIndex = keep > 0 ? keep : 0;
  }
  function dateText() {
    var t = B(), d = sel.date;
    return lang === "en" ? t.days[d.getDay()] + ", " + t.months[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear()
      : t.days[d.getDay()] + ", " + d.getDate() + " de " + t.months[d.getMonth()] + " de " + d.getFullYear();
  }
  function message() {
    var t = B(), name = $("#bkName").value.trim(), city = $("#bkCity").value.trim(), se = $("#bkSize"), size = se.selectedIndex > 0 ? se.value : "", type = sel.type === null ? "" : t.types[sel.type];
    return lang === "en"
      ? "Hi Camila" + (name ? ", this is " + name : "") + ". I'd like to book a time with you.\nDate: " + dateText() + "\nTime: " + ampm(sel.hour) + "\nWhat I need: " + (type || t.none) + "\nCity: " + (city || t.none) + "\nHow many people: " + (size || t.none)
      : "Hola Camila" + (name ? ", soy " + name : "") + ". Me gustaría reservar un tiempo contigo.\nFecha: " + dateText() + "\nHora: " + ampm(sel.hour) + "\nLo que necesito: " + (type || t.none) + "\nCiudad: " + (city || t.none) + "\nCuántas personas: " + (size || t.none);
  }
  function update() {
    var t = B(), ok = sel.date && sel.hour !== null, wa = $("#bkWa"), sm = $("#bkSms");
    if (!ok) { $("#bkSum").textContent = t.pick; wa.setAttribute("aria-disabled", "true"); sm.setAttribute("aria-disabled", "true"); wa.href = "https://wa.me/18135310534"; sm.href = "sms:+18135310534"; return; }
    $("#bkSum").innerHTML = "<b>" + esc(dateText()) + "</b> " + t.at + " <b>" + ampm(sel.hour) + "</b>";
    var m = message(); wa.href = CAM_WA + encodeURIComponent(m); sm.href = CAM_SMS + encodeURIComponent(m);
    wa.removeAttribute("aria-disabled"); sm.removeAttribute("aria-disabled");
  }
  ["bkName", "bkCity", "bkSize"].forEach(function (id) { $("#" + id).addEventListener("input", update); $("#" + id).addEventListener("change", update); });
  $$("#bkWa,#bkSms").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (a.getAttribute("aria-disabled")) { e.preventDefault(); return; }
      /* a copy lands in Camila's back office inbox, like it will for real */
      var list = store.get("nqc-demo-inbox") || [], t = B();
      list.push({ id: Date.now(), kind: sel.type === 4 ? "quote" : "booking", name: $("#bkName").value.trim() || "Card visitor", phone: "", email: "", city: $("#bkCity").value.trim(),
        lang: lang, service: sel.type === null ? t.none : t.types[sel.type], when: new Date(sel.date.getFullYear(), sel.date.getMonth(), sel.date.getDate(), sel.hour).toISOString(),
        notes: message(), description: message(), timeline: dateText() });
      store.set("nqc-demo-inbox", list.slice(-30));
    });
  });
  function translate() {
    var t = B();
    $$("[data-i18n]", bk).forEach(function (el) { el.textContent = t[el.getAttribute("data-i18n")]; });
    $(".bk-x", bk).setAttribute("aria-label", t.close); $("#calPrev").setAttribute("aria-label", t.prev); $("#calNext").setAttribute("aria-label", t.next);
  }
  function openBk(btn) {
    lastBtn = btn; sel = { date: null, hour: null, type: null };
    view = new Date(minDay.getFullYear(), minDay.getMonth(), 1);
    $("#bkName").value = ""; $("#bkCity").value = "";
    translate(); drawCal(); drawChips(); update();
    bk.hidden = false; document.body.classList.add("bk-open"); $(".bk-x", bk).focus();
  }
  function closeBk() { bk.hidden = true; document.body.classList.remove("bk-open"); if (lastBtn) lastBtn.focus(); }
  $$("[data-hire]").forEach(function (b) { b.addEventListener("click", function () { openBk(b); }); });
  $("[data-bk-close]", bk).addEventListener("click", closeBk);
  bk.addEventListener("click", function (e) { if (e.target === bk) closeBk(); });
  document.addEventListener("keydown", function (e) {
    if (bk.hidden) return;
    if (e.key === "Escape") closeBk();
    if (e.key === "Tab") {
      var f = $$("button:not([disabled]),a:not([aria-disabled]),input,select", bk).filter(function (x) { return x.offsetParent; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* picker height for sticky offsets */
  var ph = function () { document.documentElement.style.setProperty("--picker-h", $("#picker").offsetHeight + "px"); };
  if (window.ResizeObserver) new ResizeObserver(ph).observe($("#picker")); ph();

  applyLook(); applyText();
})();
