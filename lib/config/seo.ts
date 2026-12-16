import { siteConfig } from "./site";
import { assets } from "./assets";

export const seoConfig = {
  // Primary SEO Title
  title: `${siteConfig.city} Piano Tuner – Piano Tuning & Repair | ${siteConfig.name}`,

  // Meta Description
  description: `Professional piano tuning, repair, regulation and maintenance in ${siteConfig.city}, ${siteConfig.province}. On-site service for upright and grand pianos. Book with ${siteConfig.name}.`,

  // Target Keywords
  keywords: [
    `${siteConfig.city} Piano Tuner`,
    `Piano Tuner ${siteConfig.city}`,
    `Piano Tuning ${siteConfig.city}`,
    `Piano Repair ${siteConfig.city}`,
    `Piano Technician ${siteConfig.city}`,
    `Piano Maintenance ${siteConfig.city}`,
    `Piano Regulation ${siteConfig.city}`,
    `Grand Piano Tuning ${siteConfig.city}`,
    `Upright Piano Tuning ${siteConfig.city}`,
    `Piano Tuning ${siteConfig.province}`,
    siteConfig.name,
  ],

  // Author Information
  author: siteConfig.name,

  creator: siteConfig.name,

  // Social Sharing
  openGraphImage: assets.ogImage,

  twitterCard: "summary_large_image" as const,
};