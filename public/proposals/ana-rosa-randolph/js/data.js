/* Sender Retreat Foundation card content, Ana I. Rosa Randolph. (c) Finesse Media LLC. All rights reserved.
   The back office edits a saved copy of this; this file is the original. */
window.SRF = {
  slug: "ana-rosa-randolph", name: "Ana I. Rosa Randolph", first: "Ana", given: "Ana I.", family: "Rosa Randolph", suffix: "MS, RD, LD",
  title: { en: "Founder and CEO", es: "Fundadora y CEO" },
  clientName: "Ana I. Rosa Randolph of the Sender Retreat Foundation",
  photo: "images/portrait.webp",
  phone: "+13867344442",       // office line, from senderretreat.org
  textPhone: "+13864534827",   // Foundation line, from their event banner
  email: "senderfoundation@gmail.com",
  url: "https://okunami.pro/proposals/ana-rosa-randolph/",
  donate: "https://www.zeffy.com/embed/donation-form/donate-to-make-a-difference-9593",
  schemes: [["sky", "Sky & gold", "Cielo y dorado", "#8CCBF0"], ["powder", "Powder blue & peach", "Azul claro y durazno", "#A9C9F2"], ["peri", "Periwinkle & apricot", "Azul lavanda y albaricoque", "#B7BDF5"], ["lav", "Lavender & butter", "Lavanda y mantequilla", "#D3BDF2"], ["mauve", "Mauve & sage", "Malva y salvia", "#E3B7DA"], ["blush", "Blush pink & seafoam", "Rosa y verde mar", "#F9BFCB"]],
  looks: {
    l1: { name: "Open Hands", en: "Open Hands: the hands from your logo hold you up, with hearts rising.", es: "Open Hands: las manos de tu logo te sostienen, con corazones que suben." },
    l2: { name: "Golden Years", en: "Golden Years: you in the center of a sunrise over DeLand.", es: "Golden Years: tú en el centro de un amanecer sobre DeLand." },
    l3: { name: "Family Album", en: "Family Album: a photo print, like the ones families keep.", es: "Family Album: una foto impresa, como las que guardan las familias." },
    l4: { name: "No Senior Left Behind", en: "No Senior Left Behind: a chain of seniors holding hands, so you can see the promise.", es: "No Senior Left Behind: una cadena de mayores tomados de la mano, para que se vea la promesa." },
    l5: { name: "Every Heartbeat", en: "Every Heartbeat: one heartbeat runs behind you, because every heartbeat matters.", es: "Every Heartbeat: un latido pasa detrás de ti, porque cada latido cuenta." },
    l6: { name: "Community Quilt", en: "Community Quilt: stitched patches, one for everyone you serve.", es: "Community Quilt: retazos cosidos, uno por cada persona que sirven." }
  },
  // What people can ask for. sid ties each one to the request form.
  services: [
    { sid: "tour", en: "Tour a center", es: "Visitar un centro", den: "Free, with no obligation", des: "Gratis y sin compromiso" },
    { sid: "scholarship", en: "Ask about a scholarship", es: "Preguntar por una beca", den: "Up to two days of adult day care a week", des: "Hasta dos días de cuidado diurno por semana." },
    { sid: "sponsor", en: "Sponsor a senior", es: "Apadrinar a un adulto mayor", den: "Cover days of care for someone who can't.", des: "Cubre días de cuidado para quien no puede pagarlos." },
    { sid: "volunteer", en: "Volunteer", es: "Ser voluntario", den: "Crafts, games, music or good company. We train you.", des: "Manualidades, juegos, música o compañía. Te entrenamos." },
    { sid: "partner", en: "Sponsor or partner", es: "Auspiciar o colaborar", den: "Join us for our next community event.", des: "Únete a nuestro próximo evento." }
  ],
  // Where each kind of visitor starts. A service id opens the request form; the others open their own panel.
  paths: {
    care: [["#apply", "Apply for a scholarship", "Solicitar una beca", "Up to two days of care a week", "Hasta dos días de cuidado por semana"], ["tour", "Tour a center", "Visitar un centro", "DeLand or Orange City", "DeLand u Orange City"], ["#lines", "Caregiver help lines", "Líneas de ayuda", "Someone to call right now", "A quién llamar ahora mismo"]],
    give: [["#donate", "Donate online", "Donar en línea", "Tax-deductible, with a receipt", "Deducible de impuestos, con recibo"], ["sponsor", "Sponsor a senior", "Apadrinar a un adulto mayor", "Adopt a Senior program", "Programa Adopt a Senior"], ["#check", "Mail a check", "Enviar un cheque", "Where to send it", "A dónde enviarlo"]],
    help: [["volunteer", "Volunteer with us", "Sé voluntario", "No experience needed", "No necesitas experiencia"], ["partner", "Partner on an event", "Colabora en un evento", "Businesses and groups welcome", "Negocios y grupos bienvenidos"], ["#share", "Spread the word", "Corre la voz", "Send this card to a friend", "Envía esta tarjeta a alguien"]]
  },
  // What a sponsored day includes, from the Adopt a Senior page.
  day: [
    ["Health checks", "Salud", "Blood pressure, blood sugar and weight are tracked, and licensed staff handle medications.", "Se revisa la presión, el azúcar y el peso, y personal licenciado maneja los medicamentos."],
    ["Meals", "Comidas", "Two meals and a snack every day, with menus approved by a registered dietitian.", "Dos comidas y una merienda al día, con menús aprobados por una dietista registrada."],
    ["Therapy", "Terapia", "Physical and occupational therapy on site, when a doctor orders it.", "Terapia física y ocupacional en el centro, con orden médica."],
    ["Company", "Compañía", "Crafts, games, music and conversation, so nobody spends the day alone.", "Manualidades, juegos, música y conversación, para que nadie pase el día solo."],
    ["Personal care", "Cuidado personal", "Help with showers and grooming, always with dignity.", "Ayuda con el baño y el arreglo personal, siempre con dignidad."],
    ["Rides", "Transporte", "Transportation to and from the center when the sponsorship covers it.", "Transporte de ida y vuelta cuando el patrocinio lo cubre."]
  ],
  // Thank-you notes published on senderretreat.org.
  words: [
    { en: "Your generosity has made a real difference in the lives of our seniors.", es: "Su generosidad ha marcado una verdadera diferencia en la vida de nuestros adultos mayores.", by: "Maria Rodriguez" },
    { en: "Your support is a beacon of hope.", es: "Su apoyo es un faro de esperanza.", by: "Elba Rosario" },
    { en: "From our family to yours, thank you for standing with us.", es: "De nuestra familia a la suya, gracias por estar con nosotros.", by: "Margarita Nadal" }
  ],
  places: [
    { name: "Sender Retreat", street: "1270 Orange Camp Rd", city: "DeLand, FL 32724", tel: "+13867344442", telp: "(386) 734-4442", q: "1270+Orange+Camp+Rd,+DeLand,+FL+32724" },
    { name: "Stay For A Day", street: "1001 TownCenter Drive", city: "Orange City, FL 32763", tel: "+13868510691", telp: "(386) 851-0691", q: "1001+TownCenter+Drive,+Orange+City,+FL+32763" }
  ],
  uploads: [],
  // Monday to Sunday, 24h strings, null = closed. From senderretreat.org.
  hours: [{ o: "08:00", c: "17:00" }, { o: "08:00", c: "17:00" }, { o: "08:00", c: "17:00" }, { o: "08:00", c: "17:00" }, { o: "08:00", c: "17:00" }, null, null]
};
