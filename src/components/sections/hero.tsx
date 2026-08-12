"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MapPin, Building2, Waves, ArrowDown } from "lucide-react";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { sectionImages } from "@/lib/project-images";

const highlights = [
  { icon: Waves, label: "500 m from Beach Road" },
  { icon: Building2, label: "2 Towers · 9 Floors · 81 Homes" },
  { icon: MapPin, label: "Maharanipeta" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center" id="hero">
      <div className="absolute inset-0 z-0">
        <Image
          src={sectionImages.hero}
          alt="Monark Windwave - Luxury apartments in Visakhapatnam at night"
          fill
          className="object-cover"
          priority
          quality={85}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/50" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              RERA Approved — P03290014688
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.1] mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
              The{" "}
              <span className="text-gradient-gold drop-shadow-none">
                Flow-Ever
              </span>
              <br />
              Lifestyle
            </h1>

            <p className="text-lg sm:text-xl text-white/90 max-w-xl mb-8 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
              In Visakhapatnam, only a whisper away from the sea, a
              one-of-its-kind green living has taken shape. 3 &amp; 4 BHK
              residences across two 9-storey towers on 1.11 acres — curated for
              just 81 families.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {highlights.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-xl"
                >
                  <Icon className="w-4 h-4 text-gold" />
                  <span className="text-white text-sm font-semibold">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
              <a
                href="#contact"
                className="order-2 sm:order-1 gold-gradient text-white font-bold text-base px-8 h-12 rounded-xl inline-flex items-center justify-center shadow-lg shadow-amber-900/30 hover:shadow-xl hover:shadow-amber-900/40 transition-shadow"
              >
                Schedule Site Visit
              </a>
              <a
                href="#overview"
                className="order-1 sm:order-2 border-2 border-white/40 text-white hover:bg-white/15 font-bold text-base bg-white/5 backdrop-blur-sm h-12 px-8 rounded-xl inline-flex items-center justify-center transition-all"
              >
                Explore Project
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <EnquiryForm variant="dark" />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#site-progress"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-gold transition-colors"
        aria-label="Scroll down"
      >
        <ArrowDown className="w-6 h-6 animate-bounce" />
      </motion.a>
    </section>
  );
}
