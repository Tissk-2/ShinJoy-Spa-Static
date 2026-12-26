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
      "Traditional Javanese and Thai massage in Malang, handled by our fourteen therapists every day.",
    "footer.addrLine1": "Jl. Terusan Batu Bara No. 12, 2nd Floor",
    "footer.hoursShort": "Daily, 10:30 to 22:00 WIB",
    "footer.backTop": "Back to top",
    "footer.copyWa1Aria": "Copy WhatsApp number 0877-7789-2888 Admin 1",
    "footer.copyWa2Aria": "Copy WhatsApp number 0811-3331-232 Admin 2",
    "wa.admin1": "Admin 1",
    "wa.admin2": "Admin 2",
    "footer.maps": "Google Maps",
    "footer.copyright": "© 2026 Shin Joy Spa Malang",

    /* Live meridian */
    "meridian.place": "Malang",
    "meridian.open": "Open now, 10:30 to 22:00",
    "meridian.last": "Final session window (last start 21:00)",
    "meridian.closed": "Closed for today, opens 10:30 WIB",

    /* Home metadata & hero */
    "index.title": "Shin Joy Spa | Traditional & Thai Massage in Malang",
    "index.desc":
      "Traditional and Thai massage at Jl. Terusan Batu Bara No. 12, 2nd Floor, Malang. Open daily 10:30 to 22:00 WIB. Compare Nezuko packages and book via WhatsApp.",
    "hero.place": "Malang",
    "hero.title": "Traditional and Thai massage, unhurried",
    "hero.lead":
      "Choose traditional Javanese strokes with warm oil or dry Thai pressure. Check room availability and confirm your hour directly on WhatsApp.",
    "hero.ctaPrimary": "Choose package & time",
    "hero.ctaSecondary": "Meet all 14 therapists",
    "hero.rateLabel": "Starting from",
    "hero.rateVal": "Rp199,000 · 60 min",
    "hero.bookingLabel": "Booking",
    "hero.bookingVal": "No upfront payment",
    "hero.scrollCue": "Scroll",
    "hero.scrollAria": "Scroll to next section",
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
    "sessionBar.note": "Room availability is confirmed on WhatsApp.",

    /* Home section 2: Ritual craft */
    "ritual.title": "Two massage techniques, shaped to your body",
    "ritual.statement":
      "Each session combines Javanese strokes with measured Thai stretching, adjusted to whichever area feels stiffest that day.",
    "ritual.text":
      "We keep the menu to two packages across four durations. Before your session starts, let your therapist know if you prefer warm oil or dry Thai pressure.",
    "ritual.imgAlt":
      "Amber bottle of warm massage oil, dark river stones, folded linen towel, and fresh lemongrass on basalt stone",
    "ritual.caption": "Warm oil, massage stones, and linen.",
    "ritual.fact1Label": "Therapists",
    "ritual.fact1Val": "14 therapists",
    "ritual.fact2Label": "Daily hours",
    "ritual.fact2Val": "10:30 · 22:00",
    "ritual.fact3Label": "Technique",
    "ritual.fact3Val": "Warm oil or dry",

    /* Home section 3: Pinned Editorial Team Gallery (Duo Studio reference) */
    "team.eyebrow": "Meet the team",
    "team.allRoster": "View all 14 therapists",
    "team.introCue": "Scroll to browse all",
    "team.outroEyebrow": "Unsure who to pick?",
    "team.outroTitle": "Let our team match the right therapist.",
    "team.outroBody":
      "Share your sore areas and preferred pressure when confirming on WhatsApp.",
    "team.outroCta": "Continue to booking",
    "team.outroLink": "Open full 14-therapist roster",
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
    "spec.lissa": "Traditional massage & upper-back focus",
    "spec.cacha": "Gentle pressure & shoulder stretching",
    "spec.cia": "Thai stretching & deeper pressure points",
    "spec.karin": "Neck, scalp & desk-fatigue focus",
    "spec.luna": "Traditional strokes & warm oil",
    "spec.sora": "Slow cadence & 120-minute sessions",
    "spec.april": "Senior therapist & dry Thai technique",
    "spec.ivanna": "Two-therapist rhythm & lower-body focus",
    "spec.nadia": "Full-body traditional massage",
    "spec.adel": "Thai stretching & lower-back focus",
    "spec.naura": "Warm aromatic oil massage",
    "spec.celline": "Medium pressure & steady pace",
    "spec.vanessa": "Shoulders, back & foot focus",
    "spec.olive": "Calm cadence & two-therapist sessions",

    /* Packages & prices */
    "services.title": "Packages & prices",
    "services.lede":
      "Every rate is listed upfront by duration. Both packages are available with warm oil or dry Thai pressure.",
    "services.moreLink": "Full package details & duration guide",
    "services.nezukoTag": "Core",
    "services.vipTag": "Private room & bathtub",
    "services.nezukoDesc":
      "Traditional Javanese strokes and light Thai stretching to ease everyday back, shoulder, and leg fatigue.",
    "services.vipDesc":
      "Starts with a check-in on tight spots, paired with warm aromatic oil in a private room with a personal soaking bathtub.",
    "services.nezukoF1": "Full-body traditional and Thai massage",
    "services.nezukoF2": "Choice of warm oil or dry pressure",
    "services.nezukoF3": "Well suited for everyday mild to moderate tightness",
    "services.vipF1": "Pre-session check-in on tight spots and pressure",
    "services.vipF2": "Choice of warm aromatic oil",
    "services.vipF3": "Private room with a personal soaking bathtub",
    "services.chooseNezuko": "Select Nezuko",
    "services.chooseVip": "Select Nezuko VIP",
    "services.extTitle": "Extra time",
    "services.extNote": "Available for both Nezuko and Nezuko VIP",
    "services.extRegular": "+60 min (1 therapist)",
    "services.extDouble": "+30 min (2 therapists)",
    "dur.60": "60 minutes",
    "dur.90": "90 minutes",
    "dur.120": "120 minutes",
    "dur.60two": "60 minutes, 2 therapists",
    "info.location": "Address",
    "info.locationValue": "Jl. Terusan Batu Bara No. 12, 2nd Floor, Kota Malang",
    "info.map": "Open map",
    "info.hours": "Hours",
    "info.hoursValue": "Daily, 10:30 to 22:00 WIB",
    "info.booking": "WhatsApp booking",
    "info.bookingLink": "0877-7789-2888 · Contact & directions",

    /* Reservation builder & live slip */
    "res.title": "Book your session",
    "res.lede":
      "Your selections update the summary on the right in real time. Send via WhatsApp when ready and our team will confirm room availability.",
    "res.package": "Package",
    "res.duration": "Duration",
    "res.method": "Oil preference",
    "res.methodOil": "Warm oil",
    "res.methodDry": "Dry Thai (no oil)",
    "res.therapist": "Therapist",
    "res.anyTherapist": "Any available therapist",
    "res.date": "Date",
    "res.time": "Start time (WIB)",
    "res.name": "Your name",
    "res.namePlaceholder": "Optional name for booking",
    "res.summaryRegion": "Live booking summary",
    "res.summaryTitle": "Booking summary",
    "res.slipRef": "Malang · Direct WA",
    "res.estimatedPrice": "Estimated rate",
    "res.submit": "Send booking on WhatsApp",
    "res.note":
      "No upfront online payment. Our team confirms room availability directly on WhatsApp.",

    /* Services page */
    "servicesPage.title": "Services & Prices | Shin Joy Spa Malang",
    "servicesPage.desc":
      "Compare Nezuko and Nezuko VIP traditional and Thai massage packages, warm oil vs dry options, and all four duration prices in Malang.",
    "servicesPage.h1": "Services & prices",
    "servicesPage.lead":
      "Two core packages with clear Rupiah rates and four durations to match the time you have.",
    "servicesPage.cta": "Choose package & time",
    "servicesPage.finderTitle": "Compare session lengths",
    "servicesPage.tab60": "60 min",
    "servicesPage.tab90": "90 min",
    "servicesPage.tab120": "120 min",
    "servicesPage.tab60two": "2 Therapists",
    "servicesPage.finderCta": "Choose this duration",
    "servicesPage.oilImgAlt":
      "Close-up study of amber massage oil bottle, dark volcanic river stones, and folded linen towel",
    "servicesPage.detailTitle": "Compare the two packages",
    "servicesPage.detailLede":
      "Both Nezuko and Nezuko VIP share the same traditional Javanese and Thai foundation. Nezuko VIP adds a check-in on tight spots, warm aromatic oil, and a private room with a soaking bathtub.",
    "servicesPage.oilTitle": "Warm oil or completely dry",
    "servicesPage.oilOpt1Title": "Warm oil",
    "servicesPage.oilOpt1Text":
      "Long Javanese strokes with warm oil to ease stiff backs, shoulders, and calves.",
    "servicesPage.oilOpt2Title": "Dry Thai massage",
    "servicesPage.oilOpt2Text":
      "Oil-free palm pressure and assisted stretching to loosen stiff hips, lower back, and neck with no oil residue.",
    "servicesPage.guideTitle": "Choosing a duration",
    "servicesPage.guide60":
      "Focused work on back, shoulders, and neck when your day only leaves an hour.",
    "servicesPage.guide90":
      "Our most balanced full-body session with enough time for stubborn tight spots.",
    "servicesPage.guide120":
      "Slow head-to-toe bodywork when fatigue has built up across a long week.",
    "servicesPage.guideFourHands":
      "Two therapists working in sync for sixty minutes so both sides of your body are worked at once.",
    "servicesPage.closingTitle": "Know which length fits?",
    "servicesPage.closingPrimary": "Choose package & time",
    "servicesPage.closingSecondary": "Read FAQ",

    /* About page */
    "aboutPage.title": "About & Therapists | Shin Joy Spa Malang",
    "aboutPage.desc":
      "How Shin Joy Spa approaches traditional and Thai massage in Malang, our three-step visit flow, and all fourteen therapists.",
    "aboutPage.h1": "Unhurried rooms, trained hands",
    "aboutPage.lead":
      "A quiet massage house in Malang paced so no session ever feels rushed.",
    "aboutPage.bannerAlt":
      "Pale limestone corridor opening onto Malang ferns and a warm slatted teak door",
    "aboutPage.approachTitle": "Why we keep the menu short",
    "aboutPage.p1Title": "Two core packages",
    "aboutPage.p1Desc":
      "Every therapist focuses on traditional Javanese and Thai massage instead of rushing through dozens of menu items.",
    "aboutPage.p2Title": "Warm oil or dry",
    "aboutPage.p2Desc":
      "Choose warm oil or dry Thai pressure before your session starts at the same catalogue rate.",
    "aboutPage.p3Title": "Calm evening sessions",
    "aboutPage.p3Desc":
      "The final start time is 21:00 WIB so even an evening sixty-minute session finishes calmly before 22:00.",
    "aboutPage.approachP1":
      "Instead of listing thirty confusing treatments, we focus on two packages combining traditional Javanese strokes and Thai stretching so every therapist masters pressure and pacing.",
    "aboutPage.approachP2":
      "Before we start, your therapist checks your oil preference, sensitive spots, and comfortable pressure depth.",
    "aboutPage.tourEyebrow": "Room preview · 2nd Floor",
    "aboutPage.tourTitle": "Inside our second-floor VIP room",
    "aboutPage.tourText":
      "Our Nezuko VIP room sits on the second floor with warm plaster walls, soft lighting, and a private soaking bathtub. Play the short walkthrough to see the actual room before choosing a package.",
    "aboutPage.tourVideoAria": "Walkthrough video of Shin Joy Spa second-floor VIP room in Malang",
    "aboutPage.tourCaption":
      "Real walkthrough of the VIP room and soaking bathtub at Jl. Terusan Batu Bara No. 12, 2nd Floor.",
    "aboutPage.tourFact1Label": "Package",
    "aboutPage.tourFact1Val": "Nezuko VIP (from Rp299,000)",
    "aboutPage.tourFact2Label": "Location",
    "aboutPage.tourFact2Val": "2nd Floor, Jl. Terusan Batu Bara No. 12",
    "aboutPage.tourFact3Label": "Extra time",
    "aboutPage.tourFact3Val": "Rp100,000 (+60 min · +30 min 2 therapists)",
    "aboutPage.tourCta": "Book Nezuko VIP",
    "aboutPage.tourLink": "Compare Nezuko & VIP",
    "aboutPage.visitTitle": "How a visit works",
    "aboutPage.visitLede": "Three simple steps from your WhatsApp message to the end of your session.",
    "aboutPage.step1Title": "Send your booking on WhatsApp",
    "aboutPage.step1Text":
      "Pick your package, duration, preferred therapist if you have one, and start time. Our team confirms room availability at Jl. Terusan Batu Bara No. 12, 2nd Floor, Malang.",
    "aboutPage.step2Title": "Set oil and pressure",
    "aboutPage.step2Text":
      "Once in the room, tell your therapist whether you prefer warm oil or dry Thai pressure, light or firmer depth, and any tight areas.",
    "aboutPage.step3Title": "Take your time finishing",
    "aboutPage.step3Text":
      "After your session ends, take a few quiet minutes to gather yourself before stepping back out into Malang.",
    "aboutPage.teamTitle": "All fourteen therapists",
    "aboutPage.teamLede":
      "Select any of our fourteen therapists to inspect her focus and pre-fill her onto your booking form.",
    "aboutPage.studioKicker": "Therapist profile · Malang",
    "aboutPage.studioPending": "Available to book",
    "aboutPage.viewGallery": "View portrait gallery on Home",
    "aboutPage.closingTitle": "Questions before visiting?",
    "aboutPage.closingPrimary": "Read FAQ",
    "aboutPage.closingSecondary": "Contact & hours",

    /* FAQ page */
    "faqPage.title": "FAQ | Shin Joy Spa Malang",
    "faqPage.desc":
      "Direct answers on WhatsApp booking, Nezuko vs Nezuko VIP, warm oil or dry massage, picking a therapist, and Malang hours.",
    "faqPage.h1": "Frequently asked questions",
    "faqPage.lead":
      "Direct answers on WhatsApp booking, packages, therapists, and daily hours in Malang.",
    "faqPage.expandAll": "Expand all",
    "faqPage.collapseAll": "Collapse all",
    "faqPage.asideTitle": "Daily 10:30 to 22:00 WIB",
    "faqPage.asideText":
      "Last start time is 21:00 WIB. Message our team on WhatsApp to check same-day room availability.",
    "faqPage.groupBooking": "Booking & schedule",
    "faqPage.q1": "How do I book an appointment?",
    "faqPage.a1":
      "Choose your package, duration, oil preference, therapist, date, and start time on the home page. Tapping Send opens WhatsApp with your details filled in, and our team confirms availability directly.",
    "faqPage.q2": "What are your opening hours and last start time?",
    "faqPage.a2":
      "We open daily from 10:30 to 22:00 WIB. The latest session starts at 21:00 WIB so your treatment finishes comfortably before closing.",
    "faqPage.q3": "Can I change or reschedule my slot?",
    "faqPage.a3":
      "Yes. Reply in the same WhatsApp chat and our team will move your booking to another available time.",
    "faqPage.groupTreatments": "Packages & options",
    "faqPage.q4": "What is the real difference between Nezuko and Nezuko VIP?",
    "faqPage.a4":
      "Both combine traditional Javanese and Thai massage with warm oil or dry pressure. Nezuko covers balanced full-body relief, while Nezuko VIP adds a pre-session check-in on tight areas, warm aromatic oil, and a private room with a soaking bathtub.",
    "faqPage.q5": "Can I choose between warm oil and dry no-oil massage?",
    "faqPage.a5":
      "Yes. Both Nezuko and Nezuko VIP are available with warm oil or dry Thai pressure. Select your preference in the booking form or let your therapist know on arrival.",
    "faqPage.q6": "What happens during the 60 minutes, 2 therapists session?",
    "faqPage.a6":
      "Two therapists work side by side in synchronized rhythm for sixty minutes so both sides of your body are worked at once.",
    "faqPage.q6b": "Can I add extra time to my session?",
    "faqPage.a6b":
      "Yes, subject to room availability. Extra time is Rp100,000 for an additional 60 minutes (1 therapist) or 30 minutes (2 therapists), applicable to both Nezuko and Nezuko VIP.",
    "faqPage.groupTherapists": "Therapists & location",
    "faqPage.q7": "Can I request a specific therapist?",
    "faqPage.a7":
      "Yes. Pick any of our fourteen therapists from the home gallery, the full roster on About, or the booking form. You can also choose Any available therapist for a match from our team.",
    "faqPage.q8": "Where is the exact address and how does payment work?",
    "faqPage.a8":
      "Shin Joy Spa is at Jl. Terusan Batu Bara No. 12, 2nd Floor, Kota Malang. Final total and payment methods are shared by our team when confirming your booking on WhatsApp.",
    "faqPage.closingTitle": "Still have a question?",
    "faqPage.closingPrimary": "Chat on WhatsApp",
    "faqPage.closingSecondary": "Contact details",

    /* Contact page */
    "contactPage.title": "Contact & Hours | Shin Joy Spa Malang",
    "contactPage.desc":
      "Message Shin Joy Spa in Malang on WhatsApp, check daily hours from 10:30 to 22:00 WIB, and draft a quick inquiry.",
    "contactPage.h1": "Contact & location",
    "contactPage.lead":
      "Message Admin 1 on WhatsApp at 0877-7789-2888 (or Admin 2 at 0811-3331-232) to check same-day rooms, ask about packages, or get directions to Jl. Terusan Batu Bara No. 12, 2nd Floor, Malang.",
    "contactPage.cta": "Chat on WhatsApp",
    "contactPage.ctaBuild": "Open booking form",
    "contactPage.photoAlt":
      "Exterior volcanic basalt stepping stones through Malang ferns leading toward a pale limestone spa doorway",
    "contactPage.detailsTitle": "Direct details",
    "contactPage.waNote": "Two official WhatsApp admins for bookings and same-day room availability.",
    "contactPage.igLabel": "Instagram",
    "contactPage.igNote": "Schedule updates and notes from Malang.",
    "contactPage.hoursLabel": "Opening hours",
    "contactPage.hoursNote": "Last booking start is 21:00 WIB.",
    "contactPage.locLabel": "Address",
    "contactPage.locNote": "2nd Floor, open daily from 10:30 to 22:00 WIB in Kota Malang.",
    "contactPage.formTitle": "Write a quick message",
    "contactPage.formLede":
      "Write a short note and preview the text before opening WhatsApp.",
    "contactPage.topicLabel": "Topic",
    "contactPage.topicAvailability": "Check room availability today",
    "contactPage.topicPackage": "Ask about Nezuko & Nezuko VIP",
    "contactPage.topicDirections": "Directions to Jl. Terusan Batu Bara No. 12, 2nd Floor",
    "contactPage.topicOther": "Other question",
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
    "contactPage.bookLink": "Or use the full booking form",

    /* 404 page */
    "err404.title": "Page not found | Shin Joy Spa",
    "err404.desc":
      "The page you requested is not available. Return to Shin Joy Spa Malang home or compare Nezuko and Nezuko VIP packages.",
    "err404.h1": "Page not found",
    "err404.lead":
      "The link you opened may have moved or expired. Return to the home page to view our therapists, packages, and daily hours in Malang.",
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
