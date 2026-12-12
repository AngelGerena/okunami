(function(){
  var WA = "https://wa.me/14079609004?text=";
  var SMS = "sms:+14079609004?&body=";
  var E_WA = "https://wa.me/14076399885?text=";
  var E_SMS = "sms:+14076399885?&body=";
  var CARD_URL = "https://okunami.pro/proposals/lashes-on-me/";
  var names = window.LOOK_NAMES || {}, notes = window.LOOK_NOTES || {};

  /* ---------- live portrait: only the visible look plays; still photo for reduced motion ---------- */
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Live portrait, like Vanessa's card: plays once when a look opens, rests on its still
     pose, then plays again every 20 seconds. Paused on hidden looks and while the tab is
     hidden; if autoplay is refused (Low Power Mode) it plays on the visitor's first touch;
     skipped for reduced motion. */
  var REPLAY = 20000, lvTimer = null, lvArmed = false;
  function liveNow(){ return Array.prototype.filter.call(document.querySelectorAll("video.live"), function(v){ return !v.closest(".card").hidden; }); }
  function playLive(){
    clearTimeout(lvTimer);
    if(calm) return;
    if(document.hidden){ lvTimer = setTimeout(playLive, 2000); return; }
    liveNow().forEach(function(v){
      try{ v.currentTime = 0; }catch(e){}
      var p = v.play();
      if(p && p.catch) p.catch(function(){
        if(lvArmed) return; lvArmed = true;
        var go = function(){ lvArmed = false; playLive(); };
        ["pointerdown","touchstart","keydown"].forEach(function(ev){ document.addEventListener(ev, go, {once:true, passive:true}); });
      });
    });
  }
  document.querySelectorAll("video.live").forEach(function(v){
    v.loop = false; v.removeAttribute("loop");
    v.addEventListener("ended", function(){
      if(v.closest(".card").hidden) return;
      clearTimeout(lvTimer); lvTimer = setTimeout(playLive, REPLAY);
    });
  });
  function lives(){
    clearTimeout(lvTimer);
    document.querySelectorAll("video.live").forEach(function(v){ if(v.closest(".card").hidden || calm){ v.pause(); } });
    lvTimer = setTimeout(playLive, 400);
  }

  /* ---------- picker ---------- */
  var tabs = document.querySelectorAll(".tab"), pick = document.getElementById("pickBtn"), pickSms = document.getElementById("pickSms"), note = document.getElementById("note");
  function show(id){
    tabs.forEach(function(t){ t.setAttribute("aria-selected", t.dataset.look === id ? "true" : "false"); });
    document.querySelectorAll(".card").forEach(function(c){ c.hidden = c.id !== id; });
    note.textContent = notes[id] || "";
    var msg = "Hi Angel, this is Eydie Clarisse Vega from Lashes on Me, Please! I want the " + names[id] + " look for my vCard.";
    pick.href = WA + encodeURIComponent(msg); pickSms.href = SMS + encodeURIComponent(msg);
    try{ localStorage.setItem("lom-look", id); }catch(e){}
    setPickH();
    lives();
  }
  tabs.forEach(function(t){ t.addEventListener("click", function(){ show(t.dataset.look); window.scrollTo({top:0}); }); });
  function setPickH(){ var h = document.querySelector(".picker").offsetHeight; document.documentElement.style.setProperty("--pickH", h + "px");
    document.querySelectorAll(".rail").forEach(function(r){ r.style.top = h + "px"; r.style.height = "calc(100vh - " + h + "px)"; }); }
  window.addEventListener("resize", setPickH);
  var start = "l1"; try{ start = localStorage.getItem("lom-look") || "l1"; }catch(e){}
  if(!names[start]) start = "l1";
  show(start);

  /* ---------- Get your own vCard (to Angel, English always) ---------- */
  var own = "Hi Angel, I really like the vCard you made for Eydie Clarisse Vega, and I would like you to create one for me as well. Please contact me at your earliest convenience. Thank you!";
  document.querySelectorAll("[data-own]").forEach(function(a){ a.href = WA + encodeURIComponent(own); });
  document.querySelectorAll("[data-own-sms]").forEach(function(a){ a.href = SMS + encodeURIComponent(own); });

  /* ---------- EN / ES per card ---------- */
  function setLang(card, es){
    card.querySelectorAll("[data-es]").forEach(function(el){
      if(el.dataset.en === undefined) el.dataset.en = el.textContent;
      el.textContent = es ? el.dataset.es : el.dataset.en;
    });
    card.querySelectorAll("[data-es-alt]").forEach(function(img){
      if(img.dataset.enAlt === undefined) img.dataset.enAlt = img.alt;
      img.alt = es ? img.dataset.esAlt : img.dataset.enAlt;
    });
    card.dataset.lang = es ? "es" : "en";
    var b = card.querySelector("[data-lang]");
    if(b){ b.textContent = es ? "EN" : "ES"; b.setAttribute("aria-label", es ? "Switch to English" : "Cambiar a español"); }
    card.querySelectorAll(".qr-hint").forEach(function(h){ h.textContent = es ? "Presiona el código para verlo en pantalla completa" : "Press the code to show it full screen"; });
  }
  document.querySelectorAll(".card").forEach(function(card){
    var b = card.querySelector("[data-lang]");
    if(b) b.addEventListener("click", function(){ setLang(card, card.dataset.lang !== "es"); });
  });

  /* ---------- price menu tabs ---------- */
  document.querySelectorAll(".menu").forEach(function(m){
    var mt = m.querySelectorAll(".mtab");
    mt.forEach(function(b){ b.addEventListener("click", function(){
      mt.forEach(function(x){ x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      m.querySelectorAll(".mpane").forEach(function(p){ p.hidden = p.id !== b.dataset.pane; });
    }); });
  });

  /* ---------- toast & share ---------- */
  var toast = document.getElementById("toast"), tt;
  function say(msg){ toast.textContent = msg; toast.hidden = false; clearTimeout(tt); tt = setTimeout(function(){ toast.hidden = true; }, 2400); }
  document.querySelectorAll("[data-share]").forEach(function(b){
    b.addEventListener("click", function(){
      var es = b.closest(".card").dataset.lang === "es";
      var data = {title:"Lashes on Me, Please!", text:"Eydie Clarisse Vega, Lashes on Me, Please! in Orange City", url:CARD_URL};
      if(navigator.share){ navigator.share(data).catch(function(err){ if(err && err.name !== "AbortError") copy(es); }); }
      else copy(es);
    });
  });
  function copy(es){
    var done = function(){ say(es ? "Enlace copiado" : "Link copied"); };
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(CARD_URL).then(done, function(){ say(CARD_URL); }); }
    else say(CARD_URL);
  }

  /* ---------- modals (shared helpers) ---------- */
  var lastBtn = null, openModal = null;
  function trap(e, m){
    if(e.key !== "Tab") return;
    var f = [].slice.call(m.querySelectorAll("button:not([disabled]),a:not([aria-disabled]),input,select,iframe")).filter(function(x){ return x.offsetParent; });
    if(!f.length) return;
    if(e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f[f.length-1].focus(); }
    else if(!e.shiftKey && document.activeElement === f[f.length-1]){ e.preventDefault(); f[0].focus(); }
  }
  function openM(m, btn){ lastBtn = btn; openModal = m; m.hidden = false; document.body.classList.add("bk-open"); m.querySelector(".bk-x").focus(); }
  function closeM(){ if(!openModal) return; openModal.hidden = true; openModal = null; document.body.classList.remove("bk-open"); if(lastBtn) lastBtn.focus(); }
  document.addEventListener("keydown", function(e){ if(!openModal) return; if(e.key === "Escape") closeM(); else trap(e, openModal); });

  /* ---------- map ---------- */
  var map = document.getElementById("map"), mapIf = map.querySelector("iframe");
  document.querySelectorAll("[data-map]").forEach(function(b){ b.addEventListener("click", function(){
    if(!mapIf.src) mapIf.src = mapIf.dataset.src;
    map.querySelector("[data-i18n-map]").textContent = b.closest(".card").dataset.lang === "es" ? "Cómo llegar" : "Find us";
    openM(map, b);
  }); });
  map.querySelector("[data-map-close]").addEventListener("click", closeM);
  map.addEventListener("click", function(e){ if(e.target === map) closeM(); });

  /* ---------- booking pop-up (messages go to Eydie) ---------- */
  var bk = document.getElementById("bk"), es = false;
  var T = {
    en:{kicker:"Lashes on Me, Please!", title:"Book with Eydie", s1:"1. Pick a service", s2:"2. Pick the day", s3:"3. Pick the time",
      fName:"Your name", fNew:"Visit", fNote:"Anything Eydie should know? (optional)", sms:"Text", close:"Close", prev:"Previous month", next:"Next month",
      months:["January","February","March","April","May","June","July","August","September","October","November","December"],
      dow:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      types:["Lash set","Lash fill","Lash lift","Brows","Teeth whitening","Facial","Body wax","Lash training"],
      visit:["New client","Returning client"], pick:"Pick a day and a time to send your request.", at:"at", none:"To be confirmed"},
    es:{kicker:"Lashes on Me, Please!", title:"Reserva con Eydie", s1:"1. Elige el servicio", s2:"2. Elige el día", s3:"3. Elige la hora",
      fName:"Tu nombre", fNew:"Visita", fNote:"¿Algo que Eydie deba saber? (opcional)", sms:"Texto", close:"Cerrar", prev:"Mes anterior", next:"Mes siguiente",
      months:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
      dow:["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"], days:["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],
      types:["Set de pestañas","Retoque","Lifting de pestañas","Cejas","Blanqueamiento dental","Facial","Depilación con cera","Curso de pestañas"],
      visit:["Clienta nueva","Ya soy clienta"], pick:"Elige un día y una hora para enviar tu solicitud.", at:"a las", none:"Por confirmar"}
  };
  var HOURS = [8,9,10,11,12,13,14,15,16,17,18,19];
  function ampm(h){ return (h % 12 || 12) + ":00 " + (h < 12 ? "AM" : "PM"); }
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
    var t = L(), slots = document.getElementById("slots"), types = document.getElementById("evType"), nv = document.getElementById("bkNew");
    slots.innerHTML = ""; types.innerHTML = "";
    HOURS.forEach(function(h){
      var b = document.createElement("button"); b.type = "button"; b.className = "slot"; b.textContent = ampm(h);
      b.setAttribute("aria-pressed", sel.hour === h ? "true" : "false");
      b.addEventListener("click", function(){ sel.hour = h; drawChips(); update(); });
      slots.appendChild(b);
    });
    t.types.forEach(function(name, i){
      var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = name;
      b.setAttribute("aria-pressed", sel.type === i ? "true" : "false");
      b.addEventListener("click", function(){ sel.type = sel.type === i ? null : i; drawChips(); update(); });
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
      wa.href = "https://wa.me/14076399885"; sms.href = "sms:+14076399885"; return;
    }
    sum.innerHTML = "<b>" + dateText() + "</b> " + t.at + " <b>" + ampm(sel.hour) + "</b>";
    var name = document.getElementById("bkName").value.trim(), extra = document.getElementById("bkNote").value.trim();
    var nv = document.getElementById("bkNew"), visit = nv.selectedIndex > 0 ? nv.value : "";
    var type = sel.type === null ? "" : t.types[sel.type];
    var msg = es
      ? "Hola Eydie" + (name ? ", soy " + name : "") + ". Me gustaría reservar una cita.\nServicio: " + (type || t.none) + "\nFecha: " + dateText() + "\nHora: " + ampm(sel.hour) + "\nVisita: " + (visit || t.none) + (extra ? "\nNota: " + extra : "")
      : "Hi Eydie" + (name ? ", this is " + name : "") + ". I'd like to book an appointment.\nService: " + (type || t.none) + "\nDate: " + dateText() + "\nTime: " + ampm(sel.hour) + "\nVisit: " + (visit || t.none) + (extra ? "\nNote: " + extra : "");
    wa.href = E_WA + encodeURIComponent(msg); sms.href = E_SMS + encodeURIComponent(msg);
    wa.removeAttribute("aria-disabled"); sms.removeAttribute("aria-disabled");
  }
  ["bkName","bkNew","bkNote"].forEach(function(id){ var el = document.getElementById(id); el.addEventListener("input", update); el.addEventListener("change", update); });
  function translate(){
    var t = L();
    bk.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t[el.dataset.i18n]; });
    bk.querySelector(".bk-x").setAttribute("aria-label", t.close);
    prevB.setAttribute("aria-label", t.prev); nextB.setAttribute("aria-label", t.next);
  }
  function openReq(b, type, es0){
    es = es0;
    sel = {date:null, hour:null, type: type !== undefined && type !== null && type !== "" ? +type : null};
    view = new Date(minDay.getFullYear(), minDay.getMonth(), 1);
    document.getElementById("bkName").value = ""; document.getElementById("bkNote").value = ""; document.getElementById("bkNew").selectedIndex = 0;
    translate(); drawCal(); drawChips(); update();
    bk.querySelector(".bk-body").scrollTop = 0;
    openM(bk, b);
  }
  document.querySelectorAll("[data-req]").forEach(function(b){ b.addEventListener("click", function(){
    var card = b.closest(".card"); openReq(b, b.dataset.type, card && card.dataset.lang === "es");
  }); });

  /* ---------- Booksy booking (her real calendar, inside the card) ----------
     Booksy's widget page expects the host page to talk to it the way Booksy's own
     code.js does: a uniqueId in the URL, "scroll" messages with the frame's size,
     and it answers with resize / close / goToUrl / ready events. */
  var bks = document.getElementById("bks"), bksIf = bks.querySelector("iframe"), bksBox = bks.querySelector(".bks-frame"),
      bksWait = bks.querySelector(".bks-wait"), bksType = null, bksEs = false, bksReady = false, bksTimer = null;
  var UID = "lomplease" + Math.random().toString(16).slice(2, 10);
  var BK = {en:{title:"Book with Eydie", alt:"Prefer to text Eydie? Send a request", out:"Open in Booksy", wait:"Loading Eydie's calendar...", slow:"Booksy is taking a while. You can open it in Booksy or send Eydie a request instead."},
            es:{title:"Reserva con Eydie", alt:"¿Prefieres escribirle a Eydie? Envía una solicitud", out:"Abrir en Booksy", wait:"Cargando el calendario de Eydie...", slow:"Booksy está tardando. Puedes abrirlo en Booksy o enviarle una solicitud a Eydie."}};
  var BOOKSY_PAGE = "https://booksy.com/en-us/1070431_lashes-on-me-please_brows-lashes_16110_orange-city";
  function booksySrc(es, variant){ return "https://booksy.com/widget-2021/index.html?id=1070431&businessId=&appointmentUid=&lang=" + (es ? "es" : "en") + "&country=us&mode=inline&theme=default&uniqueId=" + UID + (variant ? "&variantId=" + variant : ""); }
  function bksPing(){
    if(!bksIf.contentWindow) return;
    var r = bksBox.getBoundingClientRect();
    try{ bksIf.contentWindow.postMessage({uniqueId:UID, name:"scroll", data:{container:{top:r.top, left:r.left, width:r.width, height:r.height, bottom:r.bottom, right:r.right, x:r.x, y:r.y}, window:{width:window.innerWidth, height:window.innerHeight}}}, "*"); }catch(e){}
  }
  window.addEventListener("message", function(e){
    var d = e.data; if(!d || d.uniqueId !== UID || !d.events) return;
    var ev = d.events;
    if(ev.ready || ev.resize){ bksReady = true; bksWait.hidden = true; clearTimeout(bksTimer); }
    if(ev.resize && ev.resize.height){ bksIf.style.height = Math.max(ev.resize.height, bksBox.clientHeight) + "px"; }
    if(ev.goToUrl && ev.goToUrl.url){ var w = window.open(ev.goToUrl.url, "_blank", "noopener"); if(!w) location.href = ev.goToUrl.url; }
    if(ev.close){ closeM(); }
  });
  bksIf.addEventListener("load", function(){ bksPing(); setTimeout(bksPing, 400); setTimeout(bksPing, 1200); });
  bksBox.addEventListener("scroll", bksPing, {passive:true});
  window.addEventListener("resize", bksPing);
  function openBooksy(b, variant, es){
    bksEs = !!es; bksType = b.dataset.type;
    var t = BK[bksEs ? "es" : "en"];
    bks.querySelectorAll("[data-i18n-bks]").forEach(function(el){ el.textContent = t[el.dataset.i18nBks]; });
    variant = variant || "";
    var src = booksySrc(bksEs, variant);
    bks.querySelector(".bks-out").href = variant ? BOOKSY_PAGE + "?do=open-widget&variantId=" + variant : BOOKSY_PAGE;
    if(bksIf.getAttribute("src") !== src){ bksReady = false; bksIf.style.height = ""; bksIf.setAttribute("src", src); }
    openM(bks, b);
    if(!bksReady){
      bksWait.hidden = false; bksWait.querySelector("p").textContent = t.wait;
      clearTimeout(bksTimer);
      bksTimer = setTimeout(function(){ if(!bksReady) bksWait.querySelector("p").textContent = t.slow; }, 9000);
    }
    setTimeout(bksPing, 50);
  }
  document.querySelectorAll("[data-book]").forEach(function(b){ b.addEventListener("click", function(){
    var card = b.closest(".card"); openBooksy(b, b.dataset.variant, card && card.dataset.lang === "es");
  }); });

  /* ---------- service chooser for category tiles: one press opens Booksy on that service ---------- */
  var pickM = document.getElementById("pick"), pickList = document.getElementById("pickList"), pickFrom = null, pickEs = false;
  document.querySelectorAll("[data-pick]").forEach(function(b){ b.addEventListener("click", function(){
    var g = (window.PICK || {})[b.dataset.pick]; if(!g) return;
    var card = b.closest(".card"); pickEs = !!(card && card.dataset.lang === "es"); pickFrom = b;
    document.getElementById("pickTitle").textContent = pickEs ? g.es : g.en;
    pickM.querySelector("[data-i18n-pick]").textContent = pickEs ? "Elige tu servicio" : "Pick your service";
    pickM.querySelector(".bk-x").setAttribute("aria-label", pickEs ? "Cerrar" : "Close");
    pickList.innerHTML = "";
    g.items.forEach(function(it){
      var li = document.createElement("li"), btn = document.createElement("button");
      btn.type = "button"; btn.className = "mrow"; btn.dataset.variant = it.v; btn.dataset.type = b.dataset.type;
      var n = document.createElement("span"); n.textContent = pickEs ? it.es : it.en;
      var p = document.createElement("b"); p.textContent = it.p;
      btn.appendChild(n); btn.appendChild(p);
      btn.insertAdjacentHTML("beforeend", '<svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg>');
      btn.addEventListener("click", function(){ closeM(); openBooksy(pickFrom, it.v, pickEs); });
      li.appendChild(btn); pickList.appendChild(li);
    });
    openM(pickM, b);
  }); });
  pickM.querySelector("[data-pick-close]").addEventListener("click", closeM);
  pickM.addEventListener("click", function(e){ if(e.target === pickM) closeM(); });
  bks.querySelector("[data-bks-close]").addEventListener("click", closeM);
  bks.addEventListener("click", function(e){ if(e.target === bks) closeM(); });
  bks.querySelector("[data-req-from-bks]").addEventListener("click", function(){
    var back = lastBtn; closeM(); openReq(back, bksType, bksEs);
  });
  bk.querySelector("[data-bk-close]").addEventListener("click", closeM);
  bk.addEventListener("click", function(e){ if(e.target === bk) closeM(); });

  /* ---------- Save Contact ---------- */
  var vcf = ["BEGIN:VCARD","VERSION:3.0","N:Vega;Eydie;Clarisse;;","FN:Eydie Clarisse Vega",
    "ORG:Lashes on Me\\, Please!","TITLE:Lash Artist","TEL;TYPE=CELL,VOICE:+14076399885",
    "ADR;TYPE=WORK:;Suite 24;2401 E Graves Ave;Orange City;FL;32763;USA",
    "URL:" + CARD_URL, "URL;TYPE=Booksy:https://booksy.com/en-us/1070431_lashes-on-me-please_brows-lashes_16110_orange-city",
    "X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/lashesonme.please/",
    "NOTE:Lashes\\, brows\\, teeth whitening\\, facials and body wax in Orange City\\, FL. Text or WhatsApp (407) 639-9885.",
    "END:VCARD"].join("\r\n");
  document.querySelectorAll("[data-save]").forEach(function(b){
    b.addEventListener("click", function(){
      var url = URL.createObjectURL(new Blob([vcf], {type:"text/vcard;charset=utf-8"}));
      var a = document.createElement("a"); a.href = url; a.download = "Eydie-Clarisse-Vega.vcf";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); }, 1500);
    });
  });
})();
