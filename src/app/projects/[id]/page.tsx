import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection } from "@/lib/api";
import { projectCopy } from "@/lib/project-copy";
export const revalidate = 60;
export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const projects = await getCollection("projects");
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();
  const copy = projectCopy(project);
  const tech = String(project.tech || "").split(",").map((t) => t.trim()).filter(Boolean);
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 md:px-8">
      <Link href="/projects" className="font-semibold text-emerald2">← All Projects</Link>
      <div className="card mt-6 overflow-hidden">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img loading="lazy" decoding="async" src={String(project.image)} alt={String(project.title)} className="max-h-96 w-full object-cover" />
        ) : (
          <div className="premium-bg flex h-56 items-center justify-center px-6 text-center text-3xl font-extrabold text-white">{String(project.title)}</div>
        )}
        <div className="p-6 md:p-10">
          <span className="chip">{copy.kind} · {String(project.category || "Project")}</span>
          <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">{String(project.title)}</h1>
          <p className="mt-4 text-lg leading-relaxed">{copy.description}</p>
          {project.problem ? (<>
            <h2 className="case-h"><span>01</span>The Problem</h2>
            <p className="mt-2 leading-relaxed">{String(project.problem)}</p>
          </>) : null}
          {copy.features.length ? (<>
            <h2 className="case-h"><span>02</span>What I Built</h2>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {copy.features.map((f) => (
                <li key={f} className="flex gap-2"><span className="text-emerald2">✓</span>{f}</li>
              ))}
            </ul>
          </>) : null}
          {project.outcome ? (<>
            <h2 className="case-h"><span>03</span>The Outcome</h2>
            <p className="mt-2 leading-relaxed">{String(project.outcome)}</p>
          </>) : null}
          <h2 className="case-h"><span>04</span>Challenges Faced</h2>
          <p className="mt-2 leading-relaxed">{copy.challenges}</p>
          <h2 className="case-h"><span>05</span>Future Plans &amp; Improvements</h2>
          <p className="mt-2 leading-relaxed">{copy.future}</p>
          <h2 className="case-h"><span>06</span>Tech Stack</h2>
          <div className="mt-2 flex flex-wrap gap-2">{tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl ? <a href={String(project.liveUrl)} target="_blank" rel="noreferrer" className="btn-primary">Live Website ↗</a> : null}
            {project.githubUrl ? <a href={String(project.githubUrl)} target="_blank" rel="noreferrer" className="btn-ghost">GitHub Repository (Client) ↗</a> : null}
            <Link href="/contact" className="btn-ghost">Build Something Like This</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
