/* Shin Joy Spa - Single Source of Truth (Catalogue, Therapists, Details)
   Notes:
   - WA_NUMBER ("6287777892888") & WA_DISPLAY ("+62 877-7789-2888") (Admin 1)
   - WA_ADMIN2_NUMBER ("628113331232") & WA_ADMIN2_DISPLAY ("+62 811-3331-232") (Admin 2)
   - ADDRESS ("Jl. Terusan Batu Bara No. 12, Lantai 2, Kota Malang")
   - INSTAGRAM ("@shinjoyspa")
   - SITE_URL ("https://tissk-2.github.io/ShinJoy-Spa-Static") - update to custom domain when live
   - Therapist studio stand-in portraits (assets/therapists/*.webp) & specialties
*/
window.ShinJoyData = {
  SITE_URL: "https://tissk-2.github.io/ShinJoy-Spa-Static",
  WA_NUMBER: "6287777892888",
  WA_DISPLAY: "+62 877-7789-2888",
  WA_ADMIN2_NUMBER: "628113331232",
  WA_ADMIN2_DISPLAY: "+62 811-3331-232",
  ADDRESS: "Jl. Terusan Batu Bara No. 12, Lantai 2, Kota Malang",
  INSTAGRAM: "@shinjoyspa",
  HOURS: { open: 10.5, close: 22, lastStart: 21 },
  PRICES: {
    nezuko: { "60": 199000, "90": 265000, "120": 315000, "60-2": 250000 },
    "nezuko-vip": { "60": 299000, "90": 349000, "120": 499000, "60-2": 350000 },
  },
  EXTENSIONS: {
    regular60: 100000,
    double30: 100000,
  },
  PACKAGE_NAMES: {
    nezuko: "Nezuko",
    "nezuko-vip": "Nezuko VIP",
  },
  PACKAGE_SUMMARIES: {
    id: {
      nezuko:
        "Pijat tradisional Jawa dan pijat Thai, memakai minyak hangat atau tanpa minyak, untuk meredakan pegal punggung, bahu, dan kaki.",
      "nezuko-vip":
        "Dimulai dari diskusi titik pegal sebelum sesi, memakai minyak aromatik hangat pilihan di ruang privat dengan bathtub rendam.",
    },
    en: {
      nezuko:
        "Traditional Javanese and Thai massage, with warm oil or dry pressure, to ease everyday back, shoulder, and leg tightness.",
      "nezuko-vip":
        "Starts with a check-in on tight spots, paired with warm aromatic oil in a private room with a personal soaking bathtub.",
    },
  },
  DURATION_GUIDES: {
    id: {
      "60": {
        label: "60 menit",
        tagline: "Pas untuk punggung, bahu, dan leher saat waktu luang Anda hanya satu jam.",
        phases: [
          ["00 · 05 mnt", "Diskusi titik pegal & pilihan minyak hangat atau kering"],
          ["05 · 50 mnt", "Pijat tradisional Jawa & pelepasan ketegangan bahu"],
          ["50 · 60 mnt", "Pijat leher, kulit kepala, dan handuk hangat"],
        ],
      },
      "90": {
        label: "90 menit",
        tagline: "Pilihan paling seimbang untuk seluruh tubuh dengan waktu cukup pada bagian yang kaku.",
        phases: [
          ["00 · 05 mnt", "Cek area yang kaku & atur kedalaman tekanan"],
          ["05 · 75 mnt", "Pijat menyeluruh dari betis, punggung, hingga bahu"],
          ["75 · 90 mnt", "Peregangan pijat Thai perlahan & penutup tenang"],
        ],
      },
      "120": {
        label: "120 menit",
        tagline: "Sesi penuh dari kepala hingga kaki dengan tempo perlahan untuk rasa lelah yang menumpuk.",
        phases: [
          ["00 · 10 mnt", "Obrolan singkat tempo, pilihan minyak, dan rileks awal"],
          ["10 · 100 mnt", "Pijat seluruh tubuh dengan waktu ekstra di titik yang pegal"],
          ["100 · 120 mnt", "Peregangan penuh, pijat telapak kaki, dan jeda akhir"],
        ],
      },
      "60-2": {
        label: "60 menit, 2 terapis",
        tagline: "Dua terapis memijat serentak selama enam puluh menit agar sisi kiri dan kanan ditangani bersamaan.",
        phases: [
          ["00 · 05 mnt", "Penyelarasan dua terapis & pilihan minyak"],
          ["05 · 50 mnt", "Pijat serentak bahu, punggung, pinggul, dan kaki"],
          ["50 · 60 mnt", "Peregangan seimbang & penutup tenang"],
        ],
      },
    },
    en: {
      "60": {
        label: "60 minutes",
        tagline: "Focused work on back, shoulders, and neck when your day only leaves an hour.",
        phases: [
          ["00 · 05 min", "Quick pressure check and warm oil or dry Thai choice"],
          ["05 · 50 min", "Traditional Javanese strokes and upper-back release"],
          ["50 · 60 min", "Neck, scalp release, and warm towel finish"],
        ],
      },
      "90": {
        label: "90 minutes",
        tagline: "Our most balanced full-body session with enough time for stubborn tight spots.",
        phases: [
          ["00 · 05 min", "Check stiff areas and set comfortable pressure"],
          ["05 · 75 min", "Full-body strokes from calves and back to shoulders"],
          ["75 · 90 min", "Measured Thai stretching and calm finish"],
        ],
      },
      "120": {
        label: "120 minutes",
        tagline: "Slow head-to-toe bodywork when fatigue has built up across a long week.",
        phases: [
          ["00 · 10 min", "Short check-in on pace, oil choice, and settling in"],
          ["10 · 100 min", "Extended full-body massage lingering on tight spots"],
          ["100 · 120 min", "Full stretch, foot work, and quiet closing"],
        ],
      },
      "60-2": {
        label: "60 minutes, 2 therapists",
        tagline: "Two therapists working in sync for sixty minutes so both sides of your body are worked at once.",
        phases: [
          ["00 · 05 min", "Two-therapist pressure alignment and oil choice"],
          ["05 · 50 min", "Synchronized shoulder, back, hip, and leg strokes"],
          ["50 · 60 min", "Balanced stretch and calm finish"],
        ],
      },
    },
  },
  THERAPISTS: [
    {
      name: "Lissa",
      photo: "assets/therapists/lissa.webp",
      thumb: "assets/therapists/lissa-132.webp",
      specId: "Pijat tradisional & punggung atas",
      specEn: "Traditional massage & upper-back focus",
    },
    {
      name: "Cacha",
      photo: "assets/therapists/cacha.webp",
      thumb: "assets/therapists/cacha-132.webp",
      specId: "Tekanan lembut & peregangan bahu",
      specEn: "Gentle pressure & shoulder stretching",
    },
    {
      name: "Cia",
      photo: "assets/therapists/cia.webp",
      thumb: "assets/therapists/cia-132.webp",
      specId: "Pijat Thai & tekanan titik tegang",
      specEn: "Thai stretching & deeper pressure points",
    },
    {
      name: "Karin",
      photo: "assets/therapists/karin.webp",
      thumb: "assets/therapists/karin-132.webp",
      specId: "Fokus leher, kepala & pegal kerja",
      specEn: "Neck, scalp & desk-fatigue focus",
    },
    {
      name: "Luna",
      photo: "assets/therapists/luna.webp",
      thumb: "assets/therapists/luna-132.webp",
      specId: "Pijat tradisional & minyak hangat",
      specEn: "Traditional strokes & warm oil",
    },
    {
      name: "Sora",
      photo: "assets/therapists/sora.webp",
      thumb: "assets/therapists/sora-132.webp",
      specId: "Irama perlahan & sesi 120 menit",
      specEn: "Slow cadence & 120-minute sessions",
    },
    {
      name: "April",
      photo: "assets/therapists/april.webp",
      thumb: "assets/therapists/april-132.webp",
      specId: "Terapis senior & pijat Thai kering",
      specEn: "Senior therapist & dry Thai technique",
    },
    {
      name: "Ivanna",
      photo: "assets/therapists/ivanna.webp",
      thumb: "assets/therapists/ivanna-132.webp",
      specId: "Sesi 2 terapis & fokus kaki",
      specEn: "Two-therapist rhythm & lower-body focus",
    },
    {
      name: "Nadia",
      photo: "assets/therapists/nadia.webp",
      thumb: "assets/therapists/nadia-132.webp",
      specId: "Pijat tradisional seluruh tubuh",
      specEn: "Full-body traditional massage",
    },
    {
      name: "Adel",
      photo: "assets/therapists/adel.webp",
      thumb: "assets/therapists/adel-132.webp",
      specId: "Pijat Thai & punggung bawah",
      specEn: "Thai stretching & lower-back focus",
    },
    {
      name: "Naura",
      photo: "assets/therapists/naura.webp",
      thumb: "assets/therapists/naura-132.webp",
      specId: "Pijat minyak aromatik hangat",
      specEn: "Warm aromatic oil massage",
    },
    {
      name: "Celline",
      photo: "assets/therapists/celline.webp",
      thumb: "assets/therapists/celline-132.webp",
      specId: "Tekanan sedang & ritme tenang",
      specEn: "Medium pressure & steady pace",
    },
    {
      name: "Vanessa",
      photo: "assets/therapists/vanessa.webp",
      thumb: "assets/therapists/vanessa-132.webp",
      specId: "Fokus bahu, punggung & kaki",
      specEn: "Shoulders, back & foot focus",
    },
    {
      name: "Olive",
      photo: "assets/therapists/olive.webp",
      thumb: "assets/therapists/olive-132.webp",
      specId: "Tempo lembut & sesi 2 terapis",
      specEn: "Calm cadence & two-therapist sessions",
    },
  ],
};
