export type GalleryCategory = "Elevation" | "Interiors" | "Ground" | "Terrace";

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
};

export const galleryCategories = [
  "All",
  "Elevation",
  "Interiors",
  "Ground",
  "Terrace",
] as const;

/**
 * Captions follow the amenity names used in the Monark Windwave brochure so the
 * gallery, amenities list and floor plans all refer to the same spaces.
 * Near-duplicate renders (same angle/lighting exported twice) are excluded.
 */
export const galleryImages: GalleryImage[] = [
  // Elevation
  {
    src: "/images/elevation/elevation-night-1.jpg",
    alt: "Monark Windwave towers at night — live in grandeur while peace flows in the wind",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-entry.jpg",
    alt: "Grand entryway to Monark Windwave with security cabin",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-day-1.jpg",
    alt: "Monark Windwave elevation fronting the 40 ft wide Gokhale Road",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-day-3.jpg",
    alt: "Monark Windwave side elevation with balconies at sunset",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-day-2.jpg",
    alt: "Street-level view of Monark Windwave with landscaped compound and jacaranda blooms",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-day-5.jpg",
    alt: "Twin towers seen from Gokhale Road with the naming signage at the entrance lobby",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-day-4.jpg",
    alt: "Full front elevation of all four Monark Windwave wings with connecting link bridges",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-night-2.jpg",
    alt: "Aerial night view of the lit towers with the terrace amenity deck and pool",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-night-3.jpg",
    alt: "Monark Windwave at dusk, framed by the surrounding greens of Alibaug",
    category: "Elevation",
  },

  // Interiors
  {
    src: "/images/interiors/interior-living.jpg",
    alt: "Drawing and living room with 800 x 1600 mm vitrified flooring",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-master-bedroom.jpg",
    alt: "Your master bedroom greets you with solace",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-bedroom-2.jpg",
    alt: "Second bedroom with French doors opening to the balcony",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-bedroom-3.jpg",
    alt: "Sea-facing bedroom with a full-height mirrored wardrobe",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-dining.jpg",
    alt: "Dining area flowing off the living room",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-kitchen.jpg",
    alt: "Space for a modern modular kitchen with granite counter and utility",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-lounge.jpg",
    alt: "A lounge area where every hue of relationships comes to life",
    category: "Interiors",
  },

  // Ground level
  {
    src: "/images/ground/ground-landscape-4.jpg",
    alt: "Arrival and departure zone with sculpted accent walls",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-1.jpg",
    alt: "Entrance plaza surrounded with the luxury of lush greens",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-3.jpg",
    alt: "Walking and cycling fitness trail beneath a canopy of trees",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-5.jpg",
    alt: "The sound of serenity echoes at the meditation court with water feature",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-2.jpg",
    alt: "Scented garden with pavilion seating and flowering beds",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-6.jpg",
    alt: "Soothing garden for senior citizens with gazebo",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-7.jpg",
    alt: "Hear the echoes of laughter at the children's playground with mounds",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-8.jpg",
    alt: "Outdoor recreation zone with table tennis and seating",
    category: "Ground",
  },

  // Terrace level
  {
    src: "/images/terrace/terrace-9.jpg",
    alt: "Swimming pool with panoramic sea view on the terrace",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-8.jpg",
    alt: "Poolside relaxation lounge with refreshment counter",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-1.jpg",
    alt: "Take a leisurely stroll amid lush greens at the sea facing garden arena",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-2.jpg",
    alt: "Channel your inner peace at the zen deck with serene greens",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-3.jpg",
    alt: "Immerse in the thrill of entertainment at the open-air theatre",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-4.jpg",
    alt: "Your favourite activities are set up at the multi-play court",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-5.jpg",
    alt: "Open-air party deck with activity pavilions",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-6.jpg",
    alt: "Indoor and outdoor fitness arena on the terrace",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-7.jpg",
    alt: "Fully equipped gymnasium with sea-facing glazing",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-0.jpg",
    alt: "Indoor recreational games room with pool and table tennis",
    category: "Terrace",
  },
];

export const sectionImages = {
  hero: "/images/elevation/elevation-night-1 - Copy.jpg",
  overview: "/images/elevation/elevation-entry.jpg",
  investment: "/images/elevation/elevation-night-2.jpg",
  brochure: "/images/elevation/elevation-day-4.jpg",
  siteProgressPoster: "/images/elevation/elevation-day-3.jpg",
  contact: "/images/ground/ground-landscape-1.jpg",
  specifications: "/images/interiors/interior-living.jpg",
  amenities: {
    ground: "/images/ground/ground-landscape-5.jpg",
    terrace: "/images/terrace/terrace-9.jpg",
    utilities: "/images/elevation/elevation-day-1.jpg",
  },
} as const;
