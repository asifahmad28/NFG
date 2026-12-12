import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { createMemberAction, updateMemberStatusAction } from "../actions";
const money=(n:number)=>`৳${n.toLocaleString("en-BD",{minimumFractionDigits:2,maximumFractionDigits:2})}`;
export default async function MembersPage({searchParams}:{searchParams:Promise<{created?:string}>}) {
 const {supabase}=await requireUser("admin"); const q=await searchParams;
 const {data:members,error}=await supabase.from("members").select("*").order("created_at",{ascending:false});
 return <main className="management-page"><header className="management-head"><div><div className="eyebrow red-eyebrow">ADMIN / MEMBERS</div><h1>Member management</h1><p>Add and review gym member records.</p></div><Link className="button button-outline" href="/admin">Dashboard</Link></header>
 {q.created&&<p className="success-message">Member account created. Give the member this ID: <strong>{q.created}</strong>. The password is the one you set in the form.</p>}
 {error&&<p className="form-error">Could not load members: {error.message}</p>}
 <section className="panel management-panel"><h2>Admit member &amp; create login account</h2><p className="form-hint">A Member ID is generated automatically. Give the member this ID and the password you set below.</p><form action={createMemberAction} className="data-form form-grid">
 <label>Full name *<input name="full_name" required/></label><label>Phone number *<input name="phone" required/></label>
 <label>Email (contact)<input name="email" type="email"/></label><label>Initial login password *<input name="login_password" type="password" minLength={8} required autoComplete="new-password"/><small>At least 8 characters. Share it privately with the member.</small></label><label>Gender<select name="gender"><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select></label>
 <label>Joining date<input name="joined_on" type="date" defaultValue={new Date().toISOString().slice(0,10)}/></label><label>Membership plan<select name="plan_name"><option>Monthly</option><option>Quarterly</option><option>Half-yearly</option><option>Yearly</option></select></label>
 <label>Monthly fee (BDT)<input name="monthly_fee" type="number" min="0" step="0.01" defaultValue="0" required/></label><label>Address<input name="address"/></label>
 <label className="full-field">Notes<textarea name="notes" rows={2}/></label><div className="full-field"><button className="button button-red" type="submit">Save member</button></div>
 </form></section>
 <section className="panel management-panel"><h2>Members ({members?.length||0})</h2><div className="table-scroll"><table><thead><tr><th>ID</th><th>Name</th><th>Phone</th><th>Plan</th><th>Fee</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead><tbody>{(members||[]).map(m=><tr key={m.id}><td>{m.member_code}</td><td>{m.full_name}</td><td>{m.phone}</td><td>{m.plan_name}</td><td>{money(Number(m.monthly_fee))}</td><td>{m.status}</td><td>{m.joined_on}</td><td><div className="inline-actions"><Link className="button button-outline button-small" href={`/admin/members/${m.id}`}>Edit</Link><form action={updateMemberStatusAction} className="inline-actions"><input type="hidden" name="id" value={m.id}/><select name="status" defaultValue={m.status}><option value="active">Active</option><option value="inactive">Inactive</option><option value="archived">Archive</option></select><button className="button button-outline button-small" type="submit">Update</button></form></div></td></tr>)}</tbody></table></div></section></main>;
}
