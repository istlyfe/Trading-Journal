"use client"

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Navigation } from '@/components/Navigation'
import { AccountSelector } from '@/components/AccountSelector'
import { AccountForm } from '@/components/AccountForm'
import { AccountManagement } from '@/components/AccountManagement'
import { PnLAnalytics } from '@/components/PnLAnalytics'
import { CalendarView } from '@/components/CalendarView'
import { useAccounts } from '@/hooks/useAccounts'
import { useTrades } from '@/hooks/useTradesApi'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { BarChart3, Calendar } from 'lucide-react'
import { Account } from '@/hooks/useAccounts'

interface CreateAccountData {
  name: string
  firm: string
  accountType: 'FUNDED' | 'CHALLENGE' | 'DEMO'
  balance: number
  currency: string
  status: 'ACTIVE' | 'PAUSED' | 'CLOSED'
}

export default function AnalyticsPage() {
  const {
    accounts,
    selectedAccount,
    createAccount,
    updateAccount,
    deleteAccount,
    selectAccount
  } = useAccounts()

  const { trades, isLoading } = useTrades(selectedAccount?.id ? parseInt(selectedAccount.id) : undefined)

  const [activeTab, setActiveTab] = useState<'analytics' | 'calendar'>('analytics')
  const [isAccountFormOpen, setIsAccountFormOpen] = useState(false)
  const [isAccountManagementOpen, setIsAccountManagementOpen] = useState(false)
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

  const tabs = [
    {
      id: 'analytics',
      label: 'P&L Analytics',
      icon: BarChart3,
      description: 'Charts and performance metrics'
    },
    {
      id: 'calendar',
      label: 'Calendar View',
      icon: Calendar,
      description: 'Daily P&L visualization'
    }
  ]

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navigation />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Analytics & Performance</h1>
            <p className="text-muted-foreground">
              Analyze your trading performance with detailed charts and metrics
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="text-green-600">
              <div className="w-2 h-2 bg-green-600 rounded-full mr-2" />
              {trades.length} Trades Loaded
            </Badge>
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

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-muted p-1 rounded-lg">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? 'default' : 'ghost'}
                  onClick={() => setActiveTab(tab.id as 'analytics' | 'calendar')}
                  className="flex-1 justify-start"
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </Button>
              )
            })}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            {tabs.find(tab => tab.id === activeTab)?.description}
          </p>
        </div>

        {/* Content */}
        {activeTab === 'analytics' && (
          <PnLAnalytics trades={trades.map(trade => ({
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
          }))} isLoading={isLoading} />
        )}

        {activeTab === 'calendar' && (
          <CalendarView trades={trades.map(trade => ({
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
          }))} isLoading={isLoading} />
        )}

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
