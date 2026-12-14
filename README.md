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
| Database + uploaded files | MongoDB Atlas (`MONGODB_URI`); uploads are stored in the `uploads` collection. Turn on Atlas backups. |

## Deploying

The site needs a Node 22.13+ host with a **persistent disk**, such as a VPS (Hostinger, DigitalOcean), Railway or Render with a disk:

```bash
npm ci && npm run build && npm start
```

Set `MONGODB_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SECRET` and `SITE_URL` in the environment. No disk is needed, so serverless hosts such as Vercel work; add the host's IPs (or 0.0.0.0/0) to Atlas Network Access.

## Planned later phases

Online payments, certificates, paper submission, member and volunteer dashboards, email notifications and a newsletter. The current tables (`members`, `volunteers`, `items`, `registrations`) are a starting point for these.
