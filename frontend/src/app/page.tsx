'use client'

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/Navigation"
import { AccountSelector } from "@/components/AccountSelector"
import { AccountForm } from "@/components/AccountForm"
import { AccountManagement } from "@/components/AccountManagement"
import { TradovateImport } from "@/components/TradovateImport"
import { AddTradeDropdown } from "@/components/AddTradeDropdown"
import { TradeForm } from "@/components/TradeForm"
import { RecentTrades } from "@/components/RecentTrades"
import { useAccounts } from "@/hooks/useAccounts"
import { useTrades } from "@/hooks/useTradesApi"
import { ProtectedRoute } from "@/components/ProtectedRoute"
import { TrendingUp, TrendingDown, DollarSign, Activity, BarChart3 } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { ParsedTrade } from "@/utils/tradovateImport"
import { Account } from "@/hooks/useAccounts"

interface CreateAccountData {
  name: string
  firm: string
  accountType: 'FUNDED' | 'CHALLENGE' | 'DEMO'
  balance: number
  currency: string
  status: 'ACTIVE' | 'PAUSED' | 'CLOSED'
}
import { TradeFormData } from "@/types/trade"

export default function Dashboard() {
  const {
    accounts,
    selectedAccount,
    isLoading: accountsLoading,
    createAccount,
    updateAccount,
    deleteAccount,
    selectAccount
  } = useAccounts()

  const { trades, stats: tradeStats, isLoading: tradesLoading, createTrade } = useTrades(selectedAccount?.id ? parseInt(selectedAccount.id) : undefined)

  const [isAccountFormOpen, setIsAccountFormOpen] = useState(false)
  const [isAccountManagementOpen, setIsAccountManagementOpen] = useState(false)
  const [isImportOpen, setIsImportOpen] = useState(false)
  const [isTradeFormOpen, setIsTradeFormOpen] = useState(false)
  const [editingAccount, setEditingAccount] = useState<Account | null>(null)

  const handleCreateAccount = () => {
    setIsAccountFormOpen(true)
  }

  const handleManageAccounts = () => {
    setIsAccountManagementOpen(true)
  }

  const handleAccountFormSubmit = (formData: CreateAccountData) => {
    // Convert AccountForm data to useAccounts format
    const convertedData = {
      name: formData.name,
      firm: formData.firm,
      accountType: formData.accountType.toLowerCase() as 'funded' | 'challenge' | 'demo',
      balance: formData.balance,
      currency: formData.currency,
      status: formData.status.toLowerCase() as 'active' | 'paused' | 'closed'
    }
    
    if (editingAccount) {
      updateAccount(editingAccount.id, convertedData)
    } else {
      createAccount(convertedData)
    }
    setIsAccountFormOpen(false)
    setEditingAccount(null)
  }

  const handleImportTrades = (importedTrades: ParsedTrade[]) => {
    importedTrades.forEach(trade => {
      createTrade({
        accountId: parseInt(trade.accountId),
        symbol: trade.symbol,
        strategy: trade.strategy,
        side: trade.side,
        quantity: trade.quantity,
        entryPrice: trade.entryPrice,
        exitPrice: trade.exitPrice,
        entryTime: trade.entryTime,
        exitTime: trade.exitTime,
        stopLoss: undefined,
        takeProfit: undefined,
        commission: trade.commission,
        fees: trade.fees,
        notes: trade.notes,
        status: trade.status,
        netPnl: trade.netPnl,
        grossPnl: trade.grossPnl
      })
    })
  }

  const handleManualTradeEntry = () => {
    setIsTradeFormOpen(true)
  }

  const handleTradovateImport = () => {
    setIsImportOpen(true)
  }

  const handleTradeFormSubmit = (formData: TradeFormData) => {
    // Convert TradeFormData to createTrade format
    const convertedData = {
      symbol: formData.symbol,
      strategy: formData.strategy,
      side: formData.side,
      quantity: formData.quantity,
      entryPrice: formData.entryPrice,
      exitPrice: formData.exitPrice,
      entryTime: formData.entryTime,
      exitTime: formData.exitTime,
      commission: formData.commission,
      fees: formData.fees,
      notes: formData.notes,
      status: 'open' as const,
      accountId: parseInt(formData.accountId)
    }
    createTrade(convertedData)
    setIsTradeFormOpen(false)
  }

  if (accountsLoading || tradesLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navigation />
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Trading Journal</h1>
              <p className="text-muted-foreground">Professional futures trading journal</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-green-600">
                <div className="w-2 h-2 bg-green-600 rounded-full mr-2" />
                Connected to API
              </Badge>
              <Link href="/trades">
                <Button variant="outline">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Trades
                </Button>
              </Link>
              <AddTradeDropdown
                onManualEntry={handleManualTradeEntry}
                onTradovateImport={handleTradovateImport}
              />
            </div>
          </div>
          
          {/* Account Selector */}
          <div className="mt-4">
            <AccountSelector
              accounts={accounts}
              selectedAccount={selectedAccount}
              onAccountSelect={selectAccount}
              onCreateAccount={handleCreateAccount}
              onManageAccounts={handleManageAccounts}
              onAccountEdit={(account) => {
                setEditingAccount(account)
                setIsAccountFormOpen(true)
              }}
              onAccountDelete={deleteAccount}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total P&L</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${(tradeStats?.totalPnl || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${(tradeStats?.totalPnl || 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                All trades
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(tradeStats?.winRate || 0).toFixed(1)}%
              </div>
              <p className="text-xs text-muted-foreground">
                {tradeStats?.winningTrades || 0}W / {tradeStats?.losingTrades || 0}L
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Trades</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tradeStats?.totalTrades || 0}</div>
              <p className="text-xs text-muted-foreground">
                {tradeStats?.openTrades || 0} open
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Win/Loss</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${(tradeStats?.avgWin || 0).toFixed(0)} / ${(tradeStats?.avgLoss || 0).toFixed(0)}
              </div>
              <p className="text-xs text-muted-foreground">
                Win / Loss
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Cumulative P&L</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                Chart will be implemented with Recharts
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Win/Loss Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                Pie chart will be implemented with Recharts
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Trades */}
        <RecentTrades trades={trades} isLoading={tradesLoading} />
      </main>

      {/* Account Form Modal */}
      <AccountForm
        isOpen={isAccountFormOpen}
        onClose={() => {
          setIsAccountFormOpen(false)
          setEditingAccount(null)
        }}
        onSubmit={handleAccountFormSubmit}
          initialData={editingAccount ? {
            name: editingAccount.name,
            firm: editingAccount.firm,
            accountType: editingAccount.accountType.toUpperCase() as 'FUNDED' | 'CHALLENGE' | 'DEMO',
            balance: editingAccount.balance,
            currency: editingAccount.currency,
            status: editingAccount.status.toUpperCase() as 'ACTIVE' | 'PAUSED' | 'CLOSED'
          } : undefined}
        title={editingAccount ? 'Edit Account' : 'Add New Account'}
      />

      {/* Trade Form Modal */}
      <TradeForm
        isOpen={isTradeFormOpen}
        onClose={() => setIsTradeFormOpen(false)}
        onSubmit={handleTradeFormSubmit}
        accounts={accounts}
        title="Add New Trade"
      />

      {/* Account Management Modal */}
      {isAccountManagementOpen && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsAccountManagementOpen(false)
            }
          }}
        >
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <AccountManagement
              accounts={accounts}
              onAccountCreate={createAccount}
              onAccountUpdate={updateAccount}
              onAccountDelete={deleteAccount}
              onClose={() => setIsAccountManagementOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Tradovate Import Modal */}
      <TradovateImport
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImportTrades={handleImportTrades}
        accounts={accounts}
      />
      </div>
    </ProtectedRoute>
  )
}
