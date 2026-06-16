import "dotenv/config";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaNeon({
  connectionString: process.env.DIRECT_URL ?? process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

// Curated, hand-checked Unsplash imagery so cards read as real bridal/wedding
// work instead of random placeholders. IDs are verified to resolve + on-theme.
function unsplash(id: string, w = 800, h = 1000) {
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&crop=entropy&q=80&auto=format`;
}

// Authentic Indian bridal-wear photos for tailors — lehengas, silk sarees,
// sherwani couples & wedding settings.
const TAILOR_IMAGES = [
  "1654764746225-e63f5e90facd", // bride in a red embroidered lehenga
  "1617627143750-d86bc21e42bb", // South Indian silk saree (pink/gold)
  "1619516388835-2b60acc4049e", // silk saree with zari border
  "1665960213508-48f07086d49c", // bride & groom in sherwani
  "1611106211090-8f3c79eb8552", // groom in sherwani & turban with bride
  "1727430256509-0f897d6f4765", // couple, ivory sherwani & red outfit
  "1610047614301-13c63f00c032", // bride in red bridal lehenga
  "1617633150878-7df1d12a9a57", // bridal lehenga & gold jewellery
  "1587271407850-8d438ca9fdf2", // decorated wedding mandap / hall
];

// Authentic Indian bridal makeup & mehndi photos for makeup artists.
const MAKEUP_IMAGES = [
  "1600685890506-593fdf55949b", // bridal makeup, gold jewellery
  "1587271315307-eaebc181c749", // bride having makeup done
  "1631549424057-403e75d68e2f", // bridal makeup with floral styling
  "1684868265714-fd2300637c23", // bridal makeup close-up with nath
  "1570212773364-e30cd076539e", // bridal makeup & heavy jewellery
  "1505932794465-147d1f1b2c97", // mehndi-decorated hands (group)
  "1525135850648-b42365991054", // intricate mehndi hand detail
  "1530082625928-db66d39c5a21", // bridal mehndi on both hands
  "1610313898119-bfb803225bce", // mehndi hand at the wedding
];

type VendorCategory = "TAILOR" | "MAKEUP_ARTIST";

type SeedVendor = {
  category: VendorCategory;
  name: string;
  slug: string;
  city: string;
  area: string;
  bio: string;
  specialties: string[];
  priceRangeMin: number;
  priceRangeMax: number;
  yearsExperience: number;
  phone: string;
  whatsapp?: string;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
};

type SeedRow = Omit<SeedVendor, "category">;

const tailors: SeedRow[] = [
  {
    name: "Aanchal Bridal Couture",
    slug: "aanchal-bridal-couture",
    city: "Chennai",
    area: "T. Nagar",
    bio: "Hand-embroidered bridal lehengas and reception gowns crafted by a team of karigars with 20+ years of zardozi experience. Every outfit is made to measure with two trial fittings included.",
    specialties: ["Bridal Lehenga", "Gown", "Blouse"],
    priceRangeMin: 25000,
    priceRangeMax: 180000,
    yearsExperience: 18,
    phone: "+91 98200 11223",
    whatsapp: "+91 98200 11223",
    rating: 4.9,
    reviewCount: 142,
    isFeatured: true,
  },
  {
    name: "Meera's Silk Studio",
    slug: "meeras-silk-studio",
    city: "Kanchipuram",
    area: "Gandhi Road",
    bio: "Specialists in Kanjeevaram and silk saree blouses with intricate aari work, plus expert saree draping for the wedding day. Quick turnaround for last-minute alterations.",
    specialties: ["Blouse", "Saree Draping", "Alterations"],
    priceRangeMin: 1500,
    priceRangeMax: 12000,
    yearsExperience: 12,
    phone: "+91 98201 44556",
    whatsapp: "+91 98201 44556",
    rating: 4.7,
    reviewCount: 89,
    isFeatured: true,
  },
  {
    name: "Royal Threads by Harpreet",
    slug: "royal-threads-by-harpreet",
    city: "Coimbatore",
    area: "RS Puram",
    bio: "North-Indian bridal wear, sherwanis and groom ensembles with classic zardozi and dabka detailing. Coordinated his-and-her outfits a specialty.",
    specialties: ["Bridal Lehenga", "Sherwani", "Blouse"],
    priceRangeMin: 18000,
    priceRangeMax: 150000,
    yearsExperience: 22,
    phone: "+91 98110 77889",
    whatsapp: "+91 98110 77889",
    rating: 4.8,
    reviewCount: 207,
    isFeatured: true,
  },
  {
    name: "Naina Atelier",
    slug: "naina-atelier",
    city: "Chennai",
    area: "Nungambakkam",
    bio: "Contemporary cocktail gowns and indo-western fusion wear for sangeet and reception. Modern silhouettes with a couture finish.",
    specialties: ["Gown", "Blouse", "Alterations"],
    priceRangeMin: 12000,
    priceRangeMax: 95000,
    yearsExperience: 9,
    phone: "+91 98111 33445",
    rating: 4.6,
    reviewCount: 54,
    isFeatured: false,
  },
  {
    name: "Vasudha Bridal Works",
    slug: "vasudha-bridal-works",
    city: "Madurai",
    area: "KK Nagar",
    bio: "South Indian bridal blouses, pattu saree draping and temple-jewellery-inspired embroidery. Family-run studio trusted across three generations.",
    specialties: ["Blouse", "Saree Draping", "Bridal Lehenga"],
    priceRangeMin: 2500,
    priceRangeMax: 60000,
    yearsExperience: 15,
    phone: "+91 98860 22110",
    whatsapp: "+91 98860 22110",
    rating: 4.8,
    reviewCount: 118,
    isFeatured: true,
  },
  {
    name: "Stitch & Story",
    slug: "stitch-and-story",
    city: "Coimbatore",
    area: "Saibaba Colony",
    bio: "Boutique studio for custom gowns, bridesmaid coordinates and precise alterations. Transparent pricing and on-time delivery guaranteed.",
    specialties: ["Gown", "Alterations", "Blouse"],
    priceRangeMin: 3000,
    priceRangeMax: 70000,
    yearsExperience: 7,
    phone: "+91 98861 55667",
    rating: 4.5,
    reviewCount: 41,
    isFeatured: false,
  },
  {
    name: "Meenakshi Bridal House",
    slug: "meenakshi-bridal-house",
    city: "Madurai",
    area: "East Masi Street",
    bio: "Heritage temple-town bridal wear — kanjeevaram lehengas, zardozi work and groom sherwanis. In-house karigars and handpicked silks.",
    specialties: ["Bridal Lehenga", "Sherwani", "Blouse"],
    priceRangeMin: 20000,
    priceRangeMax: 200000,
    yearsExperience: 25,
    phone: "+91 99490 88776",
    whatsapp: "+91 99490 88776",
    rating: 4.9,
    reviewCount: 176,
    isFeatured: true,
  },
  {
    name: "Threadcraft Studio",
    slug: "threadcraft-studio",
    city: "Salem",
    area: "Fairlands",
    bio: "South Indian saree draping, silk blouses and elegant reception gowns. Friendly studio with same-week trial fittings.",
    specialties: ["Saree Draping", "Blouse", "Gown"],
    priceRangeMin: 2000,
    priceRangeMax: 55000,
    yearsExperience: 11,
    phone: "+91 90110 44332",
    rating: 4.6,
    reviewCount: 63,
    isFeatured: false,
  },
  {
    name: "Padmini Couturiers",
    slug: "padmini-couturiers",
    city: "Tiruchirappalli",
    area: "Thillai Nagar",
    bio: "Temple-border silk lehengas, zari-work dupattas and regal bridal ensembles. Bespoke design consultations with mood boards.",
    specialties: ["Bridal Lehenga", "Gown", "Blouse"],
    priceRangeMin: 22000,
    priceRangeMax: 175000,
    yearsExperience: 16,
    phone: "+91 94140 99001",
    whatsapp: "+91 94140 99001",
    rating: 4.7,
    reviewCount: 97,
    isFeatured: false,
  },
];

const makeupArtists: SeedRow[] = [
  {
    name: "Glow by Anjali",
    slug: "glow-by-anjali",
    city: "Chennai",
    area: "Nungambakkam",
    bio: "Airbrush and HD bridal makeup with a soft, luminous finish that lasts through every ceremony. Trained in both South Indian and North Indian bridal looks, with on-site hairstyling.",
    specialties: ["HD / Airbrush Makeup", "Hairstyling", "Draping & Saree Styling"],
    priceRangeMin: 12000,
    priceRangeMax: 60000,
    yearsExperience: 10,
    phone: "+91 98400 22113",
    whatsapp: "+91 98400 22113",
    rating: 4.9,
    reviewCount: 168,
    isFeatured: true,
  },
  {
    name: "Brushstrokes by Divya",
    slug: "brushstrokes-by-divya",
    city: "Coimbatore",
    area: "RS Puram",
    bio: "Camera-ready HD makeup, bridal hairstyling and intricate mehndi under one roof. Specialises in dewy, no-cakey looks for outdoor and candid wedding shoots.",
    specialties: ["HD / Airbrush Makeup", "Hairstyling", "Mehndi / Henna"],
    priceRangeMin: 8000,
    priceRangeMax: 45000,
    yearsExperience: 8,
    phone: "+91 98430 55778",
    whatsapp: "+91 98430 55778",
    rating: 4.8,
    reviewCount: 121,
    isFeatured: true,
  },
  {
    name: "Henna & Hue Studio",
    slug: "henna-and-hue-studio",
    city: "Madurai",
    area: "KK Nagar",
    bio: "Award-winning bridal mehndi artistry paired with elegant saree draping and styling. Detailed Rajasthani and Arabic henna designs with natural cones.",
    specialties: ["Mehndi / Henna", "Draping & Saree Styling"],
    priceRangeMin: 4000,
    priceRangeMax: 25000,
    yearsExperience: 12,
    phone: "+91 99440 33221",
    whatsapp: "+91 99440 33221",
    rating: 4.7,
    reviewCount: 94,
    isFeatured: true,
  },
  {
    name: "Studio Maquillage",
    slug: "studio-maquillage",
    city: "Chennai",
    area: "Adyar",
    bio: "Contemporary, editorial-inspired bridal makeup and sleek hairstyling for the modern bride. Reception glam, engagement and sangeet looks a specialty.",
    specialties: ["HD / Airbrush Makeup", "Hairstyling"],
    priceRangeMin: 10000,
    priceRangeMax: 50000,
    yearsExperience: 6,
    phone: "+91 98401 77665",
    rating: 4.6,
    reviewCount: 57,
    isFeatured: false,
  },
  {
    name: "Roopam Bridal Makeovers",
    slug: "roopam-bridal-makeovers",
    city: "Salem",
    area: "Fairlands",
    bio: "Traditional South Indian bridal makeovers with classic hairstyling, jasmine setups and saree draping. Trusted for temple and muhurtham weddings.",
    specialties: ["HD / Airbrush Makeup", "Draping & Saree Styling", "Hairstyling"],
    priceRangeMin: 6000,
    priceRangeMax: 35000,
    yearsExperience: 14,
    phone: "+91 90120 88990",
    whatsapp: "+91 90120 88990",
    rating: 4.8,
    reviewCount: 132,
    isFeatured: true,
  },
  {
    name: "Tints by Kavya",
    slug: "tints-by-kavya",
    city: "Tiruchirappalli",
    area: "Thillai Nagar",
    bio: "Fresh, skin-first bridal makeup with airbrush finishes and bridal mehndi. Personalised trials so you walk in confident on the big day.",
    specialties: ["HD / Airbrush Makeup", "Mehndi / Henna"],
    priceRangeMin: 7000,
    priceRangeMax: 38000,
    yearsExperience: 7,
    phone: "+91 94150 66554",
    rating: 4.6,
    reviewCount: 48,
    isFeatured: false,
  },
];

async function seedVendors(rows: SeedRow[], category: VendorCategory) {
  const pool = category === "TAILOR" ? TAILOR_IMAGES : MAKEUP_IMAGES;
  for (let i = 0; i < rows.length; i++) {
    const v = rows[i];
    const cover = pool[i % pool.length];
    const portfolio = Array.from(
      { length: 6 },
      (_, j) => pool[(i + 1 + j) % pool.length],
    );
    await prisma.vendor.create({
      data: {
        category,
        name: v.name,
        slug: v.slug,
        city: v.city,
        area: v.area,
        bio: v.bio,
        specialties: v.specialties.join(","),
        priceRangeMin: v.priceRangeMin,
        priceRangeMax: v.priceRangeMax,
        yearsExperience: v.yearsExperience,
        phone: v.phone,
        whatsapp: v.whatsapp ?? null,
        coverImage: unsplash(cover, 1200, 800),
        portfolioImages: JSON.stringify(
          portfolio.map((id) => unsplash(id, 800, 1000)),
        ),
        rating: v.rating,
        reviewCount: v.reviewCount,
        isFeatured: v.isFeatured,
      },
    });
  }
}

async function main() {
  console.log("Seeding vendors...");
  await prisma.booking.deleteMany();
  await prisma.vendor.deleteMany();

  await seedVendors(tailors, "TAILOR");
  await seedVendors(makeupArtists, "MAKEUP_ARTIST");

  console.log(
    `Seeded ${tailors.length} tailors and ${makeupArtists.length} makeup artists.`,
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
