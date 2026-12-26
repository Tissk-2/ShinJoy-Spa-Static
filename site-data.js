/* Shin Joy Spa - Single Source of Truth (Catalogue, Therapists, Details)
   Notes:
   - WA_NUMBER ("628113331232") & WA_DISPLAY ("+62 811-3331-232")
   - ADDRESS ("Jl. Terusan Batu Bara No. 12, Kota Malang")
   - INSTAGRAM ("@shinjoyspa")
   - SITE_URL ("https://tissk-2.github.io/ShinJoy-Spa-Static") - update to custom domain when live
   - Therapist studio stand-in portraits (assets/therapists/*.webp) & specialties
*/
window.ShinJoyData = {
  SITE_URL: "https://tissk-2.github.io/ShinJoy-Spa-Static",
  WA_NUMBER: "628113331232",
  WA_DISPLAY: "+62 811-3331-232",
  ADDRESS: "Jl. Terusan Batu Bara No. 12, Kota Malang",
  INSTAGRAM: "@shinjoyspa",
  HOURS: { open: 9, close: 21, lastStart: 20 },
  PRICES: {
    nezuko: { "60": 199000, "90": 265000, "120": 315000, "60-2": 250000 },
    "nezuko-vip": { "60": 299000, "90": 349000, "120": 499000, "60-2": 350000 },
  },
  PACKAGE_NAMES: {
    nezuko: "Nezuko",
    "nezuko-vip": "Nezuko VIP",
  },
  PACKAGE_SUMMARIES: {
    id: {
      nezuko:
        "Pijat tradisional dan Thailand berirama lembut, dengan minyak hangat atau tanpa minyak, untuk mengendurkan pegal harian.",
      "nezuko-vip":
        "Sesi personal dengan konsultasi titik tegang, pilihan racikan minyak aromatik hangat, ruang privat lebih lapang dengan bathtub rendam, dan teknik tekanan disesuaikan.",
    },
    en: {
      nezuko:
        "Gentle traditional and Thai massage flow, with warm oil or dry technique, designed to ease everyday tension.",
      "nezuko-vip":
        "Tailored session with pre-session tension mapping, choice of warm aromatic herbal oil, private suite with a personal soaking bathtub, and custom pressure depth.",
    },
  },
  DURATION_GUIDES: {
    id: {
      "60": {
        label: "60 menit",
        tagline: "Pelepas lelah harian untuk punggung, bahu, dan leher.",
        phases: [
          ["00 · 05 mnt", "Konsultasi titik pegal & pilihan minyak hangat atau kering"],
          ["05 · 50 mnt", "Alur pijat tradisional Jawa & peregangan bahu"],
          ["50 · 60 mnt", "Pelepasan leher, kulit kepala, dan kompres hangat"],
        ],
      },
      "90": {
        label: "90 menit",
        tagline: "Tempo paling seimbang untuk pemulihan seluruh tubuh tanpa tergesa.",
        phases: [
          ["00 · 05 mnt", "Pemetaan area kaku & penyesuaian tekanan"],
          ["05 · 75 mnt", "Usapan tubuh menyeluruh dari betis, punggung hingga bahu"],
          ["75 · 90 mnt", "Peregangan Thailand perlahan & penutup tenang"],
        ],
      },
      "120": {
        label: "120 menit",
        tagline: "Istirahat mendalam dari kepala hingga telapak kaki untuk kelelahan panjang.",
        phases: [
          ["00 · 10 mnt", "Percakapan tempo, minyak aromatik, dan relaksasi awal"],
          ["10 · 100 mnt", "Sesi tubuh menyeluruh dengan perhatian khusus di titik tegang"],
          ["100 · 120 mnt", "Peregangan penuh, refleksi kaki, dan istirahat akhir"],
        ],
      },
      "60-2": {
        label: "60 menit, 2 terapis",
        tagline: "Empat tangan bergerak serentak untuk pelepasan simetris yang dalam.",
        phases: [
          ["00 · 05 mnt", "Penyelarasan dua terapis & pengaturan tekanan"],
          ["05 · 50 mnt", "Irama serentak bahu, punggung, pinggul, dan kaki"],
          ["50 · 60 mnt", "Peregangan simetris & pendinginan tubuh"],
        ],
      },
    },
    en: {
      "60": {
        label: "60 minutes",
        tagline: "Focused relief for back, shoulders, and neck when your day leaves an hour.",
        phases: [
          ["00 · 05 min", "Quick pressure check and warm oil or dry Thai choice"],
          ["05 · 50 min", "Traditional Javanese flow and upper-back release"],
          ["50 · 60 min", "Neck, scalp release, and warm towel finish"],
        ],
      },
      "90": {
        label: "90 minutes",
        tagline: "Our most balanced full-body rhythm with room to linger on tight zones.",
        phases: [
          ["00 · 05 min", "Tension mapping and preferred cadence setting"],
          ["05 · 75 min", "Unhurried full-body strokes from calves to shoulders"],
          ["75 · 90 min", "Measured Thai stretching and calm closing"],
        ],
      },
      "120": {
        label: "120 minutes",
        tagline: "Deep head-to-toe restoration for long travel or heavy weekly fatigue.",
        phases: [
          ["00 · 10 min", "Unhurried check-in, oil blend, and opening breaths"],
          ["10 · 100 min", "Extended full-body bodywork lingering on stubborn knots"],
          ["100 · 120 min", "Assisted full stretch, foot relief, and quiet rest"],
        ],
      },
      "60-2": {
        label: "60 minutes, 2 therapists",
        tagline: "Four hands in synchronized rhythm for deep, symmetrical tension release.",
        phases: [
          ["00 · 05 min", "Two-therapist pressure alignment and oil choice"],
          ["05 · 50 min", "Synchronized upper and lower bodywork flow"],
          ["50 · 60 min", "Symmetrical stretch and grounding close"],
        ],
      },
    },
  },
  THERAPISTS: [
    {
      name: "Lissa",
      photo: "assets/therapists/lissa.webp",
      specId: "Pijat tradisional & relaksasi punggung",
      specEn: "Traditional flow & upper-back release",
    },
    {
      name: "Cacha",
      photo: "assets/therapists/cacha.webp",
      specId: "Tekanan lembut & peregangan bahu",
      specEn: "Gentle pressure & shoulder release",
    },
    {
      name: "Cia",
      photo: "assets/therapists/cia.webp",
      specId: "Pijat Thailand & titik tegang dalam",
      specEn: "Thai stretching & deep tension points",
    },
    {
      name: "Karin",
      photo: "assets/therapists/karin.webp",
      specId: "Fokus leher, kepala & pegal kerja",
      specEn: "Neck, scalp & desk-fatigue focus",
    },
    {
      name: "Luna",
      photo: "assets/therapists/luna.webp",
      specId: "Perpaduan tradisional & minyak hangat",
      specEn: "Traditional blend & warm herbal oil",
    },
    {
      name: "Sora",
      photo: "assets/therapists/sora.webp",
      specId: "Irama perlahan & sesi 120 menit",
      specEn: "Unhurried cadence & 120-minute rituals",
    },
    {
      name: "April",
      photo: "assets/therapists/april.webp",
      specId: "Terapis senior & terapi tanpa minyak",
      specEn: "Senior therapist & dry Thai technique",
    },
    {
      name: "Ivanna",
      photo: "assets/therapists/ivanna.webp",
      specId: "Sesi serentak 2 terapis & kaki",
      specEn: "Four-hands rhythm & lower-body relief",
    },
    {
      name: "Nadia",
      photo: "assets/therapists/nadia.webp",
      specId: "Pijat tradisional menyeluruh",
      specEn: "Full-body traditional massage",
    },
    {
      name: "Adel",
      photo: "assets/therapists/adel.webp",
      specId: "Peregangan Thailand & punggung bawah",
      specEn: "Thai stretching & lower-back care",
    },
    {
      name: "Naura",
      photo: "assets/therapists/naura.webp",
      specId: "Relaksasi minyak aromatik",
      specEn: "Aromatic warm-oil relaxation",
    },
    {
      name: "Celline",
      photo: "assets/therapists/celline.webp",
      specId: "Tekanan sedang & pemulihan tidur",
      specEn: "Medium pressure & restful recovery",
    },
    {
      name: "Vanessa",
      photo: "assets/therapists/vanessa.webp",
      specId: "Fokus bahu, punggung & refleksi",
      specEn: "Shoulders, back & foot relief",
    },
    {
      name: "Olive",
      photo: "assets/therapists/olive.webp",
      specId: "Terapi tenang & sesi 2 terapis",
      specEn: "Calm cadence & four-hands sessions",
    },
  ],
};
