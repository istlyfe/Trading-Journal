"use client"

import React, { useState } from 'react'
import { X, Building2, DollarSign } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface AccountFormData {
  name: string
  firm: string
  accountType: 'FUNDED' | 'CHALLENGE' | 'DEMO'
  balance: number
  currency: string
  status: 'ACTIVE' | 'PAUSED' | 'CLOSED'
}

interface AccountFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: AccountFormData) => void
  initialData?: Partial<AccountFormData>
  title?: string
}

const PROP_FIRMS = [
  'Apex Trader Funding',
  'TopStep',
  'Earn2Trade',
  'The Funded Trader',
  'FTMO',
  'MyForexFunds',
  'The5ers',
  'SurgeTrader',
  'OneUp Trader',
  'Traders With Edge',
  'Other'
]

const CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD', 'AUD']

export function AccountForm({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title = 'Add New Account'
}: AccountFormProps) {
  const [formData, setFormData] = useState<AccountFormData>({
    name: '',
    firm: '',
    accountType: 'FUNDED',
    balance: 0,
    currency: 'USD',
    status: 'ACTIVE',
    ...initialData
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Account name is required'
    }

    if (!formData.firm.trim()) {
      newErrors.firm = 'Prop firm is required'
    }

    if (formData.balance < 0) {
      newErrors.balance = 'Balance must be positive'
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

  const handleInputChange = (field: keyof AccountFormData, value: string | number) => {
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

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'FUNDED':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'CHALLENGE':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'DEMO':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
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
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Account Name */}
            <div>
              <label className="text-sm font-medium mb-1 block">
                Account Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="e.g., My Apex Account"
              />
              {errors.name && (
                <p className="text-sm text-red-600 mt-1">{errors.name}</p>
              )}
            </div>

            {/* Prop Firm */}
            <div>
              <label className="text-sm font-medium mb-1 block">
                Prop Firm *
              </label>
              <select
                value={formData.firm}
                onChange={(e) => handleInputChange('firm', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select a prop firm</option>
                {PROP_FIRMS.map((firm) => (
                  <option key={firm} value={firm}>
                    {firm}
                  </option>
                ))}
              </select>
              {errors.firm && (
                <p className="text-sm text-red-600 mt-1">{errors.firm}</p>
              )}
            </div>

            {/* Account Type */}
            <div>
              <label className="text-sm font-medium mb-1 block">
                Account Type
              </label>
              <div className="flex gap-2">
                {(['FUNDED', 'CHALLENGE', 'DEMO'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleInputChange('accountType', type)}
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      formData.accountType === type
                        ? getAccountTypeColor(type)
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Balance and Currency */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Starting Balance
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="number"
                    value={formData.balance}
                    onChange={(e) => handleInputChange('balance', parseFloat(e.target.value) || 0)}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="0"
                    min="0"
                    step="0.01"
                  />
                </div>
                {errors.balance && (
                  <p className="text-sm text-red-600 mt-1">{errors.balance}</p>
                )}
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Currency
                </label>
                <select
                  value={formData.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {CURRENCIES.map((currency) => (
                    <option key={currency} value={currency}>
                      {currency}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="text-sm font-medium mb-1 block">
                Status
              </label>
              <div className="flex gap-2">
                {(['ACTIVE', 'PAUSED', 'CLOSED'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => handleInputChange('status', status)}
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      formData.status === status
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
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
                type="submit"
                className="flex-1"
              >
                {initialData ? 'Update Account' : 'Create Account'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
