"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";
import { AuthAlert, AuthDivider, AuthField, AuthShell, GoogleButton, PasswordField } from "@/components/auth-shell";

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
    <AuthShell mode="login" title="Dashboard" accent="Login"
      subtitle="Sign in to manage portfolio content. Access is role-based: admin, editor or member."
      footer={<>New here? <Link href="/register" className="font-extrabold text-emerald2 hover:underline">Create an account →</Link></>}>
      <div className="mt-7">
        <GoogleButton busy={busy} label="Continue with Google" onClick={async () => {
          setBusy(true); setError("");
          const res = await signIn.social({ provider: "google", callbackURL: "/dashboard", errorCallbackURL: "/login" });
          if (res?.error) { setError(res.error.message || "Google sign-in failed. Please try email login."); setBusy(false); }
        }} />
      </div>
      <AuthDivider />
      <form className="grid gap-4" onSubmit={async (e) => {
        e.preventDefault(); setBusy(true); setError("");
        const form = new FormData(e.currentTarget);
        const res = await signIn.email({
          email: String(form.get("email")),
          password: String(form.get("password")),
        });
        setBusy(false);
        if (res?.error) setError(res.error.message || "Invalid email or password.");
        else { router.push("/dashboard"); router.refresh(); }
      }}>
        <AuthField name="email" label="Email" type="email" icon="mail" placeholder="you@example.com" autoComplete="email" />
        <PasswordField name="password" label="Password" placeholder="Your password" autoComplete="current-password" />
        <AuthAlert message={error} />
        <button disabled={busy} className="btn-primary auth-submit w-full">{busy ? "Signing in..." : "Sign In to Dashboard →"}</button>
      </form>
    </AuthShell>
  );
}
