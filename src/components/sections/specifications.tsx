"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Building2,
  DoorOpen,
  Grid3x3,
  PaintRoller,
  ShowerHead,
  CookingPot,
  Zap,
  Droplets,
  Trees,
  Wifi,
  ShieldCheck,
  BatteryCharging,
  ArrowUpDown,
  ChevronDown,
} from "lucide-react";

const specs = [
  {
    icon: Building2,
    title: "Framed Structure",
    items: [
      "RCC framed structure designed to withstand wind and seismic loads",
      "External & internal walls with Autoclaved Aerated Concrete (AAC) blocks or bricks",
    ],
  },
  {
    icon: DoorOpen,
    title: "Doors & Windows",
    items: [
      "Main door: teakwood frame with veneer panelled shutter and hardware of reputed make",
      "Internal doors: engineered hardwood frame with flush shutter and hardware of reputed make",
      "French doors & windows: UPVC or aluminium frame with glass panelled shutters, with provision for mosquito mesh",
    ],
  },
  {
    icon: Grid3x3,
    title: "Flooring & Dado",
    items: [
      "Drawing, living, dining, bedrooms & kitchen: 800 mm x 1600 mm vitrified tiles of reputed make",
      "Toilets: anti-skid vitrified tiles for floor, walls tiled up to 8 ft height",
      "Balcony: anti-skid vitrified tiles of reputed make",
      "Utility: anti-skid vitrified tiles for floor, walls up to sill height",
      "Lift lobbies: designer vitrified tiles and/or granite as per approved design",
      "Common corridor & staircase: vitrified tiles and/or natural stone as per approved design",
    ],
  },
  {
    icon: PaintRoller,
    title: "Painting",
    items: [
      "External: two coats of exterior emulsion with texture or smooth finish as per approved design",
      "Internal: two coats of premium emulsion over a smooth putty finish",
    ],
  },
  {
    icon: ShowerHead,
    title: "Bathrooms",
    items: [
      "Washbasin and wall hung EWC with concealed flush tank of Jaquar / KOHLER or equivalent",
      "Single lever diverter shower sets, faucets and CP fittings of Jaquar / KOHLER or equivalent",
      "Provision for geyser and exhaust fan",
    ],
  },
  {
    icon: CookingPot,
    title: "Kitchen",
    items: [
      "Adequate space for a modern modular kitchen with provisions for modern appliances",
      "Granite counter with stainless steel sink in the utility",
    ],
  },
  {
    icon: Zap,
    title: "Electrical",
    items: [
      "3-phase power supply with individual meter, RCCB at main board and MCBs for each distribution board",
      "Concealed copper wiring of Havells / Finolex or equivalent",
      "Modular switches of Schneider / Legrand or equivalent",
      "Power outlets for air conditioners in all rooms and geysers in all bathrooms",
      "Power plugs for cooking range, chimney, refrigerator, microwave, mixer/grinder and water purifier in the kitchen, and washing machine in the utility",
      "Smart energy meters recording both normal and generator supply to each flat",
      "EV charging points in common parking space",
    ],
  },
  {
    icon: Droplets,
    title: "Plumbing System",
    items: [
      "Hydro pneumatic system for water supply",
      "Water treatment to potable water standards",
      "Sewage treatment plant of adequate capacity as per norms",
      "Recycle and reuse of sewage water for gardening and toilet flushing",
      "Rainwater recharge system",
    ],
  },
  {
    icon: Trees,
    title: "Landscaping",
    items: [
      "Professionally planned and executed landscape with appropriate lighting",
    ],
  },
  {
    icon: Wifi,
    title: "Communication Network",
    items: [
      "Telephone points in master bedroom and drawing/living",
      "TV provision in master bedroom and drawing/living with DTH / IP connectivity",
      "Internet provision in drawing/living",
      "Intercom facility connecting all apartments to main security",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Security Network",
    items: [
      "Surveillance cameras at critical points with central monitoring at the security/maintenance office",
      "Boom barriers at main gate",
      "Solar powered security fence on compound wall",
    ],
  },
  {
    icon: BatteryCharging,
    title: "Generator",
    items: [
      "100% DG back-up for all common areas and equipment, with limited back-up for individual apartments",
    ],
  },
  {
    icon: ArrowUpDown,
    title: "Lifts",
    items: ["High speed automatic passenger lifts of reputed make"],
  },
];

export function Specifications() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="specifications" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Specifications"
          title="Built Right, Down to the Last Detail"
          description="Every material and fitting at Monark Windwave is specified from reputed makes — from the RCC frame and AAC block walls to Jaquar/KOHLER bathrooms and Schneider/Legrand switches."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-14">
          {specs.map(({ icon: Icon, title, items }, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                className="bg-white rounded-2xl border border-border overflow-hidden h-fit"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-4 p-5 text-left cursor-pointer hover:bg-cream/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-navy flex-1">{title}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-gold shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <ul className="px-5 pb-5 space-y-2.5">
                        {items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm text-muted-foreground leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
