/* Shin Joy Spa — Unified Single-Clock Motion Engine & PJAX Linen Curtain Router
   Runs on ONE gsap.ticker clock:
   - Lenis smooth scroll (disabled under prefers-reduced-motion)
   - Malang WIB Sanctuary Meridian idle driver
   - Immediate-paint hero intro + below-the-fold reveals (zero LCP delay)
   - Direction-aware oil-fill CTAs ([data-fill]) & #cursor follower
   - Linen Room-Curtain PJAX transitions with 404-safe popstate handling
   - Page modules: Hero Counter, Compact 60fps Pinned Therapist Filmstrip,
     Reservation Slip, Services Live Rate Switcher, About Sticky Portrait Stage,
     FAQ Accordions & Contact WhatsApp Composer
*/
(() => {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const Lenis = window.Lenis;
  const DATA = window.ShinJoyData;

  if (!gsap || !DATA) return;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = () =>
    window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const isDesktopPin = () =>
    window.matchMedia("(min-width: 900px)").matches && !prefersReducedMotion();

  const ease = {
    out: "expo.out",
    inOut: "expo.inOut",
    soft: "power3.out",
  };

  /* --------------------------------------------------------------------------
     1. Single-Clock Scroll (Lenis on gsap.ticker)
     -------------------------------------------------------------------------- */
  let lenis = null;
  const scrollListeners = new Set();
  const scrollState = { y: 0, velocity: 0, progress: 0 };

  function initScroll() {
    if (lenis || prefersReducedMotion() || !Lenis) {
      window.addEventListener(
        "scroll",
        () => {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          scrollState.velocity = window.scrollY - scrollState.y;
          scrollState.y = window.scrollY;
          scrollState.progress = max > 0 ? window.scrollY / max : 0;
          scrollListeners.forEach((fn) => fn(scrollState));
        },
        { passive: true },
      );
      return;
    }

    lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      anchors: false,
    });

    lenis.on("scroll", (l) => {
      scrollState.y = l.scroll;
      scrollState.velocity = l.velocity;
      scrollState.progress = l.limit > 0 ? l.scroll / l.limit : 0;
      if (ScrollTrigger) ScrollTrigger.update();
      scrollListeners.forEach((fn) => fn(scrollState));
    });

    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  function stopScroll() {
    lenis?.stop();
  }

  function startScroll() {
    lenis?.start();
  }

  function resetScroll() {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    scrollState.y = 0;
    scrollState.velocity = 0;
    scrollState.progress = 0;
  }

  function scrollToHash(hash) {
    if (!hash || hash === "#") return;
    const target = document.querySelector(hash);
    if (!target) return;
    if (lenis && !prefersReducedMotion()) {
      lenis.scrollTo(target, { offset: -84, duration: 1.0 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }

  /* --------------------------------------------------------------------------
     2. Malang WIB Sanctuary Meridian Driver (Meaningful Idle State)
     -------------------------------------------------------------------------- */
  function getMalangTime() {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);
      const get = (type, fallback) => parts.find((p) => p.type === type)?.value || fallback;
      const year = parseInt(get("year", "2026"), 10);
      const month = parseInt(get("month", "1"), 10);
      const day = parseInt(get("day", "1"), 10);
      const rawH = parseInt(get("hour", "10"), 10);
      const h = rawH === 24 ? 0 : rawH;
      const m = parseInt(get("minute", "0"), 10);
      const frac = h + m / 60;
      const open = DATA.HOURS.open;
      const close = DATA.HOURS.close;
      const progress = Math.max(0, Math.min(1, (frac - open) / (close - open)));
      const isOpen = frac >= open && frac < close;
      const isLast = frac >= 19 && frac < close;
      const pad2 = (n) => String(n).padStart(2, "0");
      const todayIso = `${year}-${pad2(month)}-${pad2(day)}`;
      const tmr = new Date(Date.UTC(year, month - 1, day + 1));
      const tomorrowIso = `${tmr.getUTCFullYear()}-${pad2(tmr.getUTCMonth() + 1)}-${pad2(tmr.getUTCDate())}`;
      return {
        h,
        m,
        frac,
        todayIso,
        tomorrowIso,
        clock: `${pad2(h)}.${pad2(m)} WIB`,
        progress,
        isOpen,
        isLast,
      };
    } catch {
      return {
        h: 10,
        m: 0,
        frac: 10,
        todayIso: "2026-12-23",
        tomorrowIso: "2026-12-24",
        clock: "10.00 WIB",
        progress: 0.25,
        isOpen: true,
        isLast: false,
      };
    }
  }

  function syncMeridianText() {
    const info = getMalangTime();
    const lang = window.ShinJoyI18n?.getLang() || "id";
    const phaseId = info.isLast
      ? "Sesi terakhir dimulai pukul 20.00"
      : info.isOpen
        ? "Buka hari ini, 09.00 hingga 21.00"
        : "Tutup sementara, buka pukul 09.00 WIB";
    const phaseEn = info.isLast
      ? "Final session window (last start 20:00)"
      : info.isOpen
        ? "Open now, 09:00 to 21:00"
        : "Closed for today, opens 09:00 WIB";

    document.querySelectorAll("[data-meridian-clock]").forEach((el) => {
      el.textContent = info.clock;
    });
    document.querySelectorAll("[data-meridian-phase]").forEach((el) => {
      if (el.dataset.slotSynced === "true") return;
      el.textContent = lang === "en" ? phaseEn : phaseId;
    });
    document.querySelectorAll("[data-meridian-marker]").forEach((el) => {
      const parentW = el.parentElement?.clientWidth || 210;
      el.style.transform = `translate3d(${Math.round(info.progress * (parentW - 4))}px, 0, 0)`;
    });
  }

  let meridianTickerAdded = false;
  function startMeridianIdle() {
    syncMeridianText();
    if (meridianTickerAdded) return;
    meridianTickerAdded = true;

    let lastMinuteCheck = 0;
    gsap.ticker.add((time) => {
      if (document.hidden) return;
      if (time - lastMinuteCheck > 20) {
        lastMinuteCheck = time;
        syncMeridianText();
      }
      if (prefersReducedMotion()) return;

      const waves = document.querySelectorAll("[data-meridian-wave]");
      for (const wave of waves) {
        const track = wave.parentElement;
        if (!track) continue;
        const r = track.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        const span = Math.max(80, r.width - wave.offsetWidth);
        const cycle = (Math.sin(time * 0.95) + 1) * 0.5;
        wave.style.transform = `translate3d(${(cycle * span).toFixed(1)}px, 0, 0)`;
      }

      const pulses = document.querySelectorAll("[data-meridian-pulse]");
      for (const dot of pulses) {
        const s = 0.82 + (Math.sin(time * 1.9) + 1) * 0.16;
        dot.style.transform = `scale(${s.toFixed(3)})`;
      }

      // Subtle architectural light-breath drift on Home full-bleed hero photograph (begins after first paint settles)
      const heroImg = document.querySelector(".hero__media .hero__img");
      if (heroImg && time > 2.8) {
        const hr = heroImg.getBoundingClientRect();
        if (hr.bottom > 0 && hr.top < window.innerHeight) {
          const drift = (1 - Math.cos((time - 2.8) * 0.65)) * 0.5;
          const sc = 1 + drift * 0.032;
          const ty = -drift * 5;
          heroImg.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Subtle Cursor Follower (Only on Real Interactive Targets)
     -------------------------------------------------------------------------- */
  let cursorReady = false;
  function initCursor() {
    if (cursorReady || isTouch() || prefersReducedMotion()) return;
    const follower = document.getElementById("cursor");
    if (!follower) return;
    cursorReady = true;
    const label = follower.querySelector("[data-cursor-label]");
    const qx = gsap.quickTo(follower, "x", { duration: 0.42, ease: "power3.out" });
    const qy = gsap.quickTo(follower, "y", { duration: 0.42, ease: "power3.out" });

    window.addEventListener(
      "pointermove",
      (e) => {
        qx(e.clientX);
        qy(e.clientY);
        const inHeader = e.clientY <= 84 || Boolean(e.target?.closest?.(".site-header"));
        follower.classList.toggle("is-hidden", inHeader);
        const target = inHeader ? null : e.target?.closest?.("[data-cursor]");
        const text = target?.dataset.cursor || "";
        follower.classList.toggle("is-active", Boolean(text));
        if (label && label.textContent !== text) label.textContent = text;
      },
      { passive: true },
    );
    document.addEventListener("pointerleave", () => {
      follower.classList.remove("is-active");
      follower.classList.add("is-hidden");
    });
    follower.classList.add("is-ready");
  }

  /* --------------------------------------------------------------------------
     4. Shared Cross-Page Treatment Slip State
     -------------------------------------------------------------------------- */
  const SLIP_KEY = "shinjoy-slip-v3";
  function readSlip() {
    try {
      return JSON.parse(window.sessionStorage.getItem(SLIP_KEY) || "{}") || {};
    } catch {
      return {};
    }
  }
  function writeSlip(patch) {
    try {
      const next = { ...readSlip(), ...patch };
      window.sessionStorage.setItem(SLIP_KEY, JSON.stringify(next));
      return next;
    } catch {
      return patch;
    }
  }

  /* --------------------------------------------------------------------------
     5. Reveals (Hero paints immediately for fast LCP; below-fold reveals cleanly)
     -------------------------------------------------------------------------- */
  let pageCtx = null;
  let pageCleanups = [];

  function syncFlags() {
    const cls = document.documentElement.classList;
    cls.add("js", "is-booted");
    cls.toggle("motion", !prefersReducedMotion());
  }

  function initReveals(root, isRouteSwap = false) {
    const intro = gsap.timeline({ paused: true });
    if (prefersReducedMotion()) {
      root.querySelectorAll("[data-reveal], [data-split]").forEach((el) => {
        el.style.opacity = "1";
        el.style.visibility = "visible";
      });
      return intro;
    }

    // On PJAX route swaps, animate hero intro gently; on first paint keep LCP visible immediately
    if (isRouteSwap) {
      root.querySelectorAll("[data-intro]").forEach((el) => {
        const delay = parseFloat(el.dataset.delay || "0");
        const tw = gsap.fromTo(
          el,
          { y: 18, opacity: 0.01 },
          { y: 0, opacity: 1, duration: 0.72, ease: ease.out, delay, paused: true },
        );
        intro.add(() => tw.play(), 0);
      });
    }

    // Below-the-fold reveals: anything already intersecting initial viewport reveals right away
    const vh = window.innerHeight || 900;
    root.querySelectorAll("[data-reveal]:not([data-intro])").forEach((el) => {
      const kind = el.dataset.reveal || "up";
      const delay = parseFloat(el.dataset.delay || "0");
      const rect = el.getBoundingClientRect();

      if (rect.top < vh * 1.05) {
        gsap.set(el, { opacity: 1, y: 0, clearProps: "clipPath,transform" });
        return;
      }

      const from =
        kind === "clip"
          ? { clipPath: "inset(8% 0% 0% 0%)", scale: 1.03, opacity: 0.01 }
          : kind === "fade"
            ? { opacity: 0 }
            : { y: 26, opacity: 0 };

      gsap.fromTo(el, from, {
        clipPath: kind === "clip" ? "inset(0% 0% 0% 0%)" : undefined,
        scale: kind === "clip" ? 1 : undefined,
        y: 0,
        opacity: 1,
        duration: kind === "clip" ? 0.9 : 0.75,
        ease: ease.out,
        delay,
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    });

    return intro;
  }

  /* Direction-aware Oil-Fill Pills ([data-fill]) */
  function initButtonFills(root) {
    if (isTouch() || prefersReducedMotion()) return () => {};
    const offs = [];
    root.querySelectorAll("[data-fill]").forEach((btn) => {
      const fill = btn.querySelector(".btn__fill");
      if (!fill) return;
      let closed = true;
      const atPoint = (e) => {
        const r = btn.getBoundingClientRect();
        return `${Math.round(e.clientX - r.left)}px ${Math.round(e.clientY - r.top)}px`;
      };
      const open = (at) => {
        if (closed) gsap.set(fill, { clipPath: `circle(0% at ${at})` });
        closed = false;
        btn.classList.add("is-filled");
        gsap.to(fill, {
          clipPath: `circle(155% at ${at})`,
          duration: 0.5,
          ease: ease.soft,
          overwrite: true,
        });
      };
      const close = (at) => {
        btn.classList.remove("is-filled");
        gsap.to(fill, {
          clipPath: `circle(0% at ${at})`,
          duration: 0.42,
          ease: ease.soft,
          overwrite: true,
          onComplete: () => {
            closed = true;
          },
        });
      };
      const onEnter = (e) => open(atPoint(e));
      const onLeave = (e) => close(atPoint(e));
      const onFocus = () => {
        if (btn.matches(":focus-visible")) open("50% 50%");
      };
      const onBlur = () => close("50% 50%");

      btn.addEventListener("pointerenter", onEnter);
      btn.addEventListener("pointerleave", onLeave);
      btn.addEventListener("focus", onFocus);
      btn.addEventListener("blur", onBlur);
      offs.push(() => {
        btn.removeEventListener("pointerenter", onEnter);
        btn.removeEventListener("pointerleave", onLeave);
        btn.removeEventListener("focus", onFocus);
        btn.removeEventListener("blur", onBlur);
      });
    });
    return () => offs.forEach((fn) => fn());
  }

  /* --------------------------------------------------------------------------
     6. Page Modules
     -------------------------------------------------------------------------- */

  /* 6A. Compact 60fps Pinned Therapist Studio Filmstrip (#terapis) */
  function initTherapistFilmstrip(root) {
    const section = root.querySelector("[data-team]");
    if (!section) return () => {};

    const viewport = section.querySelector("[data-team-viewport]");
    const track = section.querySelector("[data-team-track]");
    const countEl = section.querySelector("[data-team-count]");
    const fillEl = section.querySelector("[data-team-fill]");
    const cards = Array.from(section.querySelectorAll("[data-team-card]"));
    if (!viewport || !track || !cards.length) return () => {};

    const total = cards.length;
    let lastCount = "";
    const setHud = (progress) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const idx = Math.min(total, Math.max(1, Math.round(clamped * (total - 1)) + 1));
      const nextLabel = `${String(idx).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      if (countEl && nextLabel !== lastCount) {
        lastCount = nextLabel;
        countEl.textContent = nextLabel;
      }
      if (fillEl) {
        fillEl.style.transform = `scaleX(${Math.max(1 / total, clamped).toFixed(4)})`;
      }
    };

    const offs = [];

    if (isDesktopPin() && ScrollTrigger) {
      section.classList.add("is-pinned");
      let cachedDist = 0;
      const measureDist = () => {
        const pad = parseFloat(getComputedStyle(viewport).paddingLeft) || 40;
        cachedDist = Math.max(0, track.scrollWidth - window.innerWidth + pad * 2);
        return cachedDist;
      };
      measureDist();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.min(2000, Math.max(1350, Math.round(cachedDist * 0.78)))}`,
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = Math.max(0, (self.progress - 0.18) / 0.82);
            setHud(p);
          },
        },
      });
      tl.to({}, { duration: 0.18 });
      tl.to(track, {
        x: () => -measureDist(),
        ease: "none",
        force3D: true,
        duration: 0.82,
      });
      setHud(0);
      offs.push(() => {
        tl.scrollTrigger?.kill();
        tl.kill();
        section.classList.remove("is-pinned");
        gsap.set(track, { clearProps: "transform" });
      });
    } else {
      const onTrackScroll = () => {
        const max = viewport.scrollWidth - viewport.clientWidth;
        setHud(max > 0 ? viewport.scrollLeft / max : 0);
      };
      viewport.addEventListener("scroll", onTrackScroll, { passive: true });
      setHud(0);
      offs.push(() => viewport.removeEventListener("scroll", onTrackScroll));
    }

    const onPickClick = (e) => {
      const pick = e.target.closest("[data-pick-therapist]");
      if (!pick) return;
      e.preventDefault();
      const name = pick.dataset.pickTherapist;
      writeSlip({ therapist: name });
      const sel = document.querySelector("#reservation-therapist");
      if (sel) {
        sel.value = name;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      scrollToHash("#reservasi");
    };
    section.addEventListener("click", onPickClick);
    offs.push(() => section.removeEventListener("click", onPickClick));

    return () => offs.forEach((fn) => fn());
  }

  /* 6B. Home Reservation Builder + Hero Quick Session Bar Sync */
  function initReservation(root) {
    const resRoot = root.querySelector("[data-reservation]");
    if (!resRoot) return () => {};

    const COPY = {
      id: {
        locale: "id-ID",
        anyTherapist: "Terserah (rekomendasi kami)",
        duration: {
          "60": "60 menit",
          "90": "90 menit",
          "120": "120 menit",
          "60-2": "60 menit, 2 terapis",
        },
        method: { oil: "Dengan minyak hangat", dry: "Tanpa minyak (Thai)" },
        labels: {
          pkg: "Paket",
          dur: "Durasi",
          method: "Gaya sesi",
          therapist: "Terapis",
          schedule: "Jadwal",
          date: "Tanggal",
          time: "Jam",
          name: "Nama",
        },
        greeting: "Halo Shin Joy Spa, saya mau reservasi:",
        closing: "Mohon konfirmasi ketersediaannya. Terima kasih.",
      },
      en: {
        locale: "en-US",
        anyTherapist: "No preference (recommend for me)",
        duration: {
          "60": "60 minutes",
          "90": "90 minutes",
          "120": "120 minutes",
          "60-2": "60 minutes, 2 therapists",
        },
        method: { oil: "Warm herbal oil", dry: "Dry Thai (no oil)" },
        labels: {
          pkg: "Package",
          dur: "Duration",
          method: "Style",
          therapist: "Therapist",
          schedule: "Schedule",
          date: "Date",
          time: "Time",
          name: "Name",
        },
        greeting: "Hello Shin Joy Spa, I would like to book:",
        closing: "Please confirm availability. Thank you.",
      },
    };

    const summary = resRoot.querySelector("[data-reservation-summary]");
    const priceEl = resRoot.querySelector("[data-reservation-price]");
    const link = resRoot.querySelector("[data-reservation-link]");
    const dateInput = resRoot.querySelector("#reservation-date");
    const dateDisplay = resRoot.querySelector("[data-date-display]");
    const timeSelect = resRoot.querySelector("#reservation-time");
    const nameInput = resRoot.querySelector("#reservation-name");
    const therapistSelect = resRoot.querySelector("#reservation-therapist");
    const heroCounter = root.querySelector("[data-hero-counter]");
    const heroPriceEl = heroCounter?.querySelector("[data-hero-price]");
    const heroWindowEl = heroCounter?.querySelector("[data-session-window]");
    const heroPkgBtns = heroCounter
      ? Array.from(heroCounter.querySelectorAll("[data-hero-pkg]"))
      : [];
    const heroDayBtns = heroCounter
      ? Array.from(heroCounter.querySelectorAll("[data-hero-day]"))
      : [];
    const heroTodayClosed = heroCounter?.querySelector("[data-hero-today-closed]") || null;
    const heroTimeBtns = heroCounter
      ? Array.from(heroCounter.querySelectorAll("[data-hero-time]"))
      : [];
    const heroTimePastMap = new Map(
      heroCounter
        ? Array.from(heroCounter.querySelectorAll("[data-hero-time-past]")).map((el) => [
            el.dataset.heroTimePast,
            el,
          ])
        : [],
    );

    const pad = (n) => String(n).padStart(2, "0");
    const malang = getMalangTime();
    const QUICK_HOURS = [10, 12, 14, 16, 18, 20];
    const nextQuickHour = QUICK_HOURS.find((h) => h > malang.frac);
    const defaultDateIso = nextQuickHour ? malang.todayIso : malang.tomorrowIso;
    const defaultTimeStr = `${pad(nextQuickHour || 10)}:00`;

    if (dateInput) {
      dateInput.min = malang.todayIso;
      if (!dateInput.value) dateInput.value = defaultDateIso;
    }

    if (timeSelect && !timeSelect.options.length) {
      for (let h = DATA.HOURS.open; h <= DATA.HOURS.lastStart; h += 1) {
        const opt = document.createElement("option");
        opt.value = `${pad(h)}:00`;
        opt.textContent = `${pad(h)}:00 WIB`;
        timeSelect.append(opt);
      }
      timeSelect.value = defaultTimeStr;
    }

    const saved = readSlip();
    const params = new URLSearchParams(window.location.search);
    const initPkg = params.get("package") || saved.pkg;
    const initDur = params.get("duration") || saved.duration;
    const initMethod = params.get("method") || saved.method;
    const initTime = params.get("time") || saved.time;
    const initTherapist = params.get("therapist") || saved.therapist;

    if (initPkg && DATA.PRICES[initPkg]) {
      const r = resRoot.querySelector(`input[name="package"][value="${CSS.escape(initPkg)}"]`);
      if (r) r.checked = true;
    }
    if (initDur && COPY.id.duration[initDur]) {
      const r = resRoot.querySelector(`input[name="duration"][value="${CSS.escape(initDur)}"]`);
      if (r) r.checked = true;
    }
    if (initMethod && COPY.id.method[initMethod]) {
      const r = resRoot.querySelector(`input[name="method"][value="${CSS.escape(initMethod)}"]`);
      if (r) r.checked = true;
    }
    if (initTime && timeSelect) {
      const m = Array.from(timeSelect.options).find((o) => o.value === initTime);
      if (m) timeSelect.value = m.value;
    }
    if (initTherapist && therapistSelect) {
      const m = Array.from(therapistSelect.options).find(
        (o) => o.value.toLowerCase() === initTherapist.toLowerCase(),
      );
      if (m) therapistSelect.value = m.value;
    }

    const formatRp = (n) => `Rp${n.toLocaleString("id-ID")}`;
    const formatDate = (val, locale) => {
      if (!val) return "";
      const d = new Date(`${val}T00:00:00`);
      return new Intl.DateTimeFormat(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(d);
    };
    const formatShortDate = (val, locale) => {
      if (!val) return "";
      const d = new Date(`${val}T00:00:00`);
      return new Intl.DateTimeFormat(locale, {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(d);
    };
    const checked = (name, fallback) =>
      resRoot.querySelector(`input[name="${name}"]:checked`)?.value || fallback;

    function update() {
      const lang = window.ShinJoyI18n?.getLang() || "id";
      const t = COPY[lang] || COPY.id;
      const nowInfo = getMalangTime();

      const pkg = checked("package", "nezuko");
      const duration = checked("duration", "60");
      const method = checked("method", "oil");
      const therapist = therapistSelect?.value || t.anyTherapist;
      const date = dateInput?.value || defaultDateIso;
      const time = timeSelect?.value || defaultTimeStr;
      const name = nameInput?.value.trim() || "";

      const isToday = date === nowInfo.todayIso;
      const isTomorrow = date === nowInfo.tomorrowIso;

      writeSlip({
        pkg,
        duration,
        method,
        time,
        therapist: therapistSelect?.value || "",
      });

      const total = DATA.PRICES[pkg]?.[duration] || 199000;
      if (priceEl) priceEl.textContent = formatRp(total);
      if (heroPriceEl && DATA.PRICES[pkg]) {
        heroPriceEl.textContent = formatRp(DATA.PRICES[pkg]["60"]);
      }
      if (dateDisplay) {
        dateDisplay.textContent = formatShortDate(date, t.locale);
      }

      if (heroWindowEl) {
        heroWindowEl.textContent =
          lang === "en"
            ? isToday
              ? "Today's slots (WIB)"
              : isTomorrow
                ? "Tomorrow's slots (WIB)"
                : "Start time (WIB)"
            : isToday
              ? "Jam mulai hari ini (WIB)"
              : isTomorrow
                ? "Jam mulai besok (WIB)"
                : "Jam mulai (WIB)";
      }

      heroPkgBtns.forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.heroPkg === pkg)),
      );
      const hasTodaySlot = QUICK_HOURS.some((h) => h > nowInfo.frac);
      if (heroTodayClosed) {
        heroTodayClosed.hidden = hasTodaySlot;
      }
      heroDayBtns.forEach((b) => {
        const key = b.dataset.heroDay;
        const pressed = key === "today" ? isToday : isTomorrow;
        b.setAttribute("aria-pressed", String(pressed));
        if (key === "today") {
          b.hidden = !hasTodaySlot;
          b.disabled = !hasTodaySlot;
          b.setAttribute("aria-disabled", String(!hasTodaySlot));
        }
      });
      heroTimeBtns.forEach((b) => {
        const slotKey = b.dataset.heroTime || "10:00";
        const slotH = parseInt(slotKey.split(":")[0], 10);
        const passed = isToday && slotH <= nowInfo.frac;
        const pastBadge = heroTimePastMap.get(slotKey);
        const pastTitle =
          lang === "en"
            ? "Passed for today, switch to Tomorrow above"
            : "Sudah lewat hari ini, pilih Besok di atas";
        b.classList.toggle("is-past", passed);
        b.hidden = passed;
        b.disabled = passed;
        b.setAttribute("aria-disabled", String(passed));
        b.setAttribute("aria-pressed", String(!passed && slotKey === time));
        if (pastBadge) {
          pastBadge.hidden = !passed;
          if (passed) pastBadge.title = pastTitle;
          else pastBadge.removeAttribute("title");
        }
      });

      // Position booking pin along the live Malang meridian track and sync slot readout
      const selH = parseInt((time || "10:00").split(":")[0], 10);
      const bookProg = Math.max(
        0,
        Math.min(1, (selH - DATA.HOURS.open) / (DATA.HOURS.close - DATA.HOURS.open)),
      );
      document.querySelectorAll("[data-meridian-booking]").forEach((el) => {
        const parentW = el.parentElement?.clientWidth || 210;
        el.style.transform = `translate3d(${Math.round(bookProg * (parentW - 5))}px, 0, 0)`;
      });
      const homePhase = root.querySelector(".hero [data-meridian-phase]");
      if (homePhase) {
        homePhase.dataset.slotSynced = "true";
        const base =
          lang === "en"
            ? nowInfo.isOpen
              ? "Open until 21:00"
              : "Opens 09:00 WIB"
            : nowInfo.isOpen
              ? "Buka hingga 21.00"
              : "Buka pukul 09.00 WIB";
        const slotCue =
          lang === "en"
            ? `Selected ${isToday ? "today" : isTomorrow ? "tomorrow" : formatShortDate(date, t.locale)} ${time} WIB`
            : `Pilihan ${isToday ? "hari ini" : isTomorrow ? "besok" : formatShortDate(date, t.locale)} ${time} WIB`;
        homePhase.textContent = `${base} · ${slotCue}`;
      }

      if (summary) {
        summary.textContent = "";
        const rows = [
          [t.labels.pkg, DATA.PACKAGE_NAMES[pkg]],
          [t.labels.dur, t.duration[duration]],
          [t.labels.method, t.method[method]],
          [t.labels.therapist, therapist],
          [
            t.labels.schedule,
            [formatDate(date, t.locale), `${time} WIB`].filter(Boolean).join(" · "),
          ],
        ];
        for (const [k, v] of rows) {
          const row = document.createElement("div");
          row.className = "slip__row";
          const dt = document.createElement("dt");
          dt.textContent = k;
          const dd = document.createElement("dd");
          dd.textContent = v;
          row.append(dt, dd);
          summary.append(row);
        }
      }

      if (link) {
        const lines = [
          t.greeting,
          "",
          `${t.labels.pkg}: ${DATA.PACKAGE_NAMES[pkg]}`,
          `${t.labels.dur}: ${t.duration[duration]}`,
          `${t.labels.method}: ${t.method[method]}`,
          `${t.labels.therapist}: ${therapist}`,
        ];
        if (date) lines.push(`${t.labels.date}: ${formatDate(date, t.locale)}`);
        if (time) lines.push(`${t.labels.time}: ${time} WIB`);
        if (name) lines.push(`${t.labels.name}: ${name}`);
        lines.push("", t.closing);
        link.href = `https://wa.me/${DATA.WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      }
    }

    const onHeroClick = (e) => {
      const pkgBtn = e.target.closest("[data-hero-pkg]");
      if (pkgBtn) {
        const r = resRoot.querySelector(
          `input[name="package"][value="${CSS.escape(pkgBtn.dataset.heroPkg)}"]`,
        );
        if (r) {
          r.checked = true;
          update();
        }
        return;
      }
      const dayBtn = e.target.closest("[data-hero-day]");
      if (dayBtn && !dayBtn.disabled && dateInput) {
        const nowInfo = getMalangTime();
        const key = dayBtn.dataset.heroDay;
        if (key === "tomorrow") {
          dateInput.value = nowInfo.tomorrowIso;
          if (timeSelect) timeSelect.value = "10:00";
        } else if (key === "today") {
          const nextH = QUICK_HOURS.find((h) => h > nowInfo.frac);
          if (nextH) {
            dateInput.value = nowInfo.todayIso;
            if (timeSelect) timeSelect.value = `${pad(nextH)}:00`;
          }
        }
        update();
        return;
      }
      const timeBtn = e.target.closest("[data-hero-time]");
      if (timeBtn && !timeBtn.disabled && timeSelect) {
        const opt = Array.from(timeSelect.options).find(
          (o) => o.value === timeBtn.dataset.heroTime,
        );
        if (opt) {
          timeSelect.value = opt.value;
          update();
        }
      }
    };

    const onSelectPkgCard = (e) => {
      const trigger = e.target.closest("[data-select-package]");
      if (!trigger) return;
      e.preventDefault();
      const val = trigger.dataset.selectPackage;
      const r = resRoot.querySelector(`input[name="package"][value="${CSS.escape(val)}"]`);
      if (r) {
        r.checked = true;
        update();
      }
      scrollToHash("#reservasi");
    };

    resRoot.addEventListener("input", update);
    resRoot.addEventListener("change", update);
    heroCounter?.addEventListener("click", onHeroClick);
    root.addEventListener("click", onSelectPkgCard);
    document.addEventListener("shinjoy:langchange", update);
    update();

    return () => {
      resRoot.removeEventListener("input", update);
      resRoot.removeEventListener("change", update);
      heroCounter?.removeEventListener("click", onHeroClick);
      root.removeEventListener("click", onSelectPkgCard);
      document.removeEventListener("shinjoy:langchange", update);
    };
  }

  /* 6C. Services Interactive Session Rhythm & Duration Finder */
  function initRateSwitcher(root) {
    const finder = root.querySelector("[data-session-finder]");
    if (!finder) return () => {};

    const tabs = Array.from(finder.querySelectorAll("[data-dur-tab]"));
    const taglineEl = finder.querySelector("[data-finder-tagline]");
    const phasesEl = finder.querySelector("[data-finder-phases]");
    const nezukoEl = finder.querySelector("[data-finder-nezuko]");
    const vipEl = finder.querySelector("[data-finder-vip]");
    const ctaEl = finder.querySelector("[data-finder-cta]");
    let activeDur = "90";

    const fmt = (v) => `Rp${v.toLocaleString("id-ID")}`;

    function render(dur) {
      activeDur = dur;
      const lang = window.ShinJoyI18n?.getLang() || "id";
      const guide = DATA.DURATION_GUIDES?.[lang]?.[dur] || DATA.DURATION_GUIDES?.id?.[dur];
      if (!guide) return;

      tabs.forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.durTab === dur)),
      );
      if (taglineEl) taglineEl.textContent = guide.tagline;
      if (phasesEl) {
        phasesEl.textContent = "";
        for (const [win, desc] of guide.phases) {
          const row = document.createElement("div");
          row.className = "rate-card__row rate-card__row--phase";
          const dt = document.createElement("dt");
          dt.textContent = win;
          const dd = document.createElement("dd");
          dd.textContent = desc;
          row.append(dt, dd);
          phasesEl.append(row);
        }
      }
      if (nezukoEl) nezukoEl.textContent = fmt(DATA.PRICES.nezuko[dur]);
      if (vipEl) vipEl.textContent = fmt(DATA.PRICES["nezuko-vip"][dur]);
      if (ctaEl) ctaEl.href = `./?duration=${encodeURIComponent(dur)}#reservasi`;
    }

    const onClick = (e) => {
      const btn = e.target.closest("[data-dur-tab]");
      if (!btn) return;
      render(btn.dataset.durTab);
    };
    const onLang = () => render(activeDur);

    finder.addEventListener("click", onClick);
    document.addEventListener("shinjoy:langchange", onLang);
    render(activeDur);

    return () => {
      finder.removeEventListener("click", onClick);
      document.removeEventListener("shinjoy:langchange", onLang);
    };
  }

  /* 6D. About Non-Overlapping Sticky Portrait Dossier Stage */
  function initRosterStage(root) {
    const list = root.querySelector("[data-roster-index]");
    const stage = root.querySelector("[data-roster-stage]");
    if (!list || !stage) return () => {};

    const img = stage.querySelector("[data-stage-img]");
    const folio = stage.querySelector("[data-stage-folio]");
    const initialEl = stage.querySelector("[data-stage-initial]");
    const nameEl = stage.querySelector("[data-stage-name]");
    const numEl = stage.querySelector("[data-stage-num]");
    const specEl = stage.querySelector("[data-stage-spec]");
    const ctaEl = stage.querySelector("[data-stage-cta]");
    const rows = Array.from(list.querySelectorAll("a[data-name]"));

    let activeRow = rows[0] || null;

    function updateStage(row, animate = true) {
      if (!row) return;
      activeRow = row;
      rows.forEach((r) => {
        if (r === row) r.setAttribute("data-active", "true");
        else r.removeAttribute("data-active");
      });

      const name = row.dataset.name || "Lissa";
      const src = row.dataset.preview || "";
      const num = row.querySelector(".roster-row__num")?.textContent?.trim() || "01";
      const spec = row.querySelector(".roster-row__spec")?.textContent?.trim() || "";

      if (nameEl) nameEl.textContent = name;
      if (numEl) numEl.textContent = `${num} / 14`;
      if (specEl) specEl.textContent = spec;
      if (ctaEl) ctaEl.href = `./?therapist=${encodeURIComponent(name)}#reservasi`;

      if (src && img && folio) {
        if (img.getAttribute("src") !== src) {
          img.src = src;
          img.alt = `Potret studio ${name}, terapis Shin Joy Spa`;
          if (animate && !prefersReducedMotion()) {
            gsap.fromTo(
              img,
              { scale: 1.06, opacity: 0.45 },
              { scale: 1, opacity: 1, duration: 0.48, ease: ease.out, overwrite: true },
            );
          }
        }
        img.hidden = false;
        folio.hidden = true;
      } else if (img && folio) {
        img.hidden = true;
        folio.hidden = false;
        if (initialEl) initialEl.textContent = name.slice(0, 2).toUpperCase();
        if (animate && !prefersReducedMotion()) {
          gsap.fromTo(
            folio,
            { opacity: 0.5 },
            { opacity: 1, duration: 0.35, ease: ease.out, overwrite: true },
          );
        }
      }
    }

    const onEnter = (e) => updateStage(e.currentTarget, true);
    const onLang = () => updateStage(activeRow, false);

    rows.forEach((a) => {
      a.addEventListener("pointerenter", onEnter);
      a.addEventListener("focus", onEnter);
    });
    document.addEventListener("shinjoy:langchange", onLang);
    updateStage(rows[0], false);

    // Warm mobile roster thumbnails cleanly after hero LCP paints so scrolling never hits blank tiles
    let warmTimer = null;
    if (window.matchMedia("(max-width: 980px)").matches) {
      const warmThumbs = () => {
        list.querySelectorAll(".roster-row__thumb[loading='lazy']").forEach((thumb) => {
          try {
            thumb.fetchPriority = "low";
          } catch {}
          thumb.loading = "eager";
        });
      };
      warmTimer = window.setTimeout(() => {
        waitForHeroImage(root, 1200).finally(warmThumbs);
      }, 280);
    }

    return () => {
      if (warmTimer) window.clearTimeout(warmTimer);
      rows.forEach((a) => {
        a.removeEventListener("pointerenter", onEnter);
        a.removeEventListener("focus", onEnter);
      });
      document.removeEventListener("shinjoy:langchange", onLang);
    };
  }

  /* 6E. FAQ Expand / Collapse All */
  function initFaq(root) {
    const scope = root.querySelector("[data-faq-root]");
    const btn = root.querySelector("[data-faq-toggle-all]");
    const labelEl = btn?.querySelector("[data-faq-toggle-label]") || btn;
    if (!scope || !btn) return () => {};

    const syncLabel = () => {
      const items = Array.from(scope.querySelectorAll("details"));
      const allOpen = items.length > 0 && items.every((d) => d.open);
      btn.setAttribute("aria-expanded", String(allOpen));
      const lang = window.ShinJoyI18n?.getLang() || "id";
      labelEl.textContent = allOpen
        ? lang === "en"
          ? "Collapse all"
          : "Tutup semua"
        : lang === "en"
          ? "Expand all"
          : "Buka semua";
    };

    const onClick = () => {
      const items = Array.from(scope.querySelectorAll("details"));
      const expand = btn.getAttribute("aria-expanded") !== "true";
      items.forEach((d) => {
        d.open = expand;
      });
      syncLabel();
    };

    const onToggle = (e) => {
      if (e.target instanceof HTMLDetailsElement) syncLabel();
    };

    btn.addEventListener("click", onClick);
    scope.addEventListener("toggle", onToggle, true);
    document.addEventListener("shinjoy:langchange", syncLabel);
    syncLabel();

    return () => {
      btn.removeEventListener("click", onClick);
      scope.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("shinjoy:langchange", syncLabel);
    };
  }

  /* 6F. Contact WhatsApp Quick Composer with Aligned Topic Copy */
  function initContactComposer(root) {
    const form = root.querySelector("[data-contact-form]");
    if (!form) return () => {};

    const topicSel = form.querySelector("#contact-topic");
    const nameIn = form.querySelector("#contact-name");
    const msgIn = form.querySelector("#contact-message");
    const previewEl = root.querySelector("[data-contact-preview]");
    const waLink = root.querySelector("[data-contact-wa]");

    const TOPICS = {
      id: {
        availability: "Cek ketersediaan ruang",
        package: "Tanya paket Nezuko & Nezuko VIP",
        directions: "Tanya rute & parkir Jl. Terusan Batu Bara No. 12",
        other: "Pertanyaan umum",
      },
      en: {
        availability: "Check room availability",
        package: "Ask about Nezuko & Nezuko VIP",
        directions: "Directions & parking for Jl. Terusan Batu Bara No. 12",
        other: "General question",
      },
    };

    function update() {
      const lang = window.ShinJoyI18n?.getLang() || "id";
      const key = topicSel?.value || "availability";
      const topic = TOPICS[lang]?.[key] || TOPICS.id[key];
      const name = nameIn?.value.trim() || "";
      const body = msgIn?.value.trim() || "";

      const lines =
        lang === "en"
          ? ["Hello Shin Joy Spa,", "", `Topic: ${topic}`]
          : ["Halo Shin Joy Spa,", "", `Topik: ${topic}`];
      if (name) lines.push(lang === "en" ? `Name: ${name}` : `Nama: ${name}`);
      if (body) lines.push("", body);
      lines.push("", lang === "en" ? "Thank you." : "Terima kasih.");

      const text = lines.join("\n");
      if (previewEl) previewEl.textContent = text;
      if (waLink) {
        waLink.href = `https://wa.me/${DATA.WA_NUMBER}?text=${encodeURIComponent(text)}`;
      }
    }

    form.addEventListener("input", update);
    form.addEventListener("change", update);
    document.addEventListener("shinjoy:langchange", update);
    update();

    return () => {
      form.removeEventListener("input", update);
      form.removeEventListener("change", update);
      document.removeEventListener("shinjoy:langchange", update);
    };
  }

  /* --------------------------------------------------------------------------
     7. Accessible Full-Screen Mobile Menu Overlay (Focus Trap + Escape)
     -------------------------------------------------------------------------- */
  function initMobileMenu() {
    const toggleBtn = document.querySelector("[data-menu-toggle]");
    const overlay = document.getElementById("mobile-menu");
    const closeBtn = overlay?.querySelector("[data-menu-close]");
    if (!toggleBtn || !overlay || !closeBtn) return;

    const getFocusable = () =>
      Array.from(
        overlay.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      );

    function openMenu() {
      overlay.hidden = false;
      toggleBtn.setAttribute("aria-expanded", "true");
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(
          overlay,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.56, ease: ease.inOut },
        );
        gsap.fromTo(
          overlay.querySelectorAll(".mobile-menu__link"),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, delay: 0.14, ease: ease.out },
        );
      }
      closeBtn.focus();
    }

    function closeMenu(restoreFocus = true) {
      if (overlay.hidden) return;
      toggleBtn.setAttribute("aria-expanded", "false");
      startScroll();
      const finish = () => {
        overlay.hidden = true;
        if (restoreFocus) toggleBtn.focus();
      };
      if (prefersReducedMotion()) {
        finish();
      } else {
        gsap.to(overlay, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.42,
          ease: ease.inOut,
          onComplete: finish,
        });
      }
    }

    toggleBtn.addEventListener("click", () => {
      if (overlay.hidden) openMenu();
      else closeMenu(true);
    });
    closeBtn.addEventListener("click", () => closeMenu(true));

    overlay.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      if (e.key !== "Tab") return;
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    overlay.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMenu(false);
    });

    window.__closeMobileMenu = () => closeMenu(false);
  }

  /* --------------------------------------------------------------------------
     8. Page Mount / Teardown
     -------------------------------------------------------------------------- */
  function cleanupPage() {
    pageCleanups.splice(0).forEach((fn) => {
      try {
        fn();
      } catch {}
    });
    pageCtx?.revert();
    pageCtx = null;
  }

  function mountPage(isRouteSwap = false) {
    syncFlags();
    const main = document.getElementById("main-content") || document;
    document.getElementById("cursor")?.classList.remove("is-active");

    let intro = null;
    pageCtx = gsap.context(() => {
      intro = initReveals(main, isRouteSwap);
      pageCleanups.push(initButtonFills(document));
      pageCleanups.push(initTherapistFilmstrip(main));
      pageCleanups.push(initReservation(main));
      pageCleanups.push(initRateSwitcher(main));
      pageCleanups.push(initRosterStage(main));
      pageCleanups.push(initFaq(main));
      pageCleanups.push(initContactComposer(main));
    });

    syncMeridianText();
    requestAnimationFrame(() => ScrollTrigger?.refresh());
    return intro;
  }

  /* --------------------------------------------------------------------------
     9. Continuous Linen Room-Curtain PJAX Transitions (404-safe!)
     -------------------------------------------------------------------------- */
  const ROOM_LABELS = {
    index: { id: "Beranda", en: "Sanctuary" },
    "services.html": { id: "Layanan & harga", en: "Services & prices" },
    "about.html": { id: "Tentang & terapis", en: "About & therapists" },
    "faq.html": { id: "Pertanyaan umum", en: "FAQ" },
    "contact.html": { id: "Kontak & lokasi", en: "Contact & hours" },
  };

  function pageKey(pathname) {
    const seg = (pathname || "/").split("/").filter(Boolean).pop() || "";
    if (!seg || seg === "index.html" || !seg.includes(".")) return "index";
    return seg.toLowerCase();
  }

  let isNavigating = false;
  const routeSnapshots = new Map();

  function captureSnapshot(pathname) {
    const main = document.querySelector("main#main-content");
    if (!main) return;
    routeSnapshots.set(pathname, {
      mainHtml: main.outerHTML,
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
      titleKey: document.documentElement.dataset.pageTitleKey || "",
      descKey: document.documentElement.dataset.pageDescKey || "",
      bodyClass: document.body.className,
    });
  }

  function applySnapshot(snap, url, { push = false } = {}) {
    const currentMain = document.querySelector("main#main-content");
    const tpl = document.createElement("template");
    tpl.innerHTML = snap.mainHtml.trim();
    const nextMain = tpl.content.firstElementChild;
    if (!currentMain || !nextMain) return false;

    cleanupPage();
    document.title = snap.title;
    const curDesc = document.querySelector('meta[name="description"]');
    if (snap.desc && curDesc) curDesc.setAttribute("content", snap.desc);
    document.documentElement.dataset.pageTitleKey = snap.titleKey;
    document.documentElement.dataset.pageDescKey = snap.descKey;
    document.body.className = snap.bodyClass;

    currentMain.replaceWith(nextMain);

    if (push) {
      window.history.pushState(
        { pjax: true, is404: document.body.classList.contains("page-404") },
        "",
        url.pathname + url.search + url.hash,
      );
    }

    updateHeaderCurrent(url.pathname);
    window.ShinJoyI18n?.applyCurrent();
    resetScroll();
    return true;
  }

  function updateHeaderCurrent(pathname) {
    const norm = pageKey(pathname);
    document.querySelectorAll(".site-nav__link, .mobile-menu__link").forEach((a) => {
      const hrefPath = new URL(a.href, window.location.href).pathname;
      const normHref = pageKey(hrefPath);
      if (normHref === norm && !a.hash) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  function playLeave(pathname) {
    const curtain = document.getElementById("curtain");
    const panel = curtain?.querySelector(".curtain__panel");
    const roomEl = curtain?.querySelector("[data-curtain-room]");
    const metaEl = curtain?.querySelector("[data-curtain-meta]");
    if (!curtain || !panel) return Promise.resolve();

    const lang = window.ShinJoyI18n?.getLang() || "id";
    const norm = pageKey(pathname);
    const room = ROOM_LABELS[norm]?.[lang] || "Shin Joy Spa";
    if (roomEl) roomEl.textContent = room;
    if (metaEl) metaEl.textContent = `Malang · ${getMalangTime().clock}`;

    curtain.hidden = false;

    if (prefersReducedMotion()) {
      return gsap
        .timeline()
        .fromTo(panel, { opacity: 0, yPercent: 0 }, { opacity: 1, duration: 0.14 })
        .then(() => {});
    }

    return gsap
      .timeline()
      .fromTo(
        panel,
        { yPercent: 100, opacity: 1 },
        { yPercent: 0, duration: 0.42, ease: ease.inOut },
      )
      .then(() => {});
  }

  function waitForHeroImage(root, timeoutMs = 700) {
    const img = root?.querySelector(
      '.hero__img, .about-hero__banner img, .contact-hero__frame img, img[fetchpriority="high"]',
    );
    if (!img) return Promise.resolve();
    const decodeImg = () =>
      typeof img.decode === "function" ? img.decode().catch(() => {}) : Promise.resolve();
    const settled =
      img.complete && img.naturalWidth > 0
        ? decodeImg()
        : new Promise((resolve) => {
            const done = () => decodeImg().finally(resolve);
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", resolve, { once: true });
          });
    return Promise.race([settled, new Promise((resolve) => window.setTimeout(resolve, timeoutMs))]);
  }

  function playEnter() {
    const curtain = document.getElementById("curtain");
    const panel = curtain?.querySelector(".curtain__panel");
    const roomEl = curtain?.querySelector("[data-curtain-room]");
    const metaEl = curtain?.querySelector("[data-curtain-meta]");
    if (!curtain || !panel) return Promise.resolve();

    const done = () => {
      curtain.hidden = true;
      if (roomEl) roomEl.textContent = "";
      if (metaEl) metaEl.textContent = "";
    };

    if (prefersReducedMotion()) {
      return gsap
        .timeline()
        .to(panel, { opacity: 0, duration: 0.14 })
        .add(done)
        .then(() => {});
    }

    return gsap
      .timeline()
      .to(panel, { yPercent: -100, duration: 0.56, ease: ease.inOut })
      .add(done)
      .then(() => {});
  }

  async function navigateTo(url, { push = true, transition = true } = {}) {
    if (isNavigating) return;
    isNavigating = true;
    window.__closeMobileMenu?.();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    stopScroll();

    try {
      const fetchPromise = fetch(url.href, { headers: { "X-Requested-With": "pjax" } }).then(
        async (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.text();
        },
      );

      const leavePromise = transition ? playLeave(url.pathname) : Promise.resolve();
      const [html] = await Promise.all([fetchPromise, leavePromise]);

      const parsed = new DOMParser().parseFromString(html, "text/html");
      const nextMain = parsed.querySelector("main#main-content");
      const currentMain = document.querySelector("main#main-content");
      if (!nextMain || !currentMain) {
        window.location.href = url.href;
        return;
      }

      cleanupPage();

      document.title = parsed.title;
      const nextDesc = parsed.querySelector('meta[name="description"]')?.getAttribute("content");
      const curDesc = document.querySelector('meta[name="description"]');
      if (nextDesc && curDesc) curDesc.setAttribute("content", nextDesc);
      document.documentElement.dataset.pageTitleKey =
        parsed.documentElement.dataset.pageTitleKey || "";
      document.documentElement.dataset.pageDescKey =
        parsed.documentElement.dataset.pageDescKey || "";
      document.body.className = parsed.body.className;

      currentMain.replaceWith(document.importNode(nextMain, true));

      if (push) {
        window.history.pushState(
          { pjax: true, is404: false },
          "",
          url.pathname + url.search + url.hash,
        );
      }

      updateHeaderCurrent(url.pathname);
      window.ShinJoyI18n?.applyCurrent();
      resetScroll();

      const intro = mountPage(false);
      intro?.play();
      if (transition) {
        await waitForHeroImage(document.getElementById("main-content"), 700);
        await playEnter();
      }
      startScroll();

      if (url.hash) {
        setTimeout(() => scrollToHash(url.hash), 60);
      }
    } catch {
      window.location.href = url.href;
    } finally {
      isNavigating = false;
    }
  }

  function initRouter() {
    captureSnapshot(window.location.pathname);
    window.history.replaceState(
      { pjax: true, is404: document.body.classList.contains("page-404") },
      "",
      window.location.href,
    );

    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      const a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      if (a.hasAttribute("data-pick-therapist") || a.hasAttribute("data-select-package")) return;

      const rawHref = a.getAttribute("href") || "";
      if (rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;

      let url;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      const curNorm = pageKey(window.location.pathname);
      const tgtNorm = pageKey(url.pathname);
      if (curNorm === tgtNorm && url.search === window.location.search) {
        if (url.hash) {
          e.preventDefault();
          scrollToHash(url.hash);
        }
        return;
      }

      if (/\.(?!html?$)[a-z0-9]{2,5}$/i.test(url.pathname)) return;

      e.preventDefault();
      navigateTo(url, { push: true, transition: true });
    });

    window.addEventListener("popstate", (e) => {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      const cached = routeSnapshots.get(window.location.pathname);
      if (e.state?.is404 && cached) {
        if (applySnapshot(cached, new URL(window.location.href), { push: false })) {
          const intro = mountPage(false);
          intro?.play();
          startScroll();
          return;
        }
      }
      navigateTo(new URL(window.location.href), { push: false, transition: false });
    });

    window.addEventListener("pageshow", () => {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    });
  }

  /* --------------------------------------------------------------------------
     10. Boot
     -------------------------------------------------------------------------- */
  function boot() {
    syncFlags();
    initScroll();
    initCursor();
    initMobileMenu();
    initRouter();
    startMeridianIdle();
    document.addEventListener("shinjoy:langchange", syncMeridianText);

    const intro = mountPage(false);
    intro?.play();

    if (window.location.hash) {
      setTimeout(() => scrollToHash(window.location.hash), 220);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
