"use client";

import { motion } from "motion/react";
import { HardHat, Building2, CalendarDays, Check } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { sectionImages } from "@/lib/project-images";

const SITE_PROGRESS_VIDEO =
  "https://video.wixstatic.com/video/956bf9_a375993c825d445b95be44125c513d68/1080p/mp4/file.mp4";

const CONSTRUCTION_PROGRESS_VIDEO =
  "https://video.wixstatic.com/video/7dc839_d5491d6cdecb4b41bbb30e95e9bb2897/1080p/mp4/file.mp4";

const progressHighlights = [
  "Foundation and structural work completed as per approved plans",
  "Slab-by-slab progress across both towers, verified by our site engineers",
  "RERA-registered project with certified materials at every stage",
  "Monthly progress updates and site visits for booked customers",
];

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
          title="Construction Progress"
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center mt-16 lg:mt-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gold mb-4">
              Progress Update
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-tight mb-4">
              Built to Plan, Delivered on Time
            </h3>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
              Every stage of Monark Windwave is documented so you always know
              exactly where your home stands. From excavation to the terrace
              amenity deck, work moves ahead on schedule under the supervision of
              our in-house engineering team.
            </p>
            <ul className="space-y-4">
              {progressHighlights.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full gold-gradient flex items-center justify-center mt-0.5">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </span>
                  <span className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl border border-border bg-navy aspect-video"
          >
            <video
              className="w-full h-full object-cover"
              controls
              playsInline
              preload="metadata"
              poster={sectionImages.siteProgressPoster}
            >
              <source src={CONSTRUCTION_PROGRESS_VIDEO} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
