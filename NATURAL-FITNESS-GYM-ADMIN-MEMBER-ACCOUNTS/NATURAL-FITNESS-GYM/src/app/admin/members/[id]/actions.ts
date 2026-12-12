"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
export async function updateMemberAction(formData: FormData) {
 const {supabase}=await requireUser("admin");
 const id=String(formData.get("id")||"");
 const full_name=String(formData.get("full_name")||"").trim();
 const phone=String(formData.get("phone")||"").trim();
 const fee=Number(formData.get("monthly_fee")||0);
 if(!id||!full_name||!phone||!Number.isFinite(fee)||fee<0) redirect(`/admin/members/${id}?error=details`);
 const patch={full_name,phone,email:String(formData.get("email")||"").trim()||null,gender:String(formData.get("gender")||"")||null,address:String(formData.get("address")||"").trim()||null,plan_name:String(formData.get("plan_name")||"Monthly"),monthly_fee:fee,status:String(formData.get("status")||"active"),notes:String(formData.get("notes")||"").trim()||null,updated_at:new Date().toISOString()};
 const {error}=await supabase.from("members").update(patch).eq("id",id);
 if(error) redirect(`/admin/members/${id}?error=save`);
 const newPassword=String(formData.get("new_password")||"");
 if(newPassword){
  if(newPassword.length<8) redirect(`/admin/members/${id}?error=password`);
  const {data:member}=await supabase.from("members").select("user_id").eq("id",id).maybeSingle();
  if(!member?.user_id) redirect(`/admin/members/${id}?error=nologin`);
  const admin=createAdminClient(); const {error:authError}=await admin.auth.admin.updateUserById(member.user_id,{password:newPassword});
  if(authError) redirect(`/admin/members/${id}?error=save`);
 }
 revalidatePath("/admin"); revalidatePath("/admin/members"); revalidatePath("/member");
 redirect(`/admin/members/${id}?saved=1`);
}
