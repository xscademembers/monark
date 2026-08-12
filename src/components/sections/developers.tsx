"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";

const developers = [
  {
    logo: "/images/logo/gev-group.png",
    logoWidth: 666,
    logoHeight: 212,
    name: "GEV Group",
    role: "Construction & Real Estate",
    legacy: "40+ years",
    stat: "2M+ sq.ft | 1000+ apartments delivered",
    desc: "A construction veteran with a strong legacy, transforming from a reputed family business into a premier real estate company known for integrity, quality, and customer satisfaction across Andhra Pradesh.",
  },
  {
    logo: "/images/logo/bothra-group.png",
    logoWidth: 200,
    logoHeight: 152,
    name: "Bothra Group",
    role: "Logistics & Transportation",
    legacy: "50+ years",
    stat: "End-to-end solutions, globally",
    desc: "A logistics partner that alleviates supply-chain disruptions with smart technology and robust transportation solutions. Globally known for customized end-to-end solutions across every important sector of transportation and logistics, backed by a team with more than five decades of shared experience.",
  },
  {
    logo: "/images/logo/khushi-realcon.png",
    logoWidth: 381,
    logoHeight: 116,
    name: "Khushi Realcon",
    role: "Real Estate Development",
    legacy: "12+ years",
    stat: "Spreading happiness since 2012",
    desc: "A developer driven by the philosophy that knowledge catalyzes progress. Their integrity-first approach has earned them a special place in the hearts of customers and partners alike.",
  },
];

export function Developers() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="One Vision. Three Masterminds."
          title="Built by Industry Veterans"
          description="We are Monark, an ambitious amalgamation of three esteemed industry veterans who have come together to create a remarkable living, designed for the free-flowing life you deserve."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-14">
          {developers.map(
            (
              { logo, logoWidth, logoHeight, name, role, legacy, stat, desc },
              i,
            ) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 bg-cream rounded-2xl border border-border hover:shadow-xl transition-shadow group"
              >
                <div className="h-20 w-full max-w-[220px] rounded-xl bg-white border border-border flex items-center justify-center px-4 py-3 mb-5 group-hover:scale-[1.03] transition-transform">
                  <Image
                    src={logo}
                    alt={`${name} logo`}
                    width={logoWidth}
                    height={logoHeight}
                    className="max-h-12 w-auto max-w-full object-contain"
                    sizes="220px"
                  />
                </div>
                <h3 className="font-heading text-xl font-bold text-navy mb-1">
                  {name}
                </h3>
                <p className="text-gold text-sm font-semibold mb-1">{role}</p>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-gold/10 text-gold">
                    {legacy}
                  </span>
                  <span className="text-xs text-muted-foreground">{stat}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ),
          )}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center text-base text-muted-foreground leading-relaxed mt-12"
        >
          We collectively believe a home should be the epitome of security and
          comfort while defining the lifestyle of its residents. Keeping that
          belief in mind, we have created thoughtfully-planned interior spaces,
          extensive green hangouts and plenty of lifestyle stories at Monark
          Windwave.
        </motion.p>
      </div>
    </section>
  );
}
