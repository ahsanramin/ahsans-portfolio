"use client";
import { useEffect, useRef, useState } from "react";

/** Animated counter that counts up once when scrolled into view. */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [n, setN] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(value); return; }
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      setN(0);
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1200);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

interface AssistantData {
  name: string; email: string; phone: string; github: string; location: string;
  projects: string[]; skills: string[]; services: string[];
}

function answer(q: string, d: AssistantData): string {
  const s = q.toLowerCase();
  if (/(project|work|portfolio|built)/.test(s))
    return `Ahsan has built ${d.projects.length} real projects: ${d.projects.join(", ")}. See the Selected Works section above for live links and case studies.`;
  if (/(skill|tech|stack|technology|language)/.test(s))
    return `His tech stack: ${d.skills.join(", ")}. Core focus: Next.js, React, Node.js, Express.js and MongoDB.`;
  if (/(service|build|hire|offer|website|dashboard|api|price|cost)/.test(s))
    return `Services include: ${d.services.join(", ")}. Send a message in the contact form with your idea to agree scope, timeline and price in writing.`;
  if (/(contact|email|phone|whatsapp|reach)/.test(s))
    return `Email: ${d.email} · Phone/WhatsApp: ${d.phone} · GitHub: ${d.github}`;
  if (/(school|education|study|certificate|course|class)/.test(s))
    return "Ahsan is a Class 9 student at Netrokona Collectorate School. He completed the Programming Hero Complete Web Development Course (Batch 13) with a Certificate of Completion with Excellence.";
  if (/(location|where|based|country)/.test(s))
    return `Based in ${d.location}, working remotely with clients everywhere.`;
  if (/(available|availability|open)/.test(s))
    return "Yes — Ahsan is available for new projects. Use the contact form below to start.";
  if (/(hello|hi|hey)/.test(s))
    return `Hello! Ask me about ${d.name.split(" ")[0]}'s projects, skills, services or contact details.`;
  return "I can answer about projects, skills, services, certification, availability and contact details. Try one of the quick questions below.";
}

/** Simple rule-based portfolio assistant — answers from real portfolio data, no AI. */
export function PortfolioAssistant({ data }: { data: AssistantData }) {
  const [log, setLog] = useState<{ from: "bot" | "user"; text: string }[]>([
    { from: "bot", text: `Hi! I'm a simple rule-based assistant (not AI). Ask about ${data.name.split(" ")[0]}'s projects, skills, services or contact details.` },
  ]);
  const [input, setInput] = useState("");
  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setLog((l) => [...l, { from: "user", text }, { from: "bot", text: answer(text, data) }]);
    setInput("");
  };
  const quick = ["What projects has he built?", "What are his skills?", "What services does he offer?", "How can I contact him?"];
  return (
    <div className="card mx-auto max-w-3xl overflow-hidden">
      <div className="flex items-center gap-3 border-b border-emerald-600/20 px-6 py-4 dark:border-white/10">
        <span className="logo-mark !h-11 !w-11">💬</span>
        <div>
          <p className="font-extrabold">Portfolio Assistant</p>
          <p className="text-sm text-emerald2">● Online — rule-based answers from real portfolio data (not AI)</p>
        </div>
      </div>
      <div className="grid max-h-80 gap-3 overflow-y-auto px-6 py-5" aria-live="polite">
        {log.map((m, i) => (
          <p key={i} className={m.from === "user"
            ? "ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-r from-emerald-600 to-emerald-500 px-4 py-2.5 font-medium text-white"
            : "mr-auto max-w-[85%] rounded-2xl rounded-bl-md border border-emerald-600/25 bg-emerald-500/10 px-4 py-2.5 leading-relaxed dark:border-white/15"}>
            {m.text}
          </p>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 px-6 pb-3">
        {quick.map((q) => <button key={q} onClick={() => ask(q)} className="chip transition hover:-translate-y-0.5">{q}</button>)}
      </div>
      <form className="flex gap-2 px-6 pb-6" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
        <input className="input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about projects, skills, services..." aria-label="Ask the portfolio assistant" />
        <button className="btn-primary shrink-0 !px-5">Send</button>
      </form>
    </div>
  );
}

/** Rotating role line (Rifad/Saidee/Khalid idea) — honest roles only. */
export function RoleRotator() {
  const roles = ["Full-Stack Developer", "Next.js & React Builder", "Dashboard & API Developer", "Premium UI Craftsman"];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!document.hidden) setI((v) => (v + 1) % roles.length); }, 2600);
    return () => clearInterval(id);
  }, []);
  return <span className="role-rotator" aria-live="polite">{roles[i]}<span className="caret" aria-hidden="true" /></span>;
}

/** Scroll-reveal wrapper: adds .revealed once visible. */
export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("revealed"); return; }
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { el.classList.add("revealed"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/** Reading progress bar + back-to-top (SaaS polish). */
export function ScrollChrome() {
  const [p, setP] = useState(0); const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const on = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setP(max > 0 ? h.scrollTop / max : 0); setShow(h.scrollTop > 700); }); };
    on(); addEventListener("scroll", on, { passive: true }); return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return (<>
    <div className="scroll-progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />
    {show && <button className="back-top" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>↑</button>}
  </>);
}
