import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import ServicesHero from "@/components/services/ServicesHero";
import ServiceIntro from "@/components/services/ServiceIntro";
import ServiceGrid from "@/components/services/ServiceGrid";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServicesCTA from "@/components/services/ServicesCTA";

import { siteConfig } from "@/lib/config/site";
import { seoConfig } from "@/lib/config/seo";

const title =
  `Piano Tuning & Repair Services in ${siteConfig.city} | ${siteConfig.name}`;

const description =
  `Professional piano tuning, repair, regulation and maintenance in ${siteConfig.city}, ${siteConfig.province}. On-site services for upright and grand pianos. Request your appointment today.`;

export const metadata: Metadata = {
  title: {
    absolute: title,
  },

  description,

  alternates: {
    canonical: "/services",
  },

  openGraph: {
    type: "website",
    locale: "en_CA",
    url: `${siteConfig.url}/services`,
    siteName: siteConfig.name,
    title,
    description,

    images: [
      {
        url: seoConfig.openGraphImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Piano Tuning and Repair Services`,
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

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[var(--background)]">

        <ServicesHero />

        <ServiceIntro />

        <ServiceGrid />

        <ServiceProcess />

        <ServiceFAQ />

        <ServicesCTA />

      </main>

      <Footer />
    </>
  );
}