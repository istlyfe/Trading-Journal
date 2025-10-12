import { getTickValue, getContractInfo } from './tickValues';

export interface TradovateOrder {
  orderId: string;
  account: string;
  contract: string;
  side: 'Buy' | 'Sell';
  filledQty: number;
  avgFillPrice: number;
  fillTime: Date;
  status: string;
}

export interface TradovateTrade {
  date: string;
  symbol: string;
  direction: 'Long' | 'Short';
  entryPrice: number;
  exitPrice: number;
  contracts: number;
  tickValue: number;
  pnl: number;
  commission: number;
  netPnl: number;
  status: 'Closed';
  entryTime: string;
  exitTime: string;
  orderId: string;
  accountNumber: string;
  accountId?: number;
  importedFrom: 'Tradovate';
  screenshots?: string[];
  tradeReview?: string;
}

interface EntryOrder {
  orderId: string;
  price: number;
  quantity: number;
  time: Date;
}

export function parseTradovateCsv(csvData: string): TradovateTrade[] {
  const lines = csvData.split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  
  // Find required column indices
  const requiredColumns = ['B/S', 'Contract', 'Avg Fill Price', 'Filled Qty', 'Fill Time', 'Status', 'Account'];
  const columnIndices: Record<string, number> = {};
  
  for (const col of requiredColumns) {
    const index = headers.findIndex(h => h === col);
    if (index === -1) {
      throw new Error(`Missing required column: ${col}`);
    }
    columnIndices[col] = index;
  }
  
  // Parse orders
  const orders: TradovateOrder[] = [];
  
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    const values = line.split(',').map(v => v.trim());
    
    // Filter only filled orders
    if (values[columnIndices['Status']] !== 'Filled') continue;
    
    const order: TradovateOrder = {
      orderId: values[columnIndices['orderId']] || `order_${i}`,
      account: values[columnIndices['Account']],
      contract: values[columnIndices['Contract']],
      side: values[columnIndices['B/S']] as 'Buy' | 'Sell',
      filledQty: parseInt(values[columnIndices['Filled Qty']]),
      avgFillPrice: parseFloat(values[columnIndices['Avg Fill Price']]),
      fillTime: new Date(values[columnIndices['Fill Time']]),
      status: values[columnIndices['Status']]
    };
    
    orders.push(order);
  }
  
  return convertOrdersToTrades(orders);
}

function convertOrdersToTrades(orders: TradovateOrder[]): TradovateTrade[] {
  const trades: TradovateTrade[] = [];
  const processedOrders = new Set<string>();
  
  // Group by contract and account
  const groups = new Map<string, TradovateOrder[]>();
  
  for (const order of orders) {
    const key = `${order.contract}_${order.account}`;
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)!.push(order);
  }
  
  // Process each group
  for (const [key, groupOrders] of groups) {
    // Sort by fill time
    groupOrders.sort((a, b) => a.fillTime.getTime() - b.fillTime.getTime());
    
    let position = 0;
    const entryOrders: EntryOrder[] = [];
    
    for (const order of groupOrders) {
      if (processedOrders.has(order.orderId)) {
        continue;
      }
      
      const { side, filledQty, avgFillPrice, fillTime, contract, account } = order;
      
      if (side === 'Buy') {
        if (position < 0) {
          // Closing short position
          let remainingQty = filledQty;
          
          while (remainingQty > 0 && entryOrders.length > 0) {
            const entry = entryOrders.shift()!;
            const tradeQty = Math.min(remainingQty, entry.quantity);
            
            const baseSymbol = extractBaseSymbol(contract);
            const tickValue = getProductTickValue(contract);
            
            const trade = createTrade(
              baseSymbol,
              'Short',
              entry.price,
              avgFillPrice,
              tradeQty,
              tickValue,
              entry.time,
              fillTime,
              account,
              entry.orderId,
              order.orderId
            );
            
            trades.push(trade);
            
            entry.quantity -= tradeQty;
            if (entry.quantity > 0) {
              entryOrders.unshift(entry);
            }
            
            remainingQty -= tradeQty;
            position += tradeQty;
          }
          
          processedOrders.add(order.orderId);
        } else {
          // Opening long position
          entryOrders.push({
            orderId: order.orderId,
            price: avgFillPrice,
            quantity: filledQty,
            time: fillTime
          });
          position += filledQty;
        }
      } else if (side === 'Sell') {
        if (position > 0) {
          // Closing long position
          let remainingQty = filledQty;
          
          while (remainingQty > 0 && entryOrders.length > 0) {
            const entry = entryOrders.shift()!;
            const tradeQty = Math.min(remainingQty, entry.quantity);
            
            const baseSymbol = extractBaseSymbol(contract);
            const tickValue = getProductTickValue(contract);
            
            const trade = createTrade(
              baseSymbol,
              'Long',
              entry.price,
              avgFillPrice,
              tradeQty,
              tickValue,
              entry.time,
              fillTime,
              account,
              entry.orderId,
              order.orderId
            );
            
            trades.push(trade);
            
            entry.quantity -= tradeQty;
            if (entry.quantity > 0) {
              entryOrders.unshift(entry);
            }
            
            remainingQty -= tradeQty;
            position -= tradeQty;
          }
          
          processedOrders.add(order.orderId);
        } else {
          // Opening short position
          entryOrders.push({
            orderId: order.orderId,
            price: avgFillPrice,
            quantity: filledQty,
            time: fillTime
          });
          position -= filledQty;
        }
      }
    }
  }
  
  return trades;
}

function extractBaseSymbol(contract: string): string {
  let baseSymbol = contract;
  
  // Remove month/year codes (e.g., NQZ5 -> NQ)
  if (contract.length > 2 && /\d/.test(contract)) {
    baseSymbol = contract.replace(/\d/g, '');
  }
  
  // Remove month codes (Z, H, M, U, etc.)
  if (baseSymbol.length > 2 && /[ZHMUKN]/.test(baseSymbol.slice(-1))) {
    baseSymbol = baseSymbol.slice(0, -1);
  }
  
  return baseSymbol;
}

function getProductTickValue(product: string): number {
  const baseSymbol = extractBaseSymbol(product);
  
  // Try accurate lookup first
  const tickValue = getTickValue(baseSymbol);
  if (tickValue !== null) {
    return tickValue;
  }
  
  // Fallback to common values
  const fallbacks: Record<string, number> = {
    'NQ': 20.0,   // E-Mini NASDAQ
    'ES': 50.0,   // E-Mini S&P 500
    'GC': 100.0,  // Gold
    'CL': 10.0,   // Crude Oil
    'YM': 5.0,    // E-Mini Dow
    'RTY': 5.0,   // E-Mini Russell
    'NG': 10.0,   // Natural Gas
    'SI': 25.0,   // Silver
    'ZB': 31.25,  // 30-Year Bond
    'ZN': 15.625, // 10-Year Note
  };
  
  return fallbacks[baseSymbol] || 10.0;
}

function createTrade(
  symbol: string,
  direction: 'Long' | 'Short',
  entryPrice: number,
  exitPrice: number,
  contracts: number,
  tickValue: number,
  entryTime: Date,
  exitTime: Date,
  account: string,
  entryOrderId: string,
  exitOrderId: string
): TradovateTrade {
  // Calculate P&L
  const priceDiff = direction === 'Long' 
    ? exitPrice - entryPrice 
    : entryPrice - exitPrice;
  
  const pnl = Math.round(priceDiff * contracts * tickValue * 100) / 100;
  
  return {
    date: entryTime.toISOString().split('T')[0],
    symbol,
    direction,
    entryPrice,
    exitPrice,
    contracts,
    tickValue,
    pnl,
    commission: 0, // Update if you have commission data
    netPnl: pnl,
    status: 'Closed',
    entryTime: entryTime.toTimeString().split(' ')[0],
    exitTime: exitTime.toTimeString().split(' ')[0],
    orderId: `${entryOrderId}_${exitOrderId}`,
    accountNumber: account,
    accountId: undefined, // CSV imports are unlinked to accounts initially
    importedFrom: 'Tradovate',
    screenshots: undefined, // No screenshots for CSV imports
    tradeReview: undefined, // No reviews for CSV imports
  };
}

export function validateTradovateFormat(csvData: string): { isValid: boolean; message: string } {
  const requiredColumns = ['B/S', 'Contract', 'Avg Fill Price', 'Filled Qty', 'Fill Time', 'Status', 'Account'];
  
  try {
    const lines = csvData.split('\n');
    if (lines.length === 0) {
      return { isValid: false, message: 'Empty CSV file' };
    }
    
    const headers = lines[0].split(',').map(h => h.trim());
    const missing = requiredColumns.filter(col => !headers.includes(col));
    
    if (missing.length > 0) {
      return { isValid: false, message: `Missing Tradovate columns: ${missing.join(', ')}` };
    }
    
    return { isValid: true, message: 'Valid Tradovate CSV format' };
  } catch (error) {
    return { isValid: false, message: `Error reading Tradovate CSV: ${error}` };
  }
}
