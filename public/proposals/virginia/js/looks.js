/* Look switcher for Virginia's proposal page. One card, eight looks.
   "I want this one" sends the chosen look to Angel by WhatsApp or text. */
(function () {
  "use strict";
  var LOOKS = {
    editorial: { name: "Editorial", note: "Your photo on top, fading into white with your name in big letters. Like a magazine cover." },
    spotlight: { name: "Spotlight", note: "Bold U-MUVO green hero with a slanted edge, your name in white and the buttons in one clean panel." },
    seal: { name: "Gold Seal", note: "Round portrait inside a slowly turning engraved gold ring. Buttons stack as a clean list, easy for any thumb." },
    signature: { name: "Signature", note: "Wide photo with a smooth lime curve and your name centered big. Fresh and modern." },
    polaroid: { name: "Polaroid", note: "Your photo as a slightly tilted instant print with lime tape and a handwritten caption. Warm and personal." },
    arch: { name: "Garden Arch", note: "A tall arch-shaped portrait with an offset lime outline, a big clean name and pill buttons." },
    bold: { name: "Bold Type", note: "Your name set tall in green down the side of your photo, with round app-style buttons." },
    glass: { name: "Glass Garden", note: "Your full photo with a frosted glass panel floating over it that holds your name and logo." }
  };
  var ANGEL = "14079609004";
  var tabs = [].slice.call(document.querySelectorAll(".tab[data-look]"));
  var note = document.querySelector(".look-note");
  var wa = document.querySelector('[data-want="wa"]'), sms = document.querySelector('[data-want="sms"]');
  function set(k) {
    if (!LOOKS[k]) k = "editorial";
    var h1 = document.querySelector(".over h1"), vn = document.querySelector(".v-name");
    if (h1 && vn) vn.textContent = (h1.textContent.trim().split(/\s+/)[0] || "Virginia");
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
