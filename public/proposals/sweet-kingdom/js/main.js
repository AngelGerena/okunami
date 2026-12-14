/* Sweet Kingdom card. (c) Finesse Media LLC. All rights reserved. */
(function () {
  "use strict";
  var SK = window.SK;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- Data (the back office edits copies of these) ---------- */
  var CATS = [
    { id: "postres", es: "Postres", en: "Desserts" },
    { id: "pastelillos", es: "Pastelillos", en: "Pastries" },
    { id: "bebidas", es: "Bebidas", en: "Drinks" },
    { id: "fiestas", es: "Para fiestas", en: "For parties" }
  ];
  var MENU = [
    { id: "brownie", cat: "postres", es: "Brownie", en: "Brownie", price: "$7", on: true },
    { id: "quesitos", cat: "postres", es: "Quesitos", en: "Quesitos (cream cheese pastry)", price: "$7", on: true },
    { id: "surtidos", cat: "postres", es: "Surtidos", en: "Assorted mix", price: "$7", on: true },
    { id: "tornillos", cat: "postres", es: "Tornillos", en: "Tornillos (pastry twists)", price: "$7", on: true },
    { id: "gelatina", cat: "postres", es: "Gelatina con queso", en: "Gelatin with cheese", price: "$6", on: true },
    { id: "volteado", cat: "postres", es: "Volteado de piña", en: "Pineapple upside-down cake", price: "$7", on: true },
    { id: "donas", cat: "postres", es: "Donas", en: "Donuts", price: "$2", on: true },
    { id: "flancocho", cat: "postres", es: "Flancocho", en: "Flancocho (flan cake)", price: "", on: true },
    { id: "tembleque", cat: "postres", es: "Tembleque", en: "Tembleque (coconut pudding)", price: "", on: true },
    { id: "arroz", cat: "postres", es: "Arroz con dulce", en: "Arroz con dulce (rice pudding)", price: "", on: true },
    { id: "p-nutella", cat: "pastelillos", es: "Pastelillo de Nutella", en: "Nutella pastry", price: "$5", on: true },
    { id: "p-guayaba", cat: "pastelillos", es: "Pastelillo de guayaba y queso", en: "Guava and cheese pastry", price: "$4", on: true },
    { id: "horchata", cat: "bebidas", es: "Horchata de arroz", en: "Rice horchata", price: "$7", on: true },
    { id: "bandeja", cat: "fiestas", es: "Bandeja surtida de 75 piezas", en: "75-piece assorted tray", price: "", on: true,
      noteEs: "Escoge hasta 4 surtidos: tornillos, quesitos, pastelillos de guayaba, rollitos de pan, sandwichitos de mezcla.",
      noteEn: "Pick up to 4: tornillos, quesitos, guava pastries, bread rolls, mini spread sandwiches." },
    { id: "dip", cat: "fiestas", es: "Dip Bola de Fuego", en: "Bola de Fuego dip", price: "", on: true,
      noteEs: "El dip boricua para tus fiestas.", noteEn: "The Puerto Rican party dip." }
  ];
  var GALLERY = [
    { id: "g1", type: "video", src: "videos/bandeja-75.mp4", poster: "videos/bandeja-75.webp", es: "Bandeja surtida de 75 piezas. Pon tu orden.", en: "75-piece assorted tray. Place your order.", ig: "https://instagram.com/p/DgTXvNki9cf", on: true },
    { id: "g2", type: "video", src: "videos/gelatina.mp4", poster: "videos/gelatina.webp", es: "Vasitos de gelatina con queso.", en: "Gelatin cups with cheese.", ig: "https://instagram.com/p/DgJB3JUi8Iw", on: true },
    { id: "g3", type: "photo", src: "images/ig/flancocho.webp", es: "Flancocho hecho a mano.", en: "Handmade flancocho.", ig: "https://instagram.com/p/DgNHqv5x4Xm", on: true },
    { id: "g4", type: "video", src: "videos/agape-popup.mp4", poster: "videos/agape-popup.webp", es: "Pop-up en Iglesia Ágape, Osteen.", en: "Pop-up at Ágape Church, Osteen.", ig: "https://instagram.com/p/DgoHUtmRpkG", on: true },
    { id: "g5", type: "photo", src: "images/ig/tembleque.webp", es: "Tembleque, de los que se acaban rápido.", en: "Tembleque, the kind that sells out fast.", ig: "https://instagram.com/p/DgL6vPakf3m", on: true },
    { id: "g6", type: "video", src: "videos/dip-bola-fuego.mp4", poster: "videos/dip-bola-fuego.webp", es: "Dip Bola de Fuego para tus fiestas.", en: "Bola de Fuego dip for your parties.", ig: "https://instagram.com/p/DgcrHhBRYks", on: true },
    { id: "g7", type: "video", src: "videos/hidden-hen.mp4", poster: "videos/hidden-hen.webp", es: "Nuestra mesa en The Hidden Hen, New Smyrna Beach.", en: "Our table at The Hidden Hen, New Smyrna Beach.", ig: "https://instagram.com/p/Dg52OrbCscK", on: true }
  ];
  var EVENTS = []; // { date:"2027-01-09", es:"...", en:"...", place:"...", time:"10:00 AM - 2:00 PM" }
  var SPECIALS = []; // { es:"...", en:"...", ends:"2026-12-24" }
  var TYPES = [
    { es: "Antojo", en: "Treat" }, { es: "Cumpleaños", en: "Birthday" }, { es: "Fiesta familiar", en: "Family party" },
    { es: "Iglesia", en: "Church" }, { es: "Oficina", en: "Office" }, { es: "Navidad", en: "Christmas" }
  ];

  var LOOKS = {
    l1: { es: "Lunares: el rosado y los lunares blancos de tu mesa, con tu logo en un sello blanco.", en: "Lunares: the pink and white polka dots from your booth, with your logo in a white badge." },
    l2: { es: "Menú Dorado: inspirado en tu menú con marco dorado. Elegante y fácil de leer.", en: "Menú Dorado: inspired by your gold-framed menu. Elegant and easy to read." },
    l3: { es: "Algodón de Azúcar: un cielo de aqua a rosado con paneles como cristal.", en: "Algodón de Azúcar: an aqua-to-pink sky with frosted glass panels." },
    l4: { es: "Vitrina en Vivo: tu bandeja en video arriba y cintas rosadas como tus cajitas.", en: "Vitrina en Vivo: your tray on video up top, with pink ribbons like your boxes." },
    l5: { es: "Reino: lavanda, morado y una corona dorada, con Proverbios 16:3 al frente.", en: "Reino: lavender, plum and a gold crown, with Proverbs 16:3 up front." }
  };
  var LOOK_NAMES = { l1: "Lunares", l2: "Menú Dorado", l3: "Algodón de Azúcar", l4: "Vitrina en Vivo", l5: "Reino" };

  /* English for editable text blocks (Spanish is in the HTML) */
  var EDIT_EN = {
    made: "Made with love",
    title: "Puerto Rican desserts, pastries and dips",
    tagline: "Party trays, weekly treats and sweets from back home, handmade in Deltona.",
    area: "Deltona, FL · Pop-ups across Central Florida",
    verse: "\u201CCommit thy works unto the LORD, and thy thoughts shall be established.\u201D",
    menuTitle: "Our menu", menuSub: "Press any dessert to order it.",
    menuNote: "Prices may change at events. Ask about assorted trays for parties, churches and offices.",
    galTitle: "Fresh from the kitchen", galSub: "Photos and videos from my tables and orders.",
    findTitle: "Where to find us",
    areas: "Pickup in Deltona. Serving Deltona, Orange City, DeBary, DeLand and Sanford.",
    payTitle: "Ways to pay", paySub: "Your order is confirmed with payment."
  };
  var EDIT_ES = {};
  $$("[data-edit]").forEach(function (el) { EDIT_ES[el.getAttribute("data-edit")] = el.textContent; });

  var T = {
    es: {
      "pk.sub": "Escoge tu diseño", "pk.want": "Quiero este:", "pk.text": "Texto",
      "phone.pending": "Vista previa: el número de teléfono se añade pronto.",
      owner: "Con cariño,", "act.order": "Hacer un pedido", "act.save": "Guardar contacto", "act.call": "Llamar", "act.text": "Texto",
      "pay.scan": "Ver código", "soc.title": "Síguenos", "share.title": "Comparte esta tarjeta", "share.qr": "Escanea para guardar Sweet Kingdom",
      "share.btn": "Compartir", "ref.sub": "¿Te gustó esta tarjeta? Angel te hace la tuya.", "ref.sms": "¿Prefieres texto? Envíalo por mensaje de texto",
      "dock.order": "Pedir", "dock.menu": "Menú",
      "fm.hi": "Yazmin, aquí tienes cinco diseños para la tarjeta de Sweet Kingdom. Cada uno funciona completo: menú, pedidos por WhatsApp, pagos, fotos y tu oficina privada. Escoge el que más te guste arriba.",
      "fm.office": "Tu tarjeta trae una oficina privada para cambiar el menú, los precios, las fotos y los eventos tú misma. Mantén presionado el logo 5 segundos, o usa el botón de abajo. PIN de prueba: 1234.",
      "fm.btn": "Abrir tu oficina",
      "o.title": "Haz tu pedido", "o.lead": "Escoge tus postres, el día y la hora. Te confirmo por mensaje.",
      "o.items": "1. ¿Qué te antojas?", "o.day": "2. ¿Para qué día?", "o.time": "3. ¿A qué hora?", "o.details": "4. Detalles",
      "o.name": "Tu nombre", "o.city": "Ciudad", "o.get": "Recogido o entrega", "o.size": "Cantidad de personas",
      "o.notes": "Notas (sabores, alergias, mensaje)", "o.pick": "Escoge un día y una hora para enviar.",
      "o.wa": "Enviar por WhatsApp", "o.sms": "Enviar por texto", "o.ig": "Enviar por Instagram",
      "o.igHint": "Por Instagram: copiamos tu pedido y abrimos el chat. Solo pega y envía.",
      "o.fine": "Nada se cobra aquí. Yazmin confirma tu pedido y el pago por Zelle o Cash App.",
      "p.title": "Paga tu orden", "p.zelle": "Abre tu app del banco, escoge Zelle y escanea el código o usa el email.",
      "p.cash": "Escanea el código con la cámara o busca $weetkingdom en Cash App.", "p.fine": "Tu orden se confirma con el pago. Envía tu nombre en la nota del pago.",
      "s.copy": "Copiar enlace", "lb.ig": "Míralo en Instagram",
      copied: "Copiado", igCopied: "Pedido copiado. Pégalo en el chat de Instagram.", none: "Por confirmar", ask: "Consultar",
      pickup: "Recogido en Deltona", delivery: "Entrega (por confirmar)", sizes: ["1 a 5", "6 a 15", "16 a 30", "31 a 50", "Más de 50"],
      order: "Ordenar", noEvents: "Sigue @sweet_kingdom1 para ver los próximos pop-ups. Me has visto en Iglesia Ágape (Osteen) y en The Hidden Hen Farmer's Market (New Smyrna Beach).",
      months: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
      days: ["D", "L", "M", "M", "J", "V", "S"], wdays: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
      msgHi: "Hola Yazmin, quiero hacer un pedido de Sweet Kingdom.", msgItems: "Pedido", msgDay: "Día", msgTime: "Hora",
      msgType: "Ocasión", msgName: "Nombre", msgCity: "Ciudad", msgGet: "Recogido o entrega", msgSize: "Personas", msgNotes: "Notas",
      wantMsg: "Hola Angel, soy Yazmin de Sweet Kingdom. Me gusta el diseño \"{look}\" para mi tarjeta.",
      shareMsg: "Mira la tarjeta de Sweet Kingdom, postres hechos con amor: ", vcfNote: "Postres, pastry y dips puertorriqueños. Deltona, FL.",
      prevMonth: "Mes anterior", nextMonth: "Mes siguiente", close: "Cerrar", special: "Especial"
    },
    en: {
      "pk.sub": "Pick your design", "pk.want": "I want this one:", "pk.text": "Text",
      "phone.pending": "Preview: the phone number is coming soon.",
      owner: "With love,", "act.order": "Place an order", "act.save": "Save contact", "act.call": "Call", "act.text": "Text",
      "pay.scan": "See code", "soc.title": "Follow us", "share.title": "Share this card", "share.qr": "Scan to save Sweet Kingdom",
      "share.btn": "Share", "ref.sub": "Like this card? Angel can make yours.", "ref.sms": "Prefer a text? Send it by text message",
      "dock.order": "Order", "dock.menu": "Menu",
      "fm.hi": "Yazmin, here are five designs for the Sweet Kingdom card. Each one works fully: menu, WhatsApp orders, payments, photos and your private office. Pick the one you like best up top.",
      "fm.office": "Your card comes with a private office where you change the menu, prices, photos and events yourself. Press and hold the logo for 5 seconds, or use the button below. Demo PIN: 1234.",
      "fm.btn": "Open your office",
      "o.title": "Place your order", "o.lead": "Pick your treats, the day and the time. I'll confirm by message.",
      "o.items": "1. What are you craving?", "o.day": "2. For what day?", "o.time": "3. What time?", "o.details": "4. Details",
      "o.name": "Your name", "o.city": "City", "o.get": "Pickup or delivery", "o.size": "Number of people",
      "o.notes": "Notes (flavors, allergies, message)", "o.pick": "Pick a day and a time to send.",
      "o.wa": "Send by WhatsApp", "o.sms": "Send by text", "o.ig": "Send by Instagram",
      "o.igHint": "By Instagram: we copy your order and open the chat. Just paste and send.",
      "o.fine": "Nothing is charged here. Yazmin confirms your order and payment by Zelle or Cash App.",
      "p.title": "Pay for your order", "p.zelle": "Open your bank app, choose Zelle and scan the code or use the email.",
      "p.cash": "Scan the code with your camera or search $weetkingdom in Cash App.", "p.fine": "Your order is confirmed with payment. Add your name in the payment note.",
      "s.copy": "Copy link", "lb.ig": "See it on Instagram",
      copied: "Copied", igCopied: "Order copied. Paste it in the Instagram chat.", none: "To be confirmed", ask: "Ask",
      pickup: "Pickup in Deltona", delivery: "Delivery (to be confirmed)", sizes: ["1 to 5", "6 to 15", "16 to 30", "31 to 50", "Over 50"],
      order: "Order", noEvents: "Follow @sweet_kingdom1 for upcoming pop-ups. You've seen us at Ágape Church (Osteen) and The Hidden Hen Farmer's Market (New Smyrna Beach).",
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      days: ["S", "M", "T", "W", "T", "F", "S"], wdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      msgHi: "Hi Yazmin, I'd like to place a Sweet Kingdom order.", msgItems: "Order", msgDay: "Day", msgTime: "Time",
      msgType: "Occasion", msgName: "Name", msgCity: "City", msgGet: "Pickup or delivery", msgSize: "People", msgNotes: "Notes",
      wantMsg: "Hola Angel, soy Yazmin de Sweet Kingdom. Me gusta el diseño \"{look}\" para mi tarjeta.",
      shareMsg: "Check out the Sweet Kingdom card, desserts made with love: ", vcfNote: "Puerto Rican desserts, pastries and dips. Deltona, FL.",
      prevMonth: "Previous month", nextMonth: "Next month", close: "Close", special: "Special"
    }
  };

  /* ---------- State, with back office overrides ---------- */
  var lang = store.get("sk-lang", "es");
  var look = store.get("sk-look", "l1");
  var data = store.get("sk-data", null);
  function D() {
    return {
      menu: (data && data.menu) || MENU, gallery: (data && data.gallery) || GALLERY,
      events: (data && data.events) || EVENTS, specials: (data && data.specials) || SPECIALS,
      edits: (data && data.edits) || {}, settings: (data && data.settings) || {}
    };
  }
  function phone() { var s = D().settings; return (s.phone || SK.phone || "").replace(/\D/g, ""); }
  function channels() { var s = D().settings; return s.channels || SK.orderChannels; }
  function t(k) { return (T[lang] && T[lang][k] != null) ? T[lang][k] : (T.es[k] != null ? T.es[k] : k); }
  function L(o, base) { base = base || ""; return o[base + (lang === "en" ? "en" : "es")] || o[base + "es"] || ""; }
  function enc(s) { return encodeURIComponent(s); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmtTime(h) { var ap = h < 12 ? "AM" : "PM"; var hh = h % 12 || 12; return hh + ":00 " + ap; }

  window.SKCARD = {
    defaults: function () { return { menu: MENU, gallery: GALLERY, events: EVENTS, specials: SPECIALS, cats: CATS, editEs: EDIT_ES, editEn: EDIT_EN }; },
    data: function () { return D(); },
    save: function (d) { data = d; store.set("sk-data", d); renderAll(); },
    lang: function () { return lang; },
    onLang: [],
    track: track
  };

  /* ---------- Simple local stats (proposal stage) ---------- */
  function track(ev) {
    var s = store.get("sk-stats", {}); var day = new Date().toISOString().slice(0, 10);
    s[ev] = s[ev] || {}; s[ev][day] = (s[ev][day] || 0) + 1; store.set("sk-stats", s);
  }

  /* ---------- Rendering ---------- */
  function applyText() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { var v = t(el.getAttribute("data-i18n")); if (typeof v === "string") el.textContent = v; });
    var ed = D().edits;
    $$("[data-edit]").forEach(function (el) {
      var k = el.getAttribute("data-edit"), o = ed[k];
      el.textContent = (o && o[lang]) || (lang === "en" ? (EDIT_EN[k] || EDIT_ES[k]) : EDIT_ES[k]);
    });
    $("[data-lang-toggle] span").textContent = lang === "es" ? "EN" : "ES";
    var qf = $(".qr-full p"); if (qf) qf.firstChild.textContent = t("share.qr");
    $$(".qr-hint").forEach(function (h) { h.textContent = lang === "es" ? "Presiona el código para verlo en grande" : "Press the code to show it full screen"; });
    $("#phoneBanner").hidden = !(SK.phonePending && !D().settings.phone);
  }

  function renderLinks() {
    var p = phone(), hi = lang === "es" ? "Hola Yazmin, vi tu tarjeta de Sweet Kingdom." : "Hi Yazmin, I saw your Sweet Kingdom card.";
    $("#qCall").href = "tel:+" + p;
    $("#qText").href = "sms:+" + p + "?&body=" + enc(hi);
    $("#qWa").href = $("#dkWa").href = "https://wa.me/" + p + "?text=" + enc(hi);
    $("#qMail").href = "mailto:" + SK.email + "?subject=" + enc("Sweet Kingdom");
    var ref = "Hi Angel, I really like the vCard you made for " + SK.referralName + ", and I would like you to create one for me as well. Please contact me at your earliest convenience. Thank you!";
    $("#refWa").href = "https://wa.me/" + SK.angel + "?text=" + enc(ref);
    $("#refSms").href = "sms:+" + SK.angel + "?&body=" + enc(ref);
    var want = t("wantMsg").replace("{look}", LOOK_NAMES[look]);
    $("#pkWa").href = "https://wa.me/" + SK.angel + "?text=" + enc(want);
    $("#pkSms").href = "sms:+" + SK.angel + "?&body=" + enc(want);
    var sm = t("shareMsg") + SK.url;
    $("#sText").href = "sms:?&body=" + enc(sm);
    $("#sWa").href = "https://wa.me/?text=" + enc(sm);
    $("#sMail").href = "mailto:?subject=" + enc("Sweet Kingdom") + "&body=" + enc(sm);
  }

  var curCat = "postres";
  function renderMenu() {
    var menu = D().menu.filter(function (m) { return m.on !== false; });
    var cats = CATS.filter(function (c) { return menu.some(function (m) { return m.cat === c.id; }); });
    if (!cats.some(function (c) { return c.id === curCat; }) && cats[0]) curCat = cats[0].id;
    $("#menuTabs").innerHTML = cats.map(function (c) {
      return '<button type="button" role="tab" data-cat="' + c.id + '" aria-selected="' + (c.id === curCat) + '">' + esc(L(c)) + "</button>";
    }).join("");
    $("#menuList").innerHTML = menu.filter(function (m) { return m.cat === curCat; }).map(function (m) {
      var note = L(m, "note");
      return '<li><button type="button" class="m-item" data-item="' + m.id + '"><span class="m-name">' + esc(L(m)) +
        (note ? '<small>' + esc(note) + "</small>" : "") + '</span><span class="m-dots" aria-hidden="true"></span><span class="m-price' + (m.price ? "" : " ask") + '">' +
        esc(m.price || t("ask")) + '</span><span class="m-go">' + esc(t("order")) + "</span></button></li>";
    }).join("");
  }

  function renderGallery() {
    var g = D().gallery.filter(function (x) { return x.on !== false; });
    $("#galGrid").innerHTML = g.map(function (x, i) {
      var thumb = x.type === "video" ? x.poster : x.src;
      return '<button type="button" class="g-item" data-g="' + i + '" aria-label="' + esc(L(x)) + '"><img src="' + esc(thumb) + '" alt="" loading="lazy">' +
        (x.type === "video" ? '<span class="g-play"><svg width="20" height="20"><use href="#i-play"/></svg></span>' : "") + "</button>";
    }).join("");
  }

  function today0() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function renderEvents() {
    var now = today0();
    var ev = D().events.filter(function (e) { return !e.date || new Date(e.date + "T23:59:59") >= now; })
      .sort(function (a, b) { return (a.date || "").localeCompare(b.date || ""); });
    $("#eventList").innerHTML = ev.length ? ev.map(function (e) {
      var d = e.date ? new Date(e.date + "T12:00:00") : null;
      return '<li><span class="ev-date">' + (d ? '<b>' + d.getDate() + "</b>" + esc(t("months")[d.getMonth()].slice(0, 3)) : "") + '</span><span class="ev-txt"><strong>' +
        esc(L(e)) + "</strong>" + (e.place ? "<span>" + esc(e.place) + "</span>" : "") + (e.time ? "<span>" + esc(e.time) + "</span>" : "") + "</span></li>";
    }).join("") : '<li class="ev-none">' + esc(t("noEvents")) + "</li>";
    var sp = D().specials.filter(function (s) { return !s.ends || new Date(s.ends + "T23:59:59") >= now; });
    var bar = $("#specialBar");
    bar.hidden = !sp.length;
    bar.innerHTML = sp.map(function (s) { return '<button type="button" class="sp" data-special="' + esc(L(s)) + '"><b>' + esc(t("special")) + "</b> " + esc(L(s)) + "</button>"; }).join("");
  }

  function renderAll() { applyText(); renderLinks(); renderMenu(); renderGallery(); renderEvents(); renderPicker(); renderChannels(); }

  /* ---------- Picker ---------- */
  function renderPicker() {
    document.body.setAttribute("data-look", look);
    $$(".pk-tab").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.look === look)); });
    $("#pkNote").textContent = LOOKS[look][lang];
    var v = $("#heroVideo");
    if (look === "l4" && !matchMedia("(prefers-reduced-motion: reduce)").matches) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else { v.pause(); }
    var tc = { l1: "#f31598", l2: "#fff0f7", l3: "#bdf4fa", l4: "#ffffff", l5: "#f3eeff" }[look];
    $('meta[name="theme-color"]').setAttribute("content", tc);
  }
  $$(".pk-tab").forEach(function (b) {
    b.addEventListener("click", function () { look = b.dataset.look; store.set("sk-look", look); renderPicker(); renderLinks(); window.scrollTo({ top: 0 }); });
  });
  $("[data-lang-toggle]").addEventListener("click", function () {
    lang = lang === "es" ? "en" : "es"; store.set("sk-lang", lang); renderAll(); if (orderOpen) buildOrder(true);
    SKCARD.onLang.forEach(function (f) { try { f(lang); } catch (e) {} });
  });

  /* ---------- Sheets (pop-ups) ---------- */
  var lastFocus = null, openSheet = null;
  function open(id) {
    var s = $(id); lastFocus = document.activeElement; s.hidden = false; openSheet = s; document.body.classList.add("locked");
    setTimeout(function () { var f = s.querySelector(".x"); if (f) f.focus(); }, 30);
  }
  function close(s) {
    s = s || openSheet; if (!s) return; s.hidden = true; document.body.classList.remove("locked"); openSheet = null;
    $$("video", s).forEach(function (v) { v.pause(); });
    if (s.id === "orderSheet") orderOpen = false;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.SKCARD.open = open; window.SKCARD.close = close;
  $$(".sheet, .lightbox").forEach(function (s) {
    s.addEventListener("click", function (e) { if (e.target === s || e.target.closest("[data-close]")) close(s); });
  });
  document.addEventListener("keydown", function (e) {
    if (!openSheet) return;
    if (e.key === "Escape") { close(); return; }
    if (openSheet.id === "lightbox" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { lbGo(e.key === "ArrowRight" ? 1 : -1); return; }
    if (e.key === "Tab") {
      var f = $$('button:not([disabled]), a[href], input, select, textarea', openSheet).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return; var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  function toast(msg) { var el = $("#toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove("on"); }, 2600); }
  function copy(text, msg) {
    var done = function () { toast(msg || t("copied")); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    else fallback();
    function fallback() { var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); done(); }
  }

  /* ---------- Order pop-up ---------- */
  var orderOpen = false, sel = { items: {}, date: null, time: null, type: null }, calMonth = null;
  function buildOrder(keep) {
    if (!keep) { sel = { items: {}, date: null, time: null, type: null }; calMonth = null; $("#oName").value = ""; $("#oCity").value = ""; $("#oNotes").value = ""; }
    var menu = D().menu.filter(function (m) { return m.on !== false; });
    $("#oItems").innerHTML = menu.map(function (m) {
      return '<button type="button" class="chip" data-oi="' + m.id + '" aria-pressed="' + (!!sel.items[m.id]) + '">' + esc(L(m)) + (m.price ? " <em>" + esc(m.price) + "</em>" : "") + "</button>";
    }).join("");
    $("#oTypes").innerHTML = TYPES.map(function (x, i) { return '<button type="button" class="chip" data-ot="' + i + '" aria-pressed="' + (sel.type === i) + '">' + esc(L(x)) + "</button>"; }).join("");
    var g = $("#oGet"), gv = g.value; g.innerHTML = '<option value="">' + esc(t("none")) + '</option><option value="p">' + esc(t("pickup")) + '</option><option value="d">' + esc(t("delivery")) + "</option>"; g.value = gv || "";
    var z = $("#oSize"), zv = z.value; z.innerHTML = '<option value="">' + esc(t("none")) + "</option>" + t("sizes").map(function (s, i) { return '<option value="' + i + '">' + esc(s) + "</option>"; }).join(""); z.value = zv || "";
    renderCal(); renderTimes(); updateSend();
  }
  function renderCal() {
    var t0 = today0(); if (!calMonth) calMonth = new Date(t0.getFullYear(), t0.getMonth(), 1);
    var max = new Date(t0); max.setFullYear(max.getFullYear() + 1);
    var y = calMonth.getFullYear(), m = calMonth.getMonth(), first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate();
    var canPrev = new Date(y, m, 1) > new Date(t0.getFullYear(), t0.getMonth(), 1), canNext = new Date(y, m + 1, 1) <= max;
    var h = '<div class="cal-h"><button type="button" class="cal-nav" data-cm="-1" aria-label="' + t("prevMonth") + '"' + (canPrev ? "" : " disabled") + '><svg width="18" height="18"><use href="#i-left"/></svg></button><strong>' +
      t("months")[m] + " " + y + '</strong><button type="button" class="cal-nav" data-cm="1" aria-label="' + t("nextMonth") + '"' + (canNext ? "" : " disabled") + '><svg width="18" height="18"><use href="#i-right"/></svg></button></div><div class="cal-g">';
    t("days").forEach(function (d) { h += '<span class="cal-w">' + d + "</span>"; });
    for (var i = 0; i < first; i++) h += "<span></span>";
    for (var d = 1; d <= n; d++) {
      var dt = new Date(y, m, d), off = dt <= t0 || dt > max, key = y + "-" + (m + 1) + "-" + d;
      h += '<button type="button" class="cal-d" data-cd="' + key + '"' + (off ? " disabled" : "") + ' aria-pressed="' + (sel.date === key) + '">' + d + "</button>";
    }
    $("#oCal").innerHTML = h + "</div>";
  }
  function renderTimes() {
    var s = D().settings, a = s.start != null ? +s.start : SK.hours.start, b = s.end != null ? +s.end : SK.hours.end, h = "";
    for (var x = a; x <= b; x++) h += '<button type="button" class="tm" data-tm="' + x + '" aria-pressed="' + (sel.time === x) + '">' + fmtTime(x) + "</button>";
    $("#oTimes").innerHTML = h;
  }
  function dateText() {
    if (!sel.date) return ""; var p = sel.date.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]);
    return lang === "es" ? t("wdays")[d.getDay()] + " " + d.getDate() + " de " + t("months")[d.getMonth()] + " de " + d.getFullYear()
      : t("wdays")[d.getDay()] + ", " + t("months")[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
  }
  function orderMsg() {
    var menu = D().menu, items = Object.keys(sel.items).map(function (id) { var m = menu.filter(function (x) { return x.id === id; })[0]; return m ? L(m) : id; });
    var g = $("#oGet").value, z = $("#oSize").value, nc = t("none");
    return [t("msgHi"), "",
      t("msgItems") + ": " + (items.length ? items.join(", ") : nc),
      t("msgDay") + ": " + (dateText() || nc),
      t("msgTime") + ": " + (sel.time != null ? fmtTime(sel.time) : nc),
      t("msgType") + ": " + (sel.type != null ? L(TYPES[sel.type]) : nc),
      t("msgName") + ": " + ($("#oName").value.trim() || nc),
      t("msgCity") + ": " + ($("#oCity").value.trim() || nc),
      t("msgGet") + ": " + (g === "p" ? t("pickup") : g === "d" ? t("delivery") : nc),
      t("msgSize") + ": " + (z !== "" ? t("sizes")[+z] : nc),
      t("msgNotes") + ": " + ($("#oNotes").value.trim() || nc)].join("\n");
  }
  function updateSend() {
    var ok = !!sel.date && sel.time != null, msg = orderMsg(), p = phone();
    ["#oWa", "#oSms", "#oIg"].forEach(function (id) { var a = $(id); a.classList.toggle("disabled", !ok); a.setAttribute("aria-disabled", String(!ok)); });
    $("#oWa").href = ok ? "https://wa.me/" + p + "?text=" + enc(msg) : "#";
    $("#oSms").href = ok ? "sms:+" + p + "?&body=" + enc(msg) : "#";
    $("#oIg").href = "https://ig.me/m/" + (D().settings.ig || SK.igHandle);
    $("#oPick").hidden = ok;
  }
  function renderChannels() {
    var ch = channels();
    $("#oWa").hidden = ch.indexOf("whatsapp") < 0; $("#oSms").hidden = ch.indexOf("sms") < 0;
    $("#oIg").hidden = ch.indexOf("instagram") < 0; $("#oIgHint").hidden = ch.indexOf("instagram") < 0;
    var noWa = ch.indexOf("whatsapp") < 0;
    $("#qWa").hidden = noWa; $("#dkWa").hidden = noWa;
  }
  function openOrder(itemId, note) {
    buildOrder(false); if (itemId) { sel.items[itemId] = true; buildOrder(true); }
    if (note) $("#oNotes").value = note;
    orderOpen = true; open("#orderSheet"); track("order_open"); updateSend();
  }
  $("#orderSheet").addEventListener("click", function (e) {
    var b;
    if ((b = e.target.closest("[data-oi]"))) { var id = b.dataset.oi; if (sel.items[id]) delete sel.items[id]; else sel.items[id] = true; b.setAttribute("aria-pressed", String(!!sel.items[id])); }
    else if ((b = e.target.closest("[data-ot]"))) { var i = +b.dataset.ot; sel.type = sel.type === i ? null : i; $$("[data-ot]").forEach(function (x) { x.setAttribute("aria-pressed", String(+x.dataset.ot === sel.type)); }); }
    else if ((b = e.target.closest("[data-cm]"))) { calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + (+b.dataset.cm), 1); renderCal(); }
    else if ((b = e.target.closest("[data-cd]"))) { sel.date = b.dataset.cd; $$("[data-cd]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.cd === sel.date)); }); }
    else if ((b = e.target.closest("[data-tm]"))) { sel.time = +b.dataset.tm; $$("[data-tm]").forEach(function (x) { x.setAttribute("aria-pressed", String(+x.dataset.tm === sel.time)); }); }
    else if ((b = e.target.closest("#oWa, #oSms, #oIg"))) {
      if (b.classList.contains("disabled")) { e.preventDefault(); return; }
      logRequest(b.id.slice(1).toLowerCase());
      if (b.id === "oIg") copy(orderMsg(), t("igCopied"));
      return;
    } else return;
    updateSend();
  });
  ["#oName", "#oCity", "#oNotes", "#oGet", "#oSize"].forEach(function (id) { $(id).addEventListener("input", updateSend); $(id).addEventListener("change", updateSend); });
  function logRequest(via) {
    var r = store.get("sk-requests", []);
    r.unshift({ at: new Date().toISOString(), via: via, msg: orderMsg(), name: $("#oName").value.trim(), day: dateText(), time: sel.time != null ? fmtTime(sel.time) : "" });
    store.set("sk-requests", r.slice(0, 200)); track("order_send");
  }

  $("#orderBtn").addEventListener("click", function () { openOrder(); });
  $$("[data-dock]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.dock === "order") openOrder();
      else $("#menu").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  });
  $("#menuTabs").addEventListener("click", function (e) { var b = e.target.closest("[data-cat]"); if (!b) return; curCat = b.dataset.cat; renderMenu(); });
  $("#menuList").addEventListener("click", function (e) { var b = e.target.closest("[data-item]"); if (b) openOrder(b.dataset.item); });
  $("#specialBar").addEventListener("click", function (e) { var b = e.target.closest("[data-special]"); if (b) openOrder(null, t("special") + ": " + b.dataset.special); });

  /* ---------- Payments ---------- */
  function payTab(k) {
    $$("[data-ptab]").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.ptab === k)); });
    $$(".p-pane").forEach(function (p) { p.hidden = p.dataset.pane !== k; });
  }
  $$("[data-pay]").forEach(function (b) { b.addEventListener("click", function () { payTab(b.dataset.pay); open("#paySheet"); track("pay_open"); }); });
  $$("[data-ptab]").forEach(function (b) { b.addEventListener("click", function () { payTab(b.dataset.ptab); }); });
  $$("[data-copy]").forEach(function (b) { b.addEventListener("click", function () { copy(b.dataset.copy); }); });

  /* ---------- Gallery lightbox ---------- */
  var lbI = 0, lbX = null;
  function lbList() { return D().gallery.filter(function (x) { return x.on !== false; }); }
  function lbShow() {
    var g = lbList(), x = g[lbI]; if (!x) return;
    $$("#lbStage video").forEach(function (v) { v.pause(); });
    $("#lbStage").innerHTML = x.type === "video"
      ? '<video src="' + esc(x.src) + '" poster="' + esc(x.poster) + '" controls playsinline autoplay></video>'
      : '<img src="' + esc(x.src) + '" alt="' + esc(L(x)) + '">';
    $("#lbCap").textContent = L(x);
    var ig = $("#lbIg"); ig.hidden = !x.ig; if (x.ig) ig.href = x.ig;
  }
  function lbGo(d) { var n = lbList().length; lbI = (lbI + d + n) % n; lbShow(); }
  $("#galGrid").addEventListener("click", function (e) { var b = e.target.closest("[data-g]"); if (!b) return; lbI = +b.dataset.g; open("#lightbox"); lbShow(); track("gallery_open"); });
  $("#lbPrev").addEventListener("click", function () { lbGo(-1); });
  $("#lbNext").addEventListener("click", function () { lbGo(1); });
  $("#lbStage").addEventListener("touchstart", function (e) { lbX = e.touches[0].clientX; }, { passive: true });
  $("#lbStage").addEventListener("touchend", function (e) { if (lbX == null) return; var dx = e.changedTouches[0].clientX - lbX; if (Math.abs(dx) > 50) lbGo(dx < 0 ? 1 : -1); lbX = null; });

  /* ---------- Share ---------- */
  $("#shareBtn").addEventListener("click", function () {
    track("share");
    if (navigator.share) {
      navigator.share({ title: "Sweet Kingdom", text: t("shareMsg"), url: SK.url }).catch(function (err) { if (err && err.name !== "AbortError") open("#shareSheet"); });
    } else open("#shareSheet");
  });
  $("#sCopy").addEventListener("click", function () { copy(SK.url); });

  /* ---------- Save contact (.vcf) ---------- */
  function vcfEsc(s) { return String(s).replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n"); }
  function photoB64() {
    return fetch("images/icon-192.png").then(function (r) { return r.blob(); }).then(function (b) {
      return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { res(String(fr.result).split(",")[1]); }; fr.onerror = function () { res(""); }; fr.readAsDataURL(b); });
    }).catch(function () { return ""; });
  }
  $("#saveBtn").addEventListener("click", function () {
    track("save");
    photoB64().then(function (ph) {
      var last = SK.ownerLast || "", p = phone();
      var lines = ["BEGIN:VCARD", "VERSION:3.0",
        "N:" + vcfEsc(last) + ";" + vcfEsc(SK.owner) + ";;;",
        "FN:" + vcfEsc((SK.owner + " " + last).trim() + " - Sweet Kingdom"),
        "ORG:Sweet Kingdom",
        "TITLE:" + (lang === "es" ? "Dueña y repostera" : "Owner and baker"),
        "TEL;TYPE=CELL,VOICE:+" + p,
        "EMAIL;TYPE=INTERNET:" + SK.email,
        "URL:" + SK.url,
        "X-SOCIALPROFILE;TYPE=instagram:" + SK.instagram,
        "X-SOCIALPROFILE;TYPE=facebook:" + SK.facebook,
        "ADR;TYPE=WORK:;;;Deltona;FL;;USA",
        "NOTE:" + vcfEsc(t("vcfNote"))];
      if (ph) lines.push("PHOTO;ENCODING=b;TYPE=PNG:" + ph);
      lines.push("END:VCARD");
      var blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "Sweet-Kingdom.vcf";
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    });
  });

  /* ---------- Count clicks on contact buttons ---------- */
  [["#qCall", "call"], ["#qText", "text"], ["#qWa", "whatsapp"], ["#qMail", "email"], ["#dkWa", "whatsapp"], ["#socIg", "instagram"], ["#socFb", "facebook"]].forEach(function (p) {
    $(p[0]).addEventListener("click", function () { track(p[1]); });
  });

  track("view");
  renderAll();
  window.addEventListener("load", applyText);
})();
