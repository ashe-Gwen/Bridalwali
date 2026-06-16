import { prisma } from "@/lib/prisma";
import type { Vendor } from "@/generated/prisma/client";
import type { VendorCategory } from "@/generated/prisma/enums";

// View model with the comma/JSON-encoded DB columns parsed into arrays.
export type VendorView = Omit<Vendor, "specialties" | "portfolioImages"> & {
  specialties: string[];
  portfolioImages: string[];
};

export function toVendorView(v: Vendor): VendorView {
  return {
    ...v,
    specialties: v.specialties.split(",").map((s) => s.trim()).filter(Boolean),
    portfolioImages: safeParseArray(v.portfolioImages),
  };
}

function safeParseArray(value: string): string[] {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function getVendors(filters: {
  category: VendorCategory;
  city?: string;
  specialty?: string;
}): Promise<VendorView[]> {
  const where: Record<string, unknown> = { category: filters.category };
  if (filters.city) where.city = filters.city;
  // SQLite stores specialties as a comma-separated string; match as substring.
  if (filters.specialty) where.specialties = { contains: filters.specialty };

  const vendors = await prisma.vendor.findMany({
    where,
    orderBy: [{ isFeatured: "desc" }, { rating: "desc" }],
  });
  return vendors.map(toVendorView);
}

export async function getFeaturedVendors(
  category: VendorCategory,
  limit = 6,
): Promise<VendorView[]> {
  const vendors = await prisma.vendor.findMany({
    where: { category, isFeatured: true },
    orderBy: { rating: "desc" },
    take: limit,
  });
  return vendors.map(toVendorView);
}

export async function getVendorBySlug(slug: string): Promise<VendorView | null> {
  const vendor = await prisma.vendor.findUnique({ where: { slug } });
  return vendor ? toVendorView(vendor) : null;
}
