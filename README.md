# IIARE website

Next.js 16 site for the International Institute for Academic Research and Exchange. It includes the public pages, membership and volunteer registration (two separate systems), event registration and an admin panel.

## Run locally

```bash
npm install
cp .env.example .env.local   # then set ADMIN_EMAIL and ADMIN_PASSWORD
npm run dev                  # http://localhost:3000, admin at /admin
```

## Where things live

| What | Where |
|---|---|
| Fixed text (about, mission, objectives, research areas, membership categories, volunteer teams, emails, domain) | `src/lib/site.ts` |
| Webinars, conferences, publications, committee, partners | Admin panel → no code needed |
| Membership / volunteer applications, registrations, messages | Admin panel (with CSV export) |
| Database + uploaded files | `data/` (SQLite file + `uploads/`). **Back this folder up.** |

## Deploying

The site needs a Node 22.13+ host with a **persistent disk**, such as a VPS (Hostinger, DigitalOcean), Railway or Render with a disk:

```bash
npm ci && npm run build && npm start
```

Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SECRET`, `SITE_URL` and optionally `DATA_DIR` in the environment. Serverless hosts such as Vercel will lose the database, so you would have to move it to Postgres first.

## Planned later phases

Online payments, certificates, paper submission, member and volunteer dashboards, email notifications and a newsletter. The current tables (`members`, `volunteers`, `items`, `registrations`) are a starting point for these.
