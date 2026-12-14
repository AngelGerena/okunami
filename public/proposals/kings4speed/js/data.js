/* Kings 4 Speed Powersports card content. (c) Finesse Media LLC. All rights reserved.
   The back office edits a saved copy of this; this file is the original. */
window.K4S = {
  slug: "kings4speed",
  clientName: "Kings 4 Speed Powersports",
  phone: "+13863156374",
  phonePretty: "(386) 315-6374",
  url: "https://okunami.pro/proposals/kings4speed/",
  looks: {
    l1: { en: "Pit Lane: concrete-gray shop floor, your logo on a black pit wall, checkered slant.", es: "Pit Lane: piso gris de taller, tu logo en una pared negra con cuadros de carrera." },
    l2: { en: "Chrome Crown: brushed chrome and a gold crown accent, logo set in a chrome bezel.", es: "Chrome Crown: cromo cepillado y acento dorado de corona, logo en un bisel de cromo." },
    l3: { en: "Powder Coat: glossy candy-red panel and real color swatches for your coating work.", es: "Powder Coat: panel rojo caramelo brillante y muestras de color para tu powder coating." },
    l4: { en: "Race Livery: twin red racing stripes down the card, logo on a black number plate.", es: "Race Livery: dos franjas rojas de carrera, logo en una placa negra de número." },
    l5: { en: "Redline: a big speedometer behind the logo, the needle sweeps to the redline once.", es: "Redline: un velocímetro grande detrás del logo, la aguja sube al rojo una vez." }
  },
  // Services. sid ties each one to the booking request. Prices left off until the shop confirms them.
  services: [
    { sid: "repair", icon: "s-wrench", en: "Repair and diagnostics", es: "Reparación y diagnóstico", den: "Engine, electrical and drivability problems found and fixed.", des: "Motor, eléctrico y fallas, encontradas y resueltas." },
    { sid: "maint", icon: "s-oil", en: "Maintenance and fluids", es: "Mantenimiento y fluidos", den: "Oil, filters, coolant, brake fluid and a full check.", des: "Aceite, filtros, refrigerante, líquido de frenos y revisión." },
    { sid: "tires", icon: "s-tire", en: "Tires and brakes", es: "Gomas y frenos", den: "Fresh rubber, pads and rotors so you stop sure.", des: "Gomas nuevas, pastillas y discos para frenar seguro." },
    { sid: "coat", icon: "s-spray", en: "Powder coating", es: "Powder coating", den: "Wheels, frames, exhaust and parts in your color.", des: "Rines, marcos, escapes y piezas en tu color." },
    { sid: "exhaust", icon: "s-exhaust", en: "Exhaust and performance", es: "Escape y rendimiento", den: "Exhaust installs and setup to wake your ride up.", des: "Instalación de escapes y ajustes para despertar tu moto." },
    { sid: "custom", icon: "s-custom", en: "Custom work", es: "Trabajos custom", den: "Make it yours. Tell us the build you have in mind.", des: "Hazla tuya. Cuéntanos la idea que tienes." },
    { sid: "safety", icon: "s-shield", en: "Group-ride safety pass", es: "Revisión para rodada en grupo", den: "Tires, brakes, lights and fluids checked before the ride.", des: "Gomas, frenos, luces y fluidos revisados antes de salir." }
  ],
  // Photos and videos from @kings4speedfl, hosted on the card.
  gallery: [
    { t: "p", src: "images/ig/p01.webp", en: "Fresh rubber, responsive brakes and clean fluids. Ride with peace of mind.", es: "Gomas nuevas, frenos firmes y fluidos limpios. Rueda tranquilo.", post: "https://www.instagram.com/p/Df95Z8OxOOT/" },
    { t: "p", src: "images/ig/shop.webp", en: "The shop at 196 S Industrial Dr, Orange City.", es: "El taller en 196 S Industrial Dr, Orange City.", post: "https://www.instagram.com/kings4speedfl/" }
    // Waiting on files from the shop (Instagram blocked the download). Drop them in /images/ig and /videos and add:
    // v01 powder coating / exhaust reel (Deb7IdaRyh7), p03 bike week prep (DeejgUrxnmv), v02 shop reel (DeF7wDauOI_),
    // p02 group ride prep (DfH3AJyRIsJ), p07 ready for the road (DeMrIltRn6e), v03 work in progress (DeF7LwrhHJT),
    // p04 ride together (DeUTei8xw42), p05 own the ride (DeR4h2ix3WD)
  ],
  // King James Version (English) and Reina-Valera 1909 (Spanish), both public domain.
  verses: [
    { ref: "Proverbs 21:31", refEs: "Proverbios 21:31", en: "The horse is prepared against the day of battle: but safety is of the LORD.", es: "El caballo se apareja para el día de la batalla: mas de Jehová es el salvar." },
    { ref: "Psalm 28:7", refEs: "Salmos 28:7", en: "The LORD is my strength and my shield; my heart trusted in him, and I am helped.", es: "Jehová es mi fortaleza y mi escudo: en él esperó mi corazón, y fuí ayudado." },
    { ref: "Ecclesiastes 4:12", refEs: "Eclesiastés 4:12", en: "And if one prevail against him, two shall withstand him; and a threefold cord is not quickly broken.", es: "Y si alguno prevaleciere contra el uno, dos estarán contra él; y cordón de tres dobleces no presto se rompe." },
    { ref: "Proverbs 27:17", refEs: "Proverbios 27:17", en: "Iron sharpeneth iron; so a man sharpeneth the countenance of his friend.", es: "Hierro con hierro se aguza; y el hombre aguza el rostro de su amigo." },
    { ref: "Joshua 1:9", refEs: "Josué 1:9", en: "Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.", es: "Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en donde quiera que fueres." },
    { ref: "Proverbs 16:9", refEs: "Proverbios 16:9", en: "A man's heart deviseth his way: but the LORD directeth his steps.", es: "El corazón del hombre piensa su camino: mas Jehová endereza sus pasos." }
  ],
  // Hours: Monday to Sunday, 24h strings, null = closed. PLACEHOLDER until the shop confirms.
  hours: [ { o: "09:00", c: "17:00" }, { o: "09:00", c: "17:00" }, { o: "09:00", c: "17:00" }, { o: "09:00", c: "17:00" }, { o: "09:00", c: "17:00" }, { o: "09:00", c: "14:00" }, null ]
};
