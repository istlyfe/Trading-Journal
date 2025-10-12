# 📈 Futures Trading Journal

A comprehensive, self-hosted trading journal application specifically designed for futures traders at prop firms. No subscriptions, no Excel - just a clean, modern web interface to track and analyze your trades.

## ✨ Features

### Core Functionality
- **Trade Management**: Add, edit, and delete trades with detailed information
- **Real-time P&L Calculation**: Automatic profit/loss calculations based on tick values
- **Trade Status Tracking**: Monitor open and closed positions
- **Multi-Symbol Support**: Track trades across different futures contracts (ES, NQ, CL, GC, etc.)

### Analytics & Reporting
- **Performance Dashboard**: Real-time metrics including total P&L, win rate, average wins/losses
- **Visual Analytics**: Interactive charts showing cumulative P&L, win/loss distribution, performance by symbol and strategy
- **Advanced Analytics**: Performance breakdown by day of week, trade distribution, and detailed statistics
- **Export Functionality**: Export your data to CSV or JSON for backup or further analysis

### Futures-Specific Features
- **Tick Value Calculations**: Accurate P&L based on futures contract tick values
- **Contract Month Tracking**: Keep track of which contract months you're trading
- **Commission Tracking**: Account for trading fees and commissions
- **Position Size Management**: Track number of contracts per trade

### Trading Insights
- **Strategy Tracking**: Categorize trades by strategy (breakout, momentum, reversal, etc.)
- **Setup Documentation**: Record your trade setups for pattern recognition
- **Trade Notes**: Add detailed notes for each trade to review later
- **Win Rate Analysis**: See which symbols and strategies work best for you

## 🚀 Getting Started

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Installation

1. **Clone or download this repository**
   ```bash
   cd Trading-Journal
   ```

2. **Install required packages**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   streamlit run app.py
   ```

4. **Open your browser**
   The app will automatically open at `http://localhost:8501`

## 📊 How to Use

### Adding a Trade

1. Navigate to **"Add Trade"** from the sidebar
2. Fill in the trade details:
   - **Date & Time**: When you entered and exited the trade
   - **Symbol**: The futures contract (ES, NQ, CL, GC, etc.)
   - **Contract Month**: The specific contract (DEC24, MAR25, etc.)
   - **Direction**: Long or Short
   - **Entry/Exit Prices**: Your entry and exit points
   - **Contracts**: Number of contracts traded
   - **Tick Value**: The dollar value per tick (ES=$12.50, NQ=$5, etc.)
   - **Commission**: Any fees incurred
   - **Strategy & Setup**: Categorize your trade
   - **Notes**: Add any observations or lessons learned
3. Click **"Save Trade"**

### Common Tick Values
- **ES (E-mini S&P 500)**: $12.50 per tick (0.25 point)
- **NQ (E-mini Nasdaq-100)**: $5.00 per tick (0.25 point)
- **CL (Crude Oil)**: $10.00 per tick (0.01 point)
- **GC (Gold)**: $10.00 per tick (0.10 point)
- **YM (E-mini Dow)**: $5.00 per tick (1 point)

### Viewing Your Performance

**Dashboard**: Get a quick overview of your trading performance with key metrics and charts

**Trade History**: Browse all your trades, filter by symbol, status, or direction, and edit or delete trades as needed

**Analytics**: Dive deep into your performance with advanced statistics:
   - Performance by day of week
   - P&L distribution
   - Win rates by symbol
   - Trade distribution analysis

**Export Data**: Download your trading data as CSV or JSON for backup or external analysis

## 💾 Data Storage

All your trade data is stored locally in a SQLite database file (`trading_journal.db`) in the same directory as the application. This means:
- ✅ Your data stays on your computer
- ✅ No internet connection required
- ✅ No subscription fees
- ✅ Complete privacy
- ✅ Easy to backup (just copy the .db file)

## 🎯 Best Practices

1. **Be Consistent**: Enter trades as soon as possible after closing them
2. **Add Notes**: Document what worked and what didn't
3. **Review Regularly**: Use the analytics to identify patterns
4. **Track Everything**: Include commissions for accurate P&L
5. **Categorize**: Use strategies and setups to group similar trades
6. **Backup**: Regularly backup your `trading_journal.db` file

## 🛠️ Customization

The application is built with Python and Streamlit, making it easy to customize:

- **Add new fields**: Modify the database schema in `init_db()`
- **Create custom charts**: Use Plotly to add new visualizations
- **Adjust calculations**: Modify the `calculate_pnl()` function
- **Change styling**: Update the CSS in the `st.markdown()` section

## 📱 Access from Other Devices

To access the journal from other devices on your network:

1. Find your computer's local IP address
2. Run the app with: `streamlit run app.py --server.address 0.0.0.0`
3. Access from other devices at: `http://YOUR_IP:8501`

## 🔒 Security Note

This application is designed for local use. If you expose it to the internet, make sure to:
- Use a VPN or SSH tunnel
- Add authentication
- Use HTTPS
- Keep backups

## 🤝 Support

For issues, questions, or suggestions, please open an issue on GitHub.

## 📜 License

This project is open source and free to use for personal trading purposes.

---

**Happy Trading! 📈💰**

Remember: Past performance is not indicative of future results. Trade responsibly and always manage your risk.

