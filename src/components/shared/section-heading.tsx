"use client";

import { motion } from "motion/react";

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  light = false,
}: {
  label?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={align === "center" ? "text-center" : "text-left"}
    >
      <div
        className={`w-full lg:w-3/5 ${align === "center" ? "mx-auto" : ""}`}
      >
        {label && (
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gold mb-4">
            {label}
          </span>
        )}
        <h2
          className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 ${
            light ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`text-base sm:text-lg leading-relaxed ${
              light ? "text-white/70" : "text-muted-foreground"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
