import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { Trade, TradeFilters, SortConfig } from '@/types/trade'

interface TradeStoreState {
  trades: Trade[]
  selectedTrade: Trade | null
  filters: TradeFilters
  sortConfig: SortConfig
  pagination: {
    page: number
    limit: number
    total: number
  }
}

interface TradeStoreActions {
  setTrades: (trades: Trade[]) => void
  addTrade: (trade: Trade) => void
  updateTrade: (id: string, trade: Partial<Trade>) => void
  deleteTrade: (id: string) => void
  setSelectedTrade: (trade: Trade | null) => void
  setFilters: (filters: Partial<TradeFilters>) => void
  setSortConfig: (config: SortConfig) => void
  setPagination: (pagination: Partial<TradeStoreState['pagination']>) => void
  resetFilters: () => void
  resetPagination: () => void
}

type TradeStore = TradeStoreState & TradeStoreActions

const initialFilters: TradeFilters = {
  accountId: undefined,
  symbol: undefined,
  strategy: undefined,
  status: undefined,
  side: undefined,
  dateFrom: undefined,
  dateTo: undefined,
  minPnl: undefined,
  maxPnl: undefined,
}

const initialSortConfig: SortConfig = {
  field: 'id',
  direction: 'desc',
}

const initialPagination = {
  page: 1,
  limit: 50,
  total: 0,
}

export const useTradeStore = create<TradeStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        trades: [],
        selectedTrade: null,
        filters: initialFilters,
        sortConfig: initialSortConfig,
        pagination: initialPagination,

        // Actions
        setTrades: (trades) => set({ trades }, false, 'setTrades'),

        addTrade: (trade) =>
          set(
            (state) => ({
              trades: [trade, ...state.trades],
            }),
            false,
            'addTrade'
          ),

        updateTrade: (id, updatedTrade) =>
          set(
            (state) => ({
              trades: state.trades.map((trade) =>
                trade.id === id ? { ...trade, ...updatedTrade } : trade
              ),
              selectedTrade:
                state.selectedTrade?.id === id
                  ? { ...state.selectedTrade, ...updatedTrade }
                  : state.selectedTrade,
            }),
            false,
            'updateTrade'
          ),

        deleteTrade: (id) =>
          set(
            (state) => ({
              trades: state.trades.filter((trade) => trade.id !== id),
              selectedTrade:
                state.selectedTrade?.id === id ? null : state.selectedTrade,
            }),
            false,
            'deleteTrade'
          ),

        setSelectedTrade: (trade) => set({ selectedTrade: trade }, false, 'setSelectedTrade'),

        setFilters: (newFilters) =>
          set(
            (state) => ({
              filters: { ...state.filters, ...newFilters },
              pagination: { ...state.pagination, page: 1 }, // Reset to first page when filtering
            }),
            false,
            'setFilters'
          ),

        setSortConfig: (config) => set({ sortConfig: config }, false, 'setSortConfig'),

        setPagination: (newPagination) =>
          set(
            (state) => ({
              pagination: { ...state.pagination, ...newPagination },
            }),
            false,
            'setPagination'
          ),

        resetFilters: () =>
          set(
            {
              filters: initialFilters,
              pagination: { ...get().pagination, page: 1 },
            },
            false,
            'resetFilters'
          ),

        resetPagination: () =>
          set(
            { pagination: initialPagination },
            false,
            'resetPagination'
          ),
      }),
      {
        name: 'trading-journal-trades',
        partialize: (state) => ({
          filters: state.filters,
          sortConfig: state.sortConfig,
          pagination: state.pagination,
        }),
      }
    ),
    {
      name: 'TradeStore',
    }
  )
)
