import type { Guide, PackageDeal, ProjectStory } from "@/lib/types";

export const packages: PackageDeal[] = [
  {
    slug: "the-smart-home",
    title: "The Smart Home",
    audience: "Motorized living",
    summary: "Linea rollers, a studio venetian, and a quoted glass-wall motor run — one house, one control story.",
    price: 9908,
    includes: [
      "Linea Light-Filtering Roller",
      "Studio Office Venetian",
      "Motorized Glass Wall System (quoted)",
    ],
    productHandles: [
      "skugga-linea-light-filtering-roller-4",
      "skugga-studio-office-venetian-3",
      "skugga-motorized-glass-wall-system-13",
    ],
    image: "/media/catalog/linea-roller.jpg",
  },
  {
    slug: "the-blackout-package",
    title: "The Blackout Package",
    audience: "Sleep and privacy",
    summary: "Layered sheer plus drape, recessed luxury track, and a hotel suite treatment for rooms that need night.",
    price: 5410,
    includes: [
      "Layered Sheer and Drape",
      "Recessed Track Luxury Drape",
      "Hotel Layered Suite Treatment",
    ],
    productHandles: [
      "skugga-layered-sheer-and-drape-9",
      "skugga-recessed-track-luxury-drape-11",
      "skugga-hotel-layered-suite-treatment-17",
    ],
    image: "/media/catalog/luxury-track.jpg",
  },
  {
    slug: "the-energy-package",
    title: "The Energy Package",
    audience: "Solar and climate",
    summary: "A frame roller, frost film, and exterior louvers — glass that works harder in sun.",
    price: 5294,
    includes: ["Frame Roller Shade", "Frost Privacy Film", "Exterior Vertical Louvers"],
    productHandles: [
      "skugga-frame-roller-shade-5",
      "skugga-frost-privacy-film-12",
      "skugga-exterior-vertical-louvers-14",
    ],
    image: "/media/catalog/exterior-louver.jpg",
  },
  {
    slug: "the-luxury-package",
    title: "The Luxury Package",
    audience: "Architectural living",
    summary: "Ceiling linen, oat linen with a black rod, and the recessed track suite — cloth specified as a room.",
    price: 3850,
    includes: [
      "Ceiling-Mount Linen Drape",
      "Oat Linen with Black Rod",
      "Recessed Track Luxury Drape",
    ],
    productHandles: [
      "skugga-ceiling-mount-linen-drape-8",
      "skugga-oat-linen-with-black-rod-10",
      "skugga-recessed-track-luxury-drape-11",
    ],
    image: "/media/catalog/linen-drape.jpg",
  },
  {
    slug: "commercial-privacy-package",
    title: "Commercial Privacy Package",
    audience: "Offices and hotels",
    summary: "Desk rollers, partition shading, and a hotel suite layer. Quoted as a floor when the glass run is long.",
    price: 9010,
    includes: [
      "Commercial Desk Roller",
      "Office Glass Partition Shading (quoted)",
      "Hotel Layered Suite Treatment",
    ],
    productHandles: [
      "skugga-commercial-desk-roller-6",
      "skugga-office-glass-partition-shading-16",
      "skugga-hotel-layered-suite-treatment-17",
    ],
    image: "/media/catalog/office-glass.jpg",
  },
];

export const projects: ProjectStory[] = [
  {
    slug: "nordic-living-glass",
    title: "A living room that needed a shade, not a slogan",
    category: "Residential",
    dek: "Black-framed glass, a stair, and rollers that actually sit in the opening.",
    image: "/media/catalog/linea-roller.jpg",
    body: "The Linea roller listing uses this room. We do not invent a client name or a before-and-after. The point is the glass: large, black-framed, and bright enough that a light-filtering cloth is the first specification — drapery can layer later.",
  },
  {
    slug: "office-window-wall",
    title: "Desk glass in the city",
    category: "Commercial",
    dek: "A counter, four chairs, and shade chains at the mullions.",
    image: "/media/catalog/commercial-roller.jpg",
    body: "Commercial rollers are photographed on this window wall. Glare on a laptop is the brief. We do not claim a named tenant or a LEED plaque. Measure the mullion spacing before you order a tube.",
  },
  {
    slug: "dusk-facade",
    title: "Fins on a charcoal house",
    category: "Exterior",
    dek: "Vertical louvers as architecture, not a patio accessory.",
    image: "/media/catalog/exterior-louver.jpg",
    body: "The dusk photo is the louver product. Interior blinds do not belong on this elevation. If you need operable fins, that is a quote — the catalog photo shows the fixed architectural set.",
  },
];

export const guides: Guide[] = [
  {
    slug: "how-to-measure-windows",
    title: "How to Measure Your Windows",
    dek: "Inside mount, outside mount, and what to write down before a shade is cut.",
    category: "Measure",
    readMinutes: 7,
    sections: [
      {
        heading: "Measure the opening, not the glass alone",
        body: "For an inside mount, width is the tightest point of the frame, three places, and you use the smallest number. Height is top to sill. Deduct what the manufacturer asks — Skugga will confirm on made-to-measure orders. Outside mount is the treatment width you want to cover, usually past the frame.",
      },
      {
        heading: "Depth and obstacles",
        body: "Note handles, cranks, and alarm contacts. A roller cassette needs depth. A venetian needs clearance for the slat tilt. If the photo on a product page shows a deep frame, do not assume your vinyl retrofit has the same pocket.",
      },
      {
        heading: "What we will not pretend",
        body: "This guide is not a substitute for a trade measure on glass walls, bays, or motorized runs. Those are quoted after a site visit or a drawing.",
      },
    ],
  },
  {
    slug: "blinds-vs-shades-vs-drapery",
    title: "Blinds vs Shades vs Drapery",
    dek: "Which product is in the photo, and which problem it actually solves.",
    category: "Buying guides",
    readMinutes: 6,
    sections: [
      {
        heading: "Blinds tilt",
        body: "Venetians and minis control direction of light. The Fjord and Studio listings are blinds because the photos show slats. They do not disappear into a cassette.",
      },
      {
        heading: "Shades drop",
        body: "Rollers and the bay mixed set are cloth on a tube. Better for large glass and a quiet line. Pair with drapery if you want softness at night.",
      },
      {
        heading: "Drapery stacks",
        body: "Linen and layered sheers need a track or rod and somewhere to park the cloth. They are not a substitute for a solar roller on west glass.",
      },
    ],
  },
  {
    slug: "light-control-and-privacy",
    title: "Light Control and Privacy",
    dek: "Openness, frost, and what blackout actually means on this site.",
    category: "Buying guides",
    readMinutes: 5,
    sections: [
      {
        heading: "Filtering is not blackout",
        body: "Linea and the commercial desk roller are light-filtering. You will still see a bright room. Blackout is listed only on layered drapery and the hotel suite treatment, where the photo shows a heavy cloth.",
      },
      {
        heading: "Film for wet rooms",
        body: "The frost film listing is a bath window. Do not hang untreated cloth in a shower steam path.",
      },
    ],
  },
  {
    slug: "motorization-without-the-myth",
    title: "Motorize Your Home — Without Invented Apps",
    dek: "Tubes, remotes, and what “smart” means until a hub is connected.",
    category: "Motorization",
    readMinutes: 6,
    sections: [
      {
        heading: "What you are buying",
        body: "A tubular motor in the shade tube, a charger or a circuit, and a remote. Whole-house scenes are quoted on the glass-wall system. Skugga does not name a voice assistant partnership that does not exist.",
      },
      {
        heading: "When to motorize",
        body: "High glass, wide bays, and anything you would otherwise climb a ladder to close. Small minis can stay on a wand.",
      },
    ],
  },
  {
    slug: "commercial-and-trade-spec",
    title: "Specifying for Offices and Hotels",
    dek: "Contract fabric, repeatable keys, and quotes instead of invented discounts.",
    category: "Commercial",
    readMinutes: 8,
    sections: [
      {
        heading: "Measure the mullion",
        body: "Office glass is a run of openings. The commercial roller photo shows chains at each mullion. Do not order one oversized tube for a wall of separate panes.",
      },
      {
        heading: "Hospitality layers",
        body: "The hotel listing is drape plus roller. Guests need blackout at night and a filter in the day. We do not invent a chain’s occupancy numbers.",
      },
    ],
  },
  {
    slug: "trade-partner-basics",
    title: "Working as a Trade Partner",
    dek: "Installers, designers, and builders — how quotes work on this site.",
    category: "Trade",
    readMinutes: 5,
    sections: [
      {
        heading: "Net terms are not listed as a percentage",
        body: "Ask on the trade form. Skugga will not publish invented volume discounts. Lead times on product pages are placeholders until a warehouse is live.",
      },
      {
        heading: "Installation",
        body: "You can install Skugga product if you are the trade. Homeowners can request a partner. We do not list fake certifications.",
      },
    ],
  },
];

export function getPackage(slug: string) {
  return packages.find((p) => p.slug === slug);
}

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
