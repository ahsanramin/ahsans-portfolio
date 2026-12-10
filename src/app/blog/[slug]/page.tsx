import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection } from "@/lib/api";
export const dynamic = "force-dynamic";
export default async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await getCollection("posts");
  const post = posts.find((p) => p.slug === slug || p.id === slug);
  if (!post) notFound();
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 md:px-8">
      <Link href="/blog" className="font-semibold text-emerald2">← All Articles</Link>
      <article className="card mt-6 p-6 md:p-10">
        <p className="text-sm font-medium text-emerald2">{String(post.date || "")}</p>
        <h1 className="mt-2 text-3xl font-extrabold">{String(post.title)}</h1>
        <div className="mt-6 grid gap-4 text-lg leading-relaxed">
          {String(post.body || post.excerpt || "").split("\n\n").map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </article>
    </section>
  );
}
