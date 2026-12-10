"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";
import { LogoImage } from "@/components/ui";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("error");
    if (code) setError(code === "account_not_linked"
      ? "Google account could not be linked. Please try Google sign-in again, or sign in with email."
      : `Google sign-in failed (${code}). Please try again or sign in with email.`);
  }, []);

  return (
    <section className="premium-bg -mb-20 px-4 py-16"><div className="mx-auto flex max-w-md flex-col">
      <div className="card auth-card p-8 md:p-10">
        <LogoImage size={72} className="mb-5" />
        <h1 className="text-3xl font-extrabold">Dashboard <span className="gold-text">Login</span></h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Sign in to manage portfolio content. Access is role-based: admin, editor or member.</p>

        <button
          className="btn-ghost mt-6 w-full"
          disabled={busy}
          onClick={async () => {
            setBusy(true); setError("");
            const res = await signIn.social({ provider: "google", callbackURL: "/dashboard", errorCallbackURL: "/login" });
            if (res?.error) { setError(res.error.message || "Google sign-in failed. Please try email login."); setBusy(false); }
          }}
        >
          <span className="font-extrabold text-red-500">G</span> Continue with Google
        </button>

        <div className="my-6 flex items-center gap-3 text-sm text-slate-500">
          <span className="h-px flex-1 bg-slate-300 dark:bg-white/15" /> or with email <span className="h-px flex-1 bg-slate-300 dark:bg-white/15" />
        </div>

        <form
          className="grid gap-4"
          onSubmit={async (e) => {
            e.preventDefault(); setBusy(true); setError("");
            const form = new FormData(e.currentTarget);
            const res = await signIn.email({
              email: String(form.get("email")),
              password: String(form.get("password")),
            });
            setBusy(false);
            if (res?.error) setError(res.error.message || "Invalid email or password.");
            else { router.push("/dashboard"); router.refresh(); }
          }}
        >
          <div><label className="label">Email</label><input name="email" type="email" required className="input" placeholder="admin@example.com" /></div>
          <div><label className="label">Password</label><input name="password" type="password" required className="input" placeholder="Your password" /></div>
          {error && <p className="rounded-xl bg-red-50 p-3 font-medium text-red-700 dark:bg-red-500/10 dark:text-red-300">{error}</p>}
          <button disabled={busy} className="btn-primary w-full">{busy ? "Signing in..." : "Sign In"}</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
          New here? <Link href="/register" className="font-bold text-emerald2 hover:underline">Create an account</Link>
        </p>
      </div></div>
    </section>
  );
}
