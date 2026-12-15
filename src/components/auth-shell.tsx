"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { LogoImage } from "@/components/ui";
import { Check, Lock, Eye, EyeOff, Mail, User, ArrowRight, TriangleAlert } from "lucide-react";

export function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/>
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/>
    </svg>
  );
}

export function AuthShell({ mode, title, accent, subtitle, children, footer }: {
  mode: "login" | "register"; title: string; accent: string; subtitle: string;
  children: ReactNode; footer: ReactNode;
}) {
  const features = mode === "login"
    ? ["Role-based dashboard — admin, editor & member", "Add, edit & delete projects with image upload", "Messages inbox, users & site settings"]
    : ["Member access to the premium dashboard", "Upgrade to editor or admin by the owner", "Secure Google or email registration"];
  return (
    <section className="premium-bg auth-stage -mb-24 px-4 py-10 md:py-16">
      <div className="auth-marquee" aria-hidden="true"><div className="marquee-track flex w-max whitespace-nowrap">
        {[0, 1].map((i) => <span key={i} className="name-outline pr-6">AHSAN <span className="name-solid">—</span> AHSAN <span className="name-solid">—</span>&nbsp;</span>)}
      </div></div>
      <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[2.2rem] shadow-premium lg:grid-cols-[1.05fr_1fr]">
        {/* Brand / photo panel */}
        <div className="auth-brand relative flex flex-col justify-between gap-8 p-7 text-white md:p-11">
          <div>
            <p className="dossier-label">INDEX // {mode === "login" ? "SECURE ACCESS" : "NEW RECORD"}</p>
            <div className="mt-5 flex items-center gap-3">
              <LogoImage size={56} />
              <div>
                <p className="font-display text-xl font-extrabold leading-tight">Ahsan Labib Ramin</p>
                <p className="text-sm font-semibold text-rose-200 dark:text-emerald-200">FULL STACK DEVELOPER // NEXT.JS · NODE · MONGODB</p>
              </div>
            </div>
            <h2 className="mt-8 text-4xl font-extrabold leading-[1.05] md:text-5xl">
              {mode === "login" ? <>Welcome back to the <span className="gold-text">Engine Room.</span></> : <>Join the <span className="gold-text">premium</span> dashboard.</>}
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-white/85">
              Manage projects, skills, services, blog, messages and settings — one secure, role-based control room.
            </p>
            <ul className="mt-7 grid gap-3">
              {features.map((f) => (
                <li key={f} className="auth-feature">
                  <span className="auth-check"><Check size={15} strokeWidth={3.2} /></span>{f}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-end justify-between gap-5">
            <div className="photo-frame auth-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/profile.jpg" alt="Ahsan Labib Ramin" className="h-36 w-32 object-cover md:h-44 md:w-40" />
            </div>
            <div className="grid gap-2 text-right">
              <span className="eyebrow"><span className="pulse-dot h-2 w-2 rounded-full bg-rose-400 dark:bg-emerald-400" />Available for new projects</span>
              <p className="font-mono text-xs tracking-[0.22em] text-white/70">[ {mode === "login" ? "01" : "02"} / 02 ] // {mode === "login" ? "LOGIN" : "REGISTER"}</p>
              <p className="text-sm font-semibold text-white/85">Netrokona, Bangladesh · Programming Hero Batch 13</p>
            </div>
          </div>
        </div>
        {/* Form panel */}
        <div className="auth-form-panel p-7 md:p-11">
          <p className="dossier-label">{mode === "login" ? "[ SECURE CORRESPONDENCE registry ]" : "[ CREATE YOUR RECORD ]"}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight">{title} <span className="gold-text">{accent}</span></h1>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{subtitle}</p>
          {children}
          <div className="mt-7 border-t border-rose-500/25 dark:border-emerald-500/25 pt-5 text-center text-sm text-slate-600 dark:text-slate-300">{footer}</div>
          <p className="mt-4 text-center font-mono text-[0.68rem] tracking-[0.24em] text-slate-500">
            SECURED BY BETTER AUTH · GOOGLE + EMAIL
          </p>
        </div>
      </div>
      <p className="relative mx-auto mt-6 max-w-6xl text-center text-sm text-white/75">
        <Link href="/" className="font-bold text-rose-300 hover:text-white dark:text-emerald-300 hover:underline">Back to portfolio</Link>
        <span className="mx-3 text-white/40">·</span>
        <Link href="/resume" className="font-bold text-rose-300 hover:text-white dark:text-emerald-300 hover:underline">View Resume</Link>
      </p>
    </section>
  );
}

export function GoogleButton({ busy, label, onClick }: { busy: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" disabled={busy} onClick={onClick} className="auth-google">
      <span className="auth-google-mark"><GoogleMark /></span>
      {busy ? "Connecting to Google..." : label}
      <ArrowRight size={18} aria-hidden="true" className="ml-auto text-rose-400 dark:text-emerald-300" />
    </button>
  );
}

export function AuthDivider() {
  return (
    <div className="my-6 flex items-center gap-3 font-mono text-[0.68rem] font-bold tracking-[0.24em] text-slate-500">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/60 to-amber-400/70" />
      OR WITH EMAIL
      <span className="h-px flex-1 bg-gradient-to-r from-amber-400/70 via-emerald-500/60 to-transparent" />
    </div>
  );
}

export function AuthAlert({ message }: { message: string }) {
  if (!message) return null;
  return <p role="alert" className="auth-alert flex items-center gap-2"><TriangleAlert size={18} className="shrink-0" /> {message}</p>;
}

export function PasswordField({ name, label, placeholder, autoComplete, minLength }: {
  name: string; label: string; placeholder: string; autoComplete: string; minLength?: number;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <div className="auth-input-wrap">
        <span className="auth-input-icon" aria-hidden="true"><Lock size={17} /></span>
        <input id={name} name={name} type={show ? "text" : "password"} required minLength={minLength}
          className="input auth-input" placeholder={placeholder} autoComplete={autoComplete} />
        <button type="button" className="auth-eye" aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
      </div>
    </div>
  );
}

export function AuthField({ name, label, type = "text", placeholder, autoComplete, icon, minLength }: {
  name: string; label: string; type?: string; placeholder: string; autoComplete?: string; icon: "mail" | "user"; minLength?: number;
}) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <div className="auth-input-wrap">
        <span className="auth-input-icon" aria-hidden="true">{icon === "mail" ? <Mail size={17} /> : <User size={17} />}</span>
        <input id={name} name={name} type={type} required minLength={minLength}
          className="input auth-input" placeholder={placeholder} autoComplete={autoComplete} />
      </div>
    </div>
  );
}
