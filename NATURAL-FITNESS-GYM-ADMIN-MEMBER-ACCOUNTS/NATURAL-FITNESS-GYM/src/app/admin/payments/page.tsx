import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { createPaymentAction } from "../actions";
const money=(n:number)=>`৳${n.toLocaleString("en-BD",{minimumFractionDigits:2,maximumFractionDigits:2})}`;
export default async function PaymentsPage({searchParams}:{searchParams:Promise<{created?:string}>}) {
 const {supabase}=await requireUser("admin"); const q=await searchParams;
 const [{data:members},{data:payments,error}]=await Promise.all([
  supabase.from("members").select("id,member_code,full_name").neq("status","archived").order("full_name"),
  supabase.from("payments").select("id,amount,payment_date,payment_month,method,reference,members(member_code,full_name)").order("created_at",{ascending:false}).limit(100)
 ]);
 return <main className="management-page"><header className="management-head"><div><div className="eyebrow red-eyebrow">ADMIN / PAYMENTS</div><h1>Payment management</h1><p>Record member payments and review transaction history.</p></div><Link className="button button-outline" href="/admin">Dashboard</Link></header>
 {q.created&&<p className="success-message">Payment recorded successfully.</p>}
 {error&&<p className="form-error">{error.message}</p>}
 <section className="panel management-panel"><h2>Record payment</h2><form action={createPaymentAction} className="data-form form-grid">
 <label className="full-field">Member *<select name="member_id" required defaultValue=""><option value="" disabled>Select a member</option>{(members||[]).map(m=><option key={m.id} value={m.id}>{m.member_code} — {m.full_name}</option>)}</select></label>
 <label>Amount (BDT) *<input name="amount" type="number" min="0.01" step="0.01" required/></label><label>Payment date<input name="payment_date" type="date" defaultValue={new Date().toISOString().slice(0,10)}/></label>
 <label>Payment month<input name="payment_month" type="month" defaultValue={new Date().toISOString().slice(0,7)}/></label><label>Method<select name="method"><option value="cash">Cash</option><option value="bkash">bKash</option><option value="nagad">Nagad</option><option value="bank">Bank</option><option value="card">Card</option><option value="other">Other</option></select></label>
 <label className="full-field">Transaction reference (optional)<input name="reference"/></label><div className="full-field"><button className="button button-red" type="submit">Save payment</button></div>
 </form></section>
 <section className="panel management-panel"><h2>Recent transactions</h2><div className="table-scroll"><table><thead><tr><th>DATE</th><th>MEMBER</th><th>MONTH</th><th>METHOD</th><th>REFERENCE</th><th>AMOUNT</th></tr></thead><tbody>{(payments||[]).map(p=>{const m=p.members as unknown as {member_code:string;full_name:string}|null;return <tr key={p.id}><td>{p.payment_date}</td><td>{m?.member_code} — {m?.full_name}</td><td>{p.payment_month}</td><td>{p.method}</td><td>{p.reference||"—"}</td><td>{money(Number(p.amount))}</td></tr>})}</tbody></table></div></section></main>;
}
