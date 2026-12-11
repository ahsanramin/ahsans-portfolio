import Link from "next/link";
import { getCollection, getSettings } from "@/lib/api";
import { ContactForm } from "@/components/ui";
import { Counter, PortfolioAssistant, Reveal, RoleRotator, ScrollChrome } from "@/components/widgets";
import type { Item } from "@/lib/types";
import { projectCopy } from "@/lib/project-copy";

export const revalidate = 60;

const bullets = (v: unknown) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);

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

const capabilities = [
  ["🧩", "Interactive Next.js Systems", "Server-rendered full-stack websites and web apps with React, Next.js and TypeScript — fast first paint, clean component architecture."],
  ["🔐", "Secure APIs & Session Control", "REST APIs with Express, email + Google sign-in, and role-based access for admin, editor and member dashboards."],
  ["🗄️", "Database Modeling", "MongoDB collections designed around real workflows — content, users, messages and settings that stay easy to manage."],
  ["🎨", "Premium Responsive UI", "Navy, emerald and gold premium design with glass, glow and motion — readable in dark and light, phone to desktop."],
  ["🚀", "Deployment & Performance", "Vercel deployment for client and server, image upload, caching and performance tuning for real visitors."],
  ["🛠️", "Bug Fixing & Features", "React / Next.js bug diagnosis, responsive fixes and new features added to existing projects without breaking them."],
];
const engine = [
  ["⚡", "Scalable APIs", "Express routes split by resource — content, auth, upload, messages — with validation and clear error responses."],
  ["🛡️", "Secure Auth", "Better Auth sessions, Google + email/password sign-in, and server-side role checks on every protected action."],
  ["🗄️", "Data Modeling", "MongoDB documents shaped for the dashboard first, so adding, editing and deleting content stays simple."],
  ["🚀", "Performance", "Server-rendered pages, optimized images and no heavy animation blocking the first screen."],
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

function FeaturedProject({ project, flip }: { project: Item; flip: boolean }) {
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
        <p className="font-mono text-xs font-bold tracking-[0.25em] text-emerald2">FEATURED PROJECT</p>
        <h3 className="text-3xl font-extrabold leading-tight">{String(project.title)}</h3>
        <p className="leading-relaxed text-slate-600 dark:text-slate-300">{copy.description}</p>
        {project.problem ? <p className="text-sm leading-relaxed"><b className="text-emerald2">Problem:</b> {String(project.problem)}</p> : null}
        {copy.features.length ? (
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {copy.features.map((f) => (
              <li key={f} className="flex gap-2"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-gold text-[11px] font-extrabold text-white">✓</span>{f}</li>
            ))}
          </ul>
        ) : null}
        {project.outcome ? <p className="text-sm leading-relaxed"><b className="text-emerald2">Outcome:</b> {String(project.outcome)}</p> : null}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">{tech.slice(0, 6).map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/projects/${project.id}`} className="btn-primary !px-5 !py-2.5 text-sm">Case Study →</Link>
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
            <li key={f} className="flex gap-2"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-gold text-[11px] font-extrabold text-white">✓</span>{f}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5">{bullets(project.tech).slice(0, 5).map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="flex flex-wrap gap-2 pt-1">
          <Link href={`/projects/${project.id}`} className="btn-primary !px-4 !py-2 text-sm">Details</Link>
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
  const featuredList = byOrder.slice(0, 6);
  const more = byOrder.filter((p) => !featuredList.includes(p));
  const skillGroups = Array.from(new Set(skills.map((x) => String(x.category || "Skills"))));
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
      {/* ===== HERO — name marquee, availability, Hey intro, photo, stats ===== */}
      <section id="home" className="premium-bg hero-luxe text-white">
        <div className="orb orb-a" aria-hidden="true" /><div className="orb orb-b" aria-hidden="true" />
        <div className="name-marquee" aria-hidden="true">
          <div className="marquee-track flex w-max whitespace-nowrap">
            {Array.from({ length: 8 }).map((_, i) => <span key={i} className="name-outline">{firstName} <span className="name-solid">—</span>&nbsp;</span>)}
          </div>
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-8 md:grid-cols-[1.15fr_.85fr] md:px-8">
          <div>
            {s.availabilityEnabled !== "no" && <span className="eyebrow rise"><span className="pulse-dot h-2.5 w-2.5 rounded-full bg-emerald-400" /> Available for new projects</span>}
            <p className="rise rise-1 mt-7 text-3xl font-extrabold text-white/90">Hey,</p>
            <h1 className="hero-name rise rise-1 mt-1 text-[3.1rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.2rem]">
              I&apos;m <span className="gold-text">{s.name}</span>
            </h1>
            <p className="rise rise-2 mt-5 text-2xl font-extrabold md:text-3xl"><span className="text-gold">&lt;/&gt;</span> <RoleRotator /></p>
            <p className="rise rise-2 mt-2 font-mono text-sm font-bold tracking-[0.2em] text-emerald-300">NEXT.JS • REACT • NODE.JS • EXPRESS.JS • MONGODB</p>
            <p className="rise rise-2 mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
              I build complete, production-ready web systems — premium Next.js interfaces, secure Express
              REST APIs, MongoDB data, Google + email authentication and role-based dashboards that real
              people use every day.
            </p>
            <p className="rise rise-2 mt-2 max-w-2xl text-white/75">{s.tagline}</p>
            <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
              <Link href="#contact" className="btn-primary">Let&apos;s Collaborate →</Link>
              <Link href="#projects" className="btn-ghost !border-white/40 text-white">Explore Selected Works</Link>
              <Link href="/resume" className="btn-ghost !border-gold/70 text-white">📄 View Resume</Link>
              <a href={s.github} target="_blank" rel="noreferrer" className="btn-ghost !border-white/40 text-white">GitHub ↗</a>
            </div>
            <div className="rise rise-4 mt-7 flex flex-wrap items-center gap-2 text-sm font-bold text-white/80">
              <span>Follow me:</span>
              <a className="social-pill" href={s.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="social-pill" href={s.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="social-pill" href={s.facebook} target="_blank" rel="noreferrer">Facebook</a>
              <a className="social-pill" href={s.instagram} target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
          <div className="photo-wrap rise rise-2 relative mx-auto w-full max-w-sm">
            <div className="photo-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/profile.jpg" alt={s.name} fetchPriority="high" decoding="async" width={512} height={640} className="aspect-[4/5] w-full object-cover" />
            </div>
            <p className="mt-5 text-center font-bold">{s.name} <span className="text-gold">·</span> {s.location}</p>
          </div>
        </div>
        {/* animated stats grid */}
        <div className="relative border-t border-white/10 bg-black/20 backdrop-blur">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 sm:grid-cols-4 md:px-8">
            {stats.map(([icon, n, suffix, label], i) => (
              <div key={label} className="stat-pop px-3 py-6 text-center" style={{ animationDelay: `${i * 0.08}s` }}>
                <p className="text-xl" aria-hidden="true">{icon}</p>
                <p className="gold-text mt-1 text-3xl font-extrabold"><Counter value={n} suffix={suffix} /></p>
                <p className="mt-1 text-sm font-semibold text-white/80">{label}</p>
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
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-emerald-600/25 bg-emerald-500/10 p-5 dark:border-white/15">
                <p className="text-3xl">🛡️</p>
                <h3 className="mt-2 text-lg font-extrabold">REST APIs &amp; Auth</h3>
                <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">Google + email sign-in, sessions &amp; role security</p>
              </div>
              <div className="rounded-3xl border border-emerald-600/25 bg-emerald-500/10 p-5 dark:border-white/15">
                <p className="text-3xl">☁️</p>
                <h3 className="mt-2 text-lg font-extrabold">Cloud &amp; Deployment</h3>
                <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">Vercel client + server, optimized live releases</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Full-Stack Development", "Next.js", "UI/UX Design", "Performance Optimisation", "Class 9 · Netrokona Collectorate School", "Programming Hero Batch 13 — Excellence"].map((b) => <span key={b} className="chip">{b}</span>)}
            </div>
          </div>
          <div className="grid content-start gap-6">
            <div className="card p-6">
              <p className="text-3xl">📍</p><h3 className="mt-2 text-lg font-extrabold">Location</h3>
              <p className="mt-1 font-semibold">{s.location}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Working remotely with clients everywhere.</p>
            </div>
            <div className="card p-6">
              <p className="text-3xl">🟢</p><h3 className="mt-2 text-lg font-extrabold">Available</h3>
              <p className="mt-1 font-semibold text-emerald2">{s.availability}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Websites, dashboards, booking systems and APIs.</p>
            </div>
            <div className="card p-6">
              <p className="text-3xl">🎓</p><h3 className="mt-2 text-lg font-extrabold">Education</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-300">Class 9 at Netrokona Collectorate School; Programming Hero Complete Web Development Course, Batch 13 — Certificate of Completion with Excellence.</p>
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
              <p className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-navy via-emerald-700 to-gold text-3xl shadow-glow transition-transform group-hover:scale-110">{icon}</p>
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
                <p className="text-3xl">{icon}</p>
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
              <p className="text-3xl">{["🔎", "🏛️", "💻", "✨"][i % 4]}</p>
              <p className="gold-text mt-2 font-mono text-5xl font-extrabold">{String(step.step || String(i + 1).padStart(2, "0"))}</p>
              <h3 className="mt-3 text-xl font-extrabold">{String(step.title)}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(step.description)}</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {bullets(step.deliverables).map((d) => <li key={d} className="flex gap-2"><span className="text-emerald2">✓</span>{d}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TECHNICAL EXPERTISE / TECH STACK ===== */}
      <section className="band mx-auto my-6 w-[calc(100%-1.5rem)] max-w-7xl rounded-[2.5rem] px-4 py-14 md:px-8">
        <Kicker>Technical Expertise</Kicker>
        <Title pre="My Tech" gold="Stack" />
        <Sub>Tools and technologies I use to build modern, scalable applications.</Sub>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group} className="card p-6">
              <h3 className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-emerald2">{group}</h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {skills.filter((x) => x.category === group).map((skill) => <span key={skill.id} className="chip">{String(skill.name)}</span>)}
              </div>
            </div>
          ))}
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
                <p className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-navy via-emerald-700 to-gold text-3xl shadow-glow">{String(svc.icon || "✨")}</p>
                <span className="gold-text font-mono text-3xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold">{String(svc.title)}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(svc.description)}</p>
              <ul className="mt-3 flex-1 space-y-1.5 text-sm">
                {bullets(svc.deliverables).map((d) => <li key={d} className="flex gap-2"><span className="text-emerald2">✓</span>{d}</li>)}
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
          {featuredList.map((p, i) => <FeaturedProject key={p.id} project={p} flip={i % 2 === 1} />)}
        </div>
        {more.length > 0 && (
          <>
            <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
              <h3 className="font-mono text-sm font-bold uppercase tracking-[0.25em] text-emerald2">More Projects</h3>
              <Link href="/projects" className="btn-ghost !py-2">Search &amp; Filter All →</Link>
            </div>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => <CompactProject key={p.id} project={p} />)}
            </div>
          </>
        )}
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
            {[
              ["🔐", "Authentication first", "Google and email/password sign-in with first-party session cookies, so login works smoothly on the live domain."],
              ["🧩", "Dashboard-managed content", "Projects, skills, services, blog and messages are edited from the dashboard — this page reads them live from the API."],
              ["🖼️", "Image upload pipeline", "Admins upload project images from the dashboard; the server validates type and size before storing them."],
            ].map(([icon, title, desc]) => (
              <div key={title} className="card p-6">
                <h3 className="text-lg font-extrabold">{icon} <span className="gold-text">{title}</span></h3>
                <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ACADEMIC EXCELLENCE ===== */}
      <section className="band mx-auto my-6 w-[calc(100%-1.5rem)] max-w-7xl rounded-[2.5rem] px-4 py-14 md:px-8">
        <Kicker>Academic Excellence</Kicker>
        <Title pre="Consistency is" gold="Key" />
        <Sub>Dedication and performance during specialized training at Programming Hero — verified by certificate, not invented scores.</Sub>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="card p-7 text-center">
            <p className="text-5xl">🏆</p>
            <h3 className="mt-3 text-xl font-extrabold">Certificate of Completion with Excellence</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Programming Hero — Complete Web Development Course</p>
            <span className="chip mt-4">✓ Verified Certificate</span>
          </div>
          <div className="card p-7 text-center">
            <p className="gold-text font-mono text-5xl font-extrabold">13</p>
            <h3 className="mt-3 text-xl font-extrabold">Batch 13</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js and MongoDB.</p>
            <span className="chip mt-4">✓ Full-Stack Curriculum</span>
          </div>
          <div className="card p-7 text-center">
            <p className="text-5xl">🎓</p>
            <h3 className="mt-3 text-xl font-extrabold">Class 9 — Netrokona Collectorate School</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Studying and building real systems for my own school at the same time.</p>
            <span className="chip mt-4">✓ Student Developer</span>
          </div>
        </div>
      </section>

      {/* ===== EVOLUTION / JOURNEY ===== */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <Kicker>Evolution</Kicker>
        <Title pre="Journey &" gold="Milestones" />
        <Sub>From classroom to full-stack codebases — a continuous journey of learning and building.</Sub>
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
            <article key={post.id} className="card p-7">
              <p className="text-sm font-semibold text-emerald2">{String(post.date || "")}</p>
              <h3 className="mt-2 text-lg font-extrabold">{String(post.title)}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(post.excerpt)}</p>
              <Link href={`/blog/${post.slug || post.id}`} className="mt-4 inline-block font-bold text-emerald2">Read more →</Link>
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
          {[
            ["🎯","Problem First","Every project starts from the user's problem and business goal — stack comes second, outcomes first."],
            ["🔐","Security by Default","Server-side role checks, protected routes and validated inputs on every dashboard and API I ship."],
            ["⚡","Performance Budget","Server-rendered pages, optimized images and restrained motion — premium without the lag."],
            ["🧭","Clear Process","Discovery, design, development, launch — you always know what is done, next and delivered."],
          ].map(([icon,title,desc],i)=>(
            <Reveal key={title} delay={i*90}><div className="card principle-card h-full p-6">
              <p className="text-3xl" aria-hidden="true">{icon}</p>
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
              <a href={`mailto:${s.email}`} className="btn-ghost justify-start">✉️ Email · {s.email}</a>
              <a href={`tel:+88${s.phone}`} className="btn-ghost justify-start">📞 Call · {s.phone}</a>
              <a href={`https://wa.me/88${s.phone}`} target="_blank" rel="noreferrer" className="btn-ghost justify-start">💬 WhatsApp · {s.phone}</a>
              <p className="btn-ghost justify-start">📍 Location · {s.location}</p>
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
