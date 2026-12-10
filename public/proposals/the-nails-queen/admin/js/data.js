/* Camila Rojas vCard - Finesse OS back office demo data (seeded, in-memory).
   Shapes mirror the planned Supabase tables:
   business_settings, contacts, booking_requests (website messages), quote_requests (salon and wholesale),
   quotes, jobs (orders), leads, blog_posts, media, agent_runs, setup_checklist. */
(function () {
  "use strict";
  function day(offset, h, m) {
    var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + offset);
    if (h !== undefined) d.setHours(h, m || 0);
    return d.toISOString();
  }

  window.JA_DATA = {
    businessSettings: {
      businessName: "The Nails Queen",
      legalName: "The Nails Queen",
      logoUrl: "",
      ownerName: "Camila",
      phone: "(813) 531-0534",
      email: "thenailsqueen@hotmail.com",
      instagram: "@thenailsqueen",
      facebook: "@Th3NailsQueen",
      serviceArea: "Tampa and Orlando, FL",
      licenseNumber: "",
      depositPct: 50,
      hours: [
        { day: "Mon - Fri", open: "9:00 AM", close: "6:00 PM", closed: false },
        { day: "Saturday", open: "10:00 AM", close: "2:00 PM", closed: false },
        { day: "Sunday", open: "", close: "", closed: true }
      ]
    },

    services: [
      { id: "svc1", nameEn: "Magic Manicure", nameEs: "Magic Manicure", price: 27.99, active: true },
      { id: "svc2", nameEn: "Hybrid Nails Artistry (English course)", nameEs: "Hybrid Nails Artistry (curso en inglés)", price: 80, active: true },
      { id: "svc3", nameEn: "Arte de Uñas Híbridas (Spanish course)", nameEs: "Arte de Uñas Híbridas (curso en español)", price: 80, active: true },
      { id: "svc4", nameEn: "Modern Nail Strategy", nameEs: "Modern Nail Strategy", price: 97, active: true },
      { id: "svc5", nameEn: "Salon or wholesale order", nameEs: "Pedido para salón o al por mayor", priceNote: "Custom quote", active: true }
    ],

    contacts: [
      { id: "c1", name: "Daniela Ortiz", phone: "(813) 555-0142", email: "daniela.o@example.com", city: "Tampa", lang: "es", source: "vCard", isDemo: true },
      { id: "c2", name: "Brittany Hale", phone: "(407) 555-0188", email: "bhale@example.com", city: "Orlando", lang: "en", source: "Instagram", isDemo: true },
      { id: "c3", name: "Glow Nail Bar", phone: "(813) 555-0119", email: "hello@example.com", city: "Brandon", lang: "en", source: "vCard", isDemo: true },
      { id: "c4", name: "Luxe Studio Salon", phone: "(407) 555-0170", email: "owner@example.com", city: "Kissimmee", lang: "es", source: "Referral", isDemo: true },
      { id: "c5", name: "Keisha Brown", phone: "(727) 555-0133", email: "keisha.b@example.com", city: "St. Petersburg", lang: "en", source: "YouTube", isDemo: true }
    ],

    /* booking requests sent from the vCard booking pop-up */
    bookingRequests: [
      { id: "b1", contactId: "c2", service: "Private class", when: day(3, 10, 0), address: "", status: "new", notes: "I'd love a 1-on-1 hybrid nails class before my bridal season starts.", isDemo: true },
      { id: "b2", contactId: "c1", service: "Mentorship call", when: day(2, 14, 0), address: "", status: "new", notes: "Quiero ayuda con mis precios y mi marca.", isDemo: true },
      { id: "b3", contactId: "c3", service: "Salon training", when: day(9, 9, 0), address: "", status: "confirmed", notes: "Training for 4 techs at our salon in Brandon.", isDemo: true },
      { id: "b4", contactId: "c5", service: "Collaboration", when: day(-2, 16, 0), address: "", status: "done", notes: "YouTube collab idea for my channel.", isDemo: true }
    ],

    /* wholesale requests from the vCard */
    quoteRequests: [
      { id: "q1", contactId: "c4", service: "Wholesale order", when: day(-1, 14, 20), timeline: "This month", description: "24 bottles of Magic Manicure for our 6 techs and to resell.", photos: 0, status: "new", isDemo: true },
      { id: "q2", contactId: "c3", service: "Wholesale order", when: day(-4, 10, 5), timeline: "Within 2 weeks", description: "12 bottles of Magic Manicure plus the English course for 3 of our girls.", photos: 0, status: "quoted", isDemo: true }
    ],

    quotes: [
      { id: "Q-260014", contactId: "c3", status: "sent", issued: day(-3), items: [{ desc: "Magic Manicure, salon price", qty: 12, price: 21 }, { desc: "Hybrid Nails Artistry, team seats", qty: 3, price: 68 }], isDemo: true },
      { id: "Q-260013", contactId: "c4", status: "accepted", issued: day(-8), items: [{ desc: "Magic Manicure, salon price", qty: 24, price: 19.5 }], isDemo: true },
      { id: "Q-260012", contactId: "c2", status: "draft", issued: day(0), items: [{ desc: "Arte de Uñas Híbridas + Modern Nail Strategy bundle", qty: 1, price: 159 }], isDemo: true }
    ],

    /* orders: each card is an order moving from paid to delivered */
    jobs: [
      { id: "j1", title: "#1188 Magic Manicure x2", contactId: "c2", stage: "estimate", value: 55.98, start: day(0, 7, 10), isDemo: true },
      { id: "j2", title: "#1187 Magic Manicure x1", contactId: "c5", stage: "estimate", value: 27.99, start: day(0, 6, 45), isDemo: true },
      { id: "j3", title: "#1186 Magic Manicure x3", contactId: "c1", stage: "scheduled", value: 83.97, start: day(-2, 15, 0), isDemo: true },
      { id: "j4", title: "#1185 Salon order, 24 bottles", contactId: "c4", stage: "quoted", value: 468, start: day(-1, 12, 0), isDemo: true },
      { id: "j5", title: "#1184 Magic Manicure x1", contactId: "c3", stage: "progress", value: 27.99, start: day(-3, 9, 0), isDemo: true },
      { id: "j6", title: "#1183 Magic Manicure x2", contactId: "c5", stage: "done", value: 55.98, start: day(-6, 10, 0), isDemo: true }
    ],

    leads: [
      { id: "l1", name: "Glam Nails Studio", type: "Salon", city: "Tampa", signal: "Posting hybrid nail sets and asking followers for course recommendations", signalEs: "Publica sets de uñas híbridas y pide recomendaciones de cursos", score: 90, status: "new", lang: "en", isDemo: true },
      { id: "l2", name: "Bella Uñas Spa", type: "Salon", city: "Kissimmee", signal: "Opening a second location next month", signalEs: "Abre un segundo local el próximo mes", score: 84, status: "new", lang: "es", isDemo: true },
      { id: "l3", name: "Nail tech students, Orlando", type: "Beauty school", city: "Orlando", signal: "Graduating class of 30 this spring", signalEs: "Grupo de 30 graduandas esta primavera", score: 78, status: "contacted", lang: "en", isDemo: true }
    ],

    blogPosts: [
      { id: "p1", titleEn: "How to price your nail sets with confidence", titleEs: "Cómo ponerle precio a tus sets con confianza", city: "Tampa", status: "published", date: day(-9), source: "Written by Camila", isDemo: true },
      { id: "p2", titleEn: "Cuticle prep that makes every set last longer", titleEs: "Una preparación de cutícula que hace durar cada set", city: "Orlando", status: "published", date: day(-4), source: "Written by Camila", isDemo: true },
      { id: "p3", titleEn: "From a full schedule to a real business", titleEs: "De una agenda llena a un negocio de verdad", city: "Tampa", status: "published", date: day(-2), source: "Written by Camila", isDemo: true },
      { id: "p4", titleEn: "Hybrid nails vs gel-x: which one to learn first", titleEs: "Uñas híbridas vs gel-x: cuál aprender primero", city: "Orlando", status: "draft", date: day(0), source: "Draft", isDemo: true }
    ],

    /* the website shows a gallery once photos are uploaded and set to Live */
    media: [],

    agents: {
      seo: {
        name: "SEO Agent", on: true, lastRun: day(0, 6, 0),
        stats: { pagesIndexed: 12, pagesTotal: 14, avgPosition: 8.1, clicks30: 640 },
        keywords: [
          { kw: "hybrid nails course online", pos: 6, change: 2 },
          { kw: "curso uñas híbridas", pos: 3, change: 1 },
          { kw: "cuticle softener for nail techs", pos: 9, change: 3 },
          { kw: "nail business strategy course", pos: 12, change: 4 }
        ],
        tasks: [
          "Sitemap resubmitted to Google and Bing",
          "Drafted blog post: Hybrid nails vs gel-x",
          "Add alt text to 2 product photos",
          "Google Business Profile: post a new set this week"
        ]
      },
      marketing: {
        name: "Marketing Coach", on: true, lastRun: day(-1, 8, 0), sendDay: "Monday", sendTime: "8:00 AM",
        emails: [
          { week: 1, subject: "Week 1: Turn one set into three reels", status: "sent" },
          { week: 2, subject: "Week 2: The before and after that sells courses", status: "sent" },
          { week: 3, subject: "Week 3: Answer one DM question on camera", status: "scheduled" },
          { week: 4, subject: "Week 4: Five behind the scenes ideas for this week", status: "queued" }
        ]
      },
      leads: { name: "Lead Finder", on: true, lastRun: day(0, 5, 30), found7: 14, pitched7: 4 }
    },

    setupChecklist: [
      { id: "s1", label: "Upload your logo", done: false },
      { id: "s2", label: "Confirm business hours", done: false },
      { id: "s3", label: "Upload your first nail sets to the gallery", done: false },
      { id: "s6", label: "Share your card with 10 clients", done: false },
      { id: "s4", label: "Add your Google review link", done: false },
      { id: "s5", label: "Clear the demo data", done: false }
    ]
  };
})();
