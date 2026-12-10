<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=220&color=0:07182E,45:065F46,100:B8860B&text=Ahsan%20Labib%20Ramin&fontSize=40&fontColor=FFFFFF&animation=fadeIn&fontAlignY=38&desc=Premium%20Full-Stack%20Portfolio%20—%20Client&descSize=20&descAlignY=58" alt="Ahsan Labib Ramin — Premium Portfolio" width="100%" />

<br />

<img src="https://i.ibb.co/S4Q46kFP/b97c00b49bae.jpg" alt="Ahsan Labib Ramin" width="220" />

<br /><br />

<img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
<img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
<img src="https://img.shields.io/badge/Better_Auth-Google_%2B_Email-0B7A55?style=for-the-badge" alt="Better Auth" />

</div>

## ✨ Overview

The **client** of Ahsan Labib Ramin's premium full-stack portfolio. A rich navy / emerald / gold design with dark & light mode, fully responsive, 100% English — and **everything is editable from a role-based dashboard**: projects, skills, services, testimonials, blog posts, experience, messages, users and profile settings.

The backend lives in the companion repo: **[portfolio-server](https://github.com/ahsanramin/ahsans-portfolio-server)** (Express + TypeScript + MongoDB + Better Auth).

## 🚀 Features

- **Hero** with photo, headline, availability and live stats
- **About** — Class 9, Netrokona Collectorate School; Programming Hero Batch 13 (Certificate of Completion with Excellence)
- **Skills** as grouped capabilities (no percentage bars), tech marquee, numbered editorial sections (01 / About …), 4-step client process, journey/certificate timeline linked to real projects
- **Service packages** with deliverable bullets and pricing; availability badge toggleable from dashboard settings
- **Two-tier projects** — Featured case studies + More Projects, dashboard order control, feature-rich cards (category, 3–5 real features, tech chips, Live + Code), search/filter, detail pages
- **Experience & education** timeline cards
- **Testimonials** (honest empty state until real client feedback is added)
- **Blog** with article pages
- **Contact form** → saved to the dashboard inbox (+ optional SMTP email notification from the server)
- **Role-based dashboard** (`/dashboard`): admin / editor / member
- **Login** with email + password **and Google sign-in** (Better Auth)
- Dark / light mode, premium gradients, glass cards, gold accents

## 🔐 Roles

| Role | Access |
|---|---|
| **Admin** | Full CRUD (add / edit / delete), users & roles, profile/settings, messages |
| **Editor** | Add & edit content, manage messages — no delete, no user management |
| **Member** | Read-only dashboard |

Roles are enforced **server-side** in the API, not just hidden in the UI. The account whose email matches the server's `ADMIN_EMAIL` always receives the admin role — including when signing in with Google. Other Google users default to member.

## 🧰 Tech Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Better Auth client

## ⚙️ Environment Variables

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# Production: NEXT_PUBLIC_API_URL=https://ahsans-portfolio-server.vercel.app
# Production: NEXT_PUBLIC_SITE_URL=https://ahsans-portfolio-black.vercel.app
# Live site: https://ahsans-portfolio-black.vercel.app
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Portfolio server base URL (no trailing slash) |
| `NEXT_PUBLIC_SITE_URL` | Public URL of this client site |

All `/api/*` requests are proxied to the server through Next.js rewrites, so Better Auth session cookies stay **first-party** on the client domain.

## 🏃 Run Locally

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

Start the [portfolio-server](https://github.com/ahsanramin/ahsans-portfolio-server) first (default `http://localhost:5000`), then log in at `/login` with the server's seed admin (`ADMIN_EMAIL` / `ADMIN_PASSWORD`).

```bash
npm run typecheck  # TypeScript strict check
npm run build      # production build
npm run start      # production server
```

## ☁️ Deployment (Vercel)

1. Deploy **portfolio-server** first and note its URL.
2. Import this repo into Vercel.
3. Set `NEXT_PUBLIC_API_URL` to the server URL and `NEXT_PUBLIC_SITE_URL` to the client URL.
4. On the server, set `CLIENT_URL` and `BETTER_AUTH_URL` to the **client** URL (first-party cookies + Google redirect), and add `{CLIENT_URL}/api/auth/callback/google` as an authorized redirect URI in Google Cloud Console.

## 📁 Structure

```
src/
  app/            # pages: home, projects, blog, contact, login, dashboard
  components/     # navbar, footer, cards, forms, explorer
  lib/            # API client, auth client, types
```

---

<div align="center">
<b>Crafted by Ahsan Labib Ramin</b> · Full-Stack Web Developer · Netrokona, Bangladesh<br/>
<a href="mailto:ahsanramin25@gmail.com">Email</a> ·
<a href="https://github.com/ahsanramin">GitHub</a> ·
<a href="https://www.linkedin.com/in/ahsan-labib-ramin/">LinkedIn</a> ·
<a href="https://www.facebook.com/ahsanramin25/">Facebook</a> ·
<a href="https://www.instagram.com/ahsanramin25/">Instagram</a>
</div>
