import { z } from "zod";
import { CITIES, ALL_SERVICE_TYPES } from "@/lib/constants";

export const bookingSchema = z.object({
  vendorId: z.string().min(1),
  customerName: z.string().trim().min(2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{7,15}$/, "Enter a valid phone number"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email")
    .optional()
    .or(z.literal("")),
  city: z.enum(CITIES as unknown as [string, ...string[]], {
    message: "Select your city",
  }),
  eventDate: z.string().optional().or(z.literal("")),
  // Service types span both vendor categories (tailor + makeup artist).
  serviceType: z.enum(ALL_SERVICE_TYPES as unknown as [string, ...string[]], {
    message: "Select a service",
  }),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

export type BookingInput = z.infer<typeof bookingSchema>;
