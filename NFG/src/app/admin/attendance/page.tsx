import Link from "next/link";
import { requireUser } from "@/lib/auth";
export default async function AttendancePage({searchParams}:{searchParams:Promise<{saved?:string}>}) {
 const {supabase,user}=await requireUser("admin"); const q=await searchParams;
 const [{data:members},{data:records,error}]=await Promise.all([
  supabase.from("members").select("id,member_code,full_name").eq("status","active").order("full_name"),
  supabase.from("attendance").select("id,check_in,check_out,members(member_code,full_name)").order("check_in",{ascending:false}).limit(100)
 ]);
 async function checkIn(formData:FormData) { "use server"; const {supabase,user}=await requireUser("admin"); const member_id=String(formData.get("member_id")||""); if(!member_id) return; await supabase.from("attendance").insert({member_id,recorded_by:user.id}); const {revalidatePath}=await import("next/cache"); revalidatePath("/admin/attendance"); }
 return <main className="management-page"><header className="management-head"><div><div className="eyebrow red-eyebrow">ADMIN / ATTENDANCE</div><h1>Attendance</h1><p>Record member check-ins and view recent attendance.</p></div><Link className="button button-outline" href="/admin">Dashboard</Link></header>
 {q.saved&&<p className="success-message">Attendance saved.</p>}
 <section className="panel management-panel"><h2>Record check-in</h2><form action={checkIn} className="data-form form-grid"><label className="full-field">Member<select name="member_id" required defaultValue=""><option value="" disabled>Select active member</option>{(members||[]).map(m=><option key={m.id} value={m.id}>{m.member_code} — {m.full_name}</option>)}</select></label><div className="full-field"><button className="button button-red">Record attendance</button></div></form></section>
 <section className="panel management-panel"><h2>Recent attendance</h2>{error&&<p className="form-error">{error.message}</p>}<div className="table-scroll"><table><thead><tr><th>MEMBER</th><th>CHECK IN</th><th>CHECK OUT</th></tr></thead><tbody>{(records||[]).map(r=>{const m=r.members as unknown as {member_code:string;full_name:string}|null;return <tr key={r.id}><td>{m?.member_code} — {m?.full_name}</td><td>{new Date(r.check_in).toLocaleString()}</td><td>{r.check_out?new Date(r.check_out).toLocaleString():"—"}</td></tr>})}</tbody></table></div></section></main>;
}
