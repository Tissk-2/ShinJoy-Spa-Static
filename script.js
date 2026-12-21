/* Shin Joy Spa v2 - therapist showcase (smooth inertia + Akaru entry).
   Progressive enhancement: native swipe carousel by default (mobile, no-JS,
   reduced motion). On wide viewports with motion allowed, the section enters
   with a soft approach reveal before pinning, uses frame-rate-independent
   exponential damping (Lenis-style inertia) on scroll and drag, breathes for
   a beat on the centered stack, then fans out with zero initial velocity kink. */
(() => {
  const section = document.querySelector("[data-team]");
  if (!section) return;

  section.classList.add("is-enhanced");

  const viewport = section.querySelector(".team__viewport");
  const track = section.querySelector("[data-team-track]");
  const word = section.querySelector("[data-team-word]");
  const heading = section.querySelector("[data-team-heading]");
  const fill = section.querySelector("[data-team-fill]");
  const count = section.querySelector("[data-team-count]");
  const status = section.querySelector("[data-team-status]");
  const blob = section.querySelector("[data-team-blob]");
  const blobSm = section.querySelector("[data-team-blob-sm]");
  const ring = section.querySelector("[data-team-ring]");
  const cards = Array.from(section.querySelectorAll("[data-team-card]"));
  const cta = section.querySelector(".team__cta");
  const slides = cta ? [...cards, cta] : cards;

  const pinQuery = window.matchMedia("(min-width: 761px)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
  const pinned = () => pinQuery.matches && !motionQuery.matches;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const smoothstep = (t) => t * t * (3 - 2 * t);
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  const easeOutCubic = (t) => 1 - (1 - t) ** 3;

  // Portraits fade in only once loaded so the monogram placeholder shows otherwise.
  for (const img of section.querySelectorAll(".team__photo")) {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add("is-loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("is-loaded"), {
        once: true,
      });
    }
  }

  const state = {
    sectionTop: 0,
    scrollDistance: 1,
    startX: 0,
    openX: 0,
    endX: 0,
    baseCenters: [],
    targetProgress: 0,
    smoothProgress: 0,
    targetApproach: 1,
    smoothApproach: 1,
  };
  let lastCount = "";
  let currentIndex = 1;
  let rafId = 0;
  let lastTime = 0;

  function updateStatusText(n) {
    if (!status) return;
    const lang = window.ShinJoyI18n?.getLang() || "id";
    status.textContent =
      lang === "en"
        ? `Therapist ${n} of ${cards.length}`
        : `Terapis ${n} dari ${cards.length}`;
  }

  function setCount(n) {
    currentIndex = n;
    const label = `${String(n).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    if (label === lastCount) return;
    lastCount = label;
    count.textContent = label;
    updateStatusText(n);
  }

  function nearestCard() {
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let best = 1;
    let bestDistance = Infinity;
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index + 1;
      }
    });
    return best;
  }

  function syncFromTrack() {
    const max = track.scrollWidth - track.clientWidth;
    const progress = max > 0 ? track.scrollLeft / max : 0;
    fill.style.transform = `scaleX(${progress.toFixed(4)})`;
    setCount(nearestCard());
  }

  function clearInline() {
    track.style.transform = "";
    word.style.transform = "";
    word.style.opacity = "";
    heading.style.opacity = "";
    heading.style.transform = "";
    fill.style.transform = "";
    if (blob) {
      blob.style.transform = "";
      blob.style.opacity = "";
    }
    if (blobSm) {
      blobSm.style.transform = "";
      blobSm.style.opacity = "";
    }
    if (ring) {
      ring.style.opacity = "";
      ring.style.transform = "";
    }
    for (const slide of slides) {
      slide.style.transform = "";
      slide.style.opacity = "";
      slide.style.zIndex = "";
      const frame = slide.querySelector(".team__frame");
      const img = slide.querySelector(".team__photo");
      const caption = slide.querySelector(".team__caption");
      if (frame) frame.style.transform = "";
      if (img) img.style.transform = "";
      if (caption) {
        caption.style.opacity = "";
        caption.style.transform = "";
      }
    }
  }

  function readTargets() {
    const viewH = window.innerHeight || 900;
    const deltaY = window.scrollY - state.sectionTop;
    // 0 when #terapis top sits at the viewport bottom, 1 once it hits top: 0.
    state.targetApproach = clamp((deltaY + viewH) / viewH, 0, 1);
    state.targetProgress = clamp(deltaY / state.scrollDistance, 0, 1);
  }

  function scheduleTick() {
    if (rafId || !pinned()) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function tick(now) {
    rafId = 0;
    if (!pinned()) return;

    const dt = Math.min((now - lastTime) / 1000, 0.064);
    lastTime = now;

    // Frame-rate-independent exponential damping (smooth Lenis-like inertia).
    const lerpFactor = 1 - Math.exp(-8.5 * dt);
    const nextProgress =
      state.smoothProgress + (state.targetProgress - state.smoothProgress) * lerpFactor;
    const nextApproach =
      state.smoothApproach + (state.targetApproach - state.smoothApproach) * lerpFactor;

    const moving =
      Math.abs(state.targetProgress - nextProgress) > 0.00015 ||
      Math.abs(state.targetApproach - nextApproach) > 0.0004;

    state.smoothProgress = moving ? nextProgress : state.targetProgress;
    state.smoothApproach = moving ? nextApproach : state.targetApproach;

    render(state.smoothProgress, state.smoothApproach);

    if (moving) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function measure() {
    const isPinned = pinned();
    section.classList.toggle("is-pinned", isPinned);

    if (!isPinned) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      section.style.height = "";
      clearInline();
      syncFromTrack();
      return;
    }

    track.scrollLeft = 0;
    const vw = window.innerWidth;
    const viewH = window.innerHeight;

    // Clear transforms momentarily to read natural slide centers.
    track.style.transform = "translate3d(0,0,0)";
    for (const slide of slides) slide.style.transform = "";

    state.baseCenters = slides.map(
      (slide) => slide.offsetLeft + slide.offsetWidth / 2,
    );

    const firstCenter = state.baseCenters[0] ?? 0;
    const lastCenter = state.baseCenters[state.baseCenters.length - 1] ?? firstCenter;
    state.startX = vw / 2 - firstCenter;
    // Track padding already aligns card 0 to var(--gutter) on the left edge.
    state.openX = 0;
    state.endX = Math.min(0, vw / 2 - lastCenter);

    const travel = Math.max(0, state.openX - state.endX);
    // Scroll runway: entry breath + center-to-left fan-out + full horizontal row.
    state.scrollDistance = Math.max(travel * 1.12 + viewH * 0.85, viewH * 1.8);

    section.style.height = `${viewH + state.scrollDistance}px`;
    state.sectionTop = section.getBoundingClientRect().top + window.scrollY;

    // Keep monotonic z-index once and never flip mid-animation.
    slides.forEach((slide, index) => {
      slide.style.zIndex = String(Math.max(1, 20 - index));
    });

    readTargets();
    // Snap immediately on load/resize so entering directly at #terapis never drifts.
    state.smoothProgress = state.targetProgress;
    state.smoothApproach = state.targetApproach;
    render(state.smoothProgress, state.smoothApproach);
  }

  // Stacked peeking offset behind card 0: cards 3+ sit hidden squarely behind it.
  function stackOffset(index, approachEase) {
    if (index === 0) return { x: 0, y: 0, opacity: 1 };
    if (index === 1) {
      return {
        x: -24 * approachEase,
        y: -22 * approachEase,
        opacity: 1,
      };
    }
    if (index === 2) {
      return {
        x: 26 * approachEase,
        y: 20 * approachEase,
        opacity: 1,
      };
    }
    return { x: 0, y: 0, opacity: 1 };
  }

  function render(progress, approach) {
    const vw = window.innerWidth;
    const approachEase = easeOutCubic(clamp(approach, 0, 1));
    const entryLift = (1 - approachEase) * 52;
    const entryScale = 0.94 + 0.06 * approachEase;

    // Gentle breath (0 -> 0.03), then card 0 glides smoothly to the LEFT edge
    // while the deck fans outward cleanly as solid opaque cards (0.03 -> 0.21).
    const fanRaw = clamp((progress - 0.03) / 0.18, 0, 1);
    const fan = easeInOutCubic(fanRaw);
    const collapse = 1 - fan;

    // After card 0 settles on the left, pan continues smoothly across all 14 cards.
    const panRaw = clamp((progress - 0.16) / 0.84, 0, 1);
    const panRamp = smoothstep(clamp(panRaw / 0.12, 0, 1));
    const pan = panRaw * (0.15 + 0.85 * panRamp);
    const trackX =
      state.startX +
      (state.openX - state.startX) * fan +
      (state.endX - state.openX) * pan;
    track.style.transform = `translate3d(${trackX.toFixed(1)}px, ${entryLift.toFixed(1)}px, 0) scale(${entryScale.toFixed(4)})`;

    // Backdrop serif word ("Terapis") rises in on approach, then drifts & softens.
    const wordOut = smoothstep(clamp((progress - 0.03) / 0.22, 0, 1));
    const wordOpacity = (0.18 + 0.82 * approachEase) * (1 - wordOut * 0.88);
    const wordY = (1 - approachEase) * 38;
    const wordScale = (0.94 + 0.06 * approachEase) * (1 - wordOut * 0.04);
    word.style.opacity = String(wordOpacity.toFixed(3));
    word.style.transform = `translate3d(${(-pan * vw * 0.2).toFixed(1)}px, ${wordY.toFixed(1)}px, 0) scale(${wordScale.toFixed(3)})`;

    // Two solid opaque 3D-lit rosewood spheres drifting smoothly behind cards.
    if (blob) {
      const blobIn = smoothstep(clamp((progress - 0.08) / 0.14, 0, 1));
      const blobOut = 1 - smoothstep(clamp((progress - 0.86) / 0.14, 0, 1));
      blob.style.opacity = String((blobIn * blobOut).toFixed(3));
      blob.style.transform = `translate3d(${(-pan * vw * 0.72).toFixed(1)}px, ${(Math.sin(pan * Math.PI * 3) * 14).toFixed(1)}px, 0) rotate(${(pan * 48).toFixed(1)}deg)`;
    }
    if (blobSm) {
      const smIn = smoothstep(clamp((progress - 0.24) / 0.14, 0, 1));
      const smOut = 1 - smoothstep(clamp((progress - 0.9) / 0.1, 0, 1));
      blobSm.style.opacity = String((smIn * smOut).toFixed(3));
      blobSm.style.transform = `translate3d(${(-pan * vw * 1.44).toFixed(1)}px, ${(Math.cos(pan * Math.PI * 2.4) * 20).toFixed(1)}px, 0)`;
    }

    fill.style.transform = `scaleX(${progress.toFixed(4)})`;

    const firstCenter = state.baseCenters[0] ?? 0;
    const captionIn = smoothstep(clamp((progress - 0.11) / 0.11, 0, 1));

    slides.forEach((slide, index) => {
      const baseX = state.baseCenters[index] ?? 0;
      const stacked = stackOffset(index, approachEase);
      const fanShiftX = (firstCenter - baseX + stacked.x) * collapse;
      const rhythmY =
        slide === cta ? 0 : index % 2 === 1 ? 8 : -6;
      const shiftY = stacked.y * collapse + rhythmY * fan;

      slide.style.transform = `translate3d(${fanShiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
      // Solid opaque cards prevent overlapping semi-transparent smear strips.
      slide.style.opacity = "1";

      const img = slide.querySelector(".team__photo");
      const caption = slide.querySelector(".team__caption");
      const screenCenterX = baseX + trackX + fanShiftX;
      const delta = clamp((screenCenterX - vw / 2) / vw, -0.7, 0.7);
      if (img) {
        img.style.transform = `translate3d(${(-delta * 26).toFixed(1)}px, 0, 0) scale(${(1.1 - Math.abs(delta) * 0.04).toFixed(3)})`;
      }
      if (caption) {
        caption.style.opacity = String(captionIn.toFixed(3));
        caption.style.transform = `translate3d(0, ${((1 - captionIn) * 18).toFixed(1)}px, 0)`;
      }
    });

    // Count tracks whichever therapist card is nearest the viewport center.
    let best = 1;
    let bestDist = Infinity;
    cards.forEach((card, index) => {
      const baseX = state.baseCenters[index] ?? 0;
      const dist = Math.abs(baseX + trackX - vw / 2);
      if (dist < bestDist) {
        bestDist = dist;
        best = index + 1;
      }
    });
    setCount(best);
  }

  function cardStep() {
    const card = cards[0];
    if (!card) return 320;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  }

  // Keyboard arrows step the row in both modes.
  track.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const step = cardStep();

    if (!pinned()) {
      if (event.key === "Home") {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else if (event.key === "End") {
        track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
      } else {
        track.scrollBy({
          left: event.key === "ArrowRight" ? step : -step,
          behavior: "smooth",
        });
      }
      return;
    }

    const travel = Math.max(1, state.openX - state.endX);
    const stepProgress = Math.max(0.06, step / travel);
    const target =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? 1
          : clamp(
              state.targetProgress +
                (event.key === "ArrowRight" ? stepProgress : -stepProgress),
              0,
              1,
            );
    window.scrollTo({
      top: state.sectionTop + target * state.scrollDistance,
      behavior: "smooth",
    });
  });

  // Focusing a slide that sits off-screen brings it into view.
  track.addEventListener("focusin", (event) => {
    const slide = event.target.closest(".team__card, .team__cta");
    if (!slide) return;

    if (!pinned()) {
      slide.scrollIntoView({
        block: "nearest",
        inline: "center",
        behavior: "smooth",
      });
      return;
    }

    const idx = slides.indexOf(slide);
    if (idx < 0) return;
    const travel = state.openX - state.endX;
    const pan =
      travel > 0
        ? clamp(((state.baseCenters[idx] ?? 0) - state.baseCenters[0]) / travel, 0, 1)
        : 0;
    const targetProgress = idx === 0 ? 0.21 : 0.16 + pan * 0.84;
    const targetY = state.sectionTop + targetProgress * state.scrollDistance;
    if (Math.abs(window.scrollY - targetY) > 12) {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  });

  // Click-and-drag horizontally scrubs vertical scroll smoothly through the inertia loop.
  let dragging = false;
  let dragLastX = 0;
  viewport.addEventListener("pointerdown", (event) => {
    if (!pinned() || !finePointer.matches || event.button !== 0) return;
    if (event.target.closest("a, button")) return;
    dragging = true;
    dragLastX = event.clientX;
    viewport.classList.add("is-dragging");
    viewport.setPointerCapture?.(event.pointerId);
  });
  viewport.addEventListener("pointermove", (event) => {
    if (ring && pinned() && finePointer.matches) {
      const rect = viewport.getBoundingClientRect();
      ringTargetX = event.clientX - rect.left - 27;
      ringTargetY = event.clientY - rect.top - 27;
      if (!ringActive) {
        ringX = ringTargetX;
        ringY = ringTargetY;
        ringActive = true;
        ring.style.opacity = "1";
        requestAnimationFrame(tickRing);
      }
    }
    if (!dragging) return;
    const dx = event.clientX - dragLastX;
    dragLastX = event.clientX;
    window.scrollBy({ top: -dx * 1.45, behavior: "instant" });
  });
  function stopDrag() {
    if (!dragging) return;
    dragging = false;
    viewport.classList.remove("is-dragging");
  }
  viewport.addEventListener("pointerup", stopDrag);
  viewport.addEventListener("pointercancel", stopDrag);
  viewport.addEventListener("pointerleave", () => {
    stopDrag();
    ringActive = false;
    if (ring) ring.style.opacity = "0";
  });

  // Smooth lerped cursor ring (fine pointer, pinned mode only).
  let ringActive = false;
  let ringX = 0;
  let ringY = 0;
  let ringTargetX = 0;
  let ringTargetY = 0;
  function tickRing() {
    if (!ringActive || !ring || !pinned()) return;
    ringX += (ringTargetX - ringX) * 0.2;
    ringY += (ringTargetY - ringY) * 0.2;
    ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) scale(${dragging ? 1.15 : 1})`;
    requestAnimationFrame(tickRing);
  }

  let trackTicking = false;
  track.addEventListener(
    "scroll",
    () => {
      if (pinned() || trackTicking) return;
      trackTicking = true;
      requestAnimationFrame(() => {
        trackTicking = false;
        syncFromTrack();
      });
    },
    { passive: true },
  );

  window.addEventListener(
    "scroll",
    () => {
      if (!pinned()) return;
      readTargets();
      scheduleTick();
    },
    { passive: true },
  );

  let resizeFrame = 0;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(measure);
  });
  pinQuery.addEventListener("change", measure);
  motionQuery.addEventListener("change", measure);
  window.addEventListener("load", measure);
  document.addEventListener("shinjoy:langchange", () =>
    updateStatusText(currentIndex),
  );
  if (document.fonts?.ready) document.fonts.ready.then(measure);

  measure();
})();
