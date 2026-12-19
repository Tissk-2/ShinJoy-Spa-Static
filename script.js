/* Shin Joy Spa v2 - pinned horizontal therapist row.
   Desktop: vertical scroll drives the row to the right.
   Mobile / reduced motion: the row is a native swipe carousel and none of
   this runs. */
(() => {
  const section = document.querySelector("[data-team]");
  if (!section) return;

  const track = section.querySelector("[data-team-track]");
  const word = section.querySelector("[data-team-word]");
  const heading = section.querySelector("[data-team-heading]");
  const fill = section.querySelector("[data-team-fill]");
  const count = section.querySelector("[data-team-count]");
  const cards = Array.from(section.querySelectorAll("[data-team-card]"));

  const pinQuery = window.matchMedia("(min-width: 761px)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pinned = () => pinQuery.matches && !motionQuery.matches;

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

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function clearInline() {
    track.style.transform = "";
    word.style.transform = "";
    heading.style.opacity = "";
    heading.style.transform = "";
    fill.style.transform = "";
    for (const card of cards) {
      const frame = card.querySelector(".team__frame");
      const img = card.querySelector(".team__photo");
      if (frame) frame.style.transform = "";
      if (img) img.style.transform = "";
    }
  }

  function measure() {
    if (!pinned()) {
      section.style.height = "";
      clearInline();
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    track.style.transform = "translate3d(0,0,0)";
    state.trackDistance = Math.max(0, track.scrollWidth - vw);
    // A bit slower than the row itself so the section feels deliberate.
    state.scrollDistance = Math.max(state.trackDistance * 1.5, vh * 1.1);

    section.style.height = `${vh + state.scrollDistance}px`;
    state.sectionTop = section.getBoundingClientRect().top + window.scrollY;

    update();
  }

  let lastCount = "";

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

    const headingOut = clamp(progress / 0.1, 0, 1);
    heading.style.opacity = String(1 - headingOut);
    heading.style.transform = `translate3d(0, ${(-headingOut * 46).toFixed(1)}px, 0)`;

    const active = clamp(Math.floor(progress * cards.length) + 1, 1, cards.length);
    const label = `${String(active).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    if (label !== lastCount) {
      count.textContent = label;
      lastCount = label;
    }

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
