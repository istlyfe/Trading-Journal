"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
// Using API Trade interface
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
import { 
  Calendar,
  Clock,
  Activity
} from 'lucide-react'
import Link from 'next/link'

interface RecentTradesProps {
  trades: Trade[]
  isLoading?: boolean
}

export function RecentTrades({ trades, isLoading }: RecentTradesProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount)
  }

  const getSideColor = (side: string) => {
    return side === 'long' ? 'text-green-600' : 'text-red-600'
  }

  const getPnlColor = (pnl: number) => {
    return pnl >= 0 ? 'text-green-600' : 'text-red-600'
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'CLOSED':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Closed</Badge>
      case 'OPEN':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Open</Badge>
      case 'PENDING':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Pending</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  // Get recent trades (last 5)
  const recentTrades = trades
    .sort((a, b) => new Date(b.entryTime).getTime() - new Date(a.entryTime).getTime())
    .slice(0, 5)

  if (isLoading) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Trades</CardTitle>
          <Button variant="outline" size="sm" disabled>
            View All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                      <div className="h-3 bg-gray-200 rounded w-32"></div>
                    </div>
                  </div>
                  <div className="text-right space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Recent Trades
        </CardTitle>
        <Link href="/trades">
          <Button variant="outline" size="sm">
            View All
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentTrades.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No trades yet</p>
              <p className="text-sm">Start tracking your trades to see them here</p>
            </div>
          ) : (
            recentTrades.map((trade) => (
              <div
                key={trade.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  {/* Symbol Badge */}
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    {trade.symbol}
                  </div>
                  
                  {/* Trade Details */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{trade.symbol}</span>
                      <span className={`text-sm font-medium ${getSideColor(trade.side)}`}>
                        {trade.side.toUpperCase()}
                      </span>
                      {getStatusBadge(trade.status)}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(trade.entryTime)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatTime(trade.entryTime)}
                      </div>
                      <div>
                        Qty: {trade.quantity}
                      </div>
                    </div>
                  </div>
                </div>

                {/* P&L and Price Info */}
                <div className="text-right space-y-1">
                  {trade.status === 'CLOSED' && trade.netPnl !== undefined ? (
                    <div className={`text-lg font-bold ${getPnlColor(trade.netPnl)}`}>
                      {formatCurrency(trade.netPnl)}
                    </div>
                  ) : (
                    <div className="text-lg font-bold text-muted-foreground">
                      Open
                    </div>
                  )}
                  <div className="text-sm text-muted-foreground">
                    Entry: {formatCurrency(trade.entryPrice)}
                  </div>
                  {trade.exitPrice && (
                    <div className="text-sm text-muted-foreground">
                      Exit: {formatCurrency(trade.exitPrice)}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Quick Stats */}
        {recentTrades.length > 0 && (
          <div className="mt-6 pt-4 border-t">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-sm text-muted-foreground">Recent P&L</div>
                <div className={`font-semibold ${recentTrades.reduce((sum, trade) => sum + (trade.netPnl || 0), 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(recentTrades.reduce((sum, trade) => sum + (trade.netPnl || 0), 0))}
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Win Rate</div>
                <div className="font-semibold">
                  {recentTrades.filter(trade => trade.netPnl && trade.netPnl > 0).length > 0 
                    ? Math.round((recentTrades.filter(trade => trade.netPnl && trade.netPnl > 0).length / recentTrades.length) * 100)
                    : 0}%
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Avg Trade</div>
                <div className="font-semibold">
                  {formatCurrency(recentTrades.reduce((sum, trade) => sum + (trade.netPnl || 0), 0) / recentTrades.length)}
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
