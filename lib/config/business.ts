import { siteConfig } from "./site";
import { assets } from "./assets";
import { seoConfig } from "./seo";

export const businessConfig = {
  // Business Identity
  name: siteConfig.name,

  description: seoConfig.description,

  url: siteConfig.url,

  // Contact Information
  email: siteConfig.email,

  emailHref: siteConfig.emailHref,

  telephone: siteConfig.phone,

  smsHref: siteConfig.phoneHref,

  // Brand Assets
  logo: new URL(assets.logo, siteConfig.url).toString(),

  image: new URL(assets.ogImage, siteConfig.url).toString(),

  // Business Location
  address: {
    addressLocality: siteConfig.city,

    addressRegion: siteConfig.province,

    addressCountry: "CA",
  },

  // Service Areas
  areaServed: siteConfig.serviceArea,

  // Business Information
  priceRange: "$$",

  currenciesAccepted: "CAD",
};