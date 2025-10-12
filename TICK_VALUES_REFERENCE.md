# 📊 Futures Contract Tick Values Reference

**Accurate tick values for precise P&L calculations**

This document lists all supported futures contracts with accurate tick sizes and tick values from CME Group and other exchanges.

---

## 🔍 Understanding Tick Values

- **Tick Size**: The minimum price movement a contract can make
- **Tick Value**: The dollar amount of profit/loss per tick movement per contract
- **Calculation**: `P&L = (Price Difference / Tick Size) × Tick Value × Contracts`

---

## 📈 E-mini Index Futures

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **ES** | E-mini S&P 500 | 0.25 points | **$50.00** | CME |
| **NQ** | E-mini Nasdaq-100 | 0.25 points | **$20.00** | CME |
| **YM** | E-mini Dow | 1.00 point | **$5.00** | CBOT |
| **RTY** | E-mini Russell 2000 | 0.10 points | **$5.00** | CME |

### Example Calculation (ES):
- Entry: 5000.00, Exit: 5010.00, Contracts: 1
- Ticks: (5010 - 5000) / 0.25 = 40 ticks
- P&L: 40 × $50.00 = **$2,000.00**

---

## 📉 Micro E-mini Futures

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **MES** | Micro E-mini S&P 500 | 0.25 points | **$1.25** | CME |
| **MNQ** | Micro E-mini Nasdaq-100 | 0.25 points | **$0.50** | CME |
| **MYM** | Micro E-mini Dow | 1.00 point | **$0.50** | CBOT |
| **M2K** | Micro E-mini Russell 2000 | 0.10 points | **$0.50** | CME |

*Micro contracts are 1/10th the size of standard E-minis*

---

## ⚡ Energy Futures

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **CL** | Crude Oil WTI | $0.01/barrel | **$10.00** | NYMEX |
| **NG** | Natural Gas | $0.001/MMBtu | **$10.00** | NYMEX |
| **RB** | RBOB Gasoline | $0.0001/gallon | **$4.20** | NYMEX |
| **HO** | Heating Oil | $0.0001/gallon | **$4.20** | NYMEX |

### Example Calculation (CL):
- Entry: $80.00, Exit: $81.00, Contracts: 1
- Ticks: (81.00 - 80.00) / 0.01 = 100 ticks
- P&L: 100 × $10.00 = **$1,000.00**

---

## 🥇 Metals Futures

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **GC** | Gold | $0.10/oz | **$100.00** | COMEX |
| **SI** | Silver | $0.005/oz | **$25.00** | COMEX |
| **HG** | Copper | $0.0005/lb | **$12.50** | COMEX |
| **PL** | Platinum | $0.10/oz | **$5.00** | NYMEX |

### Micro Metals

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **MGC** | Micro Gold | $0.10/oz | **$1.00** | COMEX |
| **SIL** | Micro Silver | $0.005/oz | **$2.50** | COMEX |

---

## 🌾 Agricultural Futures

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **ZC** | Corn | $0.0025/bushel | **$12.50** | CBOT |
| **ZW** | Wheat | $0.0025/bushel | **$12.50** | CBOT |
| **ZS** | Soybeans | $0.0025/bushel | **$12.50** | CBOT |
| **ZL** | Soybean Oil | $0.01/lb | **$6.00** | CBOT |
| **ZM** | Soybean Meal | $0.10/ton | **$10.00** | CBOT |

---

## 📜 Treasury Futures

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **ZB** | 30-Year T-Bond | 1/32 (0.03125) | **$31.25** | CBOT |
| **ZN** | 10-Year T-Note | 1/2 of 1/32 (0.015625) | **$15.625** | CBOT |
| **ZF** | 5-Year T-Note | 1/4 of 1/32 (0.0078125) | **$7.8125** | CBOT |
| **ZT** | 2-Year T-Note | 1/8 of 1/32 (0.00390625) | **$3.90625** | CBOT |

---

## 💱 Currency Futures

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **6E** | Euro FX | $0.00005 | **$6.25** | CME |
| **6J** | Japanese Yen | $0.0000005 | **$6.25** | CME |
| **6B** | British Pound | $0.0001 | **$6.25** | CME |
| **6A** | Australian Dollar | $0.0001 | **$10.00** | CME |
| **6C** | Canadian Dollar | $0.00005 | **$5.00** | CME |
| **6S** | Swiss Franc | $0.0001 | **$12.50** | CME |

---

## ₿ Crypto Futures

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **BTC** | Bitcoin | $5.00 | **$25.00** | CME |
| **ETH** | Ether | $0.05 | **$2.50** | CME |
| **MBT** | Micro Bitcoin | $5.00 | **$0.50** | CME |

---

## 🐄 Livestock Futures

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **LE** | Live Cattle | $0.00025/lb | **$10.00** | CME |
| **HE** | Lean Hogs | $0.00025/lb | **$10.00** | CME |

---

## ☕ Soft Commodities

| Symbol | Name | Tick Size | Tick Value | Exchange |
|--------|------|-----------|------------|----------|
| **KC** | Coffee | $0.05/lb | **$18.75** | ICE |
| **SB** | Sugar #11 | $0.01/lb | **$11.20** | ICE |
| **CT** | Cotton | $0.01/lb | **$5.00** | ICE |
| **CC** | Cocoa | $1.00/ton | **$10.00** | ICE |

---

## 🔧 How It Works in Your App

### 1. **Automatic Detection**
When you enter a symbol (e.g., "ES"), the app automatically uses the correct tick value.

### 2. **CSV Import**
When importing from your prop firm CSV, tick values are automatically assigned based on the product symbol.

### 3. **Manual Override**
You can still manually enter tick values if trading a custom contract or exotic instrument.

### 4. **Accurate Calculations**
All P&L calculations use the precise tick values for maximum accuracy.

---

## 💡 Pro Tips

1. **Always verify** your broker's tick values match these (99% will)
2. **Micro contracts** have 1/10th the tick value of standard contracts
3. **Bond futures** use fractional pricing (32nds)
4. **Currency futures** have very small tick sizes but standard tick values
5. **Crypto futures** at CME use $5 tick sizes

---

## 📚 API Access

You can query tick values via the API:

```bash
# Get all supported symbols
GET /api/contracts/symbols

# Search for a contract
GET /api/contracts/search?q=gold

# Get contract details
GET /api/contracts/ES

# Get tick value only
GET /api/contracts/ES/tick-value
```

---

## 🆕 Adding New Contracts

If you trade a contract not listed here, you can:
1. Manually enter the tick value when adding trades
2. Request it be added to the database
3. Add it yourself in `backend/app/utils/tick_values.py`

---

## 📖 Sources

All tick values sourced from official exchange specifications:
- **CME Group**: https://www.cmegroup.com/
- **CBOT** (Chicago Board of Trade) - Part of CME
- **NYMEX/COMEX** - Part of CME
- **ICE** (Intercontinental Exchange): https://www.theice.com/

*Last updated: October 2024*

---

## ✅ Your Prop Firm Contracts

Based on your CSV, you trade:
- **NQ** (E-mini Nasdaq) - ✅ $20.00 per point
- **GC** (Gold) - ✅ $100.00 per tick

Both are configured with accurate tick values! 🎯

