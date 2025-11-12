# Deployment Guide

This guide covers how to deploy MarketRoyale as a live website.

## Quick Deploy Options

### Option 1: Vercel (Recommended - Easiest for Next.js)

Vercel is the easiest way to deploy Next.js applications.

#### Steps:

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy Frontend to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your repository
   - Set the **Root Directory** to `client`
   - Set **Framework Preset** to Next.js
   - Add environment variable: `NEXT_PUBLIC_SOCKET_URL` = your backend URL (see step 3)
   - Click "Deploy"

3. **Deploy Backend to Railway/Render/Heroku:**
   
   **Railway (Recommended):**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub
   - Click "New Project" > "Deploy from GitHub repo"
   - Select your repo
   - Set **Root Directory** to `server`
   - Add environment variable: `CLIENT_URL` = your Vercel frontend URL
   - Railway will auto-deploy and give you a URL like `https://your-app.railway.app`
   - Update the `NEXT_PUBLIC_SOCKET_URL` in Vercel to this URL

   **Render (Alternative):**
   - Go to [render.com](https://render.com)
   - Sign up and create a new "Web Service"
   - Connect your GitHub repo
   - Set **Root Directory** to `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add environment variable: `CLIENT_URL` = your frontend URL
   - Render will give you a URL

4. **Update CORS in server:**
   - Make sure your backend allows your frontend domain in CORS settings

### Option 2: Deploy Both to Railway

1. **Deploy Backend:**
   - Create a Railway project for the server
   - Root Directory: `server`
   - Add env: `CLIENT_URL` = (will update after frontend deploy)

2. **Deploy Frontend:**
   - Create another Railway service for the client
   - Root Directory: `client`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Add env: `NEXT_PUBLIC_SOCKET_URL` = your backend Railway URL

### Option 3: Traditional VPS (DigitalOcean, AWS EC2, etc.)

1. **Set up a VPS:**
   - Create a Ubuntu server (20.04+)
   - SSH into it

2. **Install dependencies:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   sudo npm install -g pm2
   ```

3. **Clone and set up:**
   ```bash
   git clone <your-repo-url>
   cd MarketRoyale
   ```

4. **Set up Backend:**
   ```bash
   cd server
   npm install
   # Create .env file
   echo "PORT=3001" > .env
   echo "CLIENT_URL=http://your-domain.com" >> .env
   pm2 start server.js --name marketroyale-server
   pm2 save
   ```

5. **Set up Frontend:**
   ```bash
   cd ../client
   npm install
   npm run build
   # Create .env.local
   echo "NEXT_PUBLIC_SOCKET_URL=http://your-domain.com:3001" > .env.local
   pm2 start npm --name marketroyale-client -- start
   pm2 save
   ```

6. **Set up Nginx (reverse proxy):**
   ```bash
   sudo apt install nginx
   sudo nano /etc/nginx/sites-available/marketroyale
   ```
   
   Add this configuration:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }

       location /socket.io/ {
           proxy_pass http://localhost:3001;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection "upgrade";
           proxy_set_header Host $host;
       }
   }
   ```
   
   ```bash
   sudo ln -s /etc/nginx/sites-available/marketroyale /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

7. **Set up SSL with Let's Encrypt:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

## Environment Variables

### Frontend (.env.local):
```
NEXT_PUBLIC_SOCKET_URL=https://your-backend-url.com
```

### Backend (.env):
```
PORT=3001
CLIENT_URL=https://your-frontend-url.com
```

## Production Checklist

- [ ] Update CORS settings in `server/server.js` to allow your production domain
- [ ] Set environment variables in your hosting platform
- [ ] Test WebSocket connections work in production
- [ ] Set up a database (if you want persistent data)
- [ ] Configure domain name and SSL
- [ ] Set up monitoring/logging
- [ ] Test the full game flow in production

## Quick Start Commands

**Local Development:**
```bash
npm run install:all
npm run dev
```

**Production Build:**
```bash
cd client && npm run build
cd ../server && npm start
```

## Recommended Hosting Stack

- **Frontend**: Vercel (free tier available, perfect for Next.js)
- **Backend**: Railway or Render (both have free tiers)
- **Database** (future): Supabase, MongoDB Atlas, or Railway PostgreSQL

## Troubleshooting

**WebSocket not connecting:**
- Check CORS settings in backend
- Verify `NEXT_PUBLIC_SOCKET_URL` is set correctly
- Check firewall/security group settings

**Build errors:**
- Make sure all dependencies are in package.json
- Check Node.js version (18+ required)

**CORS errors:**
- Update `CLIENT_URL` in backend to match your frontend domain
- Check server.js CORS configuration

