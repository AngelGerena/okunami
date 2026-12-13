(function(){
  var WA = "https://wa.me/14079609004?text=";
  var SMS = "sms:+14079609004?&body=";
  var PHONE = "14073500061";
  var C_WA = "https://wa.me/" + PHONE + "?text=";
  var C_SMS = "sms:+" + PHONE + "?&body=";
  var CLIENT = "Daly (Body Glam by Daly)";

  var tabs = document.querySelectorAll(".tab");
  var cards = document.querySelectorAll(".card");
  var pick = document.getElementById("pickBtn");
  var pickSms = document.getElementById("pickSms");
  var note = document.getElementById("note");

  function show(id){
    var name = "";
    tabs.forEach(function(t){
      var on = t.dataset.look === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if(on){ name = t.textContent; t.scrollIntoView({block:"nearest", inline:"center"}); }
    });
    cards.forEach(function(c){ c.hidden = c.id !== id; if(c.id === id) note.textContent = c.dataset.note; });
    var msg = "Hi Angel, this is Daly from Body Glam by Daly. I want the " + name + " design for my vCard.";
    pick.href = WA + encodeURIComponent(msg);
    pickSms.href = SMS + encodeURIComponent(msg);
    try{ localStorage.setItem("bgbd-look", id); }catch(e){}
  }
  tabs.forEach(function(t, i){
    t.addEventListener("click", function(){ show(t.dataset.look); window.scrollTo({top:0}); });
    t.addEventListener("keydown", function(e){
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if(!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); show(n.dataset.look);
    });
  });
  var start = "l1";
  try{ start = localStorage.getItem("bgbd-look") || "l1"; }catch(e){}
  if(!document.getElementById(start)) start = "l1";
  show(start);

  // Get your own vCard (to Angel): always English
  var own = "Hi Angel, I really like the vCard you made for " + CLIENT + ", and I would like you to create one for me as well. Please contact me at your earliest convenience. Thank you!";
  document.querySelectorAll("[data-own]").forEach(function(a){ a.href = WA + encodeURIComponent(own); });
  document.querySelectorAll("[data-own-sms]").forEach(function(a){ a.href = SMS + encodeURIComponent(own); });

  // EN / ES per card
  function setLang(card, es){
    card.querySelectorAll("[data-es]").forEach(function(el){
      if(el.dataset.en === undefined) el.dataset.en = el.textContent;
      el.textContent = es ? el.dataset.es : el.dataset.en;
    });
    card.dataset.lang = es ? "es" : "en";
    var b = card.querySelector("[data-lang]");
    if(b){ b.textContent = es ? "EN" : "ES"; b.setAttribute("aria-label", es ? "Switch to English / Cambiar a inglés" : "Cambiar a español / Switch to Spanish"); }
    card.querySelectorAll(".qr-hint").forEach(function(h){ h.textContent = es ? "Presiona el código para verlo en pantalla completa" : "Press the code to show it full screen"; });
  }
  cards.forEach(function(card){
    var b = card.querySelector("[data-lang]");
    if(b) b.addEventListener("click", function(){ setLang(card, card.dataset.lang !== "es"); });
  });

  // Services: Facial / Body switch
  document.querySelectorAll(".seg").forEach(function(seg){
    var panel = seg.closest(".panel"), segs = seg.querySelectorAll(".seg-b");
    segs.forEach(function(s){
      s.addEventListener("click", function(){
        segs.forEach(function(o){ o.setAttribute("aria-selected", o === s ? "true" : "false"); });
        panel.querySelectorAll("[data-pane]").forEach(function(p){ p.hidden = p.dataset.pane !== s.dataset.seg; });
      });
    });
  });

  // Seasonal panels hide themselves after their end date
  document.querySelectorAll("[data-expires]").forEach(function(el){
    if(new Date() >= new Date(el.dataset.expires + "T00:00:00")) el.remove();
  });

  // Daly's portrait video: plays once, holds her pose, plays again 20 seconds after it ends
  var WAVE_GAP = 20000, reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("video[data-wave]").forEach(function(v){
    v.muted = true; var timer = null, seen = false;
    function play(){
      if(!seen || document.hidden || v.closest(".card").hidden) return;
      var p = v.play(); if(p && p.catch) p.catch(function(){});
    }
    v.addEventListener("ended", function(){
      clearTimeout(timer);
      timer = setTimeout(function(){ timer = null; v.currentTime = 0; play(); }, WAVE_GAP);
    });
    if(reduce) return;
    if("IntersectionObserver" in window){
      new IntersectionObserver(function(es){ es.forEach(function(e){
        seen = e.isIntersecting;
        if(seen && v.paused && !timer){ if(v.ended) v.currentTime = 0; play(); }
        if(!seen && !v.paused) v.pause();
      }); }, {threshold:0.4}).observe(v);
    } else { seen = true; play(); }
  });

  // Map: the address opens a map inside the card
  var mapm = document.getElementById("mapm"), mapLast = null;
  var MT = {en:{kicker:"Body Glam by Daly", title:"Find the suite", inside:"Inside Jahileen's Nails & Beauty Studio", note:"Directions open in your maps app.", close:"Close"},
            es:{kicker:"Body Glam by Daly", title:"Cómo llegar", inside:"Dentro de Jahileen's Nails & Beauty Studio", note:"Las direcciones se abren en tu app de mapas.", close:"Cerrar"}};
  function mapClose(){ mapm.hidden = true; document.body.classList.remove("bk-open"); if(mapLast) mapLast.focus(); }
  document.querySelectorAll("[data-map]").forEach(function(b){
    b.addEventListener("click", function(){
      mapLast = b; var card = b.closest(".card"), t = MT[card && card.dataset.lang === "es" ? "es" : "en"], cs = getComputedStyle(card);
      ["--bg","--ink","--muted","--accent","--on","--panel","--line","--fd","--fb"].forEach(function(v){ mapm.style.setProperty(v, cs.getPropertyValue(v)); });
      mapm.querySelectorAll("[data-mi18n]").forEach(function(el){ el.textContent = t[el.dataset.mi18n]; });
      mapm.querySelector(".bk-x").setAttribute("aria-label", t.close);
      var f = document.getElementById("mapFrame");
      if(!f.getAttribute("src")) f.src = "https://www.google.com/maps?q=577+Deltona+Blvd+Unit+12,+Deltona,+FL+32725&output=embed";
      mapm.hidden = false; document.body.classList.add("bk-open"); mapm.querySelector(".bk-x").focus();
    });
  });
  mapm.querySelector("[data-map-close]").addEventListener("click", mapClose);
  mapm.addEventListener("click", function(e){ if(e.target === mapm) mapClose(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && !mapm.hidden) mapClose(); });

  // Daly's Instagram photos and videos, hosted on the card and shown in a lightbox
  var GAL = [{"n": "results", "k": "v", "id": "Df0unngRwJ6", "t": "Real results", "te": "Resultados reales", "d": "Wood therapy + radio frequency, no shortcuts.", "de": "Maderoterapia + radiofrecuencia, sin atajos."}, {"n": "hello", "k": "v", "id": "DEiGxmNRi5s", "t": "Hello, I'm Daly", "te": "Hola, soy Daly", "d": "15+ years of body sculpting.", "de": "Más de 15 años de moldeo corporal."}, {"n": "nominee", "k": "v", "id": "DRAYukyEXT-", "t": "Best of Deltona", "te": "Best of Deltona", "d": "Nominated for Wellness Spa.", "de": "Nominada en Spa y bienestar."}, {"n": "why", "k": "v", "id": "Dg3NOp_pQSo", "t": "Why I do this", "te": "Por qué lo hago", "d": "A career that's a blessing.", "de": "Una carrera que es una bendición."}, {"n": "intro", "k": "p", "id": "DTlYFbRkSXq", "t": "The CEO of Body Glam", "te": "La CEO de Body Glam", "d": "Licensed esthetician and certified medical assistant.", "de": "Esteticista licenciada y asistente médica certificada."}, {"n": "menu", "k": "p", "id": "DgypXd0xZve", "t": "Holiday facial menu", "te": "Menú de faciales navideños", "d": "Valid through December 31, 2026.", "de": "Válido hasta el 31 de diciembre de 2026."}, {"n": "packages", "k": "p", "id": "Dgdi5b5j53K", "t": "December body packages", "te": "Paquetes corporales de diciembre", "d": "10 sessions, December 2 to January 2.", "de": "10 sesiones, del 2 de diciembre al 2 de enero."}, {"n": "sauna", "k": "p", "id": "DgzZh9vjpVY", "t": "Sauna Christmas special", "te": "Especial navideño de sauna", "d": "Sweat it out, detox and glow.", "de": "Suda, desintoxica y brilla."}, {"n": "gift", "k": "p", "id": "Dgyp7ykRbaI", "t": "Signature facial gift", "te": "Regalo de Signature Facial", "d": "Buy 2, get 1 free.", "de": "Compra 2 y el tercero es gratis."}];
  var igm = document.getElementById("igm"), igStage = document.getElementById("igmStage"), igLast = null, igI = 0, igEs = false, igX = null;
  function igShow(i){
    igI = (i + GAL.length) % GAL.length; var it = GAL[igI];
    igStage.innerHTML = "";
    if(it.k === "v"){
      var v = document.createElement("video"); v.src = "videos/" + it.n + ".mp4"; v.poster = "images/ig/" + it.n + "-p.webp";
      v.controls = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "metadata";
      igStage.appendChild(v); var pr = v.play(); if(pr && pr.catch) pr.catch(function(){});
    } else {
      var im = document.createElement("img"); im.src = "images/ig/" + it.n + ".webp"; im.alt = igEs ? it.te : it.t; igStage.appendChild(im);
    }
    document.getElementById("igmT").textContent = igEs ? it.te : it.t;
    document.getElementById("igmD").textContent = igEs ? it.de : it.d;
    document.getElementById("igmCount").textContent = (igI + 1) + " / " + GAL.length;
    document.getElementById("igmOut").href = "https://www.instagram.com/p/" + it.id + "/";
  }
  function igClose(){
    var v = igStage.querySelector("video"); if(v){ try{ v.pause(); }catch(e){} }
    igm.hidden = true; igStage.innerHTML = ""; document.body.classList.remove("bk-open");
    if(igLast) igLast.focus();
  }
  document.querySelectorAll("[data-gi]").forEach(function(b){
    b.addEventListener("click", function(){
      igLast = b; var card = b.closest(".card"), cs = getComputedStyle(card);
      igEs = !!(card && card.dataset.lang === "es");
      ["--bg","--ink","--muted","--accent","--on","--panel","--line","--fd","--fb"].forEach(function(v){ igm.style.setProperty(v, cs.getPropertyValue(v)); });
      document.getElementById("igmOutT").textContent = igEs ? "Verlo en Instagram" : "See it on Instagram";
      igm.querySelector(".bk-x").setAttribute("aria-label", igEs ? "Cerrar" : "Close");
      igm.hidden = false; document.body.classList.add("bk-open"); igShow(+b.dataset.gi); igm.querySelector(".bk-x").focus();
    });
  });
  document.getElementById("igmPrev").addEventListener("click", function(){ igShow(igI - 1); });
  document.getElementById("igmNext").addEventListener("click", function(){ igShow(igI + 1); });
  igStage.addEventListener("touchstart", function(e){ igX = e.touches[0].clientX; }, {passive:true});
  igStage.addEventListener("touchend", function(e){ if(igX === null) return; var dx = e.changedTouches[0].clientX - igX; igX = null; if(Math.abs(dx) > 40) igShow(igI + (dx < 0 ? 1 : -1)); });
  document.addEventListener("keydown", function(e){ if(igm.hidden) return; if(e.key === "ArrowRight") igShow(igI + 1); if(e.key === "ArrowLeft") igShow(igI - 1); });
  igm.querySelector("[data-igm-close]").addEventListener("click", igClose);
  igm.addEventListener("click", function(e){ if(e.target === igm) igClose(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && !igm.hidden) igClose(); });

  // Toast
  function toast(msg){
    var t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 2200);
  }

  // Zelle: copy email + full screen code
  document.querySelectorAll("[data-copy]").forEach(function(b){
    b.addEventListener("click", function(){
      var es = b.closest(".card").dataset.lang === "es", v = b.dataset.copy;
      function ok(){ toast(es ? "Email copiado" : "Email copied"); }
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(v).then(ok, function(){ fallback(); }); } else fallback();
      function fallback(){ var i = document.createElement("textarea"); i.value = v; document.body.appendChild(i); i.select(); try{ document.execCommand("copy"); ok(); }catch(e){} i.remove(); }
    });
  });
  var zf = document.getElementById("zfull"), zLast = null;
  function zClose(){ zf.hidden = true; document.body.style.overflow = ""; if(document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function(){}); if(zLast) zLast.focus(); }
  document.querySelectorAll("[data-zelle]").forEach(function(b){
    b.addEventListener("click", function(){
      zLast = b; zf.hidden = false; document.body.style.overflow = "hidden"; zf.querySelector(".qr-x").focus();
      if(zf.requestFullscreen) zf.requestFullscreen().catch(function(){});
    });
  });
  zf.querySelector("[data-z-close]").addEventListener("click", zClose);
  zf.addEventListener("click", function(e){ if(e.target === zf || e.target.tagName === "IMG") zClose(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && !zf.hidden) zClose(); });
  document.addEventListener("fullscreenchange", function(){ if(!document.fullscreenElement && !zf.hidden) zClose(); });

  // Booking pop-up (requests go to Daly)
  var bk = document.getElementById("bk"), lastBtn = null, es = false;
  var T = {
    en:{kicker:"Book with Daly", title:"Request an appointment", vag:"Want it instantly? Book on Vagaro",
      s1:"1. Pick the day", s2:"2. Pick the time", s3:"3. Your treatment", fName:"Your name", fVisit:"Visit",
      sms:"Text", close:"Close", prev:"Previous month", next:"Next month",
      fine:"Your request goes to Daly. She confirms every appointment personally.",
      months:["January","February","March","April","May","June","July","August","September","October","November","December"],
      dow:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      types:["Facial","Anti-aging","Acne facial","Body sculpting","Wood therapy","Sauna blanket / Detox","Consultation","Not sure yet"],
      visits:["First visit","Returning client","Package session"], pick:"Pick a day and a time to send your request.", at:"at", none:"To be confirmed"},
    es:{kicker:"Reserva con Daly", title:"Solicita una cita", vag:"¿La quieres al instante? Reserva en Vagaro",
      s1:"1. Elige el día", s2:"2. Elige la hora", s3:"3. Tu tratamiento", fName:"Tu nombre", fVisit:"Visita",
      sms:"Texto", close:"Cerrar", prev:"Mes anterior", next:"Mes siguiente",
      fine:"Tu solicitud le llega a Daly. Ella confirma cada cita personalmente.",
      months:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
      dow:["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"], days:["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],
      types:["Facial","Antienvejecimiento","Facial para acné","Moldeo corporal","Maderoterapia","Manta sauna / Detox","Consulta","Aún no sé"],
      visits:["Primera visita","Clienta frecuente","Sesión de paquete"], pick:"Elige un día y una hora para enviar tu solicitud.", at:"a las", none:"Por confirmar"}
  };
  var HOURS = [9,10,11,12,13,14,15,16,17,18];
  function ampm(h){ return (h % 12 || 12) + ":00 " + (h < 12 ? "AM" : "PM"); }
  var today = new Date(); today.setHours(0,0,0,0);
  var minDay = new Date(today); minDay.setDate(minDay.getDate()+1);
  var view = new Date(minDay.getFullYear(), minDay.getMonth(), 1);
  var maxView = new Date(today.getFullYear()+1, today.getMonth(), 1);
  var sel = {date:null, hour:null, type:null};
  var calGrid = document.getElementById("calGrid"), calMonth = document.getElementById("calMonth");
  var prevB = document.getElementById("calPrev"), nextB = document.getElementById("calNext");
  function L(){ return T[es ? "es" : "en"]; }

  function drawCal(){
    var t = L();
    calMonth.textContent = t.months[view.getMonth()] + " " + view.getFullYear();
    document.getElementById("calDow").innerHTML = t.dow.map(function(d){ return "<span>"+d+"</span>"; }).join("");
    calGrid.innerHTML = "";
    for(var i=0;i<view.getDay();i++) calGrid.appendChild(document.createElement("span"));
    var dim = new Date(view.getFullYear(), view.getMonth()+1, 0).getDate();
    for(var d=1; d<=dim; d++){
      var dt = new Date(view.getFullYear(), view.getMonth(), d), b = document.createElement("button");
      b.type = "button"; b.className = "day"; b.textContent = d;
      b.setAttribute("aria-label", t.days[dt.getDay()] + " " + d + " " + t.months[dt.getMonth()]);
      if(dt < minDay) b.disabled = true;
      if(+dt === +today) b.classList.add("today");
      b.setAttribute("aria-pressed", sel.date && +sel.date === +dt ? "true" : "false");
      (function(dt){ b.addEventListener("click", function(){ sel.date = dt; drawCal(); update(); }); })(dt);
      calGrid.appendChild(b);
    }
    prevB.disabled = view <= new Date(minDay.getFullYear(), minDay.getMonth(), 1);
    nextB.disabled = view >= maxView;
  }
  prevB.addEventListener("click", function(){ view.setMonth(view.getMonth()-1); drawCal(); });
  nextB.addEventListener("click", function(){ view.setMonth(view.getMonth()+1); drawCal(); });

  function drawChips(){
    var t = L(), slots = document.getElementById("slots"), types = document.getElementById("evType"), vis = document.getElementById("bkVisit");
    slots.innerHTML = ""; types.innerHTML = "";
    HOURS.forEach(function(h){
      var b = document.createElement("button"); b.type = "button"; b.className = "slot"; b.textContent = ampm(h);
      b.setAttribute("aria-pressed", sel.hour === h ? "true" : "false");
      b.addEventListener("click", function(){ sel.hour = h; drawChips(); update(); });
      slots.appendChild(b);
    });
    t.types.forEach(function(n, i){
      var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = n;
      b.setAttribute("aria-pressed", sel.type === i ? "true" : "false");
      b.addEventListener("click", function(){ sel.type = sel.type === i ? null : i; drawChips(); update(); });
      types.appendChild(b);
    });
    var keep = vis.selectedIndex;
    vis.innerHTML = "<option value=''>—</option>" + t.visits.map(function(s){ return "<option>"+s+"</option>"; }).join("");
    vis.selectedIndex = keep > 0 ? keep : 0;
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
      wa.href = "https://wa.me/" + PHONE; sms.href = "sms:+" + PHONE; return;
    }
    sum.innerHTML = "<b>" + dateText() + "</b> " + t.at + " <b>" + ampm(sel.hour) + "</b>";
    var name = document.getElementById("bkName").value.trim();
    var vEl = document.getElementById("bkVisit"), visit = vEl.selectedIndex > 0 ? vEl.value : "";
    var type = sel.type === null ? "" : t.types[sel.type];
    var msg = es
      ? "Hola Daly" + (name ? ", soy " + name : "") + ". Quisiera solicitar una cita en Body Glam by Daly.\nFecha: " + dateText() + "\nHora: " + ampm(sel.hour) +
        "\nTratamiento: " + (type || t.none) + "\nVisita: " + (visit || t.none)
      : "Hi Daly" + (name ? ", this is " + name : "") + ". I'd like to request an appointment at Body Glam by Daly.\nDate: " + dateText() + "\nTime: " + ampm(sel.hour) +
        "\nTreatment: " + (type || t.none) + "\nVisit: " + (visit || t.none);
    wa.href = C_WA + encodeURIComponent(msg); sms.href = C_SMS + encodeURIComponent(msg);
    wa.removeAttribute("aria-disabled"); sms.removeAttribute("aria-disabled");
  }
  document.getElementById("bkName").addEventListener("input", update);
  document.getElementById("bkVisit").addEventListener("change", update);

  var VARS = ["--bg","--bg2","--ink","--muted","--accent","--on","--panel","--line","--fd","--fb"];
  function openBk(btn){
    lastBtn = btn; var card = btn.closest(".card");
    es = card && card.dataset.lang === "es";
    var cs = getComputedStyle(card);
    VARS.forEach(function(v){ bk.style.setProperty(v, cs.getPropertyValue(v)); });
    sel = {date:null, hour:null, type:null};
    document.getElementById("bkName").value = ""; document.getElementById("bkVisit").selectedIndex = 0;
    view = new Date(minDay.getFullYear(), minDay.getMonth(), 1);
    var t = L();
    bk.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t[el.dataset.i18n]; });
    bk.querySelector(".bk-x").setAttribute("aria-label", t.close);
    prevB.setAttribute("aria-label", t.prev); nextB.setAttribute("aria-label", t.next);
    drawCal(); drawChips(); update();
    bk.hidden = false; document.body.classList.add("bk-open");
    bk.querySelector(".bk-sheet").scrollTop = 0;
    bk.querySelector(".bk-x").focus();
  }
  function closeBk(){
    bk.hidden = true; document.body.classList.remove("bk-open");
    if(lastBtn) lastBtn.focus();
  }
  document.querySelectorAll("[data-book]").forEach(function(b){ b.addEventListener("click", function(){ openVg(b); }); });
  document.querySelector("[data-to-vg]").addEventListener("click", function(){ var src = lastBtn; closeBk(); openVg(src); });
  document.querySelectorAll("[data-request]").forEach(function(b){
    b.addEventListener("click", function(){
      if(b.closest("#vg")){ var src = vgLast; closeVg(true); openBk(src); } else openBk(b);
    });
  });
  bk.querySelector("[data-bk-close]").addEventListener("click", closeBk);
  bk.addEventListener("click", function(e){ if(e.target === bk) closeBk(); });
  document.addEventListener("keydown", function(e){
    if(bk.hidden) return;
    if(e.key === "Escape") closeBk();
    if(e.key === "Tab"){
      var f = [].slice.call(bk.querySelectorAll("button:not([disabled]),a:not([aria-disabled]),input,select")).filter(function(x){ return x.offsetParent; });
      if(!f.length) return;
      if(e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f[f.length-1].focus(); }
      else if(!e.shiftKey && document.activeElement === f[f.length-1]){ e.preventDefault(); f[0].focus(); }
    }
  });

  // Vagaro booking pop-up: Daly's real Vagaro booking runs inside the card
  var VAGARO_BOOK = "https://www.vagaro.com/bodyglambydaly/book-now";
  /* Direct booking link for each Vagaro service, keyed by Vagaro service ID (data-sid on each service).
     Create them in Daly's Vagaro account (Vagaro Links, one per service) and paste each URL here:
     that service then opens already selected. Until then, the pop-up names the service at the top. */
  var VAGARO_LINKS = {
    /* "35225250": "", Signature facial */
  };
  var vg = document.getElementById("vg"), vgLast = null, vgFrame = document.getElementById("vgFrame"), vgWait = document.getElementById("vgWait"), vgTimer = null, vgEsNow = null;
  var VT = {
    en:{kicker:"Book with Daly", title:"Pick your treatment and time", sub:"Choose your service and an open time. Vagaro confirms it right away.",
      wait:"Loading Daly's calendar...", slow:"Vagaro is taking a while. Use the booking page link below, or send Daly a request.",
      open:"Open the booking page", secure:"Secure booking by Vagaro.", req:"Can't find a time? Send Daly a request", close:"Close"},
    es:{kicker:"Reserva con Daly", title:"Elige tu tratamiento y tu hora", sub:"Elige tu servicio y una hora disponible. Vagaro te confirma al instante.",
      wait:"Cargando el calendario de Daly...", slow:"Vagaro está tardando. Usa el enlace de abajo o envíale una solicitud a Daly.",
      open:"Abrir la página de reservas", secure:"Reserva segura con Vagaro.", req:"¿No encuentras hora? Envíale una solicitud a Daly", close:"Cerrar"}
  };
  vgFrame.addEventListener("load", function(){ if(vgFrame.getAttribute("src")){ vgWait.hidden = true; clearTimeout(vgTimer); } });
  function openVg(btn){
    vgLast = btn; var card = btn.closest(".card"), isEs = !!(card && card.dataset.lang === "es"), t = VT[isEs ? "es" : "en"];
    var cs = getComputedStyle(card);
    VARS.forEach(function(v){ vg.style.setProperty(v, cs.getPropertyValue(v)); });
    vg.querySelectorAll("[data-vi18n]").forEach(function(el){ el.textContent = t[el.dataset.vi18n]; });
    vg.querySelector(".bk-x").setAttribute("aria-label", t.close);
    var sid = btn.dataset ? btn.dataset.sid : "", nm = btn.dataset ? (isEs ? btn.dataset.svcEs : btn.dataset.svcEn) : "";
    var url = (sid && VAGARO_LINKS[sid]) ? VAGARO_LINKS[sid] : VAGARO_BOOK, pk = document.getElementById("vgPick");
    pk.innerHTML = ""; pk.hidden = !nm;
    if(nm){
      var b = document.createElement("b"); b.textContent = nm;
      if(url !== VAGARO_BOOK) pk.append(isEs ? "Reservando " : "Booking ", b, ".");
      else if(btn.dataset.special && !sid) pk.append(isEs ? "Especial navideño: " : "Holiday special: ", b, isEs ? ". Elige un facial o servicio abajo y menciona el especial en las notas, o envíale una solicitud a Daly." : ". Pick a facial or service below and mention the special in the notes, or send Daly a request.");
      else pk.append(isEs ? "Elegiste " : "You picked ", b, isEs ? ". Selecciónalo en la lista de abajo para ver las horas disponibles." : ". Select it in the list below to see open times.");
    }
    document.getElementById("vgOpen").href = url;
    if(vgFrame.getAttribute("src") !== url){
      vgWait.hidden = false; document.getElementById("vgWaitT").textContent = t.wait;
      vgFrame.src = url;
      clearTimeout(vgTimer); vgTimer = setTimeout(function(){ if(!vgWait.hidden) document.getElementById("vgWaitT").textContent = VT[vgEsNow ? "es" : "en"].slow; }, 9000);
    }
    vgEsNow = isEs;
    vg.hidden = false; document.body.classList.add("bk-open");
    vg.querySelector(".bk-sheet").scrollTop = 0; vg.querySelector(".bk-x").focus();
  }
  function closeVg(keep){
    vg.hidden = true; if(!keep){ document.body.classList.remove("bk-open"); if(vgLast) vgLast.focus(); }
  }
  vg.querySelector("[data-vg-close]").addEventListener("click", function(){ closeVg(); });
  vg.addEventListener("click", function(e){ if(e.target === vg) closeVg(); });
  document.addEventListener("keydown", function(e){
    if(vg.hidden) return;
    if(e.key === "Escape") closeVg();
    if(e.key === "Tab"){
      var f = [].slice.call(vg.querySelectorAll("button,a,iframe")).filter(function(x){ return x.offsetParent; });
      if(!f.length) return;
      if(e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f[f.length-1].focus(); }
      else if(!e.shiftKey && document.activeElement === f[f.length-1]){ e.preventDefault(); f[0].focus(); }
    }
  });

  // Save Contact (logo as the contact photo when it loads)
  var base = ["BEGIN:VCARD","VERSION:3.0","N:;Daly;;;","FN:Daly - Body Glam by Daly",
    "ORG:Body Glam by Daly LLC",
    "TITLE:Licensed Esthetician & Body Sculpting",
    "TEL;TYPE=CELL,VOICE:+" + PHONE,
    "EMAIL;TYPE=INTERNET:bodyglambydaly@gmail.com",
    "ADR;TYPE=WORK:;Unit 12;577 Deltona Blvd;Deltona;FL;32725;USA",
    "URL:https://okunami.pro/proposals/body-glam-by-daly/",
    "item1.URL:https://www.vagaro.com/bodyglambydaly","item1.X-ABLabel:Book on Vagaro",
    "item2.URL:https://www.instagram.com/bodyglamby_daly","item2.X-ABLabel:Instagram",
    "NOTE:Luxury skincare and body sculpting in a private suite inside Jahileen's Nails & Beauty Studio. Book on Vagaro. Zelle: Body Glam by Daly LLC (bodyglambydaly@gmail.com)."];
  var photo = "";
  fetch("images/apple-touch-icon.png").then(function(r){ return r.blob(); }).then(function(b){
    var fr = new FileReader(); fr.onload = function(){ photo = String(fr.result).split(",")[1] || ""; }; fr.readAsDataURL(b);
  }).catch(function(){});
  function vcf(){
    var lines = base.slice();
    if(photo) lines.push("PHOTO;ENCODING=b;TYPE=PNG:" + photo);
    lines.push("END:VCARD"); return lines.join("\r\n");
  }
  document.querySelectorAll("[data-save]").forEach(function(b){
    b.addEventListener("click", function(){
      var url = URL.createObjectURL(new Blob([vcf()], {type:"text/vcard;charset=utf-8"}));
      var a = document.createElement("a"); a.href = url; a.download = "Body-Glam-by-Daly.vcf";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); }, 1500);
    });
  });
})();
