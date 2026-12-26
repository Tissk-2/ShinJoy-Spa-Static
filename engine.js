/* Shin Joy Spa - Unified Single-Clock Motion Engine & PJAX Linen Curtain Router
   Runs on ONE gsap.ticker clock:
   - Lenis smooth scroll (disabled under prefers-reduced-motion)
   - Static Malang WIB operating hours clock (30s interval, zero infinite animation loops)
   - Immediate-paint hero intro + below-the-fold reveals (zero LCP delay)
   - Direction-aware oil-fill CTAs ([data-fill]) & #cursor follower
   - Linen Room-Curtain PJAX transitions with 404-safe popstate handling
   - Page modules: Compact 60fps Pinned Therapist Filmstrip, Reservation Slip with
     inline date validation, Services Live Rate Switcher, About Sticky Portrait Stage,
     FAQ Accordions & Contact WhatsApp Composer with inline validation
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

  /* 1. Single-Clock Scroll (Lenis on gsap.ticker) */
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

  function scrollToHash(hash, { immediate = false } = {}) {
    if (!hash || hash === "#") return;
    const target = document.querySelector(hash);
    if (!target) return;
    const headerOffset = 84;
    const targetY = Math.max(
      0,
      Math.round(target.getBoundingClientRect().top + window.scrollY - headerOffset),
    );
    if (immediate || prefersReducedMotion()) {
      if (lenis) lenis.scrollTo(targetY, { immediate: true, force: true });
      else window.scrollTo(0, targetY);
      scrollState.y = targetY;
      scrollListeners.forEach((fn) => fn(scrollState));
      if (ScrollTrigger) {
        ScrollTrigger.refresh();
        ScrollTrigger.update();
      }
      return;
    }
    if (lenis) {
      lenis.scrollTo(target, { offset: -headerOffset, duration: 0.95 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  function settleRevealsInView(root) {
    if (!root) return;
    const vh = window.innerHeight;
    const allTriggers = ScrollTrigger ? ScrollTrigger.getAll() : [];
    root.querySelectorAll("[data-reveal]").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96) {
        for (const st of allTriggers) {
          if (st.trigger === el) st.kill(false);
        }
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: "clipPath,transform" });
        gsap.set(el, { opacity: 1 });
        const img = el.querySelector("img");
        if (img) {
          gsap.killTweensOf(img);
          gsap.set(img, { clearProps: "transform" });
        }
      }
    });
  }

  /* 2. Malang WIB Operating Hours Status (Static, 30s Text Refresh) */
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
      const isLast = frac >= 20 && frac < close;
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
        h: 11,
        m: 0,
        frac: 11,
        todayIso: "2026-12-23",
        tomorrowIso: "2026-12-24",
        clock: "11.00 WIB",
        progress: 0.25,
        isOpen: true,
        isLast: false,
      };
    }
  }

  function parseSlotFrac(slotStr) {
    const [hh, mm] = String(slotStr || "10:30")
      .split(":")
      .map((v) => parseInt(v, 10) || 0);
    return hh + mm / 60;
  }

  function syncMeridianText() {
    const info = getMalangTime();
    const lang = window.ShinJoyI18n?.getLang() || "id";
    const phaseId = info.isLast
      ? "Sesi terakhir dimulai pukul 21.00"
      : info.isOpen
        ? "Buka hari ini, 10.30 hingga 22.00"
        : "Tutup sementara, buka pukul 10.30 WIB";
    const phaseEn = info.isLast
      ? "Final session window (last start 21:00)"
      : info.isOpen
        ? "Open now, 10:30 to 22:00"
        : "Closed for today, opens 10:30 WIB";

    document.querySelectorAll("[data-meridian-clock]").forEach((el) => {
      el.textContent = info.clock;
    });
    document.querySelectorAll("[data-meridian-phase]").forEach((el) => {
      el.textContent = lang === "en" ? phaseEn : phaseId;
    });
  }

  let meridianIntervalStarted = false;
  function startMeridianClock() {
    syncMeridianText();
    if (meridianIntervalStarted) return;
    meridianIntervalStarted = true;

    window.setInterval(() => {
      if (!document.hidden) syncMeridianText();
    }, 30000);
  }

  /* 3. Duo Studio Dual-Layer Cursor (10px Accent Square + Tilted Architectural Tag) */
  let cursorReady = false;
  function initCursor() {
    if (cursorReady || isTouch() || prefersReducedMotion()) return;
    const follower = document.getElementById("cursor");
    if (!follower) return;
    cursorReady = true;

    let square = follower.querySelector(".cursor__square");
    if (!square) {
      square = document.createElement("i");
      square.className = "cursor__square";
      square.setAttribute("aria-hidden", "true");
      follower.prepend(square);
    }

    const label = follower.querySelector("[data-cursor-label]");
    const qx = gsap.quickTo(follower, "x", { duration: 0.14, ease: "power3.out" });
    const qy = gsap.quickTo(follower, "y", { duration: 0.14, ease: "power3.out" });

    let lastX = 0;
    let hasMoved = false;
    let targetTilt = 0;
    let smoothTilt = 0;
    let tagActive = false;

    const tickTilt = () => {
      if (!tagActive && Math.abs(smoothTilt) < 0.05) return;
      const r = gsap.ticker.deltaRatio();
      const k = 1 - Math.pow(0.82, r);
      smoothTilt += (targetTilt - smoothTilt) * k;
      targetTilt *= Math.pow(0.8, r);
      if (Math.abs(smoothTilt) < 0.04 && Math.abs(targetTilt) < 0.04) {
        smoothTilt = 0;
        targetTilt = 0;
      }
      follower.style.setProperty("--cursor-tilt", `${smoothTilt.toFixed(2)}deg`);
    };
    gsap.ticker.add(tickTilt);

    const QUIET_SEL =
      "header, .site-header, input, select, textarea, label.choice, summary, button, a:not(.team__link):not(.roster-row__link)";
    const DARK_SEL = ".slip, .composer__preview, .site-footer, .mobile-menu, #curtain";
    let idleTimer = 0;

    const scheduleIdleHide = () => {
      if (idleTimer) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (!tagActive) follower.classList.add("is-hidden");
      }, 1100);
    };

    const updateFromEvent = (e) => {
      if (!hasMoved) {
        hasMoved = true;
        gsap.set(follower, { x: e.clientX, y: e.clientY });
        follower.classList.add("is-ready");
      } else {
        qx(e.clientX);
        qy(e.clientY);
      }

      const vx = e.clientX - lastX;
      lastX = e.clientX;
      if (tagActive) {
        targetTilt = Math.max(-7.5, Math.min(7.5, vx * 0.24));
      }

      const el = e.target;
      const inHeader = e.clientY <= 72 || Boolean(el?.closest?.(".site-header"));
      const onDark = Boolean(el?.closest?.(DARK_SEL));
      follower.classList.toggle("is-on-dark", onDark);
      follower.classList.remove("is-hidden");

      const tagTarget = inHeader ? null : el?.closest?.(".team__link, .roster-row__link");
      let text = "";
      if (tagTarget) {
        text =
          tagTarget.dataset.cursor ||
          (window.ShinJoyI18n?.getLang() === "en" ? "Select" : "Pilih");
      }
      tagActive = Boolean(text);
      follower.classList.toggle("is-active", tagActive);
      if (label && label.textContent !== text) label.textContent = text;

      const isQuiet = !tagActive && (inHeader || Boolean(el?.closest?.(QUIET_SEL)));
      follower.classList.toggle("is-quiet", isQuiet);
      scheduleIdleHide();
    };

    scrollListeners.add(() => {
      if (!tagActive) follower.classList.add("is-hidden");
    });

    window.addEventListener("pointermove", updateFromEvent, { passive: true });
    window.addEventListener(
      "pointerdown",
      () => follower.classList.add("is-down"),
      { passive: true },
    );
    window.addEventListener(
      "pointerup",
      () => follower.classList.remove("is-down"),
      { passive: true },
    );
    document.addEventListener("pointerleave", () => {
      tagActive = false;
      targetTilt = 0;
      follower.classList.remove("is-active", "is-down", "is-quiet");
      follower.classList.add("is-hidden");
    });
  }

  /* 4. Shared Cross-Page Treatment Slip State */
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

  /* 5. Reveals (Hero paints immediately for fast LCP; below-fold reveals cleanly) */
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

      if (kind === "clip") {
        const innerImg = el.querySelector("img");
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 1 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.95,
            ease: ease.soft,
            delay,
            clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
        if (innerImg) {
          gsap.fromTo(
            innerImg,
            { scale: 1.14 },
            {
              scale: 1,
              duration: 1.05,
              ease: ease.soft,
              delay,
              clearProps: "transform",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        }
        return;
      }

      const from = kind === "fade" ? { opacity: 0 } : { y: 26, opacity: 0 };

      gsap.fromTo(el, from, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: ease.soft,
        delay,
        clearProps: "transform",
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

  /* 6. Page Modules */

  /* 6A. Pinned Editorial Team Gallery (#terapis, Duo Studio reference) */
  function initTherapistFilmstrip(root) {
    const section = root.querySelector("[data-team]");
    if (!section) return () => {};

    const runway = section.querySelector("[data-team-runway]");
    const stage = section.querySelector("[data-team-stage]");
    const spacer = section.querySelector("[data-team-spacer]");
    const labelLine = section.querySelector("[data-team-label-line]");
    const viewport = section.querySelector("[data-team-viewport]");
    const track = section.querySelector("[data-team-track]");
    const slides = Array.from(section.querySelectorAll("[data-team-slide]"));
    const parallaxes = slides.map((s) => s.querySelector("[data-team-parallax]"));
    const introPlate = section.querySelector("[data-team-intro]");
    const outroPlate = section.querySelector("[data-team-outro]");
    if (!runway || !stage || !spacer || !viewport || !track || !slides.length) return () => {};

    const total = slides.length;
    const PARALLAX_RATIO = 0.15;
    const PARALLAX_SCALE = 1.32;
    const RUNWAY_RATIO = 0.94;

    let mode = "grid";
    let revealed = false;
    let outroRevealed = false;
    let modeCleanup = () => {};
    let checkVisibleSlides = () => {};
    let photosWarmed = false;
    const revealedSlides = new Uint8Array(total);
    const medias = slides.map((s) => s.querySelector(".team__media"));
    const captions = slides.map((s) => s.querySelector(".team__caption"));

    const REVEAL_VIS_THRESHOLD = 0.36;

    const warmPhotos = () => {
      if (photosWarmed) return;
      photosWarmed = true;
      const targets = mode === "touch-rail" ? slides.slice(0, 4) : slides;
      targets.forEach((s) => {
        const img = s.querySelector(".team__photo");
        if (!img) return;
        img.loading = "eager";
        if (typeof img.decode === "function") img.decode().catch(() => {});
      });
    };

    const clearInline = () => {
      section.classList.remove("is-pinned", "is-touch-rail", "is-grid");
      stage.style.removeProperty("--team-sticky-top");
      spacer.style.height = "";
      track.style.transform = "";
      parallaxes.forEach((p) => {
        if (p) p.style.transform = "";
      });
    };

    const armSlides = () => {
      if (prefersReducedMotion() || mode === "grid") return;
      for (let i = 0; i < total; i += 1) {
        if (!revealedSlides[i]) {
          slides[i].classList.add("is-slide-armed");
        }
      }
      if (outroPlate && !outroRevealed) {
        outroPlate.classList.add("is-plate-armed");
      }
    };

    const revealOutro = (immediate = false) => {
      if (!outroPlate || outroRevealed) return;
      outroRevealed = true;
      outroPlate.classList.remove("is-plate-armed");
      if (immediate || prefersReducedMotion() || mode === "grid") {
        gsap.killTweensOf(outroPlate);
        gsap.set(outroPlate, { clearProps: "transform,opacity" });
        return;
      }
      gsap.fromTo(
        outroPlate,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", clearProps: "transform,opacity" },
      );
    };

    const revealSlide = (idx, delay = 0, immediate = false) => {
      if (idx < 0 || idx >= total || revealedSlides[idx]) return;
      revealedSlides[idx] = 1;
      const slide = slides[idx];
      const media = medias[idx];
      const caption = captions[idx];
      slide.classList.remove("is-slide-armed");
      slide.classList.add("is-slide-revealed");

      if (immediate || prefersReducedMotion() || mode === "grid") {
        if (media) {
          gsap.killTweensOf(media);
          gsap.set(media, { clearProps: "clipPath" });
        }
        if (caption) {
          gsap.killTweensOf(caption);
          gsap.set(caption, { clearProps: "transform,opacity" });
        }
        return;
      }

      if (media) {
        const fromClip = idx % 2 === 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)";
        gsap.fromTo(
          media,
          { clipPath: fromClip },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.5,
            delay,
            ease: "power3.out",
            clearProps: "clipPath",
          },
        );
      }
      if (caption) {
        gsap.fromTo(
          caption,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            delay: delay + 0.04,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
      }
    };

    const revealAllSlides = (immediate = false) => {
      for (let i = 0; i < total; i += 1) {
        revealSlide(i, immediate ? 0 : Math.min(i, 3) * 0.06, immediate);
      }
      revealOutro(immediate);
    };

    const runReveal = (immediate = false) => {
      if (revealed) return;
      revealed = true;
      section.classList.remove("is-armed");
      section.classList.add("is-revealed");

      if (immediate || prefersReducedMotion() || mode === "grid") {
        if (labelLine) gsap.set(labelLine, { clearProps: "transform" });
        if (introPlate) gsap.set(introPlate, { clearProps: "transform,opacity" });
        if (mode === "grid" || prefersReducedMotion()) {
          revealAllSlides(true);
        } else {
          checkVisibleSlides(true);
        }
        return;
      }

      if (introPlate && introPlate.offsetWidth > 0) {
        gsap.fromTo(
          introPlate,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.52, ease: "power3.out", clearProps: "transform,opacity" },
        );
      }

      checkVisibleSlides(false);
    };

    const detectMode = () => {
      const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const isZoomed = rootFontSize > 22;
      if (prefersReducedMotion() || isZoomed) return "grid";
      if (window.matchMedia("(min-width: 900px)").matches) return "pinned";
      return "touch-rail";
    };

    const isViewportInVerticalView = () => {
      const vpRect = viewport.getBoundingClientRect();
      return vpRect.top <= window.innerHeight * 0.78 && vpRect.bottom >= window.innerHeight * 0.15;
    };

    const armIfNeeded = () => {
      if (mode === "grid" || prefersReducedMotion()) {
        runReveal(true);
        revealAllSlides(true);
        return;
      }
      armSlides();
      const inVertView = isViewportInVerticalView();
      if (revealed) {
        if (inVertView) checkVisibleSlides(false);
        return;
      }
      if (inVertView) {
        runReveal(false);
      } else {
        section.classList.add("is-armed");
      }
    };

    const mountMode = (nextMode) => {
      modeCleanup();
      clearInline();
      mode = nextMode;

      if (mode === "pinned") {
        section.classList.add("is-pinned");

        let vw = window.innerWidth;
        let slideW = 348;
        let startX = 0;
        let totalTravel = 0;
        let spacerH = 0;
        let stickyTop = 184;
        let lastTx = 0;
        let slideBaseLefts = [];
        let slideBaseCenters = [];

        const labelRow = section.querySelector(".team__label-row");
        let outroBaseLeft = 0;
        let outroW = 0;

        const measure = () => {
          vw = window.innerWidth;
          slideW = slides[0].offsetWidth || 348;
          const firstItem = introPlate && introPlate.offsetWidth > 0 ? introPlate : slides[0];
          const lastItem = outroPlate && outroPlate.offsetWidth > 0 ? outroPlate : slides[total - 1];
          const firstLeft = firstItem.offsetLeft;
          const lastRight = lastItem.offsetLeft + (lastItem.offsetWidth || slideW);

          const rowRect = labelRow ? labelRow.getBoundingClientRect() : null;
          const rowStyle = labelRow ? getComputedStyle(labelRow) : null;
          const padL = rowStyle ? parseFloat(rowStyle.paddingLeft) || 0 : 0;
          const padR = rowStyle ? parseFloat(rowStyle.paddingRight) || 0 : 0;
          const fallbackPad = Math.max(20, Math.min(44, vw * 0.035));
          const edgeLeft = rowRect ? rowRect.left + padL : fallbackPad;
          const edgeRight = rowRect ? rowRect.right - padR : vw - fallbackPad;

          startX = edgeLeft - firstLeft;
          const endX = edgeRight - lastRight;
          totalTravel = Math.max(0, startX - endX);
          spacerH = Math.max(1, Math.round(totalTravel * RUNWAY_RATIO));
          spacer.style.height = `${spacerH}px`;

          const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
          const stageH = stage.offsetHeight || 534;
          stickyTop = Math.max(headerH + 20, Math.round((window.innerHeight - stageH) * 0.5));
          stage.style.setProperty("--team-sticky-top", `${stickyTop}px`);

          slideBaseLefts = slides.map((s) => s.offsetLeft);
          slideBaseCenters = slides.map((s) => s.offsetLeft + s.offsetWidth * 0.5);
          outroBaseLeft = outroPlate ? outroPlate.offsetLeft : 0;
          outroW = outroPlate ? outroPlate.offsetWidth : 0;
          lastTx = startX;
        };

        checkVisibleSlides = (immediate = false) => {
          if (!revealed) return;
          let batch = 0;
          for (let i = 0; i < total; i += 1) {
            if (revealedSlides[i]) continue;
            const left = (slideBaseLefts[i] || 0) + lastTx;
            const right = left + slideW;
            const visPx = Math.max(0, Math.min(right, vw) - Math.max(left, 0));
            const visRatio = slideW > 0 ? visPx / slideW : 0;
            if (visRatio >= REVEAL_VIS_THRESHOLD) {
              revealSlide(i, immediate ? 0 : Math.min(batch, 3) * 0.03, immediate);
              batch += 1;
            }
          }
          if (outroPlate && !outroRevealed && outroW > 0) {
            const left = outroBaseLeft + lastTx;
            const right = left + outroW;
            const visPx = Math.max(0, Math.min(right, vw) - Math.max(left, 0));
            if (visPx / outroW >= REVEAL_VIS_THRESHOLD) {
              revealOutro(immediate);
            }
          }
        };

        const update = () => {
          const rect = runway.getBoundingClientRect();
          const raw = (stickyTop - rect.top) / spacerH;
          const p = Math.max(0, Math.min(1, raw));
          const tx = startX - p * totalTravel;
          lastTx = tx;
          track.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;

          const inVertView = isViewportInVerticalView();
          if (!revealed && inVertView) {
            runReveal(false);
          } else if (revealed && inVertView) {
            checkVisibleSlides(false);
          }

          const halfVw = vw * 0.5;
          const maxDist = halfVw + slideW * 0.5;
          const maxShift = slideW * PARALLAX_RATIO;

          for (let i = 0; i < total; i += 1) {
            const pEl = parallaxes[i];
            if (!pEl) continue;
            const cx = (slideBaseCenters[i] || 0) + tx;
            const norm = Math.max(-1, Math.min(1, (halfVw - cx) / maxDist));
            const shift = norm * maxShift;
            pEl.style.transform = `translate3d(${shift.toFixed(2)}px, 0, 0) scale(${PARALLAX_SCALE})`;
          }
        };

        const onFocusIn = (e) => {
          const runwayDocTop = runway.getBoundingClientRect().top + window.scrollY;
          let targetP = null;
          const slide = e.target.closest("[data-team-slide]");
          if (slide && total > 1) {
            const idx = parseInt(slide.dataset.slideIndex || "0", 10);
            if (!Number.isNaN(idx)) {
              revealSlide(idx, 0, false);
              const desiredTx = (vw - slideW) * 0.5 - (slideBaseLefts[idx] || 0);
              targetP = totalTravel > 0 ? Math.max(0, Math.min(1, (startX - desiredTx) / totalTravel)) : 0;
            }
          } else if (e.target.closest("[data-team-outro]")) {
            revealOutro(false);
            targetP = 1;
          } else if (e.target.closest("[data-team-intro]")) {
            targetP = 0;
          }
          if (targetP === null) return;
          const targetY = Math.max(0, runwayDocTop - stickyTop + targetP * spacerH);
          if (lenis && !prefersReducedMotion()) {
            lenis.scrollTo(targetY, { duration: 0.45 });
          } else {
            window.scrollTo({ top: targetY, behavior: "auto" });
          }
        };

        measure();
        armSlides();
        if (!revealed) section.classList.add("is-armed");
        update();

        scrollListeners.add(update);
        section.addEventListener("focusin", onFocusIn);
        const onWindowResize = () => {
          measure();
          update();
        };
        window.addEventListener("resize", onWindowResize, { passive: true });

        modeCleanup = () => {
          scrollListeners.delete(update);
          section.removeEventListener("focusin", onFocusIn);
          window.removeEventListener("resize", onWindowResize);
        };
      } else if (mode === "touch-rail") {
        section.classList.add("is-touch-rail");

        checkVisibleSlides = (immediate = false) => {
          if (!revealed) return;
          const vpRect = viewport.getBoundingClientRect();
          let batch = 0;
          for (let i = 0; i < total; i += 1) {
            if (revealedSlides[i]) continue;
            const r = slides[i].getBoundingClientRect();
            const visPx = Math.max(0, Math.min(r.right, vpRect.right) - Math.max(r.left, vpRect.left));
            const visRatio = r.width > 0 ? visPx / r.width : 0;
            if (visRatio >= REVEAL_VIS_THRESHOLD) {
              revealSlide(i, immediate ? 0 : Math.min(batch, 3) * 0.03, immediate);
              batch += 1;
            }
          }
          if (outroPlate && !outroRevealed) {
            const r = outroPlate.getBoundingClientRect();
            const visPx = Math.max(0, Math.min(r.right, vpRect.right) - Math.max(r.left, vpRect.left));
            if (r.width > 0 && visPx / r.width >= REVEAL_VIS_THRESHOLD) {
              revealOutro(immediate);
            }
          }
        };

        const updateTouchParallax = () => {
          const vpRect = viewport.getBoundingClientRect();
          const halfVp = vpRect.width * 0.5;
          const centerX = vpRect.left + halfVp;
          for (let i = 0; i < total; i += 1) {
            const pEl = parallaxes[i];
            if (!pEl) continue;
            const r = slides[i].getBoundingClientRect();
            const cx = r.left + r.width * 0.5;
            const norm = Math.max(-1, Math.min(1, (centerX - cx) / (halfVp + r.width * 0.5)));
            const shift = norm * r.width * 0.1;
            pEl.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0) scale(1.22)`;
          }
          checkVisibleSlides(false);
        };

        const checkTouchReveal = () => {
          const inVertView = isViewportInVerticalView();
          if (!revealed && inVertView) {
            runReveal(false);
          } else if (revealed && inVertView) {
            checkVisibleSlides(false);
          }
        };

        armIfNeeded();
        updateTouchParallax();
        checkTouchReveal();
        viewport.addEventListener("scroll", updateTouchParallax, { passive: true });
        scrollListeners.add(checkTouchReveal);

        modeCleanup = () => {
          viewport.removeEventListener("scroll", updateTouchParallax);
          scrollListeners.delete(checkTouchReveal);
        };
      } else {
        section.classList.add("is-grid");
        checkVisibleSlides = () => revealAllSlides(true);
        runReveal(true);
        revealAllSlides(true);
        modeCleanup = () => {};
      }
    };

    mountMode(detectMode());

    const checkModeSwitch = () => {
      const next = detectMode();
      if (next !== mode) {
        mountMode(next);
        ScrollTrigger?.refresh();
      }
    };

    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(checkModeSwitch) : null;
    ro?.observe(document.documentElement);

    const warmIo =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((en) => en.isIntersecting)) {
                warmPhotos();
                warmIo.disconnect();
              }
            },
            { rootMargin: "700px 0px" },
          )
        : null;
    if (warmIo) warmIo.observe(section);
    else warmPhotos();

    const io =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  warmPhotos();
                  runReveal(false);
                  io.disconnect();
                  break;
                }
              }
            },
            { rootMargin: "0px 0px -22% 0px", threshold: 0.01 },
          )
        : null;
    if (!revealed) io?.observe(viewport);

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

    return () => {
      warmIo?.disconnect();
      io?.disconnect();
      ro?.disconnect();
      modeCleanup();
      section.removeEventListener("click", onPickClick);
      gsap.killTweensOf(medias.filter(Boolean));
      gsap.killTweensOf(captions.filter(Boolean));
      if (labelLine) gsap.killTweensOf(labelLine);
      if (introPlate) {
        gsap.killTweensOf(introPlate);
        gsap.set(introPlate, { clearProps: "transform,opacity" });
      }
      if (outroPlate) {
        gsap.killTweensOf(outroPlate);
        outroPlate.classList.remove("is-plate-armed");
        gsap.set(outroPlate, { clearProps: "transform,opacity" });
      }
      slides.forEach((s, i) => {
        s.classList.remove("is-slide-armed", "is-slide-revealed");
        if (medias[i]) gsap.set(medias[i], { clearProps: "clipPath" });
        if (captions[i]) gsap.set(captions[i], { clearProps: "transform,opacity" });
      });
      clearInline();
    };
  }

  /* 6B. Home Reservation Builder + Hero Quick Session Bar Sync */
  function initReservation(root) {
    const resRoot = root.querySelector("[data-reservation]");
    if (!resRoot) return () => {};

    const COPY = {
      id: {
        locale: "id-ID",
        anyTherapist: "Bebas (pilihan tim kami)",
        anyTherapistWa: "Bebas (pilihan tim Shin Joy)",
        duration: {
          "60": "60 menit",
          "90": "90 menit",
          "120": "120 menit",
          "60-2": "60 menit, 2 terapis",
        },
        method: { oil: "Minyak hangat", dry: "Tanpa minyak (pijat Thai)" },
        labels: {
          pkg: "Paket",
          dur: "Durasi",
          method: "Pilihan minyak",
          therapist: "Terapis",
          schedule: "Jadwal",
          date: "Tanggal",
          time: "Jam mulai",
          name: "Nama",
          est: "estimasi",
        },
        greeting: "Halo Shin Joy Spa Malang, saya ingin cek jadwal untuk reservasi:",
        closing: "Apakah slot ini masih tersedia? Terima kasih.",
      },
      en: {
        locale: "en-US",
        anyTherapist: "Any available therapist",
        anyTherapistWa: "Any available therapist",
        duration: {
          "60": "60 minutes",
          "90": "90 minutes",
          "120": "120 minutes",
          "60-2": "60 minutes, 2 therapists",
        },
        method: { oil: "Warm oil", dry: "Dry Thai (no oil)" },
        labels: {
          pkg: "Package",
          dur: "Duration",
          method: "Oil preference",
          therapist: "Therapist",
          schedule: "Schedule",
          date: "Date",
          time: "Start time",
          name: "Name",
          est: "est.",
        },
        greeting: "Hello Shin Joy Spa Malang, I'd like to check availability for a booking:",
        closing: "Is this slot available? Thank you.",
      },
    };

    const summary = resRoot.querySelector("[data-reservation-summary]");
    const priceEl = resRoot.querySelector("[data-reservation-price]");
    const link = resRoot.querySelector("[data-reservation-link]");
    const slip = resRoot.querySelector(".slip");
    const slipRefEl = slip?.querySelector(".slip__ref") || null;
    const dateInput = resRoot.querySelector("#reservation-date");
    const dateWrap = dateInput?.closest(".date-field") || null;
    const dateErrorEl = resRoot.querySelector("#reservation-date-error");
    const dateDisplay = resRoot.querySelector("[data-date-display]");
    const timeSelect = resRoot.querySelector("#reservation-time");
    const nameInput = resRoot.querySelector("#reservation-name");
    const nameWrap = nameInput?.closest("[data-name-field]") || null;
    const nameStatusEl = nameWrap?.querySelector("[data-name-status]") || null;
    const therapistSelect = resRoot.querySelector("#reservation-therapist");
    const heroCounter = root.querySelector("[data-hero-counter]");

    const motionOk = !prefersReducedMotion();
    const choiceGroups = Array.from(resRoot.querySelectorAll(".reservation__choices"));
    const therapistList = DATA.THERAPISTS || [];
    const therapistPhotos = new Map(therapistList.map((th) => [th.name, th.thumb || th.photo]));
    const rowMap = new Map();
    const stampTimers = new Map();
    const slipOffs = [];
    const entryTriggers = [];
    const clearGhosts = [];
    let hasBooted = false;
    let lastLang = window.ShinJoyI18n?.getLang() || "id";
    let lastTotal = null;
    let lastDateText = "";
    let priceTween = null;
    let sweepEl = null;
    let activePicker = null;

    if (motionOk) {
      for (const group of choiceGroups) {
        let slider = group.querySelector(".choice-slider");
        if (!slider) {
          slider = document.createElement("span");
          slider.className = "choice-slider";
          slider.setAttribute("aria-hidden", "true");
          group.prepend(slider);
        }
        group.classList.add("has-slider");

        if (!isTouch()) {
          let ghost = group.querySelector(".choice-ghost");
          if (!ghost) {
            ghost = document.createElement("span");
            ghost.className = "choice-ghost";
            ghost.setAttribute("aria-hidden", "true");
            group.prepend(ghost);
          }
          group.classList.add("has-ghost");

          let hoveredChoice = null;
          const hideGhost = () => {
            if (hoveredChoice) {
              hoveredChoice.classList.remove("is-hovered");
              hoveredChoice = null;
            }
            ghost.classList.remove("is-shown");
          };
          clearGhosts.push(hideGhost);

          const onGroupOver = (e) => {
            const choice = e.target.closest(".choice");
            if (!choice || !group.contains(choice)) return;
            const input = choice.querySelector("input");
            const box = input?.nextElementSibling;
            if (!input || !box || input.checked) {
              hideGhost();
              return;
            }
            if (hoveredChoice && hoveredChoice !== choice) {
              hoveredChoice.classList.remove("is-hovered");
            }
            hoveredChoice = choice;
            choice.classList.add("is-hovered");
            const x = choice.offsetLeft;
            const y = choice.offsetTop;
            const width = box.offsetWidth;
            const height = box.offsetHeight;
            if (!width || !height) return;
            if (!ghost.classList.contains("is-shown")) {
              gsap.set(ghost, { x, y, width, height });
              ghost.classList.add("is-shown");
            } else {
              gsap.to(ghost, {
                x,
                y,
                width,
                height,
                duration: 0.28,
                ease: ease.soft,
                overwrite: "auto",
              });
            }
          };

          group.addEventListener("pointerover", onGroupOver);
          group.addEventListener("pointerleave", hideGhost);
          slipOffs.push(() => {
            gsap.killTweensOf(ghost);
            hideGhost();
            group.removeEventListener("pointerover", onGroupOver);
            group.removeEventListener("pointerleave", hideGhost);
          });
        }
      }

      if (slip) {
        sweepEl = slip.querySelector(".slip__sweep");
        if (!sweepEl) {
          sweepEl = document.createElement("span");
          sweepEl.className = "slip__sweep";
          sweepEl.setAttribute("aria-hidden", "true");
          slip.prepend(sweepEl);
        }

        if (!isTouch()) {
          let sheenEl = slip.querySelector(".slip__sheen");
          if (!sheenEl) {
            sheenEl = document.createElement("span");
            sheenEl.className = "slip__sheen";
            sheenEl.setAttribute("aria-hidden", "true");
            slip.prepend(sheenEl);
          }
          const sheen = { x: 50, y: 24 };
          const paintSheen = () => {
            slip.style.setProperty("--slip-mx", `${sheen.x.toFixed(1)}px`);
            slip.style.setProperty("--slip-my", `${sheen.y.toFixed(1)}px`);
          };
          const onSlipEnter = (e) => {
            const rect = slip.getBoundingClientRect();
            sheen.x = e.clientX - rect.left;
            sheen.y = e.clientY - rect.top;
            paintSheen();
            slip.classList.add("is-lit");
          };
          const onSlipMove = (e) => {
            const rect = slip.getBoundingClientRect();
            gsap.to(sheen, {
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
              duration: 0.28,
              ease: "power3.out",
              overwrite: true,
              onUpdate: paintSheen,
            });
          };
          const onSlipLeave = () => {
            slip.classList.remove("is-lit");
          };
          slip.addEventListener("pointerenter", onSlipEnter);
          slip.addEventListener("pointermove", onSlipMove);
          slip.addEventListener("pointerleave", onSlipLeave);
          slipOffs.push(() => {
            gsap.killTweensOf(sheen);
            slip.classList.remove("is-lit");
            slip.removeEventListener("pointerenter", onSlipEnter);
            slip.removeEventListener("pointermove", onSlipMove);
            slip.removeEventListener("pointerleave", onSlipLeave);
          });
        }
      }

      if (ScrollTrigger) {
        const entryItems = Array.from(
          resRoot.querySelectorAll(".reservation__group, .reservation__inputs"),
        );
        const alreadyVisible = resRoot.getBoundingClientRect().top <= window.innerHeight * 0.92;
        if (!alreadyVisible) {
          if (entryItems.length) gsap.set(entryItems, { y: 20, opacity: 0 });
          if (slip) gsap.set(slip, { clipPath: "inset(14% 0% 0% 0%)", y: 18 });
          let played = false;
          const playEntry = () => {
            if (played) return;
            played = true;
            if (entryItems.length) {
              gsap.to(entryItems, {
                y: 0,
                opacity: 1,
                duration: 0.65,
                stagger: 0.055,
                ease: ease.out,
                clearProps: "transform,opacity",
              });
            }
            if (slip) {
              gsap.to(slip, {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                duration: 0.85,
                ease: ease.out,
                clearProps: "clipPath,transform",
              });
            }
          };
          entryTriggers.push(
            ScrollTrigger.create({
              trigger: resRoot,
              start: "top 88%",
              once: true,
              onEnter: playEntry,
              onEnterBack: playEntry,
            }),
          );
        }
      }
    }

    function syncSliders(animate) {
      if (!motionOk) return;
      for (const hide of clearGhosts) hide();
      for (const group of choiceGroups) {
        const slider = group.querySelector(".choice-slider");
        const activeInput = group.querySelector("input:checked");
        const activeChoice = activeInput?.closest(".choice");
        const activeSpan = activeInput?.nextElementSibling;
        if (!slider || !activeChoice || !activeSpan) continue;
        const x = activeChoice.offsetLeft;
        const y = activeChoice.offsetTop;
        const width = activeSpan.offsetWidth;
        const height = activeSpan.offsetHeight;
        if (!width || !height) continue;
        if (animate && slider.dataset.ready === "1") {
          gsap.to(slider, {
            x,
            y,
            width,
            height,
            duration: 0.44,
            ease: ease.out,
            overwrite: "auto",
          });
        } else {
          gsap.set(slider, { x, y, width, height });
          slider.dataset.ready = "1";
        }
      }
    }

    function createPicker({ kind, selectEl, labelId, listId }) {
      const wrap = selectEl?.closest(".select-wrap");
      const field = selectEl?.closest(".field");
      if (!selectEl || !wrap || !field) return null;

      wrap.classList.add("is-enhanced");
      selectEl.tabIndex = -1;
      selectEl.setAttribute("aria-hidden", "true");

      const valId = `${listId}-val`;
      const picker = document.createElement("div");
      picker.className = `picker picker--${kind}`;

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "picker__trigger";
      trigger.setAttribute("role", "combobox");
      trigger.setAttribute("aria-haspopup", "listbox");
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-controls", listId);
      trigger.setAttribute("aria-labelledby", `${labelId} ${valId}`);

      let triggerThumb = null;
      if (kind === "therapist") {
        triggerThumb = document.createElement("img");
        triggerThumb.className = "picker__thumb";
        triggerThumb.alt = "";
        triggerThumb.width = 26;
        triggerThumb.height = 32;
        triggerThumb.decoding = "async";
        triggerThumb.hidden = true;
        trigger.append(triggerThumb);
      }

      const valMask = document.createElement("span");
      valMask.className = "picker__value-mask";
      const valSpan = document.createElement("span");
      valSpan.id = valId;
      valSpan.className = "picker__value";
      valMask.append(valSpan);

      const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      chevron.setAttribute("class", "picker__chevron");
      chevron.setAttribute("viewBox", "0 0 14 14");
      chevron.setAttribute("fill", "none");
      chevron.setAttribute("stroke", "currentColor");
      chevron.setAttribute("stroke-width", "1.5");
      chevron.setAttribute("stroke-linecap", "round");
      chevron.setAttribute("stroke-linejoin", "round");
      chevron.setAttribute("aria-hidden", "true");
      const chevronPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      chevronPath.setAttribute("d", "M3 5l4 4 4-4");
      chevron.append(chevronPath);

      trigger.append(valMask, chevron);

      const panel = document.createElement("div");
      panel.className = "picker__panel";
      panel.hidden = true;

      const list = document.createElement("div");
      list.id = listId;
      list.className =
        kind === "time" ? "picker__list picker__list--grid" : "picker__list";
      list.setAttribute("role", "listbox");
      list.setAttribute("aria-labelledby", labelId);
      list.setAttribute("data-lenis-prevent", "");

      let rail = null;
      if (motionOk && !isTouch()) {
        rail = document.createElement("span");
        rail.className = "picker__rail";
        rail.setAttribute("aria-hidden", "true");
        list.append(rail);
      }

      panel.append(list);
      picker.append(trigger, panel);
      wrap.append(picker);

      const optionEls = [];
      let isOpen = false;
      let lastVal = null;
      let lastPhoto = "";

      const hideRail = () => {
        rail?.classList.remove("is-shown");
      };

      const moveRail = (opt) => {
        if (!rail || !opt) return;
        if (kind === "time" && opt.getAttribute("aria-selected") === "true") {
          hideRail();
          return;
        }
        const x = opt.offsetLeft;
        const y = opt.offsetTop;
        const width = opt.offsetWidth;
        const height = opt.offsetHeight;
        if (!width || !height) return;
        if (!rail.classList.contains("is-shown")) {
          gsap.set(rail, { x, y, width, height });
          rail.classList.add("is-shown");
        } else {
          gsap.to(rail, {
            x,
            y,
            width,
            height,
            duration: 0.22,
            ease: ease.soft,
            overwrite: "auto",
          });
        }
      };

      const close = ({ restoreFocus = false, immediate = false } = {}) => {
        if (!isOpen) return;
        isOpen = false;
        if (activePicker === api) activePicker = null;
        trigger.setAttribute("aria-expanded", "false");
        wrap.classList.remove("is-open");
        field.classList.remove("is-open");
        hideRail();
        gsap.killTweensOf(panel);
        if (motionOk && !immediate) {
          const isUp = picker.classList.contains("is-up");
          gsap.to(panel, {
            clipPath: isUp ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
            opacity: 0,
            duration: 0.18,
            ease: ease.inOut,
            onComplete: () => {
              if (!isOpen) {
                panel.hidden = true;
                gsap.set(panel, { clearProps: "clipPath,opacity" });
              }
            },
          });
        } else {
          panel.hidden = true;
          gsap.set(panel, { clearProps: "clipPath,opacity" });
        }
        if (restoreFocus) trigger.focus();
      };

      const open = (focusSelected = false) => {
        if (isOpen) return;
        if (activePicker && activePicker !== api) {
          activePicker.close({ immediate: true });
        }
        isOpen = true;
        activePicker = api;
        const rect = trigger.getBoundingClientRect();
        const needed = kind === "therapist" ? 326 : 230;
        const isUp = window.innerHeight - rect.bottom < needed && rect.top > needed;
        picker.classList.toggle("is-up", isUp);
        trigger.setAttribute("aria-expanded", "true");
        wrap.classList.add("is-open");
        field.classList.add("is-open");
        gsap.killTweensOf(panel);
        panel.hidden = false;

        if (motionOk) {
          gsap.fromTo(
            panel,
            {
              clipPath: isUp ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
              opacity: 0.5,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.36,
              ease: ease.out,
              clearProps: "clipPath,opacity",
            },
          );
          const animSlice = optionEls.slice(0, 12);
          if (animSlice.length) {
            gsap.fromTo(
              animSlice,
              { y: isUp ? -8 : 8, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.28,
                stagger: 0.014,
                ease: ease.out,
                clearProps: "transform,opacity",
              },
            );
          }
        }

        const cur =
          optionEls.find((o) => o.getAttribute("aria-selected") === "true") || optionEls[0];
        if (cur) {
          cur.scrollIntoView({ block: "nearest" });
          if (focusSelected) cur.focus();
        }
      };

      const choose = (val) => {
        const changed = selectEl.value !== val;
        selectEl.value = val;
        close({ restoreFocus: true });
        if (changed) {
          selectEl.dispatchEvent(new Event("change", { bubbles: true }));
        }
      };

      const buildOptions = (lang) => {
        for (const el of optionEls) el.remove();
        optionEls.length = 0;

        if (kind === "therapist") {
          const items = [
            {
              value: "",
              name: lang === "en" ? COPY.en.anyTherapist : COPY.id.anyTherapist,
              spec:
                lang === "en"
                  ? "Matched by our team to your pressure & timing"
                  : "Dipilihkan tim kami sesuai tekanan & jadwal Anda",
              photo: "",
            },
            ...therapistList.map((th) => ({
              value: th.name,
              name: th.name,
              spec: lang === "en" ? th.specEn : th.specId,
              photo: th.thumb || th.photo,
            })),
          ];

          for (const item of items) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "picker__opt picker__opt--therapist";
            btn.setAttribute("role", "option");
            btn.dataset.value = item.value;
            btn.setAttribute("aria-selected", String(selectEl.value === item.value));

            if (item.photo) {
              const media = document.createElement("span");
              media.className = "picker__opt-media";
              const img = document.createElement("img");
              img.src = `./${item.photo}`;
              img.alt = "";
              img.width = 32;
              img.height = 40;
              img.loading = "lazy";
              img.decoding = "async";
              media.append(img);
              btn.append(media);
            } else {
              const badge = document.createElement("span");
              badge.className = "picker__opt-any";
              badge.setAttribute("aria-hidden", "true");
              const star = document.createElementNS("http://www.w3.org/2000/svg", "svg");
              star.setAttribute("viewBox", "0 0 16 16");
              star.setAttribute("width", "14");
              star.setAttribute("height", "14");
              star.setAttribute("fill", "none");
              star.setAttribute("stroke", "currentColor");
              star.setAttribute("stroke-width", "1.3");
              const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
              path.setAttribute("d", "M8 2v12M2 8h12M4 4l8 8M12 4l-8 8");
              star.append(path);
              badge.append(star);
              btn.append(badge);
            }

            const meta = document.createElement("span");
            meta.className = "picker__opt-meta";
            const nameEl = document.createElement("span");
            nameEl.className = "picker__opt-name";
            nameEl.textContent = item.name;
            const specEl = document.createElement("span");
            specEl.className = "picker__opt-spec";
            specEl.textContent = item.spec;
            meta.append(nameEl, specEl);

            const mark = document.createElement("span");
            mark.className = "picker__opt-mark";
            mark.setAttribute("aria-hidden", "true");

            btn.append(meta, mark);
            list.append(btn);
            optionEls.push(btn);
          }
        } else {
          for (const opt of Array.from(selectEl.options)) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "picker__opt picker__opt--time";
            btn.setAttribute("role", "option");
            btn.dataset.value = opt.value;
            btn.setAttribute("aria-selected", String(selectEl.value === opt.value));
            btn.textContent = opt.value;
            list.append(btn);
            optionEls.push(btn);
          }
        }
      };

      const sync = ({ lang, isToday, nowInfo, animate }) => {
        if (optionEls.length === 0 || (kind === "therapist" && picker.dataset.lang !== lang)) {
          buildOptions(lang);
          picker.dataset.lang = lang;
        }
        const curVal = selectEl.value;
        const displayText =
          kind === "therapist"
            ? curVal || (lang === "en" ? COPY.en.anyTherapist : COPY.id.anyTherapist)
            : `${curVal || defaultTimeStr} WIB`;

        const textChanged = animate && lastVal !== null && lastVal !== displayText;
        lastVal = displayText;
        valSpan.textContent = displayText;
        if (textChanged && motionOk) {
          gsap.fromTo(
            valSpan,
            { yPercent: 105, opacity: 0.25 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.34,
              ease: ease.out,
              clearProps: "transform,opacity",
            },
          );
        }

        if (triggerThumb) {
          const photo = curVal ? therapistPhotos.get(curVal) || "" : "";
          if (photo !== lastPhoto) {
            lastPhoto = photo;
            if (photo) {
              triggerThumb.src = `./${photo}`;
              triggerThumb.hidden = false;
              if (animate && motionOk) {
                gsap.fromTo(
                  triggerThumb,
                  { clipPath: "inset(100% 0% 0% 0%)", scale: 1.16 },
                  {
                    clipPath: "inset(0% 0% 0% 0%)",
                    scale: 1,
                    duration: 0.42,
                    ease: ease.out,
                    clearProps: "clipPath,transform",
                  },
                );
              }
            } else {
              triggerThumb.hidden = true;
              triggerThumb.removeAttribute("src");
            }
          }
        }

        for (const opt of optionEls) {
          const selected = opt.dataset.value === curVal;
          opt.setAttribute("aria-selected", String(selected));
          if (kind === "time") {
            const slotVal = parseSlotFrac(opt.dataset.value || "10:30");
            opt.classList.toggle("is-past", Boolean(isToday && slotVal <= nowInfo.frac));
          }
        }
      };

      const onTriggerClick = () => {
        if (isOpen) close();
        else open(false);
      };

      const onTriggerKey = (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (isOpen) close();
          else open(true);
        } else if (e.key === "Escape" && isOpen) {
          e.preventDefault();
          close({ restoreFocus: true });
        }
      };

      const onListClick = (e) => {
        const opt = e.target.closest(".picker__opt");
        if (!opt || !list.contains(opt)) return;
        choose(opt.dataset.value || "");
      };

      const onListOver = (e) => {
        const opt = e.target.closest(".picker__opt");
        if (opt && list.contains(opt)) moveRail(opt);
      };

      const onListFocus = (e) => {
        const opt = e.target.closest(".picker__opt");
        if (opt && list.contains(opt)) moveRail(opt);
      };

      const onListKey = (e) => {
        const idx = optionEls.indexOf(document.activeElement);
        const step = kind === "time" ? 3 : 1;
        if (e.key === "Escape") {
          e.preventDefault();
          close({ restoreFocus: true });
        } else if (e.key === "Tab") {
          close({ immediate: true });
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          optionEls[Math.min(optionEls.length - 1, (idx < 0 ? 0 : idx) + step)]?.focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          optionEls[Math.max(0, (idx < 0 ? 0 : idx) - step)]?.focus();
        } else if (e.key === "ArrowRight" && kind === "time") {
          e.preventDefault();
          optionEls[Math.min(optionEls.length - 1, (idx < 0 ? 0 : idx) + 1)]?.focus();
        } else if (e.key === "ArrowLeft" && kind === "time") {
          e.preventDefault();
          optionEls[Math.max(0, (idx < 0 ? 0 : idx) - 1)]?.focus();
        } else if (e.key === "Home") {
          e.preventDefault();
          optionEls[0]?.focus();
        } else if (e.key === "End") {
          e.preventDefault();
          optionEls[optionEls.length - 1]?.focus();
        } else if (e.key === "Enter" || e.key === " ") {
          const opt = document.activeElement?.closest?.(".picker__opt");
          if (opt && list.contains(opt)) {
            e.preventDefault();
            choose(opt.dataset.value || "");
          }
        }
      };

      const labelEl = document.getElementById(labelId);
      const onLabelClick = (e) => {
        e.preventDefault();
        trigger.focus();
        if (isOpen) close();
        else open(false);
      };

      trigger.addEventListener("click", onTriggerClick);
      trigger.addEventListener("keydown", onTriggerKey);
      list.addEventListener("click", onListClick);
      list.addEventListener("pointerover", onListOver);
      list.addEventListener("focusin", onListFocus);
      list.addEventListener("pointerleave", hideRail);
      list.addEventListener("keydown", onListKey);
      labelEl?.addEventListener("click", onLabelClick);

      const api = {
        el: picker,
        sync,
        close,
        destroy() {
          close({ immediate: true });
          gsap.killTweensOf(panel);
          if (rail) gsap.killTweensOf(rail);
          trigger.removeEventListener("click", onTriggerClick);
          trigger.removeEventListener("keydown", onTriggerKey);
          list.removeEventListener("click", onListClick);
          list.removeEventListener("pointerover", onListOver);
          list.removeEventListener("focusin", onListFocus);
          list.removeEventListener("pointerleave", hideRail);
          list.removeEventListener("keydown", onListKey);
          labelEl?.removeEventListener("click", onLabelClick);
          picker.remove();
          wrap.classList.remove("is-enhanced", "is-open");
          field.classList.remove("is-open");
          selectEl.removeAttribute("aria-hidden");
          selectEl.tabIndex = 0;
        },
      };
      return api;
    }

    function createDatePicker({ inputEl, labelId, panelId }) {
      const wrap = inputEl?.closest(".date-field");
      const field = inputEl?.closest(".field");
      if (!inputEl || !wrap || !field) return null;

      wrap.classList.add("is-enhanced");
      inputEl.tabIndex = -1;
      inputEl.setAttribute("aria-hidden", "true");

      const valId = `${panelId}-val`;
      const monthId = `${panelId}-month`;
      const picker = document.createElement("div");
      picker.className = "picker picker--date";

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "picker__trigger picker__trigger--date";
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-controls", panelId);
      trigger.setAttribute("aria-labelledby", `${labelId} ${valId}`);
      if (dateErrorEl) trigger.setAttribute("aria-describedby", dateErrorEl.id);

      const valMask = document.createElement("span");
      valMask.className = "picker__value-mask";
      const valSpan = document.createElement("span");
      valSpan.id = valId;
      valSpan.className = "picker__value";
      valMask.append(valSpan);

      const calIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      calIcon.setAttribute("class", "picker__cal-icon");
      calIcon.setAttribute("viewBox", "0 0 16 16");
      calIcon.setAttribute("fill", "none");
      calIcon.setAttribute("stroke", "currentColor");
      calIcon.setAttribute("stroke-width", "1.4");
      calIcon.setAttribute("stroke-linecap", "round");
      calIcon.setAttribute("stroke-linejoin", "round");
      calIcon.setAttribute("aria-hidden", "true");
      const calRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      calRect.setAttribute("x", "2");
      calRect.setAttribute("y", "3");
      calRect.setAttribute("width", "12");
      calRect.setAttribute("height", "11");
      const calPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      calPath.setAttribute("d", "M5 1.5V4M11 1.5V4M2 6.5h12");
      calIcon.append(calRect, calPath);
      trigger.append(valMask, calIcon);

      const panel = document.createElement("div");
      panel.id = panelId;
      panel.className = "picker__panel picker__panel--date";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "false");
      panel.setAttribute("aria-labelledby", monthId);
      panel.setAttribute("data-lenis-prevent", "");
      panel.hidden = true;

      const cal = document.createElement("div");
      cal.className = "cal";

      const head = document.createElement("div");
      head.className = "cal__head";

      const makeNavBtn = (dir) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cal__nav";
        btn.dataset.calNav = dir;
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 14 14");
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "1.5");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");
        svg.setAttribute("aria-hidden", "true");
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", dir === "prev" ? "M9 3L5 7l4 4" : "M5 3l4 4-4 4");
        svg.append(p);
        btn.append(svg);
        return btn;
      };

      const prevBtn = makeNavBtn("prev");
      const nextBtn = makeNavBtn("next");
      const monthMask = document.createElement("span");
      monthMask.className = "cal__month-mask";
      const monthEl = document.createElement("span");
      monthEl.id = monthId;
      monthEl.className = "cal__month";
      monthEl.setAttribute("aria-live", "polite");
      monthMask.append(monthEl);
      head.append(prevBtn, monthMask, nextBtn);

      const weekdaysEl = document.createElement("div");
      weekdaysEl.className = "cal__weekdays";
      weekdaysEl.setAttribute("aria-hidden", "true");

      const gridEl = document.createElement("div");
      gridEl.className = "cal__grid";
      gridEl.setAttribute("role", "group");
      gridEl.setAttribute("aria-labelledby", monthId);

      const foot = document.createElement("div");
      foot.className = "cal__foot";
      const todayQuick = document.createElement("button");
      todayQuick.type = "button";
      todayQuick.className = "cal__quick";
      todayQuick.dataset.calQuick = "today";
      const tomorrowQuick = document.createElement("button");
      tomorrowQuick.type = "button";
      tomorrowQuick.className = "cal__quick";
      tomorrowQuick.dataset.calQuick = "tomorrow";
      foot.append(todayQuick, tomorrowQuick);

      cal.append(head, weekdaysEl, gridEl, foot);
      panel.append(cal);
      picker.append(trigger, panel);
      wrap.append(picker);

      const parseIso = (iso) => {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
        if (!m) return null;
        return { y: Number(m[1]), m: Number(m[2]) - 1, d: Number(m[3]) };
      };
      const toIso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
      const addDaysIso = (iso, delta) => {
        const p = parseIso(iso);
        if (!p) return iso;
        const dt = new Date(Date.UTC(p.y, p.m, p.d + delta));
        return toIso(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
      };

      const WEEKDAYS = {
        id: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
        en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      };

      let isOpen = false;
      let curLang = "id";
      let todayIso = malang.todayIso;
      let tomorrowIso = malang.tomorrowIso;
      let viewYear = parseIso(inputEl.value || defaultDateIso)?.y || 2026;
      let viewMonth = parseIso(inputEl.value || defaultDateIso)?.m ?? 0;
      let focusIso = inputEl.value || defaultDateIso;
      let lastDisplayText = null;
      let lastWeekdayLang = null;

      const minDateParts = () => parseIso(inputEl.min || todayIso) || { y: 2026, m: 0, d: 1 };
      const maxMonthIndex = () => {
        const minP = minDateParts();
        return minP.y * 12 + minP.m + 12;
      };

      const renderMonth = ({ focusTargetIso = null, animateDir = 0 } = {}) => {
        const t = COPY[curLang] || COPY.id;
        const minIso = inputEl.min || todayIso;
        const minP = minDateParts();
        const curIdx = viewYear * 12 + viewMonth;
        const minIdx = minP.y * 12 + minP.m;
        const maxIdx = maxMonthIndex();

        const monthLabel = new Intl.DateTimeFormat(t.locale, {
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        }).format(new Date(Date.UTC(viewYear, viewMonth, 1)));
        monthEl.textContent = monthLabel;

        prevBtn.disabled = curIdx <= minIdx;
        nextBtn.disabled = curIdx >= maxIdx;
        prevBtn.setAttribute(
          "aria-label",
          curLang === "en" ? "Previous month" : "Bulan sebelumnya",
        );
        nextBtn.setAttribute(
          "aria-label",
          curLang === "en" ? "Next month" : "Bulan berikutnya",
        );

        if (lastWeekdayLang !== curLang) {
          lastWeekdayLang = curLang;
          weekdaysEl.textContent = "";
          for (const wd of WEEKDAYS[curLang] || WEEKDAYS.id) {
            const s = document.createElement("span");
            s.className = "cal__weekday";
            s.textContent = wd;
            weekdaysEl.append(s);
          }
        }

        const firstDow = (new Date(Date.UTC(viewYear, viewMonth, 1)).getUTCDay() + 6) % 7;
        const daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
        const selectedIso = inputEl.value.trim();

        // Pick roving-tabindex target inside the visible month
        const focusP = parseIso(focusTargetIso || focusIso);
        let tabIso = null;
        if (focusP && focusP.y === viewYear && focusP.m === viewMonth) {
          const cand = toIso(viewYear, viewMonth, Math.min(focusP.d, daysInMonth));
          if (cand >= minIso) tabIso = cand;
        }
        if (!tabIso && selectedIso) {
          const selP = parseIso(selectedIso);
          if (selP && selP.y === viewYear && selP.m === viewMonth && selectedIso >= minIso) {
            tabIso = selectedIso;
          }
        }
        if (!tabIso) {
          for (let d = 1; d <= daysInMonth; d += 1) {
            const iso = toIso(viewYear, viewMonth, d);
            if (iso >= minIso) {
              tabIso = iso;
              break;
            }
          }
        }
        if (tabIso) focusIso = tabIso;

        gridEl.textContent = "";
        const frag = document.createDocumentFragment();
        for (let i = 0; i < firstDow; i += 1) {
          const empty = document.createElement("span");
          empty.className = "cal__empty";
          empty.setAttribute("aria-hidden", "true");
          frag.append(empty);
        }

        let toFocusBtn = null;
        for (let d = 1; d <= daysInMonth; d += 1) {
          const iso = toIso(viewYear, viewMonth, d);
          const isPast = iso < minIso;
          const isSel = iso === selectedIso;
          const isTodayCell = iso === todayIso;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "cal__day";
          if (isSel) btn.classList.add("is-selected");
          if (isTodayCell) btn.classList.add("is-today");
          btn.dataset.iso = iso;
          btn.textContent = String(d);
          btn.setAttribute("aria-label", formatDate(iso, t.locale));
          btn.setAttribute("aria-pressed", String(isSel));
          if (isPast) {
            btn.disabled = true;
            btn.tabIndex = -1;
          } else {
            btn.tabIndex = iso === tabIso ? 0 : -1;
          }
          if (focusTargetIso && iso === tabIso) toFocusBtn = btn;
          frag.append(btn);
        }
        gridEl.append(frag);

        todayQuick.textContent = curLang === "en" ? "Today" : "Hari ini";
        tomorrowQuick.textContent = curLang === "en" ? "Tomorrow" : "Besok";
        todayQuick.classList.toggle("is-active", selectedIso === todayIso);
        tomorrowQuick.classList.toggle("is-active", selectedIso === tomorrowIso);

        if (animateDir && motionOk) {
          gsap.fromTo(
            monthEl,
            { x: animateDir * 14, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.24, ease: ease.out, clearProps: "transform,opacity" },
          );
          gsap.fromTo(
            gridEl,
            { x: animateDir * 12, opacity: 0.4 },
            { x: 0, opacity: 1, duration: 0.24, ease: ease.out, clearProps: "transform,opacity" },
          );
        }

        if (toFocusBtn) toFocusBtn.focus();
      };

      const close = ({ restoreFocus = false, immediate = false } = {}) => {
        if (!isOpen) return;
        isOpen = false;
        if (activePicker === api) activePicker = null;
        trigger.setAttribute("aria-expanded", "false");
        wrap.classList.remove("is-open");
        field.classList.remove("is-open");
        gsap.killTweensOf(panel);
        if (motionOk && !immediate) {
          const isUp = picker.classList.contains("is-up");
          gsap.to(panel, {
            clipPath: isUp ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
            opacity: 0,
            duration: 0.18,
            ease: ease.inOut,
            onComplete: () => {
              if (!isOpen) {
                panel.hidden = true;
                gsap.set(panel, { clearProps: "clipPath,opacity" });
              }
            },
          });
        } else {
          panel.hidden = true;
          gsap.set(panel, { clearProps: "clipPath,opacity" });
        }
        if (restoreFocus) trigger.focus();
      };

      const open = (focusGrid = false) => {
        if (isOpen) return;
        if (activePicker && activePicker !== api) {
          activePicker.close({ immediate: true });
        }
        isOpen = true;
        activePicker = api;

        const baseIso = inputEl.value.trim() || todayIso;
        const p = parseIso(baseIso) || minDateParts();
        viewYear = p.y;
        viewMonth = p.m;
        focusIso = baseIso;
        renderMonth();

        const rect = trigger.getBoundingClientRect();
        const headerBottom =
          document.querySelector(".site-header")?.getBoundingClientRect().bottom || 74;
        const needed = 392;
        const spaceBelow = window.innerHeight - rect.bottom - 10;
        const spaceAbove = rect.top - headerBottom - 10;
        const isUp = spaceBelow < needed && spaceAbove >= needed;
        picker.classList.toggle("is-up", isUp);
        trigger.setAttribute("aria-expanded", "true");
        wrap.classList.add("is-open");
        field.classList.add("is-open");
        gsap.killTweensOf(panel);
        panel.hidden = false;

        if (!isUp && spaceBelow < needed) {
          const panelRect = panel.getBoundingClientRect();
          const overflowBottom = panelRect.bottom - (window.innerHeight - 12);
          if (overflowBottom > 0) {
            const targetY = window.scrollY + overflowBottom;
            if (lenis && motionOk) lenis.scrollTo(targetY, { duration: 0.4 });
            else window.scrollTo({ top: targetY, behavior: motionOk ? "smooth" : "auto" });
          }
        }

        if (motionOk) {
          gsap.fromTo(
            panel,
            {
              clipPath: isUp ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
              opacity: 0.5,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.36,
              ease: ease.out,
              clearProps: "clipPath,opacity",
            },
          );
        }

        if (focusGrid) {
          const target =
            gridEl.querySelector('.cal__day[tabindex="0"]') ||
            gridEl.querySelector(".cal__day:not(:disabled)");
          target?.focus();
        }
      };

      const chooseIso = (iso) => {
        const minIso = inputEl.min || todayIso;
        if (!iso || iso < minIso) return;
        const changed = inputEl.value !== iso;
        inputEl.value = iso;
        focusIso = iso;
        close({ restoreFocus: true });
        if (changed) {
          inputEl.dispatchEvent(new Event("change", { bubbles: true }));
        } else {
          update();
        }
      };

      const shiftMonth = (delta, focusAfter = false) => {
        const minP = minDateParts();
        const nextIdx = Math.max(
          minP.y * 12 + minP.m,
          Math.min(maxMonthIndex(), viewYear * 12 + viewMonth + delta),
        );
        const ny = Math.floor(nextIdx / 12);
        const nm = nextIdx % 12;
        if (ny === viewYear && nm === viewMonth) return;
        const dir = nextIdx > viewYear * 12 + viewMonth ? 1 : -1;
        viewYear = ny;
        viewMonth = nm;
        const p = parseIso(focusIso);
        const maxD = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
        const desired = toIso(viewYear, viewMonth, Math.min(p?.d || 1, maxD));
        const clamped = desired < (inputEl.min || todayIso) ? inputEl.min || todayIso : desired;
        renderMonth({ focusTargetIso: focusAfter ? clamped : null, animateDir: dir });
      };

      const sync = ({ lang, nowInfo, animate }) => {
        curLang = lang;
        todayIso = nowInfo.todayIso;
        tomorrowIso = nowInfo.tomorrowIso;
        const t = COPY[lang] || COPY.id;
        const raw = inputEl.value.trim();
        const nextText = !raw
          ? lang === "en"
            ? "Select date"
            : "Pilih tanggal"
          : formatShortDate(raw, t.locale);
        const changed = animate && lastDisplayText !== null && nextText !== lastDisplayText;
        lastDisplayText = nextText;
        valSpan.textContent = nextText;
        trigger.setAttribute("aria-invalid", inputEl.getAttribute("aria-invalid") || "false");
        if (changed && motionOk) {
          gsap.fromTo(
            valSpan,
            { yPercent: 105, opacity: 0.2 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.34,
              ease: ease.out,
              clearProps: "transform,opacity",
            },
          );
        }
        if (isOpen) renderMonth();
      };

      const onTriggerClick = () => {
        if (isOpen) close();
        else open(false);
      };

      const onTriggerKey = (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (!isOpen) open(true);
          else close({ restoreFocus: true });
        } else if (e.key === "Escape" && isOpen) {
          e.preventDefault();
          close({ restoreFocus: true });
        }
      };

      const onPanelClick = (e) => {
        const navBtn = e.target.closest("[data-cal-nav]");
        if (navBtn && !navBtn.disabled) {
          shiftMonth(navBtn.dataset.calNav === "next" ? 1 : -1, false);
          return;
        }
        const dayBtn = e.target.closest(".cal__day");
        if (dayBtn && !dayBtn.disabled && dayBtn.dataset.iso) {
          chooseIso(dayBtn.dataset.iso);
          return;
        }
        const qBtn = e.target.closest("[data-cal-quick]");
        if (qBtn) {
          chooseIso(qBtn.dataset.calQuick === "tomorrow" ? tomorrowIso : todayIso);
        }
      };

      const onPanelKey = (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          close({ restoreFocus: true });
          return;
        }
        const dayBtn = document.activeElement?.closest?.(".cal__day");
        if (!dayBtn || !gridEl.contains(dayBtn)) return;

        const minIso = inputEl.min || todayIso;
        const maxP = {
          y: Math.floor(maxMonthIndex() / 12),
          m: maxMonthIndex() % 12,
        };
        const maxIso = toIso(
          maxP.y,
          maxP.m,
          new Date(Date.UTC(maxP.y, maxP.m + 1, 0)).getUTCDate(),
        );
        const curIso = dayBtn.dataset.iso || focusIso;
        let nextIso = null;

        if (e.key === "ArrowRight") nextIso = addDaysIso(curIso, 1);
        else if (e.key === "ArrowLeft") nextIso = addDaysIso(curIso, -1);
        else if (e.key === "ArrowDown") nextIso = addDaysIso(curIso, 7);
        else if (e.key === "ArrowUp") nextIso = addDaysIso(curIso, -7);
        else if (e.key === "Home") {
          const p = parseIso(curIso);
          if (p) {
            const dow = (new Date(Date.UTC(p.y, p.m, p.d)).getUTCDay() + 6) % 7;
            nextIso = addDaysIso(curIso, -dow);
          }
        } else if (e.key === "End") {
          const p = parseIso(curIso);
          if (p) {
            const dow = (new Date(Date.UTC(p.y, p.m, p.d)).getUTCDay() + 6) % 7;
            nextIso = addDaysIso(curIso, 6 - dow);
          }
        } else if (e.key === "PageDown") {
          e.preventDefault();
          shiftMonth(1, true);
          return;
        } else if (e.key === "PageUp") {
          e.preventDefault();
          shiftMonth(-1, true);
          return;
        }

        if (nextIso) {
          e.preventDefault();
          if (nextIso < minIso) nextIso = minIso;
          if (nextIso > maxIso) nextIso = maxIso;
          const np = parseIso(nextIso);
          if (!np) return;
          if (np.y !== viewYear || np.m !== viewMonth) {
            const dir = np.y * 12 + np.m > viewYear * 12 + viewMonth ? 1 : -1;
            viewYear = np.y;
            viewMonth = np.m;
            renderMonth({ focusTargetIso: nextIso, animateDir: dir });
          } else {
            focusIso = nextIso;
            gridEl.querySelectorAll(".cal__day").forEach((b) => {
              b.tabIndex = b.dataset.iso === nextIso ? 0 : -1;
            });
            gridEl.querySelector(`.cal__day[data-iso="${nextIso}"]`)?.focus();
          }
        }
      };

      const onPanelFocusOut = (e) => {
        if (isOpen && e.relatedTarget && !picker.contains(e.relatedTarget)) {
          close({ immediate: true });
        }
      };

      const labelEl = document.getElementById(labelId);
      const onLabelClick = (e) => {
        e.preventDefault();
        trigger.focus();
        if (isOpen) close();
        else open(false);
      };

      trigger.addEventListener("click", onTriggerClick);
      trigger.addEventListener("keydown", onTriggerKey);
      panel.addEventListener("click", onPanelClick);
      panel.addEventListener("keydown", onPanelKey);
      picker.addEventListener("focusout", onPanelFocusOut);
      labelEl?.addEventListener("click", onLabelClick);

      const api = {
        el: picker,
        sync,
        close,
        open,
        focus() {
          trigger.focus();
        },
        destroy() {
          close({ immediate: true });
          gsap.killTweensOf(panel);
          trigger.removeEventListener("click", onTriggerClick);
          trigger.removeEventListener("keydown", onTriggerKey);
          panel.removeEventListener("click", onPanelClick);
          panel.removeEventListener("keydown", onPanelKey);
          picker.removeEventListener("focusout", onPanelFocusOut);
          labelEl?.removeEventListener("click", onLabelClick);
          picker.remove();
          wrap.classList.remove("is-enhanced", "is-open");
          field.classList.remove("is-open");
          inputEl.removeAttribute("aria-hidden");
          inputEl.tabIndex = 0;
        },
      };
      return api;
    }

    function triggerSlipSweep() {
      if (!motionOk || !sweepEl) return;
      gsap.killTweensOf(sweepEl);
      gsap.fromTo(
        sweepEl,
        { scaleX: 0, transformOrigin: "left center", opacity: 1 },
        {
          scaleX: 1,
          duration: 0.34,
          ease: ease.out,
          onComplete: () => {
            gsap.to(sweepEl, {
              scaleX: 0,
              transformOrigin: "right center",
              opacity: 0,
              duration: 0.38,
              ease: ease.inOut,
            });
          },
        },
      );
    }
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
    const TIME_SLOTS = [
      "10:30",
      "11:00",
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ];
    const QUICK_HOURS = [11, 13, 15, 17, 19, 21];
    const nextSlot = TIME_SLOTS.find((s) => parseSlotFrac(s) > malang.frac);
    const defaultDateIso = nextSlot ? malang.todayIso : malang.tomorrowIso;
    const defaultTimeStr = nextSlot || "10:30";

    if (dateInput) {
      dateInput.min = malang.todayIso;
      if (!dateInput.value) dateInput.value = defaultDateIso;
    }

    if (timeSelect && !timeSelect.options.length) {
      TIME_SLOTS.forEach((slot) => {
        const opt = document.createElement("option");
        opt.value = slot;
        opt.textContent = `${slot} WIB`;
        timeSelect.append(opt);
      });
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
      const rawDate = dateInput ? dateInput.value.trim() : defaultDateIso;
      const isMissingDate = Boolean(dateInput) && !rawDate;
      const isPastDate = Boolean(rawDate) && rawDate < nowInfo.todayIso;
      const dateInvalid = isMissingDate || isPastDate;
      const date = rawDate;
      const time = timeSelect?.value || defaultTimeStr;
      const name = nameInput?.value.trim() || "";

      const isToday = Boolean(date) && date === nowInfo.todayIso;
      const isTomorrow = Boolean(date) && date === nowInfo.tomorrowIso;

      if (dateInput) {
        dateInput.setAttribute("aria-invalid", String(dateInvalid));
      }
      if (dateWrap) {
        dateWrap.classList.toggle("is-invalid", dateInvalid);
      }
      if (dateErrorEl) {
        if (isMissingDate) {
          dateErrorEl.textContent =
            lang === "en"
              ? "Choose a visit date before sending your slip on WhatsApp."
              : "Pilih tanggal kunjungan terlebih dahulu sebelum mengirim ke WhatsApp.";
          dateErrorEl.hidden = false;
        } else if (isPastDate) {
          dateErrorEl.textContent =
            lang === "en"
              ? "The chosen date is in the past. Pick today or an upcoming date."
              : "Tanggal yang dipilih sudah lewat. Pilih hari ini atau tanggal mendatang.";
          dateErrorEl.hidden = false;
        } else {
          dateErrorEl.textContent = "";
          dateErrorEl.hidden = true;
        }
      }

      writeSlip({
        pkg,
        duration,
        method,
        time,
        therapist: therapistSelect?.value || "",
      });

      const isLangSwap = lang !== lastLang;
      lastLang = lang;

      const total = DATA.PRICES[pkg]?.[duration] || 199000;
      if (priceEl) {
        if (hasBooted && !isLangSwap && motionOk && lastTotal !== null && lastTotal !== total) {
          if (priceTween) priceTween.kill();
          const counter = { val: lastTotal };
          priceTween = gsap.to(counter, {
            val: total,
            duration: 0.44,
            ease: ease.soft,
            onUpdate: () => {
              priceEl.textContent = formatRp(Math.round(counter.val / 1000) * 1000);
            },
            onComplete: () => {
              priceEl.textContent = formatRp(total);
              priceTween = null;
            },
          });
          gsap.fromTo(
            priceEl,
            { y: 6, opacity: 0.65 },
            {
              y: 0,
              opacity: 1,
              duration: 0.38,
              ease: ease.out,
              clearProps: "transform,opacity",
            },
          );
        } else {
          priceEl.textContent = formatRp(total);
        }
        lastTotal = total;
      }
      if (heroPriceEl && DATA.PRICES[pkg]) {
        heroPriceEl.textContent = formatRp(DATA.PRICES[pkg]["60"]);
      }
      if (dateDisplay) {
        const nextDateText = isMissingDate
          ? lang === "en"
            ? "Select date"
            : "Pilih tanggal"
          : formatShortDate(date, t.locale);
        const dateChanged = hasBooted && !isLangSwap && lastDateText && nextDateText !== lastDateText;
        lastDateText = nextDateText;
        dateDisplay.textContent = nextDateText;
        if (dateChanged && motionOk) {
          gsap.fromTo(
            dateDisplay,
            { yPercent: 105, opacity: 0.2 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.34,
              ease: ease.out,
              clearProps: "transform,opacity",
            },
          );
        }
      }

      if (nameWrap) {
        nameWrap.classList.toggle("has-value", Boolean(name));
      }
      if (nameStatusEl) {
        nameStatusEl.textContent = lang === "en" ? "Noted" : "Tercatat";
      }
      if (slipRefEl) {
        slipRefEl.textContent = name
          ? lang === "en"
            ? `For · ${name}`
            : `Atas nama · ${name}`
          : lang === "en"
            ? "Malang · Direct WA"
            : "Malang · Langsung WA";
      }

      const pickerState = {
        lang,
        isToday,
        nowInfo,
        animate: hasBooted && !isLangSwap,
      };
      therapistPicker?.sync(pickerState);
      timePicker?.sync(pickerState);
      datePicker?.sync(pickerState);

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
      const hasTodaySlot = TIME_SLOTS.some((s) => parseSlotFrac(s) > nowInfo.frac);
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
        const slotKey = b.dataset.heroTime || "10:30";
        const passed = isToday && parseSlotFrac(slotKey) <= nowInfo.frac;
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

      if (summary) {
        const scheduleVal = date
          ? [formatDate(date, t.locale), `${time} WIB`].filter(Boolean).join(" · ")
          : lang === "en"
            ? `Choose a date · ${time} WIB`
            : `Pilih tanggal · ${time} WIB`;
        const pickedPhoto = therapistSelect?.value
          ? therapistPhotos.get(therapistSelect.value) || ""
          : "";
        const rows = [
          ["pkg", t.labels.pkg, DATA.PACKAGE_NAMES[pkg], ""],
          ["dur", t.labels.dur, t.duration[duration], ""],
          ["method", t.labels.method, t.method[method], ""],
          ["therapist", t.labels.therapist, therapist, pickedPhoto],
          ["schedule", t.labels.schedule, scheduleVal, ""],
        ];
        let anyRowChanged = false;
        for (const [key, labelText, valText, photoPath] of rows) {
          let entry = rowMap.get(key);
          if (!entry) {
            const row = document.createElement("div");
            row.className = "slip__row";
            const dt = document.createElement("dt");
            const dd = document.createElement("dd");
            const mask = document.createElement("span");
            mask.className = "slip__val-mask";
            const val = document.createElement("span");
            val.className = "slip__val";
            mask.append(val);
            dd.append(mask);
            row.append(dt, dd);
            summary.append(row);
            entry = { row, dt, dd, val, thumb: null, lastVal: "", lastPhoto: "" };
            rowMap.set(key, entry);
          }
          entry.dt.textContent = labelText;

          if (photoPath !== entry.lastPhoto) {
            entry.lastPhoto = photoPath;
            if (photoPath) {
              if (!entry.thumb) {
                const img = document.createElement("img");
                img.className = "slip__thumb";
                img.alt = "";
                img.width = 28;
                img.height = 35;
                img.decoding = "async";
                entry.dd.prepend(img);
                entry.thumb = img;
              }
              entry.thumb.src = `./${photoPath}`;
              if (hasBooted && !isLangSwap && motionOk) {
                gsap.fromTo(
                  entry.thumb,
                  { clipPath: "inset(100% 0% 0% 0%)", scale: 1.18 },
                  {
                    clipPath: "inset(0% 0% 0% 0%)",
                    scale: 1,
                    duration: 0.48,
                    ease: ease.out,
                    clearProps: "clipPath,transform",
                  },
                );
              }
            } else if (entry.thumb) {
              entry.thumb.remove();
              entry.thumb = null;
            }
          }

          const changed = hasBooted && !isLangSwap && entry.lastVal !== valText;
          entry.lastVal = valText;
          entry.val.textContent = valText;
          if (changed) {
            anyRowChanged = true;
            if (motionOk) {
              gsap.fromTo(
                entry.val,
                { yPercent: 105, opacity: 0.2 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.4,
                  ease: ease.out,
                  clearProps: "transform,opacity",
                },
              );
            }
            entry.row.classList.add("is-stamped");
            clearTimeout(stampTimers.get(key));
            stampTimers.set(
              key,
              setTimeout(() => entry.row.classList.remove("is-stamped"), 600),
            );
          }
        }
        if (anyRowChanged) triggerSlipSweep();
      }

      syncSliders(hasBooted && !isLangSwap);
      hasBooted = true;

      if (link) {
        if (dateInvalid) link.setAttribute("aria-disabled", "true");
        else link.removeAttribute("aria-disabled");
        const waTherapist = therapistSelect?.value ? therapist : t.anyTherapistWa;
        const waTime = lang === "id" ? time.replace(":", ".") : time;
        const lines = [
          t.greeting,
          "",
          `${t.labels.pkg}: ${DATA.PACKAGE_NAMES[pkg]} (${t.duration[duration]}, ${t.labels.est} ${formatRp(total)})`,
          `${t.labels.method}: ${t.method[method]}`,
          `${t.labels.therapist}: ${waTherapist}`,
        ];
        if (date) lines.push(`${t.labels.date}: ${formatDate(date, t.locale)}`);
        if (time) lines.push(`${t.labels.time}: ${waTime} WIB`);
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
          if (timeSelect) timeSelect.value = "10:30";
        } else if (key === "today") {
          const nextS = TIME_SLOTS.find((s) => parseSlotFrac(s) > nowInfo.frac);
          if (nextS) {
            dateInput.value = nowInfo.todayIso;
            if (timeSelect) timeSelect.value = nextS;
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

    const onSubmitClick = (e) => {
      if (!dateInput) return;
      const val = dateInput.value.trim();
      const nowInfo = getMalangTime();
      if (!val || val < nowInfo.todayIso) {
        e.preventDefault();
        update();
        if (datePicker) {
          datePicker.focus();
          datePicker.open(true);
        } else {
          dateInput.focus();
        }
      }
    };

    const therapistPicker = createPicker({
      kind: "therapist",
      selectEl: therapistSelect,
      labelId: "label-res-therapist",
      listId: "picker-list-therapist",
    });
    const timePicker = createPicker({
      kind: "time",
      selectEl: timeSelect,
      labelId: "label-res-time",
      listId: "picker-list-time",
    });
    const datePicker = createDatePicker({
      inputEl: dateInput,
      labelId: "label-res-date",
      panelId: "picker-panel-date",
    });

    const onOutsidePointer = (e) => {
      if (activePicker && !activePicker.el.contains(e.target)) {
        activePicker.close();
      }
    };
    document.addEventListener("pointerdown", onOutsidePointer);

    const onResizeSync = () => syncSliders(false);
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResizeSync) : null;
    if (ro && motionOk) {
      for (const group of choiceGroups) ro.observe(group);
    }
    let alive = true;
    document.fonts?.ready?.then(() => {
      if (alive) syncSliders(false);
    });

    resRoot.addEventListener("input", update);
    resRoot.addEventListener("change", update);
    link?.addEventListener("click", onSubmitClick);
    heroCounter?.addEventListener("click", onHeroClick);
    root.addEventListener("click", onSelectPkgCard);
    document.addEventListener("shinjoy:langchange", update);
    update();

    return () => {
      alive = false;
      ro?.disconnect();
      document.removeEventListener("pointerdown", onOutsidePointer);
      therapistPicker?.destroy();
      timePicker?.destroy();
      datePicker?.destroy();
      if (priceTween) priceTween.kill();
      if (sweepEl) gsap.killTweensOf(sweepEl);
      for (const timer of stampTimers.values()) clearTimeout(timer);
      stampTimers.clear();
      for (const off of slipOffs) off();
      for (const st of entryTriggers) st.kill();
      resRoot.removeEventListener("input", update);
      resRoot.removeEventListener("change", update);
      link?.removeEventListener("click", onSubmitClick);
      heroCounter?.removeEventListener("click", onHeroClick);
      root.removeEventListener("click", onSelectPkgCard);
      document.removeEventListener("shinjoy:langchange", update);
    };
  }

  /* 6C. Services Interactive Session Rhythm, Rolling Rates & Tempo List */
  function initRateSwitcher(root) {
    const cleanups = [];
    const motionOk = !prefersReducedMotion();

    const finder = root.querySelector("[data-session-finder]");
    if (finder) {
      const tabsWrap = finder.querySelector(".rate-card__tabs");
      const tabs = Array.from(finder.querySelectorAll("[data-dur-tab]"));
      const taglineEl = finder.querySelector("[data-finder-tagline]");
      const phasesEl = finder.querySelector("[data-finder-phases]");
      const nezukoEl = finder.querySelector("[data-finder-nezuko]");
      const vipEl = finder.querySelector("[data-finder-vip]");
      const ctaEl = finder.querySelector("[data-finder-cta]");

      let activeDur = "90";
      let hasBooted = false;
      let lastNezuko = null;
      let lastVip = null;
      let nezukoTween = null;
      let vipTween = null;
      let slider = null;
      let ghost = null;
      let sweep = null;

      if (motionOk) {
        sweep = finder.querySelector(".rate-card__sweep");
        if (!sweep) {
          sweep = document.createElement("span");
          sweep.className = "rate-card__sweep";
          sweep.setAttribute("aria-hidden", "true");
          finder.prepend(sweep);
        }

        if (tabsWrap) {
          slider = tabsWrap.querySelector(".tab-slider");
          if (!slider) {
            slider = document.createElement("span");
            slider.className = "tab-slider";
            slider.setAttribute("aria-hidden", "true");
            tabsWrap.prepend(slider);
          }
          tabsWrap.classList.add("has-slider");

          if (!isTouch()) {
            ghost = tabsWrap.querySelector(".tab-ghost");
            if (!ghost) {
              ghost = document.createElement("span");
              ghost.className = "tab-ghost";
              ghost.setAttribute("aria-hidden", "true");
              tabsWrap.prepend(ghost);
            }
            tabsWrap.classList.add("has-ghost");

            let hoveredTab = null;
            const hideGhost = () => {
              if (hoveredTab) {
                hoveredTab.classList.remove("is-hovered");
                hoveredTab = null;
              }
              ghost.classList.remove("is-shown");
            };
            const onTabOver = (e) => {
              const btn = e.target.closest("[data-dur-tab]");
              if (!btn || !tabsWrap.contains(btn)) return;
              if (btn.getAttribute("aria-pressed") === "true") {
                hideGhost();
                return;
              }
              if (hoveredTab && hoveredTab !== btn) hoveredTab.classList.remove("is-hovered");
              hoveredTab = btn;
              btn.classList.add("is-hovered");
              const x = btn.offsetLeft;
              const y = btn.offsetTop;
              const width = btn.offsetWidth;
              const height = btn.offsetHeight;
              if (!width || !height) return;
              if (!ghost.classList.contains("is-shown")) {
                gsap.set(ghost, { x, y, width, height });
                ghost.classList.add("is-shown");
              } else {
                gsap.to(ghost, { x, y, width, height, duration: 0.26, ease: ease.soft, overwrite: "auto" });
              }
            };
            tabsWrap.addEventListener("pointerover", onTabOver);
            tabsWrap.addEventListener("pointerleave", hideGhost);
            cleanups.push(() => {
              gsap.killTweensOf(ghost);
              hideGhost();
              tabsWrap.removeEventListener("pointerover", onTabOver);
              tabsWrap.removeEventListener("pointerleave", hideGhost);
            });
          }
        }
      }

      const fmt = (v) => `Rp${v.toLocaleString("id-ID")}`;

      const syncTabSlider = (animate) => {
        if (!motionOk || !slider || !tabsWrap) return;
        const activeBtn = tabs.find((b) => b.dataset.durTab === activeDur);
        if (!activeBtn) return;
        tabs.forEach((b) => b.classList.remove("is-hovered"));
        ghost?.classList.remove("is-shown");
        const x = activeBtn.offsetLeft;
        const y = activeBtn.offsetTop;
        const width = activeBtn.offsetWidth;
        const height = activeBtn.offsetHeight;
        if (!width || !height) return;
        if (animate && slider.dataset.ready === "1") {
          gsap.to(slider, { x, y, width, height, duration: 0.42, ease: ease.out, overwrite: "auto" });
        } else {
          gsap.set(slider, { x, y, width, height });
          slider.dataset.ready = "1";
        }
      };

      const triggerSweep = () => {
        if (!motionOk || !sweep) return;
        gsap.killTweensOf(sweep);
        gsap.fromTo(
          sweep,
          { scaleX: 0, transformOrigin: "left center", opacity: 1 },
          {
            scaleX: 1,
            duration: 0.32,
            ease: ease.out,
            onComplete: () => {
              gsap.to(sweep, {
                scaleX: 0,
                transformOrigin: "right center",
                opacity: 0,
                duration: 0.36,
                ease: ease.inOut,
              });
            },
          },
        );
      };

      const rollRate = (el, fromVal, toVal, prevTween, setTween) => {
        if (!el) return;
        if (hasBooted && motionOk && fromVal !== null && fromVal !== toVal) {
          if (prevTween) prevTween.kill();
          const c = { val: fromVal };
          const tw = gsap.to(c, {
            val: toVal,
            duration: 0.42,
            ease: ease.soft,
            onUpdate: () => {
              el.textContent = fmt(Math.round(c.val / 1000) * 1000);
            },
            onComplete: () => {
              el.textContent = fmt(toVal);
              setTween(null);
            },
          });
          setTween(tw);
          gsap.fromTo(
            el,
            { y: 5, opacity: 0.6 },
            { y: 0, opacity: 1, duration: 0.34, ease: ease.out, clearProps: "transform,opacity" },
          );
        } else {
          el.textContent = fmt(toVal);
        }
      };

      function render(dur, animate = true) {
        const changed = hasBooted && dur !== activeDur;
        activeDur = dur;
        const lang = window.ShinJoyI18n?.getLang() || "id";
        const guide = DATA.DURATION_GUIDES?.[lang]?.[dur] || DATA.DURATION_GUIDES?.id?.[dur];
        if (!guide) return;

        tabs.forEach((b) =>
          b.setAttribute("aria-pressed", String(b.dataset.durTab === dur)),
        );
        if (taglineEl) {
          taglineEl.textContent = guide.tagline;
          if (changed && animate && motionOk) {
            gsap.fromTo(
              taglineEl,
              { yPercent: 80, opacity: 0.15 },
              { yPercent: 0, opacity: 1, duration: 0.38, ease: ease.out, clearProps: "transform,opacity" },
            );
          }
        }
        if (phasesEl) {
          phasesEl.textContent = "";
          const builtRows = [];
          for (const [win, desc] of guide.phases) {
            const row = document.createElement("div");
            row.className = "rate-card__row rate-card__row--phase";
            const dt = document.createElement("dt");
            dt.textContent = win;
            const dd = document.createElement("dd");
            dd.textContent = desc;
            row.append(dt, dd);
            phasesEl.append(row);
            builtRows.push(row);
          }
          if (changed && animate && motionOk && builtRows.length) {
            gsap.fromTo(
              builtRows,
              { y: 12, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.38,
                stagger: 0.045,
                ease: ease.out,
                clearProps: "transform,opacity",
              },
            );
          }
        }

        const nextNezuko = DATA.PRICES.nezuko[dur];
        const nextVip = DATA.PRICES["nezuko-vip"][dur];
        rollRate(nezukoEl, lastNezuko, nextNezuko, nezukoTween, (tw) => {
          nezukoTween = tw;
        });
        rollRate(vipEl, lastVip, nextVip, vipTween, (tw) => {
          vipTween = tw;
        });
        lastNezuko = nextNezuko;
        lastVip = nextVip;

        if (ctaEl) ctaEl.href = `./?duration=${encodeURIComponent(dur)}#reservasi`;
        if (changed && animate) triggerSweep();
        syncTabSlider(changed && animate);
        hasBooted = true;
      }

      const onClick = (e) => {
        const btn = e.target.closest("[data-dur-tab]");
        if (!btn) return;
        render(btn.dataset.durTab, true);
      };
      const onLang = () => render(activeDur, false);
      const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => syncTabSlider(false)) : null;
      if (ro && tabsWrap && motionOk) ro.observe(tabsWrap);
      let alive = true;
      document.fonts?.ready?.then(() => {
        if (alive) syncTabSlider(false);
      });

      finder.addEventListener("click", onClick);
      document.addEventListener("shinjoy:langchange", onLang);
      render(activeDur, false);

      cleanups.push(() => {
        alive = false;
        ro?.disconnect();
        nezukoTween?.kill();
        vipTween?.kill();
        if (sweep) gsap.killTweensOf(sweep);
        finder.removeEventListener("click", onClick);
        document.removeEventListener("shinjoy:langchange", onLang);
      });
    }

    // Duration Tempo List: gliding hover rail + scroll-drawn progress bars
    const tempoList = root.querySelector("[data-tempo-list]");
    if (tempoList && motionOk) {
      if (!isTouch()) {
        let rail = tempoList.querySelector(".tempo-rail");
        if (!rail) {
          rail = document.createElement("span");
          rail.className = "tempo-rail";
          rail.setAttribute("aria-hidden", "true");
          tempoList.prepend(rail);
        }
        const moveRail = (row) => {
          const li = row?.closest("li");
          if (!li) return;
          const x = li.offsetLeft;
          const y = li.offsetTop;
          const width = li.offsetWidth;
          const height = li.offsetHeight;
          if (!width || !height) return;
          if (!rail.classList.contains("is-shown")) {
            gsap.set(rail, { x, y, width, height });
            rail.classList.add("is-shown");
          } else {
            gsap.to(rail, { x, y, width, height, duration: 0.28, ease: ease.soft, overwrite: "auto" });
          }
        };
        const hideRail = () => rail.classList.remove("is-shown");
        const onOver = (e) => {
          const row = e.target.closest(".tempo-row");
          if (row && tempoList.contains(row)) moveRail(row);
        };
        const onFocus = (e) => {
          const row = e.target.closest(".tempo-row");
          if (row && tempoList.contains(row)) moveRail(row);
        };
        tempoList.addEventListener("pointerover", onOver);
        tempoList.addEventListener("focusin", onFocus);
        tempoList.addEventListener("pointerleave", hideRail);
        cleanups.push(() => {
          gsap.killTweensOf(rail);
          hideRail();
          tempoList.removeEventListener("pointerover", onOver);
          tempoList.removeEventListener("focusin", onFocus);
          tempoList.removeEventListener("pointerleave", hideRail);
        });
      }

      if (ScrollTrigger) {
        const fills = Array.from(tempoList.querySelectorAll(".tempo-row__fill"));
        if (fills.length) {
          gsap.set(fills, { scaleX: 0 });
          const st = ScrollTrigger.create({
            trigger: tempoList,
            start: "top 86%",
            once: true,
            onEnter: () => {
              gsap.to(fills, {
                scaleX: 1,
                duration: 0.82,
                stagger: 0.08,
                ease: ease.out,
                clearProps: "transform",
              });
            },
          });
          cleanups.push(() => st.kill());
        }
      }
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }

  /* 6D. About Sticky Portrait Shutter Stage, Gliding Roster Rail & Principles */
  function initRosterStage(root) {
    const cleanups = [];
    const motionOk = !prefersReducedMotion();

    // Philosophy Principles gliding rail
    const principleList = root.querySelector("[data-principle-list]");
    if (principleList && motionOk && !isTouch()) {
      let pRail = principleList.querySelector(".principle-rail");
      if (!pRail) {
        pRail = document.createElement("span");
        pRail.className = "principle-rail";
        pRail.setAttribute("aria-hidden", "true");
        principleList.prepend(pRail);
      }
      const onOver = (e) => {
        const row = e.target.closest(".principle-row");
        if (!row || !principleList.contains(row)) return;
        const x = row.offsetLeft;
        const y = row.offsetTop;
        const width = row.offsetWidth;
        const height = row.offsetHeight;
        if (!width || !height) return;
        if (!pRail.classList.contains("is-shown")) {
          gsap.set(pRail, { x, y, width, height });
          pRail.classList.add("is-shown");
        } else {
          gsap.to(pRail, { x, y, width, height, duration: 0.28, ease: ease.soft, overwrite: "auto" });
        }
      };
      const onLeave = () => pRail.classList.remove("is-shown");
      principleList.addEventListener("pointerover", onOver);
      principleList.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        gsap.killTweensOf(pRail);
        onLeave();
        principleList.removeEventListener("pointerover", onOver);
        principleList.removeEventListener("pointerleave", onLeave);
      });
    }

    // Cadence 3-step top hairline scroll draw
    const cadenceGrid = root.querySelector("[data-cadence-grid]");
    if (cadenceGrid && motionOk && ScrollTrigger) {
      const rules = Array.from(cadenceGrid.querySelectorAll(".cadence-step__rule"));
      if (rules.length) {
        gsap.set(rules, { scaleX: 0, transformOrigin: "left center" });
        const st = ScrollTrigger.create({
          trigger: cadenceGrid,
          start: "top 86%",
          once: true,
          onEnter: () => {
            gsap.to(rules, {
              scaleX: 1,
              duration: 0.78,
              stagger: 0.12,
              ease: ease.out,
              clearProps: "transform",
            });
          },
        });
        cleanups.push(() => st.kill());
      }
    }

    const list = root.querySelector("[data-roster-index]");
    const stage = root.querySelector("[data-roster-stage]");
    if (!list || !stage) {
      return () => cleanups.forEach((fn) => fn());
    }

    const img = stage.querySelector("[data-stage-img]");
    const underImg = stage.querySelector("[data-stage-under]");
    const folio = stage.querySelector("[data-stage-folio]");
    const initialEl = stage.querySelector("[data-stage-initial]");
    const nameEl = stage.querySelector("[data-stage-name]");
    const numEl = stage.querySelector("[data-stage-num]");
    const specEl = stage.querySelector("[data-stage-spec]");
    const ctaEl = stage.querySelector("[data-stage-cta]");
    const rows = Array.from(list.querySelectorAll("a[data-name]"));

    let activeRow = rows[0] || null;
    let currentSrc = img?.getAttribute("src") || "";
    let rosterRail = null;

    if (motionOk && window.matchMedia("(min-width: 981px)").matches) {
      rosterRail = list.querySelector(".roster-rail");
      if (!rosterRail) {
        rosterRail = document.createElement("span");
        rosterRail.className = "roster-rail";
        rosterRail.setAttribute("aria-hidden", "true");
        list.prepend(rosterRail);
      }
      list.classList.add("has-rail");
    }

    const syncRosterRail = (row, animate) => {
      if (!rosterRail || !row) return;
      const li = row.closest(".roster-row");
      if (!li) return;
      const x = li.offsetLeft;
      const y = li.offsetTop;
      const width = li.offsetWidth;
      const height = li.offsetHeight;
      if (!width || !height) return;
      if (animate && rosterRail.dataset.ready === "1") {
        gsap.to(rosterRail, { x, y, width, height, duration: 0.3, ease: ease.out, overwrite: "auto" });
      } else {
        gsap.set(rosterRail, { x, y, width, height });
        rosterRail.dataset.ready = "1";
      }
    };

    function updateStage(row, animate = true) {
      if (!row) return;
      const changed = row !== activeRow;
      activeRow = row;
      rows.forEach((r) => {
        if (r === row) r.setAttribute("data-active", "true");
        else r.removeAttribute("data-active");
      });
      syncRosterRail(row, animate);

      const name = row.dataset.name || "Lissa";
      const src = row.dataset.preview || "";
      const num = row.querySelector(".roster-row__num")?.textContent?.trim() || "01";
      const spec = row.querySelector(".roster-row__spec")?.textContent?.trim() || "";

      if (nameEl) nameEl.textContent = name;
      if (numEl) numEl.textContent = `${num} / 14`;
      if (specEl) specEl.textContent = spec;
      if (ctaEl) ctaEl.href = `./?therapist=${encodeURIComponent(name)}#reservasi`;

      if (changed && animate && motionOk) {
        const metaEls = [nameEl, numEl, specEl].filter(Boolean);
        gsap.fromTo(
          metaEls,
          { yPercent: 100, opacity: 0.2 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.03,
            ease: ease.out,
            clearProps: "transform,opacity",
            overwrite: true,
          },
        );
      }

      if (src && img && folio) {
        if (currentSrc !== src) {
          if (underImg && currentSrc) {
            underImg.src = currentSrc;
            underImg.hidden = false;
          }
          currentSrc = src;
          img.src = src;
          img.alt = `Potret studio ${name}, terapis Shin Joy Spa`;
          if (animate && motionOk) {
            gsap.killTweensOf(img);
            gsap.fromTo(
              img,
              { clipPath: "inset(100% 0% 0% 0%)", scale: 1.09 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                duration: 0.54,
                ease: ease.out,
                clearProps: "clipPath,transform",
              },
            );
          }
        }
        img.hidden = false;
        folio.hidden = true;
      } else if (img && folio) {
        img.hidden = true;
        if (underImg) underImg.hidden = true;
        folio.hidden = false;
        if (initialEl) initialEl.textContent = name.slice(0, 2).toUpperCase();
        if (animate && motionOk) {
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
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => syncRosterRail(activeRow, false)) : null;
    if (ro && rosterRail) ro.observe(list);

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

    cleanups.push(() => {
      ro?.disconnect();
      if (rosterRail) gsap.killTweensOf(rosterRail);
      if (img) gsap.killTweensOf(img);
      if (warmTimer) window.clearTimeout(warmTimer);
      rows.forEach((a) => {
        a.removeEventListener("pointerenter", onEnter);
        a.removeEventListener("focus", onEnter);
      });
      document.removeEventListener("shinjoy:langchange", onLang);
    });

    return () => cleanups.forEach((fn) => fn());
  }

  /* 6E. FAQ Smooth GSAP Accordions, Expand/Collapse Wave & Scrollspy Rail */
  function initFaq(root) {
    const scope = root.querySelector("[data-faq-root]");
    const btn = root.querySelector("[data-faq-toggle-all]");
    const labelEl = btn?.querySelector("[data-faq-toggle-label]") || btn;
    if (!scope || !btn) return () => {};

    const cleanups = [];
    const motionOk = !prefersReducedMotion();
    const detailsEls = Array.from(scope.querySelectorAll("details"));
    const animState = new WeakMap();

    const syncLabel = () => {
      const allOpen = detailsEls.length > 0 && detailsEls.every((d) => d.open);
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

    const setDetailState = (d, openTarget, delay = 0) => {
      const body = d.querySelector(".accordion__body");
      if (!motionOk || !body) {
        d.open = openTarget;
        syncLabel();
        return;
      }
      const prevTw = animState.get(d);
      if (prevTw) prevTw.kill();

      if (openTarget) {
        if (d.open) return;
        d.open = true;
        const fullH = body.scrollHeight;
        const tw = gsap.fromTo(
          body,
          { height: 0, opacity: 0, y: 8 },
          {
            height: fullH,
            opacity: 1,
            y: 0,
            duration: 0.4,
            delay,
            ease: ease.out,
            onComplete: () => {
              gsap.set(body, { clearProps: "height,opacity,transform" });
              animState.delete(d);
              ScrollTrigger?.refresh();
            },
          },
        );
        animState.set(d, tw);
        syncLabel();
      } else {
        if (!d.open) return;
        const startH = body.offsetHeight;
        const tw = gsap.fromTo(
          body,
          { height: startH, opacity: 1, y: 0 },
          {
            height: 0,
            opacity: 0,
            y: -4,
            duration: 0.28,
            delay,
            ease: ease.inOut,
            onComplete: () => {
              d.open = false;
              gsap.set(body, { clearProps: "height,opacity,transform" });
              animState.delete(d);
              syncLabel();
              ScrollTrigger?.refresh();
            },
          },
        );
        animState.set(d, tw);
      }
    };

    const onSummaryClick = (e) => {
      const summary = e.target.closest("summary");
      if (!summary || !scope.contains(summary)) return;
      const d = summary.parentElement;
      if (!(d instanceof HTMLDetailsElement)) return;
      if (!motionOk) return;
      e.preventDefault();
      setDetailState(d, !d.open, 0);
    };

    const onToggleAllClick = () => {
      const expand = btn.getAttribute("aria-expanded") !== "true";
      detailsEls.forEach((d, idx) => {
        if (d.open !== expand) {
          setDetailState(d, expand, motionOk ? idx * 0.03 : 0);
        }
      });
      if (!motionOk) syncLabel();
    };

    const onToggle = (e) => {
      if (e.target instanceof HTMLDetailsElement) syncLabel();
    };

    // Sidebar Scrollspy + Gliding Active Rail
    const faqNav = scope.querySelector("[data-faq-nav]");
    if (faqNav) {
      const navLinks = Array.from(faqNav.querySelectorAll("[data-faq-target]"));
      const sections = Array.from(scope.querySelectorAll("[data-faq-section]"));
      let currentLink = navLinks[0] || null;
      let navRail = null;

      if (motionOk) {
        navRail = faqNav.querySelector(".faq-nav__rail");
        if (!navRail) {
          navRail = document.createElement("span");
          navRail.className = "faq-nav__rail";
          navRail.setAttribute("aria-hidden", "true");
          faqNav.prepend(navRail);
        }
      }

      const syncNavRail = (linkEl, animate) => {
        if (!navRail || !linkEl) return;
        const x = linkEl.offsetLeft;
        const y = linkEl.offsetTop;
        const width = linkEl.offsetWidth;
        const height = linkEl.offsetHeight;
        if (!width || !height) return;
        if (animate && navRail.dataset.ready === "1") {
          gsap.to(navRail, { x, y, width, height, duration: 0.34, ease: ease.out, overwrite: "auto" });
        } else {
          gsap.set(navRail, { x, y, width, height });
          navRail.dataset.ready = "1";
        }
      };

      const setActiveSection = (id, animate = true) => {
        const match = navLinks.find((l) => l.dataset.faqTarget === id);
        if (!match) return;
        currentLink = match;
        navLinks.forEach((l) => l.classList.toggle("is-current", l === match));
        syncNavRail(match, animate);
      };

      if (ScrollTrigger && sections.length) {
        sections.forEach((sec) => {
          const st = ScrollTrigger.create({
            trigger: sec,
            start: "top 46%",
            end: "bottom 46%",
            onEnter: () => setActiveSection(sec.id, true),
            onEnterBack: () => setActiveSection(sec.id, true),
          });
          cleanups.push(() => st.kill());
        });
      }

      const onNavClick = (e) => {
        const a = e.target.closest("[data-faq-target]");
        if (!a) return;
        e.preventDefault();
        setActiveSection(a.dataset.faqTarget, true);
        scrollToHash(`#${a.dataset.faqTarget}`);
      };

      const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => syncNavRail(currentLink, false)) : null;
      if (ro && navRail) ro.observe(faqNav);
      faqNav.addEventListener("click", onNavClick);
      syncNavRail(currentLink, false);

      cleanups.push(() => {
        ro?.disconnect();
        if (navRail) gsap.killTweensOf(navRail);
        faqNav.removeEventListener("click", onNavClick);
      });
    }

    scope.addEventListener("click", onSummaryClick);
    btn.addEventListener("click", onToggleAllClick);
    scope.addEventListener("toggle", onToggle, true);
    document.addEventListener("shinjoy:langchange", syncLabel);
    syncLabel();

    return () => {
      cleanups.forEach((fn) => fn());
      detailsEls.forEach((d) => animState.get(d)?.kill());
      scope.removeEventListener("click", onSummaryClick);
      btn.removeEventListener("click", onToggleAllClick);
      scope.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("shinjoy:langchange", syncLabel);
    };
  }

  /* 6F. Contact WhatsApp Quick Composer, Topic Combobox & Preview Sheen */
  function initContactComposer(root) {
    const form = root.querySelector("[data-contact-form]");
    if (!form) return () => {};

    const cleanups = [];
    const motionOk = !prefersReducedMotion();

    const topicSel = form.querySelector("#contact-topic");
    const nameIn = form.querySelector("#contact-name");
    const nameField = form.querySelector("[data-contact-name-field]");
    const nameStatus = form.querySelector("[data-contact-name-status]");
    const msgIn = form.querySelector("#contact-message");
    const msgField = form.querySelector("[data-contact-msg-field]");
    const msgStatus = form.querySelector("[data-contact-msg-status]");
    const msgErrorEl = form.querySelector("#contact-message-error");
    const previewCard = root.querySelector("[data-contact-card]");
    const previewEl = root.querySelector("[data-contact-preview]");
    const waLink = root.querySelector("[data-contact-wa]");
    const copyDraftBtn = root.querySelector("[data-copy-draft]");
    let showEmptyError = false;
    let hasBooted = false;
    let lastTopic = null;
    let sweepEl = null;

    const TOPICS = {
      id: {
        availability: "Cek ruang kosong hari ini",
        package: "Tanya paket Nezuko & Nezuko VIP",
        directions: "Tanya lokasi Jl. Terusan Batu Bara No. 12, Lantai 2",
        other: "Pertanyaan lain",
      },
      en: {
        availability: "Check room availability today",
        package: "Ask about Nezuko & Nezuko VIP",
        directions: "Directions to Jl. Terusan Batu Bara No. 12, 2nd Floor",
        other: "Other question",
      },
    };

    // Dark preview card pointer lacquer sheen + top confirmation sweep
    if (motionOk && previewCard) {
      sweepEl = previewCard.querySelector(".slip__sweep");
      if (!sweepEl) {
        sweepEl = document.createElement("span");
        sweepEl.className = "slip__sweep";
        sweepEl.setAttribute("aria-hidden", "true");
        previewCard.prepend(sweepEl);
      }

      if (!isTouch()) {
        let sheenEl = previewCard.querySelector(".slip__sheen");
        if (!sheenEl) {
          sheenEl = document.createElement("span");
          sheenEl.className = "slip__sheen";
          sheenEl.setAttribute("aria-hidden", "true");
          previewCard.prepend(sheenEl);
        }
        const sheen = { x: 50, y: 24 };
        const paintSheen = () => {
          previewCard.style.setProperty("--slip-mx", `${sheen.x.toFixed(1)}px`);
          previewCard.style.setProperty("--slip-my", `${sheen.y.toFixed(1)}px`);
        };
        const onEnter = (e) => {
          const rect = previewCard.getBoundingClientRect();
          sheen.x = e.clientX - rect.left;
          sheen.y = e.clientY - rect.top;
          paintSheen();
          previewCard.classList.add("is-lit");
        };
        const onMove = (e) => {
          const rect = previewCard.getBoundingClientRect();
          gsap.to(sheen, {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            duration: 0.28,
            ease: "power3.out",
            overwrite: true,
            onUpdate: paintSheen,
          });
        };
        const onLeave = () => previewCard.classList.remove("is-lit");
        previewCard.addEventListener("pointerenter", onEnter);
        previewCard.addEventListener("pointermove", onMove);
        previewCard.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          gsap.killTweensOf(sheen);
          previewCard.classList.remove("is-lit");
          previewCard.removeEventListener("pointerenter", onEnter);
          previewCard.removeEventListener("pointermove", onMove);
          previewCard.removeEventListener("pointerleave", onLeave);
        });
      }
    }

    const triggerSweep = () => {
      if (!motionOk || !sweepEl) return;
      gsap.killTweensOf(sweepEl);
      gsap.fromTo(
        sweepEl,
        { scaleX: 0, transformOrigin: "left center", opacity: 1 },
        {
          scaleX: 1,
          duration: 0.32,
          ease: ease.out,
          onComplete: () => {
            gsap.to(sweepEl, {
              scaleX: 0,
              transformOrigin: "right center",
              opacity: 0,
              duration: 0.36,
              ease: ease.inOut,
            });
          },
        },
      );
    };

    // Architectural Topic Combobox Picker enhancing #contact-topic
    let syncTopicPicker = () => {};
    if (topicSel) {
      const wrap = topicSel.closest(".select-wrap");
      const field = topicSel.closest(".field");
      const labelId = "label-contact-topic";
      const listId = "picker-list-topic";
      const valId = "picker-list-topic-val";
      if (wrap && field) {
        wrap.classList.add("is-enhanced");
        topicSel.tabIndex = -1;
        topicSel.setAttribute("aria-hidden", "true");

        const picker = document.createElement("div");
        picker.className = "picker picker--topic";

        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "picker__trigger";
        trigger.setAttribute("role", "combobox");
        trigger.setAttribute("aria-haspopup", "listbox");
        trigger.setAttribute("aria-expanded", "false");
        trigger.setAttribute("aria-controls", listId);
        trigger.setAttribute("aria-labelledby", `${labelId} ${valId}`);

        const valMask = document.createElement("span");
        valMask.className = "picker__value-mask";
        const valSpan = document.createElement("span");
        valSpan.id = valId;
        valSpan.className = "picker__value";
        valMask.append(valSpan);

        const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        chevron.setAttribute("class", "picker__chevron");
        chevron.setAttribute("viewBox", "0 0 14 14");
        chevron.setAttribute("fill", "none");
        chevron.setAttribute("stroke", "currentColor");
        chevron.setAttribute("stroke-width", "1.5");
        chevron.setAttribute("stroke-linecap", "round");
        chevron.setAttribute("stroke-linejoin", "round");
        chevron.setAttribute("aria-hidden", "true");
        const cPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        cPath.setAttribute("d", "M3 5l4 4 4-4");
        chevron.append(cPath);
        trigger.append(valMask, chevron);

        const panel = document.createElement("div");
        panel.className = "picker__panel";
        panel.hidden = true;

        const list = document.createElement("div");
        list.id = listId;
        list.className = "picker__list";
        list.setAttribute("role", "listbox");
        list.setAttribute("aria-labelledby", labelId);
        list.setAttribute("data-lenis-prevent", "");

        let rail = null;
        if (motionOk && !isTouch()) {
          rail = document.createElement("span");
          rail.className = "picker__rail";
          rail.setAttribute("aria-hidden", "true");
          list.append(rail);
        }

        panel.append(list);
        picker.append(trigger, panel);
        wrap.append(picker);

        const optionEls = [];
        let isOpen = false;
        let lastValText = null;

        const hideRail = () => rail?.classList.remove("is-shown");
        const moveRail = (opt) => {
          if (!rail || !opt) return;
          const x = opt.offsetLeft;
          const y = opt.offsetTop;
          const width = opt.offsetWidth;
          const height = opt.offsetHeight;
          if (!width || !height) return;
          if (!rail.classList.contains("is-shown")) {
            gsap.set(rail, { x, y, width, height });
            rail.classList.add("is-shown");
          } else {
            gsap.to(rail, { x, y, width, height, duration: 0.22, ease: ease.soft, overwrite: "auto" });
          }
        };

        const close = ({ restoreFocus = false, immediate = false } = {}) => {
          if (!isOpen) return;
          isOpen = false;
          trigger.setAttribute("aria-expanded", "false");
          wrap.classList.remove("is-open");
          field.classList.remove("is-open");
          hideRail();
          gsap.killTweensOf(panel);
          if (motionOk && !immediate) {
            gsap.to(panel, {
              clipPath: "inset(0% 0% 100% 0%)",
              opacity: 0,
              duration: 0.18,
              ease: ease.inOut,
              onComplete: () => {
                if (!isOpen) {
                  panel.hidden = true;
                  gsap.set(panel, { clearProps: "clipPath,opacity" });
                }
              },
            });
          } else {
            panel.hidden = true;
            gsap.set(panel, { clearProps: "clipPath,opacity" });
          }
          if (restoreFocus) trigger.focus();
        };

        const open = (focusSelected = false) => {
          if (isOpen) return;
          isOpen = true;
          trigger.setAttribute("aria-expanded", "true");
          wrap.classList.add("is-open");
          field.classList.add("is-open");
          gsap.killTweensOf(panel);
          panel.hidden = false;
          if (motionOk) {
            gsap.fromTo(
              panel,
              { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.5 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.34,
                ease: ease.out,
                clearProps: "clipPath,opacity",
              },
            );
            gsap.fromTo(
              optionEls,
              { y: 8, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.26,
                stagger: 0.025,
                ease: ease.out,
                clearProps: "transform,opacity",
              },
            );
          }
          const cur = optionEls.find((o) => o.getAttribute("aria-selected") === "true") || optionEls[0];
          if (focusSelected && cur) cur.focus();
        };

        const choose = (val) => {
          const changed = topicSel.value !== val;
          topicSel.value = val;
          close({ restoreFocus: true });
          if (changed) topicSel.dispatchEvent(new Event("change", { bubbles: true }));
        };

        syncTopicPicker = (lang, animate) => {
          const map = TOPICS[lang] || TOPICS.id;
          if (optionEls.length === 0 || picker.dataset.lang !== lang) {
            optionEls.forEach((o) => o.remove());
            optionEls.length = 0;
            for (const [k, label] of Object.entries(map)) {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "picker__opt picker__opt--topic";
              btn.setAttribute("role", "option");
              btn.dataset.value = k;
              btn.setAttribute("aria-selected", String(topicSel.value === k));
              const txt = document.createElement("span");
              txt.textContent = label;
              const mark = document.createElement("span");
              mark.className = "picker__opt-mark";
              mark.setAttribute("aria-hidden", "true");
              btn.append(txt, mark);
              list.append(btn);
              optionEls.push(btn);
            }
            picker.dataset.lang = lang;
          }
          const curKey = topicSel.value || "availability";
          const curText = map[curKey] || map.availability;
          const textChanged = animate && lastValText !== null && lastValText !== curText;
          lastValText = curText;
          valSpan.textContent = curText;
          if (textChanged && motionOk) {
            gsap.fromTo(
              valSpan,
              { yPercent: 105, opacity: 0.25 },
              { yPercent: 0, opacity: 1, duration: 0.34, ease: ease.out, clearProps: "transform,opacity" },
            );
          }
          optionEls.forEach((o) =>
            o.setAttribute("aria-selected", String(o.dataset.value === curKey)),
          );
        };

        const onTriggerClick = () => (isOpen ? close() : open(false));
        const onTriggerKey = (e) => {
          if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
            e.preventDefault();
            if (isOpen) close();
            else open(true);
          } else if (e.key === "Escape" && isOpen) {
            e.preventDefault();
            close({ restoreFocus: true });
          }
        };
        const onListClick = (e) => {
          const opt = e.target.closest(".picker__opt");
          if (opt && list.contains(opt)) choose(opt.dataset.value || "availability");
        };
        const onListOver = (e) => {
          const opt = e.target.closest(".picker__opt");
          if (opt && list.contains(opt)) moveRail(opt);
        };
        const onListKey = (e) => {
          const idx = optionEls.indexOf(document.activeElement);
          if (e.key === "Escape") {
            e.preventDefault();
            close({ restoreFocus: true });
          } else if (e.key === "Tab") {
            close({ immediate: true });
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            optionEls[Math.min(optionEls.length - 1, (idx < 0 ? 0 : idx) + 1)]?.focus();
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            optionEls[Math.max(0, (idx < 0 ? 0 : idx) - 1)]?.focus();
          } else if (e.key === "Home") {
            e.preventDefault();
            optionEls[0]?.focus();
          } else if (e.key === "End") {
            e.preventDefault();
            optionEls[optionEls.length - 1]?.focus();
          } else if (e.key === "Enter" || e.key === " ") {
            const opt = document.activeElement?.closest?.(".picker__opt");
            if (opt && list.contains(opt)) {
              e.preventDefault();
              choose(opt.dataset.value || "availability");
            }
          }
        };
        const onOutside = (e) => {
          if (isOpen && !picker.contains(e.target)) close();
        };
        const labelEl = document.getElementById(labelId);
        const onLabelClick = (e) => {
          e.preventDefault();
          trigger.focus();
          if (isOpen) close();
          else open(false);
        };

        trigger.addEventListener("click", onTriggerClick);
        trigger.addEventListener("keydown", onTriggerKey);
        list.addEventListener("click", onListClick);
        list.addEventListener("pointerover", onListOver);
        list.addEventListener("focusin", onListOver);
        list.addEventListener("pointerleave", hideRail);
        list.addEventListener("keydown", onListKey);
        document.addEventListener("pointerdown", onOutside);
        labelEl?.addEventListener("click", onLabelClick);

        cleanups.push(() => {
          close({ immediate: true });
          gsap.killTweensOf(panel);
          if (rail) gsap.killTweensOf(rail);
          trigger.removeEventListener("click", onTriggerClick);
          trigger.removeEventListener("keydown", onTriggerKey);
          list.removeEventListener("click", onListClick);
          list.removeEventListener("pointerover", onListOver);
          list.removeEventListener("focusin", onListOver);
          list.removeEventListener("pointerleave", hideRail);
          list.removeEventListener("keydown", onListKey);
          document.removeEventListener("pointerdown", onOutside);
          labelEl?.removeEventListener("click", onLabelClick);
          picker.remove();
          wrap.classList.remove("is-enhanced", "is-open");
          field.classList.remove("is-open");
          topicSel.removeAttribute("aria-hidden");
          topicSel.tabIndex = 0;
        });
      }
    }

    function syncValidation(lang, body) {
      if (body) showEmptyError = false;
      const invalid = showEmptyError && !body;
      if (msgIn) msgIn.setAttribute("aria-invalid", String(invalid));
      if (msgErrorEl) {
        if (invalid) {
          msgErrorEl.textContent =
            lang === "en"
              ? "Write a short note or preferred visit time before opening WhatsApp."
              : "Tulis pesan singkat atau jam kunjungan yang diinginkan sebelum membuka WhatsApp.";
          msgErrorEl.hidden = false;
        } else {
          msgErrorEl.textContent = "";
          msgErrorEl.hidden = true;
        }
      }
    }

    let lastDraftText = "";
    function update() {
      const lang = window.ShinJoyI18n?.getLang() || "id";
      const key = topicSel?.value || "availability";
      const topic = TOPICS[lang]?.[key] || TOPICS.id[key];
      const name = nameIn?.value.trim() || "";
      const body = msgIn?.value.trim() || "";

      syncValidation(lang, body);
      syncTopicPicker(lang, hasBooted);

      if (nameField) nameField.classList.toggle("has-value", Boolean(name));
      if (nameStatus) nameStatus.textContent = lang === "en" ? "Noted" : "Tercatat";
      if (msgField) msgField.classList.toggle("has-value", Boolean(body));
      if (msgStatus) msgStatus.textContent = lang === "en" ? "Ready" : "Siap";

      const lines =
        lang === "en"
          ? ["Hello Shin Joy Spa Malang,", "", `Topic: ${topic}`]
          : ["Halo Shin Joy Spa Malang,", "", `Topik: ${topic}`];
      if (name) lines.push(lang === "en" ? `Name: ${name}` : `Nama: ${name}`);
      if (body) lines.push("", body);
      lines.push("", lang === "en" ? "Thank you." : "Terima kasih.");

      const text = lines.join("\n");
      const topicChanged = hasBooted && lastTopic !== null && lastTopic !== key;
      lastTopic = key;
      lastDraftText = text;

      if (previewEl) {
        previewEl.textContent = text;
        if (topicChanged && motionOk) {
          gsap.fromTo(
            previewEl,
            { y: 5, opacity: 0.7 },
            { y: 0, opacity: 1, duration: 0.34, ease: ease.out, clearProps: "transform,opacity" },
          );
        }
      }
      if (topicChanged) triggerSweep();
      if (waLink) {
        waLink.href = `https://wa.me/${DATA.WA_NUMBER}?text=${encodeURIComponent(text)}`;
      }
      hasBooted = true;
    }

    const onWaClick = (e) => {
      if (!msgIn) return;
      if (!msgIn.value.trim()) {
        e.preventDefault();
        showEmptyError = true;
        update();
        msgIn.focus();
      }
    };

    const onCopyDraft = () => {
      if (!lastDraftText) return;
      copyToClipboard(lastDraftText);
      triggerSweep();
    };

    form.addEventListener("input", update);
    form.addEventListener("change", update);
    waLink?.addEventListener("click", onWaClick);
    copyDraftBtn?.addEventListener("click", onCopyDraft);
    document.addEventListener("shinjoy:langchange", update);
    update();

    return () => {
      cleanups.forEach((fn) => fn());
      if (sweepEl) gsap.killTweensOf(sweepEl);
      form.removeEventListener("input", update);
      form.removeEventListener("change", update);
      waLink?.removeEventListener("click", onWaClick);
      copyDraftBtn?.removeEventListener("click", onCopyDraft);
      document.removeEventListener("shinjoy:langchange", update);
    };
  }

  /* 6G. Duo Studio Scroll Depth Parallax & Click-to-Copy Toast */
  let toastTimer = null;
  function showCopyToast(customLabel) {
    let toast = document.getElementById("copy-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "copy-toast";
      toast.className = "copy-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.append(toast);
    }
    const lang = window.ShinJoyI18n?.getLang() || "id";
    toast.textContent =
      customLabel ||
      (lang === "en" ? "Copied to clipboard" : "Disalin ke clipboard");
    toast.classList.add("is-shown");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-shown");
    }, 2300);
  }

  function copyToClipboard(text) {
    const done = () => showCopyToast();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;opacity:0;pointer-events:none;";
        document.body.append(ta);
        ta.select();
        try {
          document.execCommand("copy");
        } catch {}
        ta.remove();
        done();
      });
    } else {
      done();
    }
  }

  function initCopyButtons(root) {
    const onClick = (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn || !root.contains(btn)) return;
      const val = btn.dataset.copy;
      if (val) copyToClipboard(val);
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }

  function initScrollParallax(root) {
    if (prefersReducedMotion() || !ScrollTrigger) return () => {};
    const frames = Array.from(root.querySelectorAll("[data-parallax]"));
    if (!frames.length) return () => {};
    const triggers = [];
    for (const frame of frames) {
      const img = frame.querySelector("img");
      if (!img) continue;
      const tw = gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.12 },
        {
          yPercent: 6,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      if (tw.scrollTrigger) triggers.push(tw.scrollTrigger);
    }
    return () => {
      triggers.forEach((st) => st.kill());
    };
  }

  /* 6H. Persistent Footer (Exo Ape Awwwards Reference: Curtain Parallax, Masked Reveal & Sculpture Drift) */
  let footerBooted = false;
  function initFooterPersistent() {
    if (footerBooted) return;
    const footer = document.querySelector("[data-footer]");
    if (!footer) return;
    footerBooted = true;

    // Persistent click-to-copy (WhatsApp number) & smooth back-to-top
    footer.addEventListener("click", (e) => {
      const topBtn = e.target.closest("[data-back-to-top]");
      if (topBtn) {
        e.preventDefault();
        if (lenis && !prefersReducedMotion()) {
          lenis.scrollTo(0, { duration: 1.05 });
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
        }
        return;
      }
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        const val = copyBtn.dataset.copy;
        if (val) copyToClipboard(val);
      }
    });

    if (prefersReducedMotion()) return;

    // Quiet living stone drift + gentle pointer parallax on the upper-right sculpture (paused offscreen)
    const sculpture = footer.querySelector(".footer__sculpture");
    if (sculpture) {
      const drift = gsap.to(sculpture, {
        y: -7,
        rotation: 0.45,
        duration: 6.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        paused: true,
      });

      const io =
        typeof IntersectionObserver === "function"
          ? new IntersectionObserver(
              (entries) => {
                const visible = entries.some((en) => en.isIntersecting);
                if (visible && !document.hidden) drift.play();
                else drift.pause();
              },
              { rootMargin: "120px 0px" },
            )
          : null;
      if (io) io.observe(footer);
      else drift.play();

      if (!isTouch()) {
        const quickX = gsap.quickTo(sculpture, "x", { duration: 0.9, ease: "power3.out" });
        footer.addEventListener("pointermove", (e) => {
          const r = footer.getBoundingClientRect();
          if (r.width <= 0) return;
          const nx = (e.clientX - r.left) / r.width - 0.5;
          quickX(nx * -18);
        });
        footer.addEventListener("pointerleave", () => {
          quickX(0);
        });
      }
    }
  }

  function initFooterReveal() {
    if (prefersReducedMotion() || !ScrollTrigger) return () => {};
    const footer = document.querySelector("[data-footer]");
    if (!footer) return () => {};

    const container = footer.querySelector("[data-footer-container]");
    const backdrop = footer.querySelector("[data-footer-backdrop]");
    const lines = Array.from(footer.querySelectorAll("[data-footer-line]"));
    const body = footer.querySelector("[data-footer-body]");
    const divider = footer.querySelector("[data-footer-divider]");
    if (!container) return () => {};

    const triggers = [];
    const cleanTargets = [container, backdrop, ...lines, body, divider].filter(Boolean);

    // 1. Exo Ape's 0.5x weighted curtain parallax as the page uncovers the footer
    const isShortPage =
      document.documentElement.scrollHeight <= window.innerHeight + footer.offsetHeight * 0.4;
    if (!isShortPage) {
      const containerParallax = gsap.fromTo(
        container,
        { yPercent: -22 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
      if (containerParallax.scrollTrigger) triggers.push(containerParallax.scrollTrigger);

      if (backdrop) {
        const backdropParallax = gsap.fromTo(
          backdrop,
          { yPercent: -30, scale: 1.05 },
          {
            yPercent: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
        if (backdropParallax.scrollTrigger) triggers.push(backdropParallax.scrollTrigger);
      }
    }

    // 2. Exo Ape's masked 2-line title reveal, body lift, and hairline rule draw
    const alreadyVisible = footer.getBoundingClientRect().top <= window.innerHeight * 0.9;
    if (alreadyVisible) {
      gsap.set(lines, { clearProps: "transform,opacity" });
      if (body) gsap.set(body, { clearProps: "transform,opacity" });
      if (divider) gsap.set(divider, { clearProps: "transform" });
    } else {
      gsap.set(lines, { yPercent: 108, rotate: 2.2 });
      if (body) gsap.set(body, { y: 18, opacity: 0 });
      if (divider) gsap.set(divider, { scaleX: 0 });

      let played = false;
      const play = () => {
        if (played) return;
        played = true;
        gsap.to(lines, {
          yPercent: 0,
          rotate: 0,
          duration: 0.94,
          stagger: 0.09,
          ease: ease.out,
          clearProps: "transform",
        });
        if (body) {
          gsap.to(body, {
            y: 0,
            opacity: 1,
            duration: 0.78,
            delay: 0.16,
            ease: ease.out,
            clearProps: "transform,opacity",
          });
        }
        if (divider) {
          gsap.to(divider, {
            scaleX: 1,
            duration: 0.88,
            delay: 0.18,
            ease: ease.inOut,
            clearProps: "transform",
          });
        }
      };

      const revealTrigger = ScrollTrigger.create({
        trigger: footer,
        start: "top 86%",
        once: true,
        onEnter: play,
        onEnterBack: play,
      });
      triggers.push(revealTrigger);
    }

    return () => {
      triggers.forEach((st) => st.kill());
      gsap.killTweensOf(cleanTargets);
      gsap.set(cleanTargets, { clearProps: "transform,opacity" });
    };
  }

  /* 7. Accessible Full-Screen Mobile Menu Overlay (Focus Trap + Escape) */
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

  /* 8. Page Mount / Teardown */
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
      pageCleanups.push(initCopyButtons(main));
      pageCleanups.push(initScrollParallax(main));
      pageCleanups.push(initFooterReveal());
    });

    syncMeridianText();
    requestAnimationFrame(() => ScrollTrigger?.refresh());
    return intro;
  }

  /* 9. Continuous Linen Room-Curtain PJAX Transitions (404-safe) */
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
  let pendingNav = null;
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

  function settleNavHover() {
    document.documentElement.classList.add("is-nav-settling");
    window.addEventListener(
      "pointermove",
      () => {
        document.documentElement.classList.remove("is-nav-settling");
      },
      { once: true, passive: true },
    );
  }

  function updateHeaderCurrent(pathname) {
    settleNavHover();
    const norm = pageKey(pathname);
    document.querySelectorAll(".site-nav__link, .mobile-menu__link, .footer__nav .footer__link").forEach((a) => {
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
    if (isNavigating) {
      pendingNav = { url, push, transition };
      return;
    }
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
      const nextCss = parsed.querySelector('link[rel="stylesheet"]')?.getAttribute("href");
      const curCss = document.querySelector('link[rel="stylesheet"]')?.getAttribute("href");
      const nextMain = parsed.querySelector("main#main-content");
      const currentMain = document.querySelector("main#main-content");
      if (!nextMain || !currentMain || (nextCss && curCss && nextCss !== curCss)) {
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

      if (url.hash) {
        scrollToHash(url.hash, { immediate: true });
        settleRevealsInView(document.getElementById("main-content"));
      }

      if (transition) {
        await waitForHeroImage(document.getElementById("main-content"), 700);
        await playEnter();
      }
      startScroll();

      if (url.hash) {
        scrollToHash(url.hash, { immediate: true });
        settleRevealsInView(document.getElementById("main-content"));
      }
    } catch {
      window.location.href = url.href;
    } finally {
      isNavigating = false;
      if (pendingNav) {
        const next = pendingNav;
        pendingNav = null;
        navigateTo(next.url, next);
      }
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

      const is404 = document.body.classList.contains("page-404");
      const curNorm = pageKey(window.location.pathname);
      const tgtNorm = pageKey(url.pathname);
      if (!is404 && curNorm === tgtNorm && (!url.search || url.search === window.location.search)) {
        e.preventDefault();
        window.__closeMobileMenu?.();
        if (url.hash) {
          scrollToHash(url.hash);
        } else if (window.scrollY > 4) {
          if (lenis && !prefersReducedMotion()) {
            lenis.scrollTo(0, { duration: 0.9 });
          } else {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
          }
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

  /* 10. Boot */
  function boot() {
    syncFlags();
    initScroll();
    initCursor();
    initMobileMenu();
    initFooterPersistent();
    initRouter();
    updateHeaderCurrent(window.location.pathname);
    startMeridianClock();
    document.addEventListener("shinjoy:langchange", syncMeridianText);

    const intro = mountPage(false);
    intro?.play();

    if (window.location.hash) {
      setTimeout(() => {
        scrollToHash(window.location.hash, { immediate: true });
        settleRevealsInView(document.getElementById("main-content"));
      }, 120);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
