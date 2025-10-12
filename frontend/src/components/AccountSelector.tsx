"use client"

import React, { useState } from 'react'
import { ChevronDown, Plus, Settings, Building2, Edit, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

interface Account {
  id: string
  name: string
  firm: string
  accountType: 'funded' | 'challenge' | 'demo'
  balance: number
  currency: string
  status: 'active' | 'paused' | 'closed'
  createdAt: string
}

interface AccountSelectorProps {
  accounts: Account[]
  selectedAccount: Account | null
  onAccountSelect: (account: Account) => void
  onCreateAccount: () => void
  onManageAccounts: () => void
  onAccountEdit?: (account: Account) => void
  onAccountDelete?: (accountId: string) => void
}

export function AccountSelector({
  accounts,
  selectedAccount,
  onAccountSelect,
  onCreateAccount,
  onManageAccounts,
  onAccountEdit,
  onAccountDelete
}: AccountSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)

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

  return (
    <div className="relative">
      {/* Account Selector Button */}
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-between h-auto p-4"
      >
        <div className="flex items-center gap-3">
          <Building2 className="h-5 w-5 text-muted-foreground" />
          <div className="text-left">
            {selectedAccount ? (
              <div>
                <div className="font-medium">{selectedAccount.name}</div>
                <div className="text-sm text-muted-foreground">
                  {selectedAccount.firm} • {formatCurrency(selectedAccount.balance, selectedAccount.currency)}
                </div>
              </div>
            ) : (
              <div>
                <div className="font-medium">Select Account</div>
                <div className="text-sm text-muted-foreground">
                  Choose a trading account
                </div>
              </div>
            )}
          </div>
        </div>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {/* Dropdown Menu */}
      {isOpen && (
        <Card className="absolute top-full left-0 right-0 mt-2 z-50 max-h-96 overflow-y-auto">
          <CardContent className="p-2">
            {/* Header Actions */}
            <div className="flex gap-2 p-2 border-b">
              <Button
                size="sm"
                onClick={() => {
                  onCreateAccount()
                  setIsOpen(false)
                }}
                className="flex-1"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Account
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  onManageAccounts()
                  setIsOpen(false)
                }}
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>

            {/* Account List */}
            <div className="space-y-1">
              {accounts.length === 0 ? (
                <div className="p-4 text-center text-muted-foreground">
                  <Building2 className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No accounts found</p>
                  <p className="text-sm">Create your first account to get started</p>
                </div>
              ) : (
                accounts.map((account) => (
                  <div
                    key={account.id}
                    className={`p-3 rounded-lg transition-colors hover:bg-muted ${
                      selectedAccount?.id === account.id ? 'bg-muted' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div 
                        className="flex-1 cursor-pointer"
                        onClick={() => {
                          onAccountSelect(account)
                          setIsOpen(false)
                        }}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{account.name}</h4>
                          <Badge
                            variant="secondary"
                            className={`text-xs ${getAccountTypeColor(account.accountType)}`}
                          >
                            {account.accountType}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {account.firm} • {formatCurrency(account.balance, account.currency)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(account.status)}`} />
                          <span className="text-xs text-muted-foreground capitalize">
                            {account.status}
                          </span>
                        </div>
                        {(onAccountEdit || onAccountDelete) && (
                          <div className="flex items-center gap-1 ml-2">
                            {onAccountEdit && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 w-6 p-0"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onAccountEdit(account)
                                }}
                              >
                                <Edit className="h-3 w-3" />
                              </Button>
                            )}
                            {onAccountDelete && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 w-6 p-0 text-red-600 hover:text-red-800"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  if (confirm(`Are you sure you want to delete "${account.name}"?`)) {
                                    onAccountDelete(account.id)
                                  }
                                }}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
