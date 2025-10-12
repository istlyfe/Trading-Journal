// Debug position tracking for NQ x2
console.log("=== DEBUGGING POSITION TRACKING FOR NQ x2 ===\n")

console.log("CSV Orders (chronological):")
console.log("1. 21:00:38 - Sell NQZ5 @ 25147.75 (1) → Creates SHORT position")
console.log("2. 21:44:37 - Buy NQZ5 @ 25157.50 (1) → Closes SHORT position → Creates CLOSED trade")
console.log("3. 22:05:09 - Sell NQZ5 @ 25154.75 (2) → Creates SHORT position")
console.log("4. 22:15:27 - Buy NQZ5 @ 25152.75 (2) → Closes SHORT position → Creates CLOSED trade")

console.log("\nExpected Position Tracking:")
console.log("After order 1: openPositions = [{order: sell@25147.75, qty: 1, side: 'short'}]")
console.log("After order 2: openPositions = [] (position closed)")
console.log("After order 3: openPositions = [{order: sell@25154.75, qty: 2, side: 'short'}]")
console.log("After order 4: openPositions = [] (position closed)")

console.log("\nExpected Result:")
console.log("2 closed trades:")
console.log("1. SHORT 25147.75 → 25157.50 (1 contract)")
console.log("2. SHORT 25154.75 → 25152.75 (2 contracts)")

console.log("\nPotential Issue:")
console.log("If we're getting 3 trades instead of 2, or if the 2-contract trade")
console.log("is being split into 2 separate 1-contract trades, that would explain")
console.log("the doubled P&L calculation.")

console.log("\nThe issue might be in the position tracking logic where we:")
console.log("1. Create multiple positions instead of one")
console.log("2. Split the 2-contract trade into 2 separate trades")
console.log("3. Apply P&L calculation twice")
