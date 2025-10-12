// Test the corrected FIFO matching logic with sample CSV data
import { parseTradovateCSV, convertTradovateOrdersToTrades } from './frontend/src/utils/tradovateImport.js'

const sampleCSV = `orderId,Account,Order ID,B/S,Contract,Product,Product Description,avgPrice,filledQty,Fill Time,lastCommandId,Status,_priceFormat,_priceFormatType,_tickSize,spreadDefinitionId,Version ID,Timestamp,Date,Quantity,Text,Type,Limit Price,Stop Price,decimalLimit,decimalStop,Filled Qty,Avg Fill Price,decimalFillAvg
295754130004,FTPROPLUS612950374869,295754130004, Sell,NQZ5,NQ,E-Mini NASDAQ 100,25147.75,1,10/02/2025 21:00:38,295754130004, Filled,-2,0,0.25,,295754130004,10/02/2025 21:00:38,10/2/25,1,Tradingview, Limit,25146.75,,25146.75,,1,25147.75,25147.75
295754130005,FTPROPLUS612950374869,295754130005, Buy,NQZ5,NQ,E-Mini NASDAQ 100,25157.5,1,10/02/2025 21:44:37,295754130019, Filled,-2,0,0.25,,295754130019,10/02/2025 21:00:38,10/2/25,1,Tradingview, Stop,,25157.50,,25157.5,1,25157.50,25157.5
295754130037,FTPROPLUS612950374869,295754130037, Buy,GCZ5,GC,Gold,3882.2000000000003,1,10/02/2025 21:48:33,295754130037, Filled,-1,0,0.1,,295754130037,10/02/2025 21:48:33,10/2/25,1,Tradingview, Market,,,,,1,3882.2,3882.2000000000003
295754130075,FTPROPLUS612950374869,295754130075, Sell,NQZ5,NQ,E-Mini NASDAQ 100,25154.75,2,10/02/2025 22:05:09,295754130075, Filled,-2,0,0.25,,295754130075,10/02/2025 22:05:09,10/2/25,2,Tradingview, Market,,,,,2,25154.75,25154.75
295754130076,FTPROPLUS612950374869,295754130076, Buy,NQZ5,NQ,E-Mini NASDAQ 100,25152.75,2,10/02/2025 22:15:27,295754130104, Filled,-2,0,0.25,,295754130104,10/02/2025 22:13:23,10/2/25,2,Tradingview, Stop,,25152.75,,25152.75,2,25152.75,25152.75
295754130125,FTPROPLUS612950374869,295754130125, Sell,GCZ5,GC,Gold,3878.7000000000003,1,10/02/2025 22:23:35,295754130125, Filled,-1,0,0.1,,295754130125,10/02/2025 22:23:35,10/2/25,1,Exit, Market,,,,,1,3878.7,3878.7000000000003
295754130136,FTPROPLUS612950374869,295754130136, Sell,GCZ5,GC,Gold,3907.1000000000004,1,10/03/2025 09:50:24,295754130136, Filled,-1,0,0.1,,295754130136,10/03/2025 09:50:24,10/3/25,1,Tradingview, Market,,,,,1,3907.1,3907.1000000000004
295754130138,FTPROPLUS612950374869,295754130138, Buy,GCZ5,GC,Gold,3894.9,1,10/03/2025 10:14:07,295754130161, Filled,-1,0,0.1,,295754130161,10/03/2025 09:51:12,10/3/25,1,Tradingview, Limit,3894.9,,3894.9,,1,3894.9,3894.9`

console.log("=== Testing Corrected FIFO Matching Logic ===\n")

try {
  // Parse the CSV
  const orders = parseTradovateCSV(sampleCSV)
  console.log(`Parsed ${orders.length} orders from CSV`)
  
  // Convert to trades using corrected logic
  const trades = convertTradovateOrdersToTrades(orders, 'test-account')
  console.log(`\nGenerated ${trades.length} trades:\n`)
  
  trades.forEach((trade, index) => {
    console.log(`Trade ${index + 1}:`)
    console.log(`  Symbol: ${trade.symbol}`)
    console.log(`  Side: ${trade.side.toUpperCase()}`)
    console.log(`  Quantity: ${trade.quantity}`)
    console.log(`  Entry: $${trade.entryPrice} at ${trade.entryTime}`)
    console.log(`  Exit: ${trade.exitPrice ? `$${trade.exitPrice} at ${trade.exitTime}` : 'OPEN'}`)
    console.log(`  Status: ${trade.status}`)
    console.log(`  Gross P&L: $${trade.grossPnl.toFixed(2)}`)
    console.log(`  Net P&L: $${trade.netPnl.toFixed(2)}`)
    console.log(`  Commission: $${trade.commission.toFixed(2)}`)
    console.log(`  Fees: $${trade.fees.toFixed(2)}`)
    console.log("---")
  })
  
  // Expected results based on FIFO matching:
  console.log("\n=== Expected Results ===")
  console.log("NQZ5 Trades:")
  console.log("1. LONG: Buy 25157.50 → Sell 25147.75 (1 contract) = -$97.50 gross")
  console.log("2. SHORT: Sell 25154.75 → Buy 25152.75 (2 contracts) = +$80.00 gross")
  console.log("3. LONG: Buy 25152.75 (1 contract) = OPEN")
  console.log("\nGCZ5 Trades:")
  console.log("1. LONG: Buy 3882.20 → Sell 3878.70 (1 contract) = -$35.00 gross")
  console.log("2. LONG: Buy 3894.90 (1 contract) = OPEN")
  console.log("3. SHORT: Sell 3907.10 (1 contract) = OPEN")
  
} catch (error) {
  console.error("Error:", error.message)
}
