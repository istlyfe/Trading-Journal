"use client"

import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api-client'

interface Account {
  id: number
  name: string
  firm: string
  account_type: 'FUNDED' | 'CHALLENGE' | 'DEMO'
  balance: number
  currency: string
  status: 'ACTIVE' | 'PAUSED' | 'CLOSED'
  created_at: string
  updated_at?: string
}

export function useAccounts() {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load accounts from API
  const loadAccounts = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await apiClient.getAccounts()
      
      if (response.data) {
        setAccounts(response.data as Account[])
        
        // Try to restore selected account from localStorage
        const savedAccountId = localStorage.getItem('selected-account-id')
        if (savedAccountId) {
          const account = (response.data as Account[]).find(acc => acc.id.toString() === savedAccountId)
          if (account) {
            setSelectedAccount(account)
          } else if ((response.data as Account[]).length > 0) {
            setSelectedAccount((response.data as Account[])[0])
          }
        } else if ((response.data as Account[]).length > 0) {
          setSelectedAccount((response.data as Account[])[0])
        }
      } else {
        setError(response.error || 'Failed to load accounts')
      }
    } catch (err) {
      setError('Failed to load accounts')
      console.error('Error loading accounts:', err)
    } finally {
      setIsLoading(false)
    }
  }

  // Create new account
  const createAccount = async (accountData: {
    name: string
    firm: string
    account_type: 'funded' | 'challenge' | 'demo'
    balance: number
    currency?: string
    status?: 'active' | 'paused' | 'closed'
  }) => {
    try {
      const response = await apiClient.createAccount(accountData)
      
      if (response.data) {
        setAccounts(prev => [...prev, response.data as Account])
        
        // Auto-select the new account if it's the first one
        if (accounts.length === 0) {
          setSelectedAccount(response.data as Account)
        }
        
        return response.data as Account
      } else {
        throw new Error(response.error || 'Failed to create account')
      }
    } catch (err) {
      console.error('Error creating account:', err)
      if (err instanceof Error) {
        throw err
      } else {
        throw new Error('Failed to create account')
      }
    }
  }

  // Update account
  const updateAccount = async (accountId: number, accountData: Record<string, unknown>) => {
    try {
      const response = await apiClient.updateAccount(accountId, accountData)
      
      if (response.data) {
        setAccounts(prev => 
          prev.map(acc => acc.id === accountId ? response.data as Account : acc)
        )
        
        // Update selected account if it's the one being updated
        if (selectedAccount?.id === accountId) {
          setSelectedAccount(response.data as Account)
        }
        
        return response.data as Account
      } else {
        throw new Error(response.error || 'Failed to update account')
      }
    } catch (err) {
      console.error('Error updating account:', err)
      throw err
    }
  }

  // Delete account
  const deleteAccount = async (accountId: number) => {
    try {
      const response = await apiClient.deleteAccount(accountId)
      
      if (response.data || response.message) {
        setAccounts(prev => prev.filter(acc => acc.id !== accountId))
        
        // Clear selected account if it was deleted
        if (selectedAccount?.id === accountId) {
          const remainingAccounts = accounts.filter(acc => acc.id !== accountId)
          if (remainingAccounts.length > 0) {
            setSelectedAccount(remainingAccounts[0])
          } else {
            setSelectedAccount(null)
          }
        }
        
        return true
      } else {
        throw new Error(response.error || 'Failed to delete account')
      }
    } catch (err) {
      console.error('Error deleting account:', err)
      throw err
    }
  }

  // Select account
  const selectAccount = (account: Account) => {
    setSelectedAccount(account)
    localStorage.setItem('selected-account-id', account.id.toString())
  }

  // Get account by ID
  const getAccountById = (id: number) => {
    return accounts.find(account => account.id === id)
  }

  // Get active accounts
  const getActiveAccounts = () => {
    return accounts.filter(account => account.status === 'ACTIVE')
  }

  // Get accounts by firm
  const getAccountsByFirm = (firm: string) => {
    return accounts.filter(account => account.firm === firm)
  }

  // Load accounts on mount
  useEffect(() => {
    loadAccounts()
  }, [])

  // Save selected account to localStorage when it changes
  useEffect(() => {
    if (selectedAccount) {
      localStorage.setItem('selected-account-id', selectedAccount.id.toString())
    }
  }, [selectedAccount])

  return {
    accounts,
    selectedAccount,
    isLoading,
    error,
    createAccount,
    updateAccount,
    deleteAccount,
    selectAccount,
    getAccountById,
    getActiveAccounts,
    getAccountsByFirm,
    refreshAccounts: loadAccounts
  }
}
