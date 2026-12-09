# DESIGNIUM — Live Server Deployment Guide

This repository contains the full production-ready Next.js 16 application for **DESIGNIUM** (`Architecture | Interior Design | Construction | BIM`).

---

## Option A: Instant Cloud Deploy (Vercel — Fastest in front of a Client)

1. Push this repository to GitHub (`git push -u origin main`).
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the GitHub repository.
3. Leave Build Settings as defaults:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Install Command**: `npm install`
4. Add **Environment Variables** (optional):
   - `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com`
   - `ADMIN_PASSWORD` = `your-chosen-admin-passcode`
   - `ENQUIRY_WEBHOOK_URL` = *(optional Google Sheets / CRM webhook)*
5. Click **Deploy** — live HTTPS URL is ready in ~60 seconds.
6. Connect your custom domain under **Project Settings → Domains**.

> **Important Note on `/admin` Uploads on Serverless vs VPS**:
> On serverless platforms (like Vercel), the filesystem is read-only at runtime. All images and CMS changes committed in `src/data/cms-data.json` and `public/uploads/` load cleanly, while live uploads inside `/admin` require a persistent filesystem (Option B or C below).

---

## Option B: Persistent Node Hosting (Railway / Render / DigitalOcean App)

Recommended if you want `/admin` live photo/video uploads and project edits to persist directly on the live server:

1. Connect the GitHub repository to **Railway** or **Render** (Web Service) and attach a persistent volume mounted at `/app/public/uploads` and `/app/src/data`.
2. Set:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
   - **Environment Variables**: `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`, `PORT=3000`.

---

## Option C: VPS / Hostinger KVM / Ubuntu Server (PM2 + Nginx)

```bash
git clone https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git designium
cd designium
cp .env.example .env.local
# Edit .env.local to set ADMIN_PASSWORD and NEXT_PUBLIC_SITE_URL

npm install
npm run build
npx pm2 start npm --name "designium" -- start
npx pm2 save
```

Point Nginx reverse proxy (`proxy_pass http://127.0.0.1:3000;`) to port `3000` and enable SSL with `certbot --nginx`.
