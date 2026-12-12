import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "./print-button";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Resume — Ahsan Labib Ramin, Full-Stack Web Developer",
  description:
    "Resume of Ahsan Labib Ramin: full-stack web developer from Netrokona, Bangladesh. Next.js, React, Node.js, Express.js and MongoDB. Programming Hero Batch 13, Certificate of Completion with Excellence.",
};

const linkCls = "text-[#1a4fa0] hover:underline";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="border-b border-neutral-400 pb-1 font-serif text-xl font-bold text-neutral-900">{title}</h2>
      <div className="mt-2.5">{children}</div>
    </section>
  );
}

function Row({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-4">
      <p className="font-bold text-neutral-900">{left}</p>
      <p className="shrink-0 text-sm text-neutral-500">{right}</p>
    </div>
  );
}

const projects = [
  {
    title: "1. Netrokona Collectorate School — Full-Stack School Website",
    live: "https://netrokona-collectorate-school.vercel.app",
    github: "https://github.com/ahsanramin/Netrokona-Collectorate-School",
    bullets: [
      "Built a premium school platform using Next.js, TypeScript, Express.js and MongoDB, with online admission and mandatory document uploads, notices, teachers, gallery and reviews.",
      "Implemented Better Auth Google + email sign-in and a role-based admin dashboard for managing all school content.",
    ],
  },
  {
    title: "2. Oasis Biam Laboratory School — Full-Stack School Web Application",
    live: "https://oasis-biam-laboratory-school.vercel.app",
    github: "https://github.com/ahsanramin/Oasis-Biam-Laboratory-School",
    bullets: [
      "Developed public pages, notices, gallery, teachers and administration features with a separate client and Express.js / MongoDB server architecture.",
    ],
  },
  {
    title: "3. LegalEase — Legal Services Web Application",
    live: "https://legalease-client-side.vercel.app",
    github: "https://github.com/ahsanramin/LEGALEASE-CLIENT-SIDE",
    bullets: [
      "Built a legal services platform with React.js, Node.js, Express.js and MongoDB, including authentication, service listings and user workflows.",
    ],
  },
  {
    title: "4. DocAppoint — Doctor Appointment Booking System",
    live: "https://doc-appoint-client-one.vercel.app",
    github: "https://github.com/ahsanramin/DocAppoint-client",
    bullets: [
      "Developed a doctor appointment booking system with React.js, Express.js and MongoDB, featuring doctor listings, booking flows and responsive UI.",
    ],
  },
];

const skills: [string, string][] = [
  ["Programming Languages:", "JavaScript (ES6+), TypeScript"],
  ["Frontend:", "React.js, Next.js, HTML5, CSS3, Tailwind CSS"],
  ["Backend:", "Node.js, Express.js, REST APIs, Authentication & Authorization (Better Auth)"],
  ["Databases:", "MongoDB"],
  ["Tools & Platforms:", "Git, GitHub, Vercel"],
];

export default function ResumePage() {
  return (
    <div className="resume-page">
      {/* Premium site shell header */}
      <section className="premium-bg text-white print:hidden">
        <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-5 px-4 pb-10 pt-12 md:px-8">
          <div>
            <p className="index-pill !text-emerald-300">Curriculum Vitae</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">My <span className="gold-text">Resume</span></h1>
            <p className="mt-3 max-w-xl text-white/85">Full-stack web developer — premium websites, web apps, dashboards and APIs, built end to end and deployed live.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PrintButton />
            <a href="/#contact" className="btn-ghost !border-white/40 text-white">Hire Me →</a>
          </div>
        </div>
      </section>

      {/* Clean resume sheet — classic format */}
      <section className="mx-auto max-w-5xl px-4 py-10 md:px-8 print:p-0">
        <article className="resume-sheet rounded-2xl bg-white px-6 py-8 font-serif text-[15px] leading-relaxed text-neutral-800 shadow-2xl md:px-12 md:py-10 print:shadow-none">
          <header className="text-center">
            <h2 className="text-3xl font-bold tracking-wide text-neutral-900 md:text-4xl">AHSAN LABIB RAMIN</h2>
            <p className="mt-1 text-base tracking-[0.18em] text-neutral-700 md:text-lg">FULL-STACK WEB DEVELOPER</p>
            <p className="mt-2 text-sm md:text-[15px]">
              Netrokona, Bangladesh •{" "}
              <a className={linkCls} href="tel:+8801791709212">+8801791709212</a> •{" "}
              <a className={linkCls} href="mailto:ahsanramin25@gmail.com">ahsanramin25@gmail.com</a> •{" "}
              <a className={linkCls} href="https://github.com/ahsanramin" target="_blank" rel="noreferrer">GitHub</a> •{" "}
              <a className={linkCls} href="https://www.linkedin.com/in/ahsan-labib-ramin" target="_blank" rel="noreferrer">LinkedIn</a> •{" "}
              <a className={linkCls} href="https://ahsans-labib-ramin-portfolio.vercel.app" target="_blank" rel="noreferrer">Portfolio</a>
            </p>
          </header>

          <Section title="Career Objective">
            <p className="text-justify">
              Full-stack web developer passionate about building modern, responsive and premium websites and
              web applications that deliver real value. Experienced with <strong>Next.js</strong>, <strong>React.js</strong>,{" "}
              <strong>TypeScript</strong>, <strong>Node.js</strong>, <strong>Express.js</strong>, <strong>MongoDB</strong> and{" "}
              <strong>Better Auth</strong> — from polished user interfaces and secure authentication to role-based
              dashboards, REST APIs and live deployment on Vercel.
            </p>
          </Section>

          <Section title="Experience">
            <Row left="• Lead Developer | Netrokona Collectorate School Website, Netrokona" right="2026 - Present" />
            <p className="ml-4 text-justify">
              Designed, built and deployed the school&apos;s live full-stack web application: online admission with
              document uploads, notices, teachers, gallery, events, reviews, Google sign-in and a role-based
              admin dashboard used by the school.
            </p>
            <Row left="• Developer | Oasis Biam Laboratory School Web Application" right="2026" />
            <p className="ml-4 text-justify">
              Built a full-stack school web application with public pages, notices, gallery, teachers and
              administration features, with a separate <strong>Express.js</strong> and <strong>MongoDB</strong> backend.
            </p>
          </Section>

          <Section title="Technical Skills">
            <dl className="grid gap-y-1.5 sm:grid-cols-[190px_1fr]">
              {skills.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Projects">
            {projects.map((p) => (
              <div key={p.title}>
                <Row
                  left={p.title}
                  right={
                    <>
                      <a className={`${linkCls} font-bold`} href={p.live} target="_blank" rel="noreferrer">Live</a>
                      {" | "}
                      <a className={`${linkCls} font-bold`} href={p.github} target="_blank" rel="noreferrer">GitHub</a>
                    </>
                  }
                />
                <ul className="ml-5 list-disc space-y-1">
                  {p.bullets.map((b) => (
                    <li key={b} className="text-justify">{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>

          <Section title="Education">
            <Row left="Netrokona Collectorate School" right="Present" />
            <p>Class 9 — Netrokona, Bangladesh</p>
          </Section>

          <Section title="Certifications">
            <Row
              left="• Complete Web Development Course, Batch 13 — Certificate of Completion with Excellence"
              right="Programming Hero | 2026"
            />
            <p className="ml-4">HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js and MongoDB.</p>
          </Section>

          <Section title="Languages">
            <p className="font-bold text-neutral-900">Fluent Bangla • Communicative English</p>
          </Section>
        </article>

        <div className="mt-8 flex flex-wrap justify-center gap-3 print:hidden">
          <PrintButton />
          <Link href="/projects" className="btn-ghost">View Projects</Link>
          <a href="/#contact" className="btn-ghost">Contact Me</a>
        </div>
      </section>
    </div>
  );
}
