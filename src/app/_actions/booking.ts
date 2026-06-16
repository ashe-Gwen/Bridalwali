"use server";

import { prisma } from "@/lib/prisma";
import { bookingSchema } from "@/lib/validation";

export type BookingState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
};

export async function submitBooking(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const raw = {
    vendorId: formData.get("vendorId"),
    customerName: formData.get("customerName"),
    phone: formData.get("phone"),
    // Optional fields: treat a missing value as an empty string so validation
    // doesn't choke on null when the field is absent.
    email: formData.get("email") ?? "",
    city: formData.get("city"),
    eventDate: formData.get("eventDate") ?? "",
    serviceType: formData.get("serviceType"),
    message: formData.get("message") ?? "",
  };

  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !errors[key]) errors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors,
    };
  }

  const data = parsed.data;

  // Guard against a stale/invalid vendor reference.
  const vendor = await prisma.vendor.findUnique({
    where: { id: data.vendorId },
    select: { id: true },
  });
  if (!vendor) {
    return { status: "error", message: "This vendor is no longer available." };
  }

  await prisma.booking.create({
    data: {
      vendorId: data.vendorId,
      customerName: data.customerName,
      phone: data.phone,
      email: data.email || null,
      city: data.city,
      eventDate: data.eventDate ? new Date(data.eventDate) : null,
      serviceType: data.serviceType,
      message: data.message || null,
    },
  });

  // TODO: notify the vendor via email / WhatsApp once integrations are added.

  return {
    status: "success",
    message: "Your booking request has been sent.",
  };
}
