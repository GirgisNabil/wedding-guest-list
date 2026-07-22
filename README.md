# 💍 Wedding Guest List — قايمة معازيم الفرح

A private, mobile-first, real-time wedding guest list for two people (the couple). Each
person manages their own side (groom / bride), and the app warns you before adding the
same person twice — handy when both sides share one extended family. The **app UI is in
Egyptian Arabic (RTL)**; the codebase, comments, and this README are in English.

Built with **React + Vite + TypeScript**, **shadcn/ui** (Radix + Tailwind), and
**Supabase** (Postgres + Realtime). Deploys free to **GitHub Pages**.

---

## ✨ Features

- **Two sides**: groom's list and bride's list — tabs on mobile, two columns on desktop.
- **Duplicate warning**: adding a name that already exists on either side pops a warning
  showing the existing entry, so you don't invite the same person twice (you can still
  add if it's genuinely a different person).
- **Real-time sync** between any two open devices (Supabase Realtime).
- **Grouping** by family / group name, with a counter per group.
- **Summary**: guest count, total headcount (sum of party sizes), and RSVP breakdown
  (yes / pending / no).
- **Headcount goal**: a progress bar toward your venue capacity; editable inline.
- **Search** by name, **edit/delete** per guest with an **undo** toast after delete.
- **CSV export** (Excel-friendly Arabic) and a clean **print** view for the venue/caterer.
- **Simple shared PIN gate**.

---

## 🧰 Prerequisites

- [Node.js](https://nodejs.org/) v20 or newer.
- A free [Supabase](https://supabase.com/) account.
- A GitHub account (for GitHub Pages deployment).

---

## 1) Supabase setup

1. Go to [supabase.com](https://supabase.com/) and create a **New project**.
2. In the sidebar: **SQL Editor** → **New query**.
3. Open [`supabase/migration.sql`](supabase/migration.sql), copy all of it, paste it into
   the editor, and click **Run**. This creates:
   - the `guests` table,
   - Row Level Security with a permissive policy (private 2-person app),
   - the Realtime publication on the table.
4. Go to **Project Settings → API** and copy:
   - **Project URL** → goes into `VITE_SUPABASE_URL`.
   - **anon public** key → goes into `VITE_SUPABASE_ANON_KEY`.

> Note: use the **anon / publishable** key (safe for the browser). Never put the
> **secret / service_role** key in this app or in the repo.

---

## 2) Local development

```bash
# Copy the env template and fill it in
cp .env.example .env
# Edit .env: set your Supabase URL, anon key, and a PIN

npm install
npm run dev
```

Opens at `http://localhost:5173`. Enter the PIN (the value of `VITE_APP_PIN`) to get in.

### Environment variables (`.env`)

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | anon / publishable public key |
| `VITE_APP_PIN` | Shared PIN that unlocks the app |
| `VITE_HEADCOUNT_GOAL` | Target headcount / venue capacity (e.g. 150) |

---

## 3) Deploy to GitHub Pages

> ⚠️ **Account note**
> If you have more than one GitHub account on your machine (e.g. work + personal), make
> sure you deploy under the **correct** account. Check the active account with:
> ```bash
> gh auth status
> ```
> Switch if needed: `gh auth switch --user <your-username>`

### a) Create the repo and push

```bash
git init
git add .
git commit -m "Wedding guest list app"
git branch -M main
git remote add origin git@github.com:<your-username>/wedding-guest-list.git
git push -u origin main
```

### b) Configure secrets in the repo

On the repo's GitHub page: **Settings → Secrets and variables → Actions**.

- Under **Secrets** add:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
  - `VITE_APP_PIN`
- Under **Variables** add:
  - `VITE_HEADCOUNT_GOAL` (e.g. `150`)

### c) Enable GitHub Pages

**Settings → Pages → Build and deployment → Source** → choose **GitHub Actions**.

### d) Deploy

Any push to `main` runs the workflow in
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds and deploys.
The URL appears under the **Actions** tab and in **Settings → Pages**, and looks like:

```
https://<your-username>.github.io/wedding-guest-list/
```

> `vite.config.ts` uses `base: "./"` so asset paths work under the repo subpath without
> hardcoding the repo name anywhere.

> Because Vite inlines env vars **at build time**, whenever you change a secret you must
> re-run the deploy (push to `main`, or `gh workflow run "Deploy to GitHub Pages"`).

---

## 🔐 Security note

The PIN (`VITE_APP_PIN`) is a light gate so nobody stumbles into the list if the link
leaks — it is **not real security**. Anyone with the link and the anon key can, in theory,
reach the data. This is intentional (private 2-person app, simplicity first). Don't store
anything more sensitive than needed.

---

## 📁 Project structure

```
src/
  components/        # UI components
    ui/              # shadcn/ui primitives
  hooks/useGuests.ts # data fetch + realtime sync + add/edit/delete
  lib/               # supabase, strings (Arabic UI text), csv, stats, utils
  types.ts           # TypeScript types
supabase/migration.sql
.github/workflows/deploy.yml
```

All user-facing strings live in [`src/lib/strings.ts`](src/lib/strings.ts) — edit any
wording there.

---

## 🛠️ Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Type-check (tsc) + production build |
| `npm run preview` | Preview the production build locally |
| `npm run type-check` | TypeScript type-check only |
