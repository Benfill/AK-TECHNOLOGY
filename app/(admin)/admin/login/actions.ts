"use server";

import { redirect } from "next/navigation";
import { setAdminSession, verifyAdminPassword } from "@/lib/auth";

export type LoginState = { error?: string } | undefined;

export async function loginAction(_prevState: LoginState, formData: FormData) {
  try {
    const password = String(formData.get("password") ?? "");
    if (!password) return { error: "Password is required." };

    if (!verifyAdminPassword(password)) return { error: "Invalid password." };

    setAdminSession(30);
    redirect("/admin/products");
  } catch (err) {
    const message = err instanceof Error ? err.message : "Login failed.";
    return { error: message };
  }
}
