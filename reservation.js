/* Shin Joy Spa v2 - reservation builder.
   Purely client-side: the visitor picks options, and the WhatsApp link is
   rebuilt on every change with the selection written into the message. */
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
  const DURATION_LABELS = {
    "60": "60 menit",
    "90": "90 menit",
    "120": "120 menit",
    "60-2": "60 menit · 2 terapis",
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

  const formatPrice = (value) => `Rp${value.toLocaleString("id-ID")}`;

  function formatDate(value) {
    if (!value) return "";
    const date = new Date(`${value}T00:00:00`);
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  }

  const selectedValue = (name) =>
    root.querySelector(`input[name="${name}"]:checked`)?.value ?? "";

  function update() {
    const pkg = selectedValue("package") || "nezuko";
    const duration = selectedValue("duration") || "60";
    const therapist = therapistSelect.value || "Terserah";
    const date = dateInput.value;
    const time = timeSelect.value;
    const name = nameInput.value.trim();

    priceEl.textContent = formatPrice(PRICES[pkg][duration]);

    const rows = [
      ["Paket", PACKAGE_NAMES[pkg]],
      ["Durasi", DURATION_LABELS[duration]],
      ["Terapis", therapist],
      ["Jadwal", [formatDate(date), time].filter(Boolean).join(" · ")],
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
      "Halo Shin Joy Spa, saya mau reservasi:",
      "",
      `Paket: ${PACKAGE_NAMES[pkg]}`,
      `Durasi: ${DURATION_LABELS[duration]}`,
      `Terapis: ${therapist}`,
    ];
    if (date) lines.push(`Tanggal: ${formatDate(date)}`);
    if (time) lines.push(`Jam: ${time}`);
    if (name) lines.push(`Nama: ${name}`);
    lines.push("", "Mohon konfirmasi ketersediaannya. Terima kasih.");

    link.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  root.addEventListener("input", update);
  root.addEventListener("change", update);
  update();
})();
