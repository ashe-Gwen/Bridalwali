import type { Metadata } from "next";
import { VendorListing } from "@/components/VendorListing";
import { getVendors } from "@/lib/vendors";

export const metadata: Metadata = {
  title: "Find Bridal Makeup Artists",
  description:
    "Browse trusted bridal makeup artists. Filter by city and specialty to find your perfect HD/airbrush, hairstyling, mehndi and styling artist.",
};

type SearchParams = Promise<{ city?: string; specialty?: string }>;

export default async function MakeupArtistsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { city, specialty } = await searchParams;
  const vendors = await getVendors({
    category: "MAKEUP_ARTIST",
    city,
    specialty,
  });

  return (
    <VendorListing
      category="MAKEUP_ARTIST"
      vendors={vendors}
      city={city}
      specialty={specialty}
    />
  );
}
