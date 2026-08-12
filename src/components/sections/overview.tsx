"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { sectionImages } from "@/lib/project-images";
import { Shield, TreePine, Building, Users, Droplets, Zap } from "lucide-react";

const stats = [
  { value: "1.11", unit: "Acres", desc: "Total Development" },
  { value: "2", unit: "Towers", desc: "9 Floors Each" },
  { value: "81", unit: "Families", desc: "Exclusive Residences" },
  { value: "500m", unit: "", desc: "From Bay of Bengal" },
];

const features = [
  {
    icon: Shield,
    title: "RERA Approved",
    desc: "Fully compliant with RERA (P03290014688), ensuring complete transparency and legal protection for your investment.",
  },
  {
    icon: TreePine,
    title: "Green Living",
    desc: "Curated landscaping with sacred orchards, scented gardens, meditation courts, and walking trails across two levels.",
  },
  {
    icon: Building,
    title: "Premium Specifications",
    desc: "Teakwood main doors, UPVC windows, Jaquar/Kohler fittings, vitrified tiles, and Schneider/Legrand switches throughout.",
  },
  {
    icon: Users,
    title: "40+ Years Legacy",
    desc: "Backed by GEV Group (2M+ sq.ft delivered), Bothra Group (50+ years in logistics), and Khushi Realcon (12+ years).",
  },
  {
    icon: Droplets,
    title: "Water Management",
    desc: "Hydro-pneumatic water supply, sewage treatment plant, rainwater harvesting, and recycled water for gardening.",
  },
  {
    icon: Zap,
    title: "Smart & Sustainable",
    desc: "100% DG backup for common areas, EV charging points, smart energy meters, and solar-powered security.",
  },
];

export function Overview() {
  return (
    <section id="overview" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="The Project"
          title="Spaciousness Flows Over Every Aspect of Your Lifestyle"
          description="Monark Windwave is enclosed by verdant greens and teeming with amenities for a limited number of residents. From the exquisite arrival zone to the intelligently planned lift lobby, a royal feeling follows you across every space."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 mb-16"
        >
          {stats.map(({ value, unit, desc }) => (
            <div
              key={desc}
              className="text-center p-6 bg-white rounded-2xl shadow-sm border border-border"
            >
              <div className="font-heading text-3xl sm:text-4xl font-bold text-navy">
                {value}
                {unit && (
                  <span className="text-gold text-lg ml-1">{unit}</span>
                )}
              </div>
              <p className="text-muted-foreground text-sm mt-1">{desc}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[9/14] lg:aspect-[9/13] rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src={sectionImages.overview}
              alt="Monark Windwave grand entrance with accent walls and drop-off zone"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-5 bg-white rounded-xl border border-border hover:shadow-lg hover:border-gold/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-navy mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
