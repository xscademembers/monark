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
 * Curated gallery — near-duplicate renders removed (same angle/lighting
 * exported multiple times with different filenames).
 */
export const galleryImages: GalleryImage[] = [
  // Elevation (4 unique views)
  {
    src: "/images/elevation/elevation-night-1.jpg",
    alt: "Monark Windwave towers at night with ambient lighting",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-entry.jpg",
    alt: "Monark Windwave grand entrance and drop-off zone",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-day-1.jpg",
    alt: "Monark Windwave street-facing daytime elevation",
    category: "Elevation",
  },
  {
    src: "/images/elevation/elevation-day-3.jpg",
    alt: "Monark Windwave side elevation at sunset",
    category: "Elevation",
  },

  // Interiors (6 unique rooms)
  {
    src: "/images/interiors/interior-living.jpg",
    alt: "Spacious living room at Monark Windwave",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-master-bedroom.jpg",
    alt: "Master bedroom with premium finishes",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-bedroom-2.jpg",
    alt: "Guest bedroom at Monark Windwave",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-dining.jpg",
    alt: "Elegant dining area with natural light",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-kitchen.jpg",
    alt: "Modern modular kitchen",
    category: "Interiors",
  },
  {
    src: "/images/interiors/interior-lounge.jpg",
    alt: "Indoor lounge and seating area",
    category: "Interiors",
  },
  {
    src: "/images/terrace/terrace-0.jpg",
    alt: "Indoor games and recreation room",
    category: "Interiors",
  },

  // Ground (7 unique landscapes)
  {
    src: "/images/ground/ground-landscape-1.jpg",
    alt: "Grand driveway and landscaped arrival court",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-2.jpg",
    alt: "Central lawn with seating and pavilion",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-3.jpg",
    alt: "Curated outdoor landscape design",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-4.jpg",
    alt: "Garden walkways at ground level",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-5.jpg",
    alt: "Outdoor recreation and lawn areas",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-7.jpg",
    alt: "Ground-level amenity landscape",
    category: "Ground",
  },
  {
    src: "/images/ground/ground-landscape-8.jpg",
    alt: "Outdoor green spaces at Monark Windwave",
    category: "Ground",
  },

  // Terrace (4 unique rooftop views)
  {
    src: "/images/terrace/terrace-1.jpg",
    alt: "Terrace gardens with panoramic sea views",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-5.jpg",
    alt: "Terrace meditation and garden pavilion",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-6.jpg",
    alt: "Upper-level terrace recreation space",
    category: "Terrace",
  },
  {
    src: "/images/terrace/terrace-9.jpg",
    alt: "Terrace gazebo and retreat area",
    category: "Terrace",
  },
];

export const sectionImages = {
  hero: "/images/elevation/elevation-night-1 - Copy.jpg",
  overview: "/images/elevation/elevation-entry.jpg",
  investment: "/images/elevation/elevation-night-2.jpg",
  siteProgressPoster: "/images/elevation/elevation-day-3.jpg",
  contact: "/images/ground/ground-landscape-1.jpg",
  amenities: {
    outdoor: "/images/ground/ground-landscape-5.jpg",
    indoor: "/images/terrace/terrace-0.jpg",
    terrace: "/images/terrace/terrace-5.jpg",
    security: "/images/elevation/elevation-day-1.jpg",
  },
  floorPlans: {
    "3 BHK — Type A": "/images/interiors/interior-living.jpg",
    "3 BHK — Type B": "/images/interiors/interior-master-bedroom.jpg",
    "3 BHK — Type C": "/images/interiors/interior-dining.jpg",
    "3 BHK — Type D": "/images/interiors/interior-kitchen.jpg",
    "4 BHK": "/images/interiors/interior-bedroom-2.jpg",
  },
} as const;
