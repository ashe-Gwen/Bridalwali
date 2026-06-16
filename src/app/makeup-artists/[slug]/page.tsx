import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VendorProfile } from "@/components/VendorProfile";
import { getVendorBySlug } from "@/lib/vendors";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const vendor = await getVendorBySlug(slug);
  if (!vendor || vendor.category !== "MAKEUP_ARTIST")
    return { title: "Makeup artist not found" };
  return {
    title: `${vendor.name} — ${vendor.city}`,
    description: vendor.bio.slice(0, 155),
  };
}

export default async function MakeupArtistProfilePage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const vendor = await getVendorBySlug(slug);
  if (!vendor || vendor.category !== "MAKEUP_ARTIST") notFound();

  return <VendorProfile vendor={vendor} />;
}
