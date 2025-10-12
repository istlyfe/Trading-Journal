// Simple test to verify current behavior
console.log("=== SIMPLE VERIFICATION TEST ===\n")

console.log("Please check your browser and tell me what you see:")
console.log("1. How many NQ trades are displayed?")
console.log("2. What are the quantities shown?")
console.log("3. What are the P&L values?")

console.log("\nExpected from CSV:")
console.log("- 1 trade: SHORT 25147.75 → 25157.50 (1 contract)")
console.log("- 1 trade: SHORT 25154.75 → 25152.75 (2 contracts)")

console.log("\nIf you see:")
console.log("- 2 trades with 1 contract each for the 2-contract trade")
console.log("- OR P&L values that are doubled")
console.log("- OR more than 2 NQ trades total")
console.log("Then we have a duplication issue.")

console.log("\nTo debug:")
console.log("1. Open browser dev tools")
console.log("2. Go to Application > Local Storage")
console.log("3. Check 'trading-trades' key")
console.log("4. Look for duplicate entries")
