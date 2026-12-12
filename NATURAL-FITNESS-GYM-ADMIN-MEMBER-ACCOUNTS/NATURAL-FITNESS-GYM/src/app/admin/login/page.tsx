import Link from "next/link";
import { loginAction } from "./actions";
export default async function AdminLogin({ searchParams }: { searchParams: Promise<{error?: string}> }) {
  const params = await searchParams;
  return <main className="auth-page"><section className="auth-card">
    <div className="eyebrow red-eyebrow">NATURAL FITNESS GYM</div>
    <h1>Admin sign in</h1><p>Sign in with your gym administrator account.</p>
    {params.error && <p className="form-error">{params.error === "role" ? "This account does not have administrator access." : "Email or password is incorrect."}</p>}
    <form action={loginAction} className="data-form">
      <label>Email address<input name="email" type="email" required autoComplete="username"/></label>
      <label>Password<input name="password" type="password" required autoComplete="current-password"/></label>
      <button className="button button-red" type="submit">Sign in</button>
    </form><Link className="under-link" href="/">Back to website</Link>
  </section></main>;
}
