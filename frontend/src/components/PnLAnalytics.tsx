"use client"

import React, { useMemo } from 'react'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trade } from '@/types/trade'
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react'

interface PnLAnalyticsProps {
  trades: Trade[]
  isLoading?: boolean
}

export function PnLAnalytics({ trades, isLoading }: PnLAnalyticsProps) {
  // Calculate daily P&L
  const dailyPnL = useMemo(() => {
    const dailyData = new Map<string, { date: string; pnl: number; trades: number }>()
    
    trades.forEach(trade => {
      if (trade.status === 'closed' && trade.exitTime) {
        const date = new Date(trade.exitTime).toISOString().split('T')[0]
        const existing = dailyData.get(date) || { date, pnl: 0, trades: 0 }
        existing.pnl += trade.netPnl
        existing.trades += 1
        dailyData.set(date, existing)
      }
    })
    
    return Array.from(dailyData.values())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map(item => ({
        ...item,
        cumulativePnl: dailyData.get(item.date)?.pnl || 0
      }))
      .reduce((acc, item, index) => {
        const prevCumulative = index > 0 ? acc[index - 1].cumulativePnl : 0
        acc.push({
          ...item,
          cumulativePnl: prevCumulative + item.pnl
        })
        return acc
      }, [] as Array<{ date: string; pnl: number; trades: number; cumulativePnl: number }>)
  }, [trades])

  // Calculate symbol performance
  const symbolPerformance = useMemo(() => {
    const symbolData = new Map<string, { symbol: string; pnl: number; trades: number; winRate: number; wins: number }>()
    
    trades.forEach(trade => {
      if (trade.status === 'closed') {
        const existing = symbolData.get(trade.symbol) || { 
          symbol: trade.symbol, 
          pnl: 0, 
          trades: 0, 
          winRate: 0,
          wins: 0
        }
        existing.pnl += trade.netPnl
        existing.trades += 1
        if (trade.netPnl > 0) existing.wins += 1
        existing.winRate = existing.trades > 0 ? (existing.wins / existing.trades) * 100 : 0
        symbolData.set(trade.symbol, existing)
      }
    })
    
    return Array.from(symbolData.values())
      .sort((a, b) => b.pnl - a.pnl)
  }, [trades])

  // Calculate win/loss distribution
  const winLossData = useMemo(() => {
    const wins = trades.filter(trade => trade.status === 'closed' && trade.netPnl > 0).length
    const losses = trades.filter(trade => trade.status === 'closed' && trade.netPnl < 0).length
    const breakeven = trades.filter(trade => trade.status === 'closed' && trade.netPnl === 0).length
    
    return [
      { name: 'Wins', value: wins, color: '#10b981' },
      { name: 'Losses', value: losses, color: '#ef4444' },
      { name: 'Breakeven', value: breakeven, color: '#6b7280' }
    ].filter(item => item.value > 0)
  }, [trades])

  // Calculate key metrics
  const metrics = useMemo(() => {
    const closedTrades = trades.filter(trade => trade.status === 'closed')
    const totalPnl = closedTrades.reduce((sum, trade) => sum + trade.netPnl, 0)
    const winningTrades = closedTrades.filter(trade => trade.netPnl > 0)
    const losingTrades = closedTrades.filter(trade => trade.netPnl < 0)
    const winRate = closedTrades.length > 0 ? (winningTrades.length / closedTrades.length) * 100 : 0
    const avgWin = winningTrades.length > 0 ? winningTrades.reduce((sum, trade) => sum + trade.netPnl, 0) / winningTrades.length : 0
    const avgLoss = losingTrades.length > 0 ? losingTrades.reduce((sum, trade) => sum + trade.netPnl, 0) / losingTrades.length : 0
    const profitFactor = avgLoss !== 0 ? Math.abs(avgWin / avgLoss) : 0
    
    return {
      totalPnl,
      winRate,
      avgWin,
      avgLoss,
      profitFactor,
      totalTrades: closedTrades.length
    }
  }, [trades])

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-8 bg-gray-200 rounded w-1/2"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total P&L</p>
                <p className={`text-2xl font-bold ${metrics.totalPnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${metrics.totalPnl.toFixed(2)}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Win Rate</p>
                <p className="text-2xl font-bold text-blue-600">
                  {metrics.winRate.toFixed(1)}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Profit Factor</p>
                <p className="text-2xl font-bold text-purple-600">
                  {metrics.profitFactor.toFixed(2)}
                </p>
              </div>
              <Activity className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Trades</p>
                <p className="text-2xl font-bold text-gray-600">
                  {metrics.totalTrades}
                </p>
              </div>
              <TrendingDown className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily P&L Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Daily P&L</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyPnL}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => new Date(value).toLocaleDateString()}
                  formatter={(value: number) => [`$${value.toFixed(2)}`, 'P&L']}
                />
                <Line 
                  type="monotone" 
                  dataKey="pnl" 
                  stroke="#8884d8" 
                  strokeWidth={2}
                  dot={{ fill: '#8884d8' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Cumulative P&L Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Cumulative P&L</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyPnL}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => new Date(value).toLocaleDateString()}
                  formatter={(value: number) => [`$${value.toFixed(2)}`, 'Cumulative P&L']}
                />
                <Line 
                  type="monotone" 
                  dataKey="cumulativePnl" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ fill: '#10b981' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Symbol Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Symbol Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={symbolPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="symbol" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number, name: string) => [
                    name === 'pnl' ? `$${value.toFixed(2)}` : value,
                    name === 'pnl' ? 'P&L' : name === 'trades' ? 'Trades' : 'Win Rate %'
                  ]}
                />
                <Bar dataKey="pnl" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Win/Loss Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Win/Loss Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={winLossData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {winLossData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Symbol Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Symbol Performance Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Symbol</th>
                  <th className="text-right p-2">P&L</th>
                  <th className="text-right p-2">Trades</th>
                  <th className="text-right p-2">Win Rate</th>
                  <th className="text-right p-2">Avg P&L</th>
                </tr>
              </thead>
              <tbody>
                {symbolPerformance.map((symbol) => (
                  <tr key={symbol.symbol} className="border-b">
                    <td className="p-2">
                      <Badge variant="outline">{symbol.symbol}</Badge>
                    </td>
                    <td className={`text-right p-2 font-medium ${symbol.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      ${symbol.pnl.toFixed(2)}
                    </td>
                    <td className="text-right p-2">{symbol.trades}</td>
                    <td className="text-right p-2">{symbol.winRate.toFixed(1)}%</td>
                    <td className={`text-right p-2 ${symbol.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      ${(symbol.pnl / symbol.trades).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
