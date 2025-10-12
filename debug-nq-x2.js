// Debug NQ x2 contract issue
console.log("=== DEBUGGING NQ x2 CONTRACT ISSUE ===\n")

console.log("CSV Data Analysis:")
console.log("Line 8: Sell NQZ5 @ 25154.75 (2 contracts) - 22:05:09")
console.log("Line 9: Buy NQZ5 @ 25152.75 (2 contracts) - 22:15:27")

console.log("\nExpected Result:")
console.log("1 trade: SHORT 25154.75 → 25152.75 (2 contracts)")
console.log("P&L: (25154.75 - 25152.75) / 0.25 * 5.00 * 2 = $80")

console.log("\nManual Calculation:")
const entryPrice = 25154.75
const exitPrice = 25152.75
const quantity = 2
const tickSize = 0.25
const tickValue = 5.00

const priceDiff = entryPrice - exitPrice // SHORT trade
const ticks = priceDiff / tickSize
const grossPnl = ticks * tickValue * quantity

console.log(`Price diff: ${priceDiff} points`)
console.log(`Ticks: ${ticks}`)
console.log(`Gross P&L: ${ticks} × $${tickValue} × ${quantity} = $${grossPnl}`)

console.log("\nPotential Issues:")
console.log("1. Position tracking creating 2 separate trades instead of 1")
console.log("2. P&L calculation being applied twice")
console.log("3. Quantity not being preserved correctly")

console.log("\nTradezella shows: $80 for this trade")
console.log("Our calculation should also be: $80")
console.log("If it's showing $160, then we're doubling the quantity somewhere.")
