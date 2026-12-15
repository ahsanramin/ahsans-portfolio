"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard, Rocket, Zap, Blocks, Star, PenLine, GraduationCap, Compass,
  Mail, Users, Settings2, LogOut, Plus, Pencil, Trash2, Search, Sparkles,
  CheckCircle2, XCircle, Bell, ShieldCheck, Eye, Reply, ImagePlus, X,
  ArrowUpRight, Crown, Inbox, Globe, ChevronRight, CircleDot,
} from "lucide-react";
import { signOut } from "@/lib/auth-client";
import type { DashboardUser, Item, Message, Role, Settings } from "@/lib/types";

type Tab = "overview" | "projects" | "skills" | "services" | "testimonials" | "posts" | "experience" | "process" | "messages" | "users" | "settings";
interface DashboardData {
  me: DashboardUser; stats: Record<string, number>;
  projects: Item[]; skills: Item[]; services: Item[]; testimonials: Item[]; posts: Item[]; experience: Item[]; process: Item[];
  messages: Message[]; settings: Settings; users: DashboardUser[];
}

const FIELDS: Record<string, { key: string; label: string; textarea?: boolean }[]> = {
  projects: [
    { key: "title", label: "Title" }, { key: "category", label: "Category" },
    { key: "description", label: "Short Description", textarea: true },
    { key: "longDescription", label: "Long Description", textarea: true },
    { key: "tech", label: "Tech Stack (comma separated)" },
    { key: "liveUrl", label: "Live URL" }, { key: "githubUrl", label: "GitHub URL" },
    { key: "image", label: "Project Image" }, { key: "featured", label: "Featured on Homepage (yes/no — max 5 shown, in Display Order)" }, { key: "order", label: "Display Order (1, 2, 3...)" },
    { key: "features", label: "Key Features (comma separated, 3-5)", textarea: true },
    { key: "problem", label: "Case Study: The Problem", textarea: true },
    { key: "outcome", label: "Case Study: The Outcome", textarea: true },
  ],
  skills: [{ key: "name", label: "Skill Name" }, { key: "category", label: "Capability Group" }, { key: "logo", label: "Technology Logo (upload or paste logo URL — homepage My Tech Stack)" }, { key: "description", label: "What I can build with it", textarea: true }],
  services: [
    { key: "title", label: "Title" }, { key: "icon", label: "Icon (emoji)" },
    { key: "description", label: "Description", textarea: true }, { key: "deliverables", label: "Deliverables (comma separated)", textarea: true },
  ],
  testimonials: [
    { key: "name", label: "Client Name" }, { key: "role", label: "Client Role / Company" },
    { key: "quote", label: "Quote", textarea: true }, { key: "rating", label: "Rating (1-5)" }, { key: "image", label: "Client Photo" },
  ],
  posts: [
    { key: "title", label: "Title" }, { key: "slug", label: "Slug" },
    { key: "excerpt", label: "Excerpt", textarea: true }, { key: "body", label: "Body", textarea: true },
    { key: "date", label: "Date" }, { key: "tags", label: "Tags (comma separated)" }, { key: "image", label: "Cover Image" },
  ],
  experience: [
    { key: "title", label: "Title" }, { key: "organization", label: "Organization" },
    { key: "period", label: "Period" }, { key: "type", label: "Type (Experience/Education)" },
    { key: "description", label: "Description", textarea: true },
    { key: "link", label: "Related Project Link" }, { key: "linkLabel", label: "Link Label" },
  ],
  process: [
    { key: "step", label: "Step Number (01)" }, { key: "title", label: "Title" },
    { key: "description", label: "Description", textarea: true },
    { key: "deliverables", label: "Deliverables (comma separated)", textarea: true },
  ],
};
const TITLES: Record<string, string> = {
  projects: "Projects", skills: "Skills", services: "Services", testimonials: "Testimonials",
  posts: "Blog Posts", experience: "Experience & Education", process: "Client Process",
};
const TAB_ICONS: Record<Tab, typeof LayoutDashboard> = {
  overview: LayoutDashboard, projects: Rocket, skills: Zap, services: Blocks,
  testimonials: Star, posts: PenLine, experience: GraduationCap, process: Compass,
  messages: Mail, users: Users, settings: Settings2,
};
const STAT_ICONS: Record<string, typeof Rocket> = {
  projects: Rocket, skills: Zap, services: Blocks, testimonials: Star, posts: PenLine,
  experience: GraduationCap, process: Compass, messages: Mail, unread: Bell, users: Users,
};
const itemTitle = (item: Item) => String(item.title || item.name || item.id);
const isFeatured = (item: Item) => ["yes", "true", "1"].includes(String(item.featured ?? "").toLowerCase());

async function api(path: string, method = "GET", body?: unknown) {
  const res = await fetch(path, {
    method, headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = await res.json().catch(() => null);
  if (!json?.success) throw new Error(json?.message || `Request failed (${res.status})`);
  return json.data;
}

function ImageUploadField({ name, label, initial }: { name: string; label: string; initial: string }) {
  const [url, setUrl] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true); setUploadError("");
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const json = await res.json().catch(() => null);
      if (!json?.success) throw new Error(json?.message || `Upload failed (${res.status})`);
      setUrl(json.data.url);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed.");
    } finally { setBusy(false); }
  };
  return (
    <div>
      <label className="label">{label}</label>
      <input type="hidden" name={name} value={url} />
      <div className="dash-upload">
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="Uploaded preview" className="dash-upload-img" />
        ) : (
          <div className="dash-upload-empty"><ImagePlus size={30} /><span>No image yet</span></div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <label className={`btn-primary cursor-pointer !px-4 !py-2 text-sm ${busy ? "pointer-events-none opacity-60" : ""}`}>
            <ImagePlus size={16} /> {busy ? "Uploading..." : url ? "Change Image" : "Upload Image"}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" disabled={busy}
              onChange={(e) => { void onFile(e.target.files?.[0]); e.target.value = ""; }} />
          </label>
          {url && <button type="button" className="btn-danger" onClick={() => setUrl("")}><X size={15} /> Remove</button>}
        </div>
        <input className="input" placeholder="...or paste image URL" value={url} onChange={(e) => setUrl(e.target.value)} />
      </div>
      {uploadError && <p className="mt-2 text-sm font-medium text-rose-300">{uploadError}</p>}
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [tab, setTab] = useState<Tab>("overview");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<Item | null>(null);
  const [creating, setCreating] = useState(false);
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    try { setData(await api("/api/dashboard")); }
    catch { router.push("/login"); }
  }, [router]);
  useEffect(() => { void load(); }, [load]);

  const featuredCount = useMemo(
    () => (data?.projects || []).filter(isFeatured).length,
    [data],
  );

  if (!data) return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <div className="dash-loading">
        <span className="dash-spinner" />
        <p className="dossier-label">INDEX // CONTROL ROOM</p>
        <p className="font-display text-2xl font-extrabold">Loading your <span className="gold-text">premium dashboard...</span></p>
        <p className="text-white/80">Verifying your session and role access.</p>
      </div>
    </section>
  );

  const role: Role = data.me.role;
  const canEdit = role === "admin" || role === "editor";
  const canDelete = role === "admin";
  const tabs: { key: Tab; label: string; badge?: number }[] = [
    { key: "overview", label: "Overview" }, { key: "projects", label: "Projects", badge: data.projects.length },
    { key: "skills", label: "Skills", badge: data.skills.length }, { key: "services", label: "Services", badge: data.services.length },
    { key: "testimonials", label: "Testimonials", badge: data.testimonials.length }, { key: "posts", label: "Blog", badge: data.posts.length },
    { key: "experience", label: "Experience", badge: data.experience.length }, { key: "process", label: "Process", badge: data.process.length },
    { key: "messages", label: "Messages", badge: data.stats.unread || undefined },
    ...(role === "admin" ? [{ key: "users" as Tab, label: "Users", badge: data.users.length }, { key: "settings" as Tab, label: "Profile & Settings" }] : []),
  ];
  const activeLabel = tabs.find((t) => t.key === tab)?.label || "Dashboard";

  const go = (key: Tab) => { setTab(key); setEditing(null); setCreating(false); setQuery(""); };
  const run = async (fn: () => Promise<unknown>, success: string) => {
    setError(""); setNotice("");
    try { await fn(); setNotice(success); setEditing(null); setCreating(false); await load(); }
    catch (err) { setError(err instanceof Error ? err.message : "Something went wrong."); }
  };

  const pageHead = (kicker: string, title: React.ReactNode, extra?: React.ReactNode) => (
    <div className="dash-pagehead">
      <div>
        <p className="dossier-label">{kicker}</p>
        <h2 className="dash-page-title">{title}</h2>
      </div>
      {extra}
    </div>
  );

  const collectionTab = (name: keyof typeof FIELDS) => {
    const items = data[name as keyof DashboardData] as Item[];
    const q = query.trim().toLowerCase();
    const visible = q
      ? items.filter((item) => JSON.stringify(item).toLowerCase().includes(q))
      : items;
    const formItem = creating ? ({} as Item) : editing;
    const Icon = TAB_ICONS[name as Tab];
    return (
      <div>
        {pageHead(`CONTROL ROOM // ${TITLES[name].toUpperCase()}`,
          <>{TITLES[name]} <span className="dash-count">{items.length}</span></>,
          <div className="flex flex-wrap items-center gap-2">
            {name === "projects" && <span className="chip"><Star size={13} /> {featuredCount}/5 featured on homepage</span>}
            {canEdit && <button className="btn-primary !py-2.5" onClick={() => { setCreating(true); setEditing(null); }}><Plus size={17} /> Add New</button>}
          </div>)}
        <div className="dash-toolbar">
          <label className="dash-search">
            <Search size={17} aria-hidden="true" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${TITLES[name].toLowerCase()}...`} aria-label={`Search ${TITLES[name]}`} />
            {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={15} /></button>}
          </label>
          <span className="dash-toolbar-note">{visible.length} of {items.length} shown</span>
        </div>
        {!canEdit && <p className="dash-readonly"><Eye size={17} /> You have member (read-only) access. Ask the admin for editor access to make changes.</p>}
        {formItem && canEdit && (
          <form
            key={creating ? "new" : String(formItem.id)}
            className="card dash-panel dash-form mt-6 grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              const values = Object.fromEntries(new FormData(e.currentTarget).entries());
              if (name === "projects") {
                const wants = ["yes", "true", "1", "on"].includes(String(values.featured ?? "").toLowerCase());
                values.featured = wants ? "yes" : "no";
                values.tier = wants ? "featured" : "more";
                const others = (data.projects || []).filter((x) => x.id !== formItem.id && isFeatured(x));
                if (wants && others.length >= 5) { setError("Already 5 featured projects selected. Turn one off first — homepage shows max 5."); return; }
              }
              void run(
                () => api(`/api/content/${name}`, creating ? "POST" : "PUT", creating ? values : { ...values, id: formItem.id }),
                creating ? "Added successfully." : "Updated successfully.",
              );
            }}
          >
            <div className="dash-form-head">
              <span className="dash-form-icon"><Icon size={20} /></span>
              <div>
                <h3 className="font-display text-xl font-extrabold">{creating ? `Add ${TITLES[name].slice(0, -1)}` : `Edit: ${itemTitle(formItem)}`}</h3>
                <p className="text-sm opacity-75">Changes publish to the live portfolio after saving.</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {FIELDS[name].map((f) => (
                <div key={f.key} className={f.textarea || f.key === "image" || f.key === "logo" ? "md:col-span-2" : ""}>
                  {f.key === "image" || f.key === "logo"
                    ? <ImageUploadField name={f.key} label={f.label} initial={String(formItem[f.key] ?? "")} />
                    : (<>
                        <label className="label">{f.label}</label>
                        {f.textarea
                          ? <textarea name={f.key} rows={4} className="input" defaultValue={String(formItem[f.key] ?? "")} />
                          : <input name={f.key} className="input" defaultValue={String(formItem[f.key] ?? "")} />}
                      </>)}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="btn-primary !py-2.5"><CheckCircle2 size={17} /> {creating ? "Add" : "Save Changes"}</button>
              <button type="button" className="btn-ghost !py-2.5" onClick={() => { setCreating(false); setEditing(null); }}><X size={16} /> Cancel</button>
            </div>
          </form>
        )}
        <div className="mt-6 grid gap-4">
          {visible.length === 0 && (
            <div className="dash-empty">
              <span className="dash-empty-icon"><Sparkles size={28} /></span>
              <p className="mt-3 font-display text-xl font-extrabold">{items.length === 0 ? "Nothing here yet" : "No matches found"}</p>
              <p className="mt-1 opacity-80">{items.length === 0 ? (canEdit ? "Click “Add New” to create the first one." : "New content will appear here.") : "Try a different search word."}</p>
            </div>
          )}
          {visible.map((item, i) => (
            <div key={item.id} className="card dash-row">
              <span className="dash-row-no">{String(i + 1).padStart(2, "0")}</span>
              {typeof (item.logo || item.image) === "string" && (item.logo || item.image) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={String(item.logo || item.image)} alt="" className="dash-row-thumb" loading="lazy" />
              ) : (
                <span className="dash-row-icon"><Icon size={20} /></span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg font-extrabold">{itemTitle(item)}</p>
                <p className="truncate text-sm opacity-70">{String(item.category || item.organization || item.role || item.date || item.level || item.description || "")}</p>
                {name === "projects" && isFeatured(item) && <span className="chip mt-2"><Star size={12} /> Featured on homepage</span>}
              </div>
              <div className="flex flex-wrap gap-2">
                {name === "projects" && canEdit && (() => { const isF = isFeatured(item); return (
                  <button className={isF ? "btn-primary !px-4 !py-2 text-sm" : "btn-ghost !px-4 !py-2 text-sm"} aria-pressed={isF}
                    onClick={() => {
                      const others = data.projects.filter((x) => x.id !== item.id && isFeatured(x));
                      if (!isF && others.length >= 5) { setError("Already 5 featured projects selected. Turn one off first — homepage shows max 5."); return; }
                      void run(() => api(`/api/content/projects`, "PUT", { ...item, featured: isF ? "no" : "yes", tier: isF ? "more" : "featured" }), isF ? "Removed from featured." : "Featured on homepage (max 5, in Display Order).");
                    }}><Star size={15} fill={isF ? "currentColor" : "none"} /> {isF ? "Featured" : "Feature"}</button>); })()}
                {canEdit && <button className="btn-ghost !px-4 !py-2 text-sm" onClick={() => { setEditing(item); setCreating(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}><Pencil size={15} /> Edit</button>}
                {canDelete && (
                  <button className="btn-danger" onClick={() => {
                    if (window.confirm(`Delete “${itemTitle(item)}”? This cannot be undone.`))
                      void run(() => api(`/api/content/${name}`, "DELETE", { id: item.id }), "Deleted successfully.");
                  }}><Trash2 size={15} /> Delete</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="dash-shell mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-[300px_1fr] md:px-8 md:py-10">
      <aside className="card dash-sidebar h-fit p-5">
        <div className="dash-profile">
          <p className="dossier-label mb-3">INDEX // CONTROL ROOM</p>
          <div className="flex items-center gap-3">
            {data.me.image
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={data.me.image} alt={data.me.name} className="dash-avatar h-16 w-16 rounded-full object-cover" />
              : <span className="dash-avatar dash-avatar-fallback">{data.me.name.charAt(0)}</span>}
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-extrabold leading-tight">{data.me.name}</p>
              <p className="break-all text-sm text-white/75">{data.me.email}</p>
              <span className="chip mt-2 capitalize"><ShieldCheck size={13} /> {role} access</span>
            </div>
          </div>
          <div className="dash-profile-stats">
            <span><b>{data.projects.length}</b> Projects</span>
            <span><b>{featuredCount}/5</b> Featured</span>
            <span><b>{data.stats.unread || 0}</b> Unread</span>
          </div>
        </div>
        <p className="dash-nav-label">Menu</p>
        <nav className="dash-nav-scroll grid gap-1.5" aria-label="Dashboard">
          {tabs.map((t) => {
            const Icon = TAB_ICONS[t.key];
            return (
              <button key={t.key} onClick={() => go(t.key)} aria-current={tab === t.key ? "page" : undefined}
                className={`dash-nav-btn ${tab === t.key ? "active" : ""}`}>
                <Icon size={18} aria-hidden="true" />
                <span className="flex-1">{t.label}</span>
                {t.badge !== undefined && <span className="dash-nav-badge">{t.badge}</span>}
                <ChevronRight size={15} className="dash-nav-chev" aria-hidden="true" />
              </button>
            );
          })}
        </nav>
        <div className="dash-side-actions">
          <Link href="/" className="btn-ghost w-full !py-2.5"><Globe size={16} /> View Live Site <ArrowUpRight size={15} /></Link>
          <button className="btn-ghost w-full !py-2.5" onClick={async () => { await signOut(); router.push("/login"); router.refresh(); }}><LogOut size={16} /> Sign Out</button>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="dash-topbar">
          <div className="min-w-0">
            <p className="dossier-label">DASHBOARD // {activeLabel.toUpperCase()}</p>
            <p className="dash-topbar-title">{activeLabel}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow"><span className="pulse-dot h-2 w-2 rounded-full bg-rose-400" /> System online</span>
            <button type="button" className="dash-bell" aria-label={`Messages, ${data.stats.unread || 0} unread`} onClick={() => go("messages")}>
              <Bell size={18} />
              {!!data.stats.unread && <span className="dash-bell-dot">{data.stats.unread}</span>}
            </button>
            {data.me.image
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={data.me.image} alt={data.me.name} className="dash-topbar-avatar" />
              : <span className="dash-topbar-avatar dash-avatar-fallback">{data.me.name.charAt(0)}</span>}
          </div>
        </div>

        {notice && <p className="dash-alert dash-alert-ok mb-4" role="status"><CheckCircle2 size={18} /> {notice}</p>}
        {error && <p className="dash-alert dash-alert-err mb-4" role="alert"><XCircle size={18} /> {error}</p>}

        {tab === "overview" && (
          <div>
            <div className="dash-hero">
              <p className="dossier-label">THE BUILDER // DASHBOARD</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold md:text-4xl">Welcome, <span className="gold-text">{data.me.name.split(" ")[0]}</span></h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-white/85">Role: <b className="capitalize">{role}</b>
              {role === "admin" && " — full access: add, edit, delete everything, manage users and settings."}
              {role === "editor" && " — you can add and edit content (deleting and user management are admin-only)."}
              {role === "member" && " — read-only access to the dashboard."}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="eyebrow"><CircleDot size={14} /> {featuredCount}/5 homepage featured</span>
                <span className="chip">Next.js · MongoDB · Better Auth</span>
                {canEdit && <button type="button" className="btn-primary !px-5 !py-2 text-sm" onClick={() => { go("projects"); setCreating(true); }}><Plus size={16} /> New Project</button>}
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Object.entries(data.stats).map(([key, value]) => {
                const Icon = STAT_ICONS[key] || Sparkles;
                const target = (key === "unread" ? "messages" : key) as Tab;
                const clickable = tabs.some((t) => t.key === target);
                return (
                  <button key={key} type="button" disabled={!clickable} onClick={() => clickable && go(target)}
                    className="card dash-stat" aria-label={`${key}: ${value}${clickable ? ", open" : ""}`}>
                    <span className="dash-stat-icon"><Icon size={22} /></span>
                    <span className="dash-stat-num">{value}</span>
                    <span className="dash-stat-label">{key}</span>
                    {clickable && <span className="dash-stat-open">Open <ArrowUpRight size={13} /></span>}
                  </button>
                );
              })}
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <div className="card dash-panel">
                <div className="dash-panel-head">
                  <h3 className="font-display text-xl font-extrabold"><Star size={19} className="dash-inline-icon" /> Homepage Featured</h3>
                  <button type="button" className="dash-text-link" onClick={() => go("projects")}>Manage <ArrowUpRight size={14} /></button>
                </div>
                <div className="mt-4 grid gap-2.5">
                  {data.projects.filter(isFeatured).slice(0, 5).map((p, i) => (
                    <div key={p.id} className="dash-mini-row">
                      <span className="dash-row-no">{String(i + 1).padStart(2, "0")}</span>
                      <span className="min-w-0 flex-1 truncate font-bold">{itemTitle(p)}</span>
                      <Star size={15} fill="currentColor" className="dash-star" />
                    </div>
                  ))}
                  {featuredCount === 0 && <p className="opacity-75">No featured project selected yet — homepage falls back to the first 5 by Display Order.</p>}
                </div>
              </div>
              <div className="card dash-panel">
                <div className="dash-panel-head">
                  <h3 className="font-display text-xl font-extrabold"><Inbox size={19} className="dash-inline-icon" /> Latest Messages</h3>
                  <button type="button" className="dash-text-link" onClick={() => go("messages")}>Inbox <ArrowUpRight size={14} /></button>
                </div>
                <div className="mt-4 grid gap-2.5">
                  {data.messages.slice(0, 4).map((m) => (
                    <div key={m.id} className="dash-mini-row">
                      <span className={`dash-msg-dot ${m.read ? "" : "unread"}`} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-bold">{m.subject}</span>
                        <span className="block truncate text-sm opacity-70">{m.name} · {new Date(m.createdAt).toLocaleDateString()}</span>
                      </span>
                      {!m.read && <span className="chip">New</span>}
                    </div>
                  ))}
                  {data.messages.length === 0 && <p className="opacity-75">No messages yet. Contact-form submissions will appear here.</p>}
                </div>
              </div>
            </div>
          </div>
        )}

        {(["projects", "skills", "services", "testimonials", "posts", "experience", "process"] as const).includes(tab as never) && collectionTab(tab as keyof typeof FIELDS)}

        {tab === "messages" && (
          <div>
            {pageHead("COMMUNICATIONS DOSSIER", <>Messages <span className="gold-text">Inbox</span> <span className="dash-count">{data.messages.length}</span></>,
              !!data.stats.unread && <span className="chip"><Bell size={13} /> {data.stats.unread} unread</span>)}
            <div className="mt-6 grid gap-4">
              {data.messages.length === 0 && (
                <div className="dash-empty">
                  <span className="dash-empty-icon"><Inbox size={28} /></span>
                  <p className="mt-3 font-display text-xl font-extrabold">No messages yet</p>
                  <p className="mt-1 opacity-80">Contact-form submissions will appear here.</p>
                </div>
              )}
              {data.messages.map((m) => (
                <div key={m.id} className={`card dash-row dash-message ${m.read ? "is-read" : "is-unread"}`}>
                  <span className="dash-row-icon"><Mail size={20} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-extrabold">{m.subject} {!m.read && <span className="chip ml-1">New</span>}</p>
                    <p className="text-sm opacity-70">{m.name} · {m.email} · {new Date(m.createdAt).toLocaleString()}</p>
                    <p className="mt-3 whitespace-pre-wrap leading-relaxed">{m.body}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {canEdit && <button className="btn-ghost !px-4 !py-2 text-sm" onClick={() => void run(() => api("/api/messages", "PATCH", { id: m.id, read: !m.read }), "Message updated.")}><Eye size={15} /> {m.read ? "Mark Unread" : "Mark Read"}</button>}
                    <a className="btn-ghost !px-4 !py-2 text-sm" href={`mailto:${m.email}`}><Reply size={15} /> Reply</a>
                    {canDelete && <button className="btn-danger" onClick={() => { if (window.confirm("Delete this message?")) void run(() => api("/api/messages", "DELETE", { id: m.id }), "Message deleted."); }}><Trash2 size={15} /> Delete</button>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "users" && role === "admin" && (
          <div>
            {pageHead("ACCESS CONTROL // ROLES", <>Users & <span className="gold-text">Roles</span> <span className="dash-count">{data.users.length}</span></>)}
            <form className="card dash-panel dash-form mt-6 grid gap-4 md:grid-cols-2" onSubmit={(e) => {
              e.preventDefault();
              const values = Object.fromEntries(new FormData(e.currentTarget).entries());
              void run(() => api("/api/users", "POST", values), "User created.");
              e.currentTarget.reset();
            }}>
              <div className="dash-form-head md:col-span-2">
                <span className="dash-form-icon"><Users size={20} /></span>
                <div><h3 className="font-display text-xl font-extrabold">Add User</h3><p className="text-sm opacity-75">Admin = full access · Editor = add &amp; edit · Member = read-only.</p></div>
              </div>
              <div><label className="label">Name</label><input name="name" required className="input" /></div>
              <div><label className="label">Email</label><input name="email" type="email" required className="input" /></div>
              <div><label className="label">Password</label><input name="password" type="password" required minLength={8} className="input" /></div>
              <div><label className="label">Role</label>
                <select name="role" className="input" defaultValue="member">
                  <option value="admin">Admin — full access</option>
                  <option value="editor">Editor — add & edit</option>
                  <option value="member">Member — read-only</option>
                </select>
              </div>
              <button className="btn-primary !py-2.5 md:col-span-2"><Plus size={17} /> Create User</button>
            </form>
            <div className="mt-6 grid gap-4">
              {data.users.map((u) => (
                <div key={u.id} className="card dash-row">
                  {u.image
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={u.image} alt={u.name} className="dash-row-thumb dash-row-thumb-round" />
                    : <span className="dash-row-icon dash-avatar-fallback">{u.name.charAt(0)}</span>}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-lg font-extrabold">{u.name} {u.id === data.me.id && <span className="chip ml-1"><Crown size={12} /> You</span>}</p>
                    <p className="truncate text-sm opacity-70">{u.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select className="input !w-auto !py-2 capitalize" value={u.role} disabled={u.id === data.me.id} aria-label={`Role for ${u.email}`}
                      onChange={(e) => void run(() => api("/api/users", "PUT", { id: u.id, role: e.target.value }), "Role updated.")}>
                      <option value="admin">Admin</option><option value="editor">Editor</option><option value="member">Member</option>
                    </select>
                    {u.id !== data.me.id && (
                      <button className="btn-danger" onClick={() => { if (window.confirm(`Delete user ${u.email}?`)) void run(() => api("/api/users", "DELETE", { id: u.id }), "User deleted."); }}><Trash2 size={15} /> Delete</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "settings" && role === "admin" && (
          <div>
            {pageHead("DOSSIER // SITE IDENTITY", <>Profile & <span className="gold-text">Site Settings</span></>)}
            <form className="card dash-panel dash-form mt-6 grid gap-4 md:grid-cols-2" onSubmit={(e) => {
              e.preventDefault();
              const values = Object.fromEntries(new FormData(e.currentTarget).entries());
              void run(() => api("/api/settings", "PUT", values), "Settings saved. The public site is updated.");
            }}>
              <div className="dash-form-head md:col-span-2">
                <span className="dash-form-icon"><Settings2 size={20} /></span>
                <div><h3 className="font-display text-xl font-extrabold">Site Identity</h3><p className="text-sm opacity-75">Name, photo, tagline and contact details shown across the portfolio.</p></div>
              </div>
              {(Object.keys(data.settings) as (keyof Settings)[]).map((key) => (
                <div key={key} className={key === "about" || key === "tagline" || key === "photo" ? "md:col-span-2" : ""}>
                  {key === "photo"
                    ? <ImageUploadField name={key} label="Profile Photo" initial={data.settings[key]} />
                    : (<>
                        <label className="label capitalize">{key}</label>
                        {key === "about" || key === "tagline"
                          ? <textarea name={key} rows={4} className="input" defaultValue={data.settings[key]} />
                          : <input name={key} className="input" defaultValue={data.settings[key]} />}
                      </>)}
                </div>
              ))}
              <button className="btn-primary !py-2.5 md:col-span-2"><CheckCircle2 size={17} /> Save Settings</button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
