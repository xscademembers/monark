"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  MapPin,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  Hotel,
  Train,
  Film,
  School,
} from "lucide-react";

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
      { name: "Mini Minds", dist: "0.6 km" },
      { name: "Teeny Boppers", dist: "1.3 km" },
      { name: "Visakha Valley School", dist: "8.3 km" },
    ],
  },
  {
    icon: GraduationCap,
    title: "Colleges",
    places: [
      { name: "Andhra Medical College", dist: "1.4 km" },
      { name: "Andhra University", dist: "2.2 km" },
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
      { name: "RK Beach", dist: "1.7 km" },
      { name: "Vuda Park", dist: "4.2 km" },
    ],
  },
  {
    icon: MapPin,
    title: "Landmarks",
    places: [
      { name: "Bay of Bengal", dist: "500 m" },
      { name: "Dr. YS Rajasekhara Reddy Central Park", dist: "1.2 km" },
      { name: "Telugu Talli Flyover", dist: "0.8 km" },
    ],
  },
];

export function Location() {
  return (
    <section id="location" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Prime Location"
          title="The Neighbourhood Flows With Prestige"
          description="Maharanipeta is Visakhapatnam's most coveted address — surrounded by 5-star hotels, top-tier hospitals, premier schools, and the Bay of Bengal at your doorstep."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl"
          >
            <iframe
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Monark+Windwave,Visakhapatnam&zoom=16"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              title="Monark Windwave location on Google Maps"
            />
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
    </section>
  );
}
