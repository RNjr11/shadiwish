# ShadiWish — Deployment Guide

This guide details how to deploy your **ShadiWish** web application for real-world usage and live testing.

---

## Option 1: Deploy to Vercel (Recommended for Next.js — 100% Free)

Vercel is the official hosting platform for Next.js. Because Vercel functions are serverless, use a free hosted PostgreSQL database (such as **Neon.tech** or **Supabase**).

### Step 1: Create a Free Cloud Database (Neon / Supabase)
1. Go to [Neon.tech](https://neon.tech) (or [Supabase](https://supabase.com)) and sign up for a free account.
2. Create a new project (e.g., `shadiwish-db`).
3. Copy the provided connection string (it looks like: `postgresql://username:password@ep-xyz.aws.neon.tech/neondb?sslmode=require`).

### Step 2: Switch Prisma Datasource to PostgreSQL
In `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

### Step 3: Push Code to GitHub
1. Create a GitHub repository (e.g., `marriage-gifts` or `shadiwish`).
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "ShadiWish full-stack release"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/shadiwish.git
   git push -u origin main
   ```

### Step 4: Import into Vercel
1. Go to [Vercel.com](https://vercel.com) and click **"Add New Project"**.
2. Select your `shadiwish` GitHub repository.
3. In **Environment Variables**, add:
   - `DATABASE_URL`: Your PostgreSQL connection string from Step 1.
   - `NEXTAUTH_URL`: `https://your-app-name.vercel.app` (or your custom domain).
   - `NEXTAUTH_SECRET`: A strong random string (e.g., `openssl rand -base64 32`).
   - `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: (From Google Cloud Console with your Vercel callback URL: `https://your-app-name.vercel.app/api/auth/callback/google`).
   - `FACEBOOK_CLIENT_ID` & `FACEBOOK_CLIENT_SECRET`: (From Meta Developers).
   - `STORAGE_PROVIDER`: `local` (or `s3` with Cloudflare R2 / AWS S3 for production image persistence).
4. In **Build & Output Settings**:
   - Build Command: `npx prisma db push && npm run build`
5. Click **Deploy**!
6. Once deployed, run the seed script once if you want sample data:
   `npx prisma db seed` or start adding your couple profile directly!

---

## Option 2: Deploy to Render / Railway (Runs SQLite & Local Uploads Automatically)

If you want to keep the local SQLite database and local filesystem uploads without setting up PostgreSQL or S3:

### Deploying to Render.com
1. Push your repository to GitHub.
2. Sign in to [Render.com](https://render.com) and click **New > Web Service**.
3. Select your GitHub repository.
4. Settings:
   - **Environment:** Node
   - **Build Command:** `npm install && npx prisma db push && npm run build`
   - **Start Command:** `npm start`
5. Under **Environment Variables**, add:
   - `DATABASE_URL`: `file:./dev.db`
   - `NEXTAUTH_URL`: `https://your-service-name.onrender.com`
   - `NEXTAUTH_SECRET`: Your random secret
6. Under **Disks** (optional, recommended on Render):
   - Add a persistent disk mounted to `/app/public/uploads` and `/app/private_uploads` so uploaded pictures persist across redeployments.
7. Click **Create Web Service**.

---

## Option 3: Deploy via Docker (Any VPS / DigitalOcean / Linode)

A ready-to-run multi-stage `Dockerfile` is included in the project root:

```bash
# Build the Docker image
docker build -t shadiwish:latest .

# Run the container
docker run -d \
  -p 3000:3000 \
  -e NEXTAUTH_URL="https://yourdomain.com" \
  -e NEXTAUTH_SECRET="your_strong_secret" \
  -e DATABASE_URL="file:./dev.db" \
  -v /var/data/shadiwish/uploads:/app/public/uploads \
  -v /var/data/shadiwish/private_uploads:/app/private_uploads \
  --name shadiwish \
  shadiwish:latest
```

---

## Production Checklist

- [ ] **Real UPI ID:** Ensure the couple enters their active bank VPA (e.g. `yourname@okaxis`, `yourname@okhdfcbank`, `mobile@ybl`) in Couple Settings before sharing with guests.
- [ ] **HTTPS:** Mobile UPI deep links and modern Web Share APIs require HTTPS in production (provided automatically by Vercel, Render, and Cloudflare).
- [ ] **OAuth Redirect URIs:** Add your production domain callback URL to Google Cloud Console and Meta Developers:
  - `https://your-domain.com/api/auth/callback/google`
  - `https://your-domain.com/api/auth/callback/facebook`
