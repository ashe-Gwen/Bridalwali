"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ADMIN_COOKIE, adminPassword, isAdmin } from "@/lib/admin";

export async function login(
  _prev: { error?: string },
  formData: FormData,
): Promise<{ error?: string }> {
  const password = String(formData.get("password") ?? "");
  if (password !== adminPassword()) {
    return { error: "Incorrect password." };
  }
  const store = await cookies();
  store.set(ADMIN_COOKIE, password, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
  redirect("/admin");
}

export async function logout() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin");
}

export async function updateBookingStatus(formData: FormData) {
  if (!(await isAdmin())) return;
  const id = String(formData.get("id"));
  const status = String(formData.get("status")) as
    | "NEW"
    | "CONTACTED"
    | "CONFIRMED"
    | "CLOSED";
  await prisma.booking.update({ where: { id }, data: { status } });
  redirect("/admin");
}
