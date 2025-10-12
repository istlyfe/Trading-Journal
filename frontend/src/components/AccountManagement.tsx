"use client"

import React, { useState } from 'react'
import { Plus, Edit, Trash2, Building2, DollarSign, TrendingUp, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AccountForm } from '@/components/AccountForm'
import { Account } from '@/hooks/useAccounts'

interface AccountFormData {
  name: string
  firm: string
  accountType: 'FUNDED' | 'CHALLENGE' | 'DEMO'
  balance: number
  currency: string
  status: 'ACTIVE' | 'PAUSED' | 'CLOSED'
}

interface AccountManagementProps {
  accounts: Account[]
  onAccountCreate: (account: Omit<Account, 'id' | 'createdAt'>) => void
  onAccountUpdate: (id: string, account: Partial<Account>) => void
  onAccountDelete: (id: string) => void
  onClose?: () => void
}

export function AccountManagement({
  accounts,
  onAccountCreate,
  onAccountUpdate,
  onAccountDelete,
  onClose
}: AccountManagementProps) {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingAccount, setEditingAccount] = useState<Account | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'funded':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'challenge':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'demo':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500'
      case 'paused':
        return 'bg-yellow-500'
      case 'closed':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const handleCreateAccount = () => {
    setEditingAccount(null)
    setIsFormOpen(true)
  }

  const handleEditAccount = (account: Account) => {
    setEditingAccount(account)
    setIsFormOpen(true)
  }

  const handleFormSubmit = (formData: AccountFormData) => {
    const convertedData = {
      name: formData.name,
      firm: formData.firm,
      accountType: formData.accountType.toLowerCase() as 'funded' | 'challenge' | 'demo',
      balance: formData.balance,
      currency: formData.currency,
      status: formData.status.toLowerCase() as 'active' | 'paused' | 'closed'
    }
    
    if (editingAccount) {
      onAccountUpdate(editingAccount.id, convertedData)
    } else {
      onAccountCreate(convertedData)
    }
    setIsFormOpen(false)
    setEditingAccount(null)
  }

  const handleDeleteAccount = (accountId: string) => {
    onAccountDelete(accountId)
    setDeleteConfirm(null)
  }

  const activeAccounts = accounts.filter(account => account.status === 'active')
  const totalBalance = activeAccounts.reduce((sum, account) => sum + (account.currentBalance || account.balance), 0)
  const totalPnl = accounts.reduce((sum, account) => sum + (account.totalPnl || 0), 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Account Management</h1>
          <p className="text-muted-foreground">
            Manage your prop firm trading accounts
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleCreateAccount}>
            <Plus className="h-4 w-4 mr-2" />
            Add Account
          </Button>
          {onClose && (
            <Button variant="outline" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Accounts</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{accounts.length}</div>
            <p className="text-xs text-muted-foreground">
              {activeAccounts.length} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(totalBalance, 'USD')}
            </div>
            <p className="text-xs text-muted-foreground">
              Across all accounts
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total P&L</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalPnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(totalPnl, 'USD')}
            </div>
            <p className="text-xs text-muted-foreground">
              All time
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Accounts List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Your Accounts</h2>
        
        {accounts.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No accounts yet</h3>
              <p className="text-muted-foreground text-center mb-4">
                Create your first prop firm account to start tracking your trades
              </p>
              <Button onClick={handleCreateAccount}>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Account
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {accounts.map((account) => (
              <Card key={account.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{account.name}</h3>
                        <Badge
                          variant="secondary"
                          className={getAccountTypeColor(account.accountType)}
                        >
                          {account.accountType}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(account.status)}`} />
                          <span className="text-sm text-muted-foreground capitalize">
                            {account.status}
                          </span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Prop Firm</p>
                          <p className="font-medium">{account.firm}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Current Balance</p>
                          <p className="font-medium">
                            {formatCurrency(account.currentBalance || account.balance, account.currency)}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">P&L</p>
                          <p className={`font-medium ${(account.totalPnl || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {formatCurrency(account.totalPnl || 0, account.currency)}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Created</p>
                          <p className="font-medium">{formatDate(account.createdAt)}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditAccount(account)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDeleteConfirm(account.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Account Form Modal */}
      <AccountForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false)
          setEditingAccount(null)
        }}
        onSubmit={handleFormSubmit}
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

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-red-600">Delete Account</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Are you sure you want to delete this account? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleDeleteAccount(deleteConfirm)}
                  className="flex-1"
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
