/* Da Royal Room card proposal. (c) 2026 Finesse Media LLC. All rights reserved. */
(function(){
  var WA = "https://wa.me/14079609004?text=";
  var SMS = "sms:+14079609004?&body=";
  var M_WA = "https://wa.me/13868378636?text=";
  var M_SMS = "sms:+13868378636?&body=";
  var CARD_URL = "https://okunami.pro/proposals/da-royal-room/";
  var VAGARO_BOOK = "https://www.vagaro.com/daroyalroom/book-now";
  /* Direct booking link for each Vagaro service, keyed by Vagaro service ID.
     Create them in Mely's Vagaro account (Vagaro Links, one per service) and paste each URL here:
     that service's Book button then opens straight to it. Until a link is added, Book opens her
     booking page with the service named at the top so the client knows what to pick. */
  var VAGARO_LINKS = {
    /* "30097486": "", Post-op massage */
  };
  /* Mely's hours from Vagaro, by weekday (0 = Sunday): [open, close] in 24h, null = closed */
  var HOURS = {0:null, 1:[10,17], 2:[9,16], 3:[10,15], 4:[8,15], 5:[10,18], 6:[8,11]};
  var names = window.LOOK_NAMES || {}, notes = window.LOOK_NOTES || {};

  /* ---------- picker ---------- */
  var tabs = document.querySelectorAll(".tab"), pick = document.getElementById("pickBtn"), pickSms = document.getElementById("pickSms"), note = document.getElementById("note");
  function show(id){
    tabs.forEach(function(t){ t.setAttribute("aria-selected", t.dataset.look === id ? "true" : "false"); });
    document.querySelectorAll(".card").forEach(function(c){
      c.hidden = c.id !== id;
      c.querySelectorAll("video[autoplay]").forEach(function(v){
        if(c.hidden){ try{ v.pause(); }catch(e){} }
        else { var p = v.play(); if(p && p.catch) p.catch(function(){}); }
      });
    });
    note.textContent = notes[id] || "";
    var msg = "Hi Angel, this is Mely Recio from Da Royal Room. I want the " + names[id] + " look for my vCard.";
    pick.href = WA + encodeURIComponent(msg); pickSms.href = SMS + encodeURIComponent(msg);
    document.body.dataset.look = id;
    try{ localStorage.setItem("drr-look", id); }catch(e){}
    setPickH();
    var act = document.querySelector('.tab[aria-selected="true"]');
    if(act && act.scrollIntoView){ try{ act.scrollIntoView({block:"nearest", inline:"center"}); }catch(e){} }
  }
  tabs.forEach(function(t){ t.addEventListener("click", function(){ show(t.dataset.look); window.scrollTo({top:0}); }); });
  function setPickH(){ var h = document.querySelector(".picker").offsetHeight; document.documentElement.style.setProperty("--pickH", h + "px"); }
  window.addEventListener("resize", setPickH);
  var start = "l1"; try{ start = localStorage.getItem("drr-look") || "l1"; }catch(e){}
  if(location.hash && names[location.hash.slice(1)]) start = location.hash.slice(1);
  if(!names[start]) start = "l1";
  show(start);

  /* ---------- Get your own vCard (to Angel, English always) ---------- */
  var own = "Hi Angel, I really like the vCard you made for Mely Recio, and I would like you to create one for me as well. Please contact me at your earliest convenience. Thank you!";
  document.querySelectorAll("[data-own]").forEach(function(a){ a.href = WA + encodeURIComponent(own); });
  document.querySelectorAll("[data-own-sms]").forEach(function(a){ a.href = SMS + encodeURIComponent(own); });

  /* ---------- open now / today (Orange City time) ---------- */
  function flNow(){
    try{
      var p = new Intl.DateTimeFormat("en-US", {timeZone:"America/New_York", weekday:"short", hour:"numeric", minute:"numeric", hour12:false}).formatToParts(new Date());
      var o = {}; p.forEach(function(x){ o[x.type] = x.value; });
      var d = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday);
      return {day:d, h:(+o.hour % 24) + (+o.minute)/60};
    }catch(e){ var n = new Date(); return {day:n.getDay(), h:n.getHours()+n.getMinutes()/60}; }
  }
  function ampm(h){ return (h % 12 || 12) + ":00 " + (h < 12 ? "AM" : "PM"); }
  function nowText(es){
    var n = flNow(), t = HOURS[n.day];
    if(t && n.h >= t[0] && n.h < t[1]) return es ? "Abierto ahora · hasta las " + ampm(t[1]) : "Open now · until " + ampm(t[1]);
    var dn = es ? ["el domingo","el lunes","el martes","el miércoles","el jueves","el viernes","el sábado"] : ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    if(t && n.h < t[0]) return es ? "Cerrado ahora · abre hoy a las " + ampm(t[0]) : "Closed now · opens today at " + ampm(t[0]);
    for(var i=1;i<=7;i++){ var d = (n.day+i)%7; if(HOURS[d]) return es ? "Cerrado ahora · abre " + (i===1?"mañana":dn[d]) + " a las " + ampm(HOURS[d][0]) : "Closed now · opens " + (i===1?"tomorrow":dn[d]) + " at " + ampm(HOURS[d][0]); }
    return "";
  }
  function paintNow(card){
    var es = card.dataset.lang === "es", n = flNow();
    card.querySelectorAll("[data-now]").forEach(function(p){
      var t = HOURS[n.day]; p.textContent = nowText(es);
      p.classList.toggle("open", !!(t && n.h >= t[0] && n.h < t[1]));
    });
    card.querySelectorAll(".hours li").forEach(function(li){ li.classList.toggle("today", +li.dataset.day === n.day); });
  }

  /* ---------- EN / ES per card ---------- */
  function setLang(card, es){
    card.querySelectorAll("[data-es]").forEach(function(el){
      if(el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = es ? el.dataset.es : el.dataset.en;
    });
    card.querySelectorAll("[data-es-alt]").forEach(function(img){
      if(img.dataset.enAlt === undefined) img.dataset.enAlt = img.alt;
      img.alt = es ? img.dataset.esAlt : img.dataset.enAlt;
    });
    card.dataset.lang = es ? "es" : "en";
    var b = card.querySelector("[data-lang]");
    if(b){ b.textContent = es ? "EN" : "ES"; b.setAttribute("aria-label", es ? "Switch to English" : "Cambiar a español"); }
    card.querySelectorAll(".qr-hint").forEach(function(h){ h.textContent = es ? "Presiona el código para verlo en pantalla completa" : "Press the code to show it full screen"; });
    paintNow(card);
  }
  document.querySelectorAll(".card").forEach(function(card){
    var b = card.querySelector("[data-lang]");
    if(b) b.addEventListener("click", function(){ setLang(card, card.dataset.lang !== "es"); });
    paintNow(card);
  });
  setInterval(function(){ document.querySelectorAll(".card").forEach(paintNow); }, 60000);
  function isEs(el){ var c = el && el.closest(".card"); return !!(c && c.dataset.lang === "es"); }

  /* ---------- in-card jump links (La Reina contents strip) ---------- */
  document.querySelectorAll("[data-jump]").forEach(function(b){ b.addEventListener("click", function(){
    var t = document.getElementById(b.dataset.jump); if(!t) return;
    var h = document.querySelector(".picker").offsetHeight + 8;
    window.scrollTo({top: t.getBoundingClientRect().top + window.scrollY - h, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  }); });

  /* ---------- toast & share ---------- */
  var toast = document.getElementById("toast"), tt;
  function say(msg){ toast.textContent = msg; toast.hidden = false; clearTimeout(tt); tt = setTimeout(function(){ toast.hidden = true; }, 2400); }
  document.querySelectorAll("[data-share]").forEach(function(b){
    b.addEventListener("click", function(){
      var es = isEs(b);
      var data = {title:"Da Royal Room", text:"Mely Recio, Da Royal Room in Orange City", url:CARD_URL};
      if(navigator.share){ navigator.share(data).catch(function(err){ if(err && err.name !== "AbortError") copy(es); }); }
      else copy(es);
    });
  });
  function copy(es){
    var done = function(){ say(es ? "Enlace copiado" : "Link copied"); };
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(CARD_URL).then(done, function(){ say(CARD_URL); }); }
    else say(CARD_URL);
  }

  /* ---------- modals ---------- */
  var lastBtn = null, openModal = null;
  function trap(e, m){
    if(e.key !== "Tab") return;
    var f = [].slice.call(m.querySelectorAll("button:not([disabled]),a:not([aria-disabled]),input,select,iframe")).filter(function(x){ return x.offsetParent; });
    if(!f.length) return;
    if(e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f[f.length-1].focus(); }
    else if(!e.shiftKey && document.activeElement === f[f.length-1]){ e.preventDefault(); f[0].focus(); }
  }
  var pushed = false;
  function openM(m, btn){
    var was = !!openModal; if(openModal) closeM(true, true);
    lastBtn = btn; openModal = m; m.hidden = false; document.body.classList.add("bk-open"); m.querySelector(".bk-x").focus();
    if(!was && !pushed){ try{ history.pushState({drr:1}, ""); pushed = true; }catch(e){} }
  }
  window.addEventListener("popstate", function(){ if(pushed){ pushed = false; closeM(false, true); } });
  function closeM(silent, keepHistory){
    if(!openModal) return;
    if(!keepHistory && pushed){ pushed = false; try{ history.back(); }catch(e){} }
    var m = openModal; m.hidden = true; openModal = null; document.body.classList.remove("bk-open");
    if(m.id === "ig"){ try{ vpVid.pause(); }catch(e){} vpVid.removeAttribute("src"); vpVid.load(); }
    if(!silent && lastBtn) lastBtn.focus();
  }
  document.addEventListener("keydown", function(e){ if(!openModal) return; if(e.key === "Escape") closeM(); else trap(e, openModal); });
  document.querySelectorAll(".bk").forEach(function(m){
    m.querySelector("[data-close]").addEventListener("click", function(){ closeM(); });
    m.addEventListener("click", function(e){ if(e.target === m) closeM(); });
  });

  /* ---------- map ---------- */
  var map = document.getElementById("map"), mapIf = map.querySelector("iframe");
  document.querySelectorAll("[data-map]").forEach(function(b){ b.addEventListener("click", function(){
    if(!mapIf.getAttribute("src")) mapIf.src = mapIf.dataset.src;
    map.querySelector("[data-i18n-map]").textContent = isEs(b) ? "Cómo llegar" : "Find us";
    openM(map, b);
  }); });

  /* ---------- Moving portrait: plays once, rests on its last frame, starts again every 20 seconds ---------- */
  document.querySelectorAll("video[data-every]").forEach(function(v){
    var every = (parseFloat(v.dataset.every) || 20) * 1000, timer = null;
    v.addEventListener("play", function(){ clearTimeout(timer); });
    v.addEventListener("ended", function(){
      var rest = Math.max(0, every - (v.duration || 10) * 1000);
      clearTimeout(timer);
      timer = setTimeout(function(){
        if(v.closest(".card") && v.closest(".card").hidden) return;
        try{ v.currentTime = 0; }catch(e){}
        var p = v.play(); if(p && p.catch) p.catch(function(){});
      }, rest);
    });
  });

  /* ---------- Mely's reels play inside the card (files in /videos) ---------- */
  var ig = document.getElementById("ig"), vpVid = document.getElementById("vpVid"), vpErr = document.getElementById("vpErr");
  vpVid.addEventListener("error", function(){ vpErr.hidden = false; });
  document.querySelectorAll("[data-vid]").forEach(function(btn){ btn.addEventListener("click", function(){
    var es = isEs(btn), id = btn.dataset.vid;
    document.getElementById("igTitle").textContent = es ? btn.dataset.capEs : btn.dataset.capEn;
    vpErr.hidden = true; vpErr.textContent = es ? "Este video no se pudo cargar. Inténtalo de nuevo en un momento." : "This video couldn't load. Please try again in a moment.";
    vpVid.poster = "videos/" + id + ".jpg";
    vpVid.src = "videos/" + id + ".mp4";
    openM(ig, btn);
    var p = vpVid.play(); if(p && p.catch) p.catch(function(){});
  }); });

  /* ---------- Vagaro: her real booking, in its own pop-up on the card ---------- */
  var vg = document.getElementById("vg"), vgIf = vg.querySelector("iframe"), vgWait = vg.querySelector(".fr-wait"), vgTimer = null, vgEs = false, vgFrom = null, vgType = null;
  var VG = {en:{title:"Book with Mely", wait:"Opening Mely’s booking...", slow:"Vagaro is taking a while. Use the booking page link below, or send Mely a request.", alt:"Prefer to text Mely? Send a request", out:"Open the booking page",
                secure:"Secure booking by Vagaro.", any:"Choose your service and an open time below. Vagaro confirms it right away.", picked:"You picked", hint:"Select it in the list below to see open times.", ready:"Booking",
                },
            es:{title:"Reserva con Mely", wait:"Abriendo las reservas de Mely...", slow:"Vagaro está tardando. Usa el enlace de abajo o envíale una solicitud a Mely.", alt:"¿Prefieres escribirle a Mely? Envía una solicitud", out:"Abrir la página de reservas",
                secure:"Reserva segura con Vagaro.", any:"Elige tu servicio y una hora disponible abajo. Vagaro te confirma al instante.", picked:"Elegiste", hint:"Selecciónalo en la lista de abajo para ver las horas.", ready:"Reservando",
                }};
  vgIf.addEventListener("load", function(){ if(vgIf.getAttribute("src")){ vgWait.hidden = true; clearTimeout(vgTimer); } });
  function openVagaro(b, es, type){
    vgEs = !!es; vgFrom = b; vgType = null;
    var t = VG[vgEs ? "es" : "en"], sid = b && b.dataset ? b.dataset.sid : "", name = "";
    if(sid){ name = vgEs ? b.dataset.svcEs : b.dataset.svcEn; vgType = name; }
    else if(typeof type === "string" && type){ name = type; vgType = type; }
    vg.querySelectorAll("[data-i18n-vg]").forEach(function(el){ el.textContent = t[el.dataset.i18nVg]; });
    var pk = document.getElementById("vgPick"); pk.innerHTML = "";
    var url = (sid && VAGARO_LINKS[sid]) ? VAGARO_LINKS[sid] : VAGARO_BOOK;
    if(name){
      var bb = document.createElement("b"); bb.textContent = name;
      if(url !== VAGARO_BOOK) pk.append(t.ready + " ", bb, ".");
      else pk.append(t.picked + " ", bb, ". " + t.hint);
    } else pk.textContent = t.any;
    vg.querySelector(".fr-out").href = url;
    if(vgIf.getAttribute("src") !== url){
      vgWait.hidden = false; vgWait.querySelector("p").textContent = t.wait;
      vgIf.src = url;
      clearTimeout(vgTimer); vgTimer = setTimeout(function(){ if(!vgWait.hidden) vgWait.querySelector("p").textContent = t.slow; }, 9000);
    }
    openM(vg, b);
  }
  document.querySelectorAll("[data-vagaro],[data-book]").forEach(function(b){ b.addEventListener("click", function(){ openVagaro(b, isEs(b)); }); });
  /* Programs from her website (not on Vagaro): ask Mely by message, inside the card */
  var PROGRAMS_EN = ["Post-op package, 20 sessions","Body sculpting, 5 sessions","Body sculpting, 10 sessions","Lipo Lax + 3 sculpting sessions"];
  var PROGRAMS_ES = ["Paquete postoperatorio, 20 sesiones","Moldeo corporal, 5 sesiones","Moldeo corporal, 10 sesiones","Lipo Lax + 3 sesiones de moldeo"];
  document.querySelectorAll("[data-ask]").forEach(function(b){ b.addEventListener("click", function(){ var e = isEs(b); openReq(b, (e ? PROGRAMS_ES : PROGRAMS_EN)[+b.dataset.ask], e); }); });
  vg.querySelector("[data-req-from-vg]").addEventListener("click", function(){ var back = vgFrom; closeM(true, true); openReq(back, vgType, vgEs); });

  /* ---------- fajas shop: browse and order from Mely inside the card ---------- */
  var SHOP = window.SHOP || [], shopm = document.getElementById("shopm"), prodM = document.getElementById("prod"), shopEs = false, prodI = 0;
  function priceEl(el, p){
    el.innerHTML = "";
    if(p.was){ var w = document.createElement("s"); w.textContent = p.was; el.append(w, " "); }
    var bb = document.createElement("b"); bb.textContent = p.p; el.appendChild(bb);
  }
  function shopGrid(es){
    document.getElementById("shopTitle").textContent = es ? "Fajas Da Royal Room" : "Da Royal Room fajas";
    document.getElementById("shopHint").textContent = es ? "Presiona una faja para elegir tu talla y pedirla." : "Press a faja to pick your size and order.";
    var g = document.getElementById("shopGrid"); g.innerHTML = "";
    SHOP.forEach(function(p, i){
      var b = document.createElement("button"); b.type = "button"; b.className = "prod";
      var im = document.createElement("span"); im.className = "pimg";
      var img = document.createElement("img"); img.src = p.img; img.alt = es ? p.es : p.en; img.loading = "lazy"; img.width = 240; img.height = 300; im.appendChild(img);
      var n = document.createElement("span"); n.className = "pn"; n.textContent = es ? p.es : p.en;
      var pr = document.createElement("span"); pr.className = "pp"; priceEl(pr, p);
      b.append(im, n, pr);
      b.addEventListener("click", function(){ openProd(b, i, es); });
      g.appendChild(b);
    });
  }
  document.querySelectorAll("[data-shop]").forEach(function(b){ b.addEventListener("click", function(){ shopEs = isEs(b); shopGrid(shopEs); shopm.querySelector(".bk-body").scrollTop = 0; openM(shopm, b); }); });
  function prodMsg(){
    var p = SHOP[prodI], es = shopEs, lines = [];
    document.querySelectorAll("#prodOpts select").forEach(function(sel){
      var lab = sel.dataset.label, v = sel.value;
      lines.push(lab + ": " + (v || (es ? "Por confirmar" : "To be confirmed")));
    });
    var q = document.getElementById("prodQty").value;
    return (es ? "Hola Mely, quiero pedir esta faja de Da Royal Room:\n" + p.es : "Hi Mely, I'd like to order this Da Royal Room faja:\n" + p.en) + " (" + p.p + ")\n"
      + lines.join("\n") + (lines.length ? "\n" : "") + (es ? "Cantidad: " : "Quantity: ") + q + "\n" + (es ? "¿La tienes disponible?" : "Is it available?");
  }
  function prodLinks(){ var m = encodeURIComponent(prodMsg()); document.getElementById("prodWa").href = M_WA + m; document.getElementById("prodSms").href = M_SMS + m; }
  function openProd(b, i, es){
    prodI = i; shopEs = !!es; var p = SHOP[i];
    document.getElementById("prodTitle").textContent = es ? p.es : p.en;
    var img = document.getElementById("prodImg"); img.src = p.img; img.alt = es ? p.es : p.en;
    priceEl(document.getElementById("prodPrice"), p);
    var ul = document.getElementById("prodDesc"); ul.innerHTML = "";
    (p.d || []).forEach(function(t){ var li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
    var box = document.getElementById("prodOpts"); box.innerHTML = "";
    (p.o || []).forEach(function(o){
      var lab = document.createElement("label"), sp = document.createElement("span"), sel = document.createElement("select");
      sp.textContent = es ? o.es : o.n; sel.dataset.label = es ? o.es : o.n;
      var first = document.createElement("option"); first.value = ""; first.textContent = es ? (o.n === "Size" ? "No sé mi talla" : "Elige") : (o.n === "Size" ? "Not sure" : "Choose"); sel.appendChild(first);
      o.v.forEach(function(v, k){ var op = document.createElement("option"); op.value = es ? o.ve[k] : v; op.textContent = es ? o.ve[k] : v; sel.appendChild(op); });
      sel.addEventListener("change", prodLinks);
      lab.append(sp, sel); box.appendChild(lab);
    });
    var ql = document.createElement("label"), qs = document.createElement("span"), q = document.createElement("select");
    qs.textContent = es ? "Cantidad" : "Quantity"; q.id = "prodQty";
    [1,2,3,4].forEach(function(n){ var op = document.createElement("option"); op.textContent = n; q.appendChild(op); });
    q.addEventListener("change", prodLinks); ql.append(qs, q); box.appendChild(ql);
    document.getElementById("prodHint").textContent = es ? "Pídela por WhatsApp o texto. Recógela en el estudio o pregúntale a Mely por el envío." : "Order by WhatsApp or text. Pick it up at the studio or ask Mely about shipping.";
    document.getElementById("prodSmsL").textContent = es ? "Texto" : "Text";
    prodLinks();
    prodM.querySelector(".bk-body").scrollTop = 0;
    openM(prodM, b);
  }
  document.querySelectorAll("[data-prod]").forEach(function(b){ b.addEventListener("click", function(){ shopEs = isEs(b); openProd(b, +b.dataset.prod, shopEs); }); });

  /* ---------- booking pop-up (messages go to Mely) ---------- */
  var bk = document.getElementById("bk"), es = false, bkFrom = null;
  var T = {
    en:{kicker:"Da Royal Room", title:"Book with Mely", vg:"Book instantly on Vagaro", s1:"1. Pick a service", s2:"2. Pick the day", s3:"3. Pick the time",
      fName:"Your name", fNew:"Visit", fSurg:"Surgery date, if post-op (optional)", fNote:"Anything Mely should know? (optional)", sms:"Text", close:"Close", prev:"Previous month", next:"Next month",
      months:["January","February","March","April","May","June","July","August","September","October","November","December"],
      dow:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      types:["Post-op massage","Lymphatic massage","Swedish or deep tissue","Wood therapy","Body sculpting program","Wellness Pack","Consultation"],
      visit:["New client","Returning client"], pick:"Pick a day and a time to send your request.", pickDay:"Pick a day to see Mely’s times.", closed:"Closed on Sundays", at:"at", none:"To be confirmed"},
    es:{kicker:"Da Royal Room", title:"Reserva con Mely", vg:"Reserva al instante en Vagaro", s1:"1. Elige el servicio", s2:"2. Elige el día", s3:"3. Elige la hora",
      fName:"Tu nombre", fNew:"Visita", fSurg:"Fecha de tu cirugía, si es post-op (opcional)", fNote:"¿Algo que Mely deba saber? (opcional)", sms:"Texto", close:"Cerrar", prev:"Mes anterior", next:"Mes siguiente",
      months:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
      dow:["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"], days:["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],
      types:["Masaje postoperatorio","Masaje linfático","Sueco o tejido profundo","Maderoterapia","Programa de moldeo","Wellness Pack","Consulta"],
      visit:["Clienta nueva","Ya soy clienta"], pick:"Elige un día y una hora para enviar tu solicitud.", pickDay:"Elige un día para ver las horas de Mely.", closed:"Cerrado los domingos", at:"a las", none:"Por confirmar"}
  };
  var today = new Date(); today.setHours(0,0,0,0);
  var minDay = new Date(today); minDay.setDate(minDay.getDate()+1);
  var view, maxView = new Date(today.getFullYear()+1, today.getMonth(), 1);
  var sel = {date:null, hour:null, type:null};
  var calGrid = document.getElementById("calGrid"), calMonth = document.getElementById("calMonth"), prevB = document.getElementById("calPrev"), nextB = document.getElementById("calNext");
  function L(){ return T[es ? "es" : "en"]; }
  function drawCal(){
    var t = L();
    calMonth.textContent = t.months[view.getMonth()] + " " + view.getFullYear();
    document.getElementById("calDow").innerHTML = t.dow.map(function(d){ return "<span>"+d+"</span>"; }).join("");
    calGrid.innerHTML = "";
    var lead = view.getDay(), dim = new Date(view.getFullYear(), view.getMonth()+1, 0).getDate();
    for(var i=0;i<lead;i++) calGrid.appendChild(document.createElement("span"));
    for(var d=1; d<=dim; d++){
      var dt = new Date(view.getFullYear(), view.getMonth(), d), b = document.createElement("button");
      b.type = "button"; b.className = "day"; b.textContent = d;
      b.setAttribute("aria-label", t.days[dt.getDay()] + " " + d + " " + t.months[dt.getMonth()] + (HOURS[dt.getDay()] ? "" : " · " + t.closed));
      if(dt < minDay || !HOURS[dt.getDay()]) b.disabled = true;
      if(+dt === +today) b.classList.add("today");
      b.setAttribute("aria-pressed", sel.date && +sel.date === +dt ? "true" : "false");
      (function(dt){ b.addEventListener("click", function(){
        sel.date = dt; var h = HOURS[dt.getDay()];
        if(sel.hour !== null && (sel.hour < h[0] || sel.hour >= h[1])) sel.hour = null;
        drawCal(); drawChips(); update();
      }); })(dt);
      calGrid.appendChild(b);
    }
    prevB.disabled = view <= new Date(minDay.getFullYear(), minDay.getMonth(), 1);
    nextB.disabled = view >= maxView;
  }
  prevB.addEventListener("click", function(){ view.setMonth(view.getMonth()-1); drawCal(); });
  nextB.addEventListener("click", function(){ view.setMonth(view.getMonth()+1); drawCal(); });
  function drawChips(){
    var t = L(), slots = document.getElementById("slots"), types = document.getElementById("evType"), nv = document.getElementById("bkNew"), hint = document.getElementById("slotHint");
    slots.innerHTML = ""; types.innerHTML = "";
    if(!sel.date){ hint.textContent = t.pickDay; hint.hidden = false; }
    else {
      hint.hidden = true;
      var h = HOURS[sel.date.getDay()];
      for(var x=h[0]; x<h[1]; x++){ (function(x){
        var b = document.createElement("button"); b.type = "button"; b.className = "slot"; b.textContent = ampm(x);
        b.setAttribute("aria-pressed", sel.hour === x ? "true" : "false");
        b.addEventListener("click", function(){ sel.hour = x; drawChips(); update(); });
        slots.appendChild(b);
      })(x); }
    }
    t.types.forEach(function(name, i){
      var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = name;
      b.setAttribute("aria-pressed", sel.type === i ? "true" : "false");
      b.addEventListener("click", function(){ sel.type = sel.type === i ? null : i; sel.custom = ""; drawChips(); update(); });
      types.appendChild(b);
    });
    var keep = nv.selectedIndex;
    nv.innerHTML = "<option value=''>—</option>" + t.visit.map(function(s){ return "<option>"+s+"</option>"; }).join("");
    nv.selectedIndex = keep > 0 ? keep : 0;
  }
  function dateText(){
    var t = L(), d = sel.date;
    return es ? t.days[d.getDay()] + ", " + d.getDate() + " de " + t.months[d.getMonth()] + " de " + d.getFullYear()
              : t.days[d.getDay()] + ", " + t.months[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
  }
  function update(){
    var t = L(), ok = sel.date && sel.hour !== null;
    var sum = document.getElementById("bkSum"), wa = document.getElementById("bkWa"), sms = document.getElementById("bkSms");
    if(!ok){
      sum.textContent = t.pick;
      wa.setAttribute("aria-disabled","true"); sms.setAttribute("aria-disabled","true");
      wa.href = "https://wa.me/13868378636"; sms.href = "sms:+13868378636"; return;
    }
    sum.innerHTML = "<b>" + dateText() + "</b> " + t.at + " <b>" + ampm(sel.hour) + "</b>";
    var name = document.getElementById("bkName").value.trim(), extra = document.getElementById("bkNote").value.trim(), surg = document.getElementById("bkSurg").value.trim();
    var nv = document.getElementById("bkNew"), visit = nv.selectedIndex > 0 ? nv.value : "";
    var type = sel.type === null ? (sel.custom || "") : t.types[sel.type];
    var msg = es
      ? "Hola Mely" + (name ? ", soy " + name : "") + ". Me gustaría reservar una cita en Da Royal Room.\nServicio: " + (type || t.none) + "\nFecha: " + dateText() + "\nHora: " + ampm(sel.hour) + "\nVisita: " + (visit || t.none) + (surg ? "\nFecha de cirugía: " + surg : "") + (extra ? "\nNota: " + extra : "")
      : "Hi Mely" + (name ? ", this is " + name : "") + ". I'd like to book an appointment at Da Royal Room.\nService: " + (type || t.none) + "\nDate: " + dateText() + "\nTime: " + ampm(sel.hour) + "\nVisit: " + (visit || t.none) + (surg ? "\nSurgery date: " + surg : "") + (extra ? "\nNote: " + extra : "");
    wa.href = M_WA + encodeURIComponent(msg); sms.href = M_SMS + encodeURIComponent(msg);
    wa.removeAttribute("aria-disabled"); sms.removeAttribute("aria-disabled");
  }
  ["bkName","bkNew","bkNote","bkSurg"].forEach(function(id){ var el = document.getElementById(id); el.addEventListener("input", update); el.addEventListener("change", update); });
  [document.getElementById("bkWa"), document.getElementById("bkSms")].forEach(function(a){ a.addEventListener("click", function(e){ if(a.getAttribute("aria-disabled") === "true") e.preventDefault(); }); });
  function translate(){
    var t = L();
    bk.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t[el.dataset.i18n]; });
    bk.querySelector(".bk-x").setAttribute("aria-label", t.close);
    prevB.setAttribute("aria-label", t.prev); nextB.setAttribute("aria-label", t.next);
  }
  function openReq(b, type, es0){
    es = !!es0; bkFrom = b;
    sel = {date:null, hour:null, type: null, custom: (typeof type === "string" && type) ? type : ""};
    view = new Date(minDay.getFullYear(), minDay.getMonth(), 1);
    ["bkName","bkNote","bkSurg"].forEach(function(id){ document.getElementById(id).value = ""; });
    document.getElementById("bkNew").selectedIndex = 0;
    translate(); drawCal(); drawChips(); update();
    bk.querySelector(".bk-body").scrollTop = 0;
    openM(bk, b);
  }
  bk.querySelector("[data-vagaro-from-bk]").addEventListener("click", function(){ var back = bkFrom; closeM(true, true); openVagaro(back, es, sel.custom || (sel.type === null ? "" : L().types[sel.type])); });

  /* ---------- Save Contact ---------- */
  var vcf = ["BEGIN:VCARD","VERSION:3.0","N:Recio;Mely;;;","FN:Mely Recio",
    "ORG:Da Royal Room","TITLE:Licensed Massage Therapist (MM 46000)","TEL;TYPE=CELL,VOICE:+13868378636",
    "ADR;TYPE=WORK:;Suite 24;2401 E Graves Ave;Orange City;FL;32763;USA",
    "URL:" + CARD_URL, "URL;TYPE=Vagaro:https://www.vagaro.com/daroyalroom", "URL;TYPE=Shop:https://daroyalroom.com",
    "X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/da_royal_room/",
    "X-SOCIALPROFILE;TYPE=facebook:https://www.facebook.com/massagetherapybymely/",
    "NOTE:Post-op massage\\, lymphatic drainage\\, wood therapy and body sculpting in Orange City\\, FL. Text or WhatsApp (386) 837-8636.",
    "END:VCARD"].join("\r\n");
  /* Mely's photo goes into the saved contact: prepared once on load so Save stays instant */
  var vcfPhoto = "";
  (function(){
    var im = new Image();
    im.onload = function(){
      try{
        var c = document.createElement("canvas"); c.width = 300; c.height = 300;
        c.getContext("2d").drawImage(im, 0, 0, 300, 300);
        vcfPhoto = c.toDataURL("image/jpeg", 0.82).split(",")[1] || "";
      }catch(e){}
    };
    im.src = "images/mely-face.webp";
  })();
  function vcfText(){
    if(!vcfPhoto) return vcf;
    var lines = vcf.split("\r\n"), end = lines.pop();
    var ph = "PHOTO;ENCODING=b;TYPE=JPEG:" + vcfPhoto, folded = [];
    for(var i = 0; i < ph.length; i += 74) folded.push((i ? " " : "") + ph.slice(i, i + 74));
    return lines.concat(folded, [end]).join("\r\n");
  }
  document.querySelectorAll("[data-save]").forEach(function(b){
    b.addEventListener("click", function(){
      var url = URL.createObjectURL(new Blob([vcfText()], {type:"text/vcard;charset=utf-8"}));
      var a = document.createElement("a"); a.href = url; a.download = "Mely-Recio-Da-Royal-Room.vcf";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); }, 1500);
    });
  });
})();
