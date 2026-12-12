"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
export async function updateAdminProfileAction(formData: FormData) {
 const {supabase,user}=await requireUser("admin");
 const full_name=String(formData.get("full_name")||"").trim(); const phone=String(formData.get("phone")||"").trim();
 if(!full_name) redirect("/admin/profile?error=details");
 const {error}=await supabase.from("profiles").update({full_name,phone}).eq("id",user.id);
 if(error) redirect("/admin/profile?error=save");
 revalidatePath("/admin"); revalidatePath("/admin/profile"); redirect("/admin/profile?saved=1");
}
export async function changeAdminPasswordAction(formData: FormData) {
 const {supabase}=await requireUser("admin"); const password=String(formData.get("password")||"");
 if(password.length<8) redirect("/admin/profile?error=password");
 const {error}=await supabase.auth.updateUser({password}); if(error) redirect("/admin/profile?error=save"); redirect("/admin/profile?password=1");
}
