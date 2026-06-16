// Shared static data for the MVP. Cities/specialties are constants rather than
// DB tables since they rarely change and keep filtering simple.

import type { VendorCategory } from "@/generated/prisma/enums";

// Tamil Nadu only — Bridalwali currently operates within the state.
export const CITIES = [
  "Chennai",
  "Coimbatore",
  "Madurai",
  "Tiruchirappalli",
  "Salem",
  "Erode",
  "Tirunelveli",
  "Kanchipuram",
] as const;

export type City = (typeof CITIES)[number];

// ---------- Tailors ----------
export const TAILOR_SPECIALTIES = [
  "Bridal Lehenga",
  "Gown",
  "Blouse",
  "Sherwani",
  "Saree Draping",
  "Alterations",
] as const;

export const TAILOR_SERVICE_TYPES = [
  "Custom Stitching",
  "Alteration / Fitting",
  "Design Consultation",
  "Trial / Measurement",
] as const;

// ---------- Makeup artists ----------
export const MAKEUP_SPECIALTIES = [
  "HD / Airbrush Makeup",
  "Hairstyling",
  "Mehndi / Henna",
  "Draping & Saree Styling",
] as const;

export const MAKEUP_SERVICE_TYPES = [
  "Bridal Trial",
  "Wedding Day Makeup",
  "Engagement / Reception",
  "Mehndi Session",
] as const;

// All specialties/service types across categories — handy for validation.
export const ALL_SERVICE_TYPES = [
  ...TAILOR_SERVICE_TYPES,
  ...MAKEUP_SERVICE_TYPES,
] as const;

// ---------- Category config ----------
// The single source of truth for everything that differs between a tailor and a
// makeup artist: the route slug, display labels, page copy, the specialties used
// for filters/categories, and the booking service types. Pages, components and
// the homepage all read from here so adding a future category is a one-stop edit.
export type CategoryConfig = {
  category: VendorCategory;
  slug: string; // route base, e.g. "tailors"
  label: string; // plural, e.g. "Makeup Artists"
  noun: string; // singular vendor noun, e.g. "couturier"
  nounPlural: string; // e.g. "couturiers"
  navLabel: string; // header nav, e.g. "Find Tailors"
  searchCta: string; // hero search button, e.g. "Find Tailors"
  directoryEyebrow: string;
  bookingHeading: string; // booking card heading, e.g. "Book a fitting"
  aboutHeading: string; // profile about section, e.g. "About the atelier"
  specialties: readonly string[];
  serviceTypes: readonly string[];
  categoryBlurbs: Record<string, string>;
};

export const VENDOR_CATEGORIES: Record<VendorCategory, CategoryConfig> = {
  TAILOR: {
    category: "TAILOR",
    slug: "tailors",
    label: "Tailors",
    noun: "couturier",
    nounPlural: "couturiers",
    navLabel: "Find Tailors",
    searchCta: "Find Tailors",
    directoryEyebrow: "The directory",
    bookingHeading: "Book a fitting",
    aboutHeading: "About the atelier",
    specialties: TAILOR_SPECIALTIES,
    serviceTypes: TAILOR_SERVICE_TYPES,
    categoryBlurbs: {
      "Bridal Lehenga": "Hand-embroidered for the aisle",
      Gown: "Reception & cocktail couture",
      Blouse: "Aari, zardozi & cutwork",
      Sherwani: "Regal grooms & sangeet",
      "Saree Draping": "Flawless drapes, every angle",
      Alterations: "Perfect fit, fast turnaround",
    },
  },
  MAKEUP_ARTIST: {
    category: "MAKEUP_ARTIST",
    slug: "makeup-artists",
    label: "Makeup Artists",
    noun: "artist",
    nounPlural: "artists",
    navLabel: "Find Makeup Artists",
    searchCta: "Find Makeup Artists",
    directoryEyebrow: "The directory",
    bookingHeading: "Book your slot",
    aboutHeading: "About the artist",
    specialties: MAKEUP_SPECIALTIES,
    serviceTypes: MAKEUP_SERVICE_TYPES,
    categoryBlurbs: {
      "HD / Airbrush Makeup": "Flawless, camera-ready finish",
      Hairstyling: "Updos, curls & bridal sets",
      "Mehndi / Henna": "Intricate bridal henna art",
      "Draping & Saree Styling": "Picture-perfect drapes & styling",
    },
  },
};

export const CATEGORY_LIST = Object.values(VENDOR_CATEGORIES);

// Resolve a route slug ("tailors") back to its config; useful for dynamic links.
export function categoryBySlug(slug: string): CategoryConfig | undefined {
  return CATEGORY_LIST.find((c) => c.slug === slug);
}
