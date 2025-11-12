# Quick Deploy Guide - Get Your Game Online in 10 Minutes! 🚀

## Easiest Method: Vercel + Railway (Recommended)

### Step 1: Push to GitHub (2 minutes)

```bash
# If you haven't already
git init
git add .
git commit -m "Ready to deploy"
git branch -M main

# Create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/MarketRoyale.git
git push -u origin main
```

### Step 2: Deploy Backend to Railway (3 minutes)

1. Go to [railway.app](https://railway.app) and sign up with GitHub
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your `MarketRoyale` repository
4. Railway will auto-detect it, but you need to configure:
   - Click on the service → **Settings** → **Root Directory**: Set to `server`
   - Go to **Variables** tab and add:
     - `CLIENT_URL` = `https://your-app.vercel.app` (you'll update this after frontend deploy)
   - Railway will give you a URL like: `https://marketroyale-production.up.railway.app`
   - **Copy this URL!** You'll need it for the frontend

### Step 3: Deploy Frontend to Vercel (3 minutes)

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click **"Add New..."** → **"Project"**
3. Import your `MarketRoyale` repository
4. Configure:
   - **Root Directory**: `client` (click "Edit" and change it)
   - **Framework Preset**: Next.js (auto-detected)
   - **Environment Variables**: Click "Add" and add:
     - `NEXT_PUBLIC_SOCKET_URL` = `https://your-railway-url.railway.app` (from Step 2)
5. Click **"Deploy"**
6. Vercel will give you a URL like: `https://marketroyale.vercel.app`

### Step 4: Update Backend CORS (2 minutes)

1. Go back to Railway
2. Update the `CLIENT_URL` variable to your Vercel URL: `https://marketroyale.vercel.app`
3. Railway will automatically redeploy

### Step 5: Test! 🎮

1. Visit your Vercel URL
2. Open it in two browser windows to test multiplayer
3. Play a game!

---

## Alternative: Deploy Both to Railway

If you prefer one platform:

### Backend Service:
- Root Directory: `server`
- Start Command: `npm start`
- Environment: `CLIENT_URL` = (frontend URL)

### Frontend Service:
- Root Directory: `client`
- Build Command: `npm install && npm run build`
- Start Command: `npm start`
- Environment: `NEXT_PUBLIC_SOCKET_URL` = (backend URL)

---

## Free Tier Limits

**Vercel:**
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Perfect for Next.js

**Railway:**
- ✅ $5 free credit/month
- ✅ Enough for small-medium traffic
- ✅ Auto-scales

---

## Custom Domain (Optional)

### Vercel:
1. Go to your project → **Settings** → **Domains**
2. Add your domain
3. Follow DNS instructions

### Railway:
1. Go to your service → **Settings** → **Networking**
2. Add custom domain
3. Update DNS records

---

## Troubleshooting

**"Connection refused" error:**
- Check that `NEXT_PUBLIC_SOCKET_URL` matches your Railway backend URL exactly
- Make sure Railway service is running (check the dashboard)

**CORS errors:**
- Verify `CLIENT_URL` in Railway matches your Vercel URL exactly (including https://)
- Check browser console for specific error messages

**Build fails:**
- Make sure Root Directory is set correctly (`client` for frontend, `server` for backend)
- Check Railway/Vercel logs for specific errors

---

## That's It! 🎉

Your game is now live! Share the Vercel URL with friends to play together.

