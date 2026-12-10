"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/auth-client";
import { LogoImage } from "@/components/ui";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <section className="premium-bg -mb-20 px-4 py-16"><div className="mx-auto flex max-w-md flex-col">
      <div className="card auth-card p-8 md:p-10">
        <LogoImage size={72} className="mb-5" />
        <h1 className="text-3xl font-extrabold">Create <span className="gold-text">Account</span></h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Register to access the dashboard. New accounts start with member access.</p>

        <button
          className="btn-ghost mt-6 w-full"
          disabled={busy}
          onClick={async () => {
            setBusy(true); setError("");
            const res = await signIn.social({ provider: "google", callbackURL: "/dashboard", errorCallbackURL: "/login" });
            if (res?.error) { setError(res.error.message || "Google sign-up failed. Please try email registration."); setBusy(false); }
          }}
        >
          <span className="font-extrabold text-red-500">G</span> Sign up with Google
        </button>

        <div className="my-6 flex items-center gap-3 text-sm text-slate-500">
          <span className="h-px flex-1 bg-slate-300 dark:bg-white/15" /> or with email <span className="h-px flex-1 bg-slate-300 dark:bg-white/15" />
        </div>

        <form
          className="grid gap-4"
          onSubmit={async (e) => {
            e.preventDefault(); setError("");
            const form = new FormData(e.currentTarget);
            const name = String(form.get("name") || "").trim();
            const email = String(form.get("email") || "").trim();
            const password = String(form.get("password") || "");
            const confirm = String(form.get("confirmPassword") || "");
            if (name.length < 2) return setError("Please enter your full name.");
            if (password.length < 8) return setError("Password must be at least 8 characters.");
            if (password !== confirm) return setError("Passwords do not match.");
            setBusy(true);
            const res = await signUp.email({ name, email, password, callbackURL: "/dashboard" });
            setBusy(false);
            if (res?.error) setError(res.error.message || "Registration failed. This email may already be registered.");
            else { router.push("/dashboard"); router.refresh(); }
          }}
        >
          <div><label className="label">Full Name</label><input name="name" required minLength={2} className="input" placeholder="Your full name" autoComplete="name" /></div>
          <div><label className="label">Email</label><input name="email" type="email" required className="input" placeholder="you@example.com" autoComplete="email" /></div>
          <div><label className="label">Password</label><input name="password" type="password" required minLength={8} className="input" placeholder="Minimum 8 characters" autoComplete="new-password" /></div>
          <div><label className="label">Confirm Password</label><input name="confirmPassword" type="password" required minLength={8} className="input" placeholder="Repeat your password" autoComplete="new-password" /></div>
          {error && <p className="rounded-xl bg-red-50 p-3 font-medium text-red-700 dark:bg-red-500/10 dark:text-red-300">{error}</p>}
          <button disabled={busy} className="btn-primary w-full">{busy ? "Creating account..." : "Register"}</button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
          Already have an account? <Link href="/login" className="font-bold text-emerald2 hover:underline">Login</Link>
        </p>
      </div></div>
    </section>
  );
}
