import type { Metadata } from "next";
import { DM_Serif_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://monarkwindwave.com"),
  title:
    "Monark Windwave | Premium 3 & 4 BHK Sea-Facing Apartments in Visakhapatnam",
  description:
    "Monark Windwave — the Flow-Ever Lifestyle. Luxury 3 & 4 BHK apartments on Gokhale Road, Maharanipeta, Visakhapatnam. 500m from Bay of Bengal. 1.11 acres, 2 towers of 9 floors, 81 exclusive residences. RERA: P03290014688. Starting ₹2 Cr.",
  keywords: [
    "luxury apartments visakhapatnam",
    "3 BHK apartments vizag",
    "4 BHK apartments vizag",
    "sea facing apartments visakhapatnam",
    "monark windwave",
    "premium flats maharanipeta",
    "maharanipeta apartments",
    "monark realcon",
    "gated community vizag",
    "luxury homes vizag",
  ],
  openGraph: {
    title: "Monark Windwave | Luxury Sea-Facing Apartments in Visakhapatnam",
    description:
      "Premium 3 & 4 BHK residences, 500m from Bay of Bengal. 81 exclusive apartments across 2 towers on 1.11 acres.",
    url: "https://monarkwindwave.com",
    siteName: "Monark Windwave",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/elevation/elevation-night-1.jpg",
        width: 1200,
        height: 630,
        alt: "Monark Windwave - Luxury apartments in Visakhapatnam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Monark Windwave | Luxury Sea-Facing Apartments in Visakhapatnam",
    description:
      "Premium 3 & 4 BHK residences, 500m from Bay of Bengal. 81 exclusive apartments.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://monarkwindwave.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: "Monark Windwave",
              description:
                "Premium 3 & 4 BHK luxury apartments in Visakhapatnam, 500m from Bay of Bengal",
              url: "https://monarkwindwave.com",
              telephone: "+919505495054",
              email: "sales@monarkrealcon.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Door No. 14-37-17, Gokhale Road, Maharanipeta",
                addressLocality: "Visakhapatnam",
                addressRegion: "Andhra Pradesh",
                postalCode: "530002",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "17.7130429",
                longitude: "83.3138963",
              },
              priceRange: "₹2 Cr - ₹5 Cr",
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ],
                opens: "09:00",
                closes: "19:00",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ApartmentComplex",
              name: "Monark Windwave",
              description:
                "Luxury 3 & 4 BHK apartments with world-class amenities, 500m from Bay of Bengal in Visakhapatnam",
              numberOfAvailableAccommodation: {
                "@type": "QuantitativeValue",
                value: 81,
              },
              petsAllowed: false,
              amenityFeature: [
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Swimming Pool with Panoramic Sea View",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Indoor/Outdoor Fitness Arena",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Zen Deck with Serene Greens",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Open-air Theatre and Entertainment Hub",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Children's Playground with Mounds",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Indoor Recreational Games",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Open-air Party Deck",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Meditation Court with Waterbody",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Walking/Cycling Fitness Trail",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Multi-play Court",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "EV Charging Points",
                },
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Door No. 14-37-17, Gokhale Road, Maharanipeta",
                addressLocality: "Visakhapatnam",
                addressRegion: "Andhra Pradesh",
                postalCode: "530002",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
