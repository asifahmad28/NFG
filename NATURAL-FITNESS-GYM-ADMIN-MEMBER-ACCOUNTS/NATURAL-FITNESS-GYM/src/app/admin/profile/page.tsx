import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { updateAdminProfileAction, changeAdminPasswordAction } from "./actions";
export default async function AdminProfile({searchParams}:{searchParams:Promise<{saved?:string;password?:string;error?:string}>}) {
 const {supabase,user,profile}=await requireUser("admin"); const q=await searchParams;
 return <main className="management-page"><header className="management-head"><div><div className="eyebrow red-eyebrow">ADMIN / ACCOUNT</div><h1>Admin profile</h1><p>Manage your administrator details and sign-in password.</p></div><Link className="button button-outline" href="/admin">Dashboard</Link></header>
 {q.saved&&<p className="success-message">Profile updated successfully.</p>}{q.password&&<p className="success-message">Password changed successfully.</p>}{q.error&&<p className="form-error">{q.error==="password"?"Password must contain at least 8 characters.":"Could not save changes. Please check the details."}</p>}
 <section className="panel management-panel"><h2>Personal information</h2><form action={updateAdminProfileAction} className="data-form profile-form"><label>Full name<input name="full_name" defaultValue={profile.full_name} required/></label><label>Phone number<input name="phone" defaultValue={profile.phone||""}/></label><label>Email address<input value={user.email||""} readOnly/></label><button className="button button-red">Save profile</button></form></section>
 <section className="panel management-panel"><h2>Change password</h2><form action={changeAdminPasswordAction} className="data-form profile-form"><label>New password<input name="password" type="password" minLength={8} required autoComplete="new-password"/></label><button className="button button-outline">Update password</button></form></section></main>;
}
