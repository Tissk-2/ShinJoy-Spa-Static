/* Shin Joy Spa v2 - shared shell scripts.
   1. Width-measured responsive header (inline when it fits, popover when not).
   2. FAQ accordion Expand all / Collapse all with native command fallback.
   3. Contact page WhatsApp quick-message builder. */
(() => {
  const WA_NUMBER = "6281234567890";

  /* 1. Responsive navbar measurement (no hard-coded breakpoint). */
  const header = document.querySelector(".site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = header?.querySelector("#site-menu");
  const menuButton = header?.querySelector(".menu-button");

  if (header && inner && menu && menuButton) {
    const hasPopover = Object.hasOwn(HTMLElement.prototype, "popover");
    let lastWidth = header.getBoundingClientRect().width;

    if (!hasPopover) {
      menu.removeAttribute("popover");
      menuButton.addEventListener("click", () => {
        if (header.classList.contains("is-wide")) return;
        const open = menu.getAttribute("data-open") !== "true";
        menu.setAttribute("data-open", String(open));
        menuButton.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.getAttribute("data-open") === "true") {
          menu.setAttribute("data-open", "false");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.focus();
        }
      });
      document.addEventListener("click", (event) => {
        if (
          menu.getAttribute("data-open") === "true" &&
          !menu.contains(event.target) &&
          !menuButton.contains(event.target)
        ) {
          menu.setAttribute("data-open", "false");
          menuButton.setAttribute("aria-expanded", "false");
        }
      });
    } else {
      menu.addEventListener("toggle", (event) => {
        menuButton.setAttribute("aria-expanded", String(event.newState === "open"));
      });
    }

    function syncNavLayout() {
      const wasWide = header.classList.contains("is-wide");
      const currentWidth = header.getBoundingClientRect().width;

      // Avoid switching collapsed -> inline just to measure on every shrink.
      if (!wasWide && currentWidth < lastWidth) {
        lastWidth = currentWidth;
        return;
      }
      lastWidth = currentWidth;

      const wasOpen = hasPopover
        ? menu.matches(":popover-open")
        : menu.getAttribute("data-open") === "true";

      header.classList.add("is-measuring", "is-wide");
      if (hasPopover) menu.removeAttribute("popover");
      menu.removeAttribute("data-open");

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (!fits) {
        header.classList.remove("is-wide");
        if (hasPopover) {
          menu.setAttribute("popover", "auto");
          if (wasOpen) {
            try {
              menu.showPopover();
            } catch {
              /* ignore if top-layer unavailable */
            }
          }
        } else if (wasOpen) {
          menu.setAttribute("data-open", "true");
        }
      } else {
        menuButton.setAttribute("aria-expanded", "false");
      }

      requestAnimationFrame(() => header.classList.remove("is-measuring"));
    }

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(syncNavLayout);
      ro.observe(header);
      ro.observe(menu);
    } else {
      window.addEventListener("resize", syncNavLayout);
    }

    document.addEventListener("shinjoy:langchange", () => {
      // Force re-measurement on language swap since label widths change.
      lastWidth = -1;
      syncNavLayout();
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        lastWidth = -1;
        syncNavLayout();
      });
    }

    // Close narrow menu when choosing an in-page anchor link.
    menu.addEventListener("click", (event) => {
      const anchor = event.target.closest("a");
      if (!anchor || header.classList.contains("is-wide")) return;
      if (hasPopover) {
        try {
          if (menu.matches(":popover-open")) menu.hidePopover();
        } catch {
          /* ignore */
        }
      } else {
        menu.setAttribute("data-open", "false");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });

    syncNavLayout();
  }

  /* 2. FAQ accordion Expand all / Collapse all. */
  const hasInvokerCommands = Object.hasOwn(
    HTMLButtonElement.prototype,
    "commandForElement",
  );

  function toggleAllAccordions(container, sourceBtn) {
    if (!container || !sourceBtn) return;
    const expand = sourceBtn.getAttribute("aria-expanded") !== "true";
    for (const details of container.querySelectorAll("details")) {
      details.open = expand;
    }
    sourceBtn.setAttribute("aria-expanded", String(expand));
  }

  document.addEventListener(
    "command",
    (event) => {
      if (event.command !== "--toggle-all") return;
      toggleAllAccordions(event.target, event.source);
    },
    { capture: true },
  );

  if (!hasInvokerCommands) {
    document.addEventListener("click", (event) => {
      const btn = event.target.closest('[command="--toggle-all"]');
      if (!btn) return;
      const targetId = btn.getAttribute("commandfor");
      const container = targetId ? document.getElementById(targetId) : null;
      toggleAllAccordions(container, btn);
    });
  }

  document.addEventListener(
    "toggle",
    (event) => {
      if (!(event.target instanceof HTMLDetailsElement)) return;
      const scope = event.target.closest("[data-faq-root]");
      if (!scope) return;
      const btn = document.querySelector(
        `[command="--toggle-all"][commandfor="${CSS.escape(scope.id)}"]`,
      );
      if (!btn) return;
      const items = scope.querySelectorAll("details");
      const allOpen =
        items.length > 0 && Array.prototype.every.call(items, (d) => d.open);
      btn.setAttribute("aria-expanded", String(allOpen));
    },
    { capture: true },
  );

  /* 3. Contact page quick WhatsApp message builder. */
  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    const topicSelect = contactForm.querySelector("#contact-topic");
    const nameInput = contactForm.querySelector("#contact-name");
    const msgInput = contactForm.querySelector("#contact-message");
    const waLink = contactForm.querySelector("[data-contact-wa]");

    const TOPIC_TEXT = {
      id: {
        availability: "Cek ketersediaan jadwal",
        package: "Tanya paket & harga",
        directions: "Tanya alamat lengkap & rute",
        other: "Pertanyaan umum",
      },
      en: {
        availability: "Check schedule availability",
        package: "Ask about packages & prices",
        directions: "Ask for exact address & directions",
        other: "General question",
      },
    };

    function updateContactLink() {
      const lang = window.ShinJoyI18n?.getLang() || "id";
      const topicKey = topicSelect?.value || "availability";
      const topic = TOPIC_TEXT[lang]?.[topicKey] || TOPIC_TEXT.id[topicKey];
      const name = nameInput?.value.trim() || "";
      const body = msgInput?.value.trim() || "";

      const lines =
        lang === "en"
          ? ["Hello Shin Joy Spa,", "", `Topic: ${topic}`]
          : ["Halo Shin Joy Spa,", "", `Topik: ${topic}`];

      if (name) lines.push(lang === "en" ? `Name: ${name}` : `Nama: ${name}`);
      if (body) lines.push("", body);
      lines.push(
        "",
        lang === "en" ? "Thank you." : "Terima kasih.",
      );

      waLink.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    }

    contactForm.addEventListener("input", updateContactLink);
    contactForm.addEventListener("change", updateContactLink);
    document.addEventListener("shinjoy:langchange", updateContactLink);
    updateContactLink();
  }
})();
