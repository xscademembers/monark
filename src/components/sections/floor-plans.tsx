"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ImageLightbox } from "@/components/shared/image-lightbox";
import { BedDouble, Bath, Compass, Expand, Wind } from "lucide-react";
import { units, masterPlans } from "@/lib/floor-plans";

const filters = [
  { id: "all", label: "All 9 Units" },
  { id: "3bhk", label: "3 BHK" },
  { id: "4bhk", label: "4 BHK" },
  { id: "blockA", label: "Block A" },
  { id: "blockB", label: "Block B" },
];

function matchesFilter(unit: (typeof units)[number], filter: string) {
  switch (filter) {
    case "3bhk":
      return unit.config === "3 BHK";
    case "4bhk":
      return unit.config === "4 BHK";
    case "blockA":
      return unit.block === "A";
    case "blockB":
      return unit.block === "B";
    default:
      return true;
  }
}

export function FloorPlans() {
  const [filter, setFilter] = useState("all");
  const [activePlan, setActivePlan] = useState(0);
  const [unitLightbox, setUnitLightbox] = useState<number | null>(null);
  const [planLightbox, setPlanLightbox] = useState<number | null>(null);

  const visible = useMemo(
    () => units.filter((u) => matchesFilter(u, filter)),
    [filter],
  );

  const unitLightboxItems = useMemo(
    () =>
      visible.map((u) => ({
        src: u.plan,
        alt: `Unit Type ${u.unit} floor plan — ${u.config}, ${u.saleable.toLocaleString("en-IN")} sq.ft, ${u.facing} facing`,
        caption: `Unit Type ${u.unit} · ${u.config} · ${u.saleable.toLocaleString("en-IN")} sq.ft · ${u.facing} facing · Block ${u.block}`,
      })),
    [visible],
  );

  return (
    <section id="floorplans" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="A Glance at the Details of Your Home-to-Be"
          title="Floor Plans"
          description="Nine distinct unit types across two 9-storeyed towers — only 81 apartments in all. Every plan below is the actual approved layout, with exact carpet, balcony and saleable areas."
        />

        <div className="flex flex-wrap justify-start gap-3 mt-12 mb-10">
          {filters.map(({ id, label }) => {
            const count = units.filter((u) => matchesFilter(u, id)).length;
            return (
              <button
                key={id}
                onClick={() => setFilter(id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  filter === id
                    ? "gold-gradient text-white shadow-lg"
                    : "bg-cream text-navy/70 hover:bg-cream-dark"
                }`}
              >
                {label}
                {id !== "all" && (
                  <span className="ml-1.5 opacity-60">({count})</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((unit, i) => (
              <motion.div
                key={unit.unit}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="flex flex-col bg-cream rounded-2xl border border-border hover:shadow-xl hover:border-gold/30 transition-all group overflow-hidden"
              >
                <button
                  onClick={() => setUnitLightbox(i)}
                  className="relative aspect-[4/3] bg-white cursor-pointer overflow-hidden"
                  aria-label={`Enlarge Unit Type ${unit.unit} floor plan`}
                >
                  <Image
                    src={unit.plan}
                    alt={`Unit Type ${unit.unit} floor plan — ${unit.config}, ${unit.saleable.toLocaleString("en-IN")} sq.ft, ${unit.facing} facing`}
                    fill
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full gold-gradient text-white">
                    {unit.config}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 text-xs font-semibold rounded-full bg-navy/80 text-white">
                    Block {unit.block}
                  </span>
                  <span className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-navy/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-heading text-xl font-bold text-navy">
                        Unit Type {unit.unit}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {unit.facing} facing
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-heading text-2xl font-bold text-gold leading-none">
                        {unit.saleable.toLocaleString("en-IN")}
                      </p>
                      <p className="text-[11px] text-muted-foreground font-medium">
                        sq.ft saleable
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pb-4 mb-4 border-b border-border">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <BedDouble className="w-3.5 h-3.5 text-gold shrink-0" />
                      {unit.bedrooms} Bed
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Bath className="w-3.5 h-3.5 text-gold shrink-0" />
                      {unit.toilets} Bath
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Wind className="w-3.5 h-3.5 text-gold shrink-0" />
                      {unit.balconies.length}{" "}
                      {unit.balconies.length === 1 ? "Balcony" : "Balconies"}
                    </div>
                  </div>

                  {unit.rooms.length > 0 && (
                    <dl className="space-y-1.5 mb-4">
                      {unit.rooms.slice(0, 4).map(({ label, size }) => (
                        <div
                          key={label}
                          className="flex justify-between gap-3 text-xs"
                        >
                          <dt className="text-navy/70">{label}</dt>
                          <dd className="text-navy font-semibold tabular-nums">
                            {size}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <ul className="space-y-1.5 mb-5">
                    {unit.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2 text-xs text-navy/70 leading-relaxed"
                      >
                        <Compass className="w-3 h-3 text-gold shrink-0 mt-0.5" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-3 gap-2 mb-5 mt-auto">
                    {[
                      { label: "Carpet", value: unit.carpet },
                      { label: "Balcony", value: unit.balcony },
                      { label: "Common", value: unit.common },
                    ].map(({ label, value }) => (
                      <div
                        key={label}
                        className="text-center py-2 rounded-lg bg-white border border-border"
                      >
                        <p className="text-sm font-bold text-navy tabular-nums">
                          {value.toLocaleString("en-IN")}
                        </p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setUnitLightbox(i)}
                      className="flex-1 border border-gold/30 text-gold hover:bg-gold hover:text-white transition-colors h-9 rounded-lg flex items-center justify-center gap-1.5 text-sm font-medium cursor-pointer"
                    >
                      <Expand className="w-3.5 h-3.5" />
                      View Plan
                    </button>
                    <a
                      href="#contact"
                      className="flex-1 gold-gradient text-white h-9 rounded-lg flex items-center justify-center text-sm font-semibold"
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-20">
          <div className="w-full lg:w-3/5">
            <h3 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-navy text-left mb-4">
              Master Plans
            </h3>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground text-left mb-8">
              See how the nine units sit across both towers, and where every
              amenity lands at ground and terrace level.
            </p>
          </div>

          <div className="flex flex-wrap justify-start gap-3 mb-8">
            {masterPlans.map(({ title }, i) => (
              <button
                key={title}
                onClick={() => setActivePlan(i)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  activePlan === i
                    ? "gold-gradient text-white shadow-lg"
                    : "bg-cream text-navy/70 hover:bg-cream-dark"
                }`}
              >
                {title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePlan}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <button
                onClick={() => setPlanLightbox(activePlan)}
                className="group relative w-full aspect-[2.4/1] bg-white rounded-2xl border border-border overflow-hidden cursor-pointer hover:border-gold/30 hover:shadow-xl transition-all"
                aria-label={`Enlarge ${masterPlans[activePlan].title}`}
              >
                <Image
                  src={masterPlans[activePlan].src}
                  alt={masterPlans[activePlan].alt}
                  fill
                  className="object-contain p-3"
                  sizes="(max-width: 1280px) 100vw, 1280px"
                />
                <span className="absolute bottom-4 right-4 flex items-center gap-2 px-3 h-9 rounded-lg bg-navy/70 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                  Click to enlarge
                </span>
              </button>
              <p className="text-sm text-muted-foreground text-center max-w-2xl mx-auto mt-4">
                {masterPlans[activePlan].desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-10 max-w-3xl mx-auto">
          All areas are in sq.ft. Plans are conceptual and subject to change.
          This is not a legal document.
        </p>
      </div>

      <ImageLightbox
        items={unitLightboxItems}
        index={unitLightbox}
        onClose={() => setUnitLightbox(null)}
        onIndexChange={setUnitLightbox}
      />
      <ImageLightbox
        items={masterPlans.map(({ src, alt, title, desc }) => ({
          src,
          alt,
          caption: `${title} — ${desc}`,
        }))}
        index={planLightbox}
        onClose={() => setPlanLightbox(null)}
        onIndexChange={setPlanLightbox}
      />
    </section>
  );
}
