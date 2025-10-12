# Multiple Trading Accounts Feature

## Overview

The Trading Journal now supports multiple trading accounts! You can create separate accounts for different prop firms (FTMO, TopStep, Apex, etc.) and organize your trades accordingly.

## What's New

### Backend Changes

1. **New `Account` Model** (`backend/app/models/account.py`)
   - Tracks account details: name, account number, prop firm, balance
   - Linked to users with one-to-many relationship
   - Cascading deletes (deleting account removes its trades)
   
2. **Updated `Trade` Model** (`backend/app/models/trade.py`)
   - Added `account_id` foreign key to link trades to accounts
   - Renamed `account` column to `account_number` for legacy CSV imports
   
3. **New API Endpoints** (`/api/accounts`)
   - `GET /api/accounts` - List all accounts with statistics
   - `POST /api/accounts` - Create new account
   - `GET /api/accounts/{id}` - Get specific account
   - `PUT /api/accounts/{id}` - Update account
   - `DELETE /api/accounts/{id}` - Delete account and its trades
   - `GET /api/accounts/{id}/stats` - Get detailed account statistics

4. **Account Statistics**
   Each account displays:
   - Total P&L
   - Win Rate
   - Number of Trades
   - Open Positions
   - Current Balance

### Frontend Changes

1. **New `AccountManager` Component** (`frontend/src/components/AccountManager.tsx`)
   - Beautiful card-based UI for managing accounts
   - Create/Edit/Delete functionality
   - Real-time statistics for each account
   - Default account marking
   - Active/Inactive toggle

2. **Updated Dashboard** (`frontend/src/pages/Dashboard.tsx`)
   - New 2/3 - 1/3 responsive layout
   - Main content (charts, recent trades) on the left
   - Account Manager sidebar on the right (sticky)
   - Seamless integration with existing dashboard

3. **TypeScript Types** (`frontend/src/types/index.ts`)
   - `Account` - Base account interface
   - `AccountWithStats` - Account with trading statistics
   - `AccountCreate` - Schema for creating accounts

4. **API Client** (`frontend/src/api/client.ts`)
   - New `accountsApi` with full CRUD operations

## How to Use

### Creating an Account

1. Go to the **Dashboard**
2. On the right sidebar, click **"New Account"**
3. Fill in the details:
   - **Account Name** (required) - e.g., "FTMO 100K"
   - **Account Number** (optional) - e.g., "FTPROPLUS612950374869"
   - **Prop Firm** (optional) - e.g., "FTMO", "TopStep", "Apex"
   - **Account Size** (optional) - Starting balance
   - **Current Balance** (optional) - Current balance
   - **Set as Default** - Make this the default account for new trades
   - **Active** - Whether this account is active
4. Click **"Create Account"**

### Managing Accounts

- **Edit** - Click the pencil icon to modify account details
- **Delete** - Click the trash icon (confirms before deletion)
- **View Stats** - Each account card shows live statistics:
  - P&L (color-coded: green for profit, red for loss)
  - Win Rate percentage
  - Total number of trades
  - Number of open positions
  - Current balance (if set)

### Default Account

- Mark an account as "Default" to automatically select it for new trades
- Only one account can be default at a time
- Setting a new default automatically unsets the previous one

### Account Cards

Each account displays as a card with:
- **Header**: Name, prop firm, account number
- **Border**: Blue border for default account
- **Statistics Grid**: 2x2 grid of key metrics
- **Actions**: Edit and delete buttons

## Database Schema

### Accounts Table

```sql
CREATE TABLE accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    account_number TEXT,
    prop_firm TEXT,
    account_size REAL,
    current_balance REAL,
    is_active BOOLEAN DEFAULT 1,
    is_default BOOLEAN DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Updated Trades Table

```sql
ALTER TABLE trades ADD COLUMN account_id INTEGER;
ALTER TABLE trades RENAME COLUMN account TO account_number;
```

## Migration

The migration script (`backend/migrate_add_accounts.py`) has already been run to:
1. Create the `accounts` table
2. Add `account_id` column to `trades` table
3. Rename `account` to `account_number` in `trades` table

## Example API Usage

### Create an Account

```bash
curl -X POST http://localhost:8000/api/accounts \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "FTMO 100K Challenge",
    "account_number": "FTPROPLUS612950374869",
    "prop_firm": "FTMO",
    "account_size": 100000,
    "current_balance": 105000,
    "is_default": true
  }'
```

### Get All Accounts with Stats

```bash
curl -X GET http://localhost:8000/api/accounts \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Response:
```json
[
  {
    "id": 1,
    "user_id": 1,
    "name": "FTMO 100K Challenge",
    "account_number": "FTPROPLUS612950374869",
    "prop_firm": "FTMO",
    "account_size": 100000,
    "current_balance": 105000,
    "is_active": true,
    "is_default": true,
    "notes": null,
    "created_at": "2025-10-06T12:00:00Z",
    "updated_at": null,
    "total_trades": 45,
    "total_pnl": 5250.50,
    "win_rate": 64.44,
    "open_positions": 2
  }
]
```

## UI Screenshots (Conceptual)

```
┌─────────────────────────────────┬─────────────────────┐
│                                 │  Trading Accounts   │
│  📊 Dashboard Metrics           │  ┌─────────────────┐│
│  ├─ Total P&L                   │  │ FTMO 100K   ✓  ││
│  ├─ Win Rate                    │  │ FTMO            ││
│  ├─ Total Trades                │  │ P&L: $5,250     ││
│  └─ Open Positions              │  │ Win Rate: 64%   ││
│                                 │  │ Trades: 45      ││
│  📈 Charts                      │  └─────────────────┘│
│  ├─ Cumulative P&L              │  ┌─────────────────┐│
│  └─ Win/Loss Distribution       │  │ TopStep 50K     ││
│                                 │  │ TopStep         ││
│  📋 Recent Trades               │  │ P&L: $2,100     ││
│  └─ Last 10 trades table        │  │ Win Rate: 58%   ││
│                                 │  │ Trades: 32      ││
└─────────────────────────────────┴──└─────────────────┘┘
```

## Next Steps

The next logical enhancements would be:

1. **Account Filtering** - Filter trades by account on Dashboard and Analytics pages
2. **Account Switcher** - Dropdown in the TradeForm to select account
3. **Account Performance Charts** - Compare multiple accounts
4. **Account Import** - Import trades directly to specific accounts
5. **Account Balance Tracking** - Automatic balance updates based on trades

## Troubleshooting

### "Account not found" Error
- Make sure you're authenticated
- Verify the account belongs to the current user

### Can't Delete Account
- Check if you have permission (must own the account)
- Confirm you want to delete (it will remove all associated trades)

### Statistics Not Updating
- Hard refresh your browser (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
- Check that the backend is running
- Verify trades are linked to the account via `account_id`

## Files Modified

### Backend
- `backend/app/models/account.py` (NEW)
- `backend/app/models/user.py` (updated relationships)
- `backend/app/models/trade.py` (added `account_id`)
- `backend/app/schemas/account.py` (NEW)
- `backend/app/schemas/trade.py` (added `account_id`)
- `backend/app/api/routes/accounts.py` (NEW)
- `backend/app/main.py` (added accounts router)
- `backend/migrate_add_accounts.py` (NEW - migration script)

### Frontend
- `frontend/src/types/index.ts` (added Account types)
- `frontend/src/api/client.ts` (added `accountsApi`)
- `frontend/src/components/AccountManager.tsx` (NEW)
- `frontend/src/pages/Dashboard.tsx` (new layout with sidebar)

## Technical Details

### Cascade Deletes
When you delete an account, all associated trades are automatically deleted (via `CASCADE` in the database and SQLAlchemy `cascade="all, delete-orphan"`).

### Default Account Logic
- Only one account can be default per user
- Setting a new default automatically unsets the previous one
- This is enforced in the backend API

### Statistics Calculation
Statistics are calculated in real-time from the database:
- Filters closed trades for P&L calculations
- Calculates win rate as: `(winning_trades / total_trades) * 100`
- Counts open positions separately

### Responsive Design
The layout is fully responsive:
- Desktop (lg): 2/3 main content, 1/3 sidebar
- Tablet/Mobile: Single column, stacked layout
- Sidebar becomes sticky on desktop for easy access while scrolling

## Support

If you encounter any issues or have feature requests, please create an issue in the repository.

---

**Version**: 2.1.0  
**Date**: October 6, 2025  
**Status**: ✅ Production Ready

