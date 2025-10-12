// Test the corrected simple pairing logic
console.log("=== Testing Corrected Simple Pairing Logic ===\n")

// Based on your CSV data, here's what should happen:
console.log("Expected Results:")
console.log("1. NQZ5: Sell 25147.75 (1) → Buy 25157.50 (1) = SHORT trade, 1 contract")
console.log("2. NQZ5: Sell 25154.75 (2) → Buy 25152.75 (2) = SHORT trade, 2 contracts") 
console.log("3. GCZ5: Buy 3882.20 (1) → Sell 3878.70 (1) = LONG trade, 1 contract")
console.log("4. GCZ5: Sell 3907.10 (1) = SHORT trade, 1 contract (OPEN)")
console.log("5. GCZ5: Buy 3894.90 (1) = LONG trade, 1 contract (OPEN)")

console.log("\nChronological Order:")
console.log("1. 21:00:38 - Sell NQZ5 @ 25147.75 (1 contract)")
console.log("2. 21:44:37 - Buy NQZ5 @ 25157.50 (1 contract) → Creates SHORT trade")
console.log("3. 21:48:33 - Buy GCZ5 @ 3882.20 (1 contract)")
console.log("4. 22:05:09 - Sell NQZ5 @ 25154.75 (2 contracts)")
console.log("5. 22:15:27 - Buy NQZ5 @ 25152.75 (2 contracts) → Creates SHORT trade")
console.log("6. 22:23:35 - Sell GCZ5 @ 3878.70 (1 contract) → Creates LONG trade")
console.log("7. 09:50:24 - Sell GCZ5 @ 3907.10 (1 contract) → Creates SHORT trade (OPEN)")
console.log("8. 10:14:07 - Buy GCZ5 @ 3894.90 (1 contract) → Creates LONG trade (OPEN)")

console.log("\nTotal Expected Trades: 6")
console.log("- 2 closed NQZ5 trades (1 contract + 2 contracts)")
console.log("- 1 closed GCZ5 trade (1 contract)")
console.log("- 2 open GCZ5 trades (1 SHORT + 1 LONG)")
