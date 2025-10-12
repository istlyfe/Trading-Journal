"use client"

import React, { useState } from 'react'
import { BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Navigation } from '@/components/Navigation'
import { TradeTable } from '@/components/TradeTable'
import { TradeForm } from '@/components/TradeForm'
import { TradeStats } from '@/components/TradeStats'
import { TradovateImport } from '@/components/TradovateImport'
import { AddTradeDropdown } from '@/components/AddTradeDropdown'
import { AccountSelector } from '@/components/AccountSelector'
import { AccountForm } from '@/components/AccountForm'
import { AccountManagement } from '@/components/AccountManagement'
import { useTrades } from '@/hooks/useTradesApi'
import { useAccounts } from '@/hooks/useAccounts'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { ParsedTrade } from '@/utils/tradovateImport'
import { Account } from '@/hooks/useAccounts'

interface CreateAccountData {
  name: string
  firm: string
  accountType: 'FUNDED' | 'CHALLENGE' | 'DEMO'
  balance: number
  currency: string
  status: 'ACTIVE' | 'PAUSED' | 'CLOSED'
}
import { TradeFormData, Trade } from '@/types/trade'

export default function TradesPage() {
  const { accounts, selectedAccount, createAccount, updateAccount, deleteAccount, selectAccount } = useAccounts()

  const {
    trades,
    filters,
    setFilters,
    sortConfig,
    setSortField,
    searchTerm,
    setSearchTerm,
    isLoading,
    stats,
    createTrade,
    updateTrade,
    deleteTrade,
    deleteTradeFromAccount,
  } = useTrades(selectedAccount?.id ? parseInt(selectedAccount.id) : undefined)

  const [isTradeFormOpen, setIsTradeFormOpen] = useState(false)
  const [editingTrade, setEditingTrade] = useState<Trade | null>(null)
  const [isImportOpen, setIsImportOpen] = useState(false)
  const [isAccountFormOpen, setIsAccountFormOpen] = useState(false)
  const [isAccountManagementOpen, setIsAccountManagementOpen] = useState(false)
  const [editingAccount, setEditingAccount] = useState<Account | null>(null)

  const handleManualTradeEntry = () => {
    setEditingTrade(null)
    setIsTradeFormOpen(true)
  }

  const handleTradovateImport = () => {
    setIsImportOpen(true)
  }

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


  const handleTradeFormSubmit = (formData: TradeFormData) => {
    if (editingTrade) {
      // Convert for updateTrade (uppercase side)
      const updateData = {
        symbol: formData.symbol,
        strategy: formData.strategy,
        side: formData.side.toUpperCase() as 'LONG' | 'SHORT',
        quantity: formData.quantity,
        entryPrice: formData.entryPrice,
        exitPrice: formData.exitPrice,
        entryTime: formData.entryTime,
        exitTime: formData.exitTime,
        commission: formData.commission,
        fees: formData.fees,
        notes: formData.notes,
        accountId: parseInt(formData.accountId)
      }
      updateTrade(editingTrade.id, updateData)
    } else {
      // Convert for createTrade (lowercase side)
      const createData = {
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
        accountId: parseInt(formData.accountId)
      }
      createTrade(createData)
    }
    setIsTradeFormOpen(false)
    setEditingTrade(null)
  }

  const handleTradeUpdate = (id: string, updates: Partial<Trade>) => {
    updateTrade(id, updates as unknown as Record<string, unknown>)
  }

  const handleTradeDelete = (id: string) => {
    deleteTrade(id)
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

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navigation />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Trade Management</h1>
            <p className="text-muted-foreground">
              Track and analyze your trading performance
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <AddTradeDropdown
              onManualEntry={handleManualTradeEntry}
              onTradovateImport={handleTradovateImport}
            />
          </div>
        </div>

        {/* Account Selector */}
        <div className="mb-6">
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

        {/* Trade Statistics */}
        <div className="mb-8">
          <TradeStats stats={stats ? {
            totalTrades: stats.totalTrades,
            closedTrades: stats.closedTrades,
            openTrades: stats.openTrades,
            totalPnl: stats.totalPnl,
            closedPnl: stats.totalPnl,
            openPnl: 0,
            winRate: stats.winRate,
            avgWin: stats.avgWin,
            avgLoss: stats.avgLoss,
            winningTrades: stats.winningTrades,
            losingTrades: stats.losingTrades
          } : null} isLoading={isLoading} />
        </div>

        {/* Trade Table */}
        <TradeTable
          trades={trades.map(trade => ({
            id: trade.id.toString(),
            accountId: trade.accountId?.toString() || '',
            symbol: trade.symbol,
            strategy: trade.strategy || '',
            side: trade.side.toLowerCase() as 'long' | 'short',
            quantity: trade.quantity,
            entryPrice: trade.entryPrice,
            exitPrice: trade.exitPrice,
            entryTime: trade.entryTime,
            exitTime: trade.exitTime,
            stopLoss: trade.stopLoss,
            takeProfit: trade.takeProfit,
            commission: trade.commission || 0,
            fees: trade.fees || 0,
            netPnl: trade.netPnl || 0,
            grossPnl: trade.grossPnl || 0,
            status: trade.status.toLowerCase() as 'open' | 'closed' | 'cancelled',
            notes: trade.notes,
            createdAt: trade.createdAt,
            updatedAt: trade.updatedAt || trade.createdAt
          }))}
          accounts={accounts}
          selectedAccountId={selectedAccount?.id}
          filters={{
            accountId: filters.accountId?.toString(),
            symbol: filters.symbol,
            strategy: filters.strategy,
            status: filters.status as 'open' | 'closed' | 'cancelled' | undefined,
            side: undefined,
            dateFrom: undefined,
            dateTo: undefined,
            minPnl: undefined,
            maxPnl: undefined
          }}
          setFilters={setFilters}
          sortConfig={{
            field: sortConfig.field as keyof Trade,
            direction: sortConfig.direction
          }}
          setSortField={setSortField}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onTradeUpdate={handleTradeUpdate}
          onTradeDelete={handleTradeDelete}
          onTradeDeleteFromAccount={(id: string, accountId: string) => {
            deleteTradeFromAccount(id, accountId)
          }}
          isLoading={isLoading}
        />

        {/* Trade Form Modal */}
        <TradeForm
          isOpen={isTradeFormOpen}
          onClose={() => {
            setIsTradeFormOpen(false)
            setEditingTrade(null)
          }}
          onSubmit={handleTradeFormSubmit}
          initialData={editingTrade || undefined}
          accounts={accounts}
          title={editingTrade ? 'Edit Trade' : 'Add New Trade'}
        />

        {/* Tradovate Import Modal */}
        <TradovateImport
          isOpen={isImportOpen}
          onClose={() => setIsImportOpen(false)}
          onImportTrades={handleImportTrades}
          accounts={accounts}
        />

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
        </div>
      </div>
    </ProtectedRoute>
  )
}
