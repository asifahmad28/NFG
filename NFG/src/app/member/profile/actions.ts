"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
export async function updateMemberProfileAction(formData: FormData) {
 const {supabase,user}=await requireUser("member"); const full_name=String(formData.get("full_name")||"").trim(); const phone=String(formData.get("phone")||"").trim();
 if(!full_name) redirect("/member/profile?error=details");
 const {error}=await supabase.from("profiles").update({full_name,phone}).eq("id",user.id);
 if(error) redirect("/member/profile?error=save");
 const {error:metaError}=await supabase.auth.updateUser({data:{full_name,phone}});
 if(metaError) redirect("/member/profile?error=save");
 revalidatePath("/member"); redirect("/member/profile?saved=1");
}
export async function changeMemberPasswordAction(formData: FormData) {
 const {supabase}=await requireUser("member"); const password=String(formData.get("password")||"");
 if(password.length<8) redirect("/member/profile?error=password");
 const {error}=await supabase.auth.updateUser({password}); if(error) redirect("/member/profile?error=save"); redirect("/member/profile?password=1");
}
