/**
 * Comprehensive futures contract tick values database.
 * Updated with accurate CME Group specifications.
 */

export interface ContractInfo {
  name: string;
  tickSize: number;
  tickValue: number;
  exchange: string;
  multiplier: number;
  currency: string;
}

// Complete tick values for all major futures contracts
export const TICK_VALUES: Record<string, ContractInfo> = {
  // === E-mini Index Futures ===
  'ES': {
    name: 'E-mini S&P 500',
    tickSize: 0.25,
    tickValue: 50.00,
    exchange: 'CME',
    multiplier: 50,
    currency: 'USD'
  },
  'NQ': {
    name: 'E-mini Nasdaq-100',
    tickSize: 0.25,
    tickValue: 20.00,
    exchange: 'CME',
    multiplier: 20,
    currency: 'USD'
  },
  'YM': {
    name: 'E-mini Dow ($5)',
    tickSize: 1.00,
    tickValue: 5.00,
    exchange: 'CBOT',
    multiplier: 5,
    currency: 'USD'
  },
  'RTY': {
    name: 'E-mini Russell 2000',
    tickSize: 0.10,
    tickValue: 5.00,
    exchange: 'CME',
    multiplier: 50,
    currency: 'USD'
  },
  
  // === Micro E-mini Futures ===
  'MES': {
    name: 'Micro E-mini S&P 500',
    tickSize: 0.25,
    tickValue: 1.25,
    exchange: 'CME',
    multiplier: 5,
    currency: 'USD'
  },
  'MNQ': {
    name: 'Micro E-mini Nasdaq-100',
    tickSize: 0.25,
    tickValue: 0.50,
    exchange: 'CME',
    multiplier: 2,
    currency: 'USD'
  },
  'MYM': {
    name: 'Micro E-mini Dow',
    tickSize: 1.00,
    tickValue: 0.50,
    exchange: 'CBOT',
    multiplier: 0.5,
    currency: 'USD'
  },
  'M2K': {
    name: 'Micro E-mini Russell 2000',
    tickSize: 0.10,
    tickValue: 0.50,
    exchange: 'CME',
    multiplier: 5,
    currency: 'USD'
  },
  
  // === Energy Futures ===
  'CL': {
    name: 'Crude Oil WTI',
    tickSize: 0.01,
    tickValue: 10.00,
    exchange: 'NYMEX',
    multiplier: 1000, // barrels
    currency: 'USD'
  },
  'NG': {
    name: 'Natural Gas',
    tickSize: 0.001,
    tickValue: 10.00,
    exchange: 'NYMEX',
    multiplier: 10000, // MMBtu
    currency: 'USD'
  },
  'RB': {
    name: 'RBOB Gasoline',
    tickSize: 0.0001,
    tickValue: 4.20,
    exchange: 'NYMEX',
    multiplier: 42000,
    currency: 'USD'
  },
  'HO': {
    name: 'Heating Oil',
    tickSize: 0.0001,
    tickValue: 4.20,
    exchange: 'NYMEX',
    multiplier: 42000,
    currency: 'USD'
  },
  
  // === Metals Futures ===
  'GC': {
    name: 'Gold',
    tickSize: 0.10,
    tickValue: 100.00,
    exchange: 'COMEX',
    multiplier: 100, // troy ounces
    currency: 'USD'
  },
  'SI': {
    name: 'Silver',
    tickSize: 0.005,
    tickValue: 25.00,
    exchange: 'COMEX',
    multiplier: 5000, // troy ounces
    currency: 'USD'
  },
  'HG': {
    name: 'Copper',
    tickSize: 0.0005,
    tickValue: 12.50,
    exchange: 'COMEX',
    multiplier: 25000, // pounds
    currency: 'USD'
  },
  'PL': {
    name: 'Platinum',
    tickSize: 0.10,
    tickValue: 5.00,
    exchange: 'NYMEX',
    multiplier: 50, // troy ounces
    currency: 'USD'
  },
  
  // === Micro Metals ===
  'MGC': {
    name: 'Micro Gold',
    tickSize: 0.10,
    tickValue: 1.00,
    exchange: 'COMEX',
    multiplier: 10,
    currency: 'USD'
  },
  'SIL': {
    name: 'Micro Silver',
    tickSize: 0.005,
    tickValue: 2.50,
    exchange: 'COMEX',
    multiplier: 500,
    currency: 'USD'
  },
  
  // === Agricultural Futures ===
  'ZC': {
    name: 'Corn',
    tickSize: 0.0025,
    tickValue: 12.50,
    exchange: 'CBOT',
    multiplier: 5000, // bushels
    currency: 'USD'
  },
  'ZW': {
    name: 'Wheat',
    tickSize: 0.0025,
    tickValue: 12.50,
    exchange: 'CBOT',
    multiplier: 5000, // bushels
    currency: 'USD'
  },
  'ZS': {
    name: 'Soybeans',
    tickSize: 0.0025,
    tickValue: 12.50,
    exchange: 'CBOT',
    multiplier: 5000, // bushels
    currency: 'USD'
  },
  'ZL': {
    name: 'Soybean Oil',
    tickSize: 0.01,
    tickValue: 6.00,
    exchange: 'CBOT',
    multiplier: 60000, // pounds
    currency: 'USD'
  },
  'ZM': {
    name: 'Soybean Meal',
    tickSize: 0.10,
    tickValue: 10.00,
    exchange: 'CBOT',
    multiplier: 100, // tons
    currency: 'USD'
  },
  
  // === Treasury Futures ===
  'ZB': {
    name: '30-Year T-Bond',
    tickSize: 0.03125, // 1/32
    tickValue: 31.25,
    exchange: 'CBOT',
    multiplier: 1000,
    currency: 'USD'
  },
  'ZN': {
    name: '10-Year T-Note',
    tickSize: 0.015625, // 1/2 of 1/32
    tickValue: 15.625,
    exchange: 'CBOT',
    multiplier: 1000,
    currency: 'USD'
  },
  'ZF': {
    name: '5-Year T-Note',
    tickSize: 0.0078125, // 1/4 of 1/32
    tickValue: 7.8125,
    exchange: 'CBOT',
    multiplier: 1000,
    currency: 'USD'
  },
  'ZT': {
    name: '2-Year T-Note',
    tickSize: 0.00390625, // 1/8 of 1/32
    tickValue: 3.90625,
    exchange: 'CBOT',
    multiplier: 1000,
    currency: 'USD'
  },
  
  // === Currency Futures ===
  '6E': {
    name: 'Euro FX',
    tickSize: 0.00005,
    tickValue: 6.25,
    exchange: 'CME',
    multiplier: 125000, // euros
    currency: 'USD'
  },
  '6J': {
    name: 'Japanese Yen',
    tickSize: 0.0000005,
    tickValue: 6.25,
    exchange: 'CME',
    multiplier: 12500000, // yen
    currency: 'USD'
  },
  '6B': {
    name: 'British Pound',
    tickSize: 0.0001,
    tickValue: 6.25,
    exchange: 'CME',
    multiplier: 62500, // pounds
    currency: 'USD'
  },
  '6A': {
    name: 'Australian Dollar',
    tickSize: 0.0001,
    tickValue: 10.00,
    exchange: 'CME',
    multiplier: 100000, // AUD
    currency: 'USD'
  },
  '6C': {
    name: 'Canadian Dollar',
    tickSize: 0.00005,
    tickValue: 5.00,
    exchange: 'CME',
    multiplier: 100000, // CAD
    currency: 'USD'
  },
  '6S': {
    name: 'Swiss Franc',
    tickSize: 0.0001,
    tickValue: 12.50,
    exchange: 'CME',
    multiplier: 125000, // CHF
    currency: 'USD'
  },
  
  // === Crypto Futures ===
  'BTC': {
    name: 'Bitcoin',
    tickSize: 5.00,
    tickValue: 25.00,
    exchange: 'CME',
    multiplier: 5,
    currency: 'USD'
  },
  'ETH': {
    name: 'Ether',
    tickSize: 0.05,
    tickValue: 2.50,
    exchange: 'CME',
    multiplier: 50,
    currency: 'USD'
  },
  'MBT': {
    name: 'Micro Bitcoin',
    tickSize: 5.00,
    tickValue: 0.50,
    exchange: 'CME',
    multiplier: 0.10,
    currency: 'USD'
  },
  
  // === Livestock Futures ===
  'LE': {
    name: 'Live Cattle',
    tickSize: 0.00025,
    tickValue: 10.00,
    exchange: 'CME',
    multiplier: 40000, // pounds
    currency: 'USD'
  },
  'HE': {
    name: 'Lean Hogs',
    tickSize: 0.00025,
    tickValue: 10.00,
    exchange: 'CME',
    multiplier: 40000, // pounds
    currency: 'USD'
  },
  
  // === Soft Commodities ===
  'KC': {
    name: 'Coffee',
    tickSize: 0.05,
    tickValue: 18.75,
    exchange: 'ICE',
    multiplier: 37500, // pounds
    currency: 'USD'
  },
  'SB': {
    name: 'Sugar #11',
    tickSize: 0.01,
    tickValue: 11.20,
    exchange: 'ICE',
    multiplier: 112000, // pounds
    currency: 'USD'
  },
  'CT': {
    name: 'Cotton',
    tickSize: 0.01,
    tickValue: 5.00,
    exchange: 'ICE',
    multiplier: 50000, // pounds
    currency: 'USD'
  },
  'CC': {
    name: 'Cocoa',
    tickSize: 1.00,
    tickValue: 10.00,
    exchange: 'ICE',
    multiplier: 10, // metric tons
    currency: 'USD'
  }
};

export function getTickValue(symbol: string): number | null {
  const contract = TICK_VALUES[symbol.toUpperCase()];
  return contract ? contract.tickValue : null;
}

export function getTickSize(symbol: string): number | null {
  const contract = TICK_VALUES[symbol.toUpperCase()];
  return contract ? contract.tickSize : null;
}

export function getContractInfo(symbol: string): ContractInfo | null {
  return TICK_VALUES[symbol.toUpperCase()] || null;
}

export function calculatePnlAccurate(
  symbol: string,
  direction: 'Long' | 'Short',
  entryPrice: number,
  exitPrice: number,
  contracts: number
): number | null {
  const contract = TICK_VALUES[symbol.toUpperCase()];
  if (!contract) {
    return null;
  }
  
  const { tickSize, tickValue } = contract;
  
  // Calculate price difference in ticks
  const priceDiff = direction === 'Long' 
    ? exitPrice - entryPrice 
    : entryPrice - exitPrice;
  
  // Calculate number of ticks
  const ticks = priceDiff / tickSize;
  
  // Calculate P&L
  const pnl = ticks * tickValue * contracts;
  
  return Math.round(pnl * 100) / 100;
}

export function getAllSymbols(): string[] {
  return Object.keys(TICK_VALUES).sort();
}

export function searchContracts(query: string): Array<{
  symbol: string;
  name: string;
  tickValue: number;
  exchange: string;
}> {
  const queryLower = query.toLowerCase();
  const results: Array<{
    symbol: string;
    name: string;
    tickValue: number;
    exchange: string;
  }> = [];
  
  for (const [symbol, info] of Object.entries(TICK_VALUES)) {
    if (queryLower.includes(symbol.toLowerCase()) || 
        info.name.toLowerCase().includes(queryLower)) {
      results.push({
        symbol,
        name: info.name,
        tickValue: info.tickValue,
        exchange: info.exchange
      });
    }
  }
  
  return results;
}
