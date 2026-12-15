import { getCollection } from "@/lib/api";
import { ProjectCard, ProjectExplorer } from "@/components/ui";
export const revalidate = 60;
export default async function ProjectsPage() {
  const projects = await getCollection("projects");
  const byOrder = [...projects].sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
  const selected = byOrder.filter((p) => ["yes", "true", "1"].includes(String(p.featured ?? "").toLowerCase()) || String(p.tier ?? "").toLowerCase() === "featured");
  const featured = (selected.length ? [...selected, ...byOrder.filter((p) => !selected.includes(p))] : byOrder).slice(0, 5);
  const more = byOrder.filter((p) => !featured.includes(p));
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <p className="index-pill">03 / PROJECTS</p>
      <h1 className="section-title mt-3">Featured <span className="gold-text">Case Studies</span></h1>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">Real full-stack projects with real users — school systems, dashboards and booking platforms.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
      <h2 className="section-title mt-16">More <span className="gold-text">Projects</span></h2>
      <p className="mt-3 text-slate-600 dark:text-slate-300">All {projects.length} projects are on this page — search or filter the remaining projects by category and technology.</p>
      <div className="mt-8"><ProjectExplorer projects={more} /></div>
    </section>
  );
}
