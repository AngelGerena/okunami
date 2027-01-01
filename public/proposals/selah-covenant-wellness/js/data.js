/* Selah & Covenant Wellness: everything on the card starts here. The back office edits a copy of it.
   Empty email and prices are on purpose: Dee has not confirmed them yet.
   (c) Finesse Media LLC. All rights reserved. */
window.SC_DEFAULTS = {
  biz: { name: "Selah & Covenant Wellness", owner: "Dee Garcia", phone: "(386) 564-6635", wa: "(386) 564-6635", email: "", ig: "https://www.instagram.com/deeselahcovenantwellness/", dm: "https://ig.me/m/deeselahcovenantwellness", handle: "@deeselahcovenantwellness", fb: "", area: { es: "Condado de Volusia, Florida", en: "Volusia County, Florida" } },
  talk: { on: false },
  hours: [null, null, null, null, null, null, null],
  slots: { from: "08:00", to: "19:00" },
  away: { on: false, es: "Estoy en pausa. Escríbeme y te contesto al volver.", en: "I'm taking a pause. Message me and I'll answer when I'm back." },
  text: {
    role: { es: "Fundadora", en: "Founder" },
    tagline: { es: "Pausa. Restaura. Comienza de nuevo.", en: "Pause. Restore. Begin Again." },
    intro: { es: "Soy Dee Garcia, esposa, mamá de dos y fundadora de Selah & Covenant Wellness. Aquí encuentras mi bruma SELAH, los aceites que uso y un espacio para bajar el ritmo.", en: "I'm Dee Garcia, wife, mom of two and founder of Selah & Covenant Wellness. Here you'll find my SELAH mist, the oils I use and a place to slow down." },
    mission: { es: "Guiar, apoyar y elevar a otras mujeres a vivir su mejor versión.", en: "To guide, support and lift other women to live as their best selves." },
    servTitle: { es: "Con qué te ayudo", en: "How I can help" },
    whereTitle: { es: "Ubicación y puntos de venta", en: "Location and where to buy" },
    galleryTitle: { es: "Mi día a día", en: "My day to day" },
    pauseTitle: { es: "Regálate un minuto", en: "Give yourself a minute" },
    pauseText: { es: "Pausa. Respira. Realinea.", en: "Pause. Breathe. Realign." },
    faith: { es: "No es suerte, es Dios. No es fácil, pero vale la pena.", en: "It isn't luck, it's God. It isn't easy, but it's worth it." }
  },
  services: [
    { id: "mist", kind: "mist", on: true, star: true, price: "", img: "images/ig/mist.webp", color: "#c98390", link: "", es: { t: "Bruma SELAH", s: "Mi propia línea", d: "Una bruma color rosa en botella de cristal con tapa dorada, con mi firma en la etiqueta. La consigues en dos spas de Orange City." }, en: { t: "SELAH Mist", s: "My own line", d: "A rose-colored mist in a glass bottle with a gold cap and my signature on the label. Find it at two spas in Orange City." } },
    { id: "oils", kind: "shop", on: true, star: true, price: "", img: "images/ig/doterra-table.webp", color: "#6d4b9a", link: "https://referral.doterra.me/14376398", es: { t: "Aceites doTERRA", s: "Te ayudo a escoger", d: "Soy Wellness Advocate de doTERRA. Dime para qué lo quieres usar y te oriento, o compra directo con mi enlace." }, en: { t: "doTERRA oils", s: "I'll help you choose", d: "I'm a doTERRA Wellness Advocate. Tell me how you'd like to use them and I'll guide you, or shop with my link." } },
    { id: "legal", kind: "ask", on: true, star: true, price: "", img: "images/ig/legal-table.webp", color: "#3f6f8f", link: "", es: { t: "LegalShield", s: "Ayuda legal al alcance", d: "Planes mensuales para consultar abogados cuando surge una duda. Te explico cómo funcionan y qué incluye cada uno." }, en: { t: "LegalShield", s: "Legal help within reach", d: "Monthly plans to talk with lawyers when a question comes up. I'll explain how they work and what each one includes." } },
    { id: "idshield", kind: "ask", on: true, star: true, price: "", img: "", color: "#b8763a", link: "", es: { t: "IDShield", s: "Cuida tu identidad", d: "Un plan que vigila tu información personal y te avisa si algo no anda bien. Pregúntame cuál te conviene." }, en: { t: "IDShield", s: "Look after your identity", d: "A plan that watches your personal information and alerts you if something looks off. Ask me which one fits you." } },
    { id: "events", kind: "ask", on: true, star: true, price: "", img: "images/ig/group.webp", color: "#4d7f63", link: "", es: { t: "Eventos y comunidad", s: "Invítame al tuyo", d: "Llevo mi mesa de bienestar a eventos de la comunidad. Cuéntame del tuyo y vemos la fecha." }, en: { t: "Events and community", s: "Invite me to yours", d: "I bring my wellness table to community events. Tell me about yours and we'll look at the date." } }
  ],
  stockists: [
    { id: "deland", mine: true, on: true, name: "Selah & Covenant Wellness", inside: "Deltona Wellness", street: "1025 N Stone St, Suite A", city: "DeLand, FL 32720", phone: "(386) 564-6635", ig: "", hours: ["call", "call", "call", "call", "call", "call", "call"] },
    { id: "aimar", on: true, name: "Aimar Med Spa", street: "2401 E Graves Ave, Suite 20", city: "Orange City, FL 32763", phone: "(386) 378-4913", ig: "https://www.instagram.com/aimar_medspa/", hours: [null, { o: "07:30", c: "16:00" }, { o: "07:30", c: "16:00" }, { o: "07:30", c: "16:00" }, { o: "07:30", c: "16:30" }, { o: "07:30", c: "16:00" }, { o: "08:00", c: "16:00" }] },
    { id: "deltona", on: true, name: "Deltona Wellness Spa & More", street: "2401 E Graves Ave, Suite 24", city: "Orange City, FL 32763", phone: "(386) 561-3873", ig: "https://www.instagram.com/deltona_wellness_spa/", hours: [null, { o: "08:00", c: "17:00" }, { o: "08:00", c: "17:00" }, { o: "08:00", c: "17:00" }, { o: "08:00", c: "17:00" }, "call", "call"] }
  ],
  gallery: [
    { id: "g1", on: true, src: "images/ig/dee-heart.webp", es: "Yo, con el corazón por delante", en: "Me, heart first" },
    { id: "g2", on: true, src: "videos/mist.mp4", poster: "images/ig/v-mist.webp", video: true, es: "Bruma SELAH", en: "SELAH mist" },
    { id: "g3", on: true, src: "images/ig/doterra-table.webp", es: "Mi mesa de doTERRA", en: "My doTERRA table" },
    { id: "g4", on: true, src: "videos/hola.mp4", poster: "images/ig/v-hola.webp", video: true, es: "Hola, soy Dee (en inglés)", en: "Hi, I'm Dee" },
    { id: "g5", on: true, src: "images/ig/legal-table.webp", es: "Orientando sobre LegalShield", en: "Talking about LegalShield" },
    { id: "g6", on: true, src: "images/ig/group.webp", es: "Comunidad", en: "Community" },
    { id: "g7", on: true, src: "videos/legalshield.mp4", poster: "images/ig/v-legalshield.webp", video: true, es: "Te cuento de LegalShield", en: "About LegalShield (in Spanish)" },
    { id: "g8", on: true, src: "images/ig/friends.webp", es: "En buena compañía", en: "In good company" },
    { id: "g9", on: true, src: "images/ig/dee-art.webp", es: "Mi espacio de trabajo", en: "My workspace" }
  ],
  reviews: [{ name: "@neecymadenew", es: "Huele riquísimo y me deja las manos súper suaves. ¡Me encanta!", en: "Smells so good & leaves my hands feeling sooo soft! Love it" }],
  specials: []
};
