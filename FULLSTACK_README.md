# 📈 Trading Journal - Full Stack Web Application

A modern, professional futures trading journal built with React + TypeScript + FastAPI. Track trades, analyze performance, and share with your trading friends!

## 🎯 Features

### 💰 Trade Management
- **Manual Entry** - Add trades with complete details
- **CSV Import** - Import trades directly from prop firm exports
- **Auto P&L Calculation** - Automatic futures P&L based on tick values
- **Open/Closed Tracking** - Monitor active and completed positions
- **Edit/Delete** - Full CRUD operations on all trades

### 📊 Analytics Dashboard
- **Real-time Metrics** - Total P&L, win rate, average wins/losses
- **Visual Charts** - Cumulative P&L, win/loss distribution
- **Performance Breakdown** - By symbol, strategy, and time period
- **Advanced Analytics** - Deep dive into trading patterns

### 🔐 Multi-User Support
- **User Authentication** - JWT-based secure login
- **Personal Accounts** - Each user has their own private data
- **Share with Friends** - Deploy once, share with your trading crew

### 📱 Modern UI
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Professional Look** - Clean, modern interface like TradeZella
- **Fast & Smooth** - React with optimized performance
- **Dark Mode Ready** - Easy to add if needed

## 🏗️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe code
- **Vite** - Lightning-fast build tool
- **TailwindCSS** - Utility-first CSS
- **Recharts** - Beautiful charts
- **React Router** - Client-side routing
- **Axios** - HTTP client

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - SQL ORM
- **PostgreSQL/SQLite** - Database (SQLite for dev, PostgreSQL for production)
- **JWT** - Authentication
- **Pydantic** - Data validation
- **Python 3.8+** - Backend language

## 📦 Project Structure

```
Trading-Journal/
├── backend/                    # FastAPI Backend
│   ├── app/
│   │   ├── api/
│   │   │   └── routes/        # API endpoints
│   │   ├── core/              # Config, security, database
│   │   ├── models/            # Database models
│   │   ├── schemas/           # Pydantic schemas
│   │   ├── utils/             # Utilities (P&L calc, CSV import)
│   │   └── main.py            # FastAPI app
│   ├── requirements.txt
│   └── .env
│
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── api/               # API client
│   │   ├── components/        # Reusable components
│   │   ├── hooks/             # Custom hooks
│   │   ├── pages/             # Page components
│   │   ├── types/             # TypeScript types
│   │   ├── utils/             # Utility functions
│   │   ├── App.tsx            # Main app component
│   │   └── main.tsx           # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+ and npm
- Git

### 1. Clone the Repository

```bash
cd Trading-Journal
```

### 2. Set Up Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
cp .env.example .env

# Start the backend server
uvicorn app.main:app --reload
```

Backend will run at: **http://localhost:8000**
API Docs (automatic): **http://localhost:8000/docs**

### 3. Set Up Frontend

Open a **new terminal window**:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Frontend will run at: **http://localhost:3000**

### 4. Create Your First User

1. Open http://localhost:3000
2. Click "Sign up"
3. Create an account
4. Start trading!

## 📊 CSV Import

Your prop firm CSV is already compatible! To import:

1. Go to "Add Trade" page
2. Click "Choose CSV File"
3. Select your prop firm export
4. Trades will be automatically matched and imported

### Supported CSV Format
- Must have columns: `B/S`, `Product`, `avgPrice`, `filledQty`, `Fill Time`, `Status`
- Works with most prop firm exports (FTMO, TopStep, etc.)

## 🎨 Key Features Explained

### Dashboard
- **Metrics Cards** - Quick overview of performance
- **Cumulative P&L Chart** - Track growth over time
- **Win/Loss Pie Chart** - Visualize success rate
- **Recent Trades Table** - Quick access to latest trades

### Add Trade
- **Manual Entry Form** - Full control over trade details
- **CSV Import** - Batch import from prop firm
- **Auto Calculations** - P&L calculated automatically
- **Validation** - Ensures data quality

### Trade History
- **Filterable Table** - Filter by symbol, status, direction
- **Full Details** - All trade information displayed
- **Edit/Delete** - Manage your trades
- **Search** - Find specific trades quickly

### Analytics
- **Symbol Performance** - See which instruments you trade best
- **Strategy Performance** - Identify winning strategies
- **Visual Charts** - Bar charts for easy comparison
- **Detailed Tables** - Export-ready data

## 🔐 Authentication

The app uses JWT (JSON Web Tokens) for secure authentication:

- **Tokens stored in localStorage** - Persists across sessions
- **Auto logout on token expiry** - Security first
- **Protected routes** - Can't access without login
- **Per-user data** - Everyone sees only their trades

## 🚀 Deployment

### Quick Deploy (Recommended)

#### Frontend (Vercel) - FREE
```bash
cd frontend
npm run build

# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### Backend (Railway) - $5/month
1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Connect your GitHub repo
4. Select `backend` directory
5. Add environment variables:
   - `DATABASE_URL` (PostgreSQL provided by Railway)
   - `SECRET_KEY` (generate with `openssl rand -hex 32`)
6. Deploy!

### Environment Variables

**Backend (.env)**:
```env
DATABASE_URL=postgresql://user:pass@host:5432/trading_journal
SECRET_KEY=your-secret-key-here
ALLOWED_ORIGINS=https://your-frontend-url.vercel.app
```

**Frontend (.env)**:
```env
VITE_API_URL=https://your-backend-url.railway.app
```

## 💡 Usage Tips

### For Best Results:
1. **Enter trades immediately** after closing them
2. **Add notes** on each trade - future you will thank you
3. **Tag strategies** to see what works
4. **Review analytics weekly** to spot patterns
5. **Backup regularly** by exporting to CSV

### Common Tick Values:
| Symbol | Contract | Tick Value |
|--------|----------|------------|
| **ES** | E-mini S&P 500 | $12.50 |
| **NQ** | E-mini Nasdaq | $5.00 |
| **CL** | Crude Oil | $10.00 |
| **GC** | Gold | $10.00 |
| **YM** | E-mini Dow | $5.00 |

## 🔧 Development

### Backend Development
```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

Access API docs at http://localhost:8000/docs (automatic!)

### Frontend Development
```bash
cd frontend
npm run dev
```

Hot reload enabled - changes reflect immediately!

### Database Migrations
```bash
# Backend uses SQLAlchemy
# Tables are created automatically on first run

# To reset database:
rm trading_journal.db  # SQLite only
# Or drop/recreate PostgreSQL database
```

## 📱 Mobile Access

The app is fully responsive! To access from your phone:

1. Find your computer's local IP (e.g., 192.168.1.100)
2. Update backend CORS to allow your IP
3. Update frontend API URL
4. Visit from your phone's browser

Or deploy to production for access from anywhere!

## 🤝 Sharing with Friends

### Option 1: Deploy Online (Best)
- Deploy to Vercel + Railway
- Share the URL with friends
- Everyone creates their own account
- Everyone's data stays private

### Option 2: Local Network
- Run on your computer
- Friends connect via your local IP
- Only works when you're online

## 🎯 What's Different from Streamlit?

| Feature | Streamlit (Old) | React + FastAPI (New) |
|---------|----------------|---------------------|
| **UI** | Basic | Professional ⭐ |
| **Speed** | Slow | Fast ⭐ |
| **Mobile** | Poor | Great ⭐ |
| **Multi-user** | ❌ No | ✅ Yes ⭐ |
| **Access** | Local only | Anywhere ⭐ |
| **Auth** | None | JWT ⭐ |
| **Customizable** | Limited | Fully ⭐ |
| **Scalable** | No | Yes ⭐ |

## 🐛 Troubleshooting

### Backend won't start?
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### Frontend errors?
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS errors?
- Check `ALLOWED_ORIGINS` in backend `.env`
- Make sure it includes your frontend URL

### Database errors?
- Delete `trading_journal.db` (development only)
- Check `DATABASE_URL` in `.env`

## 📈 Future Enhancements

Potential features to add:
- [ ] Trade screenshots upload
- [ ] Broker API integration
- [ ] Mobile native apps
- [ ] Real-time trade sync
- [ ] Advanced backtesting
- [ ] Trade journals/notes
- [ ] Social features (compare with friends)
- [ ] Email notifications
- [ ] Dark mode
- [ ] Export to PDF reports

## 💰 Cost Breakdown

### Free Tier (Good for personal use)
- **Frontend**: Vercel FREE
- **Backend**: Railway $0 (500 hours/month)
- **Database**: SQLite or Railway PostgreSQL FREE tier
- **Total**: $0/month

### Production Tier (Unlimited use)
- **Frontend**: Vercel FREE or Pro $20/month
- **Backend**: Railway $5-20/month
- **Database**: Railway PostgreSQL included
- **Total**: $5-40/month

Compare to TradeZella: $49-199/month 💸

## 📜 License

This project is open source for personal use. Feel free to modify and enhance!

## 🙏 Credits

Built for futures traders who want a professional trading journal without paying monthly subscriptions.

---

**Happy Trading! 📈💰**

Remember: The best trade journal is the one you actually use! 🎯

