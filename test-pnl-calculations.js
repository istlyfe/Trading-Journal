// Test script to verify P&L calculations with sample Tradovate data
import { calculatePnl, getContractSpec } from './futuresSpecs'

// Test cases based on your CSV data
const testCases = [
  {
    description: "NQ Long Trade - Buy 25157.50, Sell 25147.75",
    entryPrice: 25157.50,
    exitPrice: 25147.75,
    quantity: 1,
    side: 'long' as const,
    symbol: 'NQ'
  },
  {
    description: "NQ Short Trade - Sell 25154.75, Buy 25152.75", 
    entryPrice: 25154.75,
    exitPrice: 25152.75,
    quantity: 2,
    side: 'short' as const,
    symbol: 'NQ'
  },
  {
    description: "GC Long Trade - Buy 3882.20, Sell 3878.70",
    entryPrice: 3882.20,
    exitPrice: 3878.70,
    quantity: 1,
    side: 'long' as const,
    symbol: 'GC'
  },
  {
    description: "GC Long Trade - Buy 3894.90, Sell 3907.10",
    entryPrice: 3894.90,
    exitPrice: 3907.10,
    quantity: 1,
    side: 'long' as const,
    symbol: 'GC'
  }
]

console.log("=== Futures Contract P&L Calculation Test ===\n")

testCases.forEach((testCase, index) => {
  console.log(`Test ${index + 1}: ${testCase.description}`)
  
  const spec = getContractSpec(testCase.symbol)
  if (spec) {
    console.log(`Contract: ${spec.symbol} - ${spec.name}`)
    console.log(`Tick Size: ${spec.tickSize}, Tick Value: $${spec.tickValue}`)
    console.log(`Point Value: $${spec.pointValue}`)
  }
  
  const result = calculatePnl(
    testCase.entryPrice,
    testCase.exitPrice,
    testCase.quantity,
    testCase.side,
    testCase.symbol
  )
  
  console.log(`Price Movement: ${testCase.entryPrice} → ${testCase.exitPrice}`)
  console.log(`Tick Movement: ${result.tickMovement.toFixed(2)} ticks`)
  console.log(`Gross P&L: $${result.grossPnl.toFixed(2)}`)
  console.log(`Net P&L: $${result.netPnl.toFixed(2)}`)
  console.log("---")
})

console.log("\n=== Contract Specifications Available ===")
const contracts = ['ES', 'NQ', 'YM', 'RTY', 'GC', 'CL', 'NG', 'ZB', 'ZN']
contracts.forEach(symbol => {
  const spec = getContractSpec(symbol)
  if (spec) {
    console.log(`${spec.symbol}: ${spec.name} - Tick: ${spec.tickSize}, Value: $${spec.tickValue}`)
  }
})
