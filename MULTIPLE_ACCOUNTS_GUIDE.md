# 📊 Multiple Trading Accounts Feature

## Overview

Track trades across multiple prop firm accounts! Perfect for traders with:
- Multiple FTMO accounts
- Different prop firms (TopStep, Apex, etc.)
- Various account sizes
- Evaluation and funded accounts

---

## 🎯 Features

### ✅ What You Can Do

1. **Create Multiple Accounts**
   - FTMO 100K Account
   - TopStep 50K Evaluation
   - Apex Funded Account
   - And more!

2. **Organize Trades by Account**
   - Each trade belongs to a specific account
   - Filter trades by account
   - View performance per account

3. **Track Account Stats**
   - Total P&L per account
   - Win rate per account
   - Open positions per account
   - Account balance tracking

4. **Default Account**
   - Set one account as default
   - Auto-select for new trades
   - Quick switching between accounts

---

## 🚀 Quick Start

### 1. Create Your First Account

**Via API (http://localhost:8000/docs):**
```json
POST /api/accounts

{
  "name": "FTMO 100K",
  "account_number": "FTPROPLUS612950374869",
  "prop_firm": "FTMO",
  "account_size": 100000,
  "current_balance": 100000,
  "is_default": true,
  "notes": "Main trading account"
}
```

**Via Browser Console (temporary until UI is built):**
```javascript
const token = localStorage.getItem('token');

fetch('http://localhost:8000/api/accounts', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'FTMO 100K',
    account_number: 'FTPROPLUS612950374869',
    prop_firm: 'FTMO',
    account_size: 100000,
    current_balance: 100000,
    is_default: true,
    notes: 'Main trading account'
  })
}).then(r => r.json()).then(data => {
  console.log('Account created!', data);
  alert(`Created account: ${data.name} (ID: ${data.id})`);
});
```

### 2. Link Trades to Account

When adding a trade, include `account_id`:
```javascript
{
  "symbol": "NQ",
  "direction": "Long",
  "entry_price": 16000,
  "exit_price": 16020,
  "contracts": 2,
  "tick_value": 5.00,
  "account_id": 1,  // <-- Link to account
  ...
}
```

---

## 📚 API Endpoints

### Account Management

#### Get All Accounts (with stats)
```
GET /api/accounts
```
Returns all your accounts with trading statistics.

#### Get Single Account
```
GET /api/accounts/{account_id}
```

#### Create Account
```
POST /api/accounts
Body: {
  "name": "Account Name",
  "account_number": "123456",
  "prop_firm": "FTMO",
  "account_size": 100000,
  "current_balance": 100000,
  "is_active": true,
  "is_default": false,
  "notes": "Optional notes"
}
```

#### Update Account
```
PUT /api/accounts/{account_id}
Body: { "current_balance": 105000 }
```

#### Delete Account
```
DELETE /api/accounts/{account_id}
```
⚠️ **Warning**: Deletes all trades associated with this account!

#### Get Account Statistics
```
GET /api/accounts/{account_id}/stats
```
Returns detailed performance stats for the account.

---

## 🎨 Frontend Integration (Coming Soon)

The frontend UI will include:
- **Account Selector** in navigation
- **Account Management Page** (create, edit, delete)
- **Per-Account Dashboard** (filtered view)
- **Account Dropdown** in trade entry form
- **Account Filter** in trade history
- **Combined vs Individual** view toggle

### Temporary Workaround

Until the UI is ready, use the API via browser console:

**List All Accounts:**
```javascript
const token = localStorage.getItem('token');
fetch('http://localhost:8000/api/accounts', {
  headers: { 'Authorization': `Bearer ${token}` }
}).then(r => r.json()).then(accounts => {
  console.table(accounts);
});
```

**Create Account:**
```javascript
// See Quick Start section above
```

**Get Account Stats:**
```javascript
const accountId = 1; // Your account ID
const token = localStorage.getItem('token');

fetch(`http://localhost:8000/api/accounts/${accountId}/stats`, {
  headers: { 'Authorization': `Bearer ${token}` }
}).then(r => r.json()).then(stats => {
  console.log('Account Stats:', stats);
});
```

---

## 💡 Use Cases

### Scenario 1: Multiple Prop Firms
```
Account 1: "FTMO 100K"
Account 2: "TopStep 50K" 
Account 3: "Apex Funded"

Track each separately:
- Different strategies per firm
- Compare performance
- Meet individual targets
```

### Scenario 2: Evaluation vs Funded
```
Account 1: "FTMO Evaluation - Phase 1"
Account 2: "FTMO Evaluation - Phase 2"
Account 3: "FTMO Funded"

Progress tracking:
- Pass evaluation phases
- Transition to funded
- Historical comparison
```

### Scenario 3: Multiple Account Sizes
```
Account 1: "Small Account 25K"
Account 2: "Medium Account 50K"
Account 3: "Large Account 200K"

Risk management:
- Different risk per account
- Scale up proven strategies
- Diversify across sizes
```

---

## 🔄 CSV Import with Accounts

When importing CSV, trades are automatically linked to accounts if:
1. Account number in CSV matches an existing account
2. You can manually assign after import

### Auto-Match Example:
```javascript
// Create account with your prop firm account number
{
  "name": "FTMO Account",
  "account_number": "FTPROPLUS612950374869"  // From your CSV
}

// When you import CSV, trades with this account number 
// will be automatically linked!
```

---

## 📊 Account Statistics

Each account tracks:
- **Total P&L**: Sum of all closed trades
- **Total Trades**: Number of trades
- **Win Rate**: Percentage of winning trades
- **Open Positions**: Currently open trades
- **Average Win/Loss**: Average P&L per trade
- **Largest Win/Loss**: Best and worst trades

---

## 🎯 Best Practices

### 1. **Naming Convention**
```
✅ Good: "FTMO 100K - Main"
✅ Good: "TopStep 50K Eval"
✅ Good: "Apex 25K #2"

❌ Bad: "Account1"
❌ Bad: "Test"
```

### 2. **Account Numbers**
- Use your actual prop firm account number
- Helps with CSV import auto-matching
- Easy identification

### 3. **Balance Tracking**
- Update `current_balance` regularly
- Track drawdown
- Monitor profit targets

### 4. **Default Account**
- Set your most-used account as default
- Speeds up trade entry
- Can override per trade

### 5. **Notes Field**
- Add targets: "Target: 10% profit"
- Add dates: "Started: Jan 2024"
- Add status: "Phase 1 evaluation"

---

## 🔧 Database Schema

### Accounts Table
```sql
CREATE TABLE accounts (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  account_number TEXT,
  prop_firm TEXT,
  account_size REAL,
  current_balance REAL,
  is_active BOOLEAN DEFAULT 1,
  is_default BOOLEAN DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Trades Update
```sql
-- Trades now have account_id
ALTER TABLE trades ADD COLUMN account_id INTEGER;
```

---

## 🚧 Roadmap

### Phase 1: Backend (✅ DONE)
- [x] Account model and database
- [x] Account CRUD API
- [x] Link trades to accounts
- [x] Account statistics
- [x] Migration script

### Phase 2: Frontend (Coming Soon)
- [ ] Account management UI
- [ ] Account selector in nav
- [ ] Filter trades by account
- [ ] Per-account dashboard
- [ ] Account dropdown in trade form

### Phase 3: Advanced Features
- [ ] Account groups
- [ ] Multi-account analytics
- [ ] Account comparison charts
- [ ] Export per account
- [ ] Account templates

---

## 🆘 Troubleshooting

### Migration Issues
```bash
# Re-run migration
python3 backend/migrate_add_accounts.py
```

### Check Accounts
```bash
sqlite3 backend/trading_journal.db "SELECT * FROM accounts;"
```

### Link Existing Trades
```sql
-- Link all trades from user 1 to account 1
UPDATE trades 
SET account_id = 1 
WHERE user_id = 1 AND account_id IS NULL;
```

---

## 📖 Examples

### Complete Workflow

**1. Create Accounts:**
```javascript
// FTMO Main
await createAccount({
  name: "FTMO 100K Main",
  prop_firm: "FTMO",
  account_size: 100000,
  is_default: true
});

// TopStep Evaluation
await createAccount({
  name: "TopStep 50K Eval",
  prop_firm: "TopStep",
  account_size: 50000
});
```

**2. Add Trades:**
```javascript
// Trade on FTMO account
await createTrade({
  symbol: "NQ",
  direction: "Long",
  entry_price: 16000,
  exit_price: 16020,
  contracts: 2,
  account_id: 1  // FTMO account
});

// Trade on TopStep account
await createTrade({
  symbol: "ES",
  direction: "Short",
  entry_price: 5000,
  exit_price: 4990,
  contracts: 1,
  account_id: 2  // TopStep account
});
```

**3. View Stats:**
```javascript
// Get FTMO stats
const ftmoStats = await getAccountStats(1);
console.log(`FTMO P&L: $${ftmoStats.total_pnl}`);

// Get TopStep stats
const topstepStats = await getAccountStats(2);
console.log(`TopStep P&L: $${topstepStats.total_pnl}`);
```

---

## ✅ Testing

Test the API at: **http://localhost:8000/docs**

Navigate to the **accounts** section and try:
1. POST - Create an account
2. GET - List all accounts
3. GET /api/accounts/{id}/stats - View statistics

---

**Your trading journal now supports multiple accounts!** 🎉

Next: Frontend UI for easy account management! 🚀

