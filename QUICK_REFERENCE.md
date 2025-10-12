# ⚡ Quick Reference Card

## 🚀 Starting the App

### Development Mode
```bash
# Option 1: Both servers with one command
./start-dev.sh

# Option 2: Manually
# Terminal 1 - Backend:
cd backend && source venv/bin/activate && uvicorn app.main:app --reload

# Terminal 2 - Frontend:
cd frontend && npm run dev
```

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 📦 Installation

### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend
```bash
cd frontend
npm install
```

## 🎯 Common Tasks

### Import CSV Trades
1. Go to "Add Trade" page
2. Click "Choose CSV File"
3. Select your prop firm export
4. Trades import automatically

### Add Manual Trade
1. Click "Add Trade" in sidebar
2. Fill in trade details
3. Click "Save Trade"

### View Analytics
1. Click "Analytics" in sidebar
2. See performance by symbol and strategy

## 🔐 First User Setup

1. Open http://localhost:3000
2. Click "Sign up"
3. Create account:
   - Email: your@email.com
   - Username: trader1
   - Password: (secure password)
4. Login and start trading!

## 🐛 Quick Fixes

### Backend Issues
```bash
# Reset database
rm backend/trading_journal.db

# Reinstall dependencies
pip install --force-reinstall -r backend/requirements.txt
```

### Frontend Issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear cache
npm run build -- --force
```

### CORS Errors
Update `backend/app/core/config.py`:
```python
ALLOWED_ORIGINS: List[str] = [
    "http://localhost:3000",
    "http://localhost:5173",  # Vite alternative port
]
```

## 📊 Common Tick Values (Now Accurate!)

### ✨ Auto-Detection Enabled
The app now automatically uses accurate tick values for 50+ contracts!

| Symbol | Name | Tick Value | Exchange |
|--------|------|------------|----------|
| **ES** | E-mini S&P 500 | $12.50 | CME |
| **NQ** | E-mini Nasdaq | $5.00 | CME |
| **YM** | E-mini Dow | $5.00 | CBOT |
| **RTY** | E-mini Russell | $5.00 | CME |
| **CL** | Crude Oil | $10.00 | NYMEX |
| **GC** | Gold | $10.00 | COMEX |
| **SI** | Silver | $25.00 | COMEX |
| **NG** | Natural Gas | $10.00 | NYMEX |
| **ZB** | 30-Year Bond | $31.25 | CBOT |
| **ZN** | 10-Year Note | $15.625 | CBOT |

**See [TICK_VALUES_REFERENCE.md](TICK_VALUES_REFERENCE.md) for complete list of 50+ contracts!**

### Check Tick Value via API:
```bash
curl http://localhost:8000/api/contracts/ES/tick-value
curl http://localhost:8000/api/contracts/search?q=gold
```

## 🔧 Environment Variables

### Backend (.env)
```env
DATABASE_URL=sqlite:///./trading_journal.db
SECRET_KEY=your-secret-key-min-32-chars
ALLOWED_ORIGINS=http://localhost:3000
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000
```

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Trades
- `GET /api/trades` - Get all trades
- `POST /api/trades` - Create trade
- `PUT /api/trades/{id}` - Update trade
- `DELETE /api/trades/{id}` - Delete trade
- `POST /api/trades/import/csv` - Import CSV

### Analytics
- `GET /api/analytics/summary` - Dashboard metrics
- `GET /api/analytics/by-symbol` - Symbol performance
- `GET /api/analytics/by-strategy` - Strategy performance
- `GET /api/analytics/cumulative-pnl` - Cumulative P&L

## 🚀 Deployment Quick Links

### Vercel (Frontend)
```bash
cd frontend
npm i -g vercel
vercel --prod
```

### Railway (Backend)
1. Go to railway.app
2. New Project → Deploy from GitHub
3. Add PostgreSQL database
4. Set environment variables
5. Deploy!

## 💡 Pro Tips

1. **Backup regularly**: Export to CSV weekly
2. **Add notes**: Document why trades worked/failed
3. **Tag strategies**: Find your edge
4. **Review weekly**: Use analytics to improve
5. **Share with friends**: Deploy and invite your crew

## 📚 Documentation

- **Full Guide**: [FULLSTACK_README.md](FULLSTACK_README.md)
- **Deploy**: [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
- **Architecture**: [ARCHITECTURE.md](ARCHITECTURE.md)
- **Tick Values**: [TICK_VALUES_REFERENCE.md](TICK_VALUES_REFERENCE.md) ⭐ NEW!

## 🆘 Need Help?

1. Check API docs: http://localhost:8000/docs
2. Read the full README
3. Check GitHub issues
4. Review error logs:
   - Backend: Terminal output
   - Frontend: Browser console (F12)

## 🎯 Quick Commands

```bash
# Install everything
cd backend && pip install -r requirements.txt && cd ../frontend && npm install

# Start both servers
./start-dev.sh

# Build for production
cd frontend && npm run build

# Test backend
cd backend && pytest

# Format code
cd frontend && npm run lint
```

---

**Happy Trading! 📈**

