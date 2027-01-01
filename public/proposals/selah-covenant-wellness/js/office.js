/* Selah & Covenant Wellness back office. Preview build: everything here is kept in this browser.
   (c) Finesse Media LLC. All rights reserved. */
(function () {
  "use strict";
  var SC = window.SC, $ = SC.$, $$ = SC.$$, esc = SC.esc, ic = SC.ic, t = SC.t;
  var DEMO_PIN = "2580", office = null, view = "home", D = null, tab = "live", days = 30, tour = null;

  /* ---------- uploads (IndexedDB) ---------- */
  SC.blobs = {};
  function db() { return new Promise(function (ok, no) { var r = indexedDB.open("sc-card-media", 1); r.onupgradeneeded = function () { r.result.createObjectStore("files"); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; }); }
  function tx(mode, fn) { return db().then(function (d) { return new Promise(function (ok, no) { var x = d.transaction("files", mode), s = x.objectStore("files"), out = fn(s); x.oncomplete = function () { d.close(); ok(out && out.result); }; x.onerror = x.onabort = function () { d.close(); no(x.error); }; }); }); }
  function used(list) { return JSON.stringify(list); }
  (function load() {
    if (!window.indexedDB) return;
    db().then(function (d) {
      var s = d.transaction("files").objectStore("files"), c = s.openCursor(), n = 0;
      c.onsuccess = function () { var r = c.result; if (r) { SC.blobs[r.key] = URL.createObjectURL(r.value); n++; r.continue(); } else { d.close(); if (n && /"up:/.test(JSON.stringify(SC.C))) SC.render(); } };
    }).catch(function () {});
  })();
  function sweep() { var all = used([SC.C, SC.get("sc-versions", [])]); Object.keys(SC.blobs).forEach(function (k) { if (all.indexOf('"' + k + '"') < 0) { URL.revokeObjectURL(SC.blobs[k]); delete SC.blobs[k]; tx("readwrite", function (s) { return s.delete(k); }).catch(function () {}); } }); }
  function shrink(file) {
    return createImageBitmap(file, { imageOrientation: "from-image" }).then(function (b) { var k = Math.min(1, 1400 / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); c.getContext("2d").drawImage(b, 0, 0, c.width, c.height); return new Promise(function (ok) { c.toBlob(function (x) { ok(x || file); }, "image/webp", .82); }); });
  }
  function upload(file) {
    var vid = /^video\//.test(file.type);
    if (!vid && !/^image\//.test(file.type)) return Promise.reject(t("Ese archivo no es una foto ni un video.", "That file is not a photo or a video."));
    if (vid && file.size > 80e6) return Promise.reject(t("El video pasa de 80 MB. Recórtalo y vuelve a subirlo.", "The video is over 80 MB. Trim it and upload it again."));
    return (vid ? Promise.resolve(file) : shrink(file).catch(function () { throw t("No se pudo leer esa foto. Prueba con JPG o PNG.", "That photo could not be read. Try a JPG or PNG."); })).then(function (b) {
      var k = "up:" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      return tx("readwrite", function (s) { return s.put(b, k); }).catch(function () { throw t("Este navegador no tiene espacio para guardarlo.", "This browser has no room to keep it."); }).then(function () { SC.blobs[k] = URL.createObjectURL(b); return { src: k, video: vid }; });
    });
  }

  /* ---------- hidden door: hold the logo five seconds ---------- */
  var hold = null;
  function stopHold() { if (!hold) return; clearTimeout(hold.a); clearTimeout(hold.b); if (hold.ring) hold.ring.remove(); hold = null; }
  document.addEventListener("pointerdown", function (e) {
    if (!e.target.closest || !e.target.closest("[data-hold]")) return; stopHold();
    hold = { x: e.clientX, y: e.clientY };
    hold.a = setTimeout(function () { var r = document.createElement("div"); r.className = "hold-ring"; r.style.left = hold.x + "px"; r.style.top = hold.y + "px"; r.innerHTML = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle class="p" cx="50" cy="50" r="44"/></svg>'; document.body.appendChild(r); hold.ring = r; }, 900);
    hold.b = setTimeout(function () { stopHold(); SC.officeDoor(); }, 5000);
  });
  document.addEventListener("pointermove", function (e) { if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 14) stopHold(); });
  ["pointerup", "pointercancel"].forEach(function (n) { document.addEventListener(n, stopHold); });
  window.addEventListener("scroll", stopHold, { passive: true });
  document.addEventListener("contextmenu", function (e) { if (e.target.closest && e.target.closest("[data-hold],[data-spray]")) e.preventDefault(); });

  /* ---------- PIN ---------- */
  SC.officeDoor = function () {
    if (office) return;
    var pin = "", tries = SC.get("sc-tries", 0), timer;
    var s = SC.sheet(t("Panel de Dee", "Dee's back office"), '<p class="pin-msg" role="status"></p><div class="pin-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="pin-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<button type="button" data-n="' + n + '">' + n + "</button>"; }).join("") + '<button type="button" class="w" data-cancel>' + t("Cancelar", "Cancel") + '</button><button type="button" data-n="0">0</button><button type="button" class="w" data-del>' + t("Borrar", "Delete") + "</button></div>" + '<p class="fine c">' + t("Este panel es solo para Dee.", "This back office is for Dee only.") + "</p>", { cls: "pin", onClose: function () { clearInterval(timer); } });
    var msg = $(".pin-msg", s.el);
    function left() { return Math.ceil((SC.get("sc-lock", 0) - Date.now()) / 1000); }
    function draw(m) { $$(".pin-dots i", s.el).forEach(function (d, i) { d.className = i < pin.length ? "on" : ""; }); if (m) msg.textContent = m; }
    function locked() { var l = left(); $$("[data-n],[data-del]", s.el).forEach(function (b) { b.disabled = l > 0; }); if (l > 0) { msg.textContent = t("Demasiados intentos. Espera " + l + " segundos.", "Too many tries. Wait " + l + " seconds."); return true; } return false; }
    function lockLoop() { clearInterval(timer); if (!locked()) return; timer = setInterval(function () { if (!locked()) { clearInterval(timer); draw(t("Escribe tu PIN", "Enter your PIN")); } }, 500); }
    function press(n) {
      if (left() > 0 || pin.length > 3) return; pin += n; draw(); if (pin.length < 4) return;
      if (pin === SC.get("sc-pin", DEMO_PIN)) { SC.set("sc-tries", 0); s.close(); return open(); }
      tries++; pin = ""; SC.set("sc-tries", tries);
      if (tries >= 5) { tries = 0; SC.set("sc-tries", 0); SC.set("sc-lock", Date.now() + 60000); draw(); return lockLoop(); }
      draw(t("Ese no es. Te quedan " + (5 - tries) + " intentos.", "Not that one. " + (5 - tries) + " tries left."));
    }
    s.el.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.dataset.n) press(b.dataset.n); else if ("del" in b.dataset) { pin = pin.slice(0, -1); draw(); } else if ("cancel" in b.dataset) s.close(); });
    s.el.addEventListener("keydown", function (e) { if (/^\d$/.test(e.key)) press(e.key); if (e.key === "Backspace") { pin = pin.slice(0, -1); draw(); } });
    draw(t("Escribe tu PIN", "Enter your PIN")); lockLoop();
  };

  /* ---------- shell ---------- */
  function NAV() { return [["home", "home", t("Inicio", "Home")], ["inbox", "in", t("Solicitudes", "Requests")], ["services", "star", t("Servicios", "Services")], ["photos", "img", t("Fotos", "Photos")], ["text", "edit", t("Textos", "Words")], ["specials", "heart", t("Especiales", "Specials")], ["spas", "pin", t("Ubicaciones", "Locations")], ["settings", "clock", t("Contacto y horario", "Contact and hours")], ["versions", "copy", t("Versiones", "Versions")]]; }
  var dirty = function () { return D && JSON.stringify(D) !== JSON.stringify(SC.C); };
  var fresh = function () { return SC.get("sc-requests", []).filter(function (r) { return r.st === "new"; }).length; };
  function open() {
    SC.closeAll(); D = SC.copy(SC.C); view = "home";
    if (!SC.get("sc-seeded", false)) {
      SC.set("sc-seeded", true); var now = Date.now(), l = SC.get("sc-requests", []);
      SC.set("sc-requests", l.concat([
        { id: "demo1", demo: true, type: "talk", about: "mist", st: "new", at: now - 36e5, name: "Marisol (ejemplo)", msg: "Tema: Bruma SELAH\nFecha: viernes\nHora: 10:00 AM" },
        { id: "demo2", demo: true, type: "talk", about: "events", st: "new", at: now - 9e7, name: "Ana (ejemplo)", msg: "Tema: Eventos y comunidad\nFecha: sábado\nHora: 2:00 PM" }]));
    }
    office = document.createElement("div"); office.id = "office"; office.setAttribute("role", "dialog"); office.setAttribute("aria-modal", "true"); office.setAttribute("aria-label", t("Panel", "Back office"));
    document.body.appendChild(office); document.body.classList.add("office-open"); document.documentElement.classList.add("locked");
    ["#picker", "#stage", "#client"].forEach(function (x) { $(x).inert = true; });
    office.addEventListener("click", click); office.addEventListener("input", input); office.addEventListener("change", change);
    draw(); $("#office h1").focus(); if (!SC.get("sc-tour", null)) welcome();
  }
  function close(force) {
    if (dirty() && !force) return ask(t("Tienes cambios sin guardar", "You have unsaved changes"), t("Si sales ahora, esos cambios se pierden.", "If you leave now, those changes are lost."), t("Salir sin guardar", "Leave without saving"), function () { close(true); });
    endTour(); office.remove(); office = null; D = null; document.body.classList.remove("office-open"); document.documentElement.classList.remove("locked");
    ["#picker", "#stage", "#client"].forEach(function (x) { $(x).inert = false; }); SC.render(); window.scrollTo(0, 0);
  }
  window.addEventListener("beforeunload", function (e) { if (office && dirty()) { e.preventDefault(); e.returnValue = ""; } });
  function draw(keep) {
    var N = NAV(), n = fresh(), cur = N.filter(function (x) { return x[0] === view; })[0] || ["more", "", t("Más", "More")], m = $("#office .o-main"), y = keep && m ? m.scrollTop : 0;
    var b = function (x) { return '<button type="button" data-go="' + x[0] + '"' + (x[0] === view ? ' aria-current="page"' : "") + ">" + ic(x[1]) + "<span>" + x[2] + "</span>" + (x[0] === "inbox" && n ? "<em>" + n + "</em>" : "") + "</button>"; };
    office.innerHTML = '<aside class="o-side"><img class="o-mono" src="images/logo-mono.webp" width="360" height="372" alt="Selah &amp; Covenant Wellness" draggable="false"><nav aria-label="' + t("Secciones", "Sections") + '">' + N.map(b).join("") + '</nav></aside><div class="o-main"><header class="o-top"><h1 tabindex="-1">' + cur[2] + '</h1><div><button type="button" class="o-ic" data-do="lang">' + (SC.lang === "es" ? "EN" : "ES") + '</button><button type="button" class="o-ic" data-do="help" aria-label="' + t("Ayuda", "Help") + '">' + ic("help") + '</button><button type="button" class="btn alt" data-do="exit">' + t("Ver tarjeta", "See card") + '</button></div></header><div class="o-body">' + strip() + (V[view] || V.home)() + '</div></div><nav class="o-tabs" aria-label="' + t("Secciones", "Sections") + '">' + N.slice(0, 4).map(b).join("") + '<button type="button" data-go="more"' + (N.slice(4).concat([["more"]]).some(function (x) { return x[0] === view; }) ? ' aria-current="page"' : "") + ">" + ic("gear") + "<span>" + t("Más", "More") + '</span></button></nav><div class="o-save" role="region" aria-label="' + t("Cambios", "Changes") + '"><p>' + t("Nada sale en la tarjeta hasta que guardes.", "Nothing shows on the card until you save.") + '</p><button type="button" class="btn alt" data-do="discard">' + t("Descartar", "Discard") + '</button><button type="button" class="btn" data-do="save">' + t("Guardar", "Save") + "</button></div>";
    $(".o-main", office).scrollTop = y; bar();
  }
  function bar() { office.classList.toggle("dirty", !!dirty()); }
  function ask(title, text, yes, fn, word) {
    var s = SC.sheet(title, "<p>" + text + "</p>" + (word ? '<div class="fields"><label>' + t("Escribe ", "Type ") + "<b>" + word + "</b>" + t(" para continuar", " to continue") + '<input data-word autocomplete="off" autocapitalize="characters"></label></div>' : "") + '<div class="send"><button type="button" class="btn alt" data-no>' + t("Cancelar", "Cancel") + '</button><button type="button" class="btn danger" data-yes' + (word ? " disabled" : "") + ">" + yes + "</button></div>", { host: office });
    s.el.addEventListener("input", function (e) { if (e.target.matches("[data-word]")) $("[data-yes]", s.el).disabled = e.target.value.trim().toUpperCase() !== word; });
    s.el.addEventListener("click", function (e) { e.stopPropagation(); if (e.target.closest("[data-no]")) s.close(); if (e.target.closest("[data-yes]")) { s.close(); fn(); } });
  }

  /* ---------- guided tour: opens every screen, lights up the real button and explains it ---------- */
  var wide = function () { return window.matchMedia("(min-width:960px)").matches; };
  function first() { return esc(SC.C.biz.owner.split(" ")[0]); }
  function part(id) { return SC.GUIDE().filter(function (c) { return c.id === id; })[0]; }
  function strip() {
    var c = part(view); if (!c || SC.get("sc-tips-off", false)) return "";
    return '<div class="o-guide"><p>' + c.line + '</p><button type="button" class="btn alt sm" data-tour="' + view + '">' + ic("help") + t("Enséñame", "Show me") + "</button></div>";
  }
  function welcome() {
    SC.set("sc-tour", { c: 0, i: 0 });
    var s = SC.sheet(t("Hola, ", "Hi, ") + SC.C.biz.owner.split(" ")[0], '<p class="big">' + t("Este es tu panel. Desde aquí cambias todo lo de tu tarjeta, tú misma, cuando quieras.", "This is your back office. From here you change everything on your card, yourself, any time.") + "</p><p>" + t("Te llevo de la mano por cada pantalla: te enseño el botón, te digo para qué sirve y cómo se usa. Toma unos 5 minutos y puedes parar cuando quieras. Después sigues donde te quedaste.", "I'll take you through every screen: I show you the button, tell you what it's for and how to use it. It takes about 5 minutes and you can stop any time. Later you pick up where you left off.") + '</p><div class="send one"><button type="button" class="btn big" data-tour="all">' + t("Empezar el recorrido", "Start the tour") + '</button><button type="button" class="btn alt" data-do="closehelp">' + t("Prefiero ver yo primero", "I'd rather look around first") + "</button></div>", { host: office });
    $('[data-tour="all"]', s.el).focus();
  }
  function help() {
    var G = SC.GUIDE(), p = SC.get("sc-tour", null) || { c: 0, i: 0 }, mid = !p.done && (p.c || p.i) && G[p.c];
    SC.sheet(t("¿Qué quieres aprender?", "What would you like to learn?"), '<div class="send one">' + (mid ? '<button type="button" class="btn big" data-tour="resume">' + t("Seguir donde me quedé: ", "Pick up where I left off: ") + mid.name + "</button>" : "") + '<button type="button" class="btn' + (mid ? " alt" : " big") + '" data-tour="all">' + t("El recorrido completo", "The full tour") + '</button></div><h3 class="o-h3">' + t("O solo una parte", "Or just one part") + '</h3><ul class="o-more">' + G.map(function (c) { return '<li><button type="button" data-tour="' + c.id + '"><span><b>' + c.name + "</b><small>" + (c.line || t("El menú, guardar y cambiar de idioma.", "The menu, saving and changing language.")) + "</small></span>" + ic("right") + "</button></li>"; }).join("") + '</ul><div class="o-hsw"><label class="sw"><input type="checkbox" role="switch" data-tips' + (SC.get("sc-tips-off", false) ? "" : " checked") + "><i></i><span>" + t("Enseñar la ayuda arriba de cada pantalla", "Show the help at the top of each screen") + "</span></label></div>", { host: office, onClose: function () { if (office && !tour) draw(1); } });
  }
  function relock() { document.documentElement.classList.add("locked"); }
  function startTour(id) {
    var G = SC.GUIDE(), p = SC.get("sc-tour", null) || {}, c = 0, i = 0, one = false;
    if (id === "resume") { c = p.c || 0; i = p.i || 0; } else if (id !== "all") { G.forEach(function (x, n) { if (x.id === id) c = n; }); one = true; }
    endTour(); tour = { c: c, i: i, one: one }; SC.closeAll(); relock();
    var el = document.createElement("div"); el.id = "tour"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "tour-t");
    el.innerHTML = '<div class="t-hole"></div><section class="t-card"></section>'; document.body.appendChild(el); tour.el = el; office.inert = true; office.classList.add("touring");
    el.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) ({ next: function () { step(1); }, back: function () { step(-1); }, skip: skip, end: function () { endTour(true); }, list: function () { endTour(); go("home"); } })[b.dataset.t](); });
    show();
  }
  function endTour(say) {
    if (!tour) return; tour.el.remove(); tour = null; if (!office) return;
    office.inert = false; office.classList.remove("t-save", "touring"); SC.closeAll(); relock(); draw(1); $("h1", office).focus({ preventScroll: true });
    if (say) SC.toast(t("El signo de pregunta te lo enseña otra vez.", "The question mark shows it to you again."));
  }
  function skip() { var G = SC.GUIDE(); if (tour.c >= G.length - 1) return finish(); tour.c++; tour.i = 0; show(); }
  function step(n) {
    var G = SC.GUIDE(); tour.i += n;
    if (tour.i < 0) { if (tour.one || !tour.c) tour.i = 0; else { tour.c--; tour.i = G[tour.c].steps.length - 1; } }
    if (tour.i >= G[tour.c].steps.length) { if (tour.one) return endTour(); if (tour.c === G.length - 1) return finish(); tour.c++; tour.i = 0; }
    show();
  }
  function finish() {
    SC.set("sc-tour", { done: true }); SC.closeAll(); relock(); office.classList.remove("t-save"); tour.end = true; view = "home"; draw();
    $(".t-card", tour.el).innerHTML = '<h2 id="tour-t" tabindex="-1">' + t("Eso es todo, ", "That's everything, ") + first() + '</h2><p>' + t("Ya conoces cada parte de tu panel. Empieza por la lista de lo que falta: presiona una línea y te lleva directo.", "You now know every part of your back office. Start with the list of what is left: press a line and it takes you right there.") + '</p><footer><button type="button" class="btn" data-t="list">' + t("Ver mi lista", "See my list") + "</button></footer>";
    spot($(".o-check", office)); $("#tour-t").focus({ preventScroll: true });
  }
  function show() {
    var G = SC.GUIDE(), c = G[tour.c], s = c.steps[tour.i], last = tour.i === c.steps.length - 1, key = s[0], x = null, k = NAV().map(function (n) { return n[0]; }).indexOf(c.view);
    if (!tour.one) SC.set("sc-tour", { c: tour.c, i: tour.i });
    SC.closeAll(); relock(); tab = "live";
    view = key === "@nav" && k > 3 && !wide() ? "more" : c.view; draw();
    office.classList.toggle("t-save", key === "@save");
    if (s[3] === "dish" && D.services[0]) dish(0);
    if (key === "@menu") x = $(wide() ? ".o-side nav" : ".o-tabs", office);
    else if (key === "@save") x = $(".o-save", office);
    else if (key === "@nav") x = $((wide() ? ".o-side" : k > 3 ? ".o-more" : ".o-tabs") + ' [data-go="' + c.view + '"]', office);
    else x = $(key, office);
    var where = key === "@nav" && k > 3 && !wide() ? '<p class="t-way">' + t("Lo encuentras en Más", "You'll find it under More") + "</p>" : "";
    $(".t-card", tour.el).innerHTML = '<header><span>' + c.name + ", " + t("paso ", "step ") + (tour.i + 1) + t(" de ", " of ") + c.steps.length + '</span><button type="button" class="t-x" data-t="end" aria-label="' + t("Cerrar el recorrido", "Close the tour") + '">' + ic("x") + "</button></header>" + (tour.one ? "" : '<div class="t-bar" aria-hidden="true">' + G.map(function (g, n) { return '<i><b style="transform:scaleX(' + (n < tour.c ? 1 : n > tour.c ? 0 : (tour.i + 1) / c.steps.length) + ')"></b></i>'; }).join("") + "</div>") + '<h2 id="tour-t" tabindex="-1">' + s[1] + "</h2><p>" + s[2] + "</p>" + where + '<footer>' + (tour.one || last || tour.c === G.length - 1 ? "" : '<button type="button" class="lnk" data-t="skip">' + t("Saltar parte", "Skip part") + "</button>") + (tour.i || (!tour.one && tour.c) ? '<button type="button" class="btn alt" data-t="back">' + t("Atrás", "Back") + "</button>" : "") + '<button type="button" class="btn" data-t="next">' + (last ? (tour.one ? t("Listo", "Done") : tour.c === G.length - 1 ? t("Terminar", "Finish") : t("Sigue: ", "Next: ") + G[tour.c + 1].name) : t("Siguiente", "Next")) + "</button></footer>";
    spot(x); $("#tour-t").focus({ preventScroll: true });
  }
  /* put the light on the button and the explanation beside it, never on top of it */
  function spot(x) {
    tour.x = x; var hole = $(".t-hole", tour.el), card = $(".t-card", tour.el), W = window.innerWidth, H = window.innerHeight, w = Math.min(420, W - 20), g = 12, P = 6;
    card.style.width = w + "px"; var h = card.offsetHeight;
    hole.classList.toggle("none", !x);
    if (!x) { card.style.left = (W - w) / 2 + "px"; card.style.top = (H - h) / 2 + "px"; return; }
    var box = x.closest(".o-main,.sheet-b"), sheet = x.closest(".sheet-box"), head = box ? (sheet ? box.getBoundingClientRect().top : $(".o-top", office).offsetHeight) : 0;
    if (x.closest(".o-top")) box = null;
    var r = x.getBoundingClientRect(), low = H - h - g * 2 - P;
    if (box) { var room = low - head - g, want = head + g + P + Math.max(0, Math.min((room - r.height) / 2, 60)); box.scrollTop += r.top - want; r = x.getBoundingClientRect(); }
    var top = Math.max(r.top - P, 4), bot = Math.min(r.bottom + P, H - 4), L = Math.max(r.left - P, 4), R = Math.min(r.right + P, W - 4), cy, cx = Math.max(10, Math.min(L, W - w - 10));
    if (x.closest(".o-side")) { cx = R + 16; cy = Math.max(g, Math.min(top, H - h - g)); }
    else if (bot + g + h <= H - 8) cy = bot + g;
    else if (top - g - h >= 8) cy = top - g - h;
    else { cy = H - h - g; bot = Math.min(bot, cy - g); }
    hole.style.cssText = "left:" + L + "px;top:" + top + "px;width:" + (R - L) + "px;height:" + Math.max(20, bot - top) + "px";
    card.style.left = cx + "px"; card.style.top = cy + "px";
  }
  window.addEventListener("resize", function () { if (tour) tour.end ? spot($(".o-check", office)) : show(); });
  document.addEventListener("keydown", function (e) {
    if (!tour) return; e.stopPropagation();
    if (e.key === "Escape") { e.preventDefault(); endTour(true); } else if (!tour.end && e.key === "ArrowRight") step(1); else if (!tour.end && e.key === "ArrowLeft") step(-1);
    else if (e.key === "Tab") { var B = $$("button", tour.el), a = document.activeElement; if (e.shiftKey ? a === B[0] || a.id === "tour-t" : a === B[B.length - 1]) { e.preventDefault(); (e.shiftKey ? B[B.length - 1] : B[0]).focus(); } }
  }, true);

  /* ---------- fields: data-b is the path inside the draft ---------- */
  function at(p) { return p.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, D); }
  function put(p, v) { var a = p.split("."), k = a.pop(); a.reduce(function (o, x) { return o[x]; }, D)[k] = v; }
  function F(label, p, o) { o = o || {}; var v = at(p); return '<label class="f"><span>' + label + "</span>" + (o.area ? '<textarea rows="' + o.area + '" data-b="' + p + '">' + esc(v) + "</textarea>" : '<input data-b="' + p + '" type="' + (o.type || "text") + '" value="' + esc(v == null ? "" : v) + '"' + (o.attr || "") + ">") + "</label>"; }
  function SW(p, a, b, label) { var v = !!at(p); return '<label class="sw"><input type="checkbox" role="switch" data-b="' + p + '"' + (v ? " checked" : "") + ' aria-label="' + esc(label || a) + '"><i></i><span data-a="' + esc(a) + '" data-z="' + esc(b) + '">' + (v ? a : b) + "</span></label>"; }
  function two(p, area) { return '<div class="two">' + F("Español", p + ".es", { area: area }) + F("English", p + ".en", { area: area }) + "</div>"; }

  function week(path, H) {
    var sel = function (p, v) { var o = ""; for (var m = 0; m < 1440; m += 30) { var h = ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + m % 60).slice(-2); o += '<option value="' + h + '"' + (h === v ? " selected" : "") + ">" + SC.ampm(h) + "</option>"; } return '<select data-b="' + p + '" aria-label="' + (/o$/.test(p) ? t("Abre", "Opens") : t("Cierra", "Closes")) + '">' + o + "</select>"; };
    return '<ul class="o-hrs">' + [1, 2, 3, 4, 5, 6, 0].map(function (i) { var h = H[i]; return '<li><label class="sw"><input type="checkbox" role="switch" data-day="' + path + "." + i + '"' + (h && h.o ? " checked" : "") + "><i></i><span>" + SC.day(i) + "</span></label>" + (h && h.o ? "<div>" + sel(path + "." + i + ".o", h.o) + "<span>" + t("a", "to") + "</span>" + sel(path + "." + i + ".c", h.c) + "</div>" : "<em>" + (h === "call" ? t("Sale: llama para confirmar", "Shows: call to confirm") : t("Cerrado", "Closed")) + "</em>") + "</li>"; }).join("") + "</ul>";
  }

  /* ---------- views ---------- */
  var ago = function (x) { return new Date(x).toLocaleString(SC.lang === "es" ? "es-US" : "en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true }).replace(/a\.?\s?m\.?/i, "AM").replace(/p\.?\s?m\.?/i, "PM"); };
  var V = {
    home: function () {
      var S = SC.get("sc-stats", []).filter(function (x) { return x[0] > Date.now() - days * 864e5; }), c = function (k) { return S.filter(function (x) { return x[1] === k; }).length; };
      var R = SC.get("sc-requests", []).filter(function (r) { return !r.demo && r.at > Date.now() - days * 864e5; }).length;
      var K = [["service", t("Vieron un servicio", "Looked at a service")], ["contact", t("Abrieron tus mensajes", "Opened your messages")], ["dm", "Instagram"], ["talk", t("Buscaron una fecha", "Looked for a date")], ["map", t("Ubicaciones", "Locations")], ["breathe", t("Respiraron un minuto", "Took a breathing minute")], ["shop", t("Fueron a doTERRA", "Went to doTERRA")], ["share", t("Compartieron", "Shared it")]].map(function (x) { return [x[1], c(x[0])]; }).sort(function (a, b) { return b[1] - a[1]; }), mx = Math.max(1, K[0][1]);
      var b = SC.C.biz, C = [[t("Añade tu teléfono o WhatsApp", "Add your phone or WhatsApp"), !!(b.phone || b.wa), "settings"], [t("Añade tu correo", "Add your email"), !!b.email, "settings"], [t("Decide si pones precios", "Decide whether to show prices"), SC.C.services.some(function (s) { return s.price; }), "services"], [t("Confirma los spas y sus horarios", "Confirm the spas and their hours"), SC.get("sc-spas-ok", false), "spas"], [t("Cambia el PIN de prueba", "Change the preview PIN"), !!SC.get("sc-pin", null), "settings"], [t("Sube una foto o un video tuyo", "Upload a photo or video of yours"), /"up:/.test(JSON.stringify(SC.C)), "photos"]];
      var left = C.filter(function (x) { return !x[1]; }).length;
      return '<div class="seg">' + [7, 30].map(function (d) { return '<button type="button" data-days="' + d + '" aria-pressed="' + (d === days) + '">' + t("Últimos " + d + " días", "Last " + d + " days") + "</button>"; }).join("") + '</div><dl class="o-num"><div><dt>' + t("Visitas", "Views") + "</dt><dd>" + c("view") + "</dd></div><div><dt>" + t("Contactos guardados", "Contacts saved") + "</dt><dd>" + c("save") + "</dd></div><div><dt>" + t("Solicitudes", "Requests") + "</dt><dd>" + R + '</dd></div></dl><div class="o-cols"><section><h2>' + t("Qué botones usan", "Which buttons they use") + '</h2><ul class="o-bars">' + K.map(function (k) { return "<li><span>" + k[0] + "</span><b>" + k[1] + '</b><i style="transform:scaleX(' + k[1] / mx + ')"></i></li>'; }).join("") + "</ul></section>" + '<section class="o-check"><h2>' + (left ? t("Para dejarla lista", "To get it ready") : t("Todo listo", "All set")) + "</h2><ul>" + C.map(function (x) { return '<li class="' + (x[1] ? "ok" : "") + '"><button type="button" data-go="' + x[2] + '"><i></i>' + x[0] + "</button></li>"; }).join("") + "</ul></section></div><p class=\"fine\">" + t("Vista de prueba: los números y los cambios viven solo en este navegador. Cuando escojas tu diseño, el panel pasa a una cuenta segura y funciona desde cualquier teléfono.", "Preview: numbers and changes live only in this browser. Once you pick your design, the back office moves to a secure account and works from any phone.") + "</p>";
    },
    inbox: function () {
      var L = SC.get("sc-requests", []), S = [["new", t("Nuevo", "New")], ["ok", t("Confirmado", "Confirmed")], ["done", t("Terminado", "Done")]];
      if (!L.length) return '<div class="o-empty">' + ic("in") + "<h2>" + t("Todavía no hay solicitudes", "No requests yet") + "</h2><p>" + t("Cuando alguien escoja un día desde la tarjeta, aparece aquí.", "When someone picks a day on the card, it shows up here.") + "</p></div>";
      return (L.some(function (r) { return r.demo; }) ? '<div class="o-demo"><p>' + t("Los que dicen ejemplo son de muestra.", "The ones marked ejemplo are samples.") + '</p><button type="button" class="btn alt sm" data-do="cleardemo">' + t("Borrar ejemplos", "Clear samples") + "</button></div>" : "") + '<ul class="o-req">' + L.map(function (r) { return '<li class="' + r.st + '"><header><b>' + esc(r.name || t("Sin nombre", "No name")) + "</b><span>" + (SC.serv(r.about) ? esc(SC.serv(r.about)[SC.lang].t) + ", " : "") + ago(r.at) + "</span>" + (r.total ? "<strong>" + esc(r.total) + "</strong>" : "") + "</header><pre>" + esc(r.msg) + '</pre><footer><div class="o-st seg">' + S.map(function (s) { return '<button type="button" data-st="' + s[0] + '" data-id="' + r.id + '" aria-pressed="' + (r.st === s[0]) + '">' + s[1] + "</button>"; }).join("") + '</div><button type="button" class="o-ic" data-rmreq="' + r.id + '" aria-label="' + t("Borrar", "Delete") + '">' + ic("trash") + "</button></footer></li>"; }).join("") + "</ul>";
    },
    services: function () {
      return '<div class="o-tb"><p>' + t("El precio es opcional. Si lo dejas vacío, no sale.", "The price is optional. Leave it empty and it doesn't show.") + '</p><button type="button" class="btn sm" data-do="addserv">' + ic("plus") + t("Añadir servicio", "Add a service") + '</button></div><ul class="o-list">' + D.services.map(function (p, i) { return '<li class="o-row">' + (p.img ? '<img src="' + esc(SC.pic(p.img, 1)) + '" alt="">' : '<span class="noimg">' + ic("img") + "</span>") + '<button type="button" class="nm" data-dish="' + i + '"><b>' + esc(p[SC.lang].t || p.es.t || t("Servicio nuevo", "New service")) + "</b><span>" + t("Editar", "Edit") + '</span></button><label class="pr"><span class="vh">' + t("Precio de ", "Price of ") + esc(p[SC.lang].t) + '</span><input data-b="services.' + i + '.price" value="' + esc(p.price) + '" placeholder="' + t("Precio", "Price") + '"></label>' + SW("services." + i + ".on", t("Visible", "Live"), t("Oculto", "Hidden"), p[SC.lang].t) + "</li>"; }).join("") + "</ul>";
    },
    spas: function () {
      return '<div class="o-tb"><p>' + t("Cada lugar sale con su mapa, su teléfono y su horario.", "Each place shows with its map, phone and hours.") + '</p><button type="button" class="btn sm" data-do="addspa">' + ic("plus") + t("Añadir lugar", "Add a place") + '</button></div>' + D.stockists.map(function (s, i) { var p = "stockists." + i; return '<section class="o-sec o-spa"><header class="o-sh"><h2>' + esc(s.name || t("Lugar nuevo", "New place")) + "</h2>" + SW(p + ".on", t("Visible", "Live"), t("Oculto", "Hidden"), s.name) + '<button type="button" class="o-ic" data-rmspa="' + i + '" aria-label="' + t("Borrar", "Delete") + '">' + ic("trash") + '</button></header><div class="two">' + F(t("Nombre", "Name"), p + ".name") + F(t("Teléfono", "Phone"), p + ".phone", { type: "tel" }) + F(t("Calle y suite", "Street and suite"), p + ".street") + F(t("Ciudad, estado y código", "City, state and ZIP"), p + ".city") + "</div>" + week(p + ".hours", s.hours) + "</section>"; }).join("");
    },
    photos: function () {
      var G = D.gallery, n = G.filter(function (g) { return g.trash; }).length;
      return '<label class="o-drop">' + ic("up") + "<b>" + t("Subir fotos o videos", "Upload photos or videos") + "</b><span>" + t("Fotos de cualquier tamaño, videos hasta 80 MB", "Photos of any size, videos up to 80 MB") + '</span><input type="file" accept="image/*,video/*" multiple data-up="gallery"></label><div class="seg"><button type="button" data-tab="live" aria-pressed="' + (tab === "live") + '">' + t("Galería", "Gallery") + " (" + (G.length - n) + ')</button><button type="button" data-tab="trash" aria-pressed="' + (tab === "trash") + '">' + t("Papelera", "Trash") + " (" + n + ')</button></div>' +
        ('<ul class="o-grid">' + G.map(function (g, i) { if (!!g.trash !== (tab === "trash")) return ""; return '<li class="o-ph">' + (g.video ? '<video src="' + esc(SC.pic(g.src)) + '"' + (g.poster ? ' poster="' + esc(g.poster) + '"' : "") + ' muted playsinline preload="metadata" controls></video>' : '<img src="' + esc(SC.pic(g.src, 1)) + '" alt="">') + (g.trash ? '<div class="o-pa"><button type="button" class="btn alt sm" data-gr="' + i + '">' + t("Recuperar", "Restore") + '</button><button type="button" class="btn danger sm" data-gx="' + i + '">' + t("Borrar", "Delete") + "</button></div>" : '<div class="o-pf">' + F("Español", "gallery." + i + ".es") + F("English", "gallery." + i + ".en") + '</div><div class="o-pa">' + SW("gallery." + i + ".on", t("Visible", "Live"), t("Oculta", "Hidden")) + '<button type="button" class="o-ic" data-gu="' + i + '" aria-label="' + t("Mover al principio", "Move to the front") + '">' + ic("up") + '</button><button type="button" class="o-ic" data-gt="' + i + '" aria-label="' + t("A la papelera", "Move to trash") + '">' + ic("trash") + "</button></div>") + "</li>"; }).join("") + "</ul>" + (tab === "trash" && !n ? '<div class="o-empty">' + ic("trash") + "<h2>" + t("La papelera está vacía", "Trash is empty") + "</h2></div>" : ""));
    },
    text: function () { var L = { role: t("Tu título", "Your title"), tagline: t("Frase principal", "Main line"), intro: t("Presentación", "Introduction"), mission: t("Tu misión", "Your mission"), servTitle: t("Título de los servicios", "Services title"), whereTitle: t("Título de dónde comprar", "Where to buy title"), galleryTitle: t("Título de las fotos", "Photos title"), pauseTitle: t("Título de la pausa", "Pause title"), pauseText: t("Texto de la pausa", "Pause text"), faith: t("Frase del final", "Closing line") }; return Object.keys(L).map(function (k) { return '<section class="o-sec"><h2>' + L[k] + "</h2>" + two("text." + k, /intro|Text|mission|faith/.test(k) ? 3 : 2) + "</section>"; }).join("") + '<section class="o-sec"><h2>' + t("Reseñas", "Reviews") + "</h2>" + D.reviews.map(function (r, i) { return '<div class="o-rv">' + F(t("Nombre", "Name"), "reviews." + i + ".name") + two("reviews." + i, 3) + "</div>"; }).join("") + "</section>"; },
    specials: function () { return '<div class="o-tb"><p>' + t("Salen arriba de los servicios mientras estén visibles.", "They show above the services while they are live.") + '</p><button type="button" class="btn sm" data-do="addspecial">' + ic("plus") + t("Añadir especial", "Add a special") + '</button></div><ul class="o-list">' + D.specials.map(function (s, i) { var p = "specials." + i; return '<li class="o-sp"><header><b>' + esc(s[SC.lang].t || t("Especial nuevo", "New special")) + "</b>" + SW(p + ".on", t("Visible", "Live"), t("Oculto", "Hidden")) + '<button type="button" class="o-ic" data-rmsp="' + i + '" aria-label="' + t("Borrar", "Delete") + '">' + ic("trash") + '</button></header><div class="two">' + F(t("Nombre en español", "Name in Spanish"), p + ".es.t") + F(t("Nombre en inglés", "Name in English"), p + ".en.t") + F(t("Detalles en español", "Details in Spanish"), p + ".es.d", { area: 2 }) + F(t("Detalles en inglés", "Details in English"), p + ".en.d", { area: 2 }) + F(t("Precio", "Price"), p + ".price") + F(t("Último día (opcional)", "Last day (optional)"), p + ".end", { type: "date" }) + "</div></li>"; }).join("") + "</ul>"; },
    settings: function () {
      return '<section class="o-sec"><h2>' + t("Tu contacto", "Your contact") + "</h2><p>" + t("Lo que dejes vacío no sale en la tarjeta. Mientras no haya teléfono, los mensajes van a tu Instagram.", "Anything left empty doesn't show on the card. Until there's a phone, messages go to your Instagram.") + '</p><div class="two">' + F(t("Teléfono", "Phone"), "biz.phone", { type: "tel" }) + F("WhatsApp", "biz.wa", { type: "tel" }) + F(t("Correo", "Email"), "biz.email", { type: "email" }) + F(t("Tu nombre en la tarjeta", "Your name on the card"), "biz.owner") + F("Instagram", "biz.ig", { type: "url" }) + F(t("Enlace para mensajes de Instagram", "Instagram message link"), "biz.dm", { type: "url" }) + '</div></section><section class="o-sec"><h2>' + t("¿Estás en pausa?", "Taking a pause?") + "</h2>" + SW("away.on", t("Aviso encendido", "Notice is on"), t("Aviso apagado", "Notice is off")) + two("away") + '</section><section class="o-sec"><h2>' + t("Tu horario", "Your hours") + "</h2><p>" + t("Enciéndelo si quieres que salga en la tarjeta y limite los días que pueden escoger.", "Turn it on to show it on the card and limit the days people can pick.") + "</p>" + SW("talk.on", t("Horario visible", "Hours are showing"), t("Horario apagado", "Hours are off")) + week("hours", D.hours) + '</section><section class="o-sec"><h2>PIN</h2><div class="o-pin"><label class="f"><span>' + t("PIN nuevo, 4 números", "New PIN, 4 digits") + '</span><input id="newpin" inputmode="numeric" maxlength="4" autocomplete="off"></label><button type="button" class="btn" data-do="pin">' + t("Cambiar PIN", "Change PIN") + '</button></div><p class="fine">' + t("Para entrar desde tu tarjeta, mantén presionado el logo cinco segundos.", "To get in from your card, press and hold the logo for five seconds.") + "</p></section>";
    },
    versions: function () { var L = SC.get("sc-versions", []); return (L.length ? '<ul class="o-list">' + L.map(function (v, i) { return '<li class="o-ver"><div><b>' + ago(v.at) + "</b><span>" + t("Así estaba antes de guardar", "How it was before you saved") + '</span></div><button type="button" class="btn alt sm" data-restore="' + i + '">' + t("Restaurar", "Restore") + "</button></li>"; }).join("") + "</ul>" : '<div class="o-empty">' + ic("copy") + "<h2>" + t("Todavía no hay versiones", "No versions yet") + "</h2><p>" + t("Guarda un cambio y la versión anterior queda aquí.", "Save a change and the previous version stays here.") + "</p></div>") + '<section class="o-sec"><h2>' + t("Empezar de nuevo", "Start over") + "</h2><p>" + t("Vuelve al contenido original. Lo que tienes ahora queda guardado como versión.", "Goes back to the original content. What you have now is kept as a version.") + '</p><button type="button" class="btn danger" data-do="reset">' + t("Restablecer la tarjeta", "Reset the card") + "</button></section>"; },
    more: function () { return '<ul class="o-more">' + NAV().slice(4).map(function (x) { return '<li><button type="button" data-go="' + x[0] + '">' + ic(x[1]) + "<span><b>" + x[2] + "</b><small>" + part(x[0]).line + "</small></span>" + ic("right") + "</button></li>"; }).join("") + "</ul>"; }
  };

  /* ---------- service editor ---------- */
  function dish(i) {
    var P = "services." + i, p = D.services[i];
    var s = SC.sheet(p[SC.lang].t || t("Servicio nuevo", "New service"), '<div class="o-dish">' + (p.img ? '<img src="' + esc(SC.pic(p.img, 1)) + '" alt="">' : "") + '<label class="btn alt sm">' + ic("img") + t("Cambiar foto", "Change photo") + '<input class="vh" type="file" accept="image/*" data-up="dish" data-i="' + i + '"></label></div><div class="two">' + F(t("Nombre en español", "Name in Spanish"), P + ".es.t") + F(t("Nombre en inglés", "Name in English"), P + ".en.t") + F(t("Línea corta en español", "Short line in Spanish"), P + ".es.s") + F(t("Línea corta en inglés", "Short line in English"), P + ".en.s") + F(t("Descripción en español", "Description in Spanish"), P + ".es.d", { area: 4 }) + F(t("Descripción en inglés", "Description in English"), P + ".en.d", { area: 4 }) + F(t("Precio (opcional)", "Price (optional)"), P + ".price") + F(t("Enlace de tienda (opcional)", "Store link (optional)"), P + ".link", { type: "url" }) + '</div><div class="o-dsw">' + SW(P + ".on", t("Visible", "Live"), t("Oculto", "Hidden")) + SW(P + ".star", t("Destacado en la tarjeta", "Featured on the card"), t("Solo al coordinar", "Only when setting a time")) + '</div><div class="send"><button type="button" class="btn danger" data-rmdish="' + i + '">' + t("Borrar", "Delete") + '</button><button type="button" class="btn" data-ok>' + t("Listo", "Done") + "</button></div>", { host: office, onClose: function () { if (office) draw(1); } });
    s.el.addEventListener("click", function (e) { if (e.target.closest("[data-ok]")) s.close(); });
  }

  /* ---------- events ---------- */
  function input(e) {
    var x = e.target, p = x.dataset.b; if (!p) return;
    if (x.type === "checkbox") return;
    put(p, x.value);
    bar();
  }
  function change(e) {
    var x = e.target;
    if (x.dataset.b && x.type === "checkbox") { var v = x.checked; put(x.dataset.b, v); var s = x.parentNode.querySelector("span"); s.textContent = x.checked ? s.dataset.a : s.dataset.z; bar(); }
    if ("tips" in x.dataset) SC.set("sc-tips-off", !x.checked);
    if (x.dataset.day) { put(x.dataset.day, x.checked ? { o: "09:00", c: "17:00" } : null); draw(1); var n = $('[data-day="' + x.dataset.day + '"]', office); if (n) n.focus(); }
    if (x.dataset.up) {
      var files = [].slice.call(x.files), which = x.dataset.up, i = +x.dataset.i; if (!files.length) return; SC.toast(t("Subiendo", "Uploading"));
      files.reduce(function (c, f) { return c.then(function () { return upload(f).then(function (r) { if (!D) return; if (which === "dish") D.services[i].img = r.src; else D.gallery.unshift({ id: r.src.slice(3), src: r.src, video: r.video, es: "", en: "", on: true }); }); }); }, Promise.resolve()).then(function () { SC.toast(t("Listo. Presiona Guardar para publicarlo.", "Done. Press Save to publish it.")); }, function (m) { SC.toast(typeof m === "string" ? m : t("No se pudo subir. Inténtalo otra vez.", "Upload failed. Try again.")); }).then(function () { if (!office) return; if (which === "dish") { SC.closeAll(); document.documentElement.classList.add("locked"); dish(i); } else { tab = "live"; draw(1); } });
    }
  }
  function snapshot(c) { var L = SC.get("sc-versions", []); L.unshift({ at: Date.now(), c: c }); return SC.set("sc-versions", L.slice(0, 12)); }
  function save(c) {
    if (c.services.some(function (p) { return !(p.es.t.trim() || p.en.t.trim()); })) return SC.toast(t("Hay un servicio sin nombre.", "One service has no name."));
    if (c.stockists.some(function (p) { return !p.name.trim(); })) return SC.toast(t("Hay un lugar sin nombre.", "One place has no name."));
    if ([c.hours].concat(c.stockists.map(function (s) { return s.hours; })).some(function (H) { return H.some(function (h) { return h && h.o && h.c <= h.o; }); })) return SC.toast(t("La hora de cierre tiene que ser después de abrir.", "Closing time has to be after opening."));
    if ([c.biz.phone, c.biz.wa].concat(c.stockists.map(function (s) { return s.phone; })).some(function (p) { return p && !/^1?\d{10}$/.test(String(p).replace(/\D/g, "")); })) return SC.toast(t("Revisa los teléfonos: van 10 números.", "Check the phone numbers: they need 10 digits."));
    if (c.biz.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c.biz.email)) return SC.toast(t("Revisa el correo.", "Check the email address."));
    if ([c.biz.ig, c.biz.dm].concat(c.services.map(function (s) { return s.link; }).filter(Boolean)).some(function (u) { return !/^https:\/\//.test(u); })) return SC.toast(t("Los enlaces tienen que empezar con https://", "Links have to start with https://"));
    snapshot(SC.copy(SC.C)); if (view === "spas") SC.set("sc-spas-ok", true);
    if (!SC.saveContent(c)) return SC.toast(t("No se pudo guardar en este navegador.", "This browser could not save it."));
    document.documentElement.classList.add("locked"); D = SC.copy(SC.C); sweep(); draw(1); SC.toast(t("Guardado. Ya sale en la tarjeta.", "Saved. It is on the card now."));
  }
  function req(fn) { SC.set("sc-requests", fn(SC.get("sc-requests", []))); draw(1); }
  function go(v) { view = v; draw(); $("h1", office).focus({ preventScroll: true }); }
  var DO = {
    exit: function () { close(); }, save: function () { save(D); }, lang: function () { SC.setLang(SC.lang === "es" ? "en" : "es"); document.documentElement.classList.add("locked"); draw(1); },
    discard: function () { D = SC.copy(SC.C); draw(1); SC.toast(t("Cambios descartados", "Changes discarded")); },
    help: help, closehelp: function () { SC.closeAll(); relock(); },
    cleardemo: function () { req(function (L) { return L.filter(function (r) { return !r.demo; }); }); },
    addserv: function () { D.services.push({ id: "s" + Date.now().toString(36), kind: "ask", on: true, star: true, price: "", img: "", color: "#8a4a55", link: "", es: { t: "", s: "", d: "" }, en: { t: "", s: "", d: "" } }); draw(1); dish(D.services.length - 1); },
    addspa: function () { D.stockists.push({ id: "p" + Date.now().toString(36), on: true, name: "", street: "", city: "", phone: "", ig: "", hours: [null, null, null, null, null, null, null] }); draw(); var n = $$(".o-spa", office).pop(); n.scrollIntoView(); $("input[type=text]", n).focus(); },
    addspecial: function () { D.specials.unshift({ id: "s" + Date.now().toString(36), on: true, end: "", price: "", es: { t: "", d: "" }, en: { t: "", d: "" } }); draw(); var f = $(".o-sp input[type=text]", office); if (f) f.focus(); },
    pin: function () { var v = $("#newpin", office).value; if (!/^\d{4}$/.test(v)) return SC.toast(t("El PIN lleva 4 números.", "The PIN needs 4 digits.")); SC.set("sc-pin", v); $("#newpin", office).value = ""; SC.toast(t("PIN cambiado", "PIN changed")); },
    reset: function () { ask(t("Restablecer la tarjeta", "Reset the card"), t("Se quitan todos tus cambios de textos, servicios, fotos y horario.", "This removes all your changes to words, services, photos and hours."), t("Restablecer", "Reset"), function () { save(SC.copy(window.SC_DEFAULTS)); }, t("RESTABLECER", "RESET")); }
  };
  function click(e) {
    var b = e.target.closest("button"); if (!b) return; var d = b.dataset;
    if (d.tour) startTour(d.tour);
    else if (d.do) DO[d.do]();
    else if (d.go && !b.classList.contains("nav")) go(d.go);
    else if (d.days) { days = +d.days; draw(1); }
    else if (d.st) req(function (L) { L.forEach(function (r) { if (r.id === d.id) r.st = d.st; }); return L; });
    else if (d.rmreq) ask(t("Borrar esta solicitud", "Delete this request"), t("No se puede recuperar.", "It can't be recovered."), t("Borrar", "Delete"), function () { req(function (L) { return L.filter(function (r) { return r.id !== d.rmreq; }); }); });
    else if (d.dish) dish(+d.dish);
    else if (d.rmdish) { D.services.splice(+d.rmdish, 1); SC.closeAll(); document.documentElement.classList.add("locked"); SC.toast(t("Servicio quitado. Descartar lo devuelve.", "Service removed. Discard brings it back.")); }
    else if (d.rmspa) { D.stockists.splice(+d.rmspa, 1); draw(1); SC.toast(t("Lugar quitado. Descartar lo devuelve.", "Place removed. Discard brings it back.")); }
    else if (d.rmsp) { D.specials.splice(+d.rmsp, 1); draw(1); }
    else if (d.tab) { tab = d.tab; draw(1); }
    else if (d.gt) { D.gallery[d.gt].trash = true; draw(1); SC.toast(t("En la papelera", "In the trash")); }
    else if (d.gr) { delete D.gallery[d.gr].trash; draw(1); }
    else if (d.gx) ask(t("Borrar para siempre", "Delete for good"), t("Se borra al guardar. Las versiones anteriores la conservan.", "It is deleted when you save. Earlier versions keep it."), t("Borrar", "Delete"), function () { D.gallery.splice(+d.gx, 1); draw(1); });
    else if (d.gu) { D.gallery.unshift(D.gallery.splice(+d.gu, 1)[0]); draw(1); }
    else if (d.restore) { var v = SC.get("sc-versions", [])[+d.restore]; ask(t("Restaurar esta versión", "Restore this version"), t("La tarjeta vuelve a como estaba el ", "The card goes back to how it was on ") + ago(v.at) + t(". Lo de ahora queda guardado como otra versión.", ". What you have now is kept as another version."), t("Restaurar", "Restore"), function () { save(Object.assign(SC.copy(window.SC_DEFAULTS), v.c)); }); }
  }
})();
