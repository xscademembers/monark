"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { sectionImages } from "@/lib/project-images";

const categories = [
  {
    id: "outdoor",
    label: "Outdoor",
    amenities: [
      "Swimming Pool & Yoga Deck",
      "Multi-Play Court",
      "Children's Playground with Mounds",
      "Outdoor Party Area",
      "Outdoor Movie Zone",
      "Sea-Gazing Lawn",
      "Walking & Cycling Fitness Trail",
      "Soothing Garden for Senior Citizens",
    ],
    image: sectionImages.amenities.outdoor,
    imageAlt: "Monark Windwave outdoor landscaped recreation areas",
  },
  {
    id: "indoor",
    label: "Indoor",
    amenities: [
      "Indoor Games Room",
      "Fully-Equipped Gymnasium",
      "Private Theater Room",
      "Yoga & Meditation Center",
      "Comfortable Sitting Lounges",
      "Grand Entry Lobby with Accent Walls",
    ],
    image: sectionImages.amenities.indoor,
    imageAlt: "Monark Windwave indoor lounge and leisure spaces",
  },
  {
    id: "terrace",
    label: "Terrace & Landscape",
    amenities: [
      "Scented Garden with Pavilion",
      "Meditation Court with Waterbody",
      "Floral Paradise",
      "Sacred Orchard",
      "Gazebo Retreat",
      "Rooftop Recreation Zone",
    ],
    image: sectionImages.amenities.terrace,
    imageAlt: "Monark Windwave terrace gardens and rooftop amenities",
  },
  {
    id: "security",
    label: "Safety & Tech",
    amenities: [
      "CCTV Surveillance at Critical Points",
      "Boom Barriers at Main Gate",
      "Solar-Powered Security Fence",
      "Intercom in All Apartments",
      "EV Charging Points",
      "100% DG Backup for Common Areas",
      "Smart Energy Meters",
      "Hydro-Pneumatic Water Supply",
    ],
    image: sectionImages.amenities.security,
    imageAlt: "Monark Windwave building with modern security and smart features",
  },
];

export function Amenities() {
  const [active, setActive] = useState("outdoor");
  const activeCategory = categories.find((c) => c.id === active)!;

  return (
    <section id="amenities" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="World-Class Amenities"
          title="Designed for the Life You Deserve"
          description="Two levels of curated amenities across outdoor recreation, indoor leisure, landscaped terraces, and smart safety — crafted for 81 families who expect the finest."
        />

        <div className="flex flex-wrap justify-center gap-3 mt-12 mb-10">
          {categories.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                active === id
                  ? "gold-gradient text-white shadow-lg"
                  : "bg-cream text-navy/70 hover:bg-cream-dark"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={activeCategory.image}
                alt={activeCategory.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeCategory.amenities.map((amenity, i) => (
                <motion.div
                  key={amenity}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 p-4 bg-cream rounded-xl"
                >
                  <div className="w-2 h-2 rounded-full bg-gold shrink-0" />
                  <span className="text-sm font-medium text-navy">
                    {amenity}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
