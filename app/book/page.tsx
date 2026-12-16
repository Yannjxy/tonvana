import type { Metadata } from "next";

import BookingHeader from "@/components/book/BookingHeader";
import BookingForm from "@/components/book/BookingForm";
import BookingInfoCard from "@/components/book/BookingInfoCard";

import { siteConfig } from "@/lib/config/site";
import { seoConfig } from "@/lib/config/seo";

const title =
  `Book a Piano Tuning in ${siteConfig.city} | ${siteConfig.name}`;

const description =
  `Request professional piano tuning, repair, regulation and maintenance in ${siteConfig.city}, ${siteConfig.province}. Book your on-site piano service online. Appointments are confirmed by email.`;

export const metadata: Metadata = {
  title: {
    absolute: title,
  },

  description,

  alternates: {
    canonical: "/book",
  },

  openGraph: {
    type: "website",
    locale: "en_CA",
    url: `${siteConfig.url}/book`,
    siteName: siteConfig.name,
    title,
    description,

    images: [
      {
        url: seoConfig.openGraphImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Piano Service Booking`,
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

export default function BookPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">

        {/* Page Header */}
        <BookingHeader />

        {/* Main Content */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.45fr_0.9fr]">

          {/* Booking Form */}
          <section>
            <BookingForm />
          </section>

          {/* Brand Information */}
          <aside>
            <BookingInfoCard />
          </aside>

        </div>

      </div>
    </main>
  );
}