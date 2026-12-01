import { cookies } from "next/headers";

export type Locale = "th" | "en";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get("locale")?.value;
  return value === "en" ? "en" : "th";
}
