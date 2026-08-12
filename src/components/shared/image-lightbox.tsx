"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export type LightboxItem = {
  src: string;
  alt: string;
  caption?: string;
};

export function ImageLightbox({
  items,
  index,
  onClose,
  onIndexChange,
  contain = true,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (next: number) => void;
  contain?: boolean;
}) {
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")
        onIndexChange((index! - 1 + items.length) % items.length);
      if (e.key === "ArrowRight") onIndexChange((index! + 1) % items.length);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, index, items.length, onClose, onIndexChange]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={items[index].alt}
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/70 hover:text-white z-10 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>

          {items.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onIndexChange((index - 1 + items.length) % items.length);
                }}
                className="absolute left-4 text-white/70 hover:text-white z-10 cursor-pointer"
                aria-label="Previous"
              >
                <ChevronLeft className="w-10 h-10" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onIndexChange((index + 1) % items.length);
                }}
                className="absolute right-4 text-white/70 hover:text-white z-10 cursor-pointer"
                aria-label="Next"
              >
                <ChevronRight className="w-10 h-10" />
              </button>
            </>
          )}

          <div
            className="relative flex flex-col items-center gap-4 w-[92vw] h-[88vh] py-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative flex-1 w-full rounded-xl overflow-hidden ${
                contain ? "bg-white" : ""
              }`}
            >
              <Image
                src={items[index].src}
                alt={items[index].alt}
                fill
                className={contain ? "object-contain p-2" : "object-contain"}
                sizes="92vw"
                quality={85}
                priority
              />
            </div>
            <p className="text-white/70 text-sm text-center px-8 shrink-0">
              {items[index].caption ?? items[index].alt}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
