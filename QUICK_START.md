# 🚀 Quick Start Guide

## Running the App

### Option 1: Use the Startup Script (Easiest)
```bash
./start.sh
```

### Option 2: Direct Command
```bash
streamlit run app.py
```
or
```bash
python3 -m streamlit run app.py
```

## Your First Trade

1. **Open your browser** to `http://localhost:8501`

2. **Click "Add Trade"** in the sidebar

3. **Fill in the trade details**:
   - Select today's date
   - Enter symbol (e.g., "ES" for E-mini S&P 500)
   - Choose Long or Short
   - Enter entry price
   - Enter number of contracts
   - Set tick value (ES = $12.50, NQ = $5.00)

4. **For closed trades**:
   - Enter exit price
   - Set status to "Closed"
   - The P&L will calculate automatically!

5. **Click "Save Trade"**

## Common Futures Tick Values

| Symbol | Contract | Tick Value |
|--------|----------|------------|
| ES | E-mini S&P 500 | $12.50 |
| NQ | E-mini Nasdaq | $5.00 |
| YM | E-mini Dow | $5.00 |
| CL | Crude Oil | $10.00 |
| GC | Gold | $10.00 |
| NG | Natural Gas | $10.00 |
| ZB | 30-Year T-Bond | $15.625 |

## Key Features to Explore

### 📊 Dashboard
- See your total P&L
- View win rate and trade statistics
- Check cumulative P&L chart
- Analyze performance by symbol

### 📜 Trade History
- Browse all your trades
- Edit any trade details
- Delete incorrect entries
- Filter by symbol, status, or direction

### 📈 Analytics
- Performance by day of week
- P&L distribution
- Win rates by symbol
- Detailed statistics

### 📥 Export Data
- Download as CSV for Excel
- Download as JSON for backup
- Share with your trading coach

## Tips for Success

✅ **Enter trades immediately** after closing them
✅ **Add detailed notes** about what worked or didn't
✅ **Tag strategies** to see which work best
✅ **Review weekly** to identify patterns
✅ **Backup regularly** (just copy the .db file)

## Troubleshooting

### App won't start?
```bash
pip3 install -r requirements.txt
```

### Can't find the database?
Look for `trading_journal.db` in the same folder as `app.py`

### Want to reset everything?
Delete the `trading_journal.db` file (backup first!)

### Access from phone/tablet?
1. Find your computer's local IP (e.g., 192.168.1.100)
2. Run: `streamlit run app.py --server.address 0.0.0.0`
3. Open `http://YOUR_IP:8501` on your device

---

**Need Help?** Check the full README.md for detailed documentation.

**Happy Trading! 📈**

