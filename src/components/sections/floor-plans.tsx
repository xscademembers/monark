"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Maximize2, BedDouble, Bath, ChefHat } from "lucide-react";
import { sectionImages } from "@/lib/project-images";

const units = [
  {
    type: "3 BHK — Type A",
    area: "1,818 sq.ft",
    carpet: "1,136 sq.ft",
    facing: "East Facing",
    bedrooms: 3,
    bathrooms: 3,
    features: ["Living/Dining", "Modular Kitchen", "Utility Area", "Balcony"],
    highlight: "Compact Luxury",
    image: sectionImages.floorPlans["3 BHK — Type A"],
    imageAlt: "Living room layout preview for 3 BHK Type A",
  },
  {
    type: "3 BHK — Type B",
    area: "1,978 sq.ft",
    carpet: "1,246 sq.ft",
    facing: "East Facing",
    bedrooms: 3,
    bathrooms: 3,
    features: ["Spacious Living", "Kitchen with Utility", "Walk-in Closet", "Balcony"],
    highlight: "Best Seller",
    image: sectionImages.floorPlans["3 BHK — Type B"],
    imageAlt: "Master bedroom preview for 3 BHK Type B",
  },
  {
    type: "3 BHK — Type C",
    area: "2,071 sq.ft",
    carpet: "1,321 sq.ft",
    facing: "East Facing",
    bedrooms: 3,
    bathrooms: 3,
    features: ["Grand Living/Dining", "Dressing Area", "Utility", "Premium Balcony"],
    highlight: "Premium",
    image: sectionImages.floorPlans["3 BHK — Type C"],
    imageAlt: "Dining area preview for 3 BHK Type C",
  },
  {
    type: "3 BHK — Type D",
    area: "2,364 sq.ft",
    carpet: "1,467 sq.ft",
    facing: "East Facing",
    bedrooms: 3,
    bathrooms: 3,
    features: ["Expansive Master Suite", "Large Kitchen", "Dressing Room", "Double Balcony"],
    highlight: "Spacious",
    image: sectionImages.floorPlans["3 BHK — Type D"],
    imageAlt: "Kitchen preview for 3 BHK Type D",
  },
  {
    type: "4 BHK",
    area: "3,000 — 3,500 sq.ft",
    carpet: "2,100+ sq.ft",
    facing: "East Facing",
    bedrooms: 4,
    bathrooms: 4,
    features: ["Grand Living & Dining", "Master Suite with Dressing", "Servant Quarter", "Panoramic Balconies"],
    highlight: "Ultra Luxury",
    image: sectionImages.floorPlans["4 BHK"],
    imageAlt: "Bedroom preview for 4 BHK residence",
  },
];

export function FloorPlans() {
  return (
    <section id="floorplans" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Floor Plans"
          title="Thoughtfully Designed Residences"
          description="Choose from 3 & 4 BHK configurations ranging from 1,818 to 3,500 sq.ft — each designed with spacious rooms, premium fittings, and abundant natural light."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {units.map((unit, i) => (
            <motion.div
              key={unit.type}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-cream rounded-2xl border border-border hover:shadow-xl hover:border-gold/30 transition-all group relative overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={unit.image}
                  alt={unit.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full gold-gradient text-white">
                    {unit.highlight}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-navy mb-1">
                  {unit.type}
                </h3>
                <p className="text-gold font-semibold text-lg mb-4">{unit.area}</p>

                <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-border">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <BedDouble className="w-4 h-4 text-gold" />
                    {unit.bedrooms} Bed
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Bath className="w-4 h-4 text-gold" />
                    {unit.bathrooms} Bath
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Maximize2 className="w-4 h-4 text-gold" />
                    {unit.carpet}
                  </div>
                </div>

                <div className="space-y-2 mb-5">
                  {unit.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-sm text-navy/70">
                      <ChefHat className="w-3.5 h-3.5 text-gold" />
                      {feat}
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="w-full border border-gold/30 text-gold hover:bg-gold hover:text-white transition-colors h-8 rounded-lg flex items-center justify-center text-sm font-medium"
                >
                  Request Floor Plan
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
