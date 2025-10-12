"use client"

import React, { useState } from 'react'
import { Search, Info, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getAllContractSpecs, searchContractSpecs, FuturesContractSpec } from '@/utils/futuresSpecs'

interface ContractSpecsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ContractSpecsModal({ isOpen, onClose }: ContractSpecsModalProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [expandedContract, setExpandedContract] = useState<string | null>(null)

  const categories = [
    { value: 'all', label: 'All Contracts' },
    { value: 'equity_index', label: 'Equity Index' },
    { value: 'commodity', label: 'Commodities' },
    { value: 'currency', label: 'Currencies' },
    { value: 'interest_rate', label: 'Interest Rates' },
    { value: 'energy', label: 'Energy' },
    { value: 'metals', label: 'Metals' },
    { value: 'agriculture', label: 'Agriculture' }
  ]

  const getFilteredSpecs = (): FuturesContractSpec[] => {
    let specs = getAllContractSpecs()

    // Filter by category
    if (selectedCategory !== 'all') {
      specs = specs.filter(spec => spec.category === selectedCategory)
    }

    // Filter by search term
    if (searchTerm) {
      specs = searchContractSpecs(searchTerm)
      if (selectedCategory !== 'all') {
        specs = specs.filter(spec => spec.category === selectedCategory)
      }
    }

    return specs.sort((a, b) => a.symbol.localeCompare(b.symbol))
  }

  const formatTickSize = (tickSize: number): string => {
    if (tickSize >= 1) {
      return tickSize.toString()
    } else if (tickSize >= 0.1) {
      return tickSize.toFixed(1)
    } else if (tickSize >= 0.01) {
      return tickSize.toFixed(2)
    } else if (tickSize >= 0.001) {
      return tickSize.toFixed(3)
    } else {
      return tickSize.toFixed(6)
    }
  }

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)
  }

  const getCategoryColor = (category: string): string => {
    const colors = {
      equity_index: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      commodity: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      currency: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      interest_rate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      energy: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      metals: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
      agriculture: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
  }

  if (!isOpen) return null

  const filteredSpecs = getFilteredSpecs()

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            Futures Contract Specifications
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            ×
          </Button>
        </CardHeader>
        <CardContent className="overflow-y-auto">
          {/* Search and Filter */}
          <div className="mb-6 space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Search contracts (e.g., ES, NQ, GC)..."
                  />
                </div>
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="text-sm text-muted-foreground">
              Showing {filteredSpecs.length} contracts
            </div>
          </div>

          {/* Contract Specifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSpecs.map((spec) => (
              <Card key={spec.symbol} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{spec.symbol}</CardTitle>
                      <p className="text-sm text-muted-foreground">{spec.name}</p>
                    </div>
                    <Badge className={getCategoryColor(spec.category)}>
                      {spec.category.replace('_', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Exchange:</span>
                      <div className="font-medium">{spec.exchange}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Currency:</span>
                      <div className="font-medium">{spec.currency}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tick Size:</span>
                      <span className="font-medium">{formatTickSize(spec.tickSize)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tick Value:</span>
                      <span className="font-medium">{formatCurrency(spec.tickValue)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Point Value:</span>
                      <span className="font-medium">{formatCurrency(spec.pointValue)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Contract Size:</span>
                      <span className="font-medium">{spec.contractSize.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Example Calculation */}
                  <div className="pt-2 border-t">
                    <button
                      onClick={() => setExpandedContract(
                        expandedContract === spec.symbol ? null : spec.symbol
                      )}
                      className="flex items-center justify-between w-full text-sm text-muted-foreground hover:text-foreground"
                    >
                      <span>Example Calculation</span>
                      {expandedContract === spec.symbol ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                    
                    {expandedContract === spec.symbol && (
                      <div className="mt-2 text-xs text-muted-foreground space-y-1">
                        <div>1 contract, 10-point move:</div>
                        <div className="font-medium">
                          {formatCurrency(spec.pointValue * 10)} profit/loss
                        </div>
                        <div>1 contract, 1-tick move:</div>
                        <div className="font-medium">
                          {formatCurrency(spec.tickValue)} profit/loss
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredSpecs.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Info className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No contracts found matching your criteria</p>
              <p className="text-sm">Try adjusting your search or filter</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
