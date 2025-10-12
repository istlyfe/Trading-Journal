// Detailed test of the import process
console.log("=== DETAILED IMPORT PROCESS TEST ===\n")

// Simulate the CSV parsing and trade creation
const csvData = [
  { side: 'Sell', price: 25147.75, qty: 1, time: '21:00:38' },
  { side: 'Buy', price: 25157.50, qty: 1, time: '21:44:37' },
  { side: 'Sell', price: 25154.75, qty: 2, time: '22:05:09' },
  { side: 'Buy', price: 25152.75, qty: 2, time: '22:15:27' }
]

console.log("Processing orders chronologically:")
let openPositions = []
let trades = []

csvData.forEach((order, index) => {
  console.log(`\nOrder ${index + 1}: ${order.side} ${order.qty} @ ${order.price}`)
  
  if (order.side === 'Sell') {
    // Add short position
    openPositions.push({
      order: order,
      remainingQty: order.qty,
      side: 'short'
    })
    console.log(`Added SHORT position: ${order.qty} contracts`)
  } else {
    // Close short positions
    let remainingQty = order.qty
    while (remainingQty > 0 && openPositions.length > 0) {
      const position = openPositions[0]
      if (position.side === 'short') {
        const closeQty = Math.min(remainingQty, position.remainingQty)
        
        // Create trade
        const trade = {
          entryPrice: position.order.price,
          exitPrice: order.price,
          quantity: closeQty,
          side: 'short'
        }
        trades.push(trade)
        
        console.log(`Created trade: SHORT ${position.order.price} → ${order.price} (${closeQty} contracts)`)
        
        // Update quantities
        remainingQty -= closeQty
        position.remainingQty -= closeQty
        
        // Remove fully closed positions
        if (position.remainingQty === 0) {
          openPositions.shift()
        }
      } else {
        break
      }
    }
    
    // Add remaining as long position
    if (remainingQty > 0) {
      openPositions.push({
        order: order,
        remainingQty: remainingQty,
        side: 'long'
      })
      console.log(`Added LONG position: ${remainingQty} contracts`)
    }
  }
  
  console.log(`Open positions: ${openPositions.length}`)
})

console.log(`\nFinal trades: ${trades.length}`)
trades.forEach((trade, index) => {
  console.log(`${index + 1}. ${trade.side} ${trade.entryPrice} → ${trade.exitPrice} (${trade.quantity} contracts)`)
})

console.log(`\nExpected: 2 trades`)
console.log(`Actual: ${trades.length} trades`)
if (trades.length === 2) {
  console.log("✅ Correct number of trades!")
} else {
  console.log("❌ Wrong number of trades!")
}
