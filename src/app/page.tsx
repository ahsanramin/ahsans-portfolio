import Link from "next/link";
import { getCollection, getSettings } from "@/lib/api";
import { ContactForm, ProjectCard } from "@/components/ui";

export const dynamic = "force-dynamic";

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div>
      <p className="index-pill">{index} / {title.toUpperCase()}</p>
      <h2 className="section-title mt-3">{title.split(" ").slice(0, -1).join(" ")} <span className="gold-text">{title.split(" ").slice(-1)}</span></h2>
    </div>
  );
}

const bullets = (value: unknown) => String(value || "").split(",").map((v) => v.trim()).filter(Boolean);

export default async function HomePage() {
  const [s, projects, skills, services, testimonials, posts, experience, process] = await Promise.all([
    getSettings(), getCollection("projects"), getCollection("skills"), getCollection("services"),
    getCollection("testimonials"), getCollection("posts"), getCollection("experience"), getCollection("process"),
  ]);
  const byOrder = [...projects].sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
  const featuredProjects = byOrder.filter((p) => p.tier === "featured" || p.featured === "yes");
  const moreProjects = byOrder.filter((p) => !featuredProjects.includes(p));
  const skillGroups = Array.from(new Set(skills.map((x) => String(x.category || "Skills"))));
  const techStrip = ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Better Auth", "REST APIs", "Vercel"];

  return (
    <div>
      {/* HERO — server-rendered, no splash/blank first paint */}
      <section className="premium-bg text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 md:grid-cols-[1.15fr_.85fr] md:px-8 md:pb-28 md:pt-24">
          <div>
            {s.availabilityEnabled !== "no" && <span className="eyebrow rise"><span className="pulse-dot h-2.5 w-2.5 rounded-full bg-emerald-400" /> {s.availability}</span>}
            <h1 className="rise rise-1 mt-6 text-[2.7rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[5.2rem]">
              Hi, I&apos;m <span className="gold-text">{s.name}</span>
            </h1>
            <p className="rise rise-2 mt-5 text-xl font-bold md:text-[1.7rem] md:leading-snug">{s.headline}</p>
            <p className="rise rise-2 mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{s.tagline}</p>
            <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
              <Link href="/projects" className="btn-primary">View My Work →</Link>
              <Link href="/contact" className="btn-ghost !border-white/40 text-white">Hire Me</Link>
              <a href={s.github} target="_blank" rel="noreferrer" className="btn-ghost !border-white/40 text-white">GitHub ↗</a>
            </div>
            <div className="rise rise-4 mt-11 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
              {[[`${projects.length}`, "Real Projects"], [`${skills.length}`, "Technologies"], ["Batch 13", "Programming Hero"]].map(([n, l]) => (
                <div key={l} className="stat-glass">
                  <p className="gold-text text-2xl font-extrabold sm:text-3xl">{n}</p><p className="text-sm text-white/80">{l}</p>
                </div>
              ))}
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
        <div className="overflow-hidden border-t border-white/10 py-3" aria-hidden="true">
          <div className="marquee-track flex w-max gap-10 whitespace-nowrap px-4 font-display text-base font-bold tracking-wide text-white/75">
            {[...techStrip, ...techStrip].map((t, i) => <span key={i}>{t} <span className="text-gold">✦</span></span>)}
          </div>
        </div>
      </section>

      {/* 01 / ABOUT */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <SectionLabel index="01" title="About Me" />
        <div className="card mt-6 p-6 md:p-10">
          <p className="text-lg leading-relaxed">{s.about}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Class 9 · Netrokona Collectorate School", "Main Founder & Developer — School Website", "Programming Hero Batch 13 — Excellence", "Netrokona, Bangladesh"].map((b) => <span key={b} className="chip">{b}</span>)}
          </div>
        </div>
      </section>

      {/* 02 / SERVICES */}
      <section className="band mx-auto my-6 w-[calc(100%-1.5rem)] rounded-[2.5rem] max-w-7xl px-4 py-8 md:px-8">
        <SectionLabel index="02" title="My Services" />
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((svc) => (
            <div key={svc.id} className="card flex flex-col p-6">
              <p className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-navy via-emerald-700 to-gold text-3xl shadow-glow">{String(svc.icon || "✨")}</p>
              <h3 className="mt-3 text-lg font-bold">{String(svc.title)}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(svc.description)}</p>
              <ul className="mt-3 flex-1 space-y-1.5 text-sm">
                {bullets(svc.deliverables).map((d) => <li key={d} className="flex gap-2"><span className="text-emerald2">✓</span>{d}</li>)}
              </ul>
              {svc.price ? <p className="gold-text mt-4 text-lg font-extrabold">{String(svc.price)}</p> : null}
            </div>
          ))}
        </div>
      </section>

      {/* 03 / FEATURED PROJECTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <SectionLabel index="03" title="Featured Projects" />
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(featuredProjects.length ? featuredProjects : byOrder.slice(0, 3)).map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </section>

      {/* 04 / MORE PROJECTS */}
      {moreProjects.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionLabel index="04" title="More Projects" />
            <Link href="/projects" className="btn-ghost !py-2">Search & Filter All →</Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </section>
      )}

      {/* 05 / SKILLS — grouped capabilities, no percentage bars */}
      <section className="band mx-auto my-6 w-[calc(100%-1.5rem)] rounded-[2.5rem] max-w-7xl px-4 py-16 md:px-8">
        <SectionLabel index="05" title="Skills & Capabilities" />
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group} className="card p-6">
              <h3 className="text-lg font-extrabold"><span className="gold-text">{group}</span></h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.filter((x) => x.category === group).map((skill) => (
                  <span key={skill.id} className="chip !px-3.5 !py-1.5 !text-sm" title={String(skill.description || "")}>{String(skill.name)}</span>
                ))}
              </div>
              {skills.filter((x) => x.category === group && x.description).slice(0, 2).map((skill) => (
                <p key={skill.id} className="mt-3 text-sm text-slate-600 dark:text-slate-300"><b>{String(skill.name)}:</b> {String(skill.description)}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 06 / PROCESS */}
      {process.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
          <SectionLabel index="06" title="Client Process" />
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[...process].sort((a, b) => String(a.step).localeCompare(String(b.step))).map((step) => (
              <div key={step.id} className="card p-6">
                <p className="gold-text font-mono text-5xl font-extrabold">{String(step.step || "")}</p>
                <h3 className="mt-2 text-lg font-bold">{String(step.title)}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{String(step.description)}</p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {bullets(step.deliverables).map((d) => <li key={d} className="flex gap-2"><span className="text-emerald2">✓</span>{d}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 07 / JOURNEY */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <SectionLabel index="07" title="Journey & Education" />
        <div className="relative mt-8 grid gap-6 border-l-2 border-emerald2/30 pl-6 md:ml-4">
          {experience.map((e) => (
            <div key={e.id} className="card relative p-6">
              <span className="absolute -left-[33px] top-7 h-4 w-4 rounded-full border-2 border-white bg-gold dark:border-navy" />
              <span className="chip">{String(e.type || "Experience")}</span>
              <h3 className="mt-3 text-lg font-bold">{String(e.title)}</h3>
              <p className="font-medium text-emerald2">{String(e.organization)} · {String(e.period)}</p>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(e.description)}</p>
              {e.link ? <Link href={String(e.link)} className="mt-3 inline-block font-bold text-emerald2">{String(e.linkLabel || "View related project")} →</Link> : null}
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS — only real ones */}
      {true && (
        <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
          <SectionLabel index="08" title="Client Testimonials" />
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.length === 0 && <div className="card p-8 text-center text-slate-600 dark:text-slate-300 sm:col-span-2 lg:col-span-3">Real client testimonials will appear here as projects are delivered. No fake reviews — ever.</div>}
            {testimonials.map((t) => (
              <figure key={t.id} className="card p-6">
                <p className="text-gold">{"★".repeat(Math.min(5, Number(t.rating) || 5))}</p>
                <blockquote className="mt-2">“{String(t.quote)}”</blockquote>
                <figcaption className="mt-4 font-bold">{String(t.name)}<span className="block text-sm font-medium text-slate-500">{String(t.role || "")}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* BLOG */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionLabel index="09" title="Latest Articles" />
          <Link href="/blog" className="btn-ghost !py-2">All Articles →</Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <article key={post.id} className="card p-6">
              <p className="text-sm font-medium text-emerald2">{String(post.date || "")}</p>
              <h3 className="mt-2 text-lg font-bold">{String(post.title)}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(post.excerpt)}</p>
              <Link href={`/blog/${post.slug || post.id}`} className="mt-4 inline-block font-bold text-emerald2">Read more →</Link>
            </article>
          ))}
        </div>
      </section>

      {/* 10 / CONTACT */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <SectionLabel index="10" title="Contact Me" />
        <div className="mt-6 grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <div className="card p-6 md:p-8">
            {s.availabilityEnabled !== "no" && <p className="text-lg font-semibold">● {s.availability}</p>}
            <div className="mt-4 grid gap-3">
              <a href={`mailto:${s.email}`} className="btn-ghost justify-start">✉️ {s.email}</a>
              <a href={`https://wa.me/88${s.phone}`} target="_blank" rel="noreferrer" className="btn-ghost justify-start">💬 WhatsApp: {s.phone}</a>
              <a href={s.linkedin} target="_blank" rel="noreferrer" className="btn-ghost justify-start">LinkedIn ↗</a>
              <a href={s.facebook} target="_blank" rel="noreferrer" className="btn-ghost justify-start">Facebook ↗</a>
              <a href={s.instagram} target="_blank" rel="noreferrer" className="btn-ghost justify-start">Instagram ↗</a>
              <a href={s.github} target="_blank" rel="noreferrer" className="btn-ghost justify-start">GitHub ↗</a>
            </div>
            <p className="mt-4 text-slate-600 dark:text-slate-300">📍 {s.location}</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
