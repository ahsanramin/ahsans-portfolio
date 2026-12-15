"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
  skills: [{ key: "name", label: "Skill Name" }, { key: "category", label: "Capability Group" }, { key: "description", label: "What I can build with it", textarea: true }],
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
const itemTitle = (item: Item) => String(item.title || item.name || item.id);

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
      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="Uploaded preview" className="mb-3 h-40 w-full rounded-2xl border border-emerald-500/30 object-cover shadow-premium" />
      )}
      <div className="flex flex-wrap items-center gap-2">
        <label className={`btn-ghost cursor-pointer !px-4 !py-2 text-sm ${busy ? "pointer-events-none opacity-60" : ""}`}>
          {busy ? "Uploading..." : url ? "Change Image" : "Upload Image"}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" disabled={busy}
            onChange={(e) => { void onFile(e.target.files?.[0]); e.target.value = ""; }} />
        </label>
        {url && <button type="button" className="btn-danger" onClick={() => setUrl("")}>Remove</button>}
      </div>
      <input className="input mt-2" placeholder="...or paste image URL" value={url} onChange={(e) => setUrl(e.target.value)} />
      {uploadError && <p className="mt-2 text-sm font-medium text-red-600 dark:text-red-300">{uploadError}</p>}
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

  const load = useCallback(async () => {
    try { setData(await api("/api/dashboard")); }
    catch { router.push("/login"); }
  }, [router]);
  useEffect(() => { void load(); }, [load]);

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
  const tabs: { key: Tab; label: string }[] = [
    { key: "overview", label: "📊 Overview" }, { key: "projects", label: "🚀 Projects" },
    { key: "skills", label: "⚡ Skills" }, { key: "services", label: "🧩 Services" },
    { key: "testimonials", label: "⭐ Testimonials" }, { key: "posts", label: "📝 Blog" },
    { key: "experience", label: "🎓 Experience" }, { key: "process", label: "🧭 Process" },
    { key: "messages", label: `✉️ Messages${data.stats.unread ? ` (${data.stats.unread})` : ""}` },
    ...(role === "admin" ? [{ key: "users" as Tab, label: "👥 Users" }, { key: "settings" as Tab, label: "⚙️ Profile & Settings" }] : []),
  ];

  const run = async (fn: () => Promise<unknown>, success: string) => {
    setError(""); setNotice("");
    try { await fn(); setNotice(success); setEditing(null); setCreating(false); await load(); }
    catch (err) { setError(err instanceof Error ? err.message : "Something went wrong."); }
  };

  const collectionTab = (name: keyof typeof FIELDS) => {
    const items = data[name as keyof DashboardData] as Item[];
    const formItem = creating ? ({} as Item) : editing;
    return (
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><p className="dossier-label">CONTROL ROOM // {TITLES[name].toUpperCase()}</p><h2 className="mt-1 text-3xl font-extrabold">{TITLES[name]} <span className="chip align-middle">{items.length}</span></h2></div>
          {name === "projects" && <span className="chip">★ {items.filter((x) => ["yes","true","1"].includes(String(x.featured ?? "").toLowerCase())).length}/5 featured on homepage</span>}
          {canEdit && <button className="btn-primary !py-2" onClick={() => { setCreating(true); setEditing(null); }}>+ Add New</button>}
        </div>
        {!canEdit && <p className="mt-3 rounded-xl bg-amber-50 p-3 font-medium text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">You have member (read-only) access. Ask the admin for editor access to make changes.</p>}
        {formItem && canEdit && (
          <form
            key={creating ? "new" : String(formItem.id)}
            className="card dash-panel mt-6 grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              const values = Object.fromEntries(new FormData(e.currentTarget).entries());
              if (name === "projects") {
                const wants = ["yes", "true", "1", "on"].includes(String(values.featured ?? "").toLowerCase());
                values.featured = wants ? "yes" : "no";
                values.tier = wants ? "featured" : "more";
                const others = (data.projects || []).filter((x) => x.id !== formItem.id && ["yes", "true", "1"].includes(String(x.featured ?? "").toLowerCase()));
                if (wants && others.length >= 5) { setError("Already 5 featured projects selected. Turn one off first — homepage shows max 5."); return; }
              }
              void run(
                () => api(`/api/content/${name}`, creating ? "POST" : "PUT", creating ? values : { ...values, id: formItem.id }),
                creating ? "Added successfully." : "Updated successfully.",
              );
            }}
          >
            <h3 className="font-bold">{creating ? `Add ${TITLES[name].slice(0, -1)}` : `Edit: ${itemTitle(formItem)}`}</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {FIELDS[name].map((f) => (
                <div key={f.key} className={f.textarea || f.key === "image" ? "md:col-span-2" : ""}>
                  {f.key === "image"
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
            <div className="flex gap-3">
              <button className="btn-primary !py-2">{creating ? "Add" : "Save Changes"}</button>
              <button type="button" className="btn-ghost !py-2" onClick={() => { setCreating(false); setEditing(null); }}>Cancel</button>
            </div>
          </form>
        )}
        <div className="mt-6 grid gap-4">
          {items.length === 0 && <div className="dash-empty"><p className="text-4xl">✨</p><p className="mt-2 font-display text-xl font-extrabold">Nothing here yet</p><p className="mt-1 opacity-80">{canEdit ? "Click “Add New” to create the first one." : "New content will appear here."}</p></div>}
          {items.map((item) => (
            <div key={item.id} className="card dash-row flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="font-bold">{itemTitle(item)}</p>
                <p className="text-sm text-slate-500">{String(item.category || item.organization || item.role || item.date || item.level || "")}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {name === "projects" && canEdit && (() => { const isF = ["yes", "true", "1"].includes(String(item.featured ?? "").toLowerCase()); return (
                  <button className={isF ? "btn-primary !px-4 !py-2 text-sm" : "btn-ghost !px-4 !py-2 text-sm"} aria-pressed={isF}
                    onClick={() => {
                      const others = data.projects.filter((x) => x.id !== item.id && ["yes", "true", "1"].includes(String(x.featured ?? "").toLowerCase()));
                      if (!isF && others.length >= 5) { setError("Already 5 featured projects selected. Turn one off first — homepage shows max 5."); return; }
                      void run(() => api(`/api/content/projects`, "PUT", { ...item, featured: isF ? "no" : "yes", tier: isF ? "more" : "featured" }), isF ? "Removed from featured." : "Featured on homepage (max 5, in Display Order).");
                    }}>{isF ? "★ Featured" : "☆ Feature"}</button>); })()}
                {canEdit && <button className="btn-ghost !px-4 !py-2 text-sm" onClick={() => { setEditing(item); setCreating(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>}
                {canDelete && (
                  <button className="btn-danger" onClick={() => {
                    if (window.confirm(`Delete “${itemTitle(item)}”? This cannot be undone.`))
                      void run(() => api(`/api/content/${name}`, "DELETE", { id: item.id }), "Deleted successfully.");
                  }}>Delete</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="dash-shell mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-[280px_1fr] md:px-8">
      <aside className="card dash-sidebar h-fit p-5">
        <div className="dash-profile"><p className="dossier-label mb-3">INDEX // CONTROL ROOM</p><div className="flex items-center gap-3">
          {data.me.image
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={data.me.image} alt={data.me.name} className="dash-avatar h-14 w-14 rounded-full object-cover" />
            : <span className="dash-avatar flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-gold text-xl font-extrabold text-white">{data.me.name.charAt(0)}</span>}
          <div>
            <p className="font-bold leading-tight">{data.me.name}</p>
            <p className="break-all text-sm text-emerald-100/85">{data.me.email}</p>
            <span className="chip mt-1.5 capitalize">● {role} access</span>
          </div>
        </div></div>
        <nav className="dash-nav-scroll mt-2 grid gap-1.5">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => { setTab(t.key); setEditing(null); setCreating(false); }}
              className={`dash-nav-btn ${tab === t.key ? "active" : ""}`}>{t.label}</button>
          ))}
        </nav>
        <button className="btn-ghost mt-6 w-full !py-2" onClick={async () => { await signOut(); router.push("/login"); router.refresh(); }}>Sign Out</button>
      </aside>

      <div>
        {notice && <p className="dash-alert dash-alert-ok mb-4">✅ {notice}</p>}
        {error && <p className="dash-alert dash-alert-err mb-4">❌ {error}</p>}

        {tab === "overview" && (
          <div>
            <div className="dash-hero">
              <p className="dossier-label">THE BUILDER // DASHBOARD</p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Welcome, <span className="gold-text">{data.me.name.split(" ")[0]}</span> 👋</h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-white/85">Role: <b className="capitalize text-emerald-300">{role}</b>
              {role === "admin" && " — full access: add, edit, delete everything, manage users and settings."}
              {role === "editor" && " — you can add and edit content (deleting and user management are admin-only)."}
              {role === "member" && " — read-only access to the dashboard."}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="eyebrow"><span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />System online</span>
                <span className="chip">Next.js · MongoDB · Better Auth</span>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Object.entries(data.stats).map(([key, value]) => (
                <div key={key} className="card dash-stat p-6">
                  <span className="dash-stat-icon">{({projects:"🚀",skills:"⚡",services:"🧩",testimonials:"⭐",posts:"📝",experience:"🎓",process:"🧭",messages:"✉️",unread:"🔔",users:"👥"} as Record<string,string>)[key] || "◆"}</span>
                  <p className="dash-stat-num mt-4">{value}</p>
                  <p className="mt-1 font-mono text-xs font-bold uppercase tracking-[0.2em] opacity-75">{key}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {(["projects", "skills", "services", "testimonials", "posts", "experience", "process"] as const).includes(tab as never) && collectionTab(tab as keyof typeof FIELDS)}

        {tab === "messages" && (
          <div>
            <div><p className="dossier-label">COMMUNICATIONS DOSSIER</p><h2 className="mt-1 text-3xl font-extrabold">Messages <span className="gold-text">Inbox</span></h2></div>
            <div className="mt-6 grid gap-4">
              {data.messages.length === 0 && <div className="dash-empty"><p className="text-4xl">✉️</p><p className="mt-2 font-display text-xl font-extrabold">No messages yet</p><p className="mt-1 opacity-80">Contact-form submissions will appear here.</p></div>}
              {data.messages.map((m) => (
                <div key={m.id} className={`card dash-row p-5 ${m.read ? "opacity-75" : "border-l-4 !border-l-emerald-500"}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-bold">{m.subject} {!m.read && <span className="chip">New</span>}</p>
                      <p className="text-sm text-slate-500">{m.name} · {m.email} · {new Date(m.createdAt).toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      {canEdit && <button className="btn-ghost !px-4 !py-2 text-sm" onClick={() => void run(() => api("/api/messages", "PATCH", { id: m.id, read: !m.read }), "Message updated.")}>{m.read ? "Mark Unread" : "Mark Read"}</button>}
                      <a className="btn-ghost !px-4 !py-2 text-sm" href={`mailto:${m.email}`}>Reply</a>
                      {canDelete && <button className="btn-danger" onClick={() => { if (window.confirm("Delete this message?")) void run(() => api("/api/messages", "DELETE", { id: m.id }), "Message deleted."); }}>Delete</button>}
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap">{m.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "users" && role === "admin" && (
          <div>
            <div><p className="dossier-label">ACCESS CONTROL // ROLES</p><h2 className="mt-1 text-3xl font-extrabold">Users & <span className="gold-text">Roles</span></h2></div>
            <form className="card dash-panel mt-6 grid gap-4 md:grid-cols-2" onSubmit={(e) => {
              e.preventDefault();
              const values = Object.fromEntries(new FormData(e.currentTarget).entries());
              void run(() => api("/api/users", "POST", values), "User created.");
              e.currentTarget.reset();
            }}>
              <h3 className="font-bold md:col-span-2">Add User</h3>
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
              <button className="btn-primary !py-2 md:col-span-2">Create User</button>
            </form>
            <div className="mt-6 grid gap-4">
              {data.users.map((u) => (
                <div key={u.id} className="card dash-row flex flex-wrap items-center justify-between gap-3 p-5">
                  <div><p className="font-bold">{u.name}</p><p className="text-sm text-slate-500">{u.email}</p></div>
                  <div className="flex items-center gap-2">
                    <select className="input !w-auto !py-2 capitalize" value={u.role} disabled={u.id === data.me.id}
                      onChange={(e) => void run(() => api("/api/users", "PUT", { id: u.id, role: e.target.value }), "Role updated.")}>
                      <option value="admin">Admin</option><option value="editor">Editor</option><option value="member">Member</option>
                    </select>
                    {u.id !== data.me.id && (
                      <button className="btn-danger" onClick={() => { if (window.confirm(`Delete user ${u.email}?`)) void run(() => api("/api/users", "DELETE", { id: u.id }), "User deleted."); }}>Delete</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "settings" && role === "admin" && (
          <div>
            <div><p className="dossier-label">DOSSIER // SITE IDENTITY</p><h2 className="mt-1 text-3xl font-extrabold">Profile & <span className="gold-text">Site Settings</span></h2></div>
            <form className="card dash-panel mt-6 grid gap-4 md:grid-cols-2" onSubmit={(e) => {
              e.preventDefault();
              const values = Object.fromEntries(new FormData(e.currentTarget).entries());
              void run(() => api("/api/settings", "PUT", values), "Settings saved. The public site is updated.");
            }}>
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
              <button className="btn-primary !py-2 md:col-span-2">Save Settings</button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
