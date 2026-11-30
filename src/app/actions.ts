"use server";
import { redirect } from "next/navigation";
import { submitForm } from "@/lib/core/api";
import { getStore } from "@/lib/core/instance";

export type FormState = { errors: Record<string, string>; values: { title: string; body: string } };

// Works with and without JavaScript: on success a redirect to "/" (a 303 for a plain form post).
export async function addNote(_prev: FormState, formData: FormData): Promise<FormState> {
  const result = submitForm(getStore(), { title: formData.get("title"), body: formData.get("body") });
  if (!result.ok) return { errors: result.errors, values: result.values };
  redirect("/");
}
