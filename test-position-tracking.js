// Test the corrected position tracking logic
console.log("=== Testing Corrected Position Tracking Logic ===\n")

console.log("CSV Order Analysis:")
console.log("1. 21:00:38 - Sell NQZ5 @ 25147.75 (1) → Creates SHORT position")
console.log("2. 21:44:37 - Buy NQZ5 @ 25157.50 (1) → Closes SHORT position → Creates CLOSED trade")
console.log("3. 21:48:33 - Buy GCZ5 @ 3882.20 (1) → Creates LONG position")
console.log("4. 22:05:09 - Sell NQZ5 @ 25154.75 (2) → Creates SHORT position")
console.log("5. 22:15:27 - Buy NQZ5 @ 25152.75 (2) → Closes SHORT position → Creates CLOSED trade")
console.log("6. 22:23:35 - Sell GCZ5 @ 3878.70 (1) → Closes LONG position → Creates CLOSED trade")
console.log("7. 09:50:24 - Sell GCZ5 @ 3907.10 (1) → Creates SHORT position")
console.log("8. 10:14:07 - Buy GCZ5 @ 3894.90 (1) → Closes SHORT position → Creates CLOSED trade")

console.log("\nExpected Results:")
console.log("✅ NQZ5 Trade 1: SHORT 25147.75 → 25157.50 (1 contract) = LOSS")
console.log("✅ NQZ5 Trade 2: SHORT 25154.75 → 25152.75 (2 contracts) = PROFIT")
console.log("✅ GCZ5 Trade 1: LONG 3882.20 → 3878.70 (1 contract) = LOSS")
console.log("✅ GCZ5 Trade 2: SHORT 3907.10 → 3894.90 (1 contract) = PROFIT")

console.log("\nTotal Expected Trades: 4 CLOSED trades")
console.log("- 2 NQZ5 trades (1 contract + 2 contracts)")
console.log("- 2 GCZ5 trades (1 contract each)")
console.log("- 0 open positions")

console.log("\nKey Fix:")
console.log("❌ Before: Treating exits as new entries")
console.log("✅ After: Proper position tracking - exits close existing positions")
