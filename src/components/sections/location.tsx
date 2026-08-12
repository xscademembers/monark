"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ImageLightbox } from "@/components/shared/image-lightbox";
import { Expand } from "lucide-react";
import {
  Waves,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  Hotel,
  Train,
  Film,
  School,
} from "lucide-react";

const highlights = [
  "500 m from the Bay of Bengal",
  "3 major 5-star hotels within a 400 m radius",
  "Major hospitals within a 1.5 km radius",
];

const locationMap = {
  src: "/images/plans/location-map.png",
  alt: "Neighbourhood map showing Monark Windwave on Gokhale Road with nearby hotels, hospitals, schools and RK Beach",
  caption:
    "Monark Windwave, Gokhale Road, Maharanipeta — surrounded by Welcomhotel by ITC, The Gateway, Novotel, Apollo & Seven Hills Hospitals, and minutes from RK Beach.",
};

const locationData = [
  {
    icon: Train,
    title: "Transportation",
    places: [
      { name: "Visakhapatnam Bus Stand", dist: "2.3 km" },
      { name: "Railway Station", dist: "3.2 km" },
      { name: "Airport", dist: "13.7 km" },
    ],
  },
  {
    icon: Stethoscope,
    title: "Healthcare",
    places: [
      { name: "Vijaya Medical Centre", dist: "0.6 km" },
      { name: "Apollo & Seven Hills", dist: "0.9 km" },
      { name: "OMNI RK Hospital", dist: "1.0 km" },
      { name: "Care Hospitals", dist: "1.5 km" },
    ],
  },
  {
    icon: School,
    title: "Schools",
    places: [
      { name: "Teeny Boppers", dist: "0.5 km" },
      { name: "Mini Minds", dist: "0.6 km" },
      { name: "Visakha Valley School", dist: "8.3 km" },
    ],
  },
  {
    icon: GraduationCap,
    title: "Colleges",
    places: [
      { name: "Andhra Medical College", dist: "1.4 km" },
      { name: "Andhra University", dist: "2.2 km" },
      { name: "Narayana Junior College", dist: "2.4 km" },
      { name: "Akash Institute", dist: "2.7 km" },
      { name: "Chaitanya Junior College", dist: "2.9 km" },
      { name: "GITAM", dist: "12.8 km" },
    ],
  },
  {
    icon: Hotel,
    title: "5-Star Hotels",
    places: [
      { name: "Welcomhotel by ITC", dist: "0.26 km" },
      { name: "Novotel", dist: "0.4 km" },
      { name: "The Gateway", dist: "0.4 km" },
      { name: "Daspalla", dist: "1.8 km" },
      { name: "The Park", dist: "3.8 km" },
    ],
  },
  {
    icon: ShoppingBag,
    title: "Shopping",
    places: [
      { name: "Reliance Centro", dist: "2.0 km" },
      { name: "Chitralaya Mall", dist: "2.1 km" },
      { name: "VIP Road", dist: "2.8 km" },
      { name: "CMR Central", dist: "3.3 km" },
    ],
  },
  {
    icon: Film,
    title: "Entertainment",
    places: [
      { name: "Varun Inox", dist: "0.45 km" },
      { name: "Vuda Park", dist: "4.2 km" },
    ],
  },
  {
    icon: Waves,
    title: "Beach & Waterfront",
    places: [
      { name: "Bay of Bengal", dist: "500 m" },
      { name: "RK Beach", dist: "1.7 km" },
    ],
  },
];

export function Location() {
  const [mapView, setMapView] = useState<"neighbourhood" | "live">(
    "neighbourhood",
  );
  const [lightboxOpen, setLightboxOpen] = useState<number | null>(null);

  return (
    <section id="location" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Prime Location"
          title="The Neighbourhood Flows Ever With Prestige and Prospect"
          description="Monark Windwave is a stellar addition to the constellation of this high-spirited neighbourhood. Connected and close to the best malls, hotels and hospitals, this elite address on Gokhale Road will be your pin code of pride."
        />

        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {highlights.map((highlight) => (
            <div
              key={highlight}
              className="flex items-center gap-2 px-5 py-3 bg-white rounded-xl border border-border"
            >
              <span className="w-2 h-2 rounded-full bg-gold shrink-0" />
              <span className="text-sm font-semibold text-navy">
                {highlight}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex gap-2 mb-4">
              {(
                [
                  { id: "neighbourhood", label: "Neighbourhood Map" },
                  { id: "live", label: "Live Map" },
                ] as const
              ).map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setMapView(id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    mapView === id
                      ? "gold-gradient text-white shadow-md"
                      : "bg-white text-navy/70 border border-border hover:bg-cream-dark"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-white">
              {mapView === "neighbourhood" ? (
                <button
                  onClick={() => setLightboxOpen(0)}
                  className="group absolute inset-0 cursor-pointer"
                  aria-label="Enlarge neighbourhood map"
                >
                  <Image
                    src={locationMap.src}
                    alt={locationMap.alt}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <span className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-navy/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
              ) : (
                <iframe
                  src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Monark+Windwave,Visakhapatnam&zoom=16"
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Monark Windwave location on Google Maps"
                />
              )}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {locationData.map(({ icon: Icon, title, places }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="p-4 bg-white rounded-xl border border-border"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="w-4 h-4 text-gold" />
                  <h3 className="font-semibold text-navy text-sm">{title}</h3>
                </div>
                <div className="space-y-1.5">
                  {places.map(({ name, dist }) => (
                    <div
                      key={name}
                      className="flex justify-between items-center text-xs"
                    >
                      <span className="text-navy/70">{name}</span>
                      <span className="text-gold font-semibold">{dist}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={[locationMap]}
        index={lightboxOpen}
        onClose={() => setLightboxOpen(null)}
        onIndexChange={setLightboxOpen}
      />
    </section>
  );
}
