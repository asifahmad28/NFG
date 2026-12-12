import Link from "next/link";
import { memberLoginAction, memberSignupAction } from "./actions";
export default async function MemberLogin({searchParams}:{searchParams:Promise<{error?:string;registered?:string}>}) {
 const q=await searchParams;
 return <main className="auth-page"><div className="auth-dual"><section className="auth-card"><div className="eyebrow red-eyebrow">NATURAL FITNESS GYM</div><h1>Member sign in</h1><p>Use the Member ID and password provided by the gym, or sign in with your email.</p>
 {q.error&&<p className="form-error">{q.error==="role"?"This account is not registered as a member.":q.error==="signup"?"Registration failed. Check your details or whether this email is already registered.":"Member ID / email or password is incorrect."}</p>}
 {q.registered&&<p className="success-message">Registration received. If email confirmation is enabled, confirm your email before signing in.</p>}
 <form action={memberLoginAction} className="data-form"><label>Member ID or Email<input name="identifier" required autoComplete="username" placeholder="NF-000001 or email@example.com"/></label><label>Password<input name="password" type="password" required autoComplete="current-password"/></label><button className="button button-red" type="submit">Sign in</button></form><Link className="under-link" href="/">Back to website</Link></section>
 <section className="auth-card"><div className="eyebrow red-eyebrow">NEW MEMBER</div><h1>Create account</h1><p>Self-registration creates a member profile. Your membership can be activated after gym verification.</p>
 <form action={memberSignupAction} className="data-form"><label>Full name<input name="full_name" required/></label><label>Phone number<input name="phone" required/></label><label>Email address<input name="email" type="email" required/></label><label>Create password<input name="password" type="password" minLength={8} required autoComplete="new-password"/></label><button className="button button-outline" type="submit">Register as member</button></form></section></div></main>;
}
