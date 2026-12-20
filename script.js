/* Shin Joy Spa v2 - therapist row.
   Progressive enhancement: the row is a native swipe carousel by default.
   On wide viewports with motion allowed, the section is pinned and vertical
   scroll drives the row to the right. Keyboard and focus always work:
   arrows step the row, and focusing an off-screen slide brings it into view. */
(() => {
  const section = document.querySelector("[data-team]");
  if (!section) return;

  const track = section.querySelector("[data-team-track]");
  const word = section.querySelector("[data-team-word]");
  const heading = section.querySelector("[data-team-heading]");
  const fill = section.querySelector("[data-team-fill]");
  const count = section.querySelector("[data-team-count]");
  const status = section.querySelector("[data-team-status]");
  const blob = section.querySelector("[data-team-blob]");
  const ring = section.querySelector("[data-team-ring]");
  const cards = Array.from(section.querySelectorAll("[data-team-card]"));

  const pinQuery = window.matchMedia("(min-width: 761px)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pinned = () => pinQuery.matches && !motionQuery.matches;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  // Portraits fade in only when the file actually exists, so the monogram
  // placeholder shows until real photos are dropped into assets/therapists/.
  for (const img of section.querySelectorAll(".team__photo")) {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add("is-loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("is-loaded"), {
        once: true,
      });
    }
  }

  const state = { sectionTop: 0, scrollDistance: 1, trackDistance: 0 };
  let lastCount = "";

  function setCount(n) {
    const label = `${String(n).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    if (label === lastCount) return;
    lastCount = label;
    count.textContent = label;
    if (status) status.textContent = `Terapis ${n} dari ${cards.length}`;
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

  // Carousel mode: the HUD follows the track's own scroll position.
  function syncFromTrack() {
    const max = track.scrollWidth - track.clientWidth;
    const progress = max > 0 ? track.scrollLeft / max : 0;
    fill.style.transform = `scaleX(${progress.toFixed(4)})`;
    setCount(nearestCard());
  }

  function clearInline() {
    track.style.transform = "";
    word.style.transform = "";
    heading.style.opacity = "";
    heading.style.transform = "";
    fill.style.transform = "";
    if (blob) blob.style.transform = "";
    if (ring) ring.style.opacity = "";
    for (const card of cards) {
      const frame = card.querySelector(".team__frame");
      const img = card.querySelector(".team__photo");
      if (frame) frame.style.transform = "";
      if (img) img.style.transform = "";
    }
  }

  function measure() {
    const isPinned = pinned();
    section.classList.toggle("is-pinned", isPinned);

    if (!isPinned) {
      section.style.height = "";
      clearInline();
      syncFromTrack();
      return;
    }

    track.scrollLeft = 0;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    track.style.transform = "translate3d(0,0,0)";
    state.trackDistance = Math.max(0, track.scrollWidth - vw);
    // A bit slower than the row itself so the section feels deliberate.
    state.scrollDistance = Math.max(state.trackDistance * 1.2, vh * 1.1);

    section.style.height = `${vh + state.scrollDistance}px`;
    state.sectionTop = section.getBoundingClientRect().top + window.scrollY;

    update();
  }

  function update() {
    if (!pinned()) return;

    const vw = window.innerWidth;
    const progress = clamp(
      (window.scrollY - state.sectionTop) / state.scrollDistance,
      0,
      1,
    );

    track.style.transform = `translate3d(${(-progress * state.trackDistance).toFixed(1)}px,0,0)`;
    word.style.transform = `translate3d(${(-progress * state.trackDistance * 0.32).toFixed(1)}px,0,0)`;
    fill.style.transform = `scaleX(${progress.toFixed(4)})`;
    if (blob) {
      blob.style.transform = `translate3d(${(-progress * vw * 0.4).toFixed(1)}px, ${(progress * 10).toFixed(1)}vh, 0) rotate(${(progress * 40).toFixed(1)}deg)`;
    }

    const headingOut = clamp(progress / 0.1, 0, 1);
    heading.style.opacity = String(1 - headingOut);
    heading.style.transform = `translate3d(0, ${(-headingOut * 46).toFixed(1)}px, 0)`;

    setCount(
      clamp(Math.floor(progress * cards.length) + 1, 1, cards.length),
    );

    // Read all positions first, then write, to avoid layout thrash.
    const center = vw / 2;
    const offsets = cards.map((card) => {
      const rect = card.getBoundingClientRect();
      return rect.left + rect.width / 2 - center;
    });

    cards.forEach((card, index) => {
      const delta = clamp(offsets[index] / vw, -0.7, 0.7);
      const frame = card.querySelector(".team__frame");
      const img = card.querySelector(".team__photo");
      if (frame) {
        frame.style.transform = `translate3d(0, ${(Math.abs(delta) * 22).toFixed(1)}px, 0)`;
      }
      if (img) {
        img.style.transform = `translate3d(${(-delta * 26).toFixed(1)}px, 0, 0) scale(${(1.12 - Math.abs(delta) * 0.05).toFixed(3)})`;
      }
    });
  }

  function cardStep() {
    const card = cards[0];
    if (!card) return 320;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  }

  // Arrow keys step the row in both modes: native scroll when it is a
  // carousel, page scroll when it is pinned.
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

    const progress = clamp(
      (window.scrollY - state.sectionTop) / state.scrollDistance,
      0,
      1,
    );
    const stepProgress =
      state.trackDistance > 0 ? step / state.trackDistance : 0.2;
    const target =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? 1
          : clamp(
              progress + (event.key === "ArrowRight" ? stepProgress : -stepProgress),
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

    const centerX = slide.offsetLeft + slide.offsetWidth / 2;
    const targetProgress = clamp(
      (centerX - window.innerWidth / 2) / state.trackDistance,
      0,
      1,
    );
    const targetY = state.sectionTop + targetProgress * state.scrollDistance;
    if (Math.abs(window.scrollY - targetY) > 12) {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  });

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

  const finePointer = window.matchMedia("(pointer: fine)");
  const viewport = section.querySelector(".team__viewport");

  viewport.addEventListener("pointermove", (event) => {
    if (!ring || !pinned() || !finePointer.matches) return;
    const rect = viewport.getBoundingClientRect();
    ring.style.opacity = "1";
    ring.style.transform = `translate3d(${(event.clientX - rect.left - 26).toFixed(1)}px, ${(event.clientY - rect.top - 26).toFixed(1)}px, 0)`;
  });

  viewport.addEventListener("pointerleave", () => {
    if (ring) ring.style.opacity = "0";
  });

  let ticking = false;
  let lastY = -1;

  window.addEventListener(
    "scroll",
    () => {
      if (!pinned() || ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (window.scrollY === lastY) return;
        lastY = window.scrollY;
        update();
      });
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
  if (document.fonts?.ready) document.fonts.ready.then(measure);

  measure();
})();
