/* Shin Joy Spa - Bilingual ID / EN switcher (PJAX-safe)
   Indonesian lives directly in static HTML as the primary source of truth.
   When EN is chosen (via toggle, ?lang=en, or localStorage), strings swap live
   including after PJAX route transitions. */
(() => {
  const STORAGE_KEY = "shinjoy-lang";
  const SUPPORTED = ["id", "en"];

  const EN = {
    /* Shared navigation & shell */
    "skip.main": "Skip to main content",
    "nav.primaryLabel": "Primary navigation",
    "nav.menuButton": "Menu",
    "nav.closeMenu": "Close",
    "nav.home": "Home",
    "nav.therapists": "Therapists",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.reserve": "Book",
    "lang.groupLabel": "Language",
    "footer.navLabel": "Footer navigation",
    "footer.title1": "Quiet",
    "footer.title2": "Rooms",
    "footer.body":
      "Traditional Javanese and Thai massage in Malang, cared for slowly by fourteen therapists every day.",
    "footer.hoursShort": "Daily, 09:00 to 21:00 WIB",
    "footer.backTop": "Back to top",
    "footer.copyWaAria": "Copy WhatsApp number 0811-3331-232",
    "footer.maps": "Google Maps",
    "footer.copyright": "© 2026 Shin Joy Spa Malang",

    /* Live meridian */
    "meridian.place": "Malang · WIB",
    "meridian.open": "Open now, 09:00 to 21:00",
    "meridian.last": "Final session window (last start 20:00)",
    "meridian.closed": "Closed for today, opens 09:00 WIB",

    /* Home metadata & hero */
    "index.title": "Shin Joy Spa | Traditional & Thai Massage in Malang",
    "index.desc":
      "Quiet traditional and Thai massage at Jl. Terusan Batu Bara No. 12, Kota Malang, open daily 09:00 to 21:00 WIB. Meet our therapists, compare Nezuko and Nezuko VIP, and book via WhatsApp.",
    "hero.eyebrow": "Malang · 09:00 to 21:00 WIB",
    "hero.title": "Calmness cared for with patient hands",
    "hero.lead":
      "Traditional Javanese strokes and measured Thai stretching, with warm herbal oil or dry no-oil pressure. Confirm your room directly on WhatsApp.",
    "hero.ctaPrimary": "Build a booking",
    "hero.photoAlt":
      "Sunlit minimalist limestone treatment room with a teak massage table dressed in natural linen in Malang",

    /* Quick session bar */
    "sessionBar.groupLabel": "Quick schedule picker",
    "sessionBar.from": "60 minutes from",
    "sessionBar.pkgLabel": "Package",
    "sessionBar.timeLabel": "Start time (WIB)",
    "sessionBar.dayGroupLabel": "Choose session day",
    "sessionBar.closedToday": "Closed today",
    "sessionBar.today": "Today",
    "sessionBar.tomorrow": "Tomorrow",
    "sessionBar.cta": "Set duration & therapist",
    "sessionBar.note": "Availability confirmed on WhatsApp.",

    /* Home section 2: Ritual craft */
    "ritual.title": "Two quiet methods, one unhurried pace",
    "ritual.statement":
      "Every session blends Javanese traditional strokes with measured Thai stretching, guided by how your body arrives today.",
    "ritual.text":
      "Instead of an endless menu, we keep two focused packages across four durations. Tell your therapist whether you prefer warm botanical oil or a dry clothing-on Thai session before the clock begins.",
    "ritual.imgAlt":
      "Amber bottle of warm herbal massage oil, dark volcanic river stones, folded natural linen towel, and fresh lemongrass on basalt stone",
    "ritual.caption": "Warm herbal oil, river stone, and unbleached linen.",
    "ritual.fact1Label": "Therapists",
    "ritual.fact1Val": "14 specialists",
    "ritual.fact2Label": "Daily hours",
    "ritual.fact2Val": "09:00 · 21:00",
    "ritual.fact3Label": "Technique",
    "ritual.fact3Val": "Oil or dry Thai",

    /* Home section 3: Pinned Editorial Team Gallery (Duo Studio reference) */
    "team.eyebrow": "Meet the team",
    "team.allRoster": "View all 14 therapists",
    "team.cursor": "Select",
    "cursor.package": "Select package",
    "cursor.vip": "Select VIP",
    "cursor.sendWa": "Send WA",
    "cursor.copy": "Copy",
    "cursor.copyWa": "Copy WA",
    "cursor.map": "Open map",
    "cursor.read": "Read",
    "team.pick": "Select for booking",
    "team.alt.lissa": "Studio portrait of Lissa",
    "team.alt.cacha": "Studio portrait of Cacha",
    "team.alt.cia": "Studio portrait of Cia",
    "team.alt.karin": "Studio portrait of Karin",
    "team.alt.luna": "Studio portrait of Luna",
    "team.alt.sora": "Studio portrait of Sora",
    "team.alt.april": "Studio portrait of April",
    "team.alt.ivanna": "Studio portrait of Ivanna",
    "team.alt.nadia": "Studio portrait of Nadia",
    "team.alt.adel": "Studio portrait of Adel",
    "team.alt.naura": "Studio portrait of Naura",
    "team.alt.celline": "Studio portrait of Celline",
    "team.alt.vanessa": "Studio portrait of Vanessa",
    "team.alt.olive": "Studio portrait of Olive",
    "spec.lissa": "Traditional flow & upper-back release",
    "spec.cacha": "Gentle pressure & shoulder release",
    "spec.cia": "Thai stretching & deep tension points",
    "spec.karin": "Neck, scalp & desk-fatigue focus",
    "spec.luna": "Traditional blend & warm herbal oil",
    "spec.sora": "Unhurried cadence & 120-minute rituals",
    "spec.april": "Senior therapist & dry Thai technique",
    "spec.ivanna": "Four-hands rhythm & lower-body relief",
    "spec.nadia": "Full-body traditional massage",
    "spec.adel": "Thai stretching & lower-back care",
    "spec.naura": "Aromatic warm-oil relaxation",
    "spec.celline": "Medium pressure & restful recovery",
    "spec.vanessa": "Shoulders, back & foot relief",
    "spec.olive": "Calm cadence & four-hands sessions",

    /* Packages & prices */
    "services.title": "Packages & prices",
    "services.lede":
      "Clear catalogue rates with no hidden charges. Both packages are available with warm oil or dry Thai stretching.",
    "services.moreLink": "Full package details & duration guide",
    "services.nezukoTag": "Signature",
    "services.vipTag": "Private suite & tub",
    "services.nezukoDesc":
      "A calm full-body blend of traditional strokes and gentle Thai stretching to ease everyday fatigue.",
    "services.vipDesc":
      "Custom-mapped pressure around your specific tension points, paired with warm aromatic herbal oil in a private suite with a soaking bathtub.",
    "services.nezukoF1": "Full-body traditional & Thai sequence",
    "services.nezukoF2": "Choice of warm oil or dry pressure",
    "services.nezukoF3": "Ideal for light to moderate daily tension",
    "services.vipF1": "Pre-session consultation for tight zones",
    "services.vipF2": "Choice of warm botanical aromatherapy oil",
    "services.vipF3": "Private suite with a personal soaking bathtub",
    "services.chooseNezuko": "Select Nezuko",
    "services.chooseVip": "Select Nezuko VIP",
    "dur.60": "60 minutes",
    "dur.90": "90 minutes",
    "dur.120": "120 minutes",
    "dur.60two": "60 minutes, 2 therapists",
    "info.location": "Address",
    "info.locationValue": "Jl. Terusan Batu Bara No. 12, Kota Malang",
    "info.map": "Open map",
    "info.hours": "Hours",
    "info.hoursValue": "Daily, 09:00 to 21:00 WIB",
    "info.booking": "WhatsApp desk",
    "info.bookingLink": "0811-3331-232 · Contact & routes",

    /* Reservation builder & live slip */
    "res.title": "Your treatment slip",
    "res.lede":
      "Every choice updates the slip in real time. Tap WhatsApp when ready and our desk confirms availability directly in chat.",
    "res.package": "Package",
    "res.duration": "Duration",
    "res.method": "Session style",
    "res.methodOil": "Warm oil",
    "res.methodDry": "Dry (no oil)",
    "res.therapist": "Therapist",
    "res.anyTherapist": "No preference (recommend for me)",
    "res.date": "Date",
    "res.time": "Start time (WIB)",
    "res.name": "Your name",
    "res.namePlaceholder": "Optional name for booking",
    "res.summaryRegion": "Live booking slip",
    "res.summaryTitle": "Treatment slip",
    "res.slipRef": "Malang · Direct WA",
    "res.estimatedPrice": "Estimated total",
    "res.submit": "Send slip via WhatsApp",
    "res.note":
      "No prepayment online. Room availability is confirmed directly on WhatsApp.",

    /* Services page */
    "servicesPage.title": "Services & Prices | Shin Joy Spa Malang",
    "servicesPage.desc":
      "Compare Nezuko and Nezuko VIP traditional and Thai massage packages, warm oil vs dry options, and all four duration prices in Malang.",
    "servicesPage.h1": "Services & prices",
    "servicesPage.lead":
      "Two focused treatments, transparent Rupiah pricing, and four session lengths designed around how much quiet time you have.",
    "servicesPage.cta": "Build a booking",
    "servicesPage.finderTitle": "Find your session length",
    "servicesPage.tab60": "60 min",
    "servicesPage.tab90": "90 min",
    "servicesPage.tab120": "120 min",
    "servicesPage.tab60two": "2 Therapists",
    "servicesPage.finderCta": "Choose this duration",
    "servicesPage.oilImgAlt":
      "Close-up study of amber herbal massage oil bottle, dark volcanic basalt river stones, and folded natural linen",
    "servicesPage.detailTitle": "Compare the two packages",
    "servicesPage.detailLede":
      "Our two signature tiers, Nezuko and private-suite Nezuko VIP, share the same calm traditional and Thai foundation. Nezuko VIP adds tension mapping, warm aromatic herbal oil, and a private suite with a soaking bathtub.",
    "servicesPage.oilTitle": "With warm oil, or completely dry",
    "servicesPage.oilOpt1Title": "Warm herbal oil",
    "servicesPage.oilOpt1Text":
      "Long, continuous Javanese strokes that warm tight fascia across back, shoulders, and calves with calm gliding pressure.",
    "servicesPage.oilOpt2Title": "Dry Thai technique",
    "servicesPage.oilOpt2Text":
      "Oil-free palm pressure and gentle assisted stretching to open stiff hips, lower back, and neck without residue.",
    "servicesPage.guideTitle": "Choosing a duration",
    "servicesPage.guide60":
      "Focused relief for back, shoulders, and neck when your day only leaves an hour.",
    "servicesPage.guide90":
      "Our most balanced full-body cadence with room to linger on stubborn knots.",
    "servicesPage.guide120":
      "Slow head-to-toe restoration with unhurried transitions from scalp to soles.",
    "servicesPage.guideFourHands":
      "Two therapists moving in synchronized rhythm for sixty minutes of deep, symmetrical release.",
    "servicesPage.closingTitle": "Ready to choose your hour?",
    "servicesPage.closingPrimary": "Build a booking",
    "servicesPage.closingSecondary": "Read FAQ",

    /* About page */
    "aboutPage.title": "About & Therapists | Shin Joy Spa Malang",
    "aboutPage.desc":
      "How Shin Joy Spa approaches unhurried traditional and Thai massage in Malang, our three-step visit flow, and all fourteen therapists.",
    "aboutPage.h1": "Quiet care, unhurried hands",
    "aboutPage.lead":
      "A calm massage sanctuary in Malang where the schedule never rushes the room.",
    "aboutPage.bannerAlt":
      "Minimalist pale limestone sanctuary corridor opening onto misty Malang ferns and a warm slatted teak door",
    "aboutPage.approachTitle": "Why we keep the menu small",
    "aboutPage.p1Title": "Two focused treatments",
    "aboutPage.p1Desc":
      "Every therapist masters traditional Javanese strokes and Thai stretching rather than rushing thirty menu variations.",
    "aboutPage.p2Title": "Warm oil or dry freedom",
    "aboutPage.p2Desc":
      "Choose warm botanical oil or oil-free Thai pressure before your session begins, at the exact same catalogue rate.",
    "aboutPage.p3Title": "Unhurried evening close",
    "aboutPage.p3Desc":
      "The final booking begins at 20:00 WIB so sixty-minute evening care ends calmly before 21:00.",
    "aboutPage.approachP1":
      "Most spas hand guests thirty confusing variations. We focus on two treatments combining traditional Javanese strokes with Thai stretching so every therapist masters pressure, pace, and listening.",
    "aboutPage.approachP2":
      "Your session starts with a quick conversation on oil preference, sensitive zones, and desired depth, never a rushed checklist.",
    "aboutPage.visitTitle": "What to expect on your visit",
    "aboutPage.visitLede": "From first message to quiet room in three unhurried steps.",
    "aboutPage.step1Title": "Send your slip on WhatsApp",
    "aboutPage.step1Text":
      "Pick a package, duration, preferred therapist if you have one, and start hour. Our desk confirms open rooms and welcomes you at Jl. Terusan Batu Bara No. 12, Kota Malang.",
    "aboutPage.step2Title": "Set oil and pressure",
    "aboutPage.step2Text":
      "Before starting, let your therapist know if you want warm oil or dry Thai technique, gentle or firm pressure, and areas needing extra patience.",
    "aboutPage.step3Title": "Leave unhurried",
    "aboutPage.step3Text":
      "After your session ends, linger for a few quiet minutes with warm tea and water before stepping back out into Malang.",
    "aboutPage.teamTitle": "All fourteen therapists",
    "aboutPage.teamLede":
      "Select any of our fourteen therapists to inspect her specialty and pre-fill her onto your booking slip.",
    "aboutPage.studioKicker": "Therapist dossier · Malang",
    "aboutPage.studioPending": "Available to book · Studio portrait coming soon",
    "aboutPage.viewGallery": "View portrait filmstrip on Home",
    "aboutPage.closingTitle": "Questions before visiting?",
    "aboutPage.closingPrimary": "Read FAQ",
    "aboutPage.closingSecondary": "Contact & hours",

    /* FAQ page */
    "faqPage.title": "FAQ | Shin Joy Spa Malang",
    "faqPage.desc":
      "Direct answers on WhatsApp bookings, Nezuko vs Nezuko VIP, warm oil or dry massage, picking a therapist, and Malang hours.",
    "faqPage.h1": "Frequently asked questions",
    "faqPage.lead":
      "Clear answers on WhatsApp booking, treatments, therapists, and opening hours in Malang.",
    "faqPage.expandAll": "Expand all",
    "faqPage.collapseAll": "Collapse all",
    "faqPage.asideTitle": "Daily 09:00 to 21:00 WIB",
    "faqPage.asideText":
      "Last session starts at 20:00 WIB. Message our desk on WhatsApp for same-day room availability.",
    "faqPage.groupBooking": "Booking & schedule",
    "faqPage.q1": "How do I book an appointment?",
    "faqPage.a1":
      "Use the treatment slip on the home page to pick your package, duration, oil style, therapist, date, and start hour. Clicking Send opens WhatsApp with everything pre-filled, and our desk confirms directly.",
    "faqPage.q2": "What are your opening hours and last start time?",
    "faqPage.a2":
      "We open daily from 09:00 to 21:00 WIB. The latest session starts at 20:00 WIB so your treatment finishes comfortably before closing.",
    "faqPage.q3": "Can I change or reschedule my slot?",
    "faqPage.a3":
      "Yes. Simply reply in the same WhatsApp thread and our desk will move your appointment to another available hour.",
    "faqPage.groupTreatments": "Treatments & options",
    "faqPage.q4": "What is the real difference between Nezuko and Nezuko VIP?",
    "faqPage.a4":
      "Both blend traditional and Thai techniques with warm oil or dry pressure. Nezuko delivers a balanced full-body relaxation flow, while Nezuko VIP adds targeted tension consultation, warm aromatic herbal oil blends, and a private suite with a personal soaking bathtub.",
    "faqPage.q5": "Can I choose between warm oil and dry no-oil massage?",
    "faqPage.a5":
      "Yes. Both Nezuko and Nezuko VIP can be performed with warm oil or completely dry. Select your preference in the booking slip or mention it when you arrive.",
    "faqPage.q6": "What happens during the 60 minutes, 2 therapists session?",
    "faqPage.a6":
      "Two therapists work side by side in synchronized rhythm for sixty minutes, giving symmetrical relief across upper and lower tension zones.",
    "faqPage.groupTherapists": "Therapists & directions",
    "faqPage.q7": "Can I request a specific therapist?",
    "faqPage.a7":
      "Yes. Choose any of our fourteen therapists from the home filmstrip, the full roster on About, or the reservation form. You may also choose No preference for the best available match.",
    "faqPage.q8": "Where is the exact address and how does payment work?",
    "faqPage.a8":
      "Shin Joy Spa is located at Jl. Terusan Batu Bara No. 12, Kota Malang. Final total and payment options are shared when our desk confirms your WhatsApp reservation.",
    "faqPage.closingTitle": "Still have a question?",
    "faqPage.closingPrimary": "Chat on WhatsApp",
    "faqPage.closingSecondary": "Contact details",

    /* Contact page */
    "contactPage.title": "Contact & Hours | Shin Joy Spa Malang",
    "contactPage.desc":
      "Message Shin Joy Spa in Malang on WhatsApp, check live daily hours from 09:00 to 21:00 WIB, and compose a quick inquiry.",
    "contactPage.h1": "Contact & location",
    "contactPage.lead":
      "Message our Malang desk on WhatsApp at 0811-3331-232 for room availability, package questions, or directions to Jl. Terusan Batu Bara No. 12.",
    "contactPage.cta": "Chat on WhatsApp",
    "contactPage.ctaBuild": "Open booking slip",
    "contactPage.photoAlt":
      "Exterior volcanic basalt stepping stones through lush Malang ferns leading toward a pale limestone spa pavilion with a slatted teak doorway",
    "contactPage.detailsTitle": "Direct details",
    "contactPage.waNote": "Primary channel for bookings and same-day availability.",
    "contactPage.igLabel": "Instagram",
    "contactPage.igNote": "Room updates and quiet notes from Malang.",
    "contactPage.hoursLabel": "Opening hours",
    "contactPage.hoursNote": "Last booking start is 20:00 WIB.",
    "contactPage.locLabel": "Address",
    "contactPage.locNote":
      "Kota Malang with direct parking access. Open daily from 09:00 to 21:00 WIB.",
    "contactPage.formTitle": "Write a quick message",
    "contactPage.formLede":
      "Write a short note and preview the message before opening WhatsApp.",
    "contactPage.topicLabel": "Topic",
    "contactPage.topicAvailability": "Check room availability",
    "contactPage.topicPackage": "Ask about Nezuko & Nezuko VIP",
    "contactPage.topicDirections": "Directions & parking for Jl. Terusan Batu Bara No. 12",
    "contactPage.topicOther": "General question",
    "contactPage.nameLabel": "Name (optional)",
    "contactPage.namePlaceholder": "Your name",
    "contactPage.msgLabel": "Message",
    "contactPage.msgPlaceholder": "Share your preferred day, hour, or question...",
    "contactPage.previewLabel": "WhatsApp message preview",
    "contactPage.sendWa": "Open in WhatsApp",
    "contactPage.copyBtn": "Copy",
    "contactPage.copyDraft": "Copy text",
    "contactPage.copied": "Copied to clipboard",
    "contactPage.ready": "Ready",
    "contactPage.bookLink": "Or use the full treatment slip",

    /* 404 page */
    "err404.title": "Page not found | Shin Joy Spa",
    "err404.desc":
      "The room or page you requested is not available. Return to Shin Joy Spa Malang home or compare Nezuko and Nezuko VIP packages.",
    "err404.h1": "This room is currently empty",
    "err404.lead":
      "The link may have moved or expired. Return to the main sanctuary to browse our therapists, compare packages, or check Malang hours.",
    "err404.home": "Back to home",
    "err404.services": "View services & prices",
  };

  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  const pageTitleOriginal = new Map();
  const pageDescOriginal = new Map();

  function initialLang() {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      if (fromUrl && SUPPORTED.includes(fromUrl.toLowerCase())) {
        return fromUrl.toLowerCase();
      }
    } catch {}
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch {}
    return "id";
  }

  let currentLang = initialLang();

  function applyLang(lang, persist = true) {
    const next = SUPPORTED.includes(lang) ? lang : "id";
    currentLang = next;
    document.documentElement.lang = next;

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {}
    }

    for (const el of document.querySelectorAll("[data-i18n]")) {
      const key = el.dataset.i18n;
      if (!originalText.has(el)) {
        originalText.set(el, el.textContent);
      }
      if (next === "id") {
        el.textContent = originalText.get(el);
      } else if (EN[key]) {
        el.textContent = EN[key];
      }
      if (el.hasAttribute("data-roll")) {
        el.setAttribute("data-roll", el.textContent.trim());
      }
    }

    for (const el of document.querySelectorAll("[data-i18n-attr]")) {
      const pairs = el.dataset.i18nAttr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (!originalAttrs.has(el)) {
        const snap = {};
        for (const pair of pairs) {
          const [attr] = pair.split(":").map((s) => s.trim());
          snap[attr] = el.getAttribute(attr);
        }
        originalAttrs.set(el, snap);
      }
      const snap = originalAttrs.get(el);
      for (const pair of pairs) {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        if (next === "id") {
          if (snap[attr] !== null && snap[attr] !== undefined) {
            el.setAttribute(attr, snap[attr]);
          }
        } else if (EN[key]) {
          el.setAttribute(attr, EN[key]);
        }
      }
    }

    const titleKey = document.documentElement.dataset.pageTitleKey;
    if (titleKey) {
      if (!pageTitleOriginal.has(titleKey)) {
        pageTitleOriginal.set(titleKey, document.title);
      }
      document.title =
        next === "en" && EN[titleKey]
          ? EN[titleKey]
          : pageTitleOriginal.get(titleKey);
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    const descKey = document.documentElement.dataset.pageDescKey;
    if (metaDesc && descKey) {
      if (!pageDescOriginal.has(descKey)) {
        pageDescOriginal.set(descKey, metaDesc.getAttribute("content") || "");
      }
      metaDesc.setAttribute(
        "content",
        next === "en" && EN[descKey]
          ? EN[descKey]
          : pageDescOriginal.get(descKey),
      );
    }

    for (const btn of document.querySelectorAll("[data-lang-btn]")) {
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === next));
    }

    document.dispatchEvent(
      new CustomEvent("shinjoy:langchange", { detail: { lang: next } }),
    );
  }

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-lang-btn]");
    if (!btn) return;
    applyLang(btn.dataset.langBtn, true);
  });

  window.ShinJoyI18n = {
    getLang: () => currentLang,
    setLang: (lang) => applyLang(lang, true),
    applyCurrent: () => applyLang(currentLang, false),
    t: (key, fallback) => (currentLang === "en" && EN[key] ? EN[key] : fallback),
  };

  applyLang(currentLang, false);
})();
