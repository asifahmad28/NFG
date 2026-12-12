import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
export default async function MemberPage() {
 const {supabase,user,profile}=await requireUser("member");
 const {data:member}=await supabase.from("members").select("*").or(`user_id.eq.${user.id},email.eq.${user.email}`).maybeSingle();
 if(!member) return <main className="auth-page"><section className="auth-card"><h1>Member record not linked</h1><p>Please contact the gym administrator and ask them to add your login email to your member record.</p><form action={async()=>{ "use server"; const s=await createClient(); await s.auth.signOut(); }}><button className="button button-outline">Sign out</button></form></section></main>;
 const [{data:payments},{data:balance},{data:attendance},{data:attendanceHistory}] = await Promise.all([
  supabase.from("payments").select("amount,payment_date,payment_month,method").eq("member_id",member.id).order("payment_date",{ascending:false}).limit(8),
  supabase.from("member_monthly_balances").select("paid_this_month,due_this_month").eq("member_id",member.id).maybeSingle(),
  supabase.from("attendance").select("id",{count:"exact",head:true}).eq("member_id",member.id).gte("check_in",new Date(new Date().getFullYear(),new Date().getMonth(),1).toISOString()),
  supabase.from("attendance").select("check_in,check_out").eq("member_id",member.id).order("check_in",{ascending:false}).limit(10)
 ]);
 return <main className="member-page"><header className="member-header"><div className="brand"><strong>NATURAL</strong><small>FITNESS GYM</small></div><div className="inline-actions"><Link className="button button-outline" href="/member/profile">My Profile</Link><form action={async()=>{ "use server"; const s=await createClient(); await s.auth.signOut(); }}><button className="button button-outline">Sign out</button></form></div></header>
 <div className="member-container"><div className="member-welcome"><div><div className="eyebrow red-eyebrow">MEMBER SPACE</div><h1>Welcome, {member.full_name || profile.full_name}.</h1><p>Your live membership information.</p></div><span className={`status ${member.status==="active"?"status-green":"status-red"}`}>{member.status}</span></div>
 <div className="member-cards"><article className="member-card member-plan"><span>YOUR MEMBERSHIP</span><h2>{member.plan_name}</h2><p>Member ID: {member.member_code}</p><div className="member-plan-bottom"><div><small>Joined on</small><strong>{member.joined_on}</strong></div></div></article>
 <article className="member-card"><span>PAID THIS MONTH</span><h2>৳{Number(balance?.paid_this_month||0).toLocaleString("en-BD")}</h2><p>Current month payments</p></article>
 <article className="member-card"><span>OUTSTANDING DUE</span><h2>৳{Number(balance?.due_this_month||0).toLocaleString("en-BD")}</h2><p>Based on monthly fee</p></article></div>
 <section className="member-panel"><div className="panel-head"><div><h3>Payment history</h3><p>Your recent transactions</p></div></div><div className="table-scroll"><table><thead><tr><th>DATE</th><th>MONTH</th><th>METHOD</th><th>AMOUNT</th></tr></thead><tbody>{(payments||[]).map((p,i)=><tr key={i}><td>{p.payment_date}</td><td>{p.payment_month}</td><td>{p.method}</td><td>৳{Number(p.amount).toLocaleString("en-BD")}</td></tr>)}</tbody></table></div></section>
 <section className="member-panel"><div className="panel-head"><div><h3>Attendance history</h3><p>Your latest gym visits</p></div></div><div className="table-scroll"><table><thead><tr><th>CHECK IN</th><th>CHECK OUT</th></tr></thead><tbody>{(attendanceHistory||[]).map((a,i)=><tr key={i}><td>{new Date(a.check_in).toLocaleString()}</td><td>{a.check_out?new Date(a.check_out).toLocaleString():"—"}</td></tr>)}</tbody></table></div></section><p className="member-preview-note">If any information looks incorrect, please contact your gym administrator.</p></div></main>;
}
