"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { memberLoginEmail } from "@/lib/member-login";

export async function memberLoginAction(formData: FormData) {
  const supabase = await createClient();
  const identifier = String(formData.get("identifier") || "").trim();
  const password = String(formData.get("password") || "");
  const email = identifier.includes("@") ? identifier.toLowerCase() : memberLoginEmail(identifier);
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/member/login?error=credentials");
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user!.id).maybeSingle();
  if (profile?.role !== "member") { await supabase.auth.signOut(); redirect("/member/login?error=role"); }
  redirect("/member");
}

export async function memberSignupAction(formData: FormData) {
  const supabase = await createClient();
  const full_name = String(formData.get("full_name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  if (!full_name || !phone || !email || password.length < 8) redirect("/member/login?error=signup");
  const { error } = await supabase.auth.signUp({
    email, password,
    options: { data: { full_name, phone, self_register: true } }
  });
  if (error) redirect("/member/login?error=signup");
  redirect("/member/login?registered=1");
}
