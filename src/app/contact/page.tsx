import { getSettings } from "@/lib/api";
import { ContactForm } from "@/components/ui";
export const dynamic = "force-dynamic";
export default async function ContactPage() {
  const s = await getSettings();
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <p className="index-pill">10 / CONTACT</p>
      <h1 className="section-title mt-3">Contact <span className="gold-text">Me</span></h1>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{s.availability}. Tell me about your project and I will reply as soon as possible.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
        <div className="card p-6 md:p-8">
          <div className="grid gap-3">
            <a href={`mailto:${s.email}`} className="btn-ghost justify-start">✉️ {s.email}</a>
            <a href={`https://wa.me/88${s.phone}`} target="_blank" rel="noreferrer" className="btn-ghost justify-start">💬 WhatsApp: {s.phone}</a>
            <a href={s.linkedin} target="_blank" rel="noreferrer" className="btn-ghost justify-start">LinkedIn ↗</a>
            <a href={s.facebook} target="_blank" rel="noreferrer" className="btn-ghost justify-start">Facebook ↗</a>
            <a href={s.instagram} target="_blank" rel="noreferrer" className="btn-ghost justify-start">Instagram ↗</a>
            <a href={s.github} target="_blank" rel="noreferrer" className="btn-ghost justify-start">GitHub ↗</a>
          </div>
          <p className="mt-4">📍 {s.location}</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
