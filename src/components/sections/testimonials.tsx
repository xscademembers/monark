"use client";

import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const testimonials = [
  {
    name: "Rajesh & Priya K.",
    role: "Early Investors · 4 BHK",
    quote:
      "From our first site visit, the sea breeze and the quality of finishes stood out. The Monark team was transparent about every detail — RERA, timelines, and pricing. We booked the same week.",
    rating: 5,
  },
  {
    name: "Dr. Srinivas Rao",
    role: "Physician · Maharanipeta Resident",
    quote:
      "I've lived in this neighbourhood for over a decade. Windwave is the first project here that truly matches the prestige of Maharanipeta — limited homes, world-class amenities, and just minutes from the coast.",
    rating: 5,
  },
  {
    name: "Ananya Sharma",
    role: "NRI Investor · 3 BHK",
    quote:
      "Investing from Dubai was seamless. Virtual walkthroughs, clear documentation, and regular updates gave us complete confidence in GEV Group's 40-year track record.",
    rating: 5,
  },
  {
    name: "Vikram & Meera D.",
    role: "GEV Group Homeowners",
    quote:
      "We already own a GEV apartment in Vizag. When we heard about Windwave — only 81 families, two towers, sea-facing — we knew this was a once-in-a-generation address.",
    rating: 5,
  },
  {
    name: "Capt. Ravi Teja",
    role: "Retired Naval Officer · 3 BHK",
    quote:
      "The terrace pool, meditation court, and EV charging convinced us this is built for modern families. The floor plans are spacious and every inch feels thoughtfully designed.",
    rating: 5,
  },
  {
    name: "Lakshmi & Suresh P.",
    role: "Business Owners · 4 BHK",
    quote:
      "Khushi Realcon's integrity-first approach made the entire buying journey stress-free. Their sales team answered every question — from Vastu to payment plans — with patience and clarity.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gold blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-gold blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          label="Resident Stories"
          title="Trusted by Discerning Families"
          description="Hear from early investors, neighbourhood residents, and homeowners who chose Monark for quality, transparency, and an address that speaks for itself."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {testimonials.map(({ name, role, quote, rating }, i) => (
            <motion.article
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-gold/30 hover:bg-white/10 transition-all group"
            >
              <Quote className="w-8 h-8 text-gold/60 mb-4 group-hover:text-gold transition-colors" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-gold text-gold"
                  />
                ))}
              </div>

              <blockquote className="text-white/80 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{quote}&rdquo;
              </blockquote>

              <div className="pt-5 border-t border-white/10">
                <p className="font-semibold text-white">{name}</p>
                <p className="text-gold text-xs font-medium mt-0.5">{role}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-white/40 text-xs mt-12"
        >
          Testimonials from site visits, early bookings, and Monark partner communities.
        </motion.p>
      </div>
    </section>
  );
}
