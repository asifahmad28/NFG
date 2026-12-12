"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { memberLoginEmail } from "@/lib/member-login";

export async function signOutAction() {
  const { supabase } = await requireUser("admin");
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function createMemberAction(formData: FormData) {
  const { supabase } = await requireUser("admin");
  const full_name = String(formData.get("full_name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const fee = Number(formData.get("monthly_fee") || 0);
  const password = String(formData.get("login_password") || "");
  if (!full_name || !phone || !Number.isFinite(fee) || fee < 0) throw new Error("Please provide a valid name, phone and fee.");
  if (password.length < 8) throw new Error("Set a member login password with at least 8 characters.");

  const { data: code, error: codeError } = await supabase.rpc("next_member_code");
  if (codeError || !code) throw new Error(codeError?.message || "Could not generate a Member ID. Run the latest database migration.");
  const member_code = String(code);
  const admin = createAdminClient();
  const loginEmail = memberLoginEmail(member_code);
  const { data: created, error: authError } = await admin.auth.admin.createUser({
    email: loginEmail,
    password,
    email_confirm: true,
    user_metadata: { full_name, phone, account_source: "admin_created" }
  });
  if (authError || !created.user) throw new Error(authError?.message || "Could not create member login account.");

  const memberPayload = {
    member_code, full_name, phone,
    email: String(formData.get("email") || "").trim() || null,
    gender: String(formData.get("gender") || "") || null,
    address: String(formData.get("address") || "").trim() || null,
    joined_on: String(formData.get("joined_on") || new Date().toISOString().slice(0,10)),
    plan_name: String(formData.get("plan_name") || "Monthly"),
    monthly_fee: fee, notes: String(formData.get("notes") || "").trim() || null,
    user_id: created.user.id
  };
  const { error: profileError } = await admin.from("profiles").update({ full_name, phone, role: "member" }).eq("id", created.user.id);
  const { error: memberError } = await admin.from("members").insert(memberPayload);
  if (profileError || memberError) {
    await admin.auth.admin.deleteUser(created.user.id);
    throw new Error(profileError?.message || memberError?.message || "Could not save member record.");
  }
  revalidatePath("/admin");
  revalidatePath("/admin/members");
  redirect(`/admin/members?created=${encodeURIComponent(member_code)}`);
}

export async function updateMemberStatusAction(formData: FormData) {
  const { supabase } = await requireUser("admin");
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  if (!id || !["active", "inactive", "archived"].includes(status)) throw new Error("Invalid member update.");
  const { error } = await supabase.from("members").update({ status, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin"); revalidatePath("/admin/members");
}

export async function createPaymentAction(formData: FormData) {
  const { supabase, user } = await requireUser("admin");
  const member_id = String(formData.get("member_id") || "");
  const amount = Number(formData.get("amount") || 0);
  const payment_date = String(formData.get("payment_date") || new Date().toISOString().slice(0,10));
  const payment_month = String(formData.get("payment_month") || payment_date.slice(0,7));
  if (!member_id || !Number.isFinite(amount) || amount <= 0) throw new Error("Select a member and enter a valid payment amount.");
  const { error } = await supabase.from("payments").insert({ member_id, amount, payment_date, payment_month, method: String(formData.get("method") || "cash"), reference: String(formData.get("reference") || "").trim() || null, received_by: user.id });
  if (error) throw new Error(error.message);
  revalidatePath("/admin"); revalidatePath("/admin/payments"); revalidatePath("/admin/members"); revalidatePath("/member");
  redirect("/admin/payments?created=1");
}
