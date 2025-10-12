# Quick Vercel Deployment Guide

## 🚀 Deploy in 5 Steps

### Step 1: Database Setup (5 minutes)
1. Go to [supabase.com](https://supabase.com) and create account
2. Create new project → "Trading Journal"
3. Copy the database URL from Settings → Database
4. Save it for Step 3

### Step 2: Backend Deployment (5 minutes)
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "New Project" → Import your repository
3. **Important**: Set Root Directory to `backend`
4. Add Environment Variables:
   ```
   DATABASE_URL = [your-supabase-url]
   SECRET_KEY = your-secret-key-here
   ALLOWED_ORIGINS = https://your-frontend-url.vercel.app
   ```
5. Deploy and copy the backend URL

### Step 3: Frontend Deployment (5 minutes)
1. Create another Vercel project
2. Set Root Directory to `frontend`
3. Add Environment Variable:
   ```
   NEXT_PUBLIC_API_URL = https://your-backend-url.vercel.app/api
   ```
4. Deploy

### Step 4: Database Migration (2 minutes)
Run this SQL in Supabase SQL Editor:

```sql
-- Create users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR UNIQUE NOT NULL,
    username VARCHAR UNIQUE NOT NULL,
    hashed_password VARCHAR NOT NULL,
    full_name VARCHAR,
    is_active BOOLEAN DEFAULT TRUE,
    is_superuser BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Create accounts table
CREATE TABLE accounts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) NOT NULL,
    name VARCHAR NOT NULL,
    firm VARCHAR NOT NULL,
    account_type VARCHAR NOT NULL,
    balance FLOAT NOT NULL DEFAULT 0.0,
    currency VARCHAR NOT NULL DEFAULT 'USD',
    status VARCHAR NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Create trades table
CREATE TABLE trades (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) NOT NULL,
    account_id INTEGER REFERENCES accounts(id),
    symbol VARCHAR NOT NULL,
    strategy VARCHAR,
    side VARCHAR NOT NULL,
    quantity FLOAT NOT NULL,
    entry_price FLOAT NOT NULL,
    exit_price FLOAT,
    entry_time VARCHAR NOT NULL,
    exit_time VARCHAR,
    stop_loss FLOAT,
    take_profit FLOAT,
    commission FLOAT,
    fees FLOAT,
    net_pnl FLOAT,
    gross_pnl FLOAT,
    status VARCHAR NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_accounts_user_id ON accounts(user_id);
CREATE INDEX idx_trades_user_id ON trades(user_id);
CREATE INDEX idx_trades_account_id ON trades(account_id);
CREATE INDEX idx_trades_symbol ON trades(symbol);
CREATE INDEX idx_trades_status ON trades(status);
CREATE INDEX idx_trades_entry_time ON trades(entry_time);
```

### Step 5: Add Test User (1 minute)
Run this SQL to add a test user:

```sql
INSERT INTO users (email, username, hashed_password, full_name) 
VALUES ('test@example.com', 'testuser', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4V5V5V5V5V', 'Test User');
```

## 🎉 You're Live!

Your Trading Journal is now deployed and accessible at:
- Frontend: `https://your-frontend-name.vercel.app`
- Backend API: `https://your-backend-name.vercel.app/api`

## 🔧 Troubleshooting

**Database Connection Issues:**
- Check DATABASE_URL format: `postgresql://user:pass@host:port/db`
- Ensure Supabase allows connections from Vercel

**CORS Errors:**
- Update ALLOWED_ORIGINS with your frontend URL
- Check API calls are going to correct backend URL

**Build Failures:**
- Check Python version (should be 3.9)
- Verify all dependencies in requirements.txt
- Check environment variables are set

## 📱 Next Steps

1. **Custom Domain**: Add your domain in Vercel settings
2. **SSL**: Automatically handled by Vercel
3. **Monitoring**: Enable Vercel Analytics
4. **Backups**: Set up Supabase backups
5. **Security**: Rotate SECRET_KEY regularly

## 🆘 Need Help?

- Check the full [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions
- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
