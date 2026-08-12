"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { sectionImages } from "@/lib/project-images";

const categories = [
  {
    id: "ground",
    label: "Ground Level",
    amenities: [
      "Grand Entryway with Security Cabin",
      "Arrival & Departure Zones with Accent Walls",
      "Elevator Foyers for Block A and Block B",
      "Soothing Garden for Senior Citizens with Gazebo",
      "Scented Garden with Pavilion",
      "Outdoor Recreation Zone",
      "Children's Playground with Mounds",
      "Meditation Court with Waterbody",
      "Floral Paradise",
      "Walking / Cycling Fitness Trail",
      "Sacred Orchard",
      "Surrounding Canopy of Towering Trees",
    ],
    image: sectionImages.amenities.ground,
    imageAlt:
      "Meditation court with water feature at the ground level of Monark Windwave",
  },
  {
    id: "terrace",
    label: "Terrace Level",
    amenities: [
      "Swimming Pool with Panoramic Sea View",
      "Sea Facing Garden Arena",
      "Zen Deck with Serene Greens",
      "Open-air Theatre and Entertainment Hub",
      "Versatile Indoor / Outdoor Activity Pavilions",
      "Indoor Recreational Games with Outdoor Relaxation Lounge",
      "Multi-play Court",
      "Open-air Party Deck",
      "Indoor / Outdoor Fitness Arena",
    ],
    image: sectionImages.amenities.terrace,
    imageAlt: "Terrace swimming pool with panoramic sea view at Monark Windwave",
  },
  {
    id: "utilities",
    label: "Safety & Utilities",
    amenities: [
      "Surveillance Cameras with Central Monitoring",
      "Boom Barriers at Main Gate",
      "Solar Powered Security Fence on Compound Wall",
      "Intercom Connecting Every Apartment to Security",
      "EV Charging Points in Common Parking",
      "100% DG Back-up for Common Areas",
      "Smart Energy Meters for Every Flat",
      "Hydro Pneumatic Water Supply",
      "Sewage Treatment Plant with Water Reuse",
      "Rainwater Recharge System",
      "High Speed Automatic Passenger Lifts",
      "Professionally Lit Landscape",
    ],
    image: sectionImages.amenities.utilities,
    imageAlt:
      "Monark Windwave elevation showing secured entry along Gokhale Road",
  },
];

export function Amenities() {
  const [active, setActive] = useState("ground");
  const activeCategory = categories.find((c) => c.id === active)!;

  return (
    <section id="amenities" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="World-Class Amenities"
          title="Amenities Overflow With Abundance"
          description="Recreation and leisure at Monark Windwave spans the ground level and the terrace — garden greens for contemplation, active engagements for recreation, and everything in between for a rare collection of 81 families."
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
                  transition={{ delay: i * 0.04 }}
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
