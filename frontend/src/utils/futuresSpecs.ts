export interface FuturesContractSpec {
  symbol: string
  name: string
  exchange: string
  tickSize: number
  tickValue: number
  contractSize: number
  pointValue: number
  currency: string
  category: 'equity_index' | 'commodity' | 'currency' | 'interest_rate' | 'energy' | 'metals' | 'agriculture'
}

export const FUTURES_CONTRACT_SPECS: Record<string, FuturesContractSpec> = {
  // Equity Index Futures
  'ES': {
    symbol: 'ES',
    name: 'E-mini S&P 500',
    exchange: 'CME',
    tickSize: 0.25,
    tickValue: 12.50,
    contractSize: 50,
    pointValue: 50.00,
    currency: 'USD',
    category: 'equity_index'
  },
  'MES': {
    symbol: 'MES',
    name: 'Micro E-mini S&P 500',
    exchange: 'CME',
    tickSize: 0.25,
    tickValue: 1.25,
    contractSize: 5,
    pointValue: 5.00,
    currency: 'USD',
    category: 'equity_index'
  },
  'NQ': {
    symbol: 'NQ',
    name: 'E-mini NASDAQ-100',
    exchange: 'CME',
    tickSize: 0.25,
    tickValue: 5.00,
    contractSize: 20,
    pointValue: 20.00,
    currency: 'USD',
    category: 'equity_index'
  },
  'MNQ': {
    symbol: 'MNQ',
    name: 'Micro E-mini NASDAQ-100',
    exchange: 'CME',
    tickSize: 0.25,
    tickValue: 0.50,
    contractSize: 2,
    pointValue: 2.00,
    currency: 'USD',
    category: 'equity_index'
  },
  'YM': {
    symbol: 'YM',
    name: 'E-mini Dow Jones Industrial Average',
    exchange: 'CME',
    tickSize: 1.00,
    tickValue: 5.00,
    contractSize: 5,
    pointValue: 5.00,
    currency: 'USD',
    category: 'equity_index'
  },
  'MYM': {
    symbol: 'MYM',
    name: 'Micro E-mini Dow Jones Industrial Average',
    exchange: 'CME',
    tickSize: 1.00,
    tickValue: 0.50,
    contractSize: 0.5,
    pointValue: 0.50,
    currency: 'USD',
    category: 'equity_index'
  },
  'RTY': {
    symbol: 'RTY',
    name: 'E-mini Russell 2000',
    exchange: 'CME',
    tickSize: 0.10,
    tickValue: 5.00,
    contractSize: 50,
    pointValue: 50.00,
    currency: 'USD',
    category: 'equity_index'
  },
  'M2K': {
    symbol: 'M2K',
    name: 'Micro E-mini Russell 2000',
    exchange: 'CME',
    tickSize: 0.10,
    tickValue: 0.50,
    contractSize: 5,
    pointValue: 5.00,
    currency: 'USD',
    category: 'equity_index'
  },

  // Metals Futures
  'GC': {
    symbol: 'GC',
    name: 'Gold',
    exchange: 'COMEX',
    tickSize: 0.10,
    tickValue: 10.00,
    contractSize: 100,
    pointValue: 100.00,
    currency: 'USD',
    category: 'metals'
  },
  'MGC': {
    symbol: 'MGC',
    name: 'Micro Gold',
    exchange: 'COMEX',
    tickSize: 0.10,
    tickValue: 1.00,
    contractSize: 10,
    pointValue: 10.00,
    currency: 'USD',
    category: 'metals'
  },
  'SI': {
    symbol: 'SI',
    name: 'Silver',
    exchange: 'COMEX',
    tickSize: 0.005,
    tickValue: 25.00,
    contractSize: 5000,
    pointValue: 5000.00,
    currency: 'USD',
    category: 'metals'
  },
  'SIL': {
    symbol: 'SIL',
    name: 'Micro Silver',
    exchange: 'COMEX',
    tickSize: 0.005,
    tickValue: 2.50,
    contractSize: 500,
    pointValue: 500.00,
    currency: 'USD',
    category: 'metals'
  },
  'PL': {
    symbol: 'PL',
    name: 'Platinum',
    exchange: 'NYMEX',
    tickSize: 0.10,
    tickValue: 5.00,
    contractSize: 50,
    pointValue: 50.00,
    currency: 'USD',
    category: 'metals'
  },
  'PA': {
    symbol: 'PA',
    name: 'Palladium',
    exchange: 'NYMEX',
    tickSize: 0.05,
    tickValue: 5.00,
    contractSize: 100,
    pointValue: 100.00,
    currency: 'USD',
    category: 'metals'
  },
  'HG': {
    symbol: 'HG',
    name: 'Copper',
    exchange: 'COMEX',
    tickSize: 0.0005,
    tickValue: 12.50,
    contractSize: 25000,
    pointValue: 25000.00,
    currency: 'USD',
    category: 'metals'
  },

  // Energy Futures
  'CL': {
    symbol: 'CL',
    name: 'Crude Oil',
    exchange: 'NYMEX',
    tickSize: 0.01,
    tickValue: 10.00,
    contractSize: 1000,
    pointValue: 1000.00,
    currency: 'USD',
    category: 'energy'
  },
  'MCL': {
    symbol: 'MCL',
    name: 'Micro Crude Oil',
    exchange: 'NYMEX',
    tickSize: 0.01,
    tickValue: 1.00,
    contractSize: 100,
    pointValue: 100.00,
    currency: 'USD',
    category: 'energy'
  },
  'NG': {
    symbol: 'NG',
    name: 'Natural Gas',
    exchange: 'NYMEX',
    tickSize: 0.001,
    tickValue: 10.00,
    contractSize: 10000,
    pointValue: 10000.00,
    currency: 'USD',
    category: 'energy'
  },
  'MNG': {
    symbol: 'MNG',
    name: 'Micro Natural Gas',
    exchange: 'NYMEX',
    tickSize: 0.001,
    tickValue: 1.00,
    contractSize: 1000,
    pointValue: 1000.00,
    currency: 'USD',
    category: 'energy'
  },
  'RB': {
    symbol: 'RB',
    name: 'RBOB Gasoline',
    exchange: 'NYMEX',
    tickSize: 0.0001,
    tickValue: 4.20,
    contractSize: 42000,
    pointValue: 42000.00,
    currency: 'USD',
    category: 'energy'
  },
  'HO': {
    symbol: 'HO',
    name: 'Heating Oil',
    exchange: 'NYMEX',
    tickSize: 0.0001,
    tickValue: 4.20,
    contractSize: 42000,
    pointValue: 42000.00,
    currency: 'USD',
    category: 'energy'
  },

  // Interest Rate Futures
  'ZB': {
    symbol: 'ZB',
    name: '30-Year U.S. Treasury Bond',
    exchange: 'CBOT',
    tickSize: 0.03125,
    tickValue: 31.25,
    contractSize: 1000,
    pointValue: 1000.00,
    currency: 'USD',
    category: 'interest_rate'
  },
  'ZN': {
    symbol: 'ZN',
    name: '10-Year U.S. Treasury Note',
    exchange: 'CBOT',
    tickSize: 0.015625,
    tickValue: 15.625,
    contractSize: 1000,
    pointValue: 1000.00,
    currency: 'USD',
    category: 'interest_rate'
  },
  'ZF': {
    symbol: 'ZF',
    name: '5-Year U.S. Treasury Note',
    exchange: 'CBOT',
    tickSize: 0.0078125,
    tickValue: 7.8125,
    contractSize: 1000,
    pointValue: 1000.00,
    currency: 'USD',
    category: 'interest_rate'
  },
  'ZT': {
    symbol: 'ZT',
    name: '2-Year U.S. Treasury Note',
    exchange: 'CBOT',
    tickSize: 0.00390625,
    tickValue: 7.8125,
    contractSize: 2000,
    pointValue: 2000.00,
    currency: 'USD',
    category: 'interest_rate'
  },

  // Currency Futures
  '6E': {
    symbol: '6E',
    name: 'Euro FX',
    exchange: 'CME',
    tickSize: 0.00005,
    tickValue: 6.25,
    contractSize: 125000,
    pointValue: 125000.00,
    currency: 'USD',
    category: 'currency'
  },
  '6J': {
    symbol: '6J',
    name: 'Japanese Yen',
    exchange: 'CME',
    tickSize: 0.0000005,
    tickValue: 6.25,
    contractSize: 12500000,
    pointValue: 12500000.00,
    currency: 'USD',
    category: 'currency'
  },
  '6B': {
    symbol: '6B',
    name: 'British Pound',
    exchange: 'CME',
    tickSize: 0.0001,
    tickValue: 6.25,
    contractSize: 62500,
    pointValue: 62500.00,
    currency: 'USD',
    category: 'currency'
  },
  '6A': {
    symbol: '6A',
    name: 'Australian Dollar',
    exchange: 'CME',
    tickSize: 0.0001,
    tickValue: 10.00,
    contractSize: 100000,
    pointValue: 100000.00,
    currency: 'USD',
    category: 'currency'
  },
  '6C': {
    symbol: '6C',
    name: 'Canadian Dollar',
    exchange: 'CME',
    tickSize: 0.00005,
    tickValue: 5.00,
    contractSize: 100000,
    pointValue: 100000.00,
    currency: 'USD',
    category: 'currency'
  },
  '6S': {
    symbol: '6S',
    name: 'Swiss Franc',
    exchange: 'CME',
    tickSize: 0.0001,
    tickValue: 12.50,
    contractSize: 125000,
    pointValue: 125000.00,
    currency: 'USD',
    category: 'currency'
  },

  // Agriculture Futures
  'ZC': {
    symbol: 'ZC',
    name: 'Corn',
    exchange: 'CBOT',
    tickSize: 0.0025,
    tickValue: 12.50,
    contractSize: 5000,
    pointValue: 5000.00,
    currency: 'USD',
    category: 'agriculture'
  },
  'ZS': {
    symbol: 'ZS',
    name: 'Soybeans',
    exchange: 'CBOT',
    tickSize: 0.0025,
    tickValue: 12.50,
    contractSize: 5000,
    pointValue: 5000.00,
    currency: 'USD',
    category: 'agriculture'
  },
  'ZW': {
    symbol: 'ZW',
    name: 'Wheat',
    exchange: 'CBOT',
    tickSize: 0.0025,
    tickValue: 12.50,
    contractSize: 5000,
    pointValue: 5000.00,
    currency: 'USD',
    category: 'agriculture'
  },
  'KC': {
    symbol: 'KC',
    name: 'Coffee',
    exchange: 'ICE',
    tickSize: 0.05,
    tickValue: 18.75,
    contractSize: 37500,
    pointValue: 37500.00,
    currency: 'USD',
    category: 'agriculture'
  },
  'SB': {
    symbol: 'SB',
    name: 'Sugar',
    exchange: 'ICE',
    tickSize: 0.01,
    tickValue: 11.20,
    contractSize: 112000,
    pointValue: 112000.00,
    currency: 'USD',
    category: 'agriculture'
  },
  'CT': {
    symbol: 'CT',
    name: 'Cotton',
    exchange: 'ICE',
    tickSize: 0.01,
    tickValue: 5.00,
    contractSize: 50000,
    pointValue: 50000.00,
    currency: 'USD',
    category: 'agriculture'
  },
  'CC': {
    symbol: 'CC',
    name: 'Cocoa',
    exchange: 'ICE',
    tickSize: 1.00,
    tickValue: 10.00,
    contractSize: 10,
    pointValue: 10.00,
    currency: 'USD',
    category: 'agriculture'
  },
  'OJ': {
    symbol: 'OJ',
    name: 'Orange Juice',
    exchange: 'ICE',
    tickSize: 0.05,
    tickValue: 7.50,
    contractSize: 15000,
    pointValue: 15000.00,
    currency: 'USD',
    category: 'agriculture'
  }
}

export function getContractSpec(symbol: string): FuturesContractSpec | null {
  // Try exact match first
  if (FUTURES_CONTRACT_SPECS[symbol]) {
    return FUTURES_CONTRACT_SPECS[symbol]
  }

  // Try to extract base symbol from contract codes (e.g., ESZ5 -> ES)
  const baseSymbol = symbol.replace(/[0-9]/g, '').toUpperCase()
  if (FUTURES_CONTRACT_SPECS[baseSymbol]) {
    return FUTURES_CONTRACT_SPECS[baseSymbol]
  }

  return null
}

export function calculatePnl(
  entryPrice: number,
  exitPrice: number,
  quantity: number,
  side: 'long' | 'short',
  symbol: string
): { grossPnl: number; netPnl: number; tickMovement: number } {
  const spec = getContractSpec(symbol)
  
  if (!spec) {
    // Fallback calculation if contract spec not found
    const priceDiff = Math.abs(exitPrice - entryPrice)
    const grossPnl = side === 'long' 
      ? (exitPrice - entryPrice) * quantity * 50 // Default $50 per point
      : (entryPrice - exitPrice) * quantity * 50
    
    return {
      grossPnl,
      netPnl: grossPnl,
      tickMovement: priceDiff
    }
  }

  // Calculate tick movement
  const priceDiff = Math.abs(exitPrice - entryPrice)
  const tickMovement = priceDiff / spec.tickSize

  // Calculate gross P&L using tick values (correct for futures)
  let grossPnl: number
  if (side === 'long') {
    grossPnl = (exitPrice - entryPrice) / spec.tickSize * spec.tickValue * quantity
  } else {
    grossPnl = (entryPrice - exitPrice) / spec.tickSize * spec.tickValue * quantity
  }

  // Calculate net P&L (assuming standard commission and fees)
  const commission = quantity * 4.50 // Standard commission per contract
  const fees = quantity * 2.25 // Standard fees per contract
  const netPnl = grossPnl - commission - fees

  return {
    grossPnl,
    netPnl,
    tickMovement
  }
}

export function getContractSpecsByCategory(category: FuturesContractSpec['category']): FuturesContractSpec[] {
  return Object.values(FUTURES_CONTRACT_SPECS).filter(spec => spec.category === category)
}

export function getAllContractSpecs(): FuturesContractSpec[] {
  return Object.values(FUTURES_CONTRACT_SPECS)
}

export function searchContractSpecs(query: string): FuturesContractSpec[] {
  const lowerQuery = query.toLowerCase()
  return Object.values(FUTURES_CONTRACT_SPECS).filter(spec => 
    spec.symbol.toLowerCase().includes(lowerQuery) ||
    spec.name.toLowerCase().includes(lowerQuery) ||
    spec.exchange.toLowerCase().includes(lowerQuery)
  )
}
