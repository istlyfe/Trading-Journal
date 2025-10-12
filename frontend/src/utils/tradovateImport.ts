import { calculatePnl } from './futuresSpecs'

export interface TradovateOrder {
  orderId: string
  account: string
  orderID: string
  side: 'Buy' | 'Sell'
  contract: string
  product: string
  productDescription: string
  avgPrice: number
  filledQty: number
  fillTime: string
  lastCommandId: string
  status: 'Filled' | 'Canceled'
  priceFormat: number
  priceFormatType: number
  tickSize: number
  spreadDefinitionId?: string
  versionId: string
  timestamp: string
  date: string
  quantity: number
  text: string
  type: 'Limit' | 'Stop' | 'Market'
  limitPrice?: number
  stopPrice?: number
  decimalLimit?: number
  decimalStop?: number
  avgFillPrice: number
  decimalFillAvg: number
}

export interface ParsedTrade {
  symbol: string
  side: 'long' | 'short'
  quantity: number
  entryPrice: number
  exitPrice?: number
  entryTime: string
  exitTime?: string
  commission: number
  fees: number
  netPnl: number
  grossPnl: number
  status: 'open' | 'closed'
  notes: string
  strategy: string
  accountId: string
}

export function parseTradovateCSV(csvContent: string): TradovateOrder[] {
  const lines = csvContent.trim().split('\n')
  const headers = lines[0].split(',')
  
  const orders: TradovateOrder[] = []
  
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue
    
    const values = parseCSVLine(line)
    if (values.length !== headers.length) continue
    
    const order: TradovateOrder = {
      orderId: values[0] || '',
      account: values[1] || '',
      orderID: values[2] || '',
      side: values[3]?.trim() as 'Buy' | 'Sell' || 'Buy',
      contract: values[4] || '',
      product: values[5] || '',
      productDescription: values[6] || '',
      avgPrice: parseFloat(values[7]) || 0,
      filledQty: parseInt(values[8]) || 0,
      fillTime: values[9] || '',
      lastCommandId: values[10] || '',
      status: values[11]?.trim() as 'Filled' | 'Canceled' || 'Canceled',
      priceFormat: parseInt(values[12]) || 0,
      priceFormatType: parseInt(values[13]) || 0,
      tickSize: parseFloat(values[14]) || 0,
      spreadDefinitionId: values[15] || undefined,
      versionId: values[16] || '',
      timestamp: values[17] || '',
      date: values[18] || '',
      quantity: parseInt(values[19]) || 0,
      text: values[20] || '',
      type: values[21]?.trim() as 'Limit' | 'Stop' | 'Market' || 'Market',
      limitPrice: values[22] ? parseFloat(values[22]) : undefined,
      stopPrice: values[23] ? parseFloat(values[23]) : undefined,
      decimalLimit: values[24] ? parseFloat(values[24]) : undefined,
      decimalStop: values[25] ? parseFloat(values[25]) : undefined,
      avgFillPrice: parseFloat(values[27]) || 0,
      decimalFillAvg: parseFloat(values[28]) || 0
    }
    
    orders.push(order)
  }
  
  return orders
}

function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }
  
  result.push(current.trim())
  return result
}

export function convertTradovateOrdersToTrades(
  orders: TradovateOrder[],
  accountId: string,
  commissionPerContract: number = 4.50,
  feesPerContract: number = 2.25
): ParsedTrade[] {
  const trades: ParsedTrade[] = []
  const filledOrders = orders.filter(order => order.status === 'Filled' && order.filledQty > 0)
  
  // Group orders by contract only (not by side)
  const contractGroups = new Map<string, TradovateOrder[]>()
  
  filledOrders.forEach(order => {
    const contract = order.contract
    if (!contractGroups.has(contract)) {
      contractGroups.set(contract, [])
    }
    contractGroups.get(contract)!.push(order)
  })
  
  // Process each contract to create trades using position tracking
  contractGroups.forEach((orders, contract) => {
    const symbol = contract.replace(/\d+$/, '') // Remove year/month codes
    
    // Sort all orders by fill time (chronological order)
    orders.sort((a, b) => new Date(a.fillTime).getTime() - new Date(b.fillTime).getTime())
    
    // Track open positions
    const openPositions: Array<{
      order: TradovateOrder,
      remainingQty: number,
      side: 'long' | 'short'
    }> = []
    
    orders.forEach(order => {
      const orderQty = order.filledQty
      const isBuy = order.side === 'Buy'
      
      if (isBuy) {
        // Check if this closes any short positions
        let remainingQty = orderQty
        while (remainingQty > 0 && openPositions.length > 0) {
          const position = openPositions[0]
          if (position.side === 'short') {
            const closeQty = Math.min(remainingQty, position.remainingQty)
            
            // Create closed trade
            const trade = createTradeFromPosition(
              position.order,
              order,
              closeQty,
              symbol,
              accountId,
              commissionPerContract,
              feesPerContract
            )
            trades.push(trade)
            
            // Update quantities
            remainingQty -= closeQty
            position.remainingQty -= closeQty
            
            // Remove fully closed positions
            if (position.remainingQty === 0) {
              openPositions.shift()
            }
          } else {
            break // Can't close long positions with buy orders
          }
        }
        
        // If there's remaining quantity, add as long position
        if (remainingQty > 0) {
          openPositions.push({
            order,
            remainingQty,
            side: 'long'
          })
        }
      } else {
        // Check if this closes any long positions
        let remainingQty = orderQty
        while (remainingQty > 0 && openPositions.length > 0) {
          const position = openPositions[0]
          if (position.side === 'long') {
            const closeQty = Math.min(remainingQty, position.remainingQty)
            
            // Create closed trade
            const trade = createTradeFromPosition(
              position.order,
              order,
              closeQty,
              symbol,
              accountId,
              commissionPerContract,
              feesPerContract
            )
            trades.push(trade)
            
            // Update quantities
            remainingQty -= closeQty
            position.remainingQty -= closeQty
            
            // Remove fully closed positions
            if (position.remainingQty === 0) {
              openPositions.shift()
            }
          } else {
            break // Can't close short positions with sell orders
          }
        }
        
        // If there's remaining quantity, add as short position
        if (remainingQty > 0) {
          openPositions.push({
            order,
            remainingQty,
            side: 'short'
          })
        }
      }
    })
    
    // Create open trades for remaining positions
    openPositions.forEach(position => {
      const trade: ParsedTrade = {
        symbol,
        side: position.side,
        quantity: position.remainingQty,
        entryPrice: position.order.avgFillPrice,
        exitPrice: undefined,
        entryTime: position.order.fillTime,
        exitTime: undefined,
        commission: position.remainingQty * commissionPerContract,
        fees: position.remainingQty * feesPerContract,
        netPnl: 0,
        grossPnl: 0,
        status: 'open',
        notes: `Imported from Tradovate - Open position`,
        strategy: 'Tradovate Import',
        accountId
      }
      trades.push(trade)
    })
  })
  
  return trades
}

function createTradeFromPosition(
  entryOrder: TradovateOrder,
  exitOrder: TradovateOrder,
  quantity: number,
  symbol: string,
  accountId: string,
  commissionPerContract: number,
  feesPerContract: number
): ParsedTrade {
  const entryPrice = entryOrder.avgFillPrice
  const exitPrice = exitOrder.avgFillPrice
  const side = entryOrder.side === 'Buy' ? 'long' : 'short'
  
  // Calculate P&L using futures specifications
  const pnlResult = calculatePnl(
    entryPrice,
    exitPrice,
    quantity,
    side,
    symbol
  )
  
  const commission = quantity * commissionPerContract
  const fees = quantity * feesPerContract
  const netPnl = pnlResult.grossPnl - commission - fees
  
  return {
    symbol,
    side,
    quantity,
    entryPrice,
    exitPrice,
    entryTime: entryOrder.fillTime,
    exitTime: exitOrder.fillTime,
    commission,
    fees,
    netPnl,
    grossPnl: pnlResult.grossPnl,
    status: 'closed',
    notes: `Imported from Tradovate - ${quantity} contracts`,
    strategy: 'Tradovate Import',
    accountId
  }
}

export function validateTradovateCSV(csvContent: string): { isValid: boolean; errors: string[] } {
  const errors: string[] = []
  
  try {
    const lines = csvContent.trim().split('\n')
    
    if (lines.length < 2) {
      errors.push('CSV file must have at least a header row and one data row')
      return { isValid: false, errors }
    }
    
    const headers = lines[0].split(',')
    const expectedHeaders = [
      'orderId', 'Account', 'Order ID', 'B/S', 'Contract', 'Product', 'Product Description',
      'avgPrice', 'filledQty', 'Fill Time', 'lastCommandId', 'Status'
    ]
    
    // Check for required headers
    const missingHeaders = expectedHeaders.filter(header => 
      !headers.some(h => h.toLowerCase().includes(header.toLowerCase()))
    )
    
    if (missingHeaders.length > 0) {
      errors.push(`Missing required headers: ${missingHeaders.join(', ')}`)
    }
    
    // Validate data rows
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim()
      if (!line) continue
      
      const values = parseCSVLine(line)
      if (values.length !== headers.length) {
        errors.push(`Row ${i + 1}: Column count mismatch`)
        continue
      }
      
      // Check for required fields
      if (!values[0]) errors.push(`Row ${i + 1}: Missing order ID`)
      if (!values[4]) errors.push(`Row ${i + 1}: Missing contract`)
      if (!values[3] || !['Buy', 'Sell'].includes(values[3].trim())) {
        errors.push(`Row ${i + 1}: Invalid side (must be Buy or Sell)`)
      }
    }
    
  } catch (error) {
    errors.push(`Error parsing CSV: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}
