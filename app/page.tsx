import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import Services from "@/components/Services";
import WhyTonvana from "@/components/WhyTonvana";
import Footer from "@/components/Footer";

import { siteConfig } from "@/lib/config/site";
import { seoConfig } from "@/lib/config/seo";

export const metadata: Metadata = {
  title: {
    absolute: seoConfig.title,
  },

  description: seoConfig.description,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_CA",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: seoConfig.title,
    description: seoConfig.description,

    images: [
      {
        url: seoConfig.openGraphImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Professional Piano Tuning in Winnipeg`,
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Trust />
        <Services />
        <WhyTonvana />
      </main>

      <Footer />
    </>
  );
}