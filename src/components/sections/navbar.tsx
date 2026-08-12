"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone } from "lucide-react";


const navLinks = [
  { label: "Site Progress", href: "#site-progress" },
  { label: "Overview", href: "#overview" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Floor Plans", href: "#floorplans" },
  { label: "Specs", href: "#specifications" },
  { label: "Investment", href: "#investment" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <a href="#">
              <Image
                src="/images/logo/monark-logo.png"
                alt="Monark Windwave"
                width={48}
                height={48}
                className="h-10 w-auto sm:h-12"
                priority
              />
            </a>

            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-gold ${
                    scrolled ? "text-navy/70" : "text-white/80"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href="tel:+919505495054"
                className={`hidden sm:flex items-center gap-2 text-sm font-semibold ${
                  scrolled ? "text-navy" : "text-white"
                }`}
              >
                <Phone className="w-4 h-4" />
                95054 95054
              </a>
              <a
                href="#contact"
                className="gold-gradient text-white border-0 font-semibold hidden sm:inline-flex h-8 gap-1.5 px-2.5 rounded-lg items-center justify-center text-sm"
              >
                Enquire Now
              </a>
              <button
                onClick={() => setMobileOpen(true)}
                className={`lg:hidden p-2 ${
                  scrolled ? "text-navy" : "text-white"
                }`}
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-navy"
          >
            <div className="flex flex-col h-full p-6">
              <div className="flex justify-between items-center mb-12">
                <Image
                  src="/images/logo/monark-logo.png"
                  alt="Monark Realcon"
                  width={48}
                  height={48}
                  className="h-10 w-auto"
                />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-white p-2"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="text-2xl font-heading text-white/90 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
              <div className="mt-auto space-y-4">
                <a
                  href="tel:+919505495054"
                  className="flex items-center gap-2 text-white text-lg"
                >
                  <Phone className="w-5 h-5 text-gold" />
                  95054 95054
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full gold-gradient text-white font-semibold h-9 gap-1.5 px-2.5 rounded-lg flex items-center justify-center text-sm"
                >
                  Enquire Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
