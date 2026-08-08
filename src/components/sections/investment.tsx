"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  TrendingUp,
  MapPin,
  Building2,
  ShieldCheck,
  Landmark,
  BarChart3,
  ArrowUpRight,
  IndianRupee,
} from "lucide-react";
import Image from "next/image";
import { sectionImages } from "@/lib/project-images";

const investmentReasons = [
  {
    icon: TrendingUp,
    title: "Visakhapatnam's Growth Story",
    desc: "Vizag is India's fastest-growing Tier-2 city, with massive infrastructure investments — Bhogapuram International Airport, metro rail, and the proposed Executive Capital of Andhra Pradesh driving unprecedented demand.",
  },
  {
    icon: MapPin,
    title: "Unbeatable Micro-Location",
    desc: "Maharanipeta is Vizag's most prestigious address — 500m from Bay of Bengal, surrounded by 5-star hotels, top hospitals, and premium retail. This location has zero comparable supply.",
  },
  {
    icon: Building2,
    title: "Scarcity-Driven Value",
    desc: "Only 81 apartments across 1.11 acres in a neighbourhood with no new luxury supply. Limited inventory in a high-demand zone creates natural price appreciation.",
  },
  {
    icon: ShieldCheck,
    title: "Developer Trust & Track Record",
    desc: "Backed by GEV Group (40+ years, 2M+ sq.ft delivered) and Khushi Realcon (12+ years). Combined legacy of 1000+ apartments ensures reliable delivery and quality.",
  },
  {
    icon: Landmark,
    title: "Premium Rental Potential",
    desc: "Proximity to 5-star hotels, corporate offices, Andhra University, and medical institutions ensures strong rental demand from professionals, students, and medical tourists year-round.",
  },
  {
    icon: BarChart3,
    title: "Maharanipeta Price Trajectory",
    desc: "Prime Vizag real estate has seen 12-15% annual appreciation. Maharanipeta's premium segment, limited by geography between the sea and city, consistently outperforms the broader market.",
  },
];

const highlights = [
  { value: "12-15%", label: "Annual Appreciation in Prime Vizag" },
  { value: "3-4%", label: "Gross Rental Yield Potential" },
  { value: "Zero", label: "Comparable New Supply Nearby" },
  { value: "81", label: "Exclusive Units — High Scarcity" },
];

export function Investment() {
  return (
    <section id="investment" className="py-20 lg:py-28 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <Image
          src={sectionImages.investment}
          alt=""
          fill
          className="object-cover"
          aria-hidden="true"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Investment Opportunity"
          title="Your Smartest Real Estate Investment in Vizag"
          description="Monark Windwave isn't just a home — it's a high-growth asset in India's most promising coastal city. Here's why discerning investors are choosing Windwave."
          light
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 mb-16"
        >
          {highlights.map(({ value, label }) => (
            <div
              key={label}
              className="text-center p-6 rounded-2xl border border-white/10 bg-white/5"
            >
              <div className="font-heading text-3xl sm:text-4xl font-bold text-gradient-gold">
                {value}
              </div>
              <p className="text-white/60 text-sm mt-2">{label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {investmentReasons.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-white text-lg mb-2">
                {title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 p-6 rounded-2xl border border-gold/30 bg-gold/10 mb-6">
            <IndianRupee className="w-8 h-8 text-gold" />
            <div className="text-left">
              <p className="text-white/60 text-sm">Starting Price Range</p>
              <p className="text-white font-heading text-2xl font-bold">
                ₹2 Cr — ₹5 Cr+
              </p>
            </div>
            <ArrowUpRight className="w-5 h-5 text-gold ml-2" />
          </div>
          <br />
          <a
            href="#contact"
            className="gold-gradient text-white font-semibold text-base px-10 h-9 rounded-lg inline-flex items-center justify-center"
          >
            Get Investment Brochure & Pricing
          </a>
        </motion.div>
      </div>
    </section>
  );
}
