import Link from "next/link";
import { getCollection, getSettings } from "@/lib/api";
import { ContactForm } from "@/components/ui";
import type { Item } from "@/lib/types";
import { projectCopy } from "@/lib/project-copy";

export const dynamic = "force-dynamic";

const bullets = (v: unknown) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="index-pill">{children}</p>;
}
function Title({ pre, gold }: { pre: string; gold: string }) {
  return <h2 className="section-title mt-3">{pre} <span className="gold-text">{gold}</span></h2>;
}

const capabilities = [
  ["🧩", "Interactive Next.js Systems", "Server-rendered full-stack websites and web apps with React, Next.js and TypeScript — fast first paint, clean component architecture."],
  ["🔐", "Secure APIs & Session Control", "REST APIs with Express, email + Google sign-in, role-based access for admin, editor and member dashboards."],
  ["🗄️", "Database Modeling", "MongoDB collections designed around real workflows — content, users, messages, orders and settings that stay easy to manage."],
  ["🎨", "Premium Responsive UI", "Navy, emerald and gold premium design with glass, glow and motion — readable in dark and light, on phone to desktop."],
  ["🚀", "Deployment & Performance", "Vercel deployment for client and server, image upload, caching and performance tuning for real visitors."],
  ["🛠️", "Bug Fixing & Features", "React / Next.js bug diagnosis, responsive fixes and new features added to existing projects without breaking them."],
];
const engine = [
  ["Scalable APIs", "Express routes split by resource — content, auth, upload, messages — with validation and clear error responses."],
  ["Secure Auth", "Better Auth sessions, Google + email/password, and server-side role checks on every protected action."],
  ["Data Modeling", "MongoDB documents shaped for the dashboard first, so adding, editing and deleting content stays simple."],
  ["Performance", "Server-rendered pages, optimized images and no heavy animation blocking the first screen."],
];
const faqs = [
  ["What can you build for me?", "Premium websites, school/coaching and business sites, e-commerce and booking systems, dashboards with role-based access, REST APIs, redesigns and bug fixing — with Next.js, React, Node.js, Express.js and MongoDB."],
  ["How do we start a project?", "Send a message with your idea. We agree the scope, pages, features, timeline and price in writing before development starts."],
  ["Will I be able to update content myself?", "Yes. Projects can include an admin dashboard where you add, edit and delete content and upload images without touching code."],
  ["Is the website responsive and fast?", "Yes — mobile-first responsive layouts, dark/light mode, and performance checks before launch."],
  ["Do you provide support after launch?", "Yes, basic maintenance, small fixes and feature additions can be arranged after delivery."],
];

function FeaturedProject({ project, flip }: { project: Item; flip: boolean }) {
  const tech = bullets(project.tech);
  const copy = projectCopy(project);
  return (
    <article className="card grid overflow-hidden lg:grid-cols-2">
      <div className={`project-media min-h-72 ${flip ? "lg:order-2" : ""}`}>
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={String(project.image)} alt={String(project.title)} className="h-full min-h-72 w-full object-cover" />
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
          <img src={String(project.image)} alt={String(project.title)} className="h-40 w-full object-cover" />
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
  const featured = byOrder.filter((p) => p.tier === "featured" || p.featured === "yes");
  const featuredList = featured.length ? featured : byOrder.slice(0, 3);
  const more = byOrder.filter((p) => !featuredList.includes(p));
  const skillGroups = Array.from(new Set(skills.map((x) => String(x.category || "Skills"))));
  const firstName = s.name.split(" ")[0].toUpperCase();
  const techStrip = ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Better Auth", "REST APIs", "Vercel"];
  const stats: [string, string, string][] = [
    ["🚀", `${projects.length}+`, "Real Projects Built"],
    ["🧰", `${skills.length}+`, "Technologies & Tools"],
    ["🏆", "Batch 13", "Programming Hero — Excellence"],
    ["🔐", "3 Roles", "Admin · Editor · Member Systems"],
  ];

  return (
    <div>
      {/* ===== HERO — bold name marquee + professional intro ===== */}
      <section id="home" className="premium-bg text-white">
        <div className="name-marquee" aria-hidden="true">
          <div className="marquee-track flex w-max whitespace-nowrap">
            {Array.from({ length: 8 }).map((_, i) => <span key={i} className="name-outline">{firstName} <span className="name-solid">—</span>&nbsp;</span>)}
          </div>
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 md:grid-cols-[1.15fr_.85fr] md:px-8 md:pb-20">
          <div>
            <p className="dossier-label rise">INDEX // RECORD ACTIVE</p>
            {s.availabilityEnabled !== "no" && <span className="eyebrow rise mt-4"><span className="pulse-dot h-2.5 w-2.5 rounded-full bg-emerald-400" /> {s.availability}</span>}
            <p className="rise rise-1 mt-7 text-2xl font-bold text-white/90">Hello, I&apos;m</p>
            <h1 className="rise rise-1 mt-2 text-[2.9rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.4rem]">
              <span className="gold-text">{s.name}</span>
            </h1>
            <p className="rise rise-2 mt-5 font-mono text-lg font-extrabold tracking-wide md:text-2xl"><span className="text-gold">&lt;/&gt;</span> Full-Stack Developer <span className="text-gold">//</span> NEXT.JS · NODE · MONGODB</p>
            <p className="rise rise-2 mt-2 font-mono text-sm font-bold tracking-[0.2em] text-emerald-300">MongoDB • React • Next.js • Node.js</p>
            <p className="rise rise-2 mt-3 text-xl font-bold text-white/90">{s.headline}</p>
            <blockquote className="rise rise-2 mt-4 max-w-2xl border-l-2 border-gold pl-4 italic text-white/85">“I build complete web systems — premium interfaces, secure dashboards and clean APIs — with structured logic and polished design.”</blockquote>
            <p className="rise rise-2 mt-4 max-w-2xl text-lg leading-relaxed text-white/85">I am a passionate full-stack developer working with Next.js, React, Node.js, Express.js and MongoDB. I build fast, premium web applications with clean code and thoughtful UX — turning ideas into real, shipped products.</p>
            <p className="rise rise-2 mt-2 max-w-2xl text-white/75">{s.tagline}</p>
            <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
              <Link href="#contact" className="btn-primary">Let&apos;s Collaborate →</Link>
              <Link href="#projects" className="btn-ghost !border-white/40 text-white">Explore Selected Works</Link>
              <a href={s.github} target="_blank" rel="noreferrer" className="btn-ghost !border-white/40 text-white">GitHub ↗</a>
            </div>
            <div className="rise rise-4 mt-8 flex flex-wrap items-center gap-2 text-sm font-bold text-white/80">
              <span>Follow me:</span>
              <a className="social-pill" href={s.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="social-pill" href={s.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="social-pill" href={s.facebook} target="_blank" rel="noreferrer">Facebook</a>
              <a className="social-pill" href={s.instagram} target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
          <div className="rise rise-2 relative mx-auto w-full max-w-sm">
            <div className="photo-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.photo} alt={s.name} className="aspect-[4/5] w-full object-cover" />
            </div>
            <span className="float-chip -left-3 top-8 sm:-left-8">⚡ Next.js · MongoDB</span>
            <span className="float-chip -right-2 bottom-16 sm:-right-6">🏆 Programming Hero · Batch 13</span>
            <p className="mt-5 text-center font-bold">{s.name} <span className="text-gold">·</span> {s.location}</p>
          </div>
        </div>
        {/* animated stats strip */}
        <div className="relative border-t border-white/10 bg-black/20 backdrop-blur">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 md:grid-cols-4 md:px-8">
            {stats.map(([icon, n, l], i) => (
              <div key={l} className={`stat-pop px-3 py-6 text-center`} style={{ animationDelay: `${i * 0.12}s` }}>
                <p className="text-xl">{icon}</p>
                <p className="gold-text mt-1 text-3xl font-extrabold">{n}</p>
                <p className="mt-1 text-sm font-semibold text-white/80">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden border-t border-white/10 py-3" aria-hidden="true">
          <div className="marquee-track flex w-max gap-10 whitespace-nowrap px-4 font-display text-base font-bold tracking-wide text-white/75">
            {[...techStrip, ...techStrip].map((t, i) => <span key={i}>{t} <span className="text-gold">✦</span></span>)}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 md:px-8">
        <Kicker>[01/04] // THE BIOGRAPHY</Kicker>
        <Title pre="Dossier &" gold="Background" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
          <div className="card dossier-card p-7 md:p-10">
            <p className="dossier-label">Professional Narrative</p>
            <h3 className="mt-2 text-3xl font-extrabold leading-tight">Product-minded full-stack developer building <span className="gold-text">premium, readable</span> web systems.</h3>
            <p className="mt-4 text-lg leading-relaxed">{s.about}</p>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              I build complete products end to end — premium frontend, secure backend APIs, MongoDB data,
              authentication with roles, admin dashboards and deployment — so a client gets one working
              system, not disconnected pieces. Clear hierarchy, responsive layouts and motion that helps
              the interface feel alive, never noisy.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
              From typography and spacing to database structure and server-side role checks, I care about
              the details behind the visuals — so every page reads well at a glance and still feels
              premium up close, on phone and desktop, in dark and light mode.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Full-Stack Development", "Next.js", "UI/UX Design", "Performance Optimisation", "Class 9 · Netrokona Collectorate School", "Main Founder & Developer — School Website", "Programming Hero Batch 13 — Excellence"].map((b) => <span key={b} className="chip">{b}</span>)}
            </div>
          </div>
          <div className="grid gap-6">
            <div className="card p-6">
              <p className="text-3xl">📍</p><h3 className="mt-2 text-lg font-extrabold">Location</h3>
              <p className="mt-1 font-semibold">{s.location}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Working remotely with clients everywhere.</p>
              <div className="mt-2"><p className="fact-row"><b>Education</b><span>Class 9 · Netrokona Collectorate School</span></p><p className="fact-row"><b>Certificate</b><span>Programming Hero · Batch 13</span></p><p className="fact-row"><b>Projects</b><span>{projects.length} real projects</span></p></div>
            </div>
            <div className="card p-6">
              <p className="text-3xl">🟢</p><h3 className="mt-2 text-lg font-extrabold">Available</h3>
              <p className="mt-1 font-semibold text-emerald2">{s.availability}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Open to freelance projects and new opportunities — websites, dashboards, booking systems and APIs.</p>
            </div>
            <div className="card p-6">
              <p className="text-3xl">🎓</p><h3 className="mt-2 text-lg font-extrabold">Education</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-300">Class 9 at Netrokona Collectorate School; Programming Hero Complete Web Development Course, Batch 13 — Certificate of Completion with Excellence.</p>
            </div>
            <div className="card p-6">
              <p className="text-3xl">💡</p><h3 className="mt-2 text-lg font-extrabold">Beyond Coding</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-300">I study, build real projects for my school and community, and keep learning modern web architecture and UI craft.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CAPABILITIES ===== */}
      <section className="band mx-auto my-6 w-[calc(100%-1.5rem)] max-w-7xl rounded-[2.5rem] px-4 py-14 md:px-8">
        <Kicker>[01/04] // CAPABILITIES</Kicker>
        <Title pre="What I Can Build For" gold="You" />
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

      {/* ===== ENGINE ROOM ===== */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <Kicker>[02/04] // BACKEND DOSSIER</Kicker>
        <Title pre="Building the Engine" gold="Room" />
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2">
          <div className="grid gap-6 sm:grid-cols-2">
            {engine.map(([title, desc]) => (
              <div key={title} className="card p-6">
                <h3 className="text-lg font-extrabold"><span className="gold-text">{title}</span></h3>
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
        <Kicker>[02/04] // METHODOLOGY</Kicker>
        <Title pre="How I Bring Ideas to" gold="Life" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {(process.length ? [...process].sort((a, b) => String(a.step).localeCompare(String(b.step))) : [
            { id: "1", step: "01", title: "Discovery", description: "Understand the goal, users and must-have features.", deliverables: "Scope,Timeline,Price" },
            { id: "2", step: "02", title: "Design", description: "Premium layout, colours and user flow agreed first.", deliverables: "UI direction,Pages,Content plan" },
            { id: "3", step: "03", title: "Development", description: "Frontend, backend, database and dashboard built together.", deliverables: "Working features,Admin panel,Testing" },
            { id: "4", step: "04", title: "Launch", description: "Deploy, verify live, and hand over with guidance.", deliverables: "Live website,Checks,Support" },
          ] as Item[]).map((step) => (
            <div key={step.id} className="card p-7">
              <p className="gold-text font-mono text-5xl font-extrabold">{String(step.step || "")}</p>
              <h3 className="mt-3 text-xl font-extrabold">{String(step.title)}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(step.description)}</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {bullets(step.deliverables).map((d) => <li key={d} className="flex gap-2"><span className="text-emerald2">✓</span>{d}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TECH STACK ===== */}
      <section className="band mx-auto my-6 w-[calc(100%-1.5rem)] max-w-7xl rounded-[2.5rem] px-4 py-14 md:px-8">
        <Kicker>[02/04] // SKILLS</Kicker>
        <Title pre="Technical" gold="Index" />
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">My Tech Stack — technologies and tools I use to build fast, modern web applications.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group} className="card p-7">
              <h3 className="text-lg font-extrabold"><span className="gold-text">{group}</span></h3>
              <ul className="tech-index mt-4">
                {skills.filter((x) => x.category === group).map((skill, i) => (
                  <li key={skill.id} title={String(skill.description || "")}><span>{String(skill.name)}</span><span className="text-gold">{String(i + 1).padStart(2, "0")}</span></li>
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
      <section id="services" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 md:px-8">
        <Kicker>[02/04] // SERVICES INDEX</Kicker>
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
              {svc.price ? <p className="gold-text mt-4 text-lg font-extrabold">{String(svc.price)}</p> : null}
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURED PROJECTS (large) ===== */}
      <section id="projects" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-8 md:px-8">
        <Kicker>[03/04] // PROJECTS</Kicker>
        <Title pre="Featured" gold="Projects" />
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">Recent projects built with Next.js, React, Node.js, Express.js and MongoDB — real systems with live sites and dashboards.</p>
        <div className="mt-8 grid gap-8">
          {featuredList.map((p, i) => <FeaturedProject key={p.id} project={p} flip={i % 2 === 1} />)}
        </div>
      </section>

      {/* ===== MORE PROJECTS (compact) ===== */}
      {more.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><Kicker>[03/04] // MORE PROJECTS</Kicker><Title pre="More" gold="Projects" /></div>
            <Link href="/projects" className="btn-ghost !py-2">Search & Filter All →</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => <CompactProject key={p.id} project={p} />)}
          </div>
        </section>
      )}

      {/* ===== JOURNEY / EXPERIENCE & EDUCATION ===== */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <Kicker>[01/04] // ACADEMIC CHRONICLES</Kicker>
        <Title pre="Qualification &" gold="Journey" />
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">My Educational Journey — school, certification and real project experience, in one timeline.</p>
        <div className="mt-5 flex flex-wrap gap-2"><span className="chip">🎓 Education</span><span className="chip">🏆 Certification</span><span className="chip">💼 Project Experience</span><a href={s.github} target="_blank" rel="noreferrer" className="chip">🐙 GitHub Contributions ↗</a></div>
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

      {/* ===== TESTIMONIALS (real only) ===== */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <Kicker>[03/04] // TESTIMONIALS</Kicker>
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
      </section>

      {/* ===== BLOG ===== */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><Kicker>[03/04] // FIELD NOTES</Kicker><Title pre="Latest" gold="Articles" /></div>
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

      {/* ===== FAQ ===== */}
      <section className="mx-auto max-w-4xl px-4 py-12 md:px-8">
        <div className="text-center"><Kicker>[04/04] // FAQ</Kicker><Title pre="Common" gold="Questions" /></div>
        <div className="mt-8 grid gap-4">
          {faqs.map(([q, a]) => (
            <details key={q} className="card faq-item p-6">
              <summary className="cursor-pointer text-lg font-extrabold">{q}</summary>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 md:px-8">
        <Kicker>[ SECURE CORRESPONDENCE registry ]</Kicker>
        <Title pre="Communications" gold="Dossier" />
        <h3 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight">A focused space to discuss your <span className="gold-text">project, idea, or opportunity.</span></h3>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">Have a project in mind, a role to discuss, or an idea worth building? Reach out and let&apos;s talk.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <div className="card p-7 md:p-8">
            <h3 className="text-2xl font-extrabold">Get in touch today</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">I&apos;m open to discussing new projects, creative ideas and opportunities to build premium web products.</p>
            {s.availabilityEnabled !== "no" && <p className="mt-2 font-semibold text-emerald2">● {s.availability}</p>}
            <div className="mt-5 grid gap-3">
              <a href={`mailto:${s.email}`} className="btn-ghost justify-start">✉️ Email · Email Coordinate · {s.email}</a>
              <a href={`tel:+88${s.phone}`} className="btn-ghost justify-start">📞 Direct Line · {s.phone}</a>
              <a href={`https://wa.me/88${s.phone}`} target="_blank" rel="noreferrer" className="btn-ghost justify-start">💬 WhatsApp · {s.phone}</a>
              <p className="btn-ghost justify-start">📍 Location · Base Coordinate · {s.location}</p>
            </div>
            <p className="mt-6 font-bold">Connect with me on social media:</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={s.github} target="_blank" rel="noreferrer" className="social-pill !border-emerald-600/30 dark:!border-white/25">GitHub ↗</a>
              <a href={s.linkedin} target="_blank" rel="noreferrer" className="social-pill !border-emerald-600/30 dark:!border-white/25">LinkedIn ↗</a>
              <a href={s.facebook} target="_blank" rel="noreferrer" className="social-pill !border-emerald-600/30 dark:!border-white/25">Facebook ↗</a>
              <a href={s.instagram} target="_blank" rel="noreferrer" className="social-pill !border-emerald-600/30 dark:!border-white/25">Instagram ↗</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="premium-bg mt-10 text-white">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center md:px-8">
          <p className="font-mono text-sm font-bold tracking-[0.3em] text-emerald-300">READY WHEN YOU ARE</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">Your idea, <span className="gold-text">built premium.</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">Tell me about your project — website, dashboard, booking system or API — and let&apos;s turn it into a fast, polished product.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="#contact" className="btn-primary">Start a Project →</Link>
            <Link href="/projects" className="btn-ghost !border-white/40 text-white">View My Work</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
