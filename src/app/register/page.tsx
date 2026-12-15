"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/auth-client";
import { AuthAlert, AuthDivider, AuthField, AuthShell, GoogleButton, PasswordField } from "@/components/auth-shell";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <AuthShell mode="register" title="Create" accent="Account"
      subtitle="Register to access the dashboard. New accounts start with member access."
      footer={<>Already have an account? <Link href="/login" className="font-extrabold text-emerald2 hover:underline">Login →</Link></>}>
      <div className="mt-7">
        <GoogleButton busy={busy} label="Sign up with Google" onClick={async () => {
          setBusy(true); setError("");
          const res = await signIn.social({ provider: "google", callbackURL: "/dashboard", errorCallbackURL: "/login" });
          if (res?.error) { setError(res.error.message || "Google sign-up failed. Please try email registration."); setBusy(false); }
        }} />
      </div>
      <AuthDivider />
      <form className="grid gap-4" onSubmit={async (e) => {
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
      }}>
        <AuthField name="name" label="Full Name" icon="user" placeholder="Your full name" autoComplete="name" minLength={2} />
        <AuthField name="email" label="Email" type="email" icon="mail" placeholder="you@example.com" autoComplete="email" />
        <div className="grid gap-4 sm:grid-cols-2">
          <PasswordField name="password" label="Password" placeholder="Minimum 8 characters" autoComplete="new-password" minLength={8} />
          <PasswordField name="confirmPassword" label="Confirm Password" placeholder="Repeat your password" autoComplete="new-password" minLength={8} />
        </div>
        <AuthAlert message={error} />
        <button disabled={busy} className="btn-primary auth-submit w-full">{busy ? "Creating account..." : "Register & Open Dashboard →"}</button>
      </form>
    </AuthShell>
  );
}
