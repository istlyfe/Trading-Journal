// Test specific NQ x2 calculation
console.log("=== TESTING NQ x2 CALCULATION ===\n")

// Simulate the calculatePnl function
function testCalculatePnl(entryPrice, exitPrice, quantity, side, symbol) {
  const specs = {
    'NQ': { tickSize: 0.25, tickValue: 5.00 }
  }
  
  const spec = specs[symbol]
  if (!spec) return { grossPnl: 0, netPnl: 0 }
  
  console.log(`Input: ${side} ${quantity} contracts, ${entryPrice} → ${exitPrice}`)
  console.log(`Tick size: ${spec.tickSize}, Tick value: $${spec.tickValue}`)
  
  let grossPnl
  if (side === 'long') {
    grossPnl = (exitPrice - entryPrice) / spec.tickSize * spec.tickValue * quantity
    console.log(`Long calculation: (${exitPrice} - ${entryPrice}) / ${spec.tickSize} * ${spec.tickValue} * ${quantity}`)
  } else {
    grossPnl = (entryPrice - exitPrice) / spec.tickSize * spec.tickValue * quantity
    console.log(`Short calculation: (${entryPrice} - ${exitPrice}) / ${spec.tickSize} * ${spec.tickValue} * ${quantity}`)
  }
  
  const commission = quantity * 4.50
  const fees = quantity * 2.25
  const netPnl = grossPnl - commission - fees
  
  console.log(`Gross P&L: $${grossPnl}`)
  console.log(`Commission: $${commission}`)
  console.log(`Fees: $${fees}`)
  console.log(`Net P&L: $${netPnl}`)
  console.log("---")
  
  return { grossPnl, netPnl }
}

// Test the NQ x2 trade
console.log("Testing NQ trade: SHORT 25154.75 → 25152.75 (2 contracts)")
const result = testCalculatePnl(25154.75, 25152.75, 2, 'short', 'NQ')

console.log(`\nResult: $${result.grossPnl} gross, $${result.netPnl} net`)
console.log(`Expected: $80 gross, $66.5 net`)

if (result.grossPnl === 80) {
  console.log("✅ Calculation is CORRECT!")
} else {
  console.log(`❌ Calculation is WRONG! Expected $80, got $${result.grossPnl}`)
  console.log("This suggests the issue is elsewhere in the code.")
}
