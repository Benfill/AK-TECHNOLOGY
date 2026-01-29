"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getAdminAuth } from "@/lib/firebaseAdmin";

export type UserActionState = { error?: string } | undefined;

const CreateUserSchema = z.object({
  email: z.string().email().max(200),
  password: z.string().min(8).max(128),
  displayName: z.string().max(80).optional(),
  makeAdmin: z.string().optional()
});

export async function createUserAction(_prev: UserActionState, formData: FormData) {
  await requireAdmin();
  try {
    const parsed = CreateUserSchema.safeParse({
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      displayName: String(formData.get("displayName") ?? ""),
      makeAdmin: String(formData.get("makeAdmin") ?? "")
    });
    if (!parsed.success) return { error: "Invalid user data (password min 8 chars)." };

    const auth = getAdminAuth();
    const user = await auth.createUser({
      email: parsed.data.email,
      password: parsed.data.password,
      displayName: parsed.data.displayName?.trim().length ? parsed.data.displayName.trim() : undefined
    });

    if (parsed.data.makeAdmin === "on") {
      await auth.setCustomUserClaims(user.uid, { admin: true });
    }

    redirect("/admin/users");
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create user.";
    return { error: message };
  }
}

const ToggleSchema = z.object({
  uid: z.string().min(6),
  value: z.enum(["true", "false"])
});

export async function setAdminClaimAction(formData: FormData) {
  await requireAdmin();
  const parsed = ToggleSchema.safeParse({
    uid: String(formData.get("uid") ?? ""),
    value: String(formData.get("value") ?? "")
  });
  if (!parsed.success) return;

  const auth = getAdminAuth();
  await auth.setCustomUserClaims(parsed.data.uid, { admin: parsed.data.value === "true" });
  redirect("/admin/users");
}

export async function setDisabledAction(formData: FormData) {
  await requireAdmin();
  const parsed = ToggleSchema.safeParse({
    uid: String(formData.get("uid") ?? ""),
    value: String(formData.get("value") ?? "")
  });
  if (!parsed.success) return;

  const auth = getAdminAuth();
  await auth.updateUser(parsed.data.uid, { disabled: parsed.data.value === "true" });
  redirect("/admin/users");
}

