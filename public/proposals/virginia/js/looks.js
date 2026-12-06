/* Look switcher for Virginia's proposal page. One card, four looks.
   "I want this one" sends the chosen look to Angel by WhatsApp or text. */
(function () {
  "use strict";
  var LOOKS = {
    editorial: { name: "Editorial", note: "Your photo on top, fading into white with your name in big letters. Like a magazine cover." },
    spotlight: { name: "Spotlight", note: "Bold U-MUVO green hero with a slanted edge, your name in white and the buttons in one clean panel." },
    seal: { name: "Gold Seal", note: "Round portrait inside a slowly turning engraved gold ring. Buttons stack as a clean list, easy for any thumb." },
    signature: { name: "Signature", note: "Wide photo with a smooth lime curve and your name centered big. Fresh and modern." }
  };
  var ANGEL = "14079609004";
  var tabs = [].slice.call(document.querySelectorAll(".tab[data-look]"));
  var note = document.querySelector(".look-note");
  var wa = document.querySelector('[data-want="wa"]'), sms = document.querySelector('[data-want="sms"]');
  function set(k) {
    if (!LOOKS[k]) k = "editorial";
    Object.keys(LOOKS).forEach(function (x) { document.body.classList.toggle("lk-" + x, x === k); });
    tabs.forEach(function (t) { t.setAttribute("aria-selected", t.dataset.look === k ? "true" : "false"); });
    note.textContent = LOOKS[k].note;
    var msg = "Hi Angel, this is Virginia Lebron. Let's go with the " + LOOKS[k].name + " look for my U-MUVO card.";
    wa.href = "https://wa.me/" + ANGEL + "?text=" + encodeURIComponent(msg);
    sms.href = "sms:+" + ANGEL + "?&body=" + encodeURIComponent(msg);
    try { history.replaceState(null, "", "?look=" + k); } catch (e) {}
  }
  tabs.forEach(function (t) { t.addEventListener("click", function () { set(t.dataset.look); }); });
  var q = (location.search.match(/[?&]look=([a-z]+)/) || [])[1];
  set(q || "editorial");
})();
