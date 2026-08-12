"use client";

import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Overview } from "@/components/sections/overview";
import { Amenities } from "@/components/sections/amenities";
import { Gallery } from "@/components/sections/gallery";
import { SiteProgress } from "@/components/sections/site-progress";
import { FloorPlans } from "@/components/sections/floor-plans";
import { Specifications } from "@/components/sections/specifications";
import { Investment } from "@/components/sections/investment";
import { Developers } from "@/components/sections/developers";
import { DesignTeam } from "@/components/sections/design-team";
import { Testimonials } from "@/components/sections/testimonials";
import { Location } from "@/components/sections/location";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { StickyCTA } from "@/components/sections/sticky-cta";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SiteProgress />
      <Overview />
      <Amenities />
      <Gallery />
      <FloorPlans />
      <Specifications />
      <Investment />
      <Developers />
      <DesignTeam />
      <Testimonials />
      <Location />
      <Contact />
      <Footer />
      <StickyCTA />
    </main>
  );
}
