export interface Trade {
  id: string
  accountId: string
  symbol: string
  strategy: string
  side: 'long' | 'short'
  quantity: number
  entryPrice: number
  exitPrice?: number
  entryTime: string
  exitTime?: string
  stopLoss?: number
  takeProfit?: number
  commission: number
  fees: number
  netPnl: number
  grossPnl: number
  status: 'open' | 'closed' | 'cancelled'
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface TradeFilters {
  accountId?: string
  symbol?: string
  strategy?: string
  status?: Trade['status']
  side?: Trade['side']
  dateFrom?: string
  dateTo?: string
  minPnl?: number
  maxPnl?: number
}

export interface SortConfig {
  field: keyof Trade
  direction: 'asc' | 'desc'
}

export interface TradeTableProps {
  trades: Trade[]
  accounts: Array<{ id: string; name: string }>
  onTradeUpdate: (id: string, updates: Partial<Trade>) => void
  onTradeDelete: (id: string) => void
  onTradeCreate: (trade: Omit<Trade, 'id' | 'createdAt' | 'updatedAt'>) => void
  isLoading?: boolean
}

export interface TradeFormData {
  accountId: string
  symbol: string
  strategy: string
  side: 'long' | 'short'
  quantity: number
  entryPrice: number
  exitPrice?: number
  entryTime: string
  exitTime?: string
  stopLoss?: number
  takeProfit?: number
  commission: number
  fees: number
  notes?: string
}
