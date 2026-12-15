import Link from "next/link";
import { getCollection } from "@/lib/api";
export const revalidate = 60;
export default async function BlogPage() {
  const posts = await getCollection("posts");
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <p className="index-pill">09 / BLOG</p>
      <h1 className="section-title mt-3">Blog & <span className="gold-text">Articles</span></h1>
      {posts.length === 0 ? <p className="card mt-8 p-8 text-center">No articles yet. Check back soon.</p> : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="card blog-card p-6">
              <p className="text-sm font-medium text-emerald2">{String(post.date || "")}</p>
              <h2 className="mt-2 text-xl font-bold">{String(post.title)}</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{String(post.excerpt)}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{String(post.tags || "").split(",").map((t) => t.trim()).filter(Boolean).map((t) => <span key={t} className="chip">{t}</span>)}</div>
              <Link href={`/blog/${post.slug || post.id}`} className="read-more mt-4 inline-block font-bold text-emerald2">Read article <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
