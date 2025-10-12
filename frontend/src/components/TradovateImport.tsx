"use client"

import React, { useState, useRef } from 'react'
import { Upload, FileText, AlertCircle, CheckCircle, X, Download, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { parseTradovateCSV, validateTradovateCSV, TradovateOrder, ParsedTrade } from '@/utils/tradovateImport'
import { computeRealizedPnl } from '@/utils/pnlEngine'
import { RawFill, RealizedTrade, PnlResult } from '@/types/pnl'
import { ContractSpecsModal } from './ContractSpecsModal'

interface TradovateImportProps {
  isOpen: boolean
  onClose: () => void
  onImportTrades: (trades: ParsedTrade[]) => void
  accounts: Array<{ id: string; name: string }>
}

export function TradovateImport({
  isOpen,
  onClose,
  onImportTrades,
  accounts
}: TradovateImportProps) {
  const [orders, setOrders] = useState<TradovateOrder[]>([])
  const [pnlResult, setPnlResult] = useState<PnlResult | null>(null)
  const [parsedTrades, setParsedTrades] = useState<ParsedTrade[]>([])
  const [selectedAccountId, setSelectedAccountId] = useState<string>('')
  const [commissionPerContract, setCommissionPerContract] = useState<number>(4.50)
  const [feesPerContract, setFeesPerContract] = useState<number>(2.25)
  const [validationErrors, setValidationErrors] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState<'upload' | 'preview' | 'import'>('upload')
  const [isSpecsModalOpen, setIsSpecsModalOpen] = useState(false)
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (!selectedFile) return

    if (!selectedFile.name.toLowerCase().endsWith('.csv')) {
      setValidationErrors(['Please select a CSV file'])
      return
    }

    setValidationErrors([])

    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      processCSV(content)
    }
    reader.readAsText(selectedFile)
  }

  const processCSV = (content: string) => {
    setIsProcessing(true)
    
    try {
      // Validate CSV
      const validation = validateTradovateCSV(content)
      if (!validation.isValid) {
        setValidationErrors(validation.errors)
        setIsProcessing(false)
        return
      }

      // Parse orders
      const parsedOrders = parseTradovateCSV(content)
      setOrders(parsedOrders)
      
      // Convert to trades if account is selected
      if (selectedAccountId) {
        // Convert to RawFill format for the new P&L engine
        const rawFills: RawFill[] = parsedOrders
          .filter(order => order.status === 'Filled' && order.filledQty > 0)
          .map(order => ({
            account: order.account,
            contract: order.contract,
            side: order.side as "Buy" | "Sell",
            qty: order.filledQty,
            price: order.avgFillPrice,
            timestamp: order.fillTime
          }))
        
        // Compute realized P&L using the new engine
        const result = computeRealizedPnl(rawFills)
        setPnlResult(result)
        
        // Convert to ParsedTrade format for compatibility
        const trades: ParsedTrade[] = result.trades.map((trade: RealizedTrade) => ({
          symbol: trade.symbol,
          side: trade.entrySide === 'Buy' ? 'long' : 'short',
          quantity: trade.qty,
          entryPrice: trade.entryPrice,
          exitPrice: trade.exitPrice,
          entryTime: trade.entryTime,
          exitTime: trade.exitTime,
          commission: trade.qty * commissionPerContract,
          fees: trade.qty * feesPerContract,
          netPnl: trade.pnl - (trade.qty * commissionPerContract) - (trade.qty * feesPerContract),
          grossPnl: trade.pnl,
          status: 'closed',
          notes: `Imported from Tradovate - ${trade.qty} contracts`,
          strategy: 'Tradovate Import',
          accountId: selectedAccountId
        }))
        setParsedTrades(trades)
      }
      
      setStep('preview')
    } catch (error) {
      setValidationErrors([`Error processing CSV: ${error instanceof Error ? error.message : 'Unknown error'}`])
    } finally {
      setIsProcessing(false)
    }
  }

  const handleAccountChange = (accountId: string) => {
    setSelectedAccountId(accountId)
    
    if (orders.length > 0) {
      // Convert to RawFill format for the new P&L engine
      const rawFills: RawFill[] = orders
        .filter(order => order.status === 'Filled' && order.filledQty > 0)
        .map(order => ({
          account: order.account,
          contract: order.contract,
          side: order.side as "Buy" | "Sell",
          qty: order.filledQty,
          price: order.avgFillPrice,
          timestamp: order.fillTime
        }))
      
      // Compute realized P&L using the new engine
      const result = computeRealizedPnl(rawFills)
      setPnlResult(result)
      
      // Convert to ParsedTrade format for compatibility
      const trades: ParsedTrade[] = result.trades.map((trade: RealizedTrade) => ({
        symbol: trade.symbol,
        side: trade.entrySide === 'Buy' ? 'long' : 'short',
        quantity: trade.qty,
        entryPrice: trade.entryPrice,
        exitPrice: trade.exitPrice,
        entryTime: trade.entryTime,
        exitTime: trade.exitTime,
        commission: trade.qty * commissionPerContract,
        fees: trade.qty * feesPerContract,
        netPnl: trade.pnl - (trade.qty * commissionPerContract) - (trade.qty * feesPerContract),
        grossPnl: trade.pnl,
        status: 'closed',
        notes: `Imported from Tradovate - ${trade.qty} contracts`,
        strategy: 'Tradovate Import',
        accountId: accountId
      }))
      setParsedTrades(trades)
    }
  }

  const handleImport = () => {
    if (parsedTrades.length > 0) {
      onImportTrades(parsedTrades)
      onClose()
      resetForm()
    }
  }

  const resetForm = () => {
    setOrders([])
    setPnlResult(null)
    setParsedTrades([])
    setSelectedAccountId('')
    setValidationErrors([])
    setStep('upload')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleClose = () => {
    onClose()
    resetForm()
  }

  const downloadSampleCSV = () => {
    const sampleCSV = `orderId,Account,Order ID,B/S,Contract,Product,Product Description,avgPrice,filledQty,Fill Time,lastCommandId,Status,_priceFormat,_priceFormatType,_tickSize,spreadDefinitionId,Version ID,Timestamp,Date,Quantity,Text,Type,Limit Price,Stop Price,decimalLimit,decimalStop,Filled Qty,Avg Fill Price,decimalFillAvg
295754130004,FTPROPLUS612950374869,295754130004,Sell,NQZ5,NQ,E-Mini NASDAQ 100,25147.75,1,10/02/2025 21:00:38,295754130004,Filled,-2,0,0.25,,295754130004,10/02/2025 21:00:38,10/2/25,1,Tradingview,Limit,25146.75,,25146.75,,1,25147.75,25147.75
295754130005,FTPROPLUS612950374869,295754130005,Buy,NQZ5,NQ,E-Mini NASDAQ 100,25157.5,1,10/02/2025 21:44:37,295754130019,Filled,-2,0,0.25,,295754130019,10/02/2025 21:00:38,10/2/25,1,Tradingview,Stop,,25157.50,,25157.5,1,25157.50,25157.5`

    const blob = new Blob([sampleCSV], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'tradovate-sample.csv'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Import Tradovate Trades
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: File Upload */}
          {step === 'upload' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Upload Tradovate CSV File</h3>
                <p className="text-muted-foreground mb-4">
                  Select your Tradovate orders CSV file to import trades into your journal.
                </p>
              </div>

              {/* File Upload */}
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h4 className="text-lg font-medium mb-2">Choose CSV File</h4>
                <p className="text-muted-foreground mb-4">
                  Select your Tradovate orders export file
                </p>
                <Button onClick={() => fileInputRef.current?.click()}>
                  <FileText className="h-4 w-4 mr-2" />
                  Select File
                </Button>
              </div>

              {/* Sample Download and Contract Specs */}
              <div className="text-center space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Need a sample file format?
                  </p>
                  <Button variant="outline" onClick={downloadSampleCSV}>
                    <Download className="h-4 w-4 mr-2" />
                    Download Sample CSV
                  </Button>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Want to see contract specifications?
                  </p>
                  <Button variant="outline" onClick={() => setIsSpecsModalOpen(true)}>
                    <Info className="h-4 w-4 mr-2" />
                    View Contract Specs
                  </Button>
                </div>
              </div>

              {/* Validation Errors */}
              {validationErrors.length > 0 && (
                <Card className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">
                          Validation Errors
                        </h4>
                        <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                          {validationErrors.map((error, index) => (
                            <li key={index}>• {error}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Processing */}
              {isProcessing && (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                  <p className="text-muted-foreground">Processing CSV file...</p>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Preview */}
          {step === 'preview' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Preview Import</h3>
                <p className="text-muted-foreground">
                  Review the parsed data and configure import settings.
                </p>
              </div>

              {/* Import Settings */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Account</label>
                  <select
                    value={selectedAccountId}
                    onChange={(e) => handleAccountChange(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select an account</option>
                    {accounts.map(account => (
                      <option key={account.id} value={account.id}>
                        {account.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Commission per Contract</label>
                  <input
                    type="number"
                    value={commissionPerContract}
                    onChange={(e) => setCommissionPerContract(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    step="0.01"
                    min="0"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Fees per Contract</label>
                  <input
                    type="number"
                    value={feesPerContract}
                    onChange={(e) => setFeesPerContract(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    step="0.01"
                    min="0"
                  />
                </div>
              </div>

              {/* Orders Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Orders Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Total Orders</p>
                      <p className="font-medium">{orders.length}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Filled Orders</p>
                      <p className="font-medium">{orders.filter(o => o.status === 'Filled').length}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Unique Contracts</p>
                      <p className="font-medium">{new Set(orders.map(o => o.contract)).size}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Date Range</p>
                      <p className="font-medium">
                        {orders.length > 0 ? 
                          `${new Date(orders[0].fillTime).toLocaleDateString()} - ${new Date(orders[orders.length - 1].fillTime).toLocaleDateString()}` 
                          : 'N/A'
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* P&L Summary */}
              {pnlResult && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">P&L Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Realized P&L</p>
                        <p className="text-2xl font-bold text-green-600">
                          ${pnlResult.totalRealized.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Number of Trades</p>
                        <p className="text-2xl font-bold">
                          {pnlResult.trades.length}
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">By Symbol:</p>
                      <div className="space-y-1">
                        {pnlResult.summary.map((item, index) => (
                          <div key={index} className="flex justify-between">
                            <span className="font-medium">{item.symbol}</span>
                            <span className={item.realizedPnl >= 0 ? 'text-green-600' : 'text-red-600'}>
                              ${item.realizedPnl.toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Parsed Trades Preview */}
              {parsedTrades.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Parsed Trades ({parsedTrades.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {parsedTrades.map((trade: ParsedTrade, index: number) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Badge variant={trade.side === 'long' ? 'default' : 'secondary'}>
                              {trade.side.toUpperCase()}
                            </Badge>
                            <div>
                              <p className="font-medium">{trade.symbol}</p>
                              <p className="text-sm text-muted-foreground">
                                {trade.quantity} @ ${trade.entryPrice.toFixed(2)}
                                {trade.exitPrice && ` → $${trade.exitPrice.toFixed(2)}`}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className={`font-medium ${trade.netPnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              ${trade.netPnl.toFixed(2)}
                            </p>
                            <p className="text-sm text-muted-foreground">{trade.status}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep('upload')}>
                  Back
                </Button>
                <Button 
                  onClick={handleImport}
                  disabled={!selectedAccountId || parsedTrades.length === 0}
                  className="flex-1"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Import {parsedTrades.length} Trades
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Contract Specifications Modal */}
      <ContractSpecsModal
        isOpen={isSpecsModalOpen}
        onClose={() => setIsSpecsModalOpen(false)}
      />
    </div>
  )
}
