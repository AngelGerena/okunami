/* Terms of Service and Privacy Policy, in English and Spanish. The English text controls.
   Written to match what OKUNAMI actually does today. Have a lawyer review before relying on it, and update it
   whenever data practices, providers or pricing rules change. */
export type LegalLang = 'en' | 'es';
export interface LegalSection { id: string; title: Record<LegalLang, string>; body: Record<LegalLang, string[]> }
export const LEGAL_UPDATED: Record<LegalLang, string> = {"en": "December 11, 2026", "es": "11 de diciembre de 2026"};
export const PRIVACY: LegalSection[] = [
 {
  "id": "who",
  "title": {
   "en": "1. Who this policy covers",
   "es": "1. A quién cubre esta política"
  },
  "body": {
   "en": [
    "This Privacy Policy explains how Finesse Media LLC (\"Finesse Media\") collects, uses and protects personal information when you use OKUNAMI (the website, apps and tools at okunami.pro and any address we use for OKUNAMI) and OKUNAMI Studio services.",
    "Finesse Media LLC is based in Deltona, Florida, USA, and is the controller (the party that decides how your personal information is used). Contact: angel@finessemedia.pro."
   ],
   "es": [
    "Esta Política de privacidad explica cómo Finesse Media LLC (\"Finesse Media\") recopila, usa y protege la información personal cuando usas OKUNAMI (el sitio web, las apps y herramientas en okunami.pro y cualquier dirección que usemos para OKUNAMI) y los servicios de OKUNAMI Studio.",
    "Finesse Media LLC tiene su sede en Deltona, Florida, EE. UU., y es el responsable del tratamiento (quien decide cómo se usa tu información personal). Contacto: angel@finessemedia.pro."
   ]
  }
 },
 {
  "id": "collect",
  "title": {
   "en": "2. Information we collect",
   "es": "2. Información que recopilamos"
  },
  "body": {
   "en": [
    "• Account information: your email address and a password (stored only in scrambled, hashed form by our authentication provider). If you sign in with Google, we receive your name and email from Google.",
    "• Card content you add: your name, job title, business, photo, logo, phone and WhatsApp numbers, email, website, address, hours, social and booking links, services, gallery photos, and any video, audio or fonts you upload. If you add information about other people (for example staff), you are responsible for having their permission.",
    "• Billing information: payments are handled by Stripe. We do not see or store your full card number. We keep your Stripe customer and subscription identifiers, plan, billing interval, number of cards, status and renewal date.",
    "• Card activity: when someone views, saves, shares or presses a button on a published card, we record the card, the type of action and the time. We do not record the visitor's name, email or device identity in this activity data.",
    "• Technical data: our hosting and database providers keep standard server logs (such as IP address, browser type and request time) for security and reliability.",
    "• Messages: what you send us by email or WhatsApp, and information you give us for Studio projects."
   ],
   "es": [
    "• Información de la cuenta: tu correo electrónico y una contraseña (que nuestro proveedor de autenticación guarda solo de forma cifrada y no reversible). Si inicias sesión con Google, recibimos tu nombre y correo de Google.",
    "• Contenido de tu tarjeta: tu nombre, cargo, negocio, foto, logotipo, teléfonos y WhatsApp, correo, sitio web, dirección, horario, enlaces sociales y de reservas, servicios, fotos de galería y cualquier video, audio o fuente que subas. Si agregas información de otras personas (por ejemplo, tu equipo), eres responsable de contar con su permiso.",
    "• Información de facturación: los pagos los procesa Stripe. No vemos ni guardamos el número completo de tu tarjeta. Conservamos tus identificadores de cliente y suscripción de Stripe, el plan, el intervalo de cobro, el número de tarjetas, el estado y la fecha de renovación.",
    "• Actividad de la tarjeta: cuando alguien ve, guarda, comparte o pulsa un botón de una tarjeta publicada, registramos la tarjeta, el tipo de acción y la hora. En estos datos de actividad no registramos el nombre, el correo ni la identidad del dispositivo del visitante.",
    "• Datos técnicos: nuestros proveedores de alojamiento y base de datos guardan registros estándar del servidor (como la dirección IP, el tipo de navegador y la hora de la solicitud) por seguridad y fiabilidad.",
    "• Mensajes: lo que nos envías por correo o WhatsApp y la información que nos das para proyectos de Studio."
   ]
  }
 },
 {
  "id": "use",
  "title": {
   "en": "3. How we use information, and our legal bases",
   "es": "3. Cómo usamos la información y nuestras bases legales"
  },
  "body": {
   "en": [
    "We use personal information to: provide and secure your account and cards; show your published cards to the people you share them with; process payments and manage subscriptions; send service messages such as verification and password-reset emails; give support; prevent abuse and enforce our Terms; show you simple counts of views and actions on your own cards; and meet legal obligations.",
    "Where the GDPR or UK GDPR applies, our legal bases are: performance of our contract with you; our legitimate interests in running, securing and improving OKUNAMI; your consent where we ask for it (and you may withdraw it at any time); and compliance with legal obligations.",
    "Finesse Media does not sell personal information, does not share it for cross-context behavioral advertising, and does not use advertising or analytics trackers on OKUNAMI."
   ],
   "es": [
    "Usamos la información personal para: proporcionar y proteger tu cuenta y tus tarjetas; mostrar tus tarjetas publicadas a las personas con las que las compartes; procesar pagos y administrar suscripciones; enviar mensajes del servicio, como correos de verificación y de restablecimiento de contraseña; dar soporte; prevenir abusos y hacer cumplir nuestros Términos; mostrarte conteos sencillos de vistas y acciones en tus propias tarjetas; y cumplir obligaciones legales.",
    "Cuando se aplica el RGPD o el RGPD del Reino Unido, nuestras bases legales son: la ejecución de nuestro contrato contigo; nuestros intereses legítimos en operar, proteger y mejorar OKUNAMI; tu consentimiento cuando lo pedimos (que puedes retirar en cualquier momento); y el cumplimiento de obligaciones legales.",
    "Finesse Media no vende información personal, no la comparte para publicidad conductual entre contextos y no usa rastreadores publicitarios ni de analítica en OKUNAMI."
   ]
  }
 },
 {
  "id": "public",
  "title": {
   "en": "4. Published cards are public",
   "es": "4. Las tarjetas publicadas son públicas"
  },
  "body": {
   "en": [
    "A card you publish can be seen by anyone who has its link or QR code. Do not put information on a published card that you do not want others to see. Anyone who views a card can copy or save its contents (for example, by saving the contact). Unpublished cards are visible only to you."
   ],
   "es": [
    "Una tarjeta que publicas puede ser vista por cualquier persona que tenga su enlace o código QR. No pongas en una tarjeta publicada información que no quieras que otros vean. Quien vea una tarjeta puede copiar o guardar su contenido (por ejemplo, guardando el contacto). Las tarjetas sin publicar solo las ves tú."
   ]
  }
 },
 {
  "id": "share",
  "title": {
   "en": "5. Who we share information with",
   "es": "5. Con quién compartimos información"
  },
  "body": {
   "en": [
    "We use trusted service providers who process information for us under agreements that limit their use of it:",
    "• Supabase: database, authentication and file storage.",
    "• Netlify: website hosting.",
    "• Stripe: payment processing and billing.",
    "• Google (Gemini): if your card has an AI agent, a visitor's question and the information you gave the agent are sent to Google's Gemini service to write a reply. We keep usage numbers (message counts, tokens and cost), not the text of conversations, unless the owner chooses to save the questions the agent could not answer.",
    "• Email delivery providers: to send verification, sign-in and password-reset emails.",
    "• Twilio: to send Finesse Media WhatsApp alerts about requests that need attention, which can include your name, business and phone number.",
    "• Anthropic (Claude): if you chat with an AI sales assistant on a reseller's card, your messages are sent to Anthropic's Claude service to write a reply.",
    "• Google: web fonts load from Google Fonts when you or a visitor opens a page, which means Google receives the visitor's IP address and browser details. If Google sign-in is enabled, Google also handles that sign-in.",
    "Links such as WhatsApp, maps and social networks open third-party services that have their own privacy policies. We may also disclose information if required by law, to protect rights and safety, or as part of a sale or reorganization of the business, with notice where required."
   ],
   "es": [
    "Usamos proveedores de confianza que procesan información por nosotros bajo acuerdos que limitan su uso:",
    "• Supabase: base de datos, autenticación y almacenamiento de archivos.",
    "• Netlify: alojamiento del sitio web.",
    "• Stripe: procesamiento de pagos y facturación.",
    "• Google (Gemini): si tu tarjeta tiene un agente de IA, la pregunta del visitante y la información que diste al agente se envían al servicio Gemini de Google para redactar una respuesta. Guardamos números de uso (cantidad de mensajes, tokens y costo), no el texto de las conversaciones, salvo que el propietario elija guardar las preguntas que el agente no pudo responder.",
    "• Proveedores de correo electrónico: para enviar correos de verificación, acceso y restablecimiento de contraseña.",
    "• Twilio: para enviar a Finesse Media alertas por WhatsApp sobre solicitudes que necesitan atención, que pueden incluir tu nombre, negocio y teléfono.",
    "• Anthropic (Claude): si chateas con un asistente de ventas con IA en la tarjeta de un revendedor, tus mensajes se envían al servicio Claude de Anthropic para redactar una respuesta.",
    "• Google: las fuentes web se cargan desde Google Fonts cuando tú o un visitante abren una página, por lo que Google recibe la dirección IP y los datos del navegador del visitante. Si el inicio de sesión con Google está activado, Google también gestiona ese inicio de sesión.",
    "Los enlaces como WhatsApp, mapas y redes sociales abren servicios de terceros con sus propias políticas de privacidad. También podemos divulgar información si la ley lo exige, para proteger derechos y seguridad, o como parte de una venta o reorganización del negocio, con aviso cuando corresponda."
   ]
  }
 },
 {
  "id": "transfers",
  "title": {
   "en": "6. International transfers",
   "es": "6. Transferencias internacionales"
  },
  "body": {
   "en": [
    "Finesse Media is based in the United States, and our providers may process information in the United States and other countries. When we transfer personal information from the European Economic Area, the United Kingdom or Switzerland, we rely on appropriate safeguards such as Standard Contractual Clauses."
   ],
   "es": [
    "Finesse Media tiene su sede en Estados Unidos y nuestros proveedores pueden procesar información en Estados Unidos y otros países. Cuando transferimos información personal desde el Espacio Económico Europeo, el Reino Unido o Suiza, nos basamos en garantías adecuadas, como las Cláusulas Contractuales Tipo."
   ]
  }
 },
 {
  "id": "keep",
  "title": {
   "en": "7. How long we keep information",
   "es": "7. Cuánto tiempo conservamos la información"
  },
  "body": {
   "en": [
    "We keep account and card information while your account is open. When you delete a card or your account, we delete the related content, except information we must keep for legal, tax, security or fraud-prevention reasons, and records needed to enforce one-per-person offers. Copies in backups are removed on a normal rotation. Card activity counts are deleted with the card."
   ],
   "es": [
    "Conservamos la información de la cuenta y de las tarjetas mientras tu cuenta esté abierta. Cuando eliminas una tarjeta o tu cuenta, borramos el contenido relacionado, salvo la información que debemos conservar por razones legales, fiscales, de seguridad o de prevención del fraude, y los registros necesarios para hacer cumplir ofertas de una por persona. Las copias en respaldos se eliminan con una rotación normal. Los conteos de actividad se borran junto con la tarjeta."
   ]
  }
 },
 {
  "id": "rights",
  "title": {
   "en": "8. Your rights and choices",
   "es": "8. Tus derechos y opciones"
  },
  "body": {
   "en": [
    "Depending on where you live, you may have the right to access, correct, delete or export your personal information, to object to or restrict certain uses, to withdraw consent, and to complain to your data protection authority.",
    "• EEA, UK and Switzerland: rights under the GDPR and UK GDPR, including access, rectification, erasure, restriction, portability and objection.",
    "• California and other US states: you may request to know, access, correct and delete your personal information. Finesse Media does not sell or share personal information as those laws define it, so there is nothing to opt out of. We will not discriminate against you for using your rights.",
    "• Brazil (LGPD), Canada (PIPEDA) and other countries: you may exercise the rights your local law gives you.",
    "You can edit or delete your cards and account in OKUNAMI at any time. For anything else, email angel@finessemedia.pro. We may need to verify your identity, and we will respond within the time your law requires (generally 30 to 45 days)."
   ],
   "es": [
    "Según dónde vivas, puedes tener derecho a acceder, corregir, eliminar o exportar tu información personal, a oponerte a ciertos usos o restringirlos, a retirar tu consentimiento y a presentar una queja ante tu autoridad de protección de datos.",
    "• EEE, Reino Unido y Suiza: derechos bajo el RGPD y el RGPD del Reino Unido, incluidos acceso, rectificación, supresión, limitación, portabilidad y oposición.",
    "• California y otros estados de EE. UU.: puedes solicitar conocer, acceder, corregir y eliminar tu información personal. Finesse Media no vende ni comparte información personal en el sentido de esas leyes, por lo que no hay nada de lo que optar por salir. No te discriminaremos por ejercer tus derechos.",
    "• Brasil (LGPD), Canadá (PIPEDA) y otros países: puedes ejercer los derechos que te da la ley local.",
    "Puedes editar o eliminar tus tarjetas y tu cuenta en OKUNAMI en cualquier momento. Para cualquier otra cosa, escribe a angel@finessemedia.pro. Es posible que debamos verificar tu identidad y responderemos en el plazo que exija tu ley (por lo general, de 30 a 45 días)."
   ]
  }
 },
 {
  "id": "security",
  "title": {
   "en": "9. Security",
   "es": "9. Seguridad"
  },
  "body": {
   "en": [
    "We use encrypted connections (HTTPS), password hashing, access controls that limit each account to its own data, and reputable providers. No system is perfectly secure. If a breach affects your personal information, we will notify you and the authorities as the law requires."
   ],
   "es": [
    "Usamos conexiones cifradas (HTTPS), cifrado de contraseñas, controles de acceso que limitan cada cuenta a sus propios datos y proveedores reconocidos. Ningún sistema es perfectamente seguro. Si una brecha afecta tu información personal, te lo notificaremos a ti y a las autoridades como exija la ley."
   ]
  }
 },
 {
  "id": "children",
  "title": {
   "en": "10. Children",
   "es": "10. Menores de edad"
  },
  "body": {
   "en": [
    "OKUNAMI is for businesses and adults. It is not directed to children under 13 (or under 16 where local law sets that age), and we do not knowingly collect their information. If you believe a child has given us information, contact us and we will delete it."
   ],
   "es": [
    "OKUNAMI es para negocios y adultos. No está dirigido a menores de 13 años (o de 16 donde la ley local fije esa edad) y no recopilamos a sabiendas su información. Si crees que un menor nos dio información, contáctanos y la eliminaremos."
   ]
  }
 },
 {
  "id": "cookies",
  "title": {
   "en": "11. Cookies and browser storage",
   "es": "11. Cookies y almacenamiento del navegador"
  },
  "body": {
   "en": [
    "OKUNAMI does not use advertising or analytics cookies. It uses your browser's storage to keep you signed in and to remember choices such as your language, editor view, sound setting and chosen plan. You can clear this storage in your browser; you will then be signed out and these choices reset."
   ],
   "es": [
    "OKUNAMI no usa cookies publicitarias ni de analítica. Usa el almacenamiento de tu navegador para mantener tu sesión y recordar opciones como tu idioma, la vista del editor, el sonido y el plan elegido. Puedes borrar este almacenamiento en tu navegador; entonces se cerrará tu sesión y estas opciones se reiniciarán."
   ]
  }
 },
 {
  "id": "changes",
  "title": {
   "en": "12. Changes and contact",
   "es": "12. Cambios y contacto"
  },
  "body": {
   "en": [
    "We may update this policy. If a change is significant, we will tell you in OKUNAMI or by email before it takes effect. The date at the top shows the latest version.",
    "Questions or requests: Finesse Media LLC, Deltona, Florida, USA. angel@finessemedia.pro."
   ],
   "es": [
    "Podemos actualizar esta política. Si un cambio es importante, te avisaremos en OKUNAMI o por correo antes de que entre en vigor. La fecha al inicio indica la versión más reciente.",
    "Preguntas o solicitudes: Finesse Media LLC, Deltona, Florida, EE. UU. angel@finessemedia.pro."
   ]
  }
 }
];
export const TERMS: LegalSection[] = [
 {
  "id": "agree",
  "title": {
   "en": "1. Agreement",
   "es": "1. Acuerdo"
  },
  "body": {
   "en": [
    "These Terms of Service (\"Terms\") are an agreement between you and Finesse Media LLC (\"Finesse Media\"), Deltona, Florida, USA, for your use of OKUNAMI and OKUNAMI Studio (together, the \"Service\"). The Service includes the okunami.pro website and its subdomains, every card published on OKUNAMI, the OKUNAMI editor and dashboard, and any Studio card, assistant or feature Finesse Media builds or hosts for you.",
    "By visiting or using okunami.pro or any part of the Service, including browsing the site, creating an account, starting a free trial, making a purchase, requesting Studio work, or publishing or managing a card, you agree to be bound by these Terms and our Privacy Policy. If you do not agree, do not use the Service. If you use the Service for a business, you confirm you can bind that business, and the business is bound too. You must be at least 18 or the age of majority where you live."
   ],
   "es": [
    "Estos Términos de Servicio (\"Términos\") son un acuerdo entre tú y Finesse Media LLC (\"Finesse Media\"), Deltona, Florida, EE. UU., para tu uso de OKUNAMI y OKUNAMI Studio (en conjunto, el \"Servicio\"). El Servicio incluye el sitio web okunami.pro y sus subdominios, cada tarjeta publicada en OKUNAMI, el editor y el panel de OKUNAMI, y cualquier tarjeta, asistente o función de Studio que Finesse Media cree o aloje para ti.",
    "Al visitar o usar okunami.pro o cualquier parte del Servicio, lo que incluye navegar por el sitio, crear una cuenta, empezar una prueba gratis, hacer una compra, solicitar trabajo de Studio, o publicar o administrar una tarjeta, aceptas quedar obligado por estos Términos y nuestra Política de Privacidad. Si no estás de acuerdo, no uses el Servicio. Si usas el Servicio para un negocio, confirmas que puedes obligar a ese negocio, y el negocio también queda obligado. Debes tener al menos 18 años o la mayoría de edad donde vives."
   ]
  }
 },
 {
  "id": "service",
  "title": {
   "en": "2. The Service",
   "es": "2. El Servicio"
  },
  "body": {
   "en": [
    "OKUNAMI lets you create and publish digital business cards that people can open or scan, and save to their phones. Features marked \"coming soon\" are plans, not promises, and may change or never launch. We may change, add or remove features. We work to keep the Service available but do not guarantee uninterrupted or error-free operation."
   ],
   "es": [
    "OKUNAMI te permite crear y publicar tarjetas de presentación digitales que las personas pueden abrir o escanear, y guardar en sus teléfonos. Las funciones marcadas como \"próximamente\" son planes, no promesas, y pueden cambiar o no lanzarse. Podemos cambiar, agregar o quitar funciones. Trabajamos para mantener el Servicio disponible, pero no garantizamos que funcione sin interrupciones ni errores."
   ]
  }
 },
 {
  "id": "accounts",
  "title": {
   "en": "3. Your account",
   "es": "3. Tu cuenta"
  },
  "body": {
   "en": [
    "Give accurate information and keep your sign-in details secure. You are responsible for activity under your account, including cards made for staff or clients under it. Tell us right away at angel@finessemedia.pro if you suspect unauthorized use. One person or business should not create multiple accounts to get around plan limits or offers."
   ],
   "es": [
    "Proporciona información veraz y mantén seguros tus datos de acceso. Eres responsable de la actividad de tu cuenta, incluidas las tarjetas creadas para tu personal o clientes bajo ella. Avísanos de inmediato a angel@finessemedia.pro si sospechas un uso no autorizado. Una misma persona o negocio no debe crear varias cuentas para eludir los límites de los planes u ofertas."
   ]
  }
 },
 {
  "id": "plans",
  "title": {
   "en": "4. Plans, billing and cancellation",
   "es": "4. Planes, facturación y cancelación"
  },
  "body": {
   "en": [
    "Lite is free and includes one card and a limited set of designs. New accounts get a free 14-day Pro trial: every Pro design and no badge on their one card. No payment details are needed, and nothing is charged when the trial ends; the account simply continues on Lite, the card stays online, and a Pro design is shown as a Lite design until you upgrade. Pro, Care and Business are paid subscriptions. Business is priced per card per month, and you choose how many cards you need (from 3 cards). If you need more cards than the plan page offers, contact us. Prices are in US dollars and shown before you pay; taxes may be added where required.",
    "Plans at a glance. Lite is free: one card, a limited set of designs and a small OKUNAMI badge. Pro is for people who build and edit their own cards in the OKUNAMI editor: up to 3 cards, every design, and no badge. Pro does not include any work by Finesse Media; if you ask us to make changes for you on Pro, we quote them as Studio work. Care is for people who want us to keep their card updated: one card with everything in Pro, plus up to 2 small edits a month made by Finesse Media and support from our team. Business is for teams, priced per card. The plan page shows the current features and prices of each plan.",
    "The free Pro trial is one per person and per business. Creating extra accounts, using different emails or sharing accounts to get more than one trial, or to keep paid features without paying, is not allowed. If we find this, we may end the trial early, move the accounts to Lite, or suspend them.",
    "Pro, Care and Business cards can have a personalized address on okunami.pro, such as yourname.okunami.pro. Finesse Media sets these up by hand. Addresses are first come, first served, must not infringe anyone's rights or impersonate a person or business, and may be changed or reclaimed if they break these Terms. The address belongs to OKUNAMI and is not a domain you own. It stops working if your paid plan ends. On Care and Business you can connect a domain you already own: free if you add the record yourself, or $39 one time for a Domain Hookup, where Finesse Media connects it for you (free on a yearly plan). Finesse Media can also register a new domain for you for $49 one time, plus the cost of the domain.",
    "Care includes up to 2 small edits a month made by Finesse Media. A small edit is one change that takes about 15 minutes or less, such as swapping a photo or logo, updating hours, prices, services or a menu, changing or adding a link or button, or fixing wording. A new design or look, a brand-new section, or larger work is not a small edit and is quoted separately as Studio work; a request we quote this way does not count toward your 2. Request edits from your dashboard. We aim to finish each one within 2 business days. The month runs on US Eastern time, and unused edits do not roll over or carry any cash value.",
    "Paid plans renew automatically each billing period (monthly or yearly) until you cancel. You can cancel any time from Manage billing in your dashboard; the plan stays active until the end of the period you already paid for. Except where the law requires otherwise or we state otherwise at purchase, payments are non-refundable and partial periods are not prorated.",
    "Payments are processed by Stripe and are subject to Stripe's terms. If a payment fails, we may retry it and, if it is not resolved, move your account to Lite. Your cards are kept, but cards beyond the Lite limit or on paid-only designs may be limited or shown with the free design. We will give at least 30 days' notice before changing the price of an existing subscription.",
    "If you think a charge is wrong, contact us first at angel@finessemedia.pro and we will work to fix it. If you dispute a charge with your bank or card company instead, we may pause your paid features and any Studio work, and unpublish paid-only designs, until the dispute is resolved.",
    "AI agents and credits. AI agents are optional add-ons built by Finesse Media for $50 one time per agent. They are not included in any plan or Studio package. An agent answers questions from visitors to your card. Agents run on credits, which are a prepaid balance you buy in packs. Credits are used only when the AI writes a reply; answers from information you have saved are free. Credit packs are a one-time purchase, not a subscription, and nothing renews unless you choose to buy again.",
    "Credits do not expire while your OKUNAMI account is open. Credits are non-refundable and cannot be exchanged for cash, except where the law requires otherwise or where we charged you in error. When your balance reaches zero, or your daily spending limit is reached, your agents pause and visitors are shown your contact details instead. We may change pack sizes and prices for future purchases; credits you have already bought keep their value.",
    "Agents write replies from the information you give them, and we add checks that stop a reply when it is not supported by that information, but we do not guarantee that every reply is accurate or complete. You are responsible for the information you provide and for how you use the agent. Do not use an agent for emergencies, or for medical, legal or financial advice. Visitor questions are sent to Google's Gemini service to write a reply. We may suspend an agent that is used to abuse the Service.",
    "Before an agent goes live, review the information it uses and tell us anything that is wrong or missing; keep it up to date as your prices, services and policies change. An agent's answers are general information about your business, not professional advice, and you remain responsible for the services you provide. The $50 setup is for building the agent and is non-refundable once the agent has been delivered to you."
   ],
   "es": [
    "Lite es gratis e incluye una tarjeta y un conjunto limitado de diseños. Las cuentas nuevas reciben una prueba Pro gratis de 14 días: todos los diseños Pro y sin insignia en su única tarjeta. No se piden datos de pago y no se cobra nada al terminar la prueba; la cuenta sigue en Lite, la tarjeta sigue en línea y un diseño Pro se muestra como un diseño Lite hasta que mejores tu plan. Pro, Care y Business son suscripciones de pago. Business se cobra por tarjeta al mes, y tú eliges cuántas tarjetas necesitas (desde 3 tarjetas). Si necesitas más tarjetas de las que ofrece la página de planes, contáctanos. Los precios están en dólares estadounidenses y se muestran antes de pagar; pueden añadirse impuestos donde corresponda.",
    "Los planes en resumen. Lite es gratis: una tarjeta, un conjunto limitado de diseños y una pequeña insignia de OKUNAMI. Pro es para quienes crean y editan sus propias tarjetas en el editor de OKUNAMI: hasta 3 tarjetas, todos los diseños y sin insignia. Pro no incluye trabajo de Finesse Media; si nos pides que hagamos cambios por ti en Pro, los cotizamos como trabajo de Studio. Care es para quienes quieren que mantengamos su tarjeta al día: una tarjeta con todo lo de Pro, más hasta 2 ediciones pequeñas al mes hechas por Finesse Media y soporte de nuestro equipo. Business es para equipos y se cobra por tarjeta. La página de planes muestra las funciones y precios actuales de cada plan.",
    "La prueba Pro gratis es una por persona y por negocio. No está permitido crear cuentas adicionales, usar correos distintos o compartir cuentas para obtener más de una prueba, o para conservar funciones de pago sin pagar. Si lo detectamos, podemos terminar la prueba antes, pasar las cuentas a Lite o suspenderlas.",
    "Las tarjetas Pro, Care y Business pueden tener una dirección personalizada en okunami.pro, como tunombre.okunami.pro. Finesse Media las configura manualmente. Las direcciones se asignan por orden de llegada, no deben infringir derechos de nadie ni hacerse pasar por una persona o negocio, y pueden cambiarse o recuperarse si incumplen estos Términos. La dirección pertenece a OKUNAMI y no es un dominio de tu propiedad. Deja de funcionar si termina tu plan de pago. Con Care y Business puedes conectar un dominio que ya tengas: gratis si agregas el registro tú mismo, o $39 una vez por una Conexión de Dominio, en la que Finesse Media lo conecta por ti (gratis con un plan anual). Finesse Media también puede registrar un dominio nuevo para ti por $49 una vez, más el costo del dominio.",
    "Care incluye hasta 2 ediciones pequeñas al mes hechas por Finesse Media. Una edición pequeña es un cambio que toma unos 15 minutos o menos, como cambiar una foto o el logo, actualizar horario, precios, servicios o un menú, cambiar o añadir un enlace o botón, o corregir texto. Un diseño o estilo nuevo, una sección completamente nueva o un trabajo más grande no es una edición pequeña y se cotiza aparte como trabajo de Studio; una solicitud que cotizamos así no cuenta para tus 2. Pide tus ediciones desde tu panel. Buscamos terminar cada una en 2 días laborables. El mes se cuenta en hora del Este de EE. UU., y las ediciones que no uses no se acumulan ni tienen valor en efectivo.",
    "Los planes de pago se renuevan automáticamente cada periodo de facturación (mensual o anual) hasta que canceles. Puedes cancelar en cualquier momento desde Administrar facturación en tu panel; el plan sigue activo hasta el final del periodo ya pagado. Salvo que la ley exija otra cosa o lo indiquemos al comprar, los pagos no son reembolsables y los periodos parciales no se prorratean.",
    "Los pagos los procesa Stripe y están sujetos a sus términos. Si un pago falla, podemos reintentarlo y, si no se resuelve, pasar tu cuenta a Lite. Tus tarjetas se conservan, pero las que excedan el límite de Lite o usen diseños de pago pueden limitarse o mostrarse con el diseño gratuito. Daremos al menos 30 días de aviso antes de cambiar el precio de una suscripción existente.",
    "Si crees que un cargo está mal, contáctanos primero en angel@finessemedia.pro y trabajaremos para corregirlo. Si en su lugar disputas un cargo con tu banco o tarjeta, podemos pausar tus funciones de pago y cualquier trabajo de Studio, y despublicar los diseños de pago, hasta que se resuelva la disputa.",
    "Agentes de IA y créditos. Los agentes de IA son extras opcionales que crea Finesse Media por $50 una vez por agente. No vienen incluidos en ningún plan ni paquete de Studio. Un agente responde preguntas de los visitantes de tu tarjeta. Los agentes funcionan con créditos, un saldo prepagado que compras en paquetes. Los créditos se usan solo cuando la IA escribe una respuesta; las respuestas tomadas de la información que guardaste son gratis. Los paquetes de créditos son una compra única, no una suscripción, y nada se renueva a menos que decidas comprar de nuevo.",
    "Los créditos no vencen mientras tu cuenta de OKUNAMI esté abierta. Los créditos no son reembolsables ni se pueden cambiar por dinero en efectivo, salvo que la ley exija otra cosa o que te hayamos cobrado por error. Cuando tu saldo llega a cero, o se alcanza tu límite de gasto diario, tus agentes se pausan y a los visitantes se les muestran tus datos de contacto. Podemos cambiar el tamaño y el precio de los paquetes en compras futuras; los créditos que ya compraste conservan su valor.",
    "Los agentes escriben respuestas a partir de la información que les das, y añadimos controles que detienen una respuesta cuando esa información no la respalda, pero no garantizamos que cada respuesta sea exacta o completa. Eres responsable de la información que proporcionas y de cómo usas el agente. No uses un agente para emergencias ni para asesoría médica, legal o financiera. Las preguntas de los visitantes se envían al servicio Gemini de Google para redactar una respuesta. Podemos suspender un agente que se use para abusar del Servicio.",
    "Antes de que un agente se active, revisa la información que usa y dinos lo que esté mal o falte; mantenla al día cuando cambien tus precios, servicios y políticas. Las respuestas de un agente son información general sobre tu negocio, no asesoría profesional, y tú sigues siendo responsable de los servicios que ofreces. Los $50 de configuración son por crear el agente y no son reembolsables una vez que el agente se te ha entregado."
   ]
  }
 },
 {
  "id": "studio",
  "title": {
   "en": "5. OKUNAMI Studio (done-for-you work)",
   "es": "5. OKUNAMI Studio (trabajo hecho para ti)"
  },
  "body": {
   "en": [
    "Studio projects are quoted individually. The scope, deliverables, revisions, price and timing are set in the written quote or message you accept, and that quote controls for that work if it differs from these Terms. Studio cards need a OKUNAMI Pro, Care or Business subscription. Any address on an okunami.pro subdomain is set up manually by Finesse Media. Finesse Media can also connect a domain you already own, on request.",
    "Approval and payment. We start after you accept the quote, and the setup fee is due before your card goes live unless your quote says otherwise. You review a private preview first. Once you approve the preview or your card is published, the setup fee is non-refundable. Your quote says how many rounds of revisions are included; more revisions or new requests are quoted separately. Timelines depend on you sending your content, photos and answers on time.",
    "Custom-coded cards. Some Studio cards are custom-built by Finesse Media outside the OKUNAMI editor, with features such as booking pop-ups, maps, assistants or their own back office. These cards cannot be edited in the OKUNAMI editor. Changes are made by Finesse Media, through Care edits or quoted Studio work, or by you in the card's own back office where one is included.",
    "Who owns what. You own your content: your name, logo, photos, text and other materials you give us. Finesse Media owns the designs, code, templates, animations and other work we create, including the card's look and its features. While your subscription is active and paid, you have a license to use your Studio card for your business. You may not copy, resell, reverse engineer, or move the card's design or code to another host or provider without a written agreement with Finesse Media. If you leave, we will send you your own content on request.",
    "If payment stops. If your subscription ends or a payment is not resolved, we may pause your Studio card and show a short notice in its place until it is paid. If it stays unpaid for 60 days, we may remove the card. Any personalized okunami.pro address stops working when your paid plan ends.",
    "Complimentary work. Anything we provide at no charge, such as a free card, feature or assistant, is a courtesy at Finesse Media's discretion. We may change or end it with at least 30 days' notice, and it does not create an obligation to provide it in the future.",
    "Your business and your bookings. Booking, payment and scheduling tools that your card connects to, such as Stripe, Vagaro, Headway or your own website, are your accounts and your agreements with your customers. Finesse Media is not a party to your appointments, sales, deposits, refunds, cancellations or no-shows, and is not responsible for them.",
    "Regulated businesses. If your business is regulated, for example health care, legal, financial or real estate, you are responsible for making sure your card's content, claims, prices and links follow the rules that apply to you. Cards are not meant to collect or store medical records or other sensitive personal information; do not ask visitors to send that through your card.",
    "Showing our work. We may show your published Studio card, or images of it, in our portfolio and marketing. If you would rather we did not, tell us and we will stop using it for new marketing."
   ],
   "es": [
    "Los proyectos de Studio se cotizan de forma individual. El alcance, los entregables, las revisiones, el precio y los plazos se fijan en la cotización o mensaje escrito que aceptes, y esa cotización prevalece para ese trabajo si difiere de estos Términos. Las tarjetas de Studio necesitan una suscripción de OKUNAMI Pro, Care o Business. Cualquier dirección en un subdominio de okunami.pro la configura Finesse Media manualmente. Finesse Media también puede conectar un dominio que ya tengas, si lo pides.",
    "Aprobación y pago. Empezamos cuando aceptas la cotización, y el cargo de configuración se paga antes de que tu tarjeta salga en vivo, salvo que tu cotización diga otra cosa. Primero revisas una vista previa privada. Una vez que apruebas la vista previa o tu tarjeta se publica, el cargo de configuración no es reembolsable. Tu cotización indica cuántas rondas de revisiones incluye; más revisiones o pedidos nuevos se cotizan aparte. Los plazos dependen de que nos envíes tu contenido, fotos y respuestas a tiempo.",
    "Tarjetas con código a la medida. Algunas tarjetas de Studio las crea Finesse Media a la medida, fuera del editor de OKUNAMI, con funciones como ventanas de reserva, mapas, asistentes o su propio panel de administración. Estas tarjetas no se pueden editar en el editor de OKUNAMI. Los cambios los hace Finesse Media, mediante ediciones de Care o trabajo de Studio cotizado, o tú en el panel de administración propio de la tarjeta cuando se incluye.",
    "Quién es dueño de qué. Tú eres dueño de tu contenido: tu nombre, logo, fotos, textos y demás materiales que nos das. Finesse Media es dueña de los diseños, el código, las plantillas, las animaciones y el resto del trabajo que creamos, incluido el aspecto de la tarjeta y sus funciones. Mientras tu suscripción esté activa y pagada, tienes una licencia para usar tu tarjeta de Studio en tu negocio. No puedes copiar, revender, aplicar ingeniería inversa ni trasladar el diseño o el código de la tarjeta a otro alojamiento o proveedor sin un acuerdo por escrito con Finesse Media. Si te vas, te enviaremos tu propio contenido si lo pides.",
    "Si el pago se detiene. Si tu suscripción termina o un pago no se resuelve, podemos pausar tu tarjeta de Studio y mostrar un aviso breve en su lugar hasta que se pague. Si sigue sin pagarse durante 60 días, podemos eliminar la tarjeta. Cualquier dirección personalizada de okunami.pro deja de funcionar cuando termina tu plan de pago.",
    "Trabajo de cortesía. Todo lo que ofrecemos sin costo, como una tarjeta, una función o un asistente gratis, es una cortesía a criterio de Finesse Media. Podemos cambiarlo o terminarlo con al menos 30 días de aviso, y no crea la obligación de ofrecerlo en el futuro.",
    "Tu negocio y tus reservas. Las herramientas de reservas, pagos y citas a las que se conecta tu tarjeta, como Stripe, Vagaro, Headway o tu propio sitio web, son tus cuentas y tus acuerdos con tus clientes. Finesse Media no es parte de tus citas, ventas, depósitos, reembolsos, cancelaciones ni ausencias, y no es responsable de ellos.",
    "Negocios regulados. Si tu negocio está regulado, por ejemplo salud, servicios legales, financieros o bienes raíces, eres responsable de que el contenido, las afirmaciones, los precios y los enlaces de tu tarjeta cumplan las normas que te aplican. Las tarjetas no están hechas para recopilar ni guardar historiales médicos u otra información personal delicada; no pidas a los visitantes que la envíen por tu tarjeta.",
    "Mostrar nuestro trabajo. Podemos mostrar tu tarjeta de Studio publicada, o imágenes de ella, en nuestro portafolio y mercadeo. Si prefieres que no, dínoslo y dejaremos de usarla en mercadeo nuevo."
   ]
  }
 },
 {
  "id": "content",
  "title": {
   "en": "6. Your content",
   "es": "6. Tu contenido"
  },
  "body": {
   "en": [
    "You own the content you add. You give Finesse Media a worldwide, non-exclusive license to host, store, display, reproduce and transmit it only as needed to operate and improve the Service for you and the people you share it with. You promise that you have the rights and permissions for everything you add (including photos, logos, fonts, music and information about other people) and that it does not break the law or anyone's rights. Finesse Media is not responsible for content created by users."
   ],
   "es": [
    "Eres dueño del contenido que agregas. Otorgas a Finesse Media una licencia mundial, no exclusiva, para alojar, almacenar, mostrar, reproducir y transmitirlo solo según sea necesario para operar y mejorar el Servicio para ti y las personas con quienes lo compartes. Prometes que tienes los derechos y permisos para todo lo que agregas (incluidas fotos, logotipos, fuentes, música e información de otras personas) y que no infringe la ley ni los derechos de nadie. Finesse Media no es responsable del contenido creado por los usuarios."
   ]
  }
 },
 {
  "id": "use",
  "title": {
   "en": "7. Acceptable use",
   "es": "7. Uso aceptable"
  },
  "body": {
   "en": [
    "Do not use the Service to: break the law; infringe intellectual property or privacy; impersonate a person or business; mislead people; share malware, phishing or spam; harass, threaten or promote hatred or violence; collect people's information without permission; probe, scrape or overload the Service; reverse engineer it; or get around plan limits, billing or offers. The 988 crisis card and any emergency numbers on a card are conveniences, not emergency services. In an emergency, contact your local emergency number."
   ],
   "es": [
    "No uses el Servicio para: infringir la ley; vulnerar propiedad intelectual o privacidad; hacerte pasar por una persona o negocio; engañar a las personas; compartir malware, phishing o spam; acosar, amenazar o promover el odio o la violencia; recopilar información de personas sin permiso; sondear, extraer datos masivamente o sobrecargar el Servicio; aplicar ingeniería inversa; o eludir los límites de los planes, la facturación o las ofertas. La tarjeta de crisis 988 y cualquier número de emergencia en una tarjeta son comodidades, no servicios de emergencia. En una emergencia, llama a tu número local de emergencias."
   ]
  }
 },
 {
  "id": "takedown",
  "title": {
   "en": "8. Removal, suspension and copyright",
   "es": "8. Retiro, suspensión y derechos de autor"
  },
  "body": {
   "en": [
    "We may unpublish content or suspend or end accounts that break these Terms or create risk, with notice when practical. If you believe content on OKUNAMI infringes your copyright, send a notice to angel@finessemedia.pro with: the work and where it appears, your contact details, a statement of good-faith belief, a statement under penalty of perjury that the notice is accurate and that you are the owner or authorized, and your signature. We may remove the content and notify the person who posted it, who may send a counter-notice."
   ],
   "es": [
    "Podemos despublicar contenido o suspender o terminar cuentas que incumplan estos Términos o generen riesgo, con aviso cuando sea posible. Si crees que contenido en OKUNAMI infringe tus derechos de autor, envía un aviso a angel@finessemedia.pro con: la obra y dónde aparece, tus datos de contacto, una declaración de buena fe, una declaración bajo pena de perjurio de que el aviso es exacto y de que eres el titular o estás autorizado, y tu firma. Podemos retirar el contenido y notificar a quien lo publicó, quien puede enviar una contranotificación."
   ]
  }
 },
 {
  "id": "ip",
  "title": {
   "en": "9. Our property",
   "es": "9. Nuestra propiedad"
  },
  "body": {
   "en": [
    "The Service, including its software, designs, templates, text and branding, belongs to Finesse Media or its licensors. We give you a limited, revocable, non-transferable right to use it as these Terms allow. Your cards may use our designs only while you have an account. If you send feedback, we may use it without obligation to you."
   ],
   "es": [
    "El Servicio, incluidos su software, diseños, plantillas, textos y marca, pertenece a Finesse Media o a sus licenciantes. Te damos un derecho limitado, revocable e intransferible para usarlo como permiten estos Términos. Tus tarjetas pueden usar nuestros diseños solo mientras tengas una cuenta. Si nos envías comentarios, podemos usarlos sin obligación hacia ti."
   ]
  }
 },
 {
  "id": "third",
  "title": {
   "en": "10. Third-party services and hardware",
   "es": "10. Servicios y hardware de terceros"
  },
  "body": {
   "en": [
    "The Service works with third parties such as Stripe, Supabase, Netlify, Google and WhatsApp. They have their own terms, and we are not responsible for them. Scanning, sharing and saving depend on visitors' phones and apps, which we do not control, so we cannot guarantee they will work on every device."
   ],
   "es": [
    "El Servicio funciona con terceros como Stripe, Supabase, Netlify, Google y WhatsApp. Ellos tienen sus propios términos y no somos responsables de ellos. Escanear, compartir y guardar dependen de los teléfonos y apps de los visitantes, que no controlamos, por lo que no podemos garantizar que funcionen en todos los dispositivos."
   ]
  }
 },
 {
  "id": "warranty",
  "title": {
   "en": "11. Disclaimers",
   "es": "11. Exclusión de garantías"
  },
  "body": {
   "en": [
    "The Service is provided \"as is\" and \"as available\". To the fullest extent the law allows, Finesse Media disclaims all warranties, express or implied, including merchantability, fitness for a particular purpose and non-infringement. We do not promise any particular number of views, leads or sales."
   ],
   "es": [
    "El Servicio se proporciona \"tal cual\" y \"según disponibilidad\". En la máxima medida que permita la ley, Finesse Media renuncia a todas las garantías, expresas o implícitas, incluidas las de comerciabilidad, idoneidad para un fin particular y no infracción. No prometemos ningún número particular de vistas, clientes potenciales o ventas."
   ]
  }
 },
 {
  "id": "liability",
  "title": {
   "en": "12. Limits of liability",
   "es": "12. Límites de responsabilidad"
  },
  "body": {
   "en": [
    "To the fullest extent the law allows, Finesse Media is not liable for indirect, incidental, special, consequential or punitive damages, or for lost profits, revenue, data or goodwill. Our total liability for any claim relating to the Service is limited to the greater of the amount you paid us in the 12 months before the claim or US$100. Some places do not allow these limits, so they apply only as far as the law permits. Nothing here limits liability that cannot be limited by law."
   ],
   "es": [
    "En la máxima medida que permita la ley, Finesse Media no es responsable de daños indirectos, incidentales, especiales, consecuentes o punitivos, ni de pérdida de ganancias, ingresos, datos o reputación. Nuestra responsabilidad total por cualquier reclamación relacionada con el Servicio se limita al mayor entre lo que nos pagaste en los 12 meses previos a la reclamación o US$100. Algunos lugares no permiten estos límites, por lo que se aplican solo en la medida permitida por la ley. Nada aquí limita una responsabilidad que la ley no permita limitar."
   ]
  }
 },
 {
  "id": "indemnity",
  "title": {
   "en": "13. Your responsibility",
   "es": "13. Tu responsabilidad"
  },
  "body": {
   "en": [
    "You agree to defend and reimburse Finesse Media for claims, losses and reasonable costs arising from your content, your use of the Service in breach of these Terms, or your violation of anyone's rights, to the extent the law allows."
   ],
   "es": [
    "Aceptas defender y reembolsar a Finesse Media por reclamaciones, pérdidas y costos razonables derivados de tu contenido, de tu uso del Servicio en incumplimiento de estos Términos o de tu violación de derechos de terceros, en la medida que permita la ley."
   ]
  }
 },
 {
  "id": "end",
  "title": {
   "en": "14. Ending the agreement",
   "es": "14. Terminación del acuerdo"
  },
  "body": {
   "en": [
    "You can stop using the Service and delete your account at any time. We may suspend or end your access for breach of these Terms, non-payment or legal reasons. When an account ends, your cards stop being published and your content is deleted as described in the Privacy Policy. Sections that by their nature should continue (such as ownership, disclaimers, liability and governing law) survive."
   ],
   "es": [
    "Puedes dejar de usar el Servicio y eliminar tu cuenta en cualquier momento. Podemos suspender o terminar tu acceso por incumplimiento de estos Términos, falta de pago o razones legales. Cuando una cuenta termina, tus tarjetas dejan de publicarse y tu contenido se elimina como se describe en la Política de privacidad. Las secciones que por su naturaleza deben continuar (como propiedad, exclusión de garantías, responsabilidad y ley aplicable) siguen vigentes."
   ]
  }
 },
 {
  "id": "law",
  "title": {
   "en": "15. Governing law and disputes",
   "es": "15. Ley aplicable y disputas"
  },
  "body": {
   "en": [
    "These Terms are governed by the laws of the State of Florida, USA, without regard to conflict-of-law rules. Disputes will be brought in the state or federal courts located in Volusia County, Florida, and you consent to that venue. If you are a consumer, any mandatory rights you have under the law of your country of residence are not affected. Please contact us first at angel@finessemedia.pro so we can try to resolve a problem informally."
   ],
   "es": [
    "Estos Términos se rigen por las leyes del Estado de Florida, EE. UU., sin considerar sus normas de conflicto de leyes. Las disputas se presentarán ante los tribunales estatales o federales ubicados en el condado de Volusia, Florida, y consientes esa jurisdicción. Si eres consumidor, los derechos imperativos que tengas según la ley de tu país de residencia no se ven afectados. Contáctanos primero en angel@finessemedia.pro para intentar resolver un problema de manera informal."
   ]
  }
 },
 {
  "id": "misc",
  "title": {
   "en": "16. Changes, language and contact",
   "es": "16. Cambios, idioma y contacto"
  },
  "body": {
   "en": [
    "We may update these Terms. We will give notice of material changes in OKUNAMI or by email before they take effect; continuing to use the Service afterward means you accept them. These Terms are the entire agreement about the Service; if part is unenforceable, the rest stays in force. You may not transfer your rights without our consent. A Spanish translation is provided for convenience; if the two differ, the English version controls.",
    "Contact: Finesse Media LLC, Deltona, Florida, USA. angel@finessemedia.pro."
   ],
   "es": [
    "Podemos actualizar estos Términos. Avisaremos de los cambios importantes en OKUNAMI o por correo antes de que entren en vigor; seguir usando el Servicio después significa que los aceptas. Estos Términos son el acuerdo completo sobre el Servicio; si una parte no es exigible, el resto sigue vigente. No puedes transferir tus derechos sin nuestro consentimiento. Se ofrece una traducción al español por comodidad; si ambas versiones difieren, prevalece la versión en inglés.",
    "Contacto: Finesse Media LLC, Deltona, Florida, EE. UU. angel@finessemedia.pro."
   ]
  }
 }
];
