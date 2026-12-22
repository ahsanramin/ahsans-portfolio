import Link from "next/link";
import { getCollection, getSettings } from "@/lib/api";
import { ContactForm } from "@/components/ui";
import { Counter, PortfolioAssistant, Reveal, RoleRotator, ScrollChrome } from "@/components/widgets";
import type { Item } from "@/lib/types";
import { projectCopy } from "@/lib/project-copy";
import { Blocks, ShieldCheck, Database, Palette, Rocket, Wrench, Zap, Server, Search, Landmark, Code2, Sparkles, MapPin, CircleCheck, GraduationCap, Trophy, Mail, Phone, MessageCircle, Download, ArrowRight, ArrowUpRight, Check, Target, Gauge, Compass, LayoutDashboard, Globe, Layers, ShoppingCart, CalendarCheck, LayoutGrid } from "lucide-react";
import type { LucideIcon } from "lucide-react";
const PremiumIcon = ({ icon: Icon, size = 30 }: { icon: LucideIcon; size?: number }) => (
  <span className="premium-icon"><Icon size={size} strokeWidth={1.8} aria-hidden="true" /></span>
);
const BrandIcon = ({ d }: { d: string }) => (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>);
const brandPaths = {
  github: "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 1.28.41.36.78 1.06.78 2.15v3.18c0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
  linkedin: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z",
  facebook: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.32l-.53 3.49h-2.8V24C19.62 23.1 24 18.1 24 12.07Z",
  instagram: "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.73 1.69 4.88 4.88.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.18-1.63 4.73-4.88 4.88-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.73-1.7-4.88-4.88C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.86 2.38 7.11 2.23 8.38 2.17 8.76 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84Zm0 10.15A4 4 0 1 1 16 12a4 4 0 0 1-4 3.99Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z",
};
const serviceIcons = [Globe, LayoutDashboard, ShoppingCart, CalendarCheck, Server, Palette, Wrench, Blocks, Layers, Rocket];

export const revalidate = 60;

const bullets = (v: unknown) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);
const TECH_LOGOS: Record<string,string> = {
  html:"/tech/html5.svg", html5:"/tech/html5.svg", css:"/tech/css3.svg", css3:"/tech/css3.svg",
  javascript:"/tech/javascript.svg", typescript:"/tech/typescript.svg",
  "react.js":"/tech/react.svg", react:"/tech/react.svg", "next.js":"/tech/nextjs.svg", nextjs:"/tech/nextjs.svg",
  "tailwind css":"/tech/tailwind.svg", tailwind:"/tech/tailwind.svg", "node.js":"/tech/nodejs.svg", nodejs:"/tech/nodejs.svg",
  "express.js":"/tech/express.svg", express:"/tech/express.svg", mongodb:"/tech/mongodb.svg",
  "rest apis":"/tech/rest-api.svg", "authentication & roles":"/tech/auth.svg",
  "git & github":"/tech/git.svg", github:"/tech/git.svg", "vercel deployment":"/tech/vercel.svg", vercel:"/tech/vercel.svg",
};
const techLogo = (skill: Item) => String(skill.logo || TECH_LOGOS[String(skill.name||"").trim().toLowerCase()] || "");
const TECH_ORDER = ["HTML","CSS","JavaScript","TypeScript","React.js","Next.js","Tailwind CSS","Node.js","Express.js","MongoDB","REST APIs","Authentication & Roles","Git & GitHub","Vercel Deployment"];

/** MH Shanto-style section label: small kicker above a big two-tone title. */
function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="index-pill">{children}</p>;
}
function Title({ pre, gold }: { pre: string; gold: string }) {
  return <h2 className="section-title mt-3">{pre} <span className="gold-text">{gold}</span></h2>;
}
function Sub({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">{children}</p>;
}

const capabilities: [LucideIcon, string, string][] = [
  [Blocks, "Interactive Next.js Systems", "Server-rendered full-stack websites and web apps with React, Next.js and TypeScript — fast first paint, clean component architecture."],
  [ShieldCheck, "Secure APIs & Session Control", "REST APIs with Express, email + Google sign-in, and role-based access for admin, editor and member dashboards."],
  [Database, "Database Modeling", "MongoDB collections designed around real workflows — content, users, messages and settings that stay easy to manage."],
  [Palette, "Premium Responsive UI", "Red premium design in light mode, green in dark mode with glass, glow and motion — readable in dark and light, phone to desktop."],
  [Rocket, "Deployment & Performance", "Vercel deployment for client and server, image upload, caching and performance tuning for real visitors."],
  [Wrench, "Bug Fixing & Features", "React / Next.js bug diagnosis, responsive fixes and new features added to existing projects without breaking them."],
];
const engine: [LucideIcon, string, string][] = [
  [Zap, "Scalable APIs", "Express routes split by resource — content, auth, upload, messages — with validation and clear error responses."],
  [ShieldCheck, "Secure Auth", "Better Auth sessions, Google + email/password sign-in, and server-side role checks on every protected action."],
  [Database, "Data Modeling", "MongoDB documents shaped for the dashboard first, so adding, editing and deleting content stays simple."],
  [Gauge, "Performance", "Server-rendered pages, optimized images and no heavy animation blocking the first screen."],
];
const faqs = [
  ["What can you build for me?", "Premium websites, school/coaching and business sites, e-commerce and booking systems, dashboards with role-based access, REST APIs, redesigns and bug fixing — with Next.js, React, Node.js, Express.js and MongoDB."],
  ["How do we start a project?", "Send a message with your idea. We agree the scope, pages, features, timeline and price in writing before development starts."],
  ["Will I be able to update content myself?", "Yes. Projects can include an admin dashboard where you add, edit and delete content and upload images without touching code."],
  ["Is the website responsive and fast?", "Yes — mobile-first responsive layouts, dark/light mode, and performance checks before launch."],
  ["Do you provide support after launch?", "Yes, basic maintenance, small fixes and feature additions can be arranged after delivery."],
];
const fallbackProcess = [
  { id: "1", step: "01", title: "Discovery", description: "Understand the goal, users and must-have features, then define the roadmap.", deliverables: "Scope,Timeline,Price" },
  { id: "2", step: "02", title: "Design", description: "Premium layout, colours and user flow agreed before code.", deliverables: "UI direction,Pages,Content plan" },
  { id: "3", step: "03", title: "Development", description: "Frontend, backend, database and dashboard built together.", deliverables: "Working features,Admin panel,Testing" },
  { id: "4", step: "04", title: "Launch", description: "Testing, deployment and live verification, then handover with guidance.", deliverables: "Live website,Checks,Support" },
] as Item[];

function FeaturedProject({ project, flip, index }: { project: Item; flip: boolean; index: number }) {
  const tech = bullets(project.tech);
  const copy = projectCopy(project);
  return (
    <article className="card grid overflow-hidden lg:grid-cols-2">
      <div className={`project-media min-h-72 ${flip ? "lg:order-2" : ""}`}>
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img loading="lazy" decoding="async" src={String(project.image)} alt={String(project.title)} className="h-full min-h-72 w-full object-cover" />
        ) : (
          <div className="premium-bg flex h-full min-h-72 items-center justify-center px-8 text-center text-4xl font-extrabold text-white"><span className="gold-text">{String(project.title)}</span></div>
        )}
        <span className="chip absolute left-4 top-4 z-[1] !bg-[#04101f]/75 !text-emerald-300 backdrop-blur">{copy.kind} · {String(project.category || "Featured")}</span>
      </div>
      <div className="flex flex-col gap-4 p-7 md:p-10">
        <p className="case-kicker"><span>{String(index+1).padStart(2,"0")}</span> Featured Case Study</p>
        <h3 className="text-3xl font-extrabold leading-tight">{String(project.title)}</h3>
        <p className="leading-relaxed text-slate-600 dark:text-slate-300">{copy.description}</p>
        {project.problem ? <p className="text-sm leading-relaxed"><b className="text-emerald2">Problem:</b> {String(project.problem)}</p> : null}
        {copy.features.length ? (
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {copy.features.map((f) => (
              <li key={f} className="flex gap-2"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-gold text-[11px] font-extrabold text-white"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>{f}</li>
            ))}
          </ul>
        ) : null}
        {project.outcome ? <p className="text-sm leading-relaxed"><b className="text-emerald2">Outcome:</b> {String(project.outcome)}</p> : null}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">{tech.slice(0, 6).map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/projects/${project.id}`} className="btn-primary !px-5 !py-2.5 text-sm">View More / Details →</Link>
          {project.liveUrl ? <a href={String(project.liveUrl)} target="_blank" rel="noreferrer" className="btn-ghost !px-5 !py-2.5 text-sm">Live Site ↗</a> : null}
          {project.githubUrl ? <a href={String(project.githubUrl)} target="_blank" rel="noreferrer" className="btn-ghost !px-5 !py-2.5 text-sm">GitHub ↗</a> : null}
        </div>
      </div>
    </article>
  );
}

function CompactProject({ project }: { project: Item }) {
  const copy = projectCopy(project);
  return (
    <article className="card flex flex-col overflow-hidden">
      <div className="project-media">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img loading="lazy" decoding="async" src={String(project.image)} alt={String(project.title)} className="h-40 w-full object-cover" />
        ) : (
          <div className="premium-bg flex h-40 items-center justify-center px-6 text-center text-2xl font-extrabold text-white"><span className="gold-text">{String(project.title)}</span></div>
        )}
        <span className="chip absolute left-3 top-3 z-[1] !bg-[#04101f]/75 !text-emerald-300 backdrop-blur">{copy.kind} · {String(project.category || "Project")}</span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <h3 className="text-lg font-extrabold leading-snug">{String(project.title)}</h3>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{copy.description}</p>
        <ul className="flex-1 space-y-1.5 text-sm">
          {copy.features.map((f) => (
            <li key={f} className="flex gap-2"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-gold text-[11px] font-extrabold text-white"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>{f}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5">{bullets(project.tech).slice(0, 5).map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="flex flex-wrap gap-2 pt-1">
          <Link href={`/projects/${project.id}`} className="btn-primary !px-4 !py-2 text-sm">View More / Details</Link>
          {project.liveUrl ? <a href={String(project.liveUrl)} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2 text-sm">Live ↗</a> : null}
          {project.githubUrl ? <a href={String(project.githubUrl)} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2 text-sm">Code ↗</a> : null}
        </div>
      </div>
    </article>
  );
}

export default async function HomePage() {
  const [s, projects, skills, services, testimonials, posts, experience, process] = await Promise.all([
    getSettings(), getCollection("projects"), getCollection("skills"), getCollection("services"),
    getCollection("testimonials"), getCollection("posts"), getCollection("experience"), getCollection("process"),
  ]);
  const byOrder = [...projects].sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
  const selectedFeatured = byOrder.filter((p) => ["yes", "true", "1"].includes(String(p.featured ?? "").toLowerCase()) || String(p.tier ?? "").toLowerCase() === "featured");
  const featuredList = (selectedFeatured.length ? [...selectedFeatured, ...byOrder.filter((p) => !selectedFeatured.includes(p))] : byOrder).slice(0, 5);
  const skillGroups = Array.from(new Set(skills.map((x) => String(x.category || "Skills"))));
  const techSkills = [...skills].sort((a,b)=>{const ai=TECH_ORDER.indexOf(String(a.name));const bi=TECH_ORDER.indexOf(String(b.name));return (ai<0?99:ai)-(bi<0?99:bi);});
  const firstName = s.name.split(" ")[0].toUpperCase();
  const steps = process.length ? [...process].sort((a, b) => String(a.step).localeCompare(String(b.step))) : fallbackProcess;
  // Truthful stats only — counts from real dashboard data, no invented metrics.
  const stats: [string, number, string, string][] = [
    ["🚀", projects.length, "+", "Real Projects Built"],
    ["🧰", skills.length, "+", "Technologies & Tools"],
    ["🛠️", services.length, "", "Services Offered"],
    ["🔐", 3, "", "Dashboard Roles"],
    ["🏆", 13, "", "Programming Hero Batch"],
    ["🎓", 9, "", "Class — Netrokona Collectorate"],
    ["🧱", 2, "", "Apps per System (Client + Server)"],
    ["🧭", steps.length, "", "Step Delivery Process"],
  ];

  return (
    <div>
      <ScrollChrome />
      {/* ===== HERO — same design as Easin Arafat: burgundy, rose, mono, circular portrait ===== */}
      <section id="home" className="arafat-hero">
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 md:px-8 lg:pt-24">
          <div className="grid items-center gap-14 lg:grid-cols-[55%_45%]">
            <div>
              <p className="arafat-eyebrow rise">Full-Stack Web Developer</p>
              <p className="arafat-hello rise rise-1 mt-6">Hello I&apos;m</p>
              <h1 className="arafat-name rise rise-1 mt-2">Ahsan Labib<br />Ramin</h1>
              <p className="rise rise-2 mt-7 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
                I build modern, responsive and scalable web applications with Next.js, React, TypeScript,
                Node.js, Express.js and MongoDB — premium interfaces, REST APIs, authentication and
                role-based dashboards, deployed live for real users. My live work includes the Netrokona
                Collectorate School website with online admission and an admin dashboard. I am a Class 9 student at Netrokona Collectorate School. Programming Hero Batch 13 — Certificate of Completion with Excellence.
              </p>
              <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-6">
                <a href="/Ahsan-Labib-Ramin-Resume.pdf" download className="arafat-cv">Download Resume <Download size={17} aria-hidden="true" /></a><Link href="/resume" className="arafat-cv">View Resume</Link>
                <div className="flex items-center gap-3">
                  <a className="arafat-social" href={s.github} target="_blank" rel="noreferrer" aria-label="GitHub"><BrandIcon d={brandPaths.github} /></a>
                  <a className="arafat-social" href={s.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BrandIcon d={brandPaths.linkedin} /></a>
                  <a className="arafat-social" href={s.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><BrandIcon d={brandPaths.facebook} /></a>
                  <a className="arafat-social" href={s.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><BrandIcon d={brandPaths.instagram} /></a>
                </div>
              </div>
            </div>
            <div className="rise rise-2">
              <div className="arafat-photo">
                <svg className="arafat-orbit" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                  <circle cx="50" cy="50" r="48.5" stroke="#f43f5e" strokeWidth="0.7" strokeDasharray="7 5" strokeLinecap="round" opacity="0.85" />
                </svg>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/banner.webp?v=4" alt={s.name} fetchPriority="high" decoding="async" width={840} height={840} />
              </div>
            </div>
          </div>
          <div className="rise rise-4 mt-16 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {([
              [projects.length, "+", "Projects Completed"],
              [skills.length, "+", "Technologies & Tools"],
              [services.length, "", "Services Offered"],
              [2, "", "Live School Websites"],
            ] as [number, string, string][]).map(([n, suffix, label], i) => (
              <div key={label}>
                <span className="arafat-stat-icon">{(() => { const StatIcon = [Rocket, Layers, LayoutDashboard, Globe][i % 4]; return <StatIcon size={24} strokeWidth={1.8} aria-hidden="true" />; })()}</span>
                <p className="arafat-stat-num"><Counter value={n} suffix={suffix} /></p>
                <p className="arafat-stat-label">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== THE BUILDER / ABOUT ME ===== */}
      <section id="about" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 md:px-8">
        <Kicker>The Builder</Kicker>
        <Title pre="About" gold="Me" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
          <div className="card p-7 md:p-10">
            <p className="text-lg leading-relaxed">{s.about}</p>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              I engineer complete systems end to end: premium responsive frontend, optimized REST APIs with
              Node.js and Express, secure authentication with roles, MongoDB data modeling, admin dashboards
              and Vercel deployment — so a client receives one working product, not disconnected pieces.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
              My school website runs live for real guardians, teachers and students, and every project here
              is built the same way: clear hierarchy, readable design in dark and light, and code structured
              to stay maintainable as it grows.
            </p>
            <h3 className="mt-6 text-xl font-extrabold">My Programming Journey</h3>
            <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">I started with HTML, CSS and JavaScript, then completed Programming Hero&apos;s Complete Web Development Course (Batch 13) with a Certificate of Completion with Excellence. Step by step I moved from small frontend projects to complete full-stack systems — React and Next.js on the client, Node.js and Express APIs, MongoDB data, authentication, role-based dashboards and live deployment. Building the website for my own school taught me the most: real users, real content and real responsibility.</p>
            <h3 className="mt-5 text-xl font-extrabold">Work I Enjoy &amp; Beyond Programming</h3>
            <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">I enjoy turning an idea into a premium, fast and useful product — especially dashboards, booking and admission systems, and interfaces that feel polished on every screen. Outside programming, I love learning new technologies, exploring how good products are designed, helping my school community with technology, and explaining what I learn to other beginners. That curiosity keeps me building, improving and sharing.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-emerald-600/25 bg-emerald-500/10 p-5 dark:border-white/15">
                <PremiumIcon icon={ShieldCheck} size={26} />
                <h3 className="mt-2 text-lg font-extrabold">REST APIs &amp; Auth</h3>
                <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">Google + email sign-in, sessions &amp; role security</p>
              </div>
              <div className="rounded-3xl border border-emerald-600/25 bg-emerald-500/10 p-5 dark:border-white/15">
                <PremiumIcon icon={Rocket} size={26} />
                <h3 className="mt-2 text-lg font-extrabold">Cloud &amp; Deployment</h3>
                <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">Vercel client + server, optimized live releases</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Full-Stack Development", "Next.js", "UI/UX Design", "Performance Optimisation", "Programming Hero Batch 13 — Excellence"].map((b) => <span key={b} className="chip">{b}</span>)}
            </div>
          </div>
          <div className="grid content-start gap-6">
            <figure className="about-photo card overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async" src="/banner.webp?v=4" alt={s.name} width={840} height={840} className="h-auto w-full object-cover" />
              <figcaption className="flex items-center justify-between gap-3 p-5">
                <span><b className="block text-lg">{s.name}</b><span className="text-sm text-slate-600 dark:text-slate-300">Full-Stack Web Developer · {s.location}</span></span>
                <PremiumIcon icon={Sparkles} size={22} />
              </figcaption>
            </figure>
            <div className="card p-6">
              <PremiumIcon icon={MapPin} size={26} /><h3 className="mt-2 text-lg font-extrabold">Location</h3>
              <p className="mt-1 font-semibold">{s.location}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Working remotely with clients everywhere.</p>
            </div>
            <div className="card p-6">
              <PremiumIcon icon={CircleCheck} size={26} /><h3 className="mt-2 text-lg font-extrabold">Available</h3>
              <p className="mt-1 font-semibold text-emerald2">{s.availability}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Websites, dashboards, booking systems and APIs.</p>
            </div>
            <div className="card p-6">
              <PremiumIcon icon={GraduationCap} size={26} /><h3 className="mt-2 text-lg font-extrabold">Certification</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-300">Class 9 student at Netrokona Collectorate School. Programming Hero Complete Web Development Course, Batch 13 — Certificate of Completion with Excellence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CAPABILITIES FRAMEWORK ===== */}
      <section className="band mx-auto my-6 w-[calc(100%-1.5rem)] max-w-7xl rounded-[2.5rem] px-4 py-14 md:px-8">
        <Kicker>Capabilities Framework</Kicker>
        <Title pre="What I Can Build For Your" gold="Team" />
        <Sub>End-to-end full-stack systems focused on security, speed and real-world impact — from first screen to admin dashboard.</Sub>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(([icon, title, desc]) => (
            <div key={title} className="card group p-7">
              <PremiumIcon icon={icon} size={30} />
              <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{desc}</p>
              <Link href="#services" className="mt-4 inline-block font-bold text-emerald2">Explore More →</Link>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SERVER-SIDE MASTERY / ENGINE ROOM ===== */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <Kicker>Server-Side Mastery</Kicker>
        <Title pre="Building the Engine" gold="Room" />
        <Sub>I don&apos;t just build websites; I engineer the backend behind them — database architecture, secure authentication and APIs that stay fast under real use.</Sub>
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2">
          <div className="grid gap-6 sm:grid-cols-2">
            {engine.map(([icon, title, desc]) => (
              <div key={title} className="card p-6">
                <PremiumIcon icon={icon} size={26} />
                <h3 className="mt-3 text-lg font-extrabold"><span className="gold-text">{title}</span></h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{desc}</p>
              </div>
            ))}
          </div>
          <div className="code-window" aria-hidden="true">
            <div className="code-head"><span className="code-dot bg-red-400" /><span className="code-dot bg-amber-400" /><span className="code-dot bg-emerald-400" /><span className="ml-2 font-mono text-xs text-white/70">server / routes.ts</span></div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-6 text-emerald-100">{`// Role-guarded content API
router.post("/projects",
  requireRole("admin", "editor"),
  validate(projectSchema),
  async (req, res) => {
    const project = await db
      .collection("projects")
      .insertOne(req.body);
    res.status(201).json({
      success: true, data: project,
    });
  });`}</pre>
            <p className="border-t border-white/10 px-6 py-4 text-sm text-white/75">Every dashboard action is checked on the server — admin, editor and member each see only what their role allows.</p>
          </div>
        </div>
      </section>

      {/* ===== METHODOLOGY ===== */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <Kicker>Methodology</Kicker>
        <Title pre="How I Bring Ideas to" gold="Life" />
        <Sub>A structured approach so every project is delivered with precision — agreed scope first, verified live at the end.</Sub>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.id} className="card p-7">
              {(() => { const StepIcon = [Search, Landmark, Code2, Sparkles][i % 4]; return <PremiumIcon icon={StepIcon} size={26} />; })()}
              <p className="gold-text mt-2 font-mono text-5xl font-extrabold">{String(step.step || String(i + 1).padStart(2, "0"))}</p>
              <h3 className="mt-3 text-xl font-extrabold">{String(step.title)}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(step.description)}</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {bullets(step.deliverables).map((d) => <li key={d} className="flex gap-2"><span className="text-emerald2"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>{d}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TECHNICAL EXPERTISE / TECH STACK ===== */}
      <section id="skills" className="tech-stack-section scroll-mt-28 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-8">
          <Kicker>Technical Expertise</Kicker>
          <h2 className="section-title mt-3">My Tech <span className="gold-text">Stack</span></h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">Tools and technologies I use to build modern, scalable applications.</p>
        </div>
        <div className="tech-marquee mt-10" aria-label="My tech stack">
          <div className="tech-marquee-track">
            {[0,1].map((copy) => (
              <div key={copy} className="tech-marquee-group" aria-hidden={copy===1}>
                {techSkills.map((skill) => {
                  const logo = techLogo(skill);
                  return (
                    <article key={`${copy}-${skill.id}`} className="tech-logo-card">
                      <span className="tech-logo-plate">
                        {logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img loading="lazy" decoding="async" src={logo} alt={`${String(skill.name)} logo`} width={96} height={96} />
                        ) : <LayoutGrid size={54} aria-hidden="true" />}
                      </span>
                      <h3>{String(skill.name)}</h3>
                      <p>{String(skill.category || "Technology")}</p>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STRUCTURED CAPABILITIES / TECHNICAL SKILLS ===== */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <Kicker>Structured Capabilities</Kicker>
        <Title pre="Technical Skills &" gold="Specialties" />
        <Sub>Organized into specialties — premium frontend, secure backend, data and delivery.</Sub>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group} className="card p-7">
              <h3 className="text-xl font-extrabold"><span className="gold-text">{group}</span></h3>
              <ul className="tech-index mt-4">
                {skills.filter((x) => x.category === group).map((skill, i) => (
                  <li key={skill.id}><span>{String(skill.name)}</span><span className="text-gold">{String(i + 1).padStart(2, "0")}</span></li>
                ))}
              </ul>
              {skills.filter((x) => x.category === group && x.description).slice(0, 2).map((skill) => (
                <p key={skill.id} className="mt-3 text-sm text-slate-600 dark:text-slate-300"><b>{String(skill.name)}:</b> {String(skill.description)}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ===== SERVICES (numbered) ===== */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 md:px-8">
        <Kicker>Services</Kicker>
        <Title pre="Services I" gold="Provide" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((svc, i) => (
            <div key={svc.id} className="card flex flex-col p-6">
              <div className="flex items-start justify-between">
                <PremiumIcon icon={serviceIcons[i % serviceIcons.length]} size={30} />
                <span className="gold-text font-mono text-3xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold">{String(svc.title)}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(svc.description)}</p>
              <ul className="mt-3 flex-1 space-y-1.5 text-sm">
                {bullets(svc.deliverables).map((d) => <li key={d} className="flex gap-2"><span className="text-emerald2"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>{d}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SELECTED WORKS / PORTFOLIO ===== */}
      <section id="projects" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 md:px-8">
        <Kicker>Selected Works</Kicker>
        <Title pre="My" gold="Portfolio" />
        <Sub>Real projects built with Next.js, React, Node.js, Express.js and MongoDB — live systems with dashboards, booking flows and APIs.</Sub>
        <h3 className="mt-10 font-mono text-sm font-bold uppercase tracking-[0.25em] text-emerald2">Featured Projects</h3>
        <div className="mt-5 grid gap-8">
          {featuredList.map((p, i) => <Reveal key={p.id} delay={Math.min(i,2)*70}><FeaturedProject project={p} flip={i % 2 === 1} index={i} /></Reveal>)}
        </div>
        <div className="mt-12 text-center">
          <Link href="/projects" className="btn-primary">View All {projects.length} Projects <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      {/* ===== TECHNICAL DEPTH / BEHIND THE SCENES ===== */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <Kicker>Technical Depth</Kicker>
        <Title pre="Behind the" gold="Scenes" />
        <Sub>A glimpse into the clean, structured code behind the dashboards — auth, roles and content APIs.</Sub>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="code-window" aria-hidden="true">
            <div className="code-head"><span className="code-dot bg-red-400" /><span className="code-dot bg-amber-400" /><span className="code-dot bg-emerald-400" /><span className="ml-2 font-mono text-xs text-white/70">auth / roles.ts</span></div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-6 text-emerald-100">{`// One account, three clear roles
const roleFor = (email: string) =>
  email === ADMIN_EMAIL ? "admin" : "member";

export function requireRole(...roles) {
  return async (req, res, next) => {
    const session = await auth.api
      .getSession({ headers: req.headers });
    if (!session) return res.status(401)
      .json({ success: false });
    if (!roles.includes(session.user.role))
      return res.status(403)
        .json({ success: false });
    next();
  };
}`}</pre>
          </div>
          <div className="grid content-start gap-6">
            {([
              [ShieldCheck, "Authentication first", "Google and email/password sign-in with first-party session cookies, so login works smoothly on the live domain."],
              [LayoutDashboard, "Dashboard-managed content", "Projects, skills, services, blog and messages are edited from the dashboard — this page reads them live from the API."],
              [Palette, "Image upload pipeline", "Admins upload project images from the dashboard; the server validates type and size before storing them."],
            ] as [LucideIcon, string, string][]).map(([icon, title, desc]) => (
              <div key={title} className="card p-6">
                <div className="flex items-center gap-3"><PremiumIcon icon={icon} size={22} /><h3 className="text-lg font-extrabold"><span className="gold-text">{title}</span></h3></div>
                <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ACADEMIC EXCELLENCE ===== */}
      <section id="education" className="band mx-auto my-6 w-[calc(100%-1.5rem)] max-w-7xl scroll-mt-28 rounded-[2.5rem] px-4 py-14 md:px-8">
        <Kicker>Academic Excellence</Kicker>
        <Title pre="Consistency is" gold="Key" />
        <Sub>Dedication and performance during specialized training at Programming Hero — verified by certificate, not invented scores.</Sub>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="card p-7 text-center">
            <div className="flex justify-center"><PremiumIcon icon={Trophy} size={34} /></div>
            <h3 className="mt-3 text-xl font-extrabold">Certificate of Completion with Excellence</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Programming Hero — Complete Web Development Course</p>
            <span className="chip mt-4"><Check size={14} aria-hidden="true" /> Verified Certificate</span>
          </div>
          <div className="card p-7 text-center">
            <p className="gold-text font-mono text-5xl font-extrabold">13</p>
            <h3 className="mt-3 text-xl font-extrabold">Batch 13</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js and MongoDB.</p>
            <span className="chip mt-4"><Check size={14} aria-hidden="true" /> Full-Stack Curriculum</span>
          </div>
          <div className="card p-7 text-center">
            <div className="flex justify-center"><PremiumIcon icon={GraduationCap} size={34} /></div>
            <h3 className="mt-3 text-xl font-extrabold">Netrokona Collectorate School Website</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Building and maintaining a live full-stack system for a real school.</p>
            <span className="chip mt-4"><Check size={14} aria-hidden="true" /> Live Production System</span>
          </div>
        </div>
      </section>

      {/* ===== EVOLUTION / JOURNEY ===== */}
      <section id="experience" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 md:px-8">
        <Kicker>Evolution</Kicker>
        <Title pre="Journey &" gold="Milestones" />
        <Sub>From first projects to full-stack codebases — a continuous journey of learning and building.</Sub>
        <div className="relative mt-10 grid gap-6 border-l-2 border-emerald2/30 pl-6 md:ml-4">
          {experience.map((e) => (
            <div key={e.id} className="card relative p-7">
              <span className="absolute -left-[33px] top-8 h-4 w-4 rounded-full border-2 border-white bg-gold dark:border-navy" />
              <span className="chip">{String(e.type || "Experience")}</span>
              <h3 className="mt-3 text-xl font-extrabold">{String(e.title)}</h3>
              <p className="font-semibold text-emerald2">{String(e.organization)} · {String(e.period)}</p>
              <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{String(e.description)}</p>
              {e.link ? <Link href={String(e.link)} className="mt-3 inline-block font-bold text-emerald2">{String(e.linkLabel || "View related project")} →</Link> : null}
            </div>
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS (real only) + BLOG ===== */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <Kicker>Testimonials</Kicker>
        <Title pre="Client" gold="Words" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.length === 0 && <div className="card p-8 text-center text-slate-600 dark:text-slate-300 sm:col-span-2 lg:col-span-3">Real client testimonials will appear here as projects are delivered. No fake reviews — ever.</div>}
          {testimonials.map((t) => (
            <figure key={t.id} className="card p-7">
              <p className="text-gold">{"★".repeat(Math.min(5, Number(t.rating) || 5))}</p>
              <blockquote className="mt-2 leading-relaxed">“{String(t.quote)}”</blockquote>
              <figcaption className="mt-4 font-bold">{String(t.name)}<span className="block text-sm font-medium text-slate-500">{String(t.role || "")}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
          <div><Kicker>Field Notes</Kicker><Title pre="Latest" gold="Articles" /></div>
          <Link href="/blog" className="btn-ghost !py-2">All Articles →</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <article key={post.id} className="card blog-card p-7">
              <p className="text-sm font-semibold text-emerald2">{String(post.date || "")}</p>
              <h3 className="mt-2 text-lg font-extrabold">{String(post.title)}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(post.excerpt)}</p>
              <Link href={`/blog/${post.slug || post.id}`} className="read-more mt-4 inline-block font-bold text-emerald2">Read article <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>


      {/* ===== WHY HIRE ME + ENGINEERING PRINCIPLES (Khalid + Rabbani ideas) ===== */}
      <section className="band mx-auto my-6 w-[calc(100%-1.5rem)] max-w-7xl rounded-[2.5rem] px-4 py-14 md:px-8">
        <Kicker>Why Work With Me</Kicker>
        <Title pre="Built Like a" gold="Product" />
        <Sub>Honest positioning, real proof: live systems, a working role-based dashboard on this very site, and scope agreed in writing before code.</Sub>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {([
            [Target,"Problem First","Every project starts from the user's problem and business goal — stack comes second, outcomes first."],
            [ShieldCheck,"Security by Default","Server-side role checks, protected routes and validated inputs on every dashboard and API I ship."],
            [Gauge,"Performance Budget","Server-rendered pages, optimized images and restrained motion — premium without the lag."],
            [Compass,"Clear Process","Discovery, design, development, launch — you always know what is done, next and delivered."],
          ] as [LucideIcon, string, string][]).map(([icon,title,desc],i)=>(
            <Reveal key={title} delay={i*90}><div className="card principle-card h-full p-6">
              <PremiumIcon icon={icon} size={26} />
              <h3 className="mt-3 text-lg font-extrabold">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{desc}</p>
            </div></Reveal>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Reveal><div className="card h-full p-7">
            <p className="font-mono text-xs font-bold tracking-[0.25em] text-emerald2">GITHUB PROOF</p>
            <h3 className="mt-2 text-xl font-extrabold">{projects.length} real projects, public code</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">School systems, booking platforms, dashboards and stores — browse the source and live links.</p>
            <a href={s.github} target="_blank" rel="noreferrer" className="btn-primary mt-5 !px-5 !py-2.5 text-sm">View GitHub ↗</a>
          </div></Reveal>
          <Reveal delay={90}><div className="card h-full p-7">
            <p className="font-mono text-xs font-bold tracking-[0.25em] text-emerald2">LIVE FLAGSHIP</p>
            <h3 className="mt-2 text-xl font-extrabold">Netrokona Collectorate School</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Admission information, notices, teachers, gallery and an admin dashboard — built for my own school.</p>
            <a href="https://netrokona-collectorate-school.vercel.app" target="_blank" rel="noreferrer" className="btn-ghost mt-5 !px-5 !py-2.5 text-sm">Open Live Site ↗</a>
          </div></Reveal>
          <Reveal delay={180}><div className="card h-full p-7">
            <p className="font-mono text-xs font-bold tracking-[0.25em] text-emerald2">FASTEST REPLY</p>
            <h3 className="mt-2 text-xl font-extrabold">WhatsApp or email</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Tell me your idea in two lines — I reply with honest scope, timeline and next steps.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={`https://wa.me/88${s.phone}`} target="_blank" rel="noreferrer" className="btn-primary !px-5 !py-2.5 text-sm">WhatsApp ↗</a>
              <a href={`mailto:${s.email}`} className="btn-ghost !px-5 !py-2.5 text-sm">Email ↗</a>
            </div>
          </div></Reveal>
        </div>
      </section>


      {/* ===== F.A.Q ===== */}
      <section className="mx-auto max-w-4xl px-4 py-12 md:px-8">
        <div className="text-center"><Kicker>F.A.Q</Kicker><Title pre="Common" gold="Questions" /></div>
        <div className="mt-8 grid gap-4">
          {faqs.map(([q, a]) => (
            <details key={q} className="card faq-item p-6">
              <summary className="cursor-pointer text-lg font-extrabold">{q}</summary>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ===== CONTACT ME / GET IN TOUCH ===== */}
      <section id="contact" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 md:px-8">
        <Kicker>Contact Me</Kicker>
        <Title pre="Get in" gold="Touch" />
        <Sub>Have a project in mind, a role to discuss, or an idea worth building? Talk to me — or write me your project below.</Sub>
        <div className="mt-8 grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <div className="card p-7 md:p-8">
            <h3 className="text-2xl font-extrabold">Talk to me</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">I&apos;m open to discussing new projects, creative ideas and opportunities to build premium web products.</p>
            {s.availabilityEnabled !== "no" && <p className="mt-2 font-semibold text-emerald2">● Available for new projects</p>}
            <div className="mt-5 grid gap-3">
              <a href={`mailto:${s.email}`} className="btn-ghost justify-start"><Mail size={18} aria-hidden="true" /> Email · {s.email}</a>
              <a href={`tel:+88${s.phone}`} className="btn-ghost justify-start"><Phone size={18} aria-hidden="true" /> Call · {s.phone}</a>
              <a href={`https://wa.me/88${s.phone}`} target="_blank" rel="noreferrer" className="btn-ghost justify-start"><MessageCircle size={18} aria-hidden="true" /> WhatsApp · {s.phone}</a>
              <p className="btn-ghost justify-start"><MapPin size={18} aria-hidden="true" /> Location · {s.location}</p>
            </div>
            <p className="mt-6 font-bold">Connect with me:</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={s.github} target="_blank" rel="noreferrer" className="social-pill !border-emerald-600/30 dark:!border-white/25">GitHub ↗</a>
              <a href={s.linkedin} target="_blank" rel="noreferrer" className="social-pill !border-emerald-600/30 dark:!border-white/25">LinkedIn ↗</a>
              <a href={s.facebook} target="_blank" rel="noreferrer" className="social-pill !border-emerald-600/30 dark:!border-white/25">Facebook ↗</a>
              <a href={s.instagram} target="_blank" rel="noreferrer" className="social-pill !border-emerald-600/30 dark:!border-white/25">Instagram ↗</a>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-2xl font-extrabold">Write me your <span className="gold-text">project</span></h3>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ===== PORTFOLIO ASSISTANT (rule-based, honest label) ===== */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="text-center">
          <Kicker>Portfolio Assistant</Kicker>
          <Title pre="Ask About My" gold="Work" />
          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">Ask anything about my skills, projects or services — answered instantly from real portfolio data.</p>
        </div>
        <div className="mt-8">
          <PortfolioAssistant data={{
            name: s.name, email: s.email, phone: s.phone, github: s.github, location: s.location,
            projects: byOrder.map((p) => String(p.title)),
            skills: skills.map((x) => String(x.name)),
            services: services.map((x) => String(x.title)),
          }} />
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="premium-bg mt-10 text-white">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center md:px-8">
          <p className="font-mono text-sm font-bold tracking-[0.3em] text-emerald-300">READY WHEN YOU ARE</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">Your vision, <span className="gold-text">built with care.</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">Let&apos;s collaborate to build something premium, fast and genuinely useful on the web.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="#contact" className="btn-primary">Start a Project →</Link>
            <Link href="/projects" className="btn-ghost !border-white/40 text-white">View My Work</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
