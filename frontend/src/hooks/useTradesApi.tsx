"use client"

import { useState, useEffect, useMemo, useCallback } from 'react'
import { apiClient } from '@/lib/api-client'

interface Trade {
  id: string
  symbol: string
  strategy?: string
  side: 'LONG' | 'SHORT'
  quantity: number
  entryPrice: number
  exitPrice?: number
  entryTime: string
  exitTime?: string
  stopLoss?: number
  takeProfit?: number
  commission?: number
  fees?: number
  netPnl?: number
  grossPnl?: number
  status: 'OPEN' | 'CLOSED' | 'PENDING'
  notes?: string
  accountId?: number
  createdAt: string
  updatedAt?: string
}

interface TradeStats {
  totalTrades: number
  closedTrades: number
  openTrades: number
  totalPnl: number
  winRate: number
  winningTrades: number
  losingTrades: number
  avgWin: number
  avgLoss: number
  profitFactor: number
}

interface TradeFilters {
  status?: string
  symbol?: string
  strategy?: string
  accountId?: string
}

interface SortConfig {
  field: string
  direction: 'asc' | 'desc'
}

export function useTrades(selectedAccountId?: number) {
  const [trades, setTrades] = useState<Trade[]>([])
  const [stats, setStats] = useState<TradeStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<TradeFilters>({})
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: 'entry_time',
    direction: 'desc'
  })
  const [searchTerm, setSearchTerm] = useState('')

  // Load trades from API
  const loadTrades = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      const params: Record<string, string | number> = {
        skip: 0,
        limit: 1000,
        sort_by: sortConfig.field,
        sort_order: sortConfig.direction
      }

      // Apply filters
      if (selectedAccountId) {
        params.account_id = selectedAccountId.toString()
      }
      if (filters.status) {
        params.status = filters.status
      }
      if (filters.symbol) {
        params.symbol = filters.symbol
      }

      const response = await apiClient.getTrades(params)
      
      if (response.data) {
        setTrades(response.data as Trade[])
      } else {
        setError(response.error || 'Failed to load trades')
      }
    } catch (err) {
      setError('Failed to load trades')
      console.error('Error loading trades:', err)
    } finally {
      setIsLoading(false)
    }
  }, [selectedAccountId, sortConfig, filters])

  // Load trade statistics
  const loadStats = useCallback(async () => {
    try {
      const params: Record<string, string | number> = {}
      if (selectedAccountId) {
        params.account_id = selectedAccountId.toString()
      }

      const response = await apiClient.getTradeStats(selectedAccountId || undefined)
      
      if (response.data) {
        setStats(response.data as TradeStats)
      }
    } catch (err) {
      console.error('Error loading trade stats:', err)
    }
  }, [selectedAccountId])

  // Create new trade
  const createTrade = async (tradeData: {
    symbol: string
    strategy?: string
    side: 'long' | 'short'
    quantity: number
    entryPrice: number
    exitPrice?: number
    entryTime: string
    exitTime?: string
    stopLoss?: number
    takeProfit?: number
    commission?: number
    fees?: number
    netPnl?: number
    grossPnl?: number
    status?: 'open' | 'closed' | 'pending'
    notes?: string
    accountId?: number
  }) => {
    try {
      const response = await apiClient.createTrade(tradeData)
      
      if (response.data) {
        setTrades(prev => [response.data as Trade, ...prev])
        await loadStats() // Refresh stats
        return response.data as Trade
      } else {
        throw new Error(response.error || 'Failed to create trade')
      }
    } catch (err) {
      console.error('Error creating trade:', err)
      throw err
    }
  }

  // Update trade
  const updateTrade = async (tradeId: string, tradeData: Partial<Trade>) => {
    try {
      const response = await apiClient.updateTrade(parseInt(tradeId), tradeData)

      if (response.data) {
        setTrades(prev =>
          prev.map(trade => trade.id === tradeId ? response.data as Trade : trade)
        )
        await loadStats() // Refresh stats
        return response.data as Trade
      } else {
        throw new Error(response.error || 'Failed to update trade')
      }
    } catch (err) {
      console.error('Error updating trade:', err)
      throw err
    }
  }

  // Delete trade
  const deleteTrade = async (tradeId: string) => {
    try {
      const response = await apiClient.deleteTrade(parseInt(tradeId))
      
      if (response.data || response.message) {
        setTrades(prev => prev.filter(trade => trade.id !== tradeId))
        await loadStats() // Refresh stats
        return true
      } else {
        throw new Error(response.error || 'Failed to delete trade')
      }
    } catch (err) {
      console.error('Error deleting trade:', err)
      throw err
    }
  }

  // Delete trade from specific account
  const deleteTradeFromAccount = async (tradeId: string, accountId: string) => {
    try {
      const trade = trades.find(t => t.id === tradeId && (t.accountId || '') === accountId)
      if (trade) {
        return await deleteTrade(tradeId)
      }
      return false
    } catch (err) {
      console.error('Error deleting trade from account:', err)
      throw err
    }
  }

  // Set sort field
  const setSortField = (field: string) => {
    setSortConfig(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  // Clear filters
  const clearFilters = () => {
    setFilters({})
    setSearchTerm('')
  }

  // Filtered and sorted trades
  const filteredTrades = useMemo(() => {
    let filtered = [...(trades || [])]

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(trade =>
        trade.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trade.strategy?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trade.notes?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Apply additional filters
    if (filters.status) {
      filtered = filtered.filter(trade => trade.status === filters.status)
    }
    if (filters.symbol) {
      filtered = filtered.filter(trade => trade.symbol === filters.symbol)
    }
    if (filters.strategy) {
      filtered = filtered.filter(trade => trade.strategy === filters.strategy)
    }

    return filtered
  }, [trades, searchTerm, filters])

  // Load trades when dependencies change
  useEffect(() => {
    loadTrades()
  }, [selectedAccountId, sortConfig, loadTrades])

  // Load stats when dependencies change
  useEffect(() => {
    loadStats()
  }, [selectedAccountId, loadStats])

  return {
    trades: filteredTrades,
    allTrades: trades,
    stats,
    isLoading,
    error,
    filters,
    setFilters,
    sortConfig,
    setSortField,
    searchTerm,
    setSearchTerm,
    createTrade,
    updateTrade,
    deleteTrade,
    deleteTradeFromAccount,
    clearFilters,
    refreshTrades: loadTrades
  }
}
