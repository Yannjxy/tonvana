import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import AboutHero from "@/components/about/AboutHero";
import BrandQuote from "@/components/about/BrandQuote";
import OurStory from "@/components/about/OurStory";
import Technician from "@/components/about/Technician";
import WhyChoose from "@/components/about/WhyChoose";
import ServiceArea from "@/components/about/ServiceArea";

import { siteConfig } from "@/lib/config/site";
import { seoConfig } from "@/lib/config/seo";

const title = `${siteConfig.city} Piano Technician – About Tonvana`;

const description =
  `Learn about Tonvana and our professional piano tuning, repair, regulation and maintenance services in ${siteConfig.city}, ${siteConfig.province}.`;

export const metadata: Metadata = {
  title: {
    absolute: title,
  },

  description,

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    type: "website",
    locale: "en_CA",
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    title,
    description,

    images: [
      {
        url: seoConfig.openGraphImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Piano Technician`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [seoConfig.openGraphImage],
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-stone-50">

        <AboutHero />

        <BrandQuote />

        <OurStory />

        <Technician />

        <WhyChoose />

        <ServiceArea />

      </main>

      <Footer />
    </>
  );
}