/* Shin Joy Spa v2 - ID / EN switcher.
   Indonesian lives directly in the HTML as the single source of truth (so
   first paint, SEO, and no-JS work identically). On startup this script
   snapshots original Indonesian strings and swaps in English from the map
   below whenever the visitor chooses EN (via toggle, ?lang=en, or storage). */
(() => {
  const STORAGE_KEY = "shinjoy-lang";
  const SUPPORTED = ["id", "en"];

  const EN = {
    /* Shared navigation & shell */
    "skip.main": "Skip to main content",
    "nav.primaryLabel": "Primary navigation",
    "nav.menuButton": "Menu",
    "nav.therapists": "Therapists",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.reserve": "Book",
    "lang.groupLabel": "Language",
    "footer.navLabel": "Footer navigation",
    "footer.hours": "Malang, East Java. Open daily, 09:00-21:00.",

    /* Index: metadata & hero */
    "index.title": "Shin Joy Spa - Spa & Body Care in Malang",
    "index.desc":
      "Shin Joy Spa, Malang. Meet our therapists: a team dedicated to unhurried care that listens to your body.",
    "hero.titleLine1": "Calmness cared for",
    "hero.titleLine2": "with all our heart",
    "hero.lead":
      "Traditional and Thai massage in Malang, open daily 09:00 to 21:00.",
    "hero.ctaPrimary": "Book",
    "hero.ctaSecondary": "View services",
    "heroCounter.groupLabel": "Quick schedule picker",
    "heroCounter.title": "Pick a schedule",
    "heroCounter.timeLabel": "Start time (60 minutes)",
    "heroCounter.timeAria": "Start time",
    "heroCounter.cta": "Set duration & therapist",
    "heroCounter.note": "Availability confirmed on WhatsApp.",

    /* Index: therapist row */
    "team.word": "Therapists",
    "team.title": "Meet your therapists",
    "team.lede":
      "Each therapist brings her own touch, united by one habit: patient hands.",
    "team.carouselLabel": "Shin Joy Spa therapists",
    "team.slideLabel": "{n} of {total}: {name}",
    "team.photoAlt": "Portrait of {name}, Shin Joy Spa therapist",
    "team.role": "Therapist",
    "team.ctaSlideLabel": "Booking",
    "team.ctaTitle": "Not sure who to choose?",
    "team.ctaText":
      "Tell us what your body needs and we will recommend the best match.",
    "team.ctaLink": "Book",

    /* Index: services preview */
    "services.title": "Packages & prices",
    "services.lede":
      "Two packages across four durations. Pick what fits your schedule and how you feel today.",
    "services.moreLink": "Compare packages & read details",
    "services.nezukoDesc":
      "A gentle blend of traditional and Thai massage, with or without oil, designed to ease tension and bring deep relaxation.",
    "services.vipDesc":
      "A blend of traditional and Thai massage, with or without oil, tailored to your needs and areas of tension.",
    "services.chooseNezuko": "Book Nezuko",
    "services.chooseVip": "Book Nezuko VIP",
    "dur.60": "60 minutes",
    "dur.90": "90 minutes",
    "dur.120": "120 minutes",
    "dur.twoTherapists": "2 therapists",
    "info.location": "Location",
    "info.locationValue": "Malang, East Java.",
    "info.map": "View map",
    "info.hours": "Hours",
    "info.hoursValue": "Daily, 09:00-21:00",
    "info.booking": "Booking",

    /* Index: reservation builder */
    "res.title": "Build your booking",
    "res.lede":
      "Choose your package and time. The WhatsApp button carries your selections over, and our team confirms availability in chat.",
    "res.package": "Package",
    "res.duration": "Duration",
    "res.dur60Two": "60 minutes, 2 therapists",
    "res.therapist": "Therapist",
    "res.anyTherapist": "No preference",
    "res.date": "Date",
    "res.time": "Time",
    "res.name": "Name",
    "res.namePlaceholder": "Your name",
    "res.summaryRegion": "Booking summary",
    "res.summaryTitle": "Summary",
    "res.estimatedPrice": "Estimated price",
    "res.submit": "Send via WhatsApp",
    "res.note":
      "Final price and availability are confirmed by our team on WhatsApp.",

    /* Services page */
    "servicesPage.title": "Services & Prices | Shin Joy Spa",
    "servicesPage.desc":
      "Explore Nezuko and Nezuko VIP massage packages, durations, four-hands options, and catalogue prices at Shin Joy Spa, Malang.",
    "servicesPage.h1": "Services & prices",
    "servicesPage.lead":
      "Traditional and Thai massage packages, available with or without oil.",
    "servicesPage.detailTitle": "Choose your package",
    "servicesPage.detailLede":
      "Both packages cover the same calm treatment flow; VIP adapts pressure and technique more closely to your specific complaints.",
    "servicesPage.nezukoNote":
      "Ideal for light to moderate tension and guests who want an unhurried full-body reset.",
    "servicesPage.vipNote":
      "Tailored to specific areas of tightness, preferred pressure, and oil or dry technique.",
    "servicesPage.compareTitle": "Side-by-side comparison",
    "servicesPage.compareCaption":
      "Catalogue prices per session in Indonesian rupiah.",
    "servicesPage.colDuration": "Duration",
    "servicesPage.row60": "60 minutes (1 therapist)",
    "servicesPage.row90": "90 minutes (1 therapist)",
    "servicesPage.row120": "120 minutes (1 therapist)",
    "servicesPage.row60Two": "60 minutes (2 therapists)",
    "servicesPage.guideTitle": "Choosing a duration",
    "servicesPage.guide60":
      "A focused reset for back, shoulders, and neck when time is short.",
    "servicesPage.guide90":
      "Our balanced full-body session with enough time to linger on tight spots.",
    "servicesPage.guide120":
      "Slow, complete head-to-toe care with unhurried transitions.",
    "servicesPage.guideFourHands":
      "Two therapists working in rhythm for sixty minutes of synchronized relief.",
    "servicesPage.closingTitle": "Ready to choose your time?",
    "servicesPage.closingPrimary": "Build a booking",
    "servicesPage.closingSecondary": "Read FAQ",

    /* About page */
    "aboutPage.title": "About | Shin Joy Spa",
    "aboutPage.desc":
      "Learn about Shin Joy Spa's approach to quiet massage care in Malang, how a visit works, and meet our fourteen therapists.",
    "aboutPage.h1": "Quiet care, unhurried hands",
    "aboutPage.lead":
      "A calm massage space in Malang for unhurried body care.",
    "aboutPage.approachTitle": "How we work",
    "aboutPage.approachP1":
      "Both of our packages combine traditional massage with Thai stretching and pressure work. You can choose oil for smooth gliding strokes or a dry session without oil.",
    "aboutPage.approachP2":
      "We keep the menu intentionally small so every session can stay attentive to how your body actually feels that day, rather than rushing through a rigid script.",
    "aboutPage.approachImgAlt":
      "Therapist hands performing calm back massage at Shin Joy Spa",
    "aboutPage.visitTitle": "What to expect on your visit",
    "aboutPage.visitLede":
      "From chat to treatment room, three simple steps.",
    "aboutPage.step1Title": "Send a WhatsApp booking",
    "aboutPage.step1Text":
      "Pick your package, duration, preferred therapist if you have one, and a time slot. Our team confirms availability in chat.",
    "aboutPage.step2Title": "Share your preferences",
    "aboutPage.step2Text":
      "Let your therapist know whether you prefer oil or no oil, gentle or firmer pressure, and any areas that need extra care.",
    "aboutPage.step3Title": "Slow down and rest",
    "aboutPage.step3Text":
      "Your session runs in a quiet, warm room. The last start time each day is 20:00 so sessions finish unhurried before 21:00.",
    "aboutPage.teamTitle": "Our fourteen therapists",
    "aboutPage.teamLede":
      "Select any name to start a booking with her pre-selected, or browse portraits on the home page.",
    "aboutPage.viewPortraits": "Browse therapist portraits",
    "aboutPage.closingTitle": "Have questions before visiting?",
    "aboutPage.closingPrimary": "View FAQ",
    "aboutPage.closingSecondary": "Contact us",

    /* FAQ page */
    "faqPage.title": "FAQ | Shin Joy Spa",
    "faqPage.desc":
      "Answers about booking via WhatsApp, Nezuko vs Nezuko VIP, oil preferences, therapist selection, and opening hours at Shin Joy Spa.",
    "faqPage.h1": "Frequently asked questions",
    "faqPage.lead":
      "Quick answers on bookings, treatments, therapists, and opening hours.",
    "faqPage.expandAll": "Expand all",
    "faqPage.collapseAll": "Collapse all",
    "faqPage.groupBooking": "Booking & schedule",
    "faqPage.q1": "How do I book an appointment?",
    "faqPage.a1":
      "Use the reservation builder on the home page to pick your package, duration, therapist, date, and time. Clicking the WhatsApp button opens a chat with your choices pre-filled, and our team confirms availability directly.",
    "faqPage.q2": "What are your opening hours and last start time?",
    "faqPage.a2":
      "Listed hours are daily from 09:00 to 21:00, with the last booking slot starting at 20:00. Please confirm current-day availability on WhatsApp before heading over.",
    "faqPage.q3": "Can I change or reschedule my time?",
    "faqPage.a3":
      "Yes, just reply in the same WhatsApp chat so our team can move your slot to another available time.",
    "faqPage.groupTreatments": "Treatments & options",
    "faqPage.q4": "What is the difference between Nezuko and Nezuko VIP?",
    "faqPage.a4":
      "Both blend traditional and Thai massage, with or without oil. Nezuko offers gentle full-body relaxation; Nezuko VIP is customized around your specific tension points and preferences.",
    "faqPage.q5": "Can I choose between oil and no oil?",
    "faqPage.a5":
      "Yes. Both Nezuko and Nezuko VIP can be done with oil or without oil. Mention your preference in WhatsApp or before the session begins.",
    "faqPage.q6": "What does the 60 minutes, 2 therapists option mean?",
    "faqPage.a6":
      "Two therapists work together in one sixty-minute session for balanced, synchronized pressure across the body.",
    "faqPage.groupTherapists": "Therapists & payment",
    "faqPage.q7": "Can I request a specific therapist?",
    "faqPage.a7":
      "Yes. You can pick any of our fourteen therapists in the reservation builder, or leave it on No preference and we will recommend who is available.",
    "faqPage.q8": "Where is the exact address and how do I pay?",
    "faqPage.a8":
      "We are located in Malang, East Java. Our team shares the exact street directions, final total, and available payment details when confirming your booking on WhatsApp.",
    "faqPage.closingTitle": "Still have a question?",
    "faqPage.closingPrimary": "Chat on WhatsApp",
    "faqPage.closingSecondary": "Contact details",

    /* Contact page */
    "contactPage.title": "Contact | Shin Joy Spa",
    "contactPage.desc":
      "Reach Shin Joy Spa in Malang via WhatsApp or Instagram, check opening hours, and compose a quick WhatsApp message.",
    "contactPage.h1": "Contact & location",
    "contactPage.lead":
      "Message us on WhatsApp for bookings, questions, or directions.",
    "contactPage.detailsTitle": "Direct details",
    "contactPage.waNote": "Primary channel for bookings and availability.",
    "contactPage.igLabel": "Instagram",
    "contactPage.igNote": "Updates and spa highlights.",
    "contactPage.hoursLabel": "Opening hours",
    "contactPage.hoursNote": "Last booking start is 20:00.",
    "contactPage.locLabel": "Area",
    "contactPage.locNote":
      "Exact street address and pin are shared during WhatsApp confirmation.",
    "contactPage.formTitle": "Write a quick message",
    "contactPage.formLede":
      "No account or form submission needed. Your message opens ready to send in WhatsApp.",
    "contactPage.topicLabel": "Topic",
    "contactPage.topicAvailability": "Check availability",
    "contactPage.topicPackage": "Ask about packages & prices",
    "contactPage.topicDirections": "Ask for exact address & directions",
    "contactPage.topicOther": "General question",
    "contactPage.nameLabel": "Name (optional)",
    "contactPage.namePlaceholder": "Your name",
    "contactPage.msgLabel": "Message",
    "contactPage.msgPlaceholder": "Share your preferred day, time, or question…",
    "contactPage.sendWa": "Open in WhatsApp",
    "contactPage.bookLink": "Or use the reservation builder",
  };

  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();

  function interpolate(template, varsRaw) {
    if (!varsRaw) return template;
    try {
      const vars = JSON.parse(varsRaw);
      return template.replace(/\{(\w+)\}/g, (_, key) =>
        vars[key] !== undefined ? String(vars[key]) : `{${key}}`,
      );
    } catch {
      return template;
    }
  }

  function initialLang() {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      if (fromUrl && SUPPORTED.includes(fromUrl.toLowerCase())) {
        return fromUrl.toLowerCase();
      }
    } catch {
      /* ignore URL errors */
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch {
      /* storage may be unavailable */
    }
    return "id";
  }

  let currentLang = "id";

  function applyLang(lang, persist = true) {
    const next = SUPPORTED.includes(lang) ? lang : "id";
    currentLang = next;
    document.documentElement.lang = next;

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore storage errors */
      }
    }

    for (const el of document.querySelectorAll("[data-i18n]")) {
      const key = el.dataset.i18n;
      if (!originalText.has(el)) {
        originalText.set(el, el.textContent);
      }
      if (next === "id") {
        el.textContent = originalText.get(el);
      } else if (EN[key]) {
        el.textContent = interpolate(EN[key], el.dataset.i18nVars);
      }
    }

    for (const el of document.querySelectorAll("[data-i18n-attr]")) {
      const pairs = el.dataset.i18nAttr.split(",").map((s) => s.trim()).filter(Boolean);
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
          el.setAttribute(attr, interpolate(EN[key], el.dataset.i18nVars));
        }
      }
    }

    const titleKey = document.documentElement.dataset.pageTitleKey;
    if (titleKey) {
      if (!originalText.has(document.head)) {
        originalText.set(document.head, document.title);
      }
      document.title = next === "en" && EN[titleKey] ? EN[titleKey] : originalText.get(document.head);
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    const descKey = document.documentElement.dataset.pageDescKey;
    if (metaDesc && descKey) {
      if (!originalAttrs.has(metaDesc)) {
        originalAttrs.set(metaDesc, metaDesc.getAttribute("content") || "");
      }
      metaDesc.setAttribute(
        "content",
        next === "en" && EN[descKey] ? EN[descKey] : originalAttrs.get(metaDesc),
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
  };

  applyLang(initialLang());
})();
