# 📈 Trading Journal - Professional Futures Trading Platform

> **A modern web application for futures traders at prop firms**

Track trades, analyze performance, import from CSV, and share with your trading crew - all without subscription fees!

![Trading Journal](https://img.shields.io/badge/Version-2.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Python](https://img.shields.io/badge/Python-3.8+-yellow)
![React](https://img.shields.io/badge/React-18-cyan)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## 🌟 What's Included

This repository contains **TWO complete applications**:

### 1️⃣ Streamlit Version (Quick Start)
- **File**: `app.py`
- **Best for**: Personal use, quick setup
- **Setup time**: 5 minutes
- **Tech**: Python + Streamlit
- **Cost**: Free
- [View Streamlit README](README.md)

### 2️⃣ Full Stack Web App (Production) ⭐ **NEW!**
- **Directories**: `backend/` + `frontend/`
- **Best for**: Sharing with friends, professional look
- **Setup time**: 30 minutes
- **Tech**: React + TypeScript + FastAPI
- **Cost**: $0-10/month
- **[View Full Stack README](FULLSTACK_README.md)** ← Start here!

## 🎯 Which Version Should You Use?

### Use Streamlit if:
- ✅ You only need it for yourself
- ✅ You want the quickest setup
- ✅ Local access is fine
- ✅ You're comfortable with Python

### Use Full Stack if:
- ✅ You want to share with friends
- ✅ You want professional UI/UX
- ✅ You need mobile access
- ✅ You want multi-user support
- ✅ You want to deploy online

## 🚀 Quick Start

### Option 1: Streamlit (Fastest)

```bash
pip3 install -r requirements.txt
streamlit run app.py
```

Open http://localhost:8501

### Option 2: Full Stack (Best)

```bash
./start-dev.sh
```

- Backend: http://localhost:8000
- Frontend: http://localhost:3000

**Or follow the detailed guide**: [FULLSTACK_README.md](FULLSTACK_README.md)

## ✨ Key Features

### 💰 Complete Trade Management
- Manual trade entry with full details
- CSV import from prop firm exports (FTMO, TopStep, etc.)
- Automatic P&L calculations for futures
- Open/Closed position tracking
- Edit and delete trades

### 📊 Powerful Analytics
- Real-time dashboard with key metrics
- Cumulative P&L charts
- Win/Loss distribution
- Performance by symbol and strategy
- Advanced trade analytics

### 🔐 Multi-User Support (Full Stack Only)
- Secure JWT authentication
- Personal accounts for each user
- Private data per user
- Share app with friends

### 📱 Modern Features
- Responsive design (mobile-friendly)
- Real-time updates
- Export to CSV/JSON
- Professional UI
- Fast and smooth

## 📊 Supported Futures Contracts

| Symbol | Contract | Tick Value |
|--------|----------|------------|
| **ES** | E-mini S&P 500 | $12.50 |
| **NQ** | E-mini Nasdaq | $5.00 |
| **YM** | E-mini Dow | $5.00 |
| **CL** | Crude Oil | $10.00 |
| **GC** | Gold | $10.00 |
| **NG** | Natural Gas | $10.00 |

...and any other futures contract!

## 📁 Repository Structure

```
Trading-Journal/
├── app.py                      # Streamlit app (simple version)
├── requirements.txt            # Python dependencies (Streamlit)
├── README.md                   # Streamlit documentation
│
├── backend/                    # FastAPI Backend (full stack)
│   ├── app/
│   │   ├── api/routes/        # API endpoints
│   │   ├── models/            # Database models
│   │   ├── schemas/           # Data validation
│   │   └── main.py            # FastAPI app
│   └── requirements.txt
│
├── frontend/                   # React Frontend (full stack)
│   ├── src/
│   │   ├── pages/             # Dashboard, Trades, Analytics
│   │   ├── components/        # Reusable UI components
│   │   └── api/               # API client
│   └── package.json
│
├── FULLSTACK_README.md         # Full stack documentation
├── DEPLOYMENT_GUIDE.md         # How to deploy online
└── start-dev.sh                # Quick start script
```

## 🎓 Documentation

- **[Streamlit Version](README.md)** - Simple, local version
- **[Full Stack Version](FULLSTACK_README.md)** - Modern web app
- **[Deployment Guide](DEPLOYMENT_GUIDE.md)** - Deploy to production
- **[Architecture Guide](ARCHITECTURE.md)** - Technical details
- **[Conversion Guide](CONVERT_TO_REACT.md)** - Migrate from Streamlit

## 💡 Use Cases

### Solo Trader
- Use **Streamlit** version
- Track your personal trades
- Run locally on your computer
- Zero cost, zero complexity

### Trading Group (2-10 people)
- Use **Full Stack** version
- Deploy to Railway + Vercel
- Everyone creates an account
- Share performance and learn together
- Cost: $5-10/month

### Professional/Business
- Use **Full Stack** version
- Deploy to custom infrastructure
- Add custom branding
- Integrate with broker APIs
- Full control and scalability

## 🆚 Comparison

| Feature | Streamlit | Full Stack |
|---------|-----------|------------|
| **Setup Time** | 5 min | 30 min |
| **UI Quality** | Good | Excellent ⭐ |
| **Performance** | Moderate | Fast ⭐ |
| **Mobile** | Basic | Great ⭐ |
| **Multi-User** | ❌ | ✅ ⭐ |
| **Authentication** | ❌ | ✅ ⭐ |
| **Deploy Online** | Difficult | Easy ⭐ |
| **Customization** | Limited | Full ⭐ |
| **Cost (Hosted)** | N/A | $0-10/mo |

## 📸 Screenshots

### Dashboard
- Total P&L and performance metrics
- Cumulative P&L chart
- Win/Loss distribution
- Recent trades table

### Trade Entry
- Comprehensive trade form
- CSV import functionality
- Auto P&L calculation
- Validation and error handling

### Analytics
- Performance by symbol
- Performance by strategy
- Detailed statistics
- Visual charts

## 🛠️ Tech Stack

### Streamlit Version
- Python 3.8+
- Streamlit
- SQLite
- Plotly
- Pandas

### Full Stack Version
- **Frontend**: React 18, TypeScript, TailwindCSS, Recharts
- **Backend**: FastAPI, SQLAlchemy, PostgreSQL, JWT
- **Tools**: Vite, Axios, React Router

## 💰 Cost Comparison

| Solution | Cost |
|----------|------|
| **TradeZella** | $49-199/month 💸 |
| **Excel** | Free but painful 😫 |
| **This Project (Streamlit)** | **FREE** ✅ |
| **This Project (Full Stack Hosted)** | **$0-10/month** ✅ |

## 🤝 Contributing

This is an open-source project for traders. Feel free to:
- Fork and customize for your needs
- Submit issues and feature requests
- Contribute improvements

## 📜 License

MIT License - Free to use for personal and commercial purposes.

## 🙏 Acknowledgments

Built for futures traders who want:
- ✅ Professional trading journal
- ✅ No monthly subscriptions
- ✅ Complete control over their data
- ✅ Ability to share with friends

## 🚀 Get Started Now!

### For Solo Trading (Quickest):
```bash
streamlit run app.py
```

### For Sharing with Friends (Best):
Read the [Full Stack README](FULLSTACK_README.md) to get started!

---

**Happy Trading! 📈💰**

Stop paying subscriptions - own your trading journal!

