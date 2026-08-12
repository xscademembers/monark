"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Compass, Trees, Building2, Wrench, Palette } from "lucide-react";

const team = [
  {
    icon: Compass,
    role: "Architect",
    name: "R.B. Associates",
    desc: "A professional architectural firm in Bangalore, established by Architect F. Khan — previously a partner at Srinivas & Khan Architects for 25 years.",
  },
  {
    icon: Trees,
    role: "Landscape Consultant",
    name: "Integral Designs",
    desc: "Established in 1994 and led by Samir Mathur, offering top-tier sustainable landscape design services.",
  },
  {
    icon: Building2,
    role: "Structural Consultant",
    name: "Sterling Engineering Consultancy Services",
    desc: "A structural engineering consultancy established in 1978, responsible for the RCC framed structure designed for wind and seismic loads.",
  },
  {
    icon: Wrench,
    role: "MEP Consultant",
    name: "PRISM Consultants",
    desc: "Founded in June 1996 by Mr. P. Balamurugan in Bangalore, handling the mechanical, electrical and plumbing systems.",
  },
  {
    icon: Palette,
    role: "Brand Consultant",
    name: "BetheBee",
    desc: "The brand consultancy behind the Windwave identity and the Flow-Ever Lifestyle positioning.",
  },
];

export function DesignTeam() {
  return (
    <section id="design-team" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="The Design Team"
          title="Specialists Behind Every Detail"
          description="Monark Windwave was shaped by consultants chosen for their depth in a single discipline — architecture, landscape, structure, services and brand."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {team.map(({ icon: Icon, role, name, desc }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="p-7 bg-white rounded-2xl border border-border hover:shadow-xl hover:border-gold/30 transition-all group"
            >
              <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-2">
                {role}
              </p>
              <h3 className="font-heading text-lg font-bold text-navy mb-2 leading-snug">
                {name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
