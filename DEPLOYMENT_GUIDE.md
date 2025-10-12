# 🚀 Deployment Guide

Complete guide to deploy your Trading Journal to production.

## 📋 Pre-Deployment Checklist

- [ ] Backend code tested locally
- [ ] Frontend code tested locally
- [ ] Database migrations ready
- [ ] Environment variables documented
- [ ] CORS origins configured
- [ ] API endpoints tested

## 🎯 Deployment Options

### Option 1: Vercel (Frontend) + Railway (Backend) ⭐ RECOMMENDED

**Best for**: Quick deployment, auto-scaling, free/low-cost
**Cost**: $0-10/month

### Option 2: Heroku (Full Stack)

**Best for**: All-in-one solution
**Cost**: $7-25/month

### Option 3: DigitalOcean / AWS

**Best for**: Full control, custom setup
**Cost**: $15+/month

---

## 🔵 Option 1: Vercel + Railway (Recommended)

### Part A: Deploy Backend to Railway

#### 1. Prepare Backend

```bash
cd backend

# Test locally first
uvicorn app.main:app --reload
```

#### 2. Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project"

#### 3. Deploy Backend

1. Click "Deploy from GitHub repo"
2. Select your repository
3. Choose `backend` as root directory
4. Railway will auto-detect Python

#### 4. Add PostgreSQL Database

1. In your Railway project, click "+ New"
2. Select "Database" → "PostgreSQL"
3. Copy the `DATABASE_URL` provided

#### 5. Set Environment Variables

In Railway dashboard, go to your backend service → Variables:

```env
DATABASE_URL=${{Postgres.DATABASE_URL}}
SECRET_KEY=<generate-with-openssl-rand-hex-32>
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
ALLOWED_ORIGINS=https://your-app.vercel.app,http://localhost:3000
ENVIRONMENT=production
```

#### 6. Deploy

Railway auto-deploys on push. Your backend will be live at:
`https://your-app.up.railway.app`

### Part B: Deploy Frontend to Vercel

#### 1. Prepare Frontend

```bash
cd frontend

# Create production env file
echo "VITE_API_URL=https://your-app.up.railway.app" > .env.production

# Test build
npm run build
```

#### 2. Install Vercel CLI

```bash
npm i -g vercel
```

#### 3. Deploy

```bash
# From frontend directory
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name? trading-journal
# - Directory? ./
# - Override settings? No
```

#### 4. Set Environment Variable

In Vercel dashboard:
1. Go to your project
2. Settings → Environment Variables
3. Add:
   - Key: `VITE_API_URL`
   - Value: `https://your-app.up.railway.app`

#### 5. Redeploy

```bash
vercel --prod
```

#### 6. Update Backend CORS

Update Railway backend environment:
```env
ALLOWED_ORIGINS=https://your-app.vercel.app
```

### ✅ You're Live!

- **Frontend**: `https://your-app.vercel.app`
- **Backend API**: `https://your-app.up.railway.app`
- **API Docs**: `https://your-app.up.railway.app/docs`

---

## 🟣 Option 2: Heroku Full Stack

### 1. Install Heroku CLI

```bash
brew install heroku/brew/heroku  # Mac
# Or download from heroku.com
```

### 2. Login

```bash
heroku login
```

### 3. Deploy Backend

```bash
cd backend

# Create Heroku app
heroku create your-app-backend

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Set environment variables
heroku config:set SECRET_KEY=$(openssl rand -hex 32)
heroku config:set ALLOWED_ORIGINS=https://your-app-frontend.herokuapp.com

# Create Procfile
echo "web: uvicorn app.main:app --host 0.0.0.0 --port \$PORT" > Procfile

# Deploy
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

### 4. Deploy Frontend

```bash
cd frontend

# Create Heroku app
heroku create your-app-frontend

# Set environment
heroku config:set VITE_API_URL=https://your-app-backend.herokuapp.com

# Create static.json
echo '{"root": "dist/"}' > static.json

# Add buildpacks
heroku buildpacks:add heroku/nodejs
heroku buildpacks:add https://github.com/heroku/heroku-buildpack-static

# Deploy
git add .
git commit -m "Deploy frontend"
git push heroku main
```

---

## 🟠 Option 3: DigitalOcean / Custom VPS

### 1. Create Droplet

1. Create Ubuntu 22.04 droplet
2. SSH into server
3. Set up firewall

### 2. Install Dependencies

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Python
sudo apt install python3-pip python3-venv -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib -y

# Install Nginx
sudo apt install nginx -y
```

### 3. Set Up Backend

```bash
# Create directory
mkdir -p /var/www/trading-journal/backend
cd /var/www/trading-journal/backend

# Clone your code
git clone <your-repo> .

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
nano .env
# (paste your production env vars)

# Create systemd service
sudo nano /etc/systemd/system/trading-journal.service
```

**trading-journal.service**:
```ini
[Unit]
Description=Trading Journal API
After=network.target

[Service]
User=www-data
WorkingDirectory=/var/www/trading-journal/backend
Environment="PATH=/var/www/trading-journal/backend/venv/bin"
ExecStart=/var/www/trading-journal/backend/venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000

[Install]
WantedBy=multi-user.target
```

```bash
# Start service
sudo systemctl start trading-journal
sudo systemctl enable trading-journal
```

### 4. Set Up Frontend

```bash
cd /var/www/trading-journal/frontend
git clone <your-repo> .

# Install dependencies
npm install

# Build
npm run build
```

### 5. Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/trading-journal
```

**Nginx config**:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        root /var/www/trading-journal/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/trading-journal /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 6. Set Up SSL (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

---

## 🔒 Security Checklist

- [ ] Strong SECRET_KEY (32+ characters)
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Database password strong
- [ ] Environment variables secured
- [ ] Firewall configured
- [ ] Regular backups enabled
- [ ] Rate limiting enabled (optional)

## 📊 Monitoring

### Railway
- Built-in metrics dashboard
- View logs in real-time
- Auto-restarts on crash

### Heroku
- `heroku logs --tail`
- Heroku metrics add-on

### Custom VPS
- Set up logging
- Use PM2 for process management
- Monitor with Prometheus/Grafana

## 🔄 Continuous Deployment

### GitHub Actions (Automated)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: |
          # Railway CLI commands here
          
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        run: |
          npm i -g vercel
          vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

## 💾 Database Backups

### Railway
```bash
# Manual backup
railway db backup

# Automated backups included in paid plans
```

### Custom PostgreSQL
```bash
# Create backup
pg_dump -U postgres trading_journal > backup.sql

# Restore backup
psql -U postgres trading_journal < backup.sql

# Automated daily backups
sudo nano /etc/cron.daily/db-backup
```

## 🐛 Troubleshooting

### Backend won't start
- Check logs: `railway logs` or `heroku logs --tail`
- Verify environment variables
- Check database connection

### Frontend can't reach API
- Verify CORS settings
- Check API URL in frontend .env
- Test API directly: `curl https://your-api.com/health`

### Database connection errors
- Check DATABASE_URL format
- Verify database is running
- Check firewall rules

---

## 📈 Cost Optimization

### Free Tier (Development)
- Vercel: FREE
- Railway: FREE (500 hours/month)
- Total: **$0/month**

### Production (Low Traffic)
- Vercel: FREE
- Railway: $5/month
- Total: **$5/month**

### Production (High Traffic)
- Vercel Pro: $20/month
- Railway: $20/month
- Total: **$40/month**

Still cheaper than TradeZella! 💰

---

## ✅ Post-Deployment

- [ ] Test all features in production
- [ ] Create admin account
- [ ] Set up monitoring
- [ ] Configure backups
- [ ] Update DNS records
- [ ] Share with friends! 🎉

---

**Your Trading Journal is now live! 🚀**

Share the URL with your trading friends and start tracking together!

