// Check for potential duplication issues
console.log("=== CHECKING FOR DUPLICATION ISSUES ===\n")

console.log("Potential causes of NQ x2 calculation being wrong:")
console.log("1. CSV imported multiple times")
console.log("2. Trades stored in localStorage multiple times")
console.log("3. UI displaying same trade twice")
console.log("4. P&L calculation applied twice")
console.log("5. Position tracking creating duplicate trades")

console.log("\nDebugging steps:")
console.log("1. Check localStorage for duplicate trades")
console.log("2. Check if the same CSV is being processed multiple times")
console.log("3. Check if the UI is rendering the same trade twice")
console.log("4. Check if the P&L calculation is being called multiple times")

console.log("\nMost likely cause:")
console.log("The CSV might have been imported multiple times, causing")
console.log("the same trades to be stored multiple times in localStorage.")
console.log("This would make it appear like the P&L is doubled.")

console.log("\nSolution:")
console.log("1. Clear localStorage before importing")
console.log("2. Check for duplicate trades before storing")
console.log("3. Add unique identifiers to prevent duplicates")
