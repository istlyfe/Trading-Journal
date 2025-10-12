"use client"

import React, { useState } from 'react'
import { 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown, 
  Edit, 
  Trash2, 
  Eye, 
  Filter,
  Search,
  X,
  Calendar,
  DollarSign
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trade } from '@/types/trade'
import { SortConfig, TradeFilters } from '@/types/trade'

interface TradeTableProps {
  trades: Trade[]
  accounts: Array<{ id: string; name: string }>
  selectedAccountId?: string
  filters: TradeFilters
  setFilters: (filters: TradeFilters) => void
  sortConfig: SortConfig
  setSortField: (field: keyof Trade) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
  onTradeUpdate: (id: string, updates: Partial<Trade>) => void
  onTradeDelete: (id: string) => void
  onTradeDeleteFromAccount?: (id: string, accountId: string) => void
  isLoading?: boolean
}

export function TradeTable({
  trades,
  accounts,
  selectedAccountId,
  filters,
  setFilters,
  sortConfig,
  setSortField,
  searchTerm,
  setSearchTerm,
  onTradeDelete,
  onTradeDeleteFromAccount,
  isLoading = false
}: TradeTableProps) {
  const [showFilters, setShowFilters] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'closed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'cancelled':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getSideColor = (side: string) => {
    return side === 'long' 
      ? 'text-green-600 dark:text-green-400'
      : 'text-red-600 dark:text-red-400'
  }

  const getPnlColor = (pnl: number) => {
    if (pnl > 0) return 'text-green-600 dark:text-green-400'
    if (pnl < 0) return 'text-red-600 dark:text-red-400'
    return 'text-muted-foreground'
  }

  const getSortIcon = (field: keyof Trade) => {
    if (sortConfig.field !== field) {
      return <ArrowUpDown className="h-4 w-4" />
    }
    return sortConfig.direction === 'asc' 
      ? <ArrowUp className="h-4 w-4" />
      : <ArrowDown className="h-4 w-4" />
  }

  const getAccountName = (accountId: string) => {
    const account = accounts.find(acc => acc.id === accountId)
    return account?.name || 'Unknown Account'
  }

  const handleDeleteTrade = (tradeId: string) => {
    if (selectedAccountId && onTradeDeleteFromAccount) {
      onTradeDeleteFromAccount(tradeId, selectedAccountId)
    } else {
      onTradeDelete(tradeId)
    }
    setDeleteConfirm(null)
  }

  const clearFilters = () => {
    setFilters({})
    setSearchTerm('')
  }

  const hasActiveFilters = Object.keys(filters).length > 0 || searchTerm

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Trade History</h2>
          <p className="text-muted-foreground">
            {trades.length} trades found
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className={showFilters ? 'bg-muted' : ''}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {hasActiveFilters && (
              <Badge variant="secondary" className="ml-2 h-5 w-5 rounded-full p-0 text-xs">
                !
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Filters</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFilters(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div>
                <label className="text-sm font-medium mb-1 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Symbol, strategy, notes..."
                  />
                </div>
              </div>

              {/* Account Filter */}
              <div>
                <label className="text-sm font-medium mb-1 block">Account</label>
                <select
                  value={filters.accountId || ''}
                  onChange={(e) => setFilters({ ...filters, accountId: e.target.value || undefined })}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">All Accounts</option>
                  {accounts.map(account => (
                    <option key={account.id} value={account.id}>
                      {account.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="text-sm font-medium mb-1 block">Status</label>
                <select
                  value={filters.status || ''}
                  onChange={(e) => {
                    const value = e.target.value
                    setFilters({ 
                      ...filters, 
                      status: value === '' ? undefined : value as 'open' | 'closed' | 'cancelled'
                    })
                  }}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">All Status</option>
                  <option value="open">Open</option>
                  <option value="closed">Closed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {/* Side Filter */}
              <div>
                <label className="text-sm font-medium mb-1 block">Side</label>
                <select
                  value={filters.side || ''}
                  onChange={(e) => {
                    const value = e.target.value
                    setFilters({ 
                      ...filters, 
                      side: value === '' ? undefined : value as 'long' | 'short'
                    })
                  }}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">All Sides</option>
                  <option value="long">Long</option>
                  <option value="short">Short</option>
                </select>
              </div>

              {/* Date From */}
              <div>
                <label className="text-sm font-medium mb-1 block">Date From</label>
                <input
                  type="date"
                  value={filters.dateFrom || ''}
                  onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value || undefined })}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              {/* Date To */}
              <div>
                <label className="text-sm font-medium mb-1 block">Date To</label>
                <input
                  type="date"
                  value={filters.dateTo || ''}
                  onChange={(e) => setFilters({ ...filters, dateTo: e.target.value || undefined })}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex justify-end mt-4">
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Trade Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr>
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-muted/50"
                    onClick={() => setSortField('entryTime')}
                  >
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Date/Time
                      {getSortIcon('entryTime')}
                    </div>
                  </th>
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-muted/50"
                    onClick={() => setSortField('symbol')}
                  >
                    <div className="flex items-center gap-2">
                      Symbol
                      {getSortIcon('symbol')}
                    </div>
                  </th>
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-muted/50"
                    onClick={() => setSortField('side')}
                  >
                    <div className="flex items-center gap-2">
                      Side
                      {getSortIcon('side')}
                    </div>
                  </th>
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-muted/50"
                    onClick={() => setSortField('quantity')}
                  >
                    <div className="flex items-center gap-2">
                      Qty
                      {getSortIcon('quantity')}
                    </div>
                  </th>
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-muted/50"
                    onClick={() => setSortField('entryPrice')}
                  >
                    <div className="flex items-center gap-2">
                      Entry
                      {getSortIcon('entryPrice')}
                    </div>
                  </th>
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-muted/50"
                    onClick={() => setSortField('exitPrice')}
                  >
                    <div className="flex items-center gap-2">
                      Exit
                      {getSortIcon('exitPrice')}
                    </div>
                  </th>
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-muted/50"
                    onClick={() => setSortField('netPnl')}
                  >
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      P&L
                      {getSortIcon('netPnl')}
                    </div>
                  </th>
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-muted/50"
                    onClick={() => setSortField('status')}
                  >
                    <div className="flex items-center gap-2">
                      Status
                      {getSortIcon('status')}
                    </div>
                  </th>
                  <th className="text-left p-4 font-medium">Strategy</th>
                  <th className="text-left p-4 font-medium">Account</th>
                  <th className="text-right p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={11} className="text-center p-8">
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mr-2"></div>
                        Loading trades...
                      </div>
                    </td>
                  </tr>
                ) : trades.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="text-center p-8 text-muted-foreground">
                      No trades found
                    </td>
                  </tr>
                ) : (
                  trades.map((trade) => (
                    <tr key={trade.id} className="border-b hover:bg-muted/50">
                      <td className="p-4">
                        <div>
                          <div className="font-medium">{formatDate(trade.entryTime)}</div>
                          <div className="text-sm text-muted-foreground">
                            {formatTime(trade.entryTime)}
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium">{trade.symbol}</div>
                      </td>
                      <td className="p-4">
                        <span className={`font-medium ${getSideColor(trade.side)}`}>
                          {trade.side.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="font-medium">{trade.quantity}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium">{trade.entryPrice.toFixed(2)}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium">
                          {trade.exitPrice ? trade.exitPrice.toFixed(2) : '-'}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className={`font-medium ${getPnlColor(trade.netPnl)}`}>
                          {formatCurrency(trade.netPnl)}
                        </div>
                        {trade.grossPnl !== trade.netPnl && (
                          <div className="text-xs text-muted-foreground">
                            Gross: {formatCurrency(trade.grossPnl)}
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <Badge
                          variant="secondary"
                          className={getStatusColor(trade.status)}
                        >
                          {trade.status}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <div className="text-sm">{trade.strategy}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm">{getAccountName(trade.accountId)}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {/* View trade details */}}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {/* Edit trade */}}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteConfirm(trade.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-red-600">Delete Trade</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Are you sure you want to delete this trade? This action cannot be undone.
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
                  onClick={() => handleDeleteTrade(deleteConfirm)}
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
