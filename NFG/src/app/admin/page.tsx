import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import { requireUser } from "@/lib/auth";
import { signOutAction } from "./actions";

const money = (n: number) => `৳${n.toLocaleString("en-BD", {minimumFractionDigits:2, maximumFractionDigits:2})}`;
export default async function AdminPage() {
  const { supabase, profile } = await requireUser("admin");
  const today = new Date().toISOString().slice(0,10);
  const month = today.slice(0,7);
  const [{count: total}, {count: active}, {data: payments}, {data: members}, {count: present}] = await Promise.all([
    supabase.from("members").select("*",{count:"exact",head:true}).neq("status","archived"),
    supabase.from("members").select("*",{count:"exact",head:true}).eq("status","active"),
    supabase.from("payments").select("amount,payment_date").gte("payment_date",`${month}-01`).lte("payment_date",today),
    supabase.from("members").select("id,member_code,full_name,phone,plan_name,monthly_fee,status").order("created_at",{ascending:false}).limit(6),
    supabase.from("attendance").select("*",{count:"exact",head:true}).gte("check_in",`${today}T00:00:00`).lt("check_in",`${today}T23:59:59`)
  ]);
  const revenue=(payments||[]).reduce((s,p)=>s+Number(p.amount),0);
  return <div className="dashboard-shell"><aside className="sidebar"><Logo/><div className="side-label">WORKSPACE</div><nav className="side-nav">
    <Link className="active" href="/admin">Overview</Link><Link href="/admin/members">Members</Link><Link href="/admin/payments">Payments</Link><Link href="/admin/due">Due Management</Link><Link href="/admin/attendance">Attendance</Link><Link href="/admin/plans">Membership Plans</Link><Link href="/admin/profile">Admin Profile</Link>
  </nav><div className="sidebar-bottom">Secure admin workspace</div></aside>
  <main className="dashboard-main"><header className="dash-header"><div><div className="dash-kicker">NATURAL FITNESS GYM / ADMIN</div><h1>Overview</h1></div><form action={signOutAction}><button className="button button-outline" type="submit">Sign out</button></form></header>
  <div className="dash-welcome"><div><h2>Welcome back, {profile.full_name || "Admin"}</h2><p>Live figures from your gym database.</p></div></div>
  <section className="stat-grid">
    <article className="stat-card"><div className="stat-top">Total Members</div><strong>{total ?? 0}</strong><small>Non-archived members</small></article>
    <article className="stat-card"><div className="stat-top">Active Members</div><strong>{active ?? 0}</strong><small>Currently active</small></article>
    <article className="stat-card"><div className="stat-top">Monthly Collection</div><strong>{money(revenue)}</strong><small>{month}</small></article>
    <article className="stat-card"><div className="stat-top">Today's Attendance</div><strong>{present ?? 0}</strong><small>Check-ins recorded today</small></article>
  </section>
  <section className="panel payments-panel"><div className="panel-head"><div><h3>Recent members</h3><p>Latest member records</p></div><Link className="view-all" href="/admin/members">Manage members ↗</Link></div>
  <div className="table-scroll"><table><thead><tr><th>MEMBER ID</th><th>NAME</th><th>PHONE</th><th>PLAN</th><th>MONTHLY FEE</th><th>STATUS</th></tr></thead><tbody>{(members||[]).map(m=><tr key={m.id}><td>{m.member_code}</td><td>{m.full_name}</td><td>{m.phone}</td><td>{m.plan_name}</td><td>{money(Number(m.monthly_fee))}</td><td>{m.status}</td></tr>)}</tbody></table></div></section>
  <div className="admin-shortcuts"><Link className="button button-red" href="/admin/members">Add / Manage Members</Link><Link className="button button-outline" href="/admin/payments">Record Payment</Link></div>
  </main></div>;
}
