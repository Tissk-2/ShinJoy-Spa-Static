/* Shin Joy Spa v2 - reservation builder.
   Purely client-side: the visitor picks options, and the WhatsApp link is
   rebuilt on every change with the selection written into the message.
   Supports ?package=, ?duration=, and ?therapist= query pre-selection and
   follows the active ID / EN language toggle. */
(() => {
  const root = document.querySelector("[data-reservation]");
  if (!root) return;

  const WA_NUMBER = "6281234567890";

  // Mirrors the v1 service catalogue (ServiceCatalogSeeder).
  const PRICES = {
    nezuko: { "60": 199000, "90": 265000, "120": 315000, "60-2": 250000 },
    "nezuko-vip": { "60": 299000, "90": 349000, "120": 499000, "60-2": 350000 },
  };
  const PACKAGE_NAMES = { nezuko: "Nezuko", "nezuko-vip": "Nezuko VIP" };

  const COPY = {
    id: {
      locale: "id-ID",
      anyTherapist: "Terserah",
      duration: {
        "60": "60 menit",
        "90": "90 menit",
        "120": "120 menit",
        "60-2": "60 menit, 2 terapis",
      },
      labels: {
        pkg: "Paket",
        dur: "Durasi",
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
      anyTherapist: "No preference",
      duration: {
        "60": "60 minutes",
        "90": "90 minutes",
        "120": "120 minutes",
        "60-2": "60 minutes, 2 therapists",
      },
      labels: {
        pkg: "Package",
        dur: "Duration",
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

  const summary = root.querySelector("[data-reservation-summary]");
  const priceEl = root.querySelector("[data-reservation-price]");
  const link = root.querySelector("[data-reservation-link]");
  const dateInput = root.querySelector("#reservation-date");
  const timeSelect = root.querySelector("#reservation-time");
  const nameInput = root.querySelector("#reservation-name");
  const therapistSelect = root.querySelector("#reservation-therapist");

  const pad = (n) => String(n).padStart(2, "0");
  const isoDate = (d) =>
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  const today = new Date();
  dateInput.min = isoDate(today);
  dateInput.value = isoDate(today);

  // Opening hours 09.00-21.00: the last start is 20:00.
  for (let hour = 9; hour <= 20; hour += 1) {
    const option = document.createElement("option");
    option.value = `${pad(hour)}:00`;
    option.textContent = `${pad(hour)}:00`;
    if (hour === 10) option.selected = true;
    timeSelect.append(option);
  }

  // Apply optional URL pre-selections from services.html or about.html.
  try {
    const params = new URLSearchParams(window.location.search);
    const paramPkg = params.get("package");
    if (paramPkg && PRICES[paramPkg]) {
      const radio = root.querySelector(`input[name="package"][value="${CSS.escape(paramPkg)}"]`);
      if (radio) radio.checked = true;
    }
    const paramDur = params.get("duration");
    if (paramDur && COPY.id.duration[paramDur]) {
      const radio = root.querySelector(`input[name="duration"][value="${CSS.escape(paramDur)}"]`);
      if (radio) radio.checked = true;
    }
    const paramTime = params.get("time");
    if (paramTime) {
      const timeMatch = Array.from(timeSelect.options).find(
        (opt) => opt.value === paramTime,
      );
      if (timeMatch) timeSelect.value = timeMatch.value;
    }
    const paramTherapist = params.get("therapist");
    if (paramTherapist) {
      const match = Array.from(therapistSelect.options).find(
        (opt) => opt.value.toLowerCase() === paramTherapist.toLowerCase(),
      );
      if (match) therapistSelect.value = match.value;
    }
  } catch {
    /* ignore query parsing issues */
  }

  /* Optional Counter hero sync: mirrors package and start time both ways. */
  const heroCounter = document.querySelector("[data-hero-counter]");
  const heroPriceEl = heroCounter?.querySelector("[data-hero-price]");
  const heroPkgButtons = heroCounter
    ? Array.from(heroCounter.querySelectorAll("[data-hero-pkg]"))
    : [];
  const heroTimeButtons = heroCounter
    ? Array.from(heroCounter.querySelectorAll("[data-hero-time]"))
    : [];

  function syncHeroCounter(pkg, time) {
    if (!heroCounter) return;
    if (heroPriceEl && PRICES[pkg]) {
      heroPriceEl.textContent = formatPrice(PRICES[pkg]["60"]);
    }
    for (const btn of heroPkgButtons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.heroPkg === pkg));
    }
    for (const btn of heroTimeButtons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.heroTime === time));
    }
  }

  if (heroCounter) {
    heroCounter.addEventListener("click", (event) => {
      const pkgBtn = event.target.closest("[data-hero-pkg]");
      if (pkgBtn) {
        const value = pkgBtn.dataset.heroPkg;
        const radio = root.querySelector(
          `input[name="package"][value="${CSS.escape(value)}"]`,
        );
        if (radio) {
          radio.checked = true;
          update();
        }
        return;
      }

      const timeBtn = event.target.closest("[data-hero-time]");
      if (timeBtn) {
        const value = timeBtn.dataset.heroTime;
        const match = Array.from(timeSelect.options).find(
          (opt) => opt.value === value,
        );
        if (match) {
          timeSelect.value = match.value;
          update();
        }
      }
    });
  }

  const formatPrice = (value) => `Rp${value.toLocaleString("id-ID")}`;

  function formatDate(value, locale) {
    if (!value) return "";
    const date = new Date(`${value}T00:00:00`);
    return new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  }

  const selectedValue = (name) =>
    root.querySelector(`input[name="${name}"]:checked`)?.value ?? "";

  function update() {
    const lang = window.ShinJoyI18n?.getLang() || "id";
    const t = COPY[lang] || COPY.id;

    const pkg = selectedValue("package") || "nezuko";
    const duration = selectedValue("duration") || "60";
    const therapist = therapistSelect.value || t.anyTherapist;
    const date = dateInput.value;
    const time = timeSelect.value;
    const name = nameInput.value.trim();

    priceEl.textContent = formatPrice(PRICES[pkg][duration]);
    syncHeroCounter(pkg, time);

    const rows = [
      [t.labels.pkg, PACKAGE_NAMES[pkg]],
      [t.labels.dur, t.duration[duration]],
      [t.labels.therapist, therapist],
      [t.labels.schedule, [formatDate(date, t.locale), time].filter(Boolean).join(" / ")],
    ];
    summary.textContent = "";
    for (const [term, value] of rows) {
      if (!value) continue;
      const dt = document.createElement("dt");
      dt.textContent = term;
      const dd = document.createElement("dd");
      dd.textContent = value;
      summary.append(dt, dd);
    }

    const lines = [
      t.greeting,
      "",
      `${t.labels.pkg}: ${PACKAGE_NAMES[pkg]}`,
      `${t.labels.dur}: ${t.duration[duration]}`,
      `${t.labels.therapist}: ${therapist}`,
    ];
    if (date) lines.push(`${t.labels.date}: ${formatDate(date, t.locale)}`);
    if (time) lines.push(`${t.labels.time}: ${time}`);
    if (name) lines.push(`${t.labels.name}: ${name}`);
    lines.push("", t.closing);

    link.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  root.addEventListener("input", update);
  root.addEventListener("change", update);
  document.addEventListener("shinjoy:langchange", update);
  update();
})();
