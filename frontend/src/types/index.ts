// Core data types for the trading journal

export interface Trade {
  id: number
  user_id: number
  account_id?: number
  date: string
  symbol: string
  contract?: string
  direction: 'Long' | 'Short'
  entry_price: number
  exit_price?: number
  contracts: number
  tick_value: number
  pnl?: number
  commission: number
  net_pnl?: number
  strategy?: string
  setup?: string
  notes?: string
  status: 'Open' | 'Closed'
  entry_time?: string
  exit_time?: string
  created_at: string
  updated_at?: string
  order_id?: string
  account_number?: string
  imported_from?: string
}

export interface Account {
  id: number
  user_id: number
  name: string
  account_number: string
  prop_firm?: string
  is_active: boolean
  is_default: boolean
  created_at: string
  updated_at?: string
}

export interface User {
  id: number
  username: string
  email: string
  created_at: string
}

// Dashboard and Analytics Types
export interface DashboardMetrics {
  total_pnl: number
  total_trades: number
  winning_trades: number
  losing_trades: number
  win_rate: number
  avg_win: number
  avg_loss: number
  largest_win: number
  largest_loss: number
  open_positions: number
}

export interface SymbolPerformance {
  symbol: string
  total_pnl: number
  trades: number
  win_rate: number
  avg_pnl: number
}

export interface StrategyPerformance {
  strategy: string
  total_pnl: number
  trades: number
  win_rate: number
  avg_pnl: number
}

// Form Types
export interface TradeFormData {
  date: string
  symbol: string
  contract?: string
  direction: 'Long' | 'Short'
  entry_price: number
  exit_price?: number
  contracts: number
  tick_value: number
  commission: number
  strategy?: string
  setup?: string
  notes?: string
  status: 'Open' | 'Closed'
  entry_time?: string
  exit_time?: string
  account_id?: number
}

export interface AccountFormData {
  name: string
  account_number: string
  prop_firm?: string
  is_default: boolean
}

// API Response Types
export interface ApiResponse<T> {
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  total_pages: number
}

// Filter and Search Types
export interface TradeFilters {
  symbol?: string
  status?: 'Open' | 'Closed' | 'All'
  direction?: 'Long' | 'Short' | 'All'
  account_id?: number
  date_from?: string
  date_to?: string
  strategy?: string
  min_pnl?: number
  max_pnl?: number
}

export interface SortConfig {
  key: keyof Trade
  direction: 'asc' | 'desc'
}

// Chart Data Types
export interface CumulativePnlData {
  date: string
  cumulative_pnl: number
  trade_pnl: number
}

export interface DailyPnlData {
  date: string
  pnl: number
  trades: number
}

export interface SymbolPnlData {
  symbol: string
  pnl: number
  trades: number
}

// UI State Types
export interface LoadingState {
  isLoading: boolean
  error?: string | null
}

export interface ModalState {
  isOpen: boolean
  type?: 'create' | 'edit' | 'delete' | null
  data?: unknown
}

// Store Types
export interface TradeStore {
  trades: Trade[]
  selectedTrade: Trade | null
  filters: TradeFilters
  sortConfig: SortConfig
  pagination: {
    page: number
    limit: number
    total: number
  }
  // Actions
  setTrades: (trades: Trade[]) => void
  addTrade: (trade: Trade) => void
  updateTrade: (id: number, trade: Partial<Trade>) => void
  deleteTrade: (id: number) => void
  setFilters: (filters: Partial<TradeFilters>) => void
  setSortConfig: (config: SortConfig) => void
  setPagination: (pagination: Partial<TradeStore['pagination']>) => void
}

export interface AccountStore {
  accounts: Account[]
  selectedAccount: Account | null
  // Actions
  setAccounts: (accounts: Account[]) => void
  addAccount: (account: Account) => void
  updateAccount: (id: number, account: Partial<Account>) => void
  deleteAccount: (id: number) => void
  setSelectedAccount: (account: Account | null) => void
}

export interface UIStore {
  theme: 'light' | 'dark' | 'system'
  sidebarOpen: boolean
  modalState: ModalState
  loadingStates: Record<string, LoadingState>
  // Actions
  setTheme: (theme: 'light' | 'dark' | 'system') => void
  setSidebarOpen: (open: boolean) => void
  setModalState: (state: Partial<ModalState>) => void
  setLoadingState: (key: string, state: LoadingState) => void
}
