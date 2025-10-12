"use client"

import React, { useState, useEffect } from 'react'
import { X, Calculator, Calendar, DollarSign, TrendingUp, TrendingDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TradeFormData } from '@/types/trade'

interface TradeFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: TradeFormData) => void
  initialData?: Partial<TradeFormData>
  accounts: Array<{ id: string; name: string }>
  title?: string
}

const SYMBOLS = [
  'ES', 'NQ', 'YM', 'RTY', 'CL', 'GC', 'SI', 'PL', 'PA', 'HG',
  'NG', 'ZB', 'ZN', 'ZF', 'ZT', 'ZC', 'ZS', 'ZW', 'KC', 'SB',
  'CT', 'CC', 'OJ', 'DX', '6E', '6J', '6B', '6A', '6C', '6S'
]

const STRATEGIES = [
  'Breakout',
  'Scalping',
  'Trend Following',
  'Mean Reversion',
  'Support/Resistance',
  'Moving Average Crossover',
  'Momentum',
  'Range Trading',
  'News Trading',
  'Other'
]

export function TradeForm({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  accounts,
  title = 'Add New Trade'
}: TradeFormProps) {
  const [formData, setFormData] = useState<TradeFormData>({
    accountId: '',
    symbol: '',
    strategy: '',
    side: 'long',
    quantity: 1,
    entryPrice: 0,
    exitPrice: undefined,
    entryTime: new Date().toISOString().slice(0, 16),
    exitTime: undefined,
    stopLoss: undefined,
    takeProfit: undefined,
    commission: 4.50,
    fees: 2.25,
    notes: '',
    ...initialData
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isCalculating, setIsCalculating] = useState(false)

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({ ...prev, ...initialData }))
    }
  }, [initialData])

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.accountId) {
      newErrors.accountId = 'Account is required'
    }

    if (!formData.symbol.trim()) {
      newErrors.symbol = 'Symbol is required'
    }

    if (!formData.strategy.trim()) {
      newErrors.strategy = 'Strategy is required'
    }

    if (formData.quantity <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0'
    }

    if (formData.entryPrice <= 0) {
      newErrors.entryPrice = 'Entry price must be greater than 0'
    }

    if (formData.exitPrice && formData.exitPrice <= 0) {
      newErrors.exitPrice = 'Exit price must be greater than 0'
    }

    if (formData.stopLoss && formData.stopLoss <= 0) {
      newErrors.stopLoss = 'Stop loss must be greater than 0'
    }

    if (formData.takeProfit && formData.takeProfit <= 0) {
      newErrors.takeProfit = 'Take profit must be greater than 0'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
      onClose()
    }
  }

  const handleInputChange = (field: keyof TradeFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const calculatePnl = () => {
    if (!formData.exitPrice || !formData.entryPrice || !formData.quantity) return

    setIsCalculating(true)
    
    // Simulate calculation delay
    setTimeout(() => {
      const priceDiff = formData.exitPrice! - formData.entryPrice
      const multiplier = formData.side === 'long' ? 1 : -1
      const grossPnl = priceDiff * formData.quantity * multiplier
      const netPnl = grossPnl - formData.commission - formData.fees
      
      // You could show this in a preview or update the form
      console.log('Calculated P&L:', { grossPnl, netPnl })
      setIsCalculating(false)
    }, 500)
  }

  const getSideColor = (side: string) => {
    return side === 'long' 
      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            {title}
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Trade Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Account *
                </label>
                <select
                  value={formData.accountId}
                  onChange={(e) => handleInputChange('accountId', e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select an account</option>
                  {accounts.map(account => (
                    <option key={account.id} value={account.id}>
                      {account.name}
                    </option>
                  ))}
                </select>
                {errors.accountId && (
                  <p className="text-sm text-red-600 mt-1">{errors.accountId}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">
                  Symbol *
                </label>
                <select
                  value={formData.symbol}
                  onChange={(e) => handleInputChange('symbol', e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select a symbol</option>
                  {SYMBOLS.map(symbol => (
                    <option key={symbol} value={symbol}>
                      {symbol}
                    </option>
                  ))}
                </select>
                {errors.symbol && (
                  <p className="text-sm text-red-600 mt-1">{errors.symbol}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">
                  Strategy *
                </label>
                <select
                  value={formData.strategy}
                  onChange={(e) => handleInputChange('strategy', e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select a strategy</option>
                  {STRATEGIES.map(strategy => (
                    <option key={strategy} value={strategy}>
                      {strategy}
                    </option>
                  ))}
                </select>
                {errors.strategy && (
                  <p className="text-sm text-red-600 mt-1">{errors.strategy}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">
                  Side
                </label>
                <div className="flex gap-2">
                  {(['long', 'short'] as const).map((side) => (
                    <button
                      key={side}
                      type="button"
                      onClick={() => handleInputChange('side', side)}
                      className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        formData.side === side
                          ? getSideColor(side)
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      {side === 'long' ? (
                        <TrendingUp className="h-4 w-4 inline mr-1" />
                      ) : (
                        <TrendingDown className="h-4 w-4 inline mr-1" />
                      )}
                      {side.charAt(0).toUpperCase() + side.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Trade Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Quantity *
                </label>
                <input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => handleInputChange('quantity', parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  min="0.01"
                  step="0.01"
                />
                {errors.quantity && (
                  <p className="text-sm text-red-600 mt-1">{errors.quantity}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">
                  Entry Price *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="number"
                    value={formData.entryPrice}
                    onChange={(e) => handleInputChange('entryPrice', parseFloat(e.target.value) || 0)}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    min="0.01"
                    step="0.01"
                  />
                </div>
                {errors.entryPrice && (
                  <p className="text-sm text-red-600 mt-1">{errors.entryPrice}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">
                  Exit Price
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="number"
                    value={formData.exitPrice || ''}
                    onChange={(e) => {
                      const value = e.target.value
                      handleInputChange('exitPrice', value === '' ? '' : parseFloat(value))
                    }}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    min="0.01"
                    step="0.01"
                  />
                </div>
                {errors.exitPrice && (
                  <p className="text-sm text-red-600 mt-1">{errors.exitPrice}</p>
                )}
              </div>
            </div>

            {/* Risk Management */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Stop Loss
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="number"
                    value={formData.stopLoss || ''}
                    onChange={(e) => {
                      const value = e.target.value
                      handleInputChange('stopLoss', value === '' ? '' : parseFloat(value))
                    }}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    min="0.01"
                    step="0.01"
                  />
                </div>
                {errors.stopLoss && (
                  <p className="text-sm text-red-600 mt-1">{errors.stopLoss}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">
                  Take Profit
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="number"
                    value={formData.takeProfit || ''}
                    onChange={(e) => {
                      const value = e.target.value
                      handleInputChange('takeProfit', value === '' ? '' : parseFloat(value))
                    }}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    min="0.01"
                    step="0.01"
                  />
                </div>
                {errors.takeProfit && (
                  <p className="text-sm text-red-600 mt-1">{errors.takeProfit}</p>
                )}
              </div>
            </div>

            {/* Timing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Entry Time *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="datetime-local"
                    value={formData.entryTime}
                    onChange={(e) => handleInputChange('entryTime', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">
                  Exit Time
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="datetime-local"
                    value={formData.exitTime || ''}
                    onChange={(e) => handleInputChange('exitTime', e.target.value || '')}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            </div>

            {/* Costs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Commission
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="number"
                    value={formData.commission}
                    onChange={(e) => handleInputChange('commission', parseFloat(e.target.value) || 0)}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">
                  Fees
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="number"
                    value={formData.fees}
                    onChange={(e) => handleInputChange('fees', parseFloat(e.target.value) || 0)}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="text-sm font-medium mb-1 block">
                Notes
              </label>
              <textarea
                value={formData.notes || ''}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                rows={3}
                placeholder="Trade notes, observations, lessons learned..."
              />
            </div>

            {/* Form Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={calculatePnl}
                disabled={isCalculating}
                className="flex-1"
              >
                <Calculator className="h-4 w-4 mr-2" />
                {isCalculating ? 'Calculating...' : 'Calculate P&L'}
              </Button>
              <Button
                type="submit"
                className="flex-1"
              >
                {initialData ? 'Update Trade' : 'Create Trade'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
