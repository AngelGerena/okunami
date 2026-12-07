/* Look switcher for Daniela's proposal page. One sample card, seven new looks.
   "I want this one" sends the chosen look to Angel by WhatsApp or text. */
(function () {
  "use strict";
  var LOOKS = {
    patch: { name: "Energy Patch", note: "Your photo cut like a U-MUVO patch: stitched edge, a peel-back corner and an #energy tag." },
    waves: { name: "Energy Waves", note: "A round portrait with soft lime energy rings rippling out from it, like the patch at work." },
    laurel: { name: "Laurel", note: "A round portrait inside a hand-drawn green leaf wreath, with an elegant serif name. Natural and premium." },
    stack: { name: "Card Stack", note: "Your photo on top of a fanned stack of green and lime cards, like a hand of product cards." },
    deepwave: { name: "Deep Wave", note: "Your photo flows into a big forest green wave that holds your name in white, edged in lime." },
    monogram: { name: "Monogram", note: "A giant lime outline of your first initial behind a round portrait. Bold, personal and clean." },
    split: { name: "Split Screen", note: "Your photo on one side and your name stacked on deep green on the other. Strong and modern." }
  };
  var ANGEL = "14079609004";
  var tabs = [].slice.call(document.querySelectorAll(".tab[data-look]"));
  var note = document.querySelector(".look-note");
  var wa = document.querySelector('[data-want="wa"]'), sms = document.querySelector('[data-want="sms"]');
  function set(k) {
    if (!LOOKS[k]) k = "patch";
    var h1 = document.querySelector(".over h1"), vn = document.querySelector(".v-name");
    if (h1 && vn) vn.textContent = (h1.textContent.trim().split(/\s+/)[0] || "Daniela");
    var mono = document.querySelector(".x-mono"); if (h1 && mono) mono.textContent = h1.textContent.trim().charAt(0);
    Object.keys(LOOKS).forEach(function (x) { document.body.classList.toggle("lk-" + x, x === k); });
    tabs.forEach(function (t) { t.setAttribute("aria-selected", t.dataset.look === k ? "true" : "false"); });
    note.textContent = LOOKS[k].note;
    var msg = "Hi Angel, I saw the new U-MUVO card looks. I want the " + LOOKS[k].name + " look for my card.";
    wa.href = "https://wa.me/" + ANGEL + "?text=" + encodeURIComponent(msg);
    sms.href = "sms:+" + ANGEL + "?&body=" + encodeURIComponent(msg);
    try { history.replaceState(null, "", "?look=" + k); } catch (e) {}
  }
  tabs.forEach(function (t) { t.addEventListener("click", function () { set(t.dataset.look); }); });
  var q = (location.search.match(/[?&]look=([a-z]+)/) || [])[1];
  set(q || "patch");
})();
