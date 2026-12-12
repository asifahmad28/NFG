import Link from "next/link";

export default function SetupPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="eyebrow red-eyebrow">NATURAL FITNESS GYM / INITIAL SETUP</div>
        <h1>Connect your Supabase project</h1>
        <p>The website code is running, but the database connection has not been configured on this device yet.</p>
        <ol className="setup-steps">
          <li>Open your project in Supabase and copy the Project URL and Publishable key.</li>
          <li>In the project root (the folder containing <code>package.json</code>), create a file named <code>.env.local</code>.</li>
          <li>Paste the two public connection values below. To let Admin create Member ID/password accounts, also add the server-only service role key shown in the example environment file.</li>
        </ol>
        <pre className="setup-code">NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co\nNEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY\nSUPABASE_SERVICE_ROLE_KEY=YOUR_SERVER_ONLY_SERVICE_ROLE_KEY</pre>
        <p>Save the file, stop the development server with Ctrl+C, then run <code>npm run dev</code> again.</p>
        <p><strong>Security:</strong> The service-role key must be named <code>SUPABASE_SERVICE_ROLE_KEY</code> without a NEXT_PUBLIC prefix. It is server-only. Never put it in browser code, commit <code>.env.local</code>, or share the key publicly.</p>
        <div className="setup-links"><a className="button button-red" href="https://supabase.com/dashboard">Open Supabase</a><Link className="button button-outline" href="/">Back to website</Link></div>
      </section>
    </main>
  );
}
