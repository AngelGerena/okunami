(function(){
  var WA = "https://wa.me/14079609004?text=";
  var SMS = "sms:+14079609004?&body=";
  var E_WA = "https://wa.me/14076399885?text=";
  var E_SMS = "sms:+14076399885?&body=";
  var CARD_URL = "https://okunami.pro/proposals/lashes-on-me/";
  var names = window.LOOK_NAMES || {}, notes = window.LOOK_NOTES || {};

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
    if(redraw[card.id]) redraw[card.id]();
  }
  document.querySelectorAll(".card").forEach(function(card){
    var b = card.querySelector("[data-lang]");
    if(b) b.addEventListener("click", function(){ setLang(card, card.dataset.lang !== "es"); });
  });

  /* ---------- Lash style finder ---------- */
  var STY = [
    {en:"Classic", es:"Clásico", t:"1 hr 50 min", p:85, f:"$70", per:1, len:30, spr:0, n:26,
      wen:"One extension on each natural lash. Clean, natural and soft.", wes:"Una extensión en cada pestaña natural. Limpio, natural y suave."},
    {en:"Hybrid", es:"Híbrido", t:"2 hr", p:95, f:"$75", per:2, len:33, spr:7, n:28,
      wen:"A mix of classic and volume. Fuller than natural, still soft.", wes:"Mezcla de clásico y volumen. Más lleno que lo natural, pero suave."},
    {en:"Volume", es:"Volumen", t:"2 hr", p:105, f:"$75", per:4, len:35, spr:12, n:30,
      wen:"Light fans on each lash for a full, fluffy look.", wes:"Abanicos livianos en cada pestaña para un look lleno y esponjoso."},
    {en:"Wet set", es:"Wet set", t:"2 hr", p:95, f:"$75", per:1, len:36, spr:0, n:24, wet:1,
      wen:"Spiky, glossy clusters, like lashes fresh out of the water.", wes:"Puntas brillantes y definidas, como pestañas recién mojadas."},
    {en:"Wispy", es:"Wispy", t:"2 hr 25 min", p:110, f:"$80", per:3, len:32, spr:10, n:30, wisp:1,
      wen:"Long spikes mixed through soft volume. Textured and flirty.", wes:"Puntas largas entre volumen suave. Con textura y coqueto."},
    {en:"Mega volume", es:"Mega volumen", t:"2 hr 45 min", p:130, f:"$100", per:7, len:38, spr:16, n:32,
      wen:"The boldest set. Dense, dark and full of drama.", wes:"El set más atrevido. Denso, oscuro y lleno de drama."}
  ];
  function rnd(i){ var x = Math.sin(i*12.9898)*43758.5453; return x - Math.floor(x); }
  function lid(t){ var x = 40+280*t, y = 118-62*Math.sin(Math.PI*t), dx = 280, dy = -62*Math.PI*Math.cos(Math.PI*t), l = Math.hypot(dx,dy); return {x:x, y:y, nx:dy/l, ny:-dx/l}; }
  function eyeSvg(s){
    var out = '<path d="M60 70 Q180 10 300 62" fill="none" stroke="var(--lid)" stroke-width="1.3" opacity=".55"/>' +
      '<path d="M44 121 Q180 150 316 121" fill="none" stroke="var(--lid)" stroke-width="1.4" opacity=".45"/>' +
      '<path d="M40 118 Q180 60 320 118" fill="none" stroke="var(--lashc)" stroke-width="3" stroke-linecap="round"/>';
    for(var i=0;i<s.n;i++){
      var t = 0.04+0.92*i/(s.n-1), q = lid(t), edge = Math.sin(Math.PI*t);
      var len = s.len*(0.55+0.45*edge)*(0.78+0.45*t)*(0.9+0.2*rnd(i+s.n));
      if(s.wisp && i%4===1) len *= 1.4;
      var per = s.per, base = Math.atan2(q.ny,q.nx)+(t-0.5)*0.9;
      for(var k=0;k<per;k++){
        var a = per>1 ? (k/(per-1)-0.5) : 0, j = (rnd(i*9+k)-0.5)*0.12;
        var ang = base + a*(s.spr/40) + j, L = len*(1-Math.abs(a)*0.14)*(0.92+0.16*rnd(i*7+k));
        if(s.wet){ var g = (i%3)-1; ang = base - g*0.12; L = len*(i%3===1?1.12:0.96); }
        var ex = q.x+Math.cos(ang)*L, ey = q.y+Math.sin(ang)*L;
        var cx = q.x+Math.cos(ang)*L*0.5+(t-0.5)*10, cy = q.y+Math.sin(ang)*L*0.5+6;
        var w = s.wet ? 2.8 : per>4 ? 0.85 : per>1 ? 1.1 : 1.7;
        out += '<path d="M'+q.x.toFixed(1)+' '+q.y.toFixed(1)+' Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1)+'" stroke="var(--lashc)" stroke-width="'+w+'" fill="none" stroke-linecap="round"'+(per>4?' opacity=".85"':'')+'/>';
      }
    }
    return out;
  }
  function finder(card){
    var f = card.querySelector(".finder"); if(!f) return function(){};
    var cur = 1, box = f.querySelector(".styles");
    STY.forEach(function(s, i){
      var b = document.createElement("button"); b.type = "button";
      b.addEventListener("click", function(){ cur = i; draw(); });
      box.appendChild(b);
    });
    function draw(){
      var es = card.dataset.lang === "es", s = STY[cur];
      [].forEach.call(box.children, function(b, i){ b.textContent = es ? STY[i].es : STY[i].en; b.setAttribute("aria-pressed", i===cur ? "true" : "false"); });
      f.querySelector(".eye").innerHTML = eyeSvg(s);
      f.querySelector(".eye").setAttribute("aria-label", (es ? "Dibujo del estilo " : "Drawing of the ") + (es ? s.es : s.en + " style"));
      f.querySelector(".fd-n").textContent = es ? s.es : s.en;
      f.querySelector(".fd-m").textContent = s.t + (es ? ", set completo" : " full set");
      f.querySelector(".fd-p").textContent = "$" + s.p;
      f.querySelector(".fd-w").textContent = es ? s.wes : s.wen;
      f.querySelector(".fd-f").textContent = (es ? "Retoques desde " : "Fills from ") + s.f;
      f.querySelector(".fd-b").dataset.note = (es ? "Estilo: " + s.es : "Style: " + s.en);
    }
    draw(); return draw;
  }
  var redraw = {};
  document.querySelectorAll(".card").forEach(function(card){ redraw[card.id] = finder(card); });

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
  document.querySelectorAll("[data-book]").forEach(function(b){ b.addEventListener("click", function(){
    var card = b.closest(".card"); es = card && card.dataset.lang === "es";
    sel = {date:null, hour:null, type: b.dataset.type !== undefined ? +b.dataset.type : null};
    view = new Date(minDay.getFullYear(), minDay.getMonth(), 1);
    document.getElementById("bkName").value = ""; document.getElementById("bkNote").value = b.dataset.note || ""; document.getElementById("bkNew").selectedIndex = 0;
    translate(); drawCal(); drawChips(); update();
    bk.querySelector(".bk-body").scrollTop = 0;
    openM(bk, b);
  }); });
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
