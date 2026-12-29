// بيانات احتياطية من المصادر الرسمية يوم 29 ديسمبر 2026 لتشغيل الموقع بدون إنترنت.
const savedPictures = [
  {
    date: "2026-12-29",
    title: "The Rings and Moons of Uranus",
    media_type: "image",
    url: "./assets/images/apod/2026-12-29.jpg",
    source:
      "https://science.nasa.gov/image-article/apod-2026-december-29-the-rings-and-moons-of-uranus/",
    copyright: "NASA, ESA, CSA, STScI",
    explanation:
      "Webb’s infrared camera reveals faint rings wrapped almost vertically around Uranus. Look closely at the dark space on either side of the bright planet. Nine of the points of light are its moons. As each moon orbits, its speed changes with its distance from Uranus.",
  },
  {
    date: "2026-12-28",
    title: "Moon Corona, Halo, and Arcs over Manitoba",
    media_type: "image",
    url: "./assets/images/apod/2026-12-28.jpg",
    source:
      "https://science.nasa.gov/image-article/apod-2026-december-28-moon-corona-halo-and-arcs-over-manitoba/",
    copyright: "Brent Mckean",
    explanation:
      "A winter sky in Manitoba turned the Moon into the center of several circles of light. Tiny droplets can diffract moonlight into a corona. Higher up, ice crystals bend the light into a wider halo and arcs. The different patterns reveal what is floating in the clouds.",
  },
  {
    date: "2026-12-27",
    title: "Geminid Meteors over the Mangyu Waterfall",
    media_type: "image",
    url: "./assets/images/apod/2026-12-27.jpg",
    source:
      "https://science.nasa.gov/image-article/apod-2026-december-27-geminid-meteors-over-the-mangyu-waterfall/",
    copyright: "Luo Hongyang",
    explanation:
      "Bright streaks spread out above the Mangyu Waterfall during the annual Geminid meteor shower. Follow the trails back across the sky and they appear to meet in Gemini. The streaks are made by small particles entering Earth’s atmosphere.",
  },
  {
    date: "2026-12-26",
    title: "Starry Night by Jean-François Millet",
    media_type: "image",
    url: "./assets/images/apod/2026-12-26.jpg",
    source:
      "https://science.nasa.gov/image-article/apod-2026-december-26-starry-night-by-jean-francois-millet/",
    copyright:
      "Digital reproduction:  Yale University Art Gallery - Text Acknowledgement:  Letty Bonnell",
    explanation:
      "Jean-François Millet painted this night landscape around 1850. Above the dark fields, patches of light draw the eye from the horizon up into the stars.",
  },
  {
    date: "2026-12-25",
    title: "Star Forming Region S106: The Celestial Snow Angel",
    media_type: "image",
    url: "./assets/images/apod/2026-12-25.jpg",
    source:
      "https://science.nasa.gov/image-article/apod-2026-december-25-star-forming-region-s106-the-celestial-snow-angel/",
    copyright:
      "X-ray: NASA/CXC/SAO, Optical/Infrared: NASA/ESA/STScI/HST, NAOJ/Mauna Kea/Subaru, Image Processing: NASA/CXC/SAO/L. Frattare",
    explanation:
      "The two wings in this image are lobes of hot gas, shaped by a massive young star inside Sharpless 106. A dark band of dust crosses the central region. Combining observations at several wavelengths reveals both the glowing cloud and stars hidden in the dust.",
  },
  {
    date: "2026-12-24",
    title: "A Christmas Tree Star Cluster in X-Rays",
    media_type: "image",
    url: "./assets/images/apod/2026-12-24.jpg",
    source:
      "https://science.nasa.gov/image-article/apod-2026-december-24-a-christmas-tree-star-cluster-in-x-rays/",
    copyright:
      "X-ray: NASA/CXC/SAO, Optical: B. Meincke, Image Processing: NASA/CXC/SAO/L. Frattare",
    explanation:
      "In NGC 2264, young stars shine brightly in X-rays. The green color in this composite was chosen to reveal the X-ray emission. Together with the optical view, it traces the Christmas Tree Cluster.",
  },
  {
    date: "2024-03-14",
    title: "Moon Pi and Mountain Shadow",
    media_type: "image",
    url: "./assets/images/apod/2024-03-14.jpg",
    source:
      "https://science.nasa.gov/image-article/apod-2024-march-14-moon-pi-and-mountain-shadow/",
    copyright: "Daniel López, El Cielo de Canarias",
    explanation:
      "The full Moon rises near the tip of the shadow cast by Mount Teide in the Canary Islands. A full Moon lies roughly opposite the Sun in our sky, an angle of 180 degrees or π radians. That geometry brings the Moon and the shadow together in this view.",
  },
];

const savedLaunches = [
  {
    id: "0825dab9-0f0f-4855-818e-3e88038d5799",
    name: "Falcon 9 Block 5 | USSF-494",
    net: "2026-12-30T01:20:00Z",
    net_precision: {
      name: "Minute",
    },
    status: {
      name: "Go for Launch",
      abbrev: "Go",
    },
    rocket: {
      configuration: {
        name: "Falcon 9",
        full_name: "Falcon 9 Block 5",
      },
    },
    launch_service_provider: {
      name: "SpaceX",
    },
    mission: {
      name: "USSF-494",
      type: "Government/Top Secret",
      description:
        "A classified mission for the United States Space Force, with a batch of Starshield satellites for the SDN Backbone program.\r\n\r\nThe Space Data Network Backbone (SDN Backbone) is a proliferated LEO satellite constellation which functions as an integrated communication network, providing robust, resilient, high-capacity, and low-latency data transport for the Joint Force. The SDN Backbone works alongside the Space Development Agency’s (SDA) Transport Layer and will be responsible for high throughput, low latency data backhaul. Together, these systems will form a unified and open architecture to provide critical data transport for current and future Department of War missions.",
      orbit: {
        name: "Low Earth Orbit",
      },
    },
    pad: {
      name: "Space Launch Complex 4E",
      country: {
        name: "United States of America",
        alpha_3_code: "USA",
      },
      location: {
        name: "Vandenberg SFB, CA, USA",
      },
    },
    image: {
      id: 2797,
      image_url: "./assets/images/launches/2797.jpg",
      credit: "SpaceX",
    },
  },
  {
    id: "935c53f8-218c-425f-9644-6d083e9aa2fc",
    name: "Falcon 9 Block 5 | Starlink Group 15-19",
    net: "2027-01-02T17:38:00Z",
    net_precision: {
      name: "Minute",
    },
    status: {
      name: "Go for Launch",
      abbrev: "Go",
    },
    rocket: {
      configuration: {
        name: "Falcon 9",
        full_name: "Falcon 9 Block 5",
      },
    },
    launch_service_provider: {
      name: "SpaceX",
    },
    mission: {
      name: "Starlink Group 15-19",
      type: "Communications",
      description:
        "A batch of 27 satellites for the Starlink mega-constellation - SpaceX's project for space-based Internet communication system.",
      orbit: {
        name: "Low Earth Orbit",
      },
    },
    pad: {
      name: "Space Launch Complex 4E",
      country: {
        name: "United States of America",
        alpha_3_code: "USA",
      },
      location: {
        name: "Vandenberg SFB, CA, USA",
      },
    },
    image: {
      id: 1296,
      image_url: "./assets/images/launches/1296.png",
      credit: "SpaceX",
    },
  },
  {
    id: "21561fba-dc41-41b3-9d18-e13339fc3396",
    name: "H3-30 | IGS Optical Time Diversification 1",
    net: "2027-01-10T23:00:00Z",
    net_precision: {
      name: "Minute",
    },
    status: {
      name: "Go for Launch",
      abbrev: "Go",
    },
    rocket: {
      configuration: {
        name: "H3-30",
        full_name: "H3-30",
      },
    },
    launch_service_provider: {
      name: "Mitsubishi Heavy Industries",
    },
    mission: {
      name: "IGS Optical Time Diversification 1",
      type: "Government/Top Secret",
      description:
        "The IGS Optical Time Diversification 1 is a Japanese optical reconnaissance satellite. The satellite is operated by the Cabinet Satellite Information Center. The satellite serves both Japan's national defense and civil natural disaster monitoring.\r\n\r\nThe Time Diversification series include reconnaissance satellites in medium inclination LEO to improve revisiting time for specific locations.",
      orbit: {
        name: "Low Earth Orbit",
      },
    },
    pad: {
      name: "Yoshinobu Launch Complex LP-2",
      country: {
        name: "Japan",
        alpha_3_code: "JPN",
      },
      location: {
        name: "Tanegashima Space Center, Japan",
      },
    },
    image: {
      id: 2850,
      image_url: "./assets/images/launches/2850.jpg",
      credit: "JAXA",
    },
  },
  {
    id: "2827cda3-4066-4607-a3f5-2baac564cafd",
    name: "Long March 12 | SatNet LEO Group TBD?",
    net: "2027-01-16T14:00:00Z",
    net_precision: {
      name: "Hour",
    },
    status: {
      name: "To Be Confirmed",
      abbrev: "TBC",
    },
    rocket: {
      configuration: {
        name: "Long March 12",
        full_name: "Long March 12",
      },
    },
    launch_service_provider: {
      name: "China Aerospace Science and Technology Corporation",
    },
    mission: {
      name: "SatNet LEO Group TBD?",
      type: "Communications",
      description:
        "A batch of 9 Low Earth Orbit communication satellites for the Chinese state owned SatNet constellation operated by the China Satellite Network Group.\r\n\r\nThe constellation will eventually consists of 13000 satellites.",
      orbit: {
        name: "Low Earth Orbit",
      },
    },
    pad: {
      name: "Commercial LC-2",
      country: {
        name: "China",
        alpha_3_code: "CHN",
      },
      location: {
        name: "Wenchang Space Launch Site, People's Republic of China",
      },
    },
    image: {
      id: 2282,
      image_url: "./assets/images/launches/2282.jpg",
      credit: "Unknown",
    },
  },
  {
    id: "07e945c1-2ec6-4d29-a500-1afbe920440f",
    name: "Atlas V N22 | Starliner-1",
    net: "2027-01-19T19:35:00Z",
    net_precision: {
      name: "Minute",
    },
    status: {
      name: "To Be Confirmed",
      abbrev: "TBC",
    },
    rocket: {
      configuration: {
        name: "Atlas V N22",
        full_name: "Atlas V N22",
      },
    },
    launch_service_provider: {
      name: "United Launch Alliance",
    },
    mission: {
      name: "Starliner-1",
      type: "Human Exploration",
      description:
        "Starliner-1 is the first operational flight of a Starliner spacecraft to the International Space Station as part of NASA's Commercial Crew Program. Due to problems with the Starliner spacecraft's RCS attitude control system during the Crew Flight Test mission in 2024, this mission has been re-scoped to not carry a crew by NASA. It will instead deliver necessary cargo to the orbital laboratory and allow in-flight validation of the system upgrades implemented following the Crew Flight Test mission.",
      orbit: {
        name: "Low Earth Orbit",
      },
    },
    pad: {
      name: "Space Launch Complex 41",
      country: {
        name: "United States of America",
        alpha_3_code: "USA",
      },
      location: {
        name: "Cape Canaveral SFS, FL, USA",
      },
    },
    image: {
      id: 1706,
      image_url: "./assets/images/launches/1706.jpg",
      credit: null,
    },
  },
  {
    id: "7149bbf6-bf27-4115-bb19-8c7c7b93fad9",
    name: "KAIROS | JSDF SDA Demonstration satellite",
    net: "2027-01-22T06:00:00Z",
    net_precision: {
      name: "Minute",
    },
    status: {
      name: "Go for Launch",
      abbrev: "Go",
    },
    rocket: {
      configuration: {
        name: "KAIROS",
        full_name: "Kii-based Advanced & Instant ROcket System",
      },
    },
    launch_service_provider: {
      name: "Space One",
    },
    mission: {
      name: "JSDF SDA Demonstration satellite",
      type: "Space Situational Awareness",
      description:
        "Demonstration satellite for Space Domain Awareness (SDA) observations of objects in low and high Earth orbits for the Japanese Ministry of Defense.",
      orbit: {
        name: "Sun-Synchronous Orbit",
      },
    },
    pad: {
      name: "Space One Launch Pad",
      country: {
        name: "Japan",
        alpha_3_code: "JPN",
      },
      location: {
        name: "Spaceport Kii, Japan",
      },
    },
    image: {
      id: 1754,
      image_url: "./assets/images/launches/1754.jpg",
      credit: null,
    },
  },
  {
    id: "0d6ad64c-3aed-4041-b095-e1d951bc6d29",
    name: "Electron | Aspera",
    net: "2027-01-29T00:00:00Z",
    net_precision: {
      name: "Day",
    },
    status: {
      name: "To Be Determined",
      abbrev: "TBD",
    },
    rocket: {
      configuration: {
        name: "Electron",
        full_name: "Electron",
      },
    },
    launch_service_provider: {
      name: "Rocket Lab",
    },
    mission: {
      name: "Aspera",
      type: "Astrophysics",
      description:
        "Aspera houses an ultraviolet telescope and will examine hot gas in the  intergalactic medium, thought to be contributing to the birth of stars and planets. Aspera will be the first NASA astrophysics mission to gather and map these ultraviolet light signatures, potentially unlocking a deeper understanding of the origins of stars, planets, and life in the universe.",
      orbit: {
        name: "Low Earth Orbit",
      },
    },
    pad: {
      name: "Unknown Pad",
      country: {
        name: "New Zealand",
        alpha_3_code: "NZL",
      },
      location: {
        name: "Rocket Lab Launch Complex 1, Mahia Peninsula, New Zealand",
      },
    },
    image: {
      id: 1727,
      image_url: "./assets/images/launches/1727.jpg",
      credit: null,
    },
  },
  {
    id: "22e117bf-041c-49d5-9d09-7b180036e143",
    name: "Ariane 62 | Metop-SG B1",
    net: "2027-01-31T00:00:00Z",
    net_precision: {
      name: "Month",
    },
    status: {
      name: "To Be Determined",
      abbrev: "TBD",
    },
    rocket: {
      configuration: {
        name: "Ariane 62",
        full_name: "Ariane 62",
      },
    },
    launch_service_provider: {
      name: "Arianespace",
    },
    mission: {
      name: "Metop-SG B1",
      type: "Earth Science",
      description:
        "Second of EUMETSAT's second generation of Metop weather satellites.",
      orbit: {
        name: "Sun-Synchronous Orbit",
      },
    },
    pad: {
      name: "Ariane Launch Area 4",
      country: {
        name: "French Guiana",
        alpha_3_code: "GUF",
      },
      location: {
        name: "Guiana Space Centre, French Guiana",
      },
    },
    image: {
      id: 2123,
      image_url: "./assets/images/launches/2123.jpg",
      credit: "ESA/CNES/Arianespace/ArianeGroup/Optique vidéo du CSG–S. Martin",
    },
  },
  {
    id: "c277ebf9-3ce3-49d6-b212-2f350a2b89ee",
    name: "Falcon 9 Block 5 | Amazon Leo (LF-05)",
    net: "2027-01-31T00:00:00Z",
    net_precision: {
      name: "Month",
    },
    status: {
      name: "To Be Determined",
      abbrev: "TBD",
    },
    rocket: {
      configuration: {
        name: "Falcon 9",
        full_name: "Falcon 9 Block 5",
      },
    },
    launch_service_provider: {
      name: "SpaceX",
    },
    mission: {
      name: "Amazon Leo (LF-05)",
      type: "Communications",
      description:
        "Amazon Leo, formerly known as Project Kuiper, is a mega constellation of satellites in Low Earth Orbit designed to offer broadband internet access managed by Kuiper Systems LLC, a subsidiary of Amazon. This constellation is planned to be composed of 3,276 satellites. The satellites are projected to be placed in 98 orbital planes in three orbital layers, one at 590 km, 610 km and 630 km altitude.",
      orbit: {
        name: "Low Earth Orbit",
      },
    },
    pad: {
      name: "Space Launch Complex 40",
      country: {
        name: "United States of America",
        alpha_3_code: "USA",
      },
      location: {
        name: "Cape Canaveral SFS, FL, USA",
      },
    },
    image: {
      id: 1736,
      image_url: "./assets/images/launches/1736.jpg",
      credit: "SpaceX",
    },
  },
];

const savedPlanets = [
  {
    englishName: "Uranus",
    semimajorAxis: 2870658186,
    perihelion: 2734998229,
    aphelion: 3006318143,
    eccentricity: 0.0457,
    inclination: 0.772,
    mass: {
      massValue: 8.68127,
      massExponent: 25,
    },
    vol: {
      volValue: 6.833,
      volExponent: 13,
    },
    density: 1.27,
    gravity: 8.87,
    escape: 21380,
    meanRadius: 25362,
    sideralOrbit: 30685.4,
    sideralRotation: -17.24,
    discoveredBy: "William Herschel",
    discoveryDate: "13/03/1781",
    axialTilt: 97.77,
    avgTemp: 76,
    bodyType: "Planet",
    description:
      "Uranus is the seventh planet from the Sun. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System. Uranus is unique in that it rotates on its side.",
    type: "Ice Giant",
    moonCount: 29,
  },
  {
    englishName: "Neptune",
    semimajorAxis: 4498396441,
    perihelion: 4459753056,
    aphelion: 4537039826,
    eccentricity: 0.0113,
    inclination: 1.769,
    mass: {
      massValue: 1.02413,
      massExponent: 26,
    },
    vol: {
      volValue: 6.254,
      volExponent: 13,
    },
    density: 1.638,
    gravity: 11.15,
    escape: 23560,
    meanRadius: 24622,
    sideralOrbit: 60189,
    sideralRotation: 16.11,
    discoveredBy: "Urbain Le Verrier, John Couch Adams, Johann Galle",
    discoveryDate: "23/09/1846",
    axialTilt: 28.3,
    avgTemp: 55,
    bodyType: "Planet",
    description:
      "Neptune is the eighth and farthest known planet from the Sun in the Solar System. It is the fourth-largest planet by diameter and the third-most-massive planet.",
    type: "Ice Giant",
    moonCount: 16,
  },
  {
    englishName: "Jupiter",
    semimajorAxis: 778340821,
    perihelion: 740379835,
    aphelion: 816620000,
    eccentricity: 0.0489,
    inclination: 1.304,
    mass: {
      massValue: 1.89819,
      massExponent: 27,
    },
    vol: {
      volValue: 1.43128,
      volExponent: 15,
    },
    density: 1.3262,
    gravity: 24.79,
    escape: 60200,
    meanRadius: 69911,
    sideralOrbit: 4332.589,
    sideralRotation: 9.925,
    discoveredBy: "",
    discoveryDate: "",
    axialTilt: 3.12,
    avgTemp: 165,
    bodyType: "Planet",
    description:
      "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets combined.",
    type: "Gas Giant",
    moonCount: 115,
  },
  {
    englishName: "Mars",
    semimajorAxis: 227939200,
    perihelion: 206700000,
    aphelion: 249200000,
    eccentricity: 0.0935,
    inclination: 1.85,
    mass: {
      massValue: 6.41712,
      massExponent: 23,
    },
    vol: {
      volValue: 1.6318,
      volExponent: 11,
    },
    density: 3.9341,
    gravity: 3.71,
    escape: 5030,
    meanRadius: 3389.5,
    sideralOrbit: 686.98,
    sideralRotation: 24.6229,
    discoveredBy: "",
    discoveryDate: "",
    axialTilt: 25.19,
    avgTemp: 210,
    bodyType: "Planet",
    description:
      'Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System. Named after the Roman god of war, it is often referred to as the "Red Planet" due to its reddish appearance.',
    type: "Terrestrial",
    moonCount: 2,
  },
  {
    englishName: "Mercury",
    semimajorAxis: 57909050,
    perihelion: 46001200,
    aphelion: 69816900,
    eccentricity: 0.2056,
    inclination: 7,
    mass: {
      massValue: 3.30114,
      massExponent: 23,
    },
    vol: {
      volValue: 6.083,
      volExponent: 10,
    },
    density: 5.4291,
    gravity: 3.7,
    escape: 4250,
    meanRadius: 2439.4,
    sideralOrbit: 87.969,
    sideralRotation: 1407.6,
    discoveredBy: "",
    discoveryDate: "",
    axialTilt: 0.0352,
    avgTemp: 0,
    bodyType: "Planet",
    description:
      "Mercury is the smallest planet in the Solar System and the closest to the Sun. Its orbit around the Sun takes 87.97 Earth days, the shortest of all the planets in the Solar System.",
    type: "Terrestrial",
    moonCount: 0,
  },
  {
    englishName: "Saturn",
    semimajorAxis: 1426666422,
    perihelion: 1349823615,
    aphelion: 1503509229,
    eccentricity: 0.0565,
    inclination: 2.485,
    mass: {
      massValue: 5.68336,
      massExponent: 26,
    },
    vol: {
      volValue: 8.2713,
      volExponent: 14,
    },
    density: 0.6871,
    gravity: 10.44,
    escape: 36090,
    meanRadius: 58232,
    sideralOrbit: 10759.22,
    sideralRotation: 10.656,
    discoveredBy: "",
    discoveryDate: "",
    axialTilt: 26.73,
    avgTemp: 134,
    bodyType: "Planet",
    description:
      "Saturn is the sixth planet from the Sun and the second-largest in the Solar System. It is a gas giant with an average radius about nine times that of Earth, and is best known for its extensive ring system.",
    type: "Gas Giant",
    moonCount: 293,
  },
  {
    englishName: "Earth",
    semimajorAxis: 149598023,
    perihelion: 147095000,
    aphelion: 152100000,
    eccentricity: 0.0167,
    inclination: 0,
    mass: {
      massValue: 5.97237,
      massExponent: 24,
    },
    vol: {
      volValue: 1.08321,
      volExponent: 12,
    },
    density: 5.5136,
    gravity: 9.80665,
    escape: 11190,
    meanRadius: 6371.0084,
    sideralOrbit: 365.256,
    sideralRotation: 23.9345,
    discoveredBy: "",
    discoveryDate: "",
    axialTilt: 23.4393,
    avgTemp: 288,
    bodyType: "Planet",
    description:
      "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 29% of Earth's surface is land consisting of continents and islands. The remaining 71% is covered with water.",
    type: "Terrestrial",
    moonCount: 1,
  },
  {
    englishName: "Venus",
    semimajorAxis: 108208475,
    perihelion: 107477000,
    aphelion: 108939000,
    eccentricity: 0.0067,
    inclination: 3.39,
    mass: {
      massValue: 4.86747,
      massExponent: 24,
    },
    vol: {
      volValue: 9.2843,
      volExponent: 11,
    },
    density: 5.243,
    gravity: 8.87,
    escape: 10360,
    meanRadius: 6051.8,
    sideralOrbit: 224.701,
    sideralRotation: -5832.5,
    discoveredBy: "",
    discoveryDate: "",
    axialTilt: 177.36,
    avgTemp: 737,
    bodyType: "Planet",
    description:
      "Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty. As the second-brightest natural object in the night sky after the Moon, Venus can cast shadows.",
    type: "Terrestrial",
    moonCount: 0,
  },
];
