"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Download, FileText, Building2, LayoutGrid, Sparkles } from "lucide-react";
import { sectionImages } from "@/lib/project-images";

export const BROCHURE_URL = "/brochure/monark-windwave-e-brochure.pdf";
export const BROCHURE_FILENAME = "Monark-Windwave-E-Brochure.pdf";

const inside = [
  { icon: Building2, text: "Day & night elevations of all four wings" },
  { icon: LayoutGrid, text: "Typical floor, terrace & unit-wise floor plans" },
  { icon: Sparkles, text: "Ground & terrace amenities, interiors and specifications" },
];

export function Brochure() {
  return (
    <section id="brochure" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={sectionImages.brochure}
                alt="Full front elevation of Monark Windwave"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gold mb-4">
                E-Brochure
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 text-navy">
                Take Monark Windwave
                <br />
                Home With You
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                Explore every elevation, floor plan and amenity.
                <br className="hidden sm:block" /> Download the e-brochure and share it with family.
              </p>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4 mt-8 mb-10"
            >
              {inside.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <span className="w-10 h-10 shrink-0 rounded-lg gold-gradient flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </span>
                  <span className="text-navy font-medium">{text}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href={BROCHURE_URL}
                download={BROCHURE_FILENAME}
                className="gold-gradient text-white font-semibold text-base px-8 h-12 rounded-lg inline-flex items-center justify-center gap-2 shadow-lg hover:opacity-90 transition-opacity"
              >
                <Download className="w-5 h-5" />
                Download Brochure
              </a>
              <a
                href={BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-navy/20 text-navy font-semibold text-base px-8 h-12 rounded-lg inline-flex items-center justify-center gap-2 hover:border-gold hover:text-gold transition-colors"
              >
                <FileText className="w-5 h-5" />
                View Online
              </a>
            </motion.div>          </div>
        </div>
      </div>
    </section>
  );
}
