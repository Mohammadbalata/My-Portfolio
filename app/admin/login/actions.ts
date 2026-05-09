"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, SESSION_MAX_AGE, checkPassword, signSession } from "@/lib/auth";

export async function loginAction(
  _prev: { error: string | null },
  formData: FormData,
): Promise<{ error: string | null }> {
  const password = String(formData.get("password") ?? "");
  const from = String(formData.get("from") ?? "/admin");

  if (!password) return { error: "Enter the admin password." };

  let valid: boolean;
  try {
    valid = checkPassword(password);
  } catch (err) {
    console.error("Login config error", err);
    return { error: "Server is not configured. See server logs." };
  }
  if (!valid) return { error: "Wrong password." };

  const token = signSession();
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  const safe = from.startsWith("/admin") ? from : "/admin";
  redirect(safe);
}
