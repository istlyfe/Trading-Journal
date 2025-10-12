# Trading Journal - Vercel Deployment Guide

## Overview
This guide will help you deploy the Trading Journal application to Vercel with a PostgreSQL database.

## Prerequisites
- Vercel account
- GitHub repository
- PostgreSQL database (Supabase, Railway, or Neon)

## Deployment Steps

### 1. Database Setup
Choose one of these PostgreSQL providers:

#### Option A: Supabase (Recommended)
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Get your database URL from Settings > Database
4. Note down the connection string

#### Option B: Railway
1. Go to [railway.app](https://railway.app)
2. Create a new PostgreSQL service
3. Get the connection string from the service

#### Option C: Neon
1. Go to [neon.tech](https://neon.tech)
2. Create a new database
3. Get the connection string

### 2. Vercel Project Setup

#### Frontend Deployment
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Set the root directory to `frontend`
5. Configure environment variables:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.vercel.app/api
   ```

#### Backend Deployment
1. Create another Vercel project for the backend
2. Set the root directory to `backend`
3. Configure environment variables:
   ```
   DATABASE_URL=postgresql://username:password@host:port/database
   SECRET_KEY=your-secret-key-change-this-in-production
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   ENVIRONMENT=production
   ALLOWED_ORIGINS=https://your-frontend-url.vercel.app
   ```

### 3. Environment Variables

#### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=https://your-backend-url.vercel.app/api
NEXT_PUBLIC_APP_NAME=Trading Journal
NEXT_PUBLIC_APP_VERSION=1.0.0
```

#### Backend (.env)
```bash
DATABASE_URL=postgresql://username:password@host:port/database
SECRET_KEY=your-secret-key-change-this-in-production-use-openssl-rand-hex-32
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
ENVIRONMENT=production
ALLOWED_ORIGINS=https://your-frontend-url.vercel.app
```

### 4. Database Migration
After deployment, you'll need to run database migrations:

```bash
# Connect to your production database
psql $DATABASE_URL

# Run the SQL commands from the migration scripts
# (Copy the SQL from migrate_accounts.py and migrate_trades.py)
```

### 5. Custom Domain (Optional)
1. In Vercel dashboard, go to your project settings
2. Add your custom domain
3. Update DNS records as instructed
4. Update environment variables with new domain

## Alternative Deployment Options

### Option 1: Full-Stack Vercel Deployment
Deploy both frontend and backend as separate Vercel projects:

1. **Frontend**: Deploy `frontend/` directory
2. **Backend**: Deploy `backend/` directory as a Python function
3. **Database**: Use Supabase/Neon/Railway PostgreSQL

### Option 2: Hybrid Deployment
- **Frontend**: Vercel
- **Backend**: Railway/Render/DigitalOcean
- **Database**: PostgreSQL provider

### Option 3: Docker Deployment
Deploy using Docker containers to any cloud provider.

## Production Checklist

- [ ] Database setup and migrations
- [ ] Environment variables configured
- [ ] SSL certificates enabled
- [ ] CORS settings updated
- [ ] Error handling tested
- [ ] Performance monitoring setup
- [ ] Backup strategy implemented

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Check DATABASE_URL format
   - Verify database credentials
   - Ensure database is accessible from Vercel

2. **CORS Errors**
   - Update ALLOWED_ORIGINS with correct frontend URL
   - Check API endpoint URLs

3. **Build Errors**
   - Check Python version compatibility
   - Verify all dependencies are in requirements.txt
   - Check for missing environment variables

### Support
- Vercel Documentation: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- FastAPI Deployment: https://fastapi.tiangolo.com/deployment/

## Security Considerations

1. **Environment Variables**
   - Never commit .env files
   - Use strong SECRET_KEY
   - Rotate keys regularly

2. **Database Security**
   - Use connection pooling
   - Enable SSL connections
   - Regular backups

3. **API Security**
   - Rate limiting
   - Input validation
   - Authentication tokens

## Monitoring

1. **Vercel Analytics**
   - Enable Vercel Analytics
   - Monitor performance metrics

2. **Error Tracking**
   - Set up error monitoring (Sentry)
   - Log important events

3. **Database Monitoring**
   - Monitor query performance
   - Set up alerts for issues
