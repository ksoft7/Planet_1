export interface Planet {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  modelPath: string;
  color: string;
  gradient: string;
  facts: {
    type?: string;
    surface?: string;
    atmosphere?: string;
    diameter?: string;
    distance?: string;
    moons?: string;
    dayLength?: string;
    yearLength?: string;
    temperature?: string;
    composition?: string;
    winds?: string;
    rings?: string;
    gravity?: string;
  };
  detailedInfo: string;
  scale: number;
  rotationSpeed: number;
}

export const planets: Planet[] = [
  {
    id: "mercury",
    name: "Mercury",
    subtitle: "The Swift Planet",
    description: "Mercury is the smallest planet in our solar system and closest to the Sun. It's only slightly larger than Earth's Moon.",
    modelPath: "/models/mercury.glb",
    color: "#8C7853",
    gradient: "from-amber-900 via-stone-800 to-slate-900",
    facts: {
      type: "Terrestrial",
      diameter: "4,879 km",
      distance: "57.9 million km from Sun",
      moons: "0",
      dayLength: "59 Earth days",
      yearLength: "88 Earth days",
      temperature: "-180°C to 430°C",
      surface: "Cratered, rocky"
    },
    detailedInfo: "Mercury has no atmosphere to retain heat, causing extreme temperature variations. Despite being closest to the Sun, it's not the hottest planet due to its lack of atmosphere.",
    scale: 1.5,
    rotationSpeed: 0.002
  },
  {
    id: "venus",
    name: "Venus",
    subtitle: "Earth's Twin",
    description: "Venus is the second planet from the Sun and is Earth's closest planetary neighbor. It's often called Earth's twin because of their similar size.",
    modelPath: "/models/venus.glb",
    color: "#E6C35C",
    gradient: "from-yellow-600 via-orange-700 to-slate-900",
    facts: {
      type: "Terrestrial",
      diameter: "12,104 km",
      distance: "108.2 million km from Sun",
      moons: "0",
      dayLength: "243 Earth days",
      yearLength: "225 Earth days",
      temperature: "465°C average",
      atmosphere: "Dense CO2, sulfuric acid clouds"
    },
    detailedInfo: "Venus rotates backwards compared to most planets, meaning the Sun rises in the west and sets in the east. Its thick atmosphere traps heat, making it the hottest planet.",
    scale: 1.8,
    rotationSpeed: 0.001
  },
  {
    id: "earth",
    name: "Earth",
    subtitle: "Our Home World",
    description: "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 71% of Earth's surface is water.",
    modelPath: "/models/earth.glb",
    color: "#4A90D9",
    gradient: "from-blue-600 via-green-700 to-slate-900",
    facts: {
      type: "Terrestrial",
      diameter: "12,742 km",
      distance: "149.6 million km from Sun",
      moons: "1 (The Moon)",
      dayLength: "24 hours",
      yearLength: "365.25 days",
      temperature: "15°C average",
      atmosphere: "Nitrogen, Oxygen"
    },
    detailedInfo: "Earth is the only planet not named after a Greek or Roman deity. It has a powerful magnetic field that protects us from harmful solar radiation.",
    scale: 1.8,
    rotationSpeed: 0.003
  },
  {
    id: "mars",
    name: "Mars",
    subtitle: "The Red Planet",
    description: "Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System. It's often called the Red Planet due to iron oxide on its surface.",
    modelPath: "/models/mars.glb",
    color: "#C1440E",
    gradient: "from-red-700 via-orange-800 to-slate-900",
    facts: {
      type: "Terrestrial",
      surface: "Rocky, Dusty",
      atmosphere: "Thin CO2",
      diameter: "6,779 km",
      distance: "227.9 million km from Sun",
      moons: "Phobos, Deimos",
      dayLength: "24.6 hours",
      yearLength: "687 Earth days"
    },
    detailedInfo: "Mars has the largest volcano in the solar system, Olympus Mons, and a canyon system, Valles Marineris, that would stretch across the United States.",
    scale: 1.6,
    rotationSpeed: 0.003
  },
  {
    id: "jupiter",
    name: "Jupiter",
    subtitle: "Giant of Gas",
    description: "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It's a gas giant with a mass more than two and a half times that of all other planets combined.",
    modelPath: "/models/jupiter.glb",
    color: "#D4A574",
    gradient: "from-amber-700 via-orange-900 to-slate-900",
    facts: {
      type: "Gas Giant",
      diameter: "139,820 km",
      distance: "778.5 million km from Sun",
      moons: "95 known moons",
      dayLength: "10 hours",
      yearLength: "12 Earth years",
      composition: "Hydrogen, Helium",
      gravity: "2.4x Earth's gravity"
    },
    detailedInfo: "Jupiter's Great Red Spot is a massive storm that has been raging for at least 400 years. The planet acts as a cosmic vacuum cleaner, protecting inner planets from asteroid impacts.",
    scale: 2.5,
    rotationSpeed: 0.004
  },
  {
    id: "saturn",
    name: "Saturn",
    subtitle: "The Ringed Beauty",
    description: "Saturn is the sixth planet from the Sun and the second-largest in the Solar System. It's famous for its spectacular ring system made of ice and rock.",
    modelPath: "/models/saturn.glb",
    color: "#E8D4A8",
    gradient: "from-yellow-700 via-amber-800 to-slate-900",
    facts: {
      type: "Gas Giant",
      diameter: "116,460 km",
      distance: "1.4 billion km from Sun",
      moons: "146 known moons",
      dayLength: "10.7 hours",
      yearLength: "29 Earth years",
      rings: "7 main ring groups",
      composition: "Hydrogen, Helium"
    },
    detailedInfo: "Saturn's density is so low that it would float in water if there was a bathtub big enough. Its moon Titan is larger than Mercury and has its own atmosphere.",
    scale: 2.3,
    rotationSpeed: 0.003
  },
  {
    id: "uranus",
    name: "Uranus",
    subtitle: "The Tilted Giant",
    description: "Uranus is the seventh planet from the Sun. It has the third-largest diameter and fourth-largest mass in our solar system, and rotates on its side.",
    modelPath: "/models/uranus.glb",
    color: "#7DE3E3",
    gradient: "from-cyan-600 via-teal-700 to-slate-900",
    facts: {
      type: "Ice Giant",
      diameter: "50,724 km",
      distance: "2.9 billion km from Sun",
      moons: "27 known moons",
      dayLength: "17 hours",
      yearLength: "84 Earth years",
      temperature: "-224°C average",
      composition: "Water, Methane, Ammonia ices"
    },
    detailedInfo: "Uranus rotates at nearly a 90-degree angle, essentially spinning on its side. This unique tilt causes extreme seasons lasting over 20 years each.",
    scale: 2.0,
    rotationSpeed: 0.002
  },
  {
    id: "neptune",
    name: "Neptune",
    subtitle: "The Ice Giant",
    description: "Neptune is the eighth and farthest known planet from the Sun. It's the fourth-largest planet by diameter and the third-most-massive planet.",
    modelPath: "/models/neptune.glb",
    color: "#4B70DD",
    gradient: "from-blue-700 via-indigo-800 to-slate-900",
    facts: {
      type: "Ice Giant",
      composition: "Ices & Rock",
      winds: "Supersonic (2,100 km/h)",
      diameter: "49,244 km",
      distance: "4.5 billion km from Sun",
      moons: "16 known moons",
      dayLength: "16 hours",
      yearLength: "165 Earth years"
    },
    detailedInfo: "Neptune has the strongest winds in the solar system, reaching speeds of 2,100 km/h. It was the first planet located through mathematical predictions rather than observation.",
    scale: 2.0,
    rotationSpeed: 0.003
  },
  {
    id: "pluto",
    name: "Pluto",
    subtitle: "The Dwarf Planet",
    description: "Pluto is a dwarf planet in the Kuiper belt, a ring of bodies beyond Neptune. It was reclassified from a planet to a dwarf planet in 2006.",
    modelPath: "/models/pluto.glb",
    color: "#C9B8A8",
    gradient: "from-stone-600 via-gray-700 to-slate-900",
    facts: {
      type: "Dwarf Planet",
      diameter: "2,377 km",
      distance: "5.9 billion km from Sun",
      moons: "5 (Charon, Nix, Hydra, Kerberos, Styx)",
      dayLength: "6.4 Earth days",
      yearLength: "248 Earth years",
      temperature: "-230°C average",
      surface: "Nitrogen ice, methane ice"
    },
    detailedInfo: "Pluto has a heart-shaped glacier called Tombaugh Regio, named after its discoverer. Its largest moon, Charon, is so large that Pluto and Charon orbit a common center of gravity.",
    scale: 1.2,
    rotationSpeed: 0.002
  }
];

export const getPlanetById = (id: string): Planet | undefined => {
  return planets.find(p => p.id === id);
};
