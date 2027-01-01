/* Selah & Covenant Wellness: nine looks for one card, the picker and the page.
   (c) Finesse Media LLC. All rights reserved. */
(function () {
  "use strict";
  var SC = window.SC, $ = SC.$, esc = SC.esc, ic = SC.ic, t = SC.t, tx = SC.tx, pic = SC.pic, ANGEL = "4079609004";
  var img = function (src, alt, c, small, eager) { return '<img class="' + (c || "") + '" src="' + esc(pic(src, small)) + '" alt="' + esc(alt || "") + '"' + (eager ? "" : ' loading="lazy"') + ">"; };
  var ICO = { mist: "mist", oils: "drop", legal: "scale", idshield: "shield", events: "people" };

  /* ---------- shared pieces ---------- */
  var mono = function (c) { return '<img class="mono ' + (c || "") + '" src="images/logo-mono.webp" width="360" height="372" alt="" draggable="false">'; };
  var word = function (c) { return '<img class="word ' + (c || "") + '" src="images/logo-word.webp" width="960" height="212" alt="" draggable="false">'; };
  var logo = function (c, only) { return '<div class="logo ' + (c || "") + '" data-hold role="img" aria-label="Selah &amp; Covenant Wellness">' + (only === "full" ? '<img class="full" src="images/logo-full.webp" width="1100" height="849" alt="" draggable="false">' : (only === "word" ? "" : mono()) + (only === "mono" ? "" : word())) + "</div>"; };
  var lang = function () { return '<button type="button" class="langb" data-act="lang" aria-label="' + t("Switch to English", "Cambiar a español") + '">' + (SC.lang === "es" ? "EN" : "ES") + "</button>"; };
  var E = function (k, tag, c) { return "<" + tag + (c ? ' class="' + c + '"' : "") + ' data-edit="' + k + '">' + tx(k) + "</" + tag + ">"; };
  var who = function () { return '<h1 class="nm1">' + esc(SC.C.biz.owner) + '</h1><p class="role">' + tx("role") + ", " + esc(SC.C.biz.name) + "</p>"; };
  var bottle = function (c) { return '<img class="bot ' + (c || "") + '" src="images/bottle.webp" width="440" height="1383" draggable="false" alt="' + t("Botella de la bruma SELAH", "SELAH mist bottle") + '">'; };
  function acts() {
    var b = function (a, i, l) { return '<button type="button" class="act" data-act="' + a + '"><span>' + ic(i) + "</span>" + l + "</button>"; };
    return '<div class="acts">' + (SC.C.biz.phone ? '<a class="act" href="' + SC.tel(SC.C.biz.phone) + '" data-track="call"><span>' + ic("phone") + "</span>" + t("Llamar", "Call") + "</a>" : b("breathe", "breath", t("Pausa", "Pause"))) + b("contact", "text", t("Mensaje", "Message")) + b("map", "pin", t("Dónde", "Where")) + b("share", "share", t("Compartir", "Share")) + "</div>";
  }
  function mains() { return '<div class="mains"><button type="button" class="btn big" data-act="save">' + ic("save") + t("Guardar contacto", "Save contact") + '</button><button type="button" class="btn alt big" data-act="talk">' + ic("cal") + t("Coordinar", "Set a time") + "</button></div>"; }
  function away() { return SC.C.away.on ? '<p class="note" role="status">' + esc(SC.C.away[SC.lang]) + "</p>" : ""; }
  function specials() {
    var n = SC.now(), d = n.getFullYear() + "-" + ("0" + (n.getMonth() + 1)).slice(-2) + "-" + ("0" + n.getDate()).slice(-2);
    var L = SC.C.specials.filter(function (s) { return s.on && !(s.end && s.end < d); }); if (!L.length) return "";
    return '<section class="sec specials"><h2>' + t("Especiales", "Specials") + "</h2>" + L.map(function (s) { var x = s[SC.lang].t ? s[SC.lang] : s.es; return '<article class="spc"><h3>' + esc(x.t) + "</h3><p>" + esc(x.d) + "</p><b>" + esc(s.price) + "</b></article>"; }).join("") + "</section>";
  }
  function art(p, style) {
    if (style === "botica") return '<span class="art"><svg viewBox="0 0 100 190" aria-hidden="true"><use href="#amber"/></svg></span>';
    if (style === "rail" && p.kind === "mist" && /ig\/mist/.test(p.img)) return '<span class="art lone">' + bottle() + "</span>";
    if (p.img && /rail|desk|garden|photo/.test(style)) return '<span class="art">' + img(p.img, "", "", !(style === "photo" && p.kind === "mist")) + "</span>";
    return '<span class="art ico">' + ic(ICO[p.id] || "heart") + "</span>";
  }
  function servs(style) {
    var L = SC.servs().filter(function (p) { return p.star; }); if (!L.length) return "";
    return '<section class="sec offers">' + E("servTitle", "h2") + '<div class="svs svs-' + style + '">' + L.map(function (p, i) { var x = p[SC.lang]; return '<button type="button" class="sv sv' + i + '" data-serv="' + p.id + '" style="--c:' + esc(p.color || "#8a4a55") + '">' + art(p, style) + '<span class="sv-t"><b>' + esc(x.t || p.es.t) + "</b><small>" + esc(x.s) + "</small>" + (p.price ? "<em>" + esc(p.price) + "</em>" : "") + (style === "photo" ? "<i>" + t("Ver más", "See more") + "</i>" : "") + "</span></button>"; }).join("") + "</div></section>";
  }
  function spaLine(s) { var o = SC.openNow(s.hours); return '<span class="status ' + (o.open ? "open" : o.open === null ? "ask" : "") + '"><i></i><b>' + o.txt + "</b> " + esc(o.sub) + "</span>"; }
  function where() {
    var L = SC.spas(); if (!L.length) return "";
    return '<section class="sec where">' + E("whereTitle", "h2") + '<div class="spas">' + L.map(function (s) { return '<button type="button" class="place" data-act="map" data-spa="' + s.id + '">' + ic("pin") + "<span><b>" + esc(s.name) + "</b><small>" + (SC.spaNote(s) ? esc(SC.spaNote(s)) + "<br>" : "") + esc(s.street) + "<br>" + esc(s.city) + "</small>" + spaLine(s) + "</span></button>"; }).join("") + "</div></section>";
  }
  function own() { return SC.C.talk.on ? '<section class="sec ownh"><h2>' + t("Cuándo hablar conmigo", "When to reach me") + "</h2>" + SC.week(SC.C.hours) + "</section>" : ""; }
  function gallery() {
    var L = SC.media(); if (!L.length) return "";
    return '<section class="sec gal">' + E("galleryTitle", "h2") + '<div class="thumbs">' + L.slice(0, 9).map(function (g, i) { return '<button type="button" class="th th' + i + '" data-lb="' + i + '" aria-label="' + esc(g[SC.lang] || t("Abrir", "Open")) + '">' + (g.video ? (g.poster ? img(g.poster) : '<video src="' + esc(pic(g.src)) + '" muted playsinline preload="metadata"></video>') + "<i>" + ic("play") + "</i>" : img(g.src, "", "", true)) + "</button>"; }).join("") + "</div></section>";
  }
  function pause() { return '<section class="sec pausa">' + E("pauseTitle", "h2") + E("pauseText", "p") + '<button type="button" class="btn big" data-act="breathe">' + ic("breath") + t("Empezar a respirar", "Start breathing") + "</button></section>"; }
  function quote() { return SC.C.reviews.length ? '<section class="sec revs">' + SC.C.reviews.map(function (r) { return "<blockquote><p>" + esc(r[SC.lang]) + "</p><cite>" + esc(r.name) + t(", sobre la bruma SELAH", ", on the SELAH mist") + "</cite></blockquote>"; }).join("") + "</section>" : ""; }
  function end() {
    var m = "Hi Angel, I really like the vCard you made for Dee Garcia, and I would like you to create one for me as well. Please contact me at your earliest convenience. Thank you!";
    return own() + '<section class="sec share"><button type="button" class="qrb" data-act="qr" aria-label="' + t("Ver el código en pantalla completa", "Show the code full screen") + '"><img src="images/qr.png" width="104" height="104" alt="" loading="lazy"></button><div><h2>' + t("Pásala", "Pass it on") + "</h2><p>" + t("Presiona el código para verlo grande.", "Press the code to see it big.") + '</p><a class="btn alt" target="_blank" rel="noopener" href="' + esc(SC.C.biz.ig) + '" data-track="ig">' + ic("ig") + "Instagram</a></div></section>" +
      '<footer class="foot">' + E("faith", "p", "verse").replace(/([.!]) (?=\S)/g, "$1<br>") + '<a class="btn big own" target="_blank" rel="noopener" href="' + esc(SC.wa(ANGEL, m)) + '">' + t("Obtén tu propia vCard", "Get your own vCard") + '</a><a class="own-sms" href="' + esc(SC.sms(ANGEL, m)) + '">' + t("¿Prefieres texto? Envíalo por mensaje", "Prefer a text? Send it by text message") + '</a><p class="credit">Crafted by <a href="https://finessemedia.pro" target="_blank" rel="noopener">Finesse Media LLC</a></p></footer>';
  }
  function dock() { var b = function (a, i, l) { return '<button type="button" data-act="' + a + '">' + ic(i) + l + "</button>"; }; return '<nav class="dock" aria-label="' + t("Accesos rápidos", "Quick actions") + '">' + b("contact", "text", t("Mensaje", "Message")) + b("talk", "cal", t("Coordinar", "Set a time")) + b("map", "pin", t("Dónde", "Where")) + b("save", "save", t("Guardar", "Save")) + "</nav>"; }
  var div = function (c, d, d2) { return '<svg class="divr ' + c + '" viewBox="0 0 430 70" preserveAspectRatio="none" aria-hidden="true">' + (d2 ? '<path class="d2" d="' + d2 + '"/>' : "") + '<path d="' + d + '"/></svg>'; };

  /* ---------- drawn pieces ---------- */
  function branch(c, n) {
    var s = '<path class="st" d="M50 ' + (n * 26 + 20) + "C46 " + n * 17 + " 54 " + n * 9 + ' 50 6"/>';
    for (var i = 0; i < n; i++) { var y = 20 + i * 26, w = 25 + i * 1.6, h = 10 + i * .5; s += '<path d="M50 ' + (y + 8) + "C" + (50 - w * .3) + " " + (y - h) + " " + (50 - w) + " " + (y - h) + " " + (50 - w * 1.5) + " " + (y - h * .8) + "C" + (50 - w * 1.2) + " " + (y + h) + " " + (50 - w * .5) + " " + (y + h * 1.4) + " 50 " + (y + 8) + 'z"/><path d="M50 ' + (y + 18) + "C" + (50 + w * .3) + " " + (y + 10 - h) + " " + (50 + w) + " " + (y + 10 - h) + " " + (50 + w * 1.5) + " " + (y + 10 - h * .8) + "C" + (50 + w * 1.2) + " " + (y + 10 + h) + " " + (50 + w * .5) + " " + (y + 10 + h * 1.4) + " 50 " + (y + 18) + 'z"/>'; }
    return '<svg class="brn ' + c + '" viewBox="0 0 100 ' + (n * 26 + 24) + '" aria-hidden="true">' + s + '<path d="M50 20C40 10 44-2 50-8 56-2 60 10 50 20z"/></svg>';
  }
  function spiral() { var s = ""; for (var i = 0; i < 15; i++) s += "<i></i>"; return '<div class="coil" aria-hidden="true">' + s + "</div>"; }
  var PLAN = [["Fe", "Faith"], ["Familia", "Family"], ["Bienestar", "Well-being"], ["Negocio", "Business"], ["Comunidad", "Community"], ["Propósito", "Purpose"]];
  function plan() { var d = SC.get("sc-plan", {}); var day = SC.now().toDateString(); if (d.day !== day) d = { day: day, on: [] }; return '<ul class="plan">' + PLAN.map(function (p, i) { var on = d.on.indexOf(i) >= 0; return '<li><button type="button" data-plan="' + i + '" aria-pressed="' + on + '">' + ic("heart") + "<span>" + t(p[0], p[1]) + "</span></button></li>"; }).join("") + "</ul>"; }

  function veins() {
    var V = ["M-10 190C60 250 70 330 140 372S250 420 300 520 420 600 450 690", "M450 130C380 210 372 300 300 340S180 470 120 480 30 560 -10 640", "M-10 760C60 800 130 840 210 850S360 800 450 860"];
    var T = ["M140 372C170 340 160 300 204 262", "M300 340C330 380 400 380 450 430"];
    return '<svg class="veins" viewBox="0 0 430 1500" preserveAspectRatio="none" aria-hidden="true"><g filter="url(#soft)" stroke="#aeb4bf" stroke-width="20" opacity=".34">' + V.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g><g stroke="#9aa1ad" stroke-width="1.1" opacity=".6">' + V.concat(T).map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g><g stroke="#c99a45" stroke-width="1.3" opacity=".7" transform="translate(7 5)"><path d="' + V[1] + '"/></g></svg>';
  }

  /* side rail for the Evergreen look: logo, quick actions and the name set vertically */
  function rail() {
    var b = function (a, i, l) { return '<button type="button" class="act" data-act="' + a + '">' + ic(i) + l + "</button>"; }, ph = SC.C.biz.phone;
    return '<aside class="rail"><div class="rail-in"><div class="orbw"><i class="track"></i><i class="comet"><b></b></i>' + logo("", "mono") + '</div><nav aria-label="' + t("Accesos rápidos", "Quick actions") + '">' + (ph ? '<a class="act" href="' + SC.tel(ph) + '" data-track="call">' + ic("phone") + t("Llamar", "Call") + "</a>" : b("contact", "text", t("Mensaje", "Message"))) + b("talk", "cal", t("Coordinar", "Schedule")) + b("breathe", "breath", t("Pausa", "Pause")) + b("map", "pin", t("Dónde", "Where")) + b("share", "share", t("Compartir", "Share")) + '</nav><p class="vname" aria-hidden="true">' + esc(SC.C.biz.name) + "</p></div></aside>";
  }
  function connect() {
    var L = SC.spas(), B = SC.C.biz, m = function (a, i, l) { return "<" + a + ' class="med"><span>' + ic(i) + "</span>" + l + "</" + a.split(" ")[0] + ">"; };
    return '<section class="sec where">' + E("whereTitle", "h2") + '<div class="glass conn">' + L.map(function (s) { return '<button type="button" class="place" data-act="map" data-spa="' + s.id + '"><span><b>' + esc(s.name) + "</b><small>" + (SC.spaNote(s) ? esc(SC.spaNote(s)) + "<br>" : "") + esc(s.street) + "<br>" + esc(s.city) + "</small>" + spaLine(s) + '<span class="vm">' + ic("pin") + t("Ver mapa", "View map") + "</span></span></button>"; }).join("") + '<div class="meds">' + m('a target="_blank" rel="noopener" data-track="ig" href="' + esc(B.ig) + '"', "ig", "Instagram") + m('button type="button" data-act="contact"', "text", t("Mensaje", "Message")) + m('button type="button" data-act="breathe"', "breath", t("Pausa", "Pause")) + "</div></div></section>";
  }

  /* ---------- the nine looks ---------- */
  SC.LOOKS = [
    { id: "respira", es: "Respira", en: "Breathe", color: "#8fa6e0", nes: "Un cielo de amanecer y un círculo que respira contigo. Presiónalo y empieza un minuto de pausa.", nen: "A dawn sky and a circle that breathes with you. Press it to start a one-minute pause.",
      html: function () { return '<header class="hero">' + lang() + logo("", "word") + '<button type="button" class="orb" data-act="breathe" aria-label="' + t("Empezar un minuto de respiración", "Start a minute of breathing") + '"><i></i><i></i><i></i>' + mono() + "</button>" + E("tagline", "p", "tag") + "</header>" + div("", "M0 70V44C70 8 140 6 215 34S360 62 430 22V70z", "M0 70V24C80 50 150 52 230 22S370 0 430 30V70z") + '<div class="body">' + who() + away() + E("intro", "p", "intro") + mains() + acts() + specials() + servs("soft") + where() + quote() + gallery() + end() + "</div>"; } },
    { id: "bruma", es: "Bruma Rosa", en: "Rose Mist", color: "#c98390", nes: "Tu botella es la estrella, con botones como la tapa dorada.", nen: "Your bottle is the star, with buttons made like the gold cap.",
      html: function () { return '<header class="hero">' + lang() + '<p class="giant" aria-hidden="true">SELAH</p><div class="band"></div><button type="button" class="spray" data-spray aria-label="' + t("Rociar la bruma", "Spray the mist") + '">' + bottle() + '</button><canvas class="fog" aria-hidden="true"></canvas>' + logo("", "mono") + '<p class="hint">' + t("Mantén presionado el logo 5 segundos", "Press and hold the logo for 5 seconds") + "</p></header>" + div("", "M0 70V30C60 54 120 60 215 60S370 54 430 30V70z") + '<div class="body">' + who() + E("tagline", "p", "tag") + away() + E("intro", "p", "intro") + mains() + acts() + where() + quote() + specials() + servs("rail") + gallery() + pause() + end() + "</div>"; } },
    { id: "oro", es: "Hoja de Oro", en: "Gold Leaf", color: "#d6a24a", nes: "Tu logo en oro sobre mármol blanco, con bordes de hoja de oro rasgada y letras grabadas.", nen: "Your logo in gold on white marble, with torn gold leaf edges and engraved lettering.",
      html: function () { return '<svg class="defs" aria-hidden="true"><filter id="torn" x="-5%" y="-40%" width="110%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves="4" seed="7"/><feDisplacementMap in="SourceGraphic" scale="26"/></filter><filter id="soft"><feGaussianBlur stdDeviation="9"/></filter></svg>' + veins() + '<header class="hero"><div class="leaf top" aria-hidden="true"><i></i></div>' + lang() + logo("foil", "full") + "</header>" + '<div class="body">' + who() + E("tagline", "p", "tag") + away() + mains() + E("intro", "p", "intro") + acts() + specials() + servs("list") + '<div class="leaf" aria-hidden="true"><i></i></div>' + E("mission", "p", "mission") + where() + gallery() + quote() + pause() + end() + "</div>"; } },
    { id: "diario", es: "Plan del Día", en: "Plan of the Day", color: "#2d7f86", nes: "La libreta de tu dibujo, hecha de verdad: quien visita marca sus corazones del día.", nen: "The notebook from your artwork, for real: visitors check off their hearts for the day.",
      html: function () { return '<header class="hero">' + lang() + '<div class="sheet1">' + spiral() + logo("", "word") + "<h2>" + t("Plan del día", "Plan of the day") + "</h2>" + plan() + '<figure class="pola">' + img("images/dee-face.webp", esc(SC.C.biz.owner), "", false, true) + "<figcaption>Dee</figcaption></figure></div></header>" + '<div class="body">' + who() + E("tagline", "p", "tag") + away() + E("intro", "p", "intro") + mains() + acts() + specials() + servs("notes") + pause() + where() + gallery() + quote() + end() + "</div>"; } },
    { id: "botica", es: "La Botica", en: "The Apothecary", color: "#6a45a0", nes: "Un estante de botellas ámbar. Cada etiqueta es algo que ofreces.", nen: "A shelf of amber bottles. Every label is something you offer.",
      html: function () { return '<header class="hero">' + lang() + logo() + "</header>" + servs("botica") + div("", "M0 70V52C60 52 92 44 124 26S176 4 215 4 274 8 306 26 370 52 430 52V70z") + '<div class="body">' + who() + E("tagline", "p", "tag") + away() + E("intro", "p", "intro") + mains() + acts() + specials() + where() + quote() + gallery() + pause() + end() + "</div>"; } },
    { id: "jardin", es: "Jardín", en: "Garden", color: "#3c7f5d", nes: "Las hojas de tu logo crecen en capas de papel cortado alrededor de tu retrato.", nen: "The leaves from your logo grow in layers of cut paper around your portrait.",
      html: function () { return '<header class="hero">' + lang() + '<div class="arch">' + img("images/dee-portrait.webp", esc(SC.C.biz.owner), "", false, true) + "</div>" + branch("b1", 7) + branch("b2", 6) + branch("b3", 5) + branch("b4", 6) + branch("b5", 4) + '<div class="tagb">' + logo() + "</div></header>" + '<div class="body">' + who() + E("tagline", "p", "tag") + away() + E("intro", "p", "intro") + mains() + acts() + specials() + servs("garden") + pause() + where() + gallery() + quote() + end() + "</div>"; } },
    { id: "corazon", es: "Corazón", en: "Big Heart", color: "#d3122e", nes: "Rojo y rosa a todo color, tu globo de corazón y botones que brillan como globos.", nen: "Full-color red and pink, your heart balloon and buttons that shine like balloons.",
      html: function () { return '<header class="hero">' + lang() + '<h1 class="huge">' + esc(SC.C.biz.owner.split(" ")[0]) + " <span>" + esc(SC.C.biz.owner.split(" ").slice(1).join(" ")) + '</span></h1><img class="deeh" src="images/dee-heart.webp" width="860" height="1319" alt="' + t("Dee junto a un globo rojo de corazón", "Dee beside a red heart balloon") + '"></header>' + div("", "M0 70V40C0 8 60-4 110 8 160 20 200 44 215 66 230 44 270 20 320 8 370-4 430 8 430 40V70z") + '<div class="body">' + logo() + '<p class="role">' + tx("role") + ", " + esc(SC.C.biz.name) + "</p>" + E("tagline", "p", "tag") + away() + E("intro", "p", "intro") + mains() + acts() + specials() + servs("balloons") + E("mission", "p", "mission") + gallery() + where() + quote() + pause() + end() + "</div>"; } },
    { id: "mesa", es: "Mi Mesa", en: "My Desk", color: "#8a5a35", nes: "Tu dibujo es el menú: los aceites, la libreta, la laptop y el letrero se abren.", nen: "Your artwork is the menu: the oils, the notebook, the laptop and the sign all open.",
      html: function () {
        var h = function (x, y, a, l, c) { return '<button type="button" class="hot ' + (c || "") + '" style="left:' + x + "%;top:" + y + '%" ' + a + "><i></i><span>" + l + "</span></button>"; };
        return '<header class="hero"><div class="scene">' + img("images/ig/dee-art.webp", t("Ilustración de Dee en su mesa de trabajo", "Illustration of Dee at the desk"), "", false, true) + h(13, 37, SC.serv("oils") && SC.serv("oils").on ? 'data-serv="oils"' : 'data-act="contact"', t("Aceites", "Oils")) + h(83, 55, 'data-act="breathe"', t("Pausa", "Pause")) + h(43, 82, 'data-act="talk"', t("Coordinar", "Set a time")) + h(80, 77, 'data-act="contact"', t("Mensaje", "Message")) + "</div>" + lang() + "</header>" + div("", "M0 70V36C120 62 310 62 430 36V70z") + '<div class="body">' + logo("", "mono") + who() + E("tagline", "p", "tag") + away() + E("intro", "p", "intro") + mains() + acts() + specials() + servs("desk") + where() + quote() + gallery() + pause() + end() + "</div>";
      } },
    { id: "siempreverde", rail: true, es: "Siempreverde", en: "Evergreen", color: "#1f4a47", nes: "Un riel verde con tu logo en oro siempre a la mano, cristal esmerilado y tu retrato en forma de hoja.", nen: "A green side rail that keeps your gold logo in reach, frosted glass and your portrait cut like a leaf.",
      html: function () {
        var n = SC.C.biz.owner.split(" ");
        return rail() + '<div class="col"><header class="hero"><div class="topb"><p class="glass"><i></i>' + esc(SC.C.biz.area[SC.lang]) + "</p>" + lang() + '</div><div class="leafp">' + img("images/dee-portrait.webp", esc(SC.C.biz.owner), "", false, true) + '</div></header><div class="body"><h1 class="nm1">' + esc(n[0]) + "<br>" + esc(n.slice(1).join(" ")) + "</h1>" + E("role", "p", "role") + '<p class="orgn">' + esc(SC.C.biz.name) + "</p>" + away() +
          '<button type="button" class="btn big save" data-act="save">' + ic("save") + t("Guardar contacto", "Save contact") + '</button><button type="button" class="btn alt glass" data-act="qr">' + ic("qr") + t("Código QR", "QR code") + '</button><button type="button" class="glass cta" data-act="talk"><span class="cta-i">' + ic("cal") + "</span><span><b>" + t("Coordina conmigo", "Set a time with me") + "</b><small>" + t("Escoge el día y la hora", "Pick the day and time") + '</small></span><em>' + t("Coordinar", "Schedule") + "</em></button>" +
          '<div class="glass abt">' + E("tagline", "p", "tag") + E("intro", "p", "intro") + "</div>" + specials() + servs("photo") + connect() + quote() + gallery() + pause() + end() + '</div><button type="button" class="askb" data-act="contact">' + ic("text") + t("Pregúntame", "Ask me") + "</button></div>";
      } }
  ];

  /* ---------- picker and page ---------- */
  SC.look = new URLSearchParams(location.search).get("look") || SC.get("sc-look", null);
  if (!SC.LOOKS.some(function (l) { return l.id === SC.look; })) SC.look = SC.LOOKS[0].id;
  SC.solo = document.documentElement.hasAttribute("data-solo");
  /* how Dee gets into the back office, above every look */
  function how() {
    var own = SC.get("sc-pin", null);
    return '<section class="pk-how"><h2>' + t("Dee, así entras a tu panel", "Dee, here's how to open your back office") + "</h2><ol><li>" + t("Mantén presionado <b>tu logo</b> en la tarjeta por <b>5 segundos</b>. Si no lo ves, baja un poco.", "Press and hold <b>your logo</b> on the card for <b>5 seconds</b>. If you don't see it, scroll down a little.") + "</li><li>" + (own ? t("Cuando te lo pida, entra <b>el PIN que escogiste</b>.", "When asked, enter <b>the PIN you chose</b>.") : t("Cuando te lo pida, entra tu PIN: ", "When asked, enter your PIN: ") + '<b class="pk-pin">2580</b>') + "</li></ol></section>";
  }
  function picker() {
    var l = SC.LOOKS.filter(function (x) { return x.id === SC.look; })[0], m = "Hola Angel, soy Dee Garcia de Selah & Covenant Wellness. Quiero el diseño " + l.es + " para mi vCard.";
    $("#picker").innerHTML = '<div class="pk"><div class="pk-top"><p><b>Selah &amp; Covenant Wellness</b> ' + t("Elige tu diseño", "Pick your design") + '</p><button type="button" class="pk-off" data-act="office">' + ic("lock") + t("Panel", "Back office") + '</button></div>' + how() + '<div class="pk-tabs" role="tablist" aria-label="' + t("Diseños", "Designs") + '">' + SC.LOOKS.map(function (x) { return '<button type="button" role="tab" data-look="' + x.id + '" aria-selected="' + (x.id === SC.look) + '"><i style="background:' + x.color + '"></i>' + x[SC.lang] + "</button>"; }).join("") + '</div><p class="pk-note">' + l["n" + SC.lang] + '</p><div class="pk-pick"><span>' + t("Quiero este:", "I want this one:") + '</span><a target="_blank" rel="noopener" href="' + esc(SC.wa(ANGEL, m)) + '">' + ic("wa") + 'WhatsApp</a><a href="' + esc(SC.sms(ANGEL, m)) + '">' + ic("text") + t("Texto", "Text") + "</a></div></div>";
    $("#client").innerHTML = "<p>" + t("Dee, estos nueve diseños funcionan de verdad: ábrelos, respira un minuto, guarda el contacto y prueba tu panel. Dinos cuál te gusta y lo dejamos listo con tus precios y los últimos detalles.", "Dee, all nine designs really work: open them, breathe for a minute, save the contact and try your back office. Tell us which one you like and we'll finish it with your prices and the last details.") + '</p><p>Angel Gerena, Finesse Media LLC<br><a href="tel:+14079609004">(407) 960-9004</a> &middot; <a href="https://finessemedia.pro" target="_blank" rel="noopener">finessemedia.pro</a></p>';
  }
  SC.render = function () {
    SC.closeAll();
    var l = SC.LOOKS.filter(function (x) { return x.id === SC.look; })[0], st = $("#stage");
    document.documentElement.lang = SC.lang; document.body.dataset.look = l.id;
    if (!SC.solo) { picker(); var tb = $(".pk-tabs"), on = $(".pk-tabs [aria-selected=true]"); tb.scrollLeft = on.offsetLeft - tb.clientWidth / 2 + on.offsetWidth / 2; }
    st.className = "stage k-" + l.id; st.innerHTML = '<main class="card">' + l.html() + (l.rail ? "" : dock()) + "</main>";
  };
  SC.setLook = function (id) { SC.look = id; SC.set("sc-look", id); SC.render(); var a = $('button[data-look="' + id + '"]'); if (a) { var tabs = a.parentNode; tabs.scrollLeft = a.offsetLeft - tabs.clientWidth / 2 + a.offsetWidth / 2; a.focus({ preventScroll: true }); } window.scrollTo(0, 0); };

  /* one burst of mist from the sprayer, only when pressed */
  function spray() {
    var c = $(".fog"), g = c.getContext("2d"), w = c.width = c.clientWidth, h = c.height = c.clientHeight, b = $(".spray").getBoundingClientRect(), k = c.getBoundingClientRect(), P = [], t0 = performance.now();
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    var x = b.left - k.left + b.width * .32, y = b.top - k.top + b.height * .07, run = c._r = {};
    for (var i = 0; i < 130; i++) { var a = Math.PI + (Math.random() - .5) * .9, v = .1 + Math.random() * .34; P.push([a, v, Math.random() * 260, 3 + Math.random() * 13]); }
    (function f(n) { if (c._r !== run || !c.isConnected) return; var e = n - t0; g.clearRect(0, 0, w, h); if (e > 1900) return; P.forEach(function (p) { var q = e - p[2]; if (q < 0) return; var d = p[1] * 620 * (1 - Math.exp(-q / 520)), o = Math.max(0, .5 * (1 - q / 1600)); g.fillStyle = "rgba(255,255,255," + o + ")"; g.beginPath(); g.arc(x + Math.cos(p[0]) * d, y + Math.sin(p[0]) * d + q * q * .00002, p[3] * (.5 + q / 900), 0, 7); g.fill(); }); requestAnimationFrame(f); })(t0);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-look],[data-spray],[data-plan]"); if (!b) return;
    if (b.dataset.look) return SC.setLook(b.dataset.look);
    if ("spray" in b.dataset) return spray();
    var on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on);
    SC.set("sc-plan", { day: SC.now().toDateString(), on: SC.$$("[data-plan][aria-pressed=true]").map(function (x) { return +x.dataset.plan; }) });
    if (on && SC.$$("[data-plan][aria-pressed=true]").length === PLAN.length) SC.toast(t("Disciplina + consistencia = libertad", "Discipline + consistency = freedom"));
  });

  SC.render();
  try { if (!sessionStorage.getItem("sc-seen")) { sessionStorage.setItem("sc-seen", "1"); SC.track("view", new URLSearchParams(location.search).get("s") === "qr" ? "qr" : "link"); } } catch (e) {}
})();
