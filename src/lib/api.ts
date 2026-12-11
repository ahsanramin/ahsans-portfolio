import type { Item, Settings } from "./types";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://ahsans-portfolio-server.vercel.app" : "http://localhost:5000");

export const fallbackSettings: Settings = {
  name: "Ahsan Labib Ramin",
  headline: "Full-Stack Web Developer",
  tagline: "Next.js, React, Node.js, Express.js & MongoDB — premium websites, web apps, dashboards and APIs.",
  about: "Full-stack web developer from Netrokona, Bangladesh. Class 9 student at Netrokona Collectorate School and Programming Hero Complete Web Development Course (Batch 13) graduate with Certificate of Completion with Excellence.",
  location: "Netrokona, Bangladesh",
  photo: "/profile.jpg",
  email: "ahsanramin25@gmail.com", phone: "01791709212",
  facebook: "https://www.facebook.com/ahsanramin25/",
  linkedin: "https://www.linkedin.com/in/ahsan-labib-ramin/",
  instagram: "https://www.instagram.com/ahsanramin25/",
  github: "https://github.com/ahsanramin",
  availability: "Available for freelance projects", availabilityEnabled: "yes",
};

/** Server-side fetch from the portfolio server API (ISR-cached 60s; dashboard edits appear within a minute). */
export async function apiGet<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate: 60 } });
    const json = await res.json().catch(() => null);
    return json?.success ? (json.data as T) : fallback;
  } catch { return fallback; }
}

export async function getSettings(): Promise<Settings> {
  const s = await apiGet<Settings>("/api/settings", fallbackSettings);
  // Bundled local photo — external avatar/ImgBB URLs proved unreliable in hero.
  if (!s.photo || s.photo.includes("i.ibb.co/S4Q46kFP") || s.photo.includes("github.com/ahsanramin.png")) s.photo = "/profile.jpg";
  return s;
}
const PROJECT_IMAGES: Record<string, string> = {
  "netrokona-collectorate-school": "/projects/netrokona-collectorate-school.jpg",
  "oasis-biam-laboratory-school": "/projects/oasis-biam-laboratory-school.jpg",
  legalease: "/projects/legalease.jpg",
  docappoint: "/projects/docappoint.jpg",
  "book-vibe": "/projects/book-vibe.jpg",
  "hero-io": "/projects/hero-io.jpg",
  "ahsans-portfolio": "/projects/ahsans-portfolio.jpg",
  "github-issues-tracker": "/projects/github-issues-tracker.jpg",
  "english-janala": "/projects/english-janala.jpg",
  "fitness": "/projects/fitness.jpg",
  "job-application-tracker": "/projects/job-application-tracker.jpg",
  "green-earth": "/projects/green-earth.jpg",
  "knowledge-vault": "/projects/knowledge-vault.jpg",
  "hero-play-store": "/projects/hero-play-store.jpg",
  "hero-dev-portfolio": "/projects/hero-dev-portfolio.jpg",
  "payoo-mobile-bank": "/projects/payoo-mobile-bank.jpg",
  "techwave": "/projects/techwave.jpg",
  "bangladesh-2-0": "/projects/bangladesh-2-0.jpg",
  "teaverse": "/projects/teaverse.jpg",
  "assignment-07": "/projects/assignment-07.jpg",
  "traveling-point": "/projects/traveling-point.jpg",
  "ai-hub": "/projects/ai-hub.jpg",
  "digitools": "/projects/digitools.jpg",
  "bpl-dream-11": "/projects/bpl-dream-11.jpg",
  "g3-architects": "/projects/g3-architects.jpg",
};
export async function getCollection(name: string): Promise<Item[]> {
  let items = await apiGet<Item[]>(`/api/content/${name}`, []);
  if (name === "services") {
    for (const item of items) delete item.price;
  }
  if (name === "projects") {
    // Removed from the portfolio at the owner's request.
    const removed = new Set(["react-fundamentals", "foundation-program-assignment-1", "qurbanir-hat"]);
    items = items.filter((item) => !removed.has(String(item.id)) && item.title !== "React Fundamentals" && item.title !== "Foundation Program Assignment 1" && item.title !== "Qurbanir Hat");
    for (const item of items) {
      if (PROJECT_IMAGES[String(item.id)]) item.image = PROJECT_IMAGES[String(item.id)];
      if (String(item.id) === "digitools") item.liveUrl = "https://digi-tools-black.vercel.app/";
    }
  }
  return items;
}
