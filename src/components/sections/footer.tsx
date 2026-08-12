"use client";

import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Site Progress", href: "#site-progress" },
  { label: "Overview", href: "#overview" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Floor Plans", href: "#floorplans" },
  { label: "Specifications", href: "#specifications" },
  { label: "Investment", href: "#investment" },
  { label: "Design Team", href: "#design-team" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Image
              src="/images/logo/monark-logo.png"
              alt="Monark Realcon"
              width={120}
              height={40}
              className="h-12 w-auto mb-4"
            />
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Premium 3 &amp; 4 BHK apartments in Visakhapatnam by Monark. The
              ever flow of life calls you to reside in Windwave.
            </p>
            <p className="text-xs text-white/40">
              RERA No: P03290014688
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="block text-sm text-white/60 hover:text-gold transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gold mb-4">Contact</h4>
            <div className="space-y-3">
              <a
                href="tel:+919505495054"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-gold" />
                95054 95054
              </a>
              <a
                href="tel:+919603896038"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-gold" />
                96038 96038
              </a>
              <a
                href="mailto:sales@monarkrealcon.com"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-gold" />
                sales@monarkrealcon.com
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gold mb-4">Site Address</h4>
            <div className="flex items-start gap-2 text-sm text-white/60">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>
                Door No. 14-37-17, Gokhale Road, Maharanipeta, Visakhapatnam -
                530002
              </span>
            </div>
            <div className="mt-4 space-y-1">
              <a
                href="https://www.monarkwindwave.com"
                className="block text-sm text-gold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.monarkwindwave.com
              </a>
              <a
                href="https://www.monarkrealcon.com"
                className="block text-sm text-white/60 hover:text-gold transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.monarkrealcon.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs text-white/40">
              &copy; {new Date().getFullYear()} Monark Realcon. All rights
              reserved.
            </p>
            <p className="text-xs text-white/30">
              Disclaimer: All images are artist&apos;s impressions. Actual
              product may vary.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
