import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useTradeStore } from '@/stores/trade-store'
import { apiClient } from '@/lib/api/client'
import type { TradeFormData } from '@/types'
import type { Trade } from '@/types/trade'

// Query keys
export const tradeKeys = {
  all: ['trades'] as const,
  lists: () => [...tradeKeys.all, 'list'] as const,
  list: (filters: Record<string, unknown>) => [...tradeKeys.lists(), filters] as const,
  details: () => [...tradeKeys.all, 'detail'] as const,
  detail: (id: number) => [...tradeKeys.details(), id] as const,
  count: (filters: Record<string, unknown>) => [...tradeKeys.all, 'count', filters] as const,
}

// Get trades with pagination and filters
export function useTrades() {
  const { filters, pagination, sortConfig } = useTradeStore()

  return useQuery({
    queryKey: tradeKeys.list({
      ...filters,
      page: pagination.page,
      limit: pagination.limit,
      sort: sortConfig,
    }),
    queryFn: async () => {
      const params = {
        skip: (pagination.page - 1) * pagination.limit,
        limit: pagination.limit,
        ...filters,
      }

      // Remove undefined values
      Object.keys(params).forEach(key => {
        if (params[key as keyof typeof params] === undefined) {
          delete params[key as keyof typeof params]
        }
      })

      const [tradesResponse, countResponse] = await Promise.all([
        apiClient.getTrades(params),
        apiClient.getTradesCount(params),
      ])

      return {
        trades: tradesResponse.data,
        total: countResponse.total,
        page: pagination.page,
        limit: pagination.limit,
        total_pages: Math.ceil(countResponse.total / pagination.limit),
      }
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

// Get single trade
export function useTrade(id: number) {
  return useQuery({
    queryKey: tradeKeys.detail(id),
    queryFn: () => apiClient.getTrade(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 10, // 10 minutes
  })
}

// Create trade mutation
export function useCreateTrade() {
  const queryClient = useQueryClient()
  const { addTrade } = useTradeStore()

  return useMutation({
    mutationFn: (trade: TradeFormData) => {
      const tradeData: Omit<Trade, 'id' | 'createdAt' | 'updatedAt'> = {
        accountId: trade.account_id?.toString() || '',
        symbol: trade.symbol,
        strategy: trade.strategy || '',
        side: trade.direction.toLowerCase() as 'long' | 'short',
        quantity: trade.contracts,
        entryPrice: trade.entry_price,
        exitPrice: trade.exit_price,
        entryTime: trade.date,
        commission: trade.commission,
        fees: 0,
        netPnl: 0,
        grossPnl: 0,
        notes: trade.notes || '',
        status: 'open' as const
      }
      return apiClient.createTrade(tradeData)
    },
    onSuccess: (newTrade) => {
      // Update the store
      addTrade(newTrade)

      // Invalidate and refetch queries
      queryClient.invalidateQueries({ queryKey: tradeKeys.lists() })
      queryClient.invalidateQueries({ queryKey: tradeKeys.all })

      // Also invalidate dashboard metrics
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
    },
  })
}

// Update trade mutation
export function useUpdateTrade() {
  const queryClient = useQueryClient()
  const { updateTrade } = useTradeStore()

  return useMutation({
    mutationFn: ({ id, trade }: { id: number; trade: Partial<Trade> }) =>
      apiClient.updateTrade(id, trade),
    onSuccess: (updatedTrade, { id }) => {
      // Update the store
      updateTrade(id.toString(), updatedTrade)

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: tradeKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: tradeKeys.lists() })

      // Also invalidate dashboard metrics
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
    },
  })
}

// Delete trade mutation
export function useDeleteTrade() {
  const queryClient = useQueryClient()
  const { deleteTrade } = useTradeStore()

  return useMutation({
    mutationFn: (id: number) => apiClient.deleteTrade(id),
    onSuccess: (_, id) => {
      // Update the store
      deleteTrade(id.toString())

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: tradeKeys.lists() })
      queryClient.invalidateQueries({ queryKey: tradeKeys.all })

      // Also invalidate dashboard metrics
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
    },
  })
}
