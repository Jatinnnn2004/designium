# DESIGNIUM — Live Deployment Guide (Hostinger from GitHub)

This repository is ready for direct GitHub deployment on **Hostinger Business / Cloud Web Hosting** (no VPS required!).

---

## Step-by-Step: Deploy Directly on Hostinger from GitHub

> **Plan Check**: Choose **Business Web Hosting** or **Cloud Startup** on Hostinger *(includes Node.js Web Apps; basic PHP-only shared hosting does not run Next.js)*.

### 1. Create the Node.js Web App in Hostinger hPanel
1. Log in to **Hostinger hPanel** → click **Websites** → **Add Website** (or **Web Apps**).
2. Select **Node.js Web App** and choose your domain (e.g. `designium.in`).
3. Click **Import Git Repository** / **Continue with GitHub**, authorize GitHub, and select:
   - **Repository**: `Jatinnnn2004/designium`
   - **Branch**: `main`

### 2. Confirm Build Settings
- **Node.js Version**: `20.x` or `22.x`
- **Root Directory**: `./`
- **Install Command**: `npm install`
- **Build Command**: `npm run build`
- **Start Command**: `npm run start`

### 3. Add Environment Variables (Makes `/admin` Photo & Video Uploads Permanent!)
In Hostinger hPanel → **Environment Variables**, add:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` |
| `ADMIN_PASSWORD` | `choose-a-strong-passcode` |
| `CMS_STORAGE_DIR` | `/home/YOUR_HOSTINGER_USERNAME/designium-storage` |

> **Why `CMS_STORAGE_DIR`?**
> Hostinger puts each GitHub redeploy in a fresh `hbuilds/` folder. Setting `CMS_STORAGE_DIR` saves all `/admin` uploaded photos, videos, projects, reviews, and blog posts in your permanent Hostinger home folder *outside* `hbuilds/`, so nothing is ever lost when you push updates to GitHub.
> *(Find `YOUR_HOSTINGER_USERNAME` in hPanel → Hosting → File Manager / Account Details, e.g. `u123456789` → `/home/u123456789/designium-storage`.)*

### 4. Click Deploy
- Wait ~1–2 minutes for Hostinger to install, build, and launch your live website with SSL.
- Visit `https://your-domain.com` and `https://your-domain.com/admin` (or click **STUDIO CMS ADMIN** in the bottom footer).

---

## Updating Your Website Later
Whenever you edit code on your Mac:
```bash
cd /Users/jatinkumar39/Downloads/designium
git add .
git commit -m "update: describe your change"
git push
```
Hostinger will automatically redeploy from GitHub while keeping all your `/admin` photos, videos, and content safe in `CMS_STORAGE_DIR`.
