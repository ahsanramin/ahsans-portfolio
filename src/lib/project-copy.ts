import type { Item } from "./types";

/**
 * Rich project-writing layer (category kind + 2–3 sentence description +
 * four feature bullets). Dashboard data stays the source for title, tech,
 * links and image; this only enriches display copy for known projects and
 * supplements feature lists that have fewer than four bullets.
 */
const COPY: Record<string, { kind: string; description: string; features: string[]; challenges?: string; future?: string }> = {
  "netrokona-collectorate-school": {
    kind: "Full Stack",
    description:
      "A complete English-only web application for Netrokona Collectorate School, built and deployed as a real production system. Guardians can apply for admission online with document uploads, while the school manages notices, teachers, gallery, events and reviews from a role-based admin dashboard.",
    features: ["Online admission with document uploads", "Role-based admin dashboard", "Notices, teachers, gallery & events", "Website reviews with admin approval", "Google sign-in"],
  },
  "oasis-biam-laboratory-school": {
    kind: "Full Stack",
    description:
      "A full-stack school web application with a premium public frontend and an admin side for everyday school content. Admission applications, notices, teacher profiles and gallery photos are all managed through the dashboard instead of hard-coded pages.",
    features: ["Online admission system", "Admin dashboard", "Notices & teacher profiles", "Photo gallery management"],
  },
  legalease: {
    kind: "Full Stack",
    description:
      "A legal services platform that connects clients with lawyers through service listings and booking flows. Separate lawyer and client dashboards, secure authentication and role-based access keep each user's workspace focused and protected.",
    features: ["Lawyer & client dashboards", "Service listings and booking", "Secure authentication", "Role-based access"],
  },
  docappoint: {
    kind: "Full Stack",
    description:
      "A doctor appointment booking application where patients browse doctor profiles, check schedules and book a visit in a clear step-by-step flow. An admin panel manages doctors and appointments behind the scenes.",
    features: ["Doctor profiles & schedules", "Patient appointment booking", "Admin management panel", "Responsive booking flow"],
  },
  "book-vibe": {
    kind: "Frontend",
    description:
      "A book discovery app for browsing a catalog, opening rich detail pages and building a personal reading list. Search, wishlist state and a clean responsive layout make finding the next book fast on any screen.",
    features: ["Book catalog & search", "Reading list and wishlist", "Book detail pages", "Responsive reading experience"],
  },
  "hero-io": {
    kind: "Frontend",
    description:
      "An app-store style interface with searchable app listings, detail pages and an install / uninstall flow. Charts visualise app data while the layout stays fast and responsive from phone to desktop.",
    features: ["App listings & search", "Install / uninstall flow", "Data visualisation charts", "Responsive store layout"],
  },
  "ahsans-portfolio": {
    kind: "Full Stack",
    description:
      "This premium portfolio itself: a separate Next.js client and Express server with Google and email sign-in, a role-based dashboard, project image upload, blog, resume page and contact inbox — all managed without touching code.",
    features: ["Role-based admin dashboard", "Project image upload", "Google + email sign-in", "Resume & contact inbox"],
  },
};

const split = (v: unknown) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);

export function projectCopy(project: Item) {
  const known = COPY[String(project.id)] || COPY[String(project.title || "").toLowerCase().replace(/[^a-z0-9]+/g, "-")];
  const features = [...split(project.features)];
  for (const f of known?.features || []) if (!features.includes(f)) features.push(f);
  const fullStack = split(project.tech).some((t) => /node|express|mongo/i.test(t));
  return {
    kind: known?.kind || (fullStack ? "Full Stack" : "Frontend"),
    description: String(project.longDescription || known?.description || project.description || ""),
    features: features.slice(0, 4),
    challenges: String(project.challenges || known?.challenges || (fullStack
      ? "Keeping the client, server, authentication and database in sync while making every dashboard action role-safe, and verifying the exact live flow after each deployment instead of trusting a passing build."
      : "Making the interface fully responsive and readable in both themes, handling loading, empty and error states, and keeping search and detail navigation fast on a normal mobile connection.")),
    future: String(project.futurePlans || project.future || known?.future || (fullStack
      ? "Add richer analytics, email notifications and more automated tests, then keep improving performance and accessibility from real user feedback."
      : "Add more personalisation, better filtering and accessibility improvements, and expand the content from real user feedback.")),
  };
}
