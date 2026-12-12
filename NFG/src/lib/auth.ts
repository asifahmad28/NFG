import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireUser(role?: "admin" | "trainer" | "member") {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(role === "member" ? "/member/login" : "/admin/login");
  const { data: profile } = await supabase.from("profiles").select("id, full_name, role, phone").eq("id", user.id).maybeSingle();
  if (!profile) redirect(role === "member" ? "/member/login?error=profile" : "/admin/login?error=profile");
  if (role && profile.role !== role) redirect(profile.role === "admin" ? "/admin" : profile.role === "member" ? "/member" : "/");
  return { supabase, user, profile };
}
