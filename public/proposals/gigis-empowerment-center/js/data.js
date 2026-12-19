/* Gigi's Empowerment Center card content. (c) Finesse Media LLC. All rights reserved.
   The back office edits a saved copy of this; this file is the original. */
window.GEC = {
  slug: "gigis-empowerment-center",
  clientName: "Gilarys Garcia of Gigi's Empowerment Center",
  first: "Gilarys",
  phone: "+13869563185",
  phonePretty: "(386) 956-3185",
  url: "https://okunami.pro/proposals/gigis-empowerment-center/",
  headway: "https://care.headway.co/providers/gilarys-garcia",
  looks: {
    l1: { name: "Golden Lotus", en: "Golden Lotus: the lotus from your logo in gold leaf, opening behind you.", es: "Golden Lotus: la flor de loto de tu logo en hoja de oro, abriéndose detrás de ti." },
    l2: { name: "Open Door", en: "Open Door: a sunlit gold archway, because everyone is welcome here.", es: "Open Door: un arco dorado lleno de luz, porque aquí todos son bienvenidos." },
    l3: { name: "Kintsugi", en: "Kintsugi: cream porcelain repaired with gold. What was broken becomes beautiful.", es: "Kintsugi: porcelana crema reparada con oro. Lo que se rompió se vuelve hermoso." },
    l4: { name: "Heal Grow Rise", en: "Heal Grow Rise: your motto as bold bands of champagne, honey and plum.", es: "Heal Grow Rise: tu lema en franjas grandes de champán, miel y ciruela." },
    l5: { name: "Affirmation Deck", en: "Affirmation Deck: opens on a card of encouragement people can flip through.", es: "Affirmation Deck: abre con una tarjeta de ánimo que la gente puede pasar." },
    l6: { name: "Stained Glass", en: "Stained Glass: a gold-framed sunrise in every color of your logo.", es: "Stained Glass: un amanecer enmarcado en oro con todos los colores de tu logo." }
  },
  // Session types. sid ties each one to the booking request.
  services: [
    { sid: "individual", en: "Individual therapy", es: "Terapia individual", den: "One on one, at your pace.", des: "Uno a uno, a tu ritmo." },
    { sid: "youth", en: "Child or teen therapy", es: "Terapia para niños o adolescentes", den: "A safe place for kids and teens to talk.", des: "Un lugar seguro para que niños y adolescentes hablen." },
    { sid: "family", en: "Family counseling", es: "Consejería familiar", den: "Work through it together.", des: "Para trabajarlo juntos." },
    { sid: "group", en: "Group therapy", es: "Terapia de grupo", den: "Heal alongside people who get it.", des: "Sana junto a personas que te entienden." }
  ],
  // Where she can help, from her public profile. Pressing one opens booking on the matching session type.
  topics: {
    adults: [
      ["individual", "Anxiety and stress", "Ansiedad y estrés"], ["individual", "Depression", "Depresión"], ["individual", "Trauma and PTSD", "Trauma y TEPT"],
      ["individual", "Grief and loss", "Duelo y pérdida"], ["individual", "Panic", "Ataques de pánico"], ["individual", "ADHD", "TDAH"],
      ["individual", "Anger management", "Manejo del enojo"], ["individual", "Living with a chronic condition", "Vivir con una condición crónica"], ["individual", "Identity and culture", "Identidad y cultura"], ["individual", "Relationships", "Relaciones"]
    ],
    moms: [["individual", "Pregnancy and postpartum", "Embarazo y posparto"], ["individual", "Infertility", "Infertilidad"], ["individual", "Adjusting to motherhood", "Adaptarse a la maternidad"], ["individual", "Women's issues", "Temas de la mujer"]],
    family: [["youth", "Children", "Niños"], ["youth", "Teens", "Adolescentes"], ["family", "Family issues", "Temas de familia"], ["family", "Child and parent together", "Niños y padres juntos"]]
  },
  insurance: ["Aetna", "Cigna", "Florida Blue", "Ascension Health Plan", "Carelon Behavioral Health", "Curative"],
  // The first one is from her own Instagram post. The rest are starters for her to approve or replace in the back office.
  affirmations: [
    { en: "I am allowed to rest. Rest is how I gather my strength.", es: "Tengo permiso para descansar. Así recupero mis fuerzas." },
    { en: "I can take this one small step at a time.", es: "Puedo ir un pasito a la vez." },
    { en: "I don't have to carry all of it alone.", es: "No tengo que cargar con todo yo sola." },
    { en: "Asking for help is a strong thing to do.", es: "Pedir ayuda también es ser fuerte." },
    { en: "My feelings are real, and they deserve room.", es: "Lo que siento es real y merece espacio." },
    { en: "I am growing, even on the quiet days.", es: "Estoy creciendo, aun en los días callados." },
    { en: "I can begin again today.", es: "Hoy puedo empezar de nuevo." }
  ],
  // Her own Instagram posts, shown inside the card.
  posts: [
    { id: "DgeHtqXkaTQ", en: "The office at Christmas", es: "La oficina en Navidad" },
    { id: "DgWI_vIRvO0", en: "Adding the finishing touches", es: "Los últimos detalles" },
    { id: "DgTzEtsRVD5", en: "From an empty room to a place for healing", es: "De un cuarto vacío a un lugar para sanar" },
    { id: "DhCTuTUkUAS", en: "Opening day invitation", es: "Invitación a la inauguración" },
    { id: "DgnmTGYEXoi", en: "Rest is not giving up", es: "Descansar no es rendirse" }
  ],
  uploads: [],
  // Monday to Sunday, 24h strings, null = closed. PLACEHOLDER (afternoons) until Gilarys confirms her hours.
  hours: [{ o: "12:00", c: "18:00" }, { o: "12:00", c: "18:00" }, { o: "12:00", c: "18:00" }, { o: "12:00", c: "18:00" }, { o: "12:00", c: "18:00" }, null, null]
};
