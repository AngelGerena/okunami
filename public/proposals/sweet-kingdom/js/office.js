/* Sweet Kingdom: Yazmin's back office. (c) Finesse Media LLC. All rights reserved.
   Proposal stage: everything saves in this browser (like the JA Paint Pro demo).
   The live card moves this to the OKUNAMI back office server with real sign-in. */
(function () {
  "use strict";
  var SK = window.SK, C = window.SKCARD;
  if (!SK || !C) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function ampm(h) { h = +h; return (h % 12 || 12) + ":00 " + (h < 12 ? "AM" : "PM"); }

  var TX = {
    es: {
      hold: "Sigue presionando", title: "Acceso de la dueña", enter: "Escribe tu PIN", wrong: "Ese PIN no coincide. Intenta otra vez.",
      locked: "Muchos intentos. Espera {s} segundos.", cancel: "Cancelar", del: "Borrar", who: "¿Quién entra?", owner: "Yazmin, dueña",
      office: "Tu oficina", close: "Cerrar", tips: "Consejos", tipsOn: "Mostrar consejos",
      tabs: { home: "Inicio", orders: "Pedidos", card: "Tarjeta", menu: "Menú", gallery: "Galería", events: "Especiales y eventos", settings: "Ajustes" },
      d7: "Últimos 7 días", d30: "Últimos 30 días", views: "Visitas", saves: "Contactos guardados", opens: "Pedidos abiertos", sends: "Pedidos enviados", wa: "Toques de WhatsApp",
      check: "Para dejar tu tarjeta lista", c1: "Añade tu número de teléfono en Ajustes", c2: "Revisa los precios del menú", c3: "Añade tu próximo pop-up en Eventos", c4: "Comparte tu tarjeta en Instagram",
      noOrders: "Todavía no hay pedidos. Cuando alguien envíe un pedido desde tu tarjeta, aparece aquí.", via: "Por", remove: "Quitar",
      es: "Español", en: "Inglés", save: "Guardar cambios", discard: "Descartar", saved: "Guardado. Tu tarjeta ya cambió.", discarded: "Cambios descartados.",
      unsaved: "Tienes cambios sin guardar.", versions: "Versiones guardadas", restore: "Restaurar", noVersions: "Todavía no hay versiones.",
      reset: "Volver a la tarjeta original", resetType: "Escribe BORRAR para confirmar", resetBtn: "Restablecer todo", resetDone: "Tu tarjeta volvió al original.",
      name: "Nombre", price: "Precio", cat: "Categoría", visible: "Visible", add: "Añadir postre", note: "Nota", up: "Subir", down: "Bajar",
      live: "En la tarjeta", hidden: "Oculto", upload: "Subir foto", caption: "Descripción", trash: "Quitar", uploadErr: "No se pudo subir esa foto. Prueba con otra.",
      specials: "Especiales", specialsNote: "Se esconden solos después de la fecha final.", addSpecial: "Añadir especial", ends: "Termina",
      events: "Próximos pop-ups y eventos", eventsNote: "Los eventos pasados se esconden solos.", addEvent: "Añadir evento", date: "Fecha", place: "Lugar", time: "Horario",
      phone: "Teléfono / WhatsApp", phoneNote: "Solo números, con el 1 al principio. Ejemplo: 13865551234", ig: "Usuario de Instagram", channels: "Cómo te llegan los pedidos",
      chWa: "WhatsApp", chSms: "Mensaje de texto", chIg: "Instagram (copia el pedido y abre el chat)", hours: "Horas para recoger", from: "Desde", to: "Hasta",
      pin: "Cambiar PIN", pinNew: "PIN nuevo (4 números)", pinDone: "PIN cambiado.", pinBad: "Usa 4 números.", signout: "Salir",
      tipHome: "Aquí ves cuántas personas visitan tu tarjeta y cuántos pedidos te llegan.", tipOrders: "Cada pedido enviado desde tu tarjeta queda guardado aquí.",
      tipCard: "Cambia cualquier texto de tu tarjeta en español e inglés. Nada cambia hasta que presiones Guardar.", tipMenu: "Cambia nombres, precios y categorías. Desmarca Visible para esconder un postre sin borrarlo.",
      tipGallery: "Sube fotos nuevas, escóndelas o cámbialas de orden.", tipEvents: "Añade especiales con fecha final y tus próximos pop-ups.", tipSettings: "Tu número, cómo te llegan los pedidos y tus horas."
    },
    en: {
      hold: "Keep holding", title: "Owner access", enter: "Enter your PIN", wrong: "That PIN didn't match. Try again.",
      locked: "Too many tries. Wait {s} seconds.", cancel: "Cancel", del: "Delete", who: "Who's signing in?", owner: "Yazmin, owner",
      office: "Your office", close: "Close", tips: "Tips", tipsOn: "Show tips",
      tabs: { home: "Home", orders: "Orders", card: "Card", menu: "Menu", gallery: "Gallery", events: "Specials and events", settings: "Settings" },
      d7: "Last 7 days", d30: "Last 30 days", views: "Views", saves: "Contacts saved", opens: "Orders started", sends: "Orders sent", wa: "WhatsApp presses",
      check: "To get your card ready", c1: "Add your phone number in Settings", c2: "Review your menu prices", c3: "Add your next pop-up in Events", c4: "Share your card on Instagram",
      noOrders: "No orders yet. When someone sends an order from your card, it shows up here.", via: "By", remove: "Remove",
      es: "Spanish", en: "English", save: "Save changes", discard: "Discard", saved: "Saved. Your card is updated.", discarded: "Changes discarded.",
      unsaved: "You have unsaved changes.", versions: "Saved versions", restore: "Restore", noVersions: "No versions yet.",
      reset: "Back to the original card", resetType: "Type RESET to confirm", resetBtn: "Reset everything", resetDone: "Your card is back to the original.",
      name: "Name", price: "Price", cat: "Category", visible: "Visible", add: "Add a treat", note: "Note", up: "Move up", down: "Move down",
      live: "On the card", hidden: "Hidden", upload: "Upload photo", caption: "Caption", trash: "Remove", uploadErr: "Couldn't upload that photo. Try another one.",
      specials: "Specials", specialsNote: "They hide themselves after the end date.", addSpecial: "Add a special", ends: "Ends",
      events: "Upcoming pop-ups and events", eventsNote: "Past events hide themselves.", addEvent: "Add an event", date: "Date", place: "Place", time: "Hours",
      phone: "Phone / WhatsApp", phoneNote: "Numbers only, starting with 1. Example: 13865551234", ig: "Instagram username", channels: "How orders reach you",
      chWa: "WhatsApp", chSms: "Text message", chIg: "Instagram (copies the order and opens the chat)", hours: "Pickup hours", from: "From", to: "To",
      pin: "Change PIN", pinNew: "New PIN (4 numbers)", pinDone: "PIN changed.", pinBad: "Use 4 numbers.", signout: "Sign out",
      tipHome: "See how many people visit your card and how many orders come in.", tipOrders: "Every order sent from your card is saved here.",
      tipCard: "Change any text on your card in Spanish and English. Nothing changes until you press Save.", tipMenu: "Change names, prices and categories. Uncheck Visible to hide a treat without deleting it.",
      tipGallery: "Upload new photos, hide them or change their order.", tipEvents: "Add specials with an end date and your next pop-ups.", tipSettings: "Your number, how orders reach you and your hours."
    }
  };
  var lang = C.lang();
  function x(k) { return TX[lang][k]; }
  C.onLang.push(function (l) { lang = l; if (!$("#skOffice").hidden) render(); if (!$("#skPin").hidden) pinText(); });

  /* ---------- DOM ---------- */
  document.body.insertAdjacentHTML("beforeend",
    '<div class="ofp" id="skPin" role="dialog" aria-modal="true" aria-labelledby="pinT" hidden><div class="ofp-card">' +
    '<svg class="ofp-lock" width="34" height="34"><use href="#i-lock"/></svg><h3 id="pinT"></h3><p id="pinMsg"></p>' +
    '<div class="ofp-dots" id="pinDots"><i></i><i></i><i></i><i></i></div><div class="ofp-pad" id="pinPad"></div>' +
    '<button type="button" class="ofp-cancel" id="pinCancel"></button></div></div>' +
    '<div class="ofp" id="skWho" role="dialog" aria-modal="true" hidden><div class="ofp-card"><h3 id="whoT"></h3>' +
    '<button type="button" class="of-who" id="whoYaz"><img src="images/icon-192.png" alt="" width="44" height="44"><span></span></button>' +
    '<button type="button" class="ofp-cancel" id="whoCancel"></button></div></div>' +
    '<div class="of" id="skOffice" role="dialog" aria-modal="true" aria-labelledby="ofT" hidden><div class="of-top"><div class="of-id"><img src="images/icon-192.png" alt="" width="36" height="36"><h3 id="ofT"></h3></div>' +
    '<div class="of-top-r"><label class="of-tipsw"><input type="checkbox" id="ofTips"><span id="ofTipsL"></span></label><button type="button" class="of-x" id="ofClose"><svg width="20" height="20"><use href="#i-x"/></svg><span></span></button></div></div>' +
    '<nav class="of-tabs" id="ofTabs" role="tablist"></nav><div class="of-body" id="ofBody"></div>' +
    '<div class="of-bar" id="ofBar" hidden><span id="ofBarMsg"></span><button type="button" class="of-b ghost" id="ofDiscard"></button><button type="button" class="of-b" id="ofSave"></button></div>' +
    '<div class="of-toast" id="ofToast" role="status" aria-live="polite"></div></div>');

  /* ---------- Hold the logo 5 seconds ---------- */
  var logo = $("#logoBtn"), hT = null, rT = null;
  function hStart(e) { if (e.button > 0) return; hEnd(); rT = setTimeout(function () { logo.classList.add("holding"); }, 900); hT = setTimeout(function () { hEnd(); openPin(); }, 5000); }
  function hEnd() { clearTimeout(hT); clearTimeout(rT); logo.classList.remove("holding"); }
  logo.addEventListener("pointerdown", hStart);
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { logo.addEventListener(ev, hEnd); });
  logo.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  $$("[data-office-open]").forEach(function (b) { b.addEventListener("click", openPin); });

  /* ---------- PIN ---------- */
  var entry = "", tries = store.get("sk-pin-tries", 0), lockUntil = store.get("sk-pin-lock", 0), lockTimer = null, lastF = null;
  function pinCode() { return store.get("sk-pin", SK.officePin); }
  function pinText() {
    $("#pinT").textContent = x("title"); $("#pinCancel").textContent = x("cancel");
    var left = Math.ceil((lockUntil - Date.now()) / 1000);
    $("#pinMsg").textContent = left > 0 ? x("locked").replace("{s}", left) : x("enter");
    $("#pinPad").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "del"].map(function (k) {
      if (k === "") return "<span></span>";
      return '<button type="button" data-k="' + k + '"' + (left > 0 ? " disabled" : "") + ">" + (k === "del" ? esc(x("del")) : k) + "</button>";
    }).join("");
    $$("#pinDots i").forEach(function (d, i) { d.classList.toggle("on", i < entry.length); });
  }
  function openPin() {
    lastF = document.activeElement; entry = ""; $("#skPin").hidden = false; document.body.classList.add("locked"); pinText();
    clearInterval(lockTimer); lockTimer = setInterval(function () { if (lockUntil && Date.now() < lockUntil + 1000) pinText(); }, 1000);
    setTimeout(function () { var b = $("#pinPad button:not([disabled])") || $("#pinCancel"); b.focus(); }, 30);
  }
  function closePin() { $("#skPin").hidden = true; clearInterval(lockTimer); document.body.classList.remove("locked"); if (lastF && lastF.focus) lastF.focus(); }
  $("#pinCancel").addEventListener("click", closePin);
  $("#pinPad").addEventListener("click", function (e) {
    var b = e.target.closest("[data-k]"); if (!b || b.disabled) return; var k = b.dataset.k;
    if (k === "del") entry = entry.slice(0, -1); else if (entry.length < 4) entry += k;
    pinText();
    if (entry.length === 4) setTimeout(checkPin, 120);
  });
  function checkPin() {
    if (entry === pinCode()) { tries = 0; store.set("sk-pin-tries", 0); $("#skPin").hidden = true; clearInterval(lockTimer); openWho(); return; }
    tries++; entry = ""; store.set("sk-pin-tries", tries);
    if (tries >= 5) { lockUntil = Date.now() + 60000; store.set("sk-pin-lock", lockUntil); tries = 0; store.set("sk-pin-tries", 0); pinText(); return; }
    pinText(); $("#pinMsg").textContent = x("wrong"); $("#pinDots").classList.add("shake"); setTimeout(function () { $("#pinDots").classList.remove("shake"); }, 400);
  }
  document.addEventListener("keydown", function (e) {
    if (!$("#skPin").hidden) { if (e.key === "Escape") closePin(); else if (/^\d$/.test(e.key) && Date.now() > lockUntil && entry.length < 4) { entry += e.key; pinText(); if (entry.length === 4) setTimeout(checkPin, 120); } else if (e.key === "Backspace") { entry = entry.slice(0, -1); pinText(); } }
    else if (!$("#skWho").hidden && e.key === "Escape") closeWho();
    else if (!$("#skOffice").hidden && e.key === "Escape") tryClose();
  });
  function openWho() { $("#whoT").textContent = x("who"); $("#whoYaz span").textContent = x("owner"); $("#whoCancel").textContent = x("cancel"); $("#skWho").hidden = false; $("#whoYaz").focus(); }
  function closeWho() { $("#skWho").hidden = true; document.body.classList.remove("locked"); if (lastF && lastF.focus) lastF.focus(); }
  $("#whoCancel").addEventListener("click", closeWho);
  $("#whoYaz").addEventListener("click", function () { $("#skWho").hidden = true; openOffice(); });

  /* ---------- Office ---------- */
  var tab = "home", draft = null, dirty = false;
  function openOffice() { draft = clone(C.data()); dirty = false; $("#skOffice").hidden = false; document.body.classList.add("locked"); render(); $("#ofClose").focus(); }
  function tryClose() { if (dirty && !confirm(x("unsaved"))) return; $("#skOffice").hidden = true; document.body.classList.remove("locked"); dirty = false; if (lastF && lastF.focus) lastF.focus(); }
  $("#ofClose").addEventListener("click", tryClose);
  $("#ofTips").addEventListener("change", function () { store.set("sk-tips", this.checked); render(); });
  function mark() { dirty = true; $("#ofBar").hidden = false; }
  function otoast(m) { var t = $("#ofToast"); t.textContent = m; t.classList.add("on"); clearTimeout(otoast.t); otoast.t = setTimeout(function () { t.classList.remove("on"); }, 2600); }
  $("#ofSave").addEventListener("click", function () {
    var v = store.get("sk-versions", []); v.unshift({ at: new Date().toISOString(), data: clone(C.data()) }); store.set("sk-versions", v.slice(0, 15));
    C.save(clone(draft)); dirty = false; $("#ofBar").hidden = true; otoast(x("saved")); render();
  });
  $("#ofDiscard").addEventListener("click", function () { draft = clone(C.data()); dirty = false; $("#ofBar").hidden = true; otoast(x("discarded")); render(); });

  function render() {
    $("#ofT").textContent = x("office"); $("#ofClose span").textContent = x("close"); $("#ofTipsL").textContent = x("tipsOn");
    $("#ofTips").checked = store.get("sk-tips", true); $("#ofSave").textContent = x("save"); $("#ofDiscard").textContent = x("discard"); $("#ofBarMsg").textContent = x("unsaved");
    var tabs = x("tabs");
    $("#ofTabs").innerHTML = Object.keys(tabs).map(function (k) { return '<button type="button" role="tab" data-tab="' + k + '" aria-selected="' + (k === tab) + '">' + esc(tabs[k]) + "</button>"; }).join("");
    var tipKey = { home: "tipHome", orders: "tipOrders", card: "tipCard", menu: "tipMenu", gallery: "tipGallery", events: "tipEvents", settings: "tipSettings" }[tab];
    var tip = store.get("sk-tips", true) ? '<p class="of-tip">' + esc(x(tipKey)) + "</p>" : "";
    $("#ofBody").innerHTML = tip + VIEWS[tab]();
    $("#ofBar").hidden = !dirty;
  }
  $("#ofTabs").addEventListener("click", function (e) { var b = e.target.closest("[data-tab]"); if (!b) return; tab = b.dataset.tab; render(); $("#ofBody").scrollTop = 0; });

  function sumStat(ev, days) {
    var s = store.get("sk-stats", {})[ev] || {}, n = 0, now = Date.now();
    Object.keys(s).forEach(function (d) { if (now - new Date(d + "T12:00:00").getTime() <= days * 864e5) n += s[d]; }); return n;
  }
  function field(label, html) { return '<label class="of-f"><span>' + esc(label) + "</span>" + html + "</label>"; }
  function inp(path, val, attrs) { return '<input data-path="' + path + '" value="' + esc(val) + '"' + (attrs || "") + ">"; }

  var VIEWS = {
    home: function () {
      var rng = store.get("sk-range", 7), st = [["view", "views"], ["save", "saves"], ["order_open", "opens"], ["order_send", "sends"], ["whatsapp", "wa"]];
      var hasPhone = !!(draft.settings.phone) || !SK.phonePending;
      var checks = [[hasPhone, "c1"], [false, "c2"], [draft.events.length > 0, "c3"], [false, "c4"]];
      return '<div class="of-seg"><button type="button" data-range="7" aria-pressed="' + (rng === 7) + '">' + esc(x("d7")) + '</button><button type="button" data-range="30" aria-pressed="' + (rng === 30) + '">' + esc(x("d30")) + "</button></div>" +
        '<div class="of-stats">' + st.map(function (s) { return '<div class="of-stat"><b>' + sumStat(s[0], rng) + "</b><span>" + esc(x(s[1])) + "</span></div>"; }).join("") + "</div>" +
        '<h4>' + esc(x("check")) + '</h4><ul class="of-check">' + checks.map(function (c) { return '<li class="' + (c[0] ? "ok" : "") + '"><i></i>' + esc(x(c[1])) + "</li>"; }).join("") + "</ul>";
    },
    orders: function () {
      var r = store.get("sk-requests", []);
      if (!r.length) return '<p class="of-empty">' + esc(x("noOrders")) + "</p>";
      return '<ul class="of-orders">' + r.map(function (o, i) {
        var d = new Date(o.at);
        return '<li><div class="of-oh"><strong>' + esc(o.name || "-") + "</strong><span>" + esc(x("via")) + " " + esc(o.via) + " · " + d.toLocaleDateString(lang === "es" ? "es-US" : "en-US") + " " + d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) +
          '</span></div><pre>' + esc(o.msg) + '</pre><button type="button" class="of-b ghost sm" data-delorder="' + i + '">' + esc(x("remove")) + "</button></li>";
      }).join("") + "</ul>";
    },
    card: function () {
      var dft = C.defaults(), keys = Object.keys(dft.editEs);
      var rows = keys.map(function (k) {
        var o = draft.edits[k] || {};
        return '<div class="of-row"><p class="of-key">' + esc(dft.editEs[k].slice(0, 46)) + '</p><div class="of-2">' +
          field(x("es"), '<textarea data-edit-k="' + k + '" data-edit-l="es" rows="2">' + esc(o.es || dft.editEs[k]) + "</textarea>") +
          field(x("en"), '<textarea data-edit-k="' + k + '" data-edit-l="en" rows="2">' + esc(o.en || dft.editEn[k] || "") + "</textarea>") + "</div></div>";
      }).join("");
      var v = store.get("sk-versions", []);
      var vers = v.length ? '<ul class="of-vers">' + v.map(function (it, i) { var d = new Date(it.at); return "<li><span>" + d.toLocaleDateString(lang === "es" ? "es-US" : "en-US") + " " + d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) + '</span><button type="button" class="of-b ghost sm" data-restore="' + i + '">' + esc(x("restore")) + "</button></li>"; }).join("") + "</ul>" : '<p class="of-empty">' + esc(x("noVersions")) + "</p>";
      return rows + "<h4>" + esc(x("versions")) + "</h4>" + vers + "<h4>" + esc(x("reset")) + '</h4><div class="of-reset">' + field(x("resetType"), '<input id="ofResetIn" autocomplete="off">') + '<button type="button" class="of-b danger" id="ofReset">' + esc(x("resetBtn")) + "</button></div>";
    },
    menu: function () {
      var cats = C.defaults().cats;
      return '<div class="of-list">' + draft.menu.map(function (m, i) {
        return '<div class="of-card"><div class="of-2">' + field(x("name") + " (" + x("es") + ")", inp("menu." + i + ".es", m.es)) + field(x("name") + " (" + x("en") + ")", inp("menu." + i + ".en", m.en)) + "</div>" +
          '<div class="of-3">' + field(x("price"), inp("menu." + i + ".price", m.price, ' placeholder="$0"')) +
          field(x("cat"), '<select data-path="menu.' + i + '.cat">' + cats.map(function (c) { return '<option value="' + c.id + '"' + (c.id === m.cat ? " selected" : "") + ">" + esc(c[lang]) + "</option>"; }).join("") + "</select>") +
          '<label class="of-chk"><input type="checkbox" data-path="menu.' + i + '.on"' + (m.on !== false ? " checked" : "") + "><span>" + esc(x("visible")) + "</span></label></div>" +
          '<div class="of-acts"><button type="button" class="of-b ghost sm" data-move="menu.' + i + '.-1">' + esc(x("up")) + '</button><button type="button" class="of-b ghost sm" data-move="menu.' + i + '.1">' + esc(x("down")) + '</button><button type="button" class="of-b ghost sm" data-del="menu.' + i + '">' + esc(x("trash")) + "</button></div></div>";
      }).join("") + '</div><button type="button" class="of-b" id="ofAddMenu">' + esc(x("add")) + "</button>";
    },
    gallery: function () {
      return '<label class="of-b up"><input type="file" accept="image/*" id="ofUp" hidden>' + esc(x("upload")) + '</label><div class="of-list">' + draft.gallery.map(function (g, i) {
        return '<div class="of-card of-g"><img src="' + esc(g.type === "video" ? g.poster : g.src) + '" alt=""><div class="of-g-r">' +
          field(x("caption") + " (" + x("es") + ")", inp("gallery." + i + ".es", g.es)) + field(x("caption") + " (" + x("en") + ")", inp("gallery." + i + ".en", g.en)) +
          '<label class="of-chk"><input type="checkbox" data-path="gallery.' + i + '.on"' + (g.on !== false ? " checked" : "") + "><span>" + esc(x("live")) + "</span></label>" +
          '<div class="of-acts"><button type="button" class="of-b ghost sm" data-move="gallery.' + i + '.-1">' + esc(x("up")) + '</button><button type="button" class="of-b ghost sm" data-move="gallery.' + i + '.1">' + esc(x("down")) + '</button><button type="button" class="of-b ghost sm" data-del="gallery.' + i + '">' + esc(x("trash")) + "</button></div></div></div>";
      }).join("") + "</div>";
    },
    events: function () {
      return "<h4>" + esc(x("specials")) + '</h4><p class="of-sm">' + esc(x("specialsNote")) + '</p><div class="of-list">' + draft.specials.map(function (s, i) {
        return '<div class="of-card"><div class="of-2">' + field(x("es"), inp("specials." + i + ".es", s.es)) + field(x("en"), inp("specials." + i + ".en", s.en)) + "</div>" +
          '<div class="of-3">' + field(x("ends"), inp("specials." + i + ".ends", s.ends, ' type="date"')) + '<span></span><button type="button" class="of-b ghost sm" data-del="specials.' + i + '">' + esc(x("trash")) + "</button></div></div>";
      }).join("") + '</div><button type="button" class="of-b" id="ofAddSp">' + esc(x("addSpecial")) + "</button>" +
        "<h4>" + esc(x("events")) + '</h4><p class="of-sm">' + esc(x("eventsNote")) + '</p><div class="of-list">' + draft.events.map(function (e, i) {
          return '<div class="of-card"><div class="of-2">' + field(x("name") + " (" + x("es") + ")", inp("events." + i + ".es", e.es)) + field(x("name") + " (" + x("en") + ")", inp("events." + i + ".en", e.en)) + "</div>" +
            '<div class="of-3">' + field(x("date"), inp("events." + i + ".date", e.date, ' type="date"')) + field(x("place"), inp("events." + i + ".place", e.place)) + field(x("time"), inp("events." + i + ".time", e.time, ' placeholder="10:00 AM - 2:00 PM"')) + "</div>" +
            '<div class="of-acts"><button type="button" class="of-b ghost sm" data-del="events.' + i + '">' + esc(x("trash")) + "</button></div></div>";
        }).join("") + '</div><button type="button" class="of-b" id="ofAddEv">' + esc(x("addEvent")) + "</button>";
    },
    settings: function () {
      var s = draft.settings, ch = s.channels || SK.orderChannels, a = s.start != null ? +s.start : SK.hours.start, b = s.end != null ? +s.end : SK.hours.end;
      var opts = function (sel) { var h = ""; for (var i = 6; i <= 22; i++) h += '<option value="' + i + '"' + (i === sel ? " selected" : "") + ">" + ampm(i) + "</option>"; return h; };
      return '<div class="of-card">' + field(x("phone"), inp("settings.phone", s.phone || "", ' inputmode="numeric" placeholder="13865551234"')) + '<p class="of-sm">' + esc(x("phoneNote")) + "</p>" +
        field(x("ig"), inp("settings.ig", s.ig || SK.igHandle)) + "</div>" +
        '<div class="of-card"><h4>' + esc(x("channels")) + "</h4>" + [["whatsapp", "chWa"], ["sms", "chSms"], ["instagram", "chIg"]].map(function (c) {
          return '<label class="of-chk"><input type="checkbox" data-ch="' + c[0] + '"' + (ch.indexOf(c[0]) > -1 ? " checked" : "") + "><span>" + esc(x(c[1])) + "</span></label>";
        }).join("") + "</div>" +
        '<div class="of-card"><h4>' + esc(x("hours")) + '</h4><div class="of-2">' + field(x("from"), '<select data-path="settings.start">' + opts(a) + "</select>") + field(x("to"), '<select data-path="settings.end">' + opts(b) + "</select>") + "</div></div>" +
        '<div class="of-card"><h4>' + esc(x("pin")) + '</h4><div class="of-reset">' + field(x("pinNew"), '<input id="ofPinNew" inputmode="numeric" maxlength="4" autocomplete="off">') + '<button type="button" class="of-b" id="ofPinSave">' + esc(x("pin")) + "</button></div></div>" +
        '<button type="button" class="of-b ghost" id="ofOut">' + esc(x("signout")) + "</button>";
    }
  };

  function setPath(path, val) {
    var p = path.split("."), o = draft;
    for (var i = 0; i < p.length - 1; i++) o = o[p[i]];
    o[p[p.length - 1]] = val;
  }
  var body = $("#ofBody");
  body.addEventListener("input", function (e) {
    var el = e.target;
    if (el.dataset.path) { setPath(el.dataset.path, el.type === "checkbox" ? el.checked : el.value); mark(); }
    else if (el.dataset.editK) { var k = el.dataset.editK; draft.edits[k] = draft.edits[k] || {}; draft.edits[k][el.dataset.editL] = el.value; mark(); }
  });
  body.addEventListener("change", function (e) {
    var el = e.target;
    if (el.dataset.path) { setPath(el.dataset.path, el.type === "checkbox" ? el.checked : el.value); mark(); }
    if (el.dataset.ch) {
      var ch = (draft.settings.channels || SK.orderChannels).slice(), i = ch.indexOf(el.dataset.ch);
      if (el.checked && i < 0) ch.push(el.dataset.ch); if (!el.checked && i > -1) ch.splice(i, 1);
      if (!ch.length) { el.checked = true; return; }
      draft.settings.channels = ch; mark();
    }
    if (el.id === "ofUp" && el.files && el.files[0]) upload(el.files[0]);
  });
  body.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.range) { store.set("sk-range", +b.dataset.range); render(); }
    else if (b.dataset.delorder) { var r = store.get("sk-requests", []); r.splice(+b.dataset.delorder, 1); store.set("sk-requests", r); render(); }
    else if (b.dataset.restore) { var v = store.get("sk-versions", [])[+b.dataset.restore]; if (v) { C.save(clone(v.data)); draft = clone(v.data); dirty = false; otoast(x("saved")); render(); } }
    else if (b.dataset.del) { var p = b.dataset.del.split("."); draft[p[0]].splice(+p[1], 1); mark(); render(); }
    else if (b.dataset.move) { var q = b.dataset.move.split("."), arr = draft[q[0]], i = +q[1], j = i + (+q[2]); if (j >= 0 && j < arr.length) { var t = arr[i]; arr[i] = arr[j]; arr[j] = t; mark(); render(); } }
    else if (b.id === "ofAddMenu") { draft.menu.push({ id: "m" + Date.now(), cat: "postres", es: "", en: "", price: "", on: true }); mark(); render(); }
    else if (b.id === "ofAddSp") { draft.specials.push({ es: "", en: "", ends: "" }); mark(); render(); }
    else if (b.id === "ofAddEv") { draft.events.push({ es: "", en: "", date: "", place: "", time: "" }); mark(); render(); }
    else if (b.id === "ofReset") {
      var want = lang === "es" ? "BORRAR" : "RESET";
      if (($("#ofResetIn").value || "").trim().toUpperCase() !== want) { $("#ofResetIn").focus(); return; }
      var d = C.defaults(); C.save({ menu: clone(d.menu), gallery: clone(d.gallery), events: [], specials: [], edits: {}, settings: {} }); draft = clone(C.data()); dirty = false; otoast(x("resetDone")); render();
    }
    else if (b.id === "ofPinSave") { var pv = ($("#ofPinNew").value || "").trim(); if (!/^\d{4}$/.test(pv)) { otoast(x("pinBad")); return; } store.set("sk-pin", pv); otoast(x("pinDone")); $("#ofPinNew").value = ""; }
    else if (b.id === "ofOut") { dirty = false; tryClose(); }
  });

  function upload(file) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var s = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        var url = c.toDataURL("image/webp", .8); if (url.indexOf("image/webp") < 0) url = c.toDataURL("image/jpeg", .82);
        draft.gallery.unshift({ id: "u" + Date.now(), type: "photo", src: url, es: "", en: "", on: true }); mark(); render();
      };
      img.onerror = function () { otoast(x("uploadErr")); };
      img.src = fr.result;
    };
    fr.onerror = function () { otoast(x("uploadErr")); };
    fr.readAsDataURL(file);
  }
})();
