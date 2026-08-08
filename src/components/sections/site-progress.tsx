"use client";

import { motion } from "motion/react";
import { HardHat, Building2, CalendarDays } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { sectionImages } from "@/lib/project-images";

const SITE_PROGRESS_VIDEO =
  "https://video.wixstatic.com/video/956bf9_a375993c825d445b95be44125c513d68/1080p/mp4/file.mp4";

const milestones = [
  {
    icon: HardHat,
    label: "Construction Underway",
    desc: "Active site work with structural progress across both towers.",
  },
  {
    icon: Building2,
    label: "Premium Specifications",
    desc: "Quality materials and finishes being implemented as per project plans.",
  },
  {
    icon: CalendarDays,
    label: "On-Schedule Delivery",
    desc: "Regular updates shared with booked customers and site visit guests.",
  },
];

export function SiteProgress() {
  return (
    <section id="site-progress" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Live from Site"
          title="Watch the Progress Unfold"
          description="See Monark Windwave take shape — real construction footage from our project site in Maharanipeta, Visakhapatnam."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 relative rounded-2xl overflow-hidden shadow-2xl border border-border bg-navy aspect-video"
        >
          <video
            className="w-full h-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster={sectionImages.siteProgressPoster}
          >
            <source src={SITE_PROGRESS_VIDEO} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {milestones.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
              className="flex gap-4 p-6 bg-cream rounded-xl border border-border"
            >
              <div className="shrink-0 w-11 h-11 rounded-lg gold-gradient flex items-center justify-center">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-1">{label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
