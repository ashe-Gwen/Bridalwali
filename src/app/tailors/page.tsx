import type { Metadata } from "next";
import { VendorListing } from "@/components/VendorListing";
import { getVendors } from "@/lib/vendors";

export const metadata: Metadata = {
  title: "Find Bridal Tailors",
  description:
    "Browse trusted bridal and wedding tailors. Filter by city and specialty to find your perfect couturier.",
};

type SearchParams = Promise<{ city?: string; specialty?: string }>;

export default async function TailorsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { city, specialty } = await searchParams;
  const vendors = await getVendors({ category: "TAILOR", city, specialty });

  return (
    <VendorListing
      category="TAILOR"
      vendors={vendors}
      city={city}
      specialty={specialty}
    />
  );
}
