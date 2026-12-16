import type { Metadata } from "next";

import BookingSuccess from "@/components/book/BookingSuccess";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: {
    absolute: `Booking Request Received | ${siteConfig.name}`,
  },

  description:
    "Thank you for contacting Tonvana. Your booking request has been received.",

  alternates: {
    canonical: "/book/success",
  },

  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

export default function SuccessPage() {
  return <BookingSuccess />;
}