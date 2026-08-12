"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { sectionImages } from "@/lib/project-images";

const contactInfo = [
  {
    icon: Phone,
    label: "Call Us",
    value: "95054 95054 / 96038 96038",
    href: "tel:+919505495054",
  },
  {
    icon: Mail,
    label: "Email",
    value: "sales@monarkrealcon.com",
    href: "mailto:sales@monarkrealcon.com",
  },
  {
    icon: MapPin,
    label: "Site Address",
    value: "Door No. 14-37-17, Gokhale Road, Maharanipeta, Visakhapatnam, Andhra Pradesh - 530002",
    href: "https://www.google.com/maps/place/Monark+Windwave/@17.7130429,83.3138963,910m",
  },
  {
    icon: Clock,
    label: "Visit Hours",
    value: "Mon - Sun, 9:00 AM - 7:00 PM",
    href: null,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Get in Touch"
          title="Begin Your Journey Home"
          description="Schedule a site visit, request pricing details, or speak with our team about your dream home at Monark Windwave."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mt-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-border">
              <Image
                src={sectionImages.contact}
                alt="Monark Windwave landscaped grounds and project surroundings"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-navy font-medium hover:text-gold transition-colors"
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-navy font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="p-5 bg-white rounded-xl border border-border">
              <p className="text-sm text-muted-foreground mb-1">RERA Registration</p>
              <p className="text-navy font-semibold">P03290014688</p>
              <a
                href="https://rera.ap.gov.in"
                className="text-xs text-gold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify on rera.ap.gov.in
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <EnquiryForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
