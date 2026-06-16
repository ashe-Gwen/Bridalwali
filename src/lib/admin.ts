import { cookies } from "next/headers";

export const ADMIN_COOKIE = "bw_admin";

export function adminPassword() {
  return process.env.ADMIN_PASSWORD ?? "bridalwali2026";
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === adminPassword();
}
