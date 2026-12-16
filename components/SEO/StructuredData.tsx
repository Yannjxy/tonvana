import { businessConfig } from "@/lib/config/business";
import { siteConfig } from "@/lib/config/site";
import { seoConfig } from "@/lib/config/seo";

export default function StructuredData() {
  const businessId = `${siteConfig.url}/#business`;

  const areaServed = siteConfig.serviceArea.map((city) => ({
    "@type": "AdministrativeArea",
    name: `${city}, ${siteConfig.province}, ${siteConfig.country}`,
  }));

  const services = [
    "Piano Tuning",
    "Upright Piano Tuning",
    "Grand Piano Tuning",
    "Piano Repair",
    "Piano Regulation",
    "Piano Maintenance",
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",

    "@id": businessId,

    name: siteConfig.name,

    description: seoConfig.description,

    url: siteConfig.url,

    logo: businessConfig.logo,

    image: new URL(
      seoConfig.openGraphImage,
      siteConfig.url
    ).toString(),

    email: siteConfig.email,

    priceRange: businessConfig.priceRange,

    currenciesAccepted: "CAD",

    areaServed,

    address: {
      "@type": "PostalAddress",

      addressLocality: siteConfig.city,

      addressRegion: siteConfig.province,

      addressCountry: "CA",
    },

    contactPoint: {
      "@type": "ContactPoint",

      contactType: "Customer Service and Booking",

      email: siteConfig.email,

      url: `${siteConfig.url}/book`,
    },

    hasOfferCatalog: {
      "@type": "OfferCatalog",

      name: "Professional Piano Services",

      itemListElement: services.map((service) => ({
        "@type": "Offer",

        itemOffered: {
          "@type": "Service",

          name: service,

          serviceType: service,

          provider: {
            "@id": businessId,
          },

          areaServed,

          availableChannel: {
            "@type": "ServiceChannel",

            serviceUrl: `${siteConfig.url}/book`,

            serviceSmsNumber: {
              "@type": "ContactPoint",

              telephone: siteConfig.phoneHref.replace("sms:", ""),

              contactType: "SMS Booking Inquiries",
            },
          },
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}