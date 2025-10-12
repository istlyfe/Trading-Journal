"use client"

import { useState, useEffect, useMemo } from 'react'
import { Trade, TradeFilters, SortConfig } from '@/types/trade'

export function useTrades(selectedAccountId?: string) {
  const [trades, setTrades] = useState<Trade[]>([])
  const [filters, setFilters] = useState<TradeFilters>({})
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: 'entryTime',
    direction: 'desc'
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  // Load trades from localStorage on mount
  useEffect(() => {
    const loadTrades = () => {
      try {
        const savedTrades = localStorage.getItem('trading-trades')
        if (savedTrades) {
          const parsedTrades = JSON.parse(savedTrades)
          setTrades(parsedTrades)
        } else {
          // Initialize with sample data for demo
          const sampleTrades: Trade[] = [
            {
              id: '1',
              accountId: '1',
              symbol: 'ES',
              strategy: 'Breakout',
              side: 'long',
              quantity: 1,
              entryPrice: 4500.50,
              exitPrice: 4510.25,
              entryTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
              exitTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000).toISOString(),
              stopLoss: 4490.00,
              takeProfit: 4520.00,
              commission: 4.50,
              fees: 2.25,
              netPnl: 9.75,
              grossPnl: 16.50,
              status: 'closed',
              notes: 'Clean breakout trade, held for 2 hours',
              createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
              updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
              id: '2',
              accountId: '1',
              symbol: 'NQ',
              strategy: 'Scalping',
              side: 'short',
              quantity: 2,
              entryPrice: 15850.75,
              exitPrice: 15845.25,
              entryTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
              exitTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
              stopLoss: 15860.00,
              takeProfit: 15840.00,
              commission: 9.00,
              fees: 4.50,
              netPnl: 1.50,
              grossPnl: 15.00,
              status: 'closed',
              notes: 'Quick scalp, 30 min hold',
              createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
              updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
              id: '3',
              accountId: '2',
              symbol: 'YM',
              strategy: 'Trend Following',
              side: 'long',
              quantity: 1,
              entryPrice: 34500.00,
              exitPrice: undefined,
              entryTime: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
              exitTime: undefined,
              stopLoss: 34400.00,
              takeProfit: 34700.00,
              commission: 4.50,
              fees: 2.25,
              netPnl: 0,
              grossPnl: 0,
              status: 'open',
              notes: 'Trend following setup, waiting for target',
              createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
              updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
            },
            {
              id: '4',
              accountId: '1',
              symbol: 'RTY',
              strategy: 'Mean Reversion',
              side: 'long',
              quantity: 1,
              entryPrice: 2100.00,
              exitPrice: 2095.50,
              entryTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
              exitTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString(),
              stopLoss: 2090.00,
              takeProfit: 2110.00,
              commission: 4.50,
              fees: 2.25,
              netPnl: -11.25,
              grossPnl: -4.50,
              status: 'closed',
              notes: 'Hit stop loss, mean reversion failed',
              createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
              updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
            }
          ]
          setTrades(sampleTrades)
        }
      } catch (error) {
        console.error('Error loading trades:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadTrades()
  }, [])

  // Save trades to localStorage whenever trades change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('trading-trades', JSON.stringify(trades))
    }
  }, [trades, isLoading])

  // Filtered and sorted trades
  const filteredTrades = useMemo(() => {
    let filtered = trades

    // Apply account filtering first (if selectedAccountId is provided)
    if (selectedAccountId) {
      filtered = filtered.filter(trade => trade.accountId === selectedAccountId)
    }

    // Apply additional filters
    if (filters.accountId) {
      filtered = filtered.filter(trade => trade.accountId === filters.accountId)
    }
    if (filters.symbol) {
      filtered = filtered.filter(trade => 
        trade.symbol.toLowerCase().includes(filters.symbol!.toLowerCase())
      )
    }
    if (filters.strategy) {
      filtered = filtered.filter(trade => 
        trade.strategy.toLowerCase().includes(filters.strategy!.toLowerCase())
      )
    }
    if (filters.status) {
      filtered = filtered.filter(trade => trade.status === filters.status)
    }
    if (filters.side) {
      filtered = filtered.filter(trade => trade.side === filters.side)
    }
    if (filters.dateFrom) {
      filtered = filtered.filter(trade => 
        new Date(trade.entryTime) >= new Date(filters.dateFrom!)
      )
    }
    if (filters.dateTo) {
      filtered = filtered.filter(trade => 
        new Date(trade.entryTime) <= new Date(filters.dateTo!)
      )
    }
    if (filters.minPnl !== undefined) {
      filtered = filtered.filter(trade => trade.netPnl >= filters.minPnl!)
    }
    if (filters.maxPnl !== undefined) {
      filtered = filtered.filter(trade => trade.netPnl <= filters.maxPnl!)
    }

    // Apply search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(trade =>
        trade.symbol.toLowerCase().includes(term) ||
        trade.strategy.toLowerCase().includes(term) ||
        trade.notes?.toLowerCase().includes(term)
      )
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const aValue = a[sortConfig.field]
      const bValue = b[sortConfig.field]

      if (aValue === undefined && bValue === undefined) return 0
      if (aValue === undefined) return 1
      if (bValue === undefined) return -1

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue)
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' 
          ? aValue - bValue
          : bValue - aValue
      }

      return 0
    })

    return filtered
  }, [trades, filters, sortConfig, searchTerm, selectedAccountId])

  // Trade statistics
  const stats = useMemo(() => {
    // Filter trades by selected account for stats
    let tradesForStats = trades
    if (selectedAccountId) {
      tradesForStats = trades.filter(trade => trade.accountId === selectedAccountId)
    }

    const closedTrades = tradesForStats.filter(trade => trade.status === 'closed')
    const openTrades = tradesForStats.filter(trade => trade.status === 'open')
    
    const totalPnl = tradesForStats.reduce((sum, trade) => sum + trade.netPnl, 0)
    const closedPnl = closedTrades.reduce((sum, trade) => sum + trade.netPnl, 0)
    const openPnl = openTrades.reduce((sum, trade) => sum + trade.netPnl, 0)
    
    const winningTrades = closedTrades.filter(trade => trade.netPnl > 0)
    const losingTrades = closedTrades.filter(trade => trade.netPnl < 0)
    
    const winRate = closedTrades.length > 0 
      ? (winningTrades.length / closedTrades.length) * 100 
      : 0
    
    const avgWin = winningTrades.length > 0 
      ? winningTrades.reduce((sum, trade) => sum + trade.netPnl, 0) / winningTrades.length 
      : 0
    
    const avgLoss = losingTrades.length > 0 
      ? losingTrades.reduce((sum, trade) => sum + trade.netPnl, 0) / losingTrades.length 
      : 0

    return {
      totalTrades: tradesForStats.length,
      closedTrades: closedTrades.length,
      openTrades: openTrades.length,
      totalPnl,
      closedPnl,
      openPnl,
      winRate,
      avgWin,
      avgLoss,
      winningTrades: winningTrades.length,
      losingTrades: losingTrades.length
    }
  }, [trades, selectedAccountId])

  const createTrade = (tradeData: Omit<Trade, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTrade: Trade = {
      ...tradeData,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    setTrades(prev => [...prev, newTrade])
    return newTrade
  }

  const updateTrade = (id: string, updates: Partial<Trade>) => {
    setTrades(prev => 
      prev.map(trade => 
        trade.id === id 
          ? { ...trade, ...updates, updatedAt: new Date().toISOString() }
          : trade
      )
    )
  }

  const deleteTrade = (id: string) => {
    setTrades(prev => prev.filter(trade => trade.id !== id))
  }

  const deleteTradeFromAccount = (id: string, accountId: string) => {
    setTrades(prev => prev.filter(trade => !(trade.id === id && trade.accountId === accountId)))
  }

  const setSortField = (field: keyof Trade) => {
    setSortConfig(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  const clearFilters = () => {
    setFilters({})
    setSearchTerm('')
  }

  return {
    trades: filteredTrades,
    allTrades: trades,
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
    clearFilters
  }
}
