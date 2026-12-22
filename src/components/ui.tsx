"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Item, Settings } from "@/lib/types";
import { useSession } from "@/lib/auth-client";
import { projectCopy } from "@/lib/project-copy";

/** Ahsan's photo as the site logo — premium emerald/gold gradient ring. */
export function LogoImage({ size = 44, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`logo-photo ${className}`} style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg?v=4" alt="Ahsan Labib Ramin" width={size} height={size} />
    </span>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);
  return (
    <button
      aria-label="Toggle dark mode"
      className="shrink-0 whitespace-nowrap rounded-full border border-emerald-600/30 dark:border-white/20 bg-white/60 dark:bg-white/5 px-2.5 py-1.5 text-xs font-bold shadow-sm transition hover:border-gold hover:shadow-glow 2xl:px-3.5 2xl:text-sm"
      onClick={() => {
        const next = !dark; setDark(next);
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
      }}
    >{dark ? "☀️ Light" : "🌙 Dark"}</button>
  );
}

/** Hash links use a plain anchor so they always navigate home from any route
 *  (Next Link hash navigation can stall from other pages); CSS smooth-scroll
 *  still applies when already on the homepage. */
function NavAnchor({ label, href, onClick }: { label: string; href: string; onClick?: () => void }) {
  if (href.includes("#")) return <a href={href} onClick={onClick} className="nav-link">{label}</a>;
  return <Link href={href} onClick={onClick} className="nav-link">{label}</Link>;
}

export function Navbar({ settings }: { settings: Settings }) {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();
  const links = [["Home", "/"], ["About", "/#about"], ["Skills", "/#skills"], ["Education", "/#education"], ["Experience", "/#experience"], ["Projects", "/projects"], ["Resume", "/resume"], ["Contact", "/#contact"]];
  return (
    <header className="sticky top-3 z-40 px-3 md:px-6">
      <nav className="glass nav-shell mx-auto flex w-full max-w-7xl items-center justify-between gap-2 rounded-full py-2 pl-3 pr-3">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-base font-extrabold whitespace-nowrap 2xl:text-lg"><LogoImage size={40} /><span>{settings.name.split(" ")[0]}<span className="gold-text">.dev</span></span>
          {settings.availabilityEnabled !== "no" && <span title={settings.availability} className="pulse-dot h-2.5 w-2.5 rounded-full bg-emerald-400" />}</Link>
        <div className="hidden min-w-0 items-center gap-0.5 xl:flex 2xl:gap-2">
          {links.map(([label, href]) => <NavAnchor key={href} label={label} href={href} />)}
          <ThemeToggle />
          {session?.user ? (
            <Link href="/dashboard" className="btn-primary shrink-0 whitespace-nowrap !px-4 !py-2 text-sm">Dashboard</Link>
          ) : (
            <>
              <Link href="/login" className="btn-ghost shrink-0 whitespace-nowrap !px-3 !py-2 text-sm">Login</Link>
              <Link href="/register" className="btn-primary shrink-0 whitespace-nowrap !px-3 !py-2 text-sm">Register</Link>
            </>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button aria-label="Menu" className="rounded-lg border px-3 py-1.5" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </nav>
      {open && (
        <div className="glass mx-auto mt-2 flex max-w-7xl flex-col gap-2 rounded-3xl p-3 xl:hidden">
          {links.map(([label, href]) => <NavAnchor key={href} label={label} href={href} onClick={() => setOpen(false)} />)}
          {session?.user ? (
            <Link href="/dashboard" onClick={() => setOpen(false)} className="btn-primary text-center !py-2">Dashboard</Link>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <Link href="/login" onClick={() => setOpen(false)} className="btn-ghost text-center !py-2">Login</Link>
              <Link href="/register" onClick={() => setOpen(false)} className="btn-primary text-center !py-2">Register</Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="premium-bg footer-luxe mt-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
        <div>
          <p className="flex items-center gap-3 text-2xl font-extrabold"><LogoImage size={52} /><span className="gold-text">{settings.name}</span></p>
          <p className="mt-2 text-white/80">{settings.headline} — {settings.location}</p>
          <p className="mt-2 leading-relaxed text-white/75">Building premium, responsive, full-stack web applications with Next.js, Node.js and MongoDB.</p>
          <p className="mt-2 text-emerald-300">{settings.availability}</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-bold text-gold">About</p>
          <a href="/#about" className="footer-link">About Me</a><Link href="/blog" className="footer-link">Blog</Link>
          <Link href="/projects" className="footer-link">Work</Link><Link href="/resume" className="footer-link">Resume / CV</Link><a href="/#services" className="footer-link">Services</a>
          <p className="mt-3 font-bold text-gold">Resources</p>
          <Link href="/contact" className="footer-link">Contact</Link><Link href="/dashboard" className="footer-link">Dashboard</Link>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-bold text-gold">Connect</p>
          <a className="footer-link" href={`mailto:${settings.email}`}>{settings.email}</a>
          <a href={`https://wa.me/88${settings.phone}`} target="_blank" rel="noreferrer" className="footer-link">WhatsApp: {settings.phone}</a>
          <a href={settings.github} target="_blank" rel="noreferrer" className="footer-link">GitHub ↗</a>
          <a href={settings.linkedin} target="_blank" rel="noreferrer" className="footer-link">LinkedIn ↗</a>
          <a href={settings.facebook} target="_blank" rel="noreferrer" className="footer-link">Facebook ↗</a>
          <a href={settings.instagram} target="_blank" rel="noreferrer" className="footer-link">Instagram ↗</a>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-bold text-gold">Status</p>
          <p className="text-emerald-300">● {settings.availability}</p>
          <p className="text-white/80">{settings.location}</p>
          <Link href="/login" className="footer-link">Login</Link>
          <Link href="/register" className="footer-link">Register</Link>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-sm text-white/70">© {new Date().getFullYear()} {settings.name}. Crafted with Next.js, TypeScript & MongoDB.</p>
    </footer>
  );
}

export function ProjectCard({ project }: { project: Item }) {
  const tech = String(project.tech || "").split(",").map((t) => t.trim()).filter(Boolean);
  const copy = projectCopy(project);
  return (
    <article className="card flex flex-col overflow-hidden">
      <div className="project-media">
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img loading="lazy" decoding="async" src={String(project.image)} alt={String(project.title)} className="h-52 w-full object-cover" />
      ) : (
        <div className="premium-bg flex h-52 items-center justify-center px-6 text-center text-3xl font-extrabold text-white"><span className="gold-text">{String(project.title)}</span></div>
      )}
      <span className="chip absolute left-4 top-4 z-[1] !bg-[#04101f]/70 !text-emerald-300 backdrop-blur">{copy.kind} · {String(project.category || "Project")}</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-[1.35rem] font-extrabold leading-snug">{String(project.title)}</h3>
        <p className="leading-relaxed text-slate-600 dark:text-slate-300">{copy.description}</p>
        {copy.features.length ? (
          <ul className="flex-1 space-y-1.5 text-sm">
            {copy.features.map((f) => (
              <li key={f} className="flex gap-2"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-gold text-[11px] font-extrabold text-white">✓</span>{f}</li>
            ))}
          </ul>
        ) : <span className="flex-1" />}
        <div className="flex flex-wrap gap-1.5">{tech.slice(0, 5).map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="flex flex-wrap gap-2 pt-2">
          <Link href={`/projects/${project.id}`} className="btn-primary !px-4 !py-2 text-sm">View More / Details</Link>
          {project.liveUrl ? <a href={String(project.liveUrl)} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2 text-sm">Live Site ↗</a> : null}
          {project.githubUrl ? <a href={String(project.githubUrl)} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2 text-sm">Code ↗</a> : null}
        </div>
      </div>
    </article>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="card grid gap-4 p-6 md:p-8"
      onSubmit={async (e) => {
        e.preventDefault(); setBusy(true); setStatus("");
        const form = new FormData(e.currentTarget);
        const res = await fetch("/api/messages", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(form.entries())),
        });
        const json = await res.json().catch(() => null);
        setBusy(false);
        if (json?.success) { setStatus("✅ Message sent successfully. I will reply soon!"); e.currentTarget.reset(); }
        else setStatus(`❌ ${json?.message || "Something went wrong. Please try again."}`);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div><label className="label">Your Name *</label><input name="name" required className="input" placeholder="Full name" /></div>
        <div><label className="label">Your Email *</label><input name="email" type="email" required className="input" placeholder="you@example.com" /></div>
      </div>
      <div><label className="label">Subject</label><input name="subject" className="input" placeholder="Project enquiry" /></div>
      <div><label className="label">Message *</label><textarea name="body" required rows={5} className="input" placeholder="Tell me about your project..." /></div>
      <button disabled={busy} className="btn-primary">{busy ? "Sending..." : "Send Message"}</button>
      {status && <p className="font-medium">{status}</p>}
    </form>
  );
}

export function ProjectExplorer({ projects }: { projects: Item[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => String(p.category || "Project"))))];
  const filtered = projects.filter((p) => {
    const hay = `${p.title} ${p.description} ${p.tech} ${p.category}`.toLowerCase();
    return (category === "All" || p.category === category) && hay.includes(query.toLowerCase());
  });
  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 md:flex-row">
        <input className="input md:max-w-sm" placeholder="Search projects or tech..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-all hover:-translate-y-0.5 ${category === c ? "bg-gradient-to-r from-emerald-600 via-emerald-500 to-gold text-white shadow-glow" : "border border-emerald-600/30 dark:border-white/20 bg-white/50 dark:bg-white/5 hover:border-gold"}`}>{c}</button>
          ))}
        </div>
      </div>
      {filtered.length === 0
        ? <p className="card p-8 text-center">No projects match your search yet.</p>
        : <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map((p) => <ProjectCard key={p.id} project={p} />)}</div>}
    </div>
  );
}
