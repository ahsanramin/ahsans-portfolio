import type { Metadata } from "next";
import Link from "next/link";
import { getCollection, getSettings } from "@/lib/api";
import { projectCopy } from "@/lib/project-copy";
import type { Item } from "@/lib/types";
import { PrintButton } from "./print-button";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Resume — Ahsan Labib Ramin, Full-Stack Web Developer",
  description:
    "Curriculum Vitae of Ahsan Labib Ramin: full-stack web developer from Netrokona, Bangladesh. Next.js, React, Node.js, Express.js and MongoDB. Class 9 student at Netrokona Collectorate School. Programming Hero Batch 13, Certificate of Completion with Excellence.",
};

const bullets = (v: unknown) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);

/** Truthful fallback so the CV is complete even if the API is unreachable. */
const fallbackProjects = [
  { id: "netrokona-collectorate-school", title: "Netrokona Collectorate School", category: "School Website", tech: "Next.js, TypeScript, React, Node.js, Express.js, MongoDB, Tailwind CSS", liveUrl: "https://netrokona-collectorate-school.vercel.app", githubUrl: "https://github.com/ahsanramin/Netrokona-Collectorate-School", image: "/projects/netrokona-collectorate-school.jpg", order: "1" },
  { id: "oasis-biam-laboratory-school", title: "Oasis Biam Laboratory School", category: "School Website", tech: "React, Node.js, Express.js, MongoDB, Tailwind CSS", liveUrl: "https://oasis-biam-laboratory-school.vercel.app", githubUrl: "https://github.com/ahsanramin/Oasis-Biam-Laboratory-School", image: "/projects/oasis-biam-laboratory-school.jpg", order: "2" },
  { id: "legalease", title: "LegalEase", category: "Web Application", tech: "React, Node.js, Express.js, MongoDB, Firebase Auth", liveUrl: "https://legalease-client-side.vercel.app", githubUrl: "https://github.com/ahsanramin/LEGALEASE-CLIENT-SIDE", image: "/projects/legalease.jpg", order: "3" },
  { id: "docappoint", title: "DocAppoint", category: "Booking System", tech: "React, Node.js, Express.js, MongoDB, Tailwind CSS", liveUrl: "https://doc-appoint-client-one.vercel.app", githubUrl: "https://github.com/ahsanramin/DocAppoint-client", image: "/projects/docappoint.jpg", order: "4" },
  { id: "book-vibe", title: "BOOK-VIBE", category: "Web Application", tech: "React, React Router, Tailwind CSS, JavaScript", liveUrl: "https://book-vibe-lime-delta.vercel.app/", githubUrl: "https://github.com/ahsanramin/BOOK-VIBE", image: "/projects/book-vibe.jpg", order: "5" },
  { id: "hero-io", title: "HERO.IO", category: "Web Application", tech: "React, React Router, Tailwind CSS, Recharts", liveUrl: "https://hero-io-jade.vercel.app/", githubUrl: "https://github.com/ahsanramin/HERO.IO", image: "/projects/hero-io.jpg", order: "6" },
  { id: "ahsans-portfolio", title: "Ahsan Labib Ramin — Portfolio", category: "Portfolio Website", tech: "Next.js, TypeScript, Tailwind CSS, Express.js, MongoDB, Better Auth", liveUrl: "https://ahsans-labib-ramin-portfolio.vercel.app", githubUrl: "https://github.com/ahsanramin/ahsans-portfolio", image: "/projects/ahsans-portfolio.jpg", order: "7" },
] as Item[];

const fallbackSkills = [
  ["Frontend", "HTML, CSS, JavaScript, TypeScript, React.js, Next.js, Tailwind CSS"],
  ["Backend", "Node.js, Express.js, REST APIs, Authentication & Roles"],
  ["Database", "MongoDB"],
  ["Tools", "Git & GitHub, Vercel Deployment"],
] as const;

function SectionHead({ no, title }: { no: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="resume-no">{no}</span>
      <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h2>
      <span className="h-[2px] flex-1 rounded bg-gradient-to-r from-emerald-500 via-gold to-transparent" />
    </div>
  );
}

export default async function ResumePage() {
  const [s, projects, skills, services] = await Promise.all([
    getSettings(), getCollection("projects"), getCollection("skills"), getCollection("services"),
  ]);
  const projectList = (projects.length ? projects : fallbackProjects)
    .slice().sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99)).slice(0, 7);
  const skillGroups = skills.length
    ? Array.from(new Set(skills.map((x) => String(x.category || "Skills")))).map((g) => [
        g, skills.filter((x) => String(x.category || "Skills") === g).map((x) => String(x.name)).join(", "),
      ] as const)
    : fallbackSkills;
  const serviceList = services.length
    ? services.map((x) => String(x.title))
    : ["Premium Websites", "Full-Stack Web Applications", "Dashboards & Admin Panels", "Backend APIs", "E-commerce & Booking", "School & Coaching Systems", "Bug Fixing & Features", "Redesign & Optimisation"];

  return (
    <div className="resume-page">
      {/* ===== CV header band ===== */}
      <section className="premium-bg text-white print:hidden">
        <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-5 px-4 pb-10 pt-12 md:px-8">
          <div>
            <p className="index-pill !text-emerald-300">Curriculum Vitae</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">My <span className="gold-text">Resume</span></h1>
            <p className="mt-3 max-w-xl text-white/85">Full-stack web developer — premium websites, web apps, dashboards and APIs, built end to end and deployed live.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/Ahsan-Labib-Ramin-Resume.pdf" download className="btn-primary">Download Resume (PDF)</a><PrintButton />
            <a href="/#contact" className="btn-ghost !border-white/40 text-white">Hire Me →</a>
          </div>
        </div>
      </section>

      {/* ===== CV sheet ===== */}
      <section className="mx-auto max-w-5xl px-4 py-10 md:px-8 print:p-0">
        <article className="card resume-sheet overflow-hidden">
          {/* Identity */}
          <header className="resume-head">
            <div className="flex flex-wrap items-center gap-6">
              <span className="logo-photo !h-28 !w-28 shrink-0 md:!h-32 md:!w-32">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/profile.jpg" alt={s.name} width={128} height={128} />
              </span>
              <div className="min-w-64 flex-1">
                <p className="font-mono text-xs font-bold tracking-[0.3em] text-emerald-300">INDEX // CURRICULUM VITAE</p>
                <h2 className="mt-1 text-3xl font-extrabold leading-tight text-white md:text-[2.6rem]">{s.name}</h2>
                <p className="mt-1 text-lg font-extrabold"><span className="gold-text">{s.headline}</span></p>
                <p className="mt-2 max-w-2xl leading-relaxed text-white/85">
                  Full-stack web developer from {s.location}. I build complete, production-ready web systems —
                  premium Next.js interfaces, secure Express REST APIs, MongoDB data, Google + email
                  authentication and role-based dashboards — and deploy them live on Vercel.
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
                  <span className="chip">● {s.availability}</span>
                  <span className="chip">📍 {s.location}</span>
                  <span className="chip">🏆 Programming Hero · Batch 13</span>
                  <span className="chip">🎓 Class 9 · Netrokona Collectorate School</span>
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-2 border-t border-white/15 pt-5 text-sm font-semibold text-white/90 sm:grid-cols-2 lg:grid-cols-3">
              <a href={`mailto:${s.email}`}>✉️ {s.email}</a>
              <a href={`tel:+88${s.phone}`}>📞 +88 {s.phone}</a>
              <a href={`https://wa.me/88${s.phone}`} target="_blank" rel="noreferrer">💬 WhatsApp: {s.phone}</a>
              <a href={s.github} target="_blank" rel="noreferrer">🐙 github.com/ahsanramin</a>
              <a href={s.linkedin} target="_blank" rel="noreferrer">💼 linkedin.com/in/ahsan-labib-ramin</a>
              <a href="https://ahsans-labib-ramin-portfolio.vercel.app" target="_blank" rel="noreferrer">🌐 ahsans-labib-ramin-portfolio.vercel.app</a>
            </div>
          </header>

          <div className="grid gap-10 p-6 md:p-10">
            {/* 01 Experience & Certification */}
            <section>
              <SectionHead no="01" title="Experience & Certification" />
              <div className="mt-6 grid gap-4">
                {[
                  ["Main Founder & Developer — Netrokona Collectorate School Website", "Designed, built and deployed the school's live full-stack web application: online admission with document uploads, notices, teachers, gallery, events, reviews, Google sign-in and a role-based admin dashboard used by the school.", "Live · Next.js · Express · MongoDB"],
                  ["Full-Stack Project Developer", "Built and deployed complete client + server systems — school platforms, a legal services app, a doctor booking system, and this portfolio with its own role-based dashboard, image upload and contact inbox.", `${projects.length || 25} real projects · Vercel`],
                  ["Education — Netrokona Collectorate School", "Class 9 student at Netrokona Collectorate School, Netrokona, Bangladesh.", "Class 9 · Education"],
                  ["Programming Hero — Complete Web Development Course (Batch 13)", "Certificate of Completion with Excellence. HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js and MongoDB.", "Certified · Excellence"],
                ].map(([title, body, tag]) => (
                  <div key={title} className="resume-row">
                    <div>
                      <h3 className="text-lg font-extrabold">{title}</h3>
                      <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
                    </div>
                    <span className="chip h-fit shrink-0">{tag}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 02 Projects */}
            <section>
              <SectionHead no="02" title="Projects" />
              <div className="mt-6 grid gap-4">
                {projectList.map((p, i) => {
                  const copy = projectCopy(p);
                  return (
                    <div key={p.id} className="resume-row">
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img loading="lazy" decoding="async" src={String(p.image)} alt={String(p.title)} width={160} height={120} className="h-24 w-32 shrink-0 rounded-2xl object-cover print:hidden" />
                      ) : null}
                      <div className="min-w-0">
                        <h3 className="text-lg font-extrabold">
                          <span className="mr-2 font-mono text-sm text-emerald2">{String(i + 1).padStart(2, "0")}</span>
                          {String(p.title)}
                          <span className="ml-2 align-middle text-xs font-bold uppercase tracking-wider text-slate-500">{copy.kind} · {String(p.category || "Project")}</span>
                        </h3>
                        <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">{copy.description}</p>
                        {copy.features.length ? (
                          <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
                            {copy.features.map((f) => <li key={f}>✓ {f}</li>)}
                          </ul>
                        ) : null}
                        <p className="mt-2 font-mono text-xs font-bold text-emerald2">{bullets(p.tech).join(" · ")}</p>
                      </div>
                      <div className="flex shrink-0 flex-col gap-2 text-sm font-bold print:hidden">
                        {p.liveUrl ? <a className="btn-primary !px-4 !py-2" href={String(p.liveUrl)} target="_blank" rel="noreferrer">Live ↗</a> : null}
                        {p.githubUrl ? <a className="btn-ghost !px-4 !py-2" href={String(p.githubUrl)} target="_blank" rel="noreferrer">Code ↗</a> : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 03 Summary & Capabilities */}
            <section>
              <SectionHead no="03" title="Summary & Capabilities" />
              <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-300">
                Product-minded full-stack developer who ships complete systems, not disconnected pieces:
                premium responsive frontend, optimized REST APIs, secure authentication with admin / editor /
                member roles, MongoDB data modeling, admin dashboards with image upload, and Vercel deployment
                with live verification. {s.availability} — websites, web apps, dashboards, booking and
                e-commerce systems, APIs, redesigns and bug fixing.
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {skillGroups.map(([group, list]) => (
                  <div key={group} className="resume-skill">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-emerald2">{group}</h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {bullets(list).map((t) => <span key={t} className="chip">{t}</span>)}
                    </div>
                  </div>
                ))}
              </div>
              <h3 className="mt-7 font-mono text-xs font-bold uppercase tracking-[0.25em] text-emerald2">Services</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {serviceList.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </section>

            {/* Contact footer */}
            <footer className="resume-foot">
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.3em] text-emerald-300">COMMUNICATIONS DOSSIER</p>
                <p className="mt-1 text-xl font-extrabold text-white">Let&apos;s build something premium.</p>
                <p className="mt-1 text-sm text-white/85">{s.email} · +88 {s.phone} · {s.location}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-sm font-bold print:hidden">
                <a className="social-pill" href={s.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="social-pill" href={s.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="social-pill" href={s.facebook} target="_blank" rel="noreferrer">Facebook</a>
                <a className="social-pill" href={s.instagram} target="_blank" rel="noreferrer">Instagram</a>
              </div>
            </footer>
          </div>
        </article>
        <div className="mt-8 flex flex-wrap justify-center gap-3 print:hidden">
          <a href="/Ahsan-Labib-Ramin-Resume.pdf" download className="btn-primary">Download Resume (PDF)</a><PrintButton />
          <Link href="/projects" className="btn-ghost">View Projects</Link>
          <a href="/#contact" className="btn-ghost">Contact Me</a>
        </div>
      </section>
    </div>
  );
}
