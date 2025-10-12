"use client"

import { useState, useEffect } from 'react'

export interface Account {
  id: string
  name: string
  firm: string
  accountType: 'funded' | 'challenge' | 'demo'
  balance: number
  currency: string
  status: 'active' | 'paused' | 'closed'
  createdAt: string
  currentBalance?: number
  totalPnl?: number
  winRate?: number
}

export function useAccounts() {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load accounts from localStorage on mount
  useEffect(() => {
    const loadAccounts = () => {
      try {
        const savedAccounts = localStorage.getItem('trading-accounts')
        if (savedAccounts) {
          const parsedAccounts = JSON.parse(savedAccounts)
          setAccounts(parsedAccounts)
          
          // Try to restore selected account
          const savedSelectedId = localStorage.getItem('selected-account-id')
          if (savedSelectedId) {
            const selected = parsedAccounts.find((acc: Account) => acc.id === savedSelectedId)
            if (selected) {
              setSelectedAccount(selected)
            }
          }
        } else {
          // Initialize with sample data for demo
          const sampleAccounts: Account[] = [
            {
              id: '1',
              name: 'Apex Challenge Account',
              firm: 'Apex Trader Funding',
              accountType: 'challenge',
              balance: 50000,
              currency: 'USD',
              status: 'active',
              createdAt: new Date().toISOString(),
              currentBalance: 52350,
              totalPnl: 2350,
              winRate: 68.5
            },
            {
              id: '2',
              name: 'TopStep Funded',
              firm: 'TopStep',
              accountType: 'funded',
              balance: 100000,
              currency: 'USD',
              status: 'active',
              createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
              currentBalance: 98750,
              totalPnl: -1250,
              winRate: 45.2
            }
          ]
          setAccounts(sampleAccounts)
          setSelectedAccount(sampleAccounts[0])
        }
      } catch (error) {
        console.error('Error loading accounts:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadAccounts()
  }, [])

  // Save accounts to localStorage whenever accounts change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('trading-accounts', JSON.stringify(accounts))
    }
  }, [accounts, isLoading])

  // Save selected account to localStorage
  useEffect(() => {
    if (selectedAccount) {
      localStorage.setItem('selected-account-id', selectedAccount.id)
    }
  }, [selectedAccount])

  const createAccount = (accountData: Omit<Account, 'id' | 'createdAt'>) => {
    const newAccount: Account = {
      ...accountData,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      currentBalance: accountData.balance,
      totalPnl: 0,
      winRate: 0
    }

    setAccounts(prev => [...prev, newAccount])
    
    // Auto-select the new account if it's the first one
    if (accounts.length === 0) {
      setSelectedAccount(newAccount)
    }

    return newAccount
  }

  const updateAccount = (id: string, updates: Partial<Account>) => {
    setAccounts(prev => 
      prev.map(account => 
        account.id === id 
          ? { ...account, ...updates }
          : account
      )
    )

    // Update selected account if it's the one being updated
    if (selectedAccount?.id === id) {
      setSelectedAccount(prev => prev ? { ...prev, ...updates } : null)
    }
  }

  const deleteAccount = (id: string) => {
    setAccounts(prev => prev.filter(account => account.id !== id))
    
    // Clear selected account if it was deleted
    if (selectedAccount?.id === id) {
      const remainingAccounts = accounts.filter(account => account.id !== id)
      setSelectedAccount(remainingAccounts.length > 0 ? remainingAccounts[0] : null)
    }
  }

  const selectAccount = (account: Account) => {
    setSelectedAccount(account)
  }

  const getAccountById = (id: string) => {
    return accounts.find(account => account.id === id)
  }

  const getActiveAccounts = () => {
    return accounts.filter(account => account.status === 'active')
  }

  const getAccountsByFirm = (firm: string) => {
    return accounts.filter(account => account.firm === firm)
  }

  const getAccountsByType = (type: Account['accountType']) => {
    return accounts.filter(account => account.accountType === type)
  }

  return {
    accounts,
    selectedAccount,
    isLoading,
    createAccount,
    updateAccount,
    deleteAccount,
    selectAccount,
    getAccountById,
    getActiveAccounts,
    getAccountsByFirm,
    getAccountsByType
  }
}
