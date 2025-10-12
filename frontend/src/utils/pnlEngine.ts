import { RawFill, RealizedTrade, PnlResult } from "@/types/pnl";

// Futures multipliers per full price point (not tick):
// NQ: $20/point (tick = 0.25 => $5); GC: $100/point (tick = 0.1 => $10)
const MULTIPLIERS: Record<string, number> = {
  NQ: 20,
  GC: 100,
  ES: 50,    // E-mini S&P 500
  MES: 5,    // Micro E-mini S&P 500
  MNQ: 2,    // Micro E-mini NASDAQ 100
  YM: 5,     // E-mini Dow Jones
  MYM: 0.5,  // Micro E-mini Dow Jones
  RTY: 50,   // E-mini Russell 2000
  M2K: 5,    // Micro E-mini Russell 2000
  SI: 5000,  // Silver
  HG: 25000, // Copper
  PL: 50,    // Platinum
  PA: 100,   // Palladium
  CL: 1000,  // Crude Oil
  NG: 10000, // Natural Gas
  RB: 42000, // RBOB Gasoline
  HO: 42000, // Heating Oil
};

function symbolRoot(contract: string): string {
  // For symbols like "NQZ5" or "GCZ5", the futures root is the first two letters
  return (contract || "").slice(0, 2).toUpperCase();
}

function multiplierFor(contract: string): number {
  const root = symbolRoot(contract);
  return MULTIPLIERS[root] ?? 1;
}

type Lot = {
  side: 1 | -1;          // +1 = long (Buy), -1 = short (Sell)
  qty: number;           // remaining open qty in this lot
  price: number;         // entry price
  time: number;          // epoch ms
};

export function computeRealizedPnl(raw: RawFill[]): PnlResult {
  // Normalize + filter to filled-only (qty & price present)
  const fills = raw
    .filter(r => Number.isFinite(r.qty) && Number.isFinite(r.price) && r.qty! > 0)
    .map(r => ({
      symbol: r.contract.trim(),
      side: (r.side || "").trim().toLowerCase() === "buy" ? 1 as const : -1 as const,
      qty: r.qty!,
      price: r.price!,
      time: new Date(r.timestamp).getTime(),
      raw: r,
    }))
    // FIFO: sort by time (then input order)
    .sort((a, b) => a.time - b.time);

  const trades: RealizedTrade[] = [];
  const realizedBySymbol = new Map<string, number>();

  // Group by symbol
  const bySymbol = new Map<string, typeof fills>();
  for (const f of fills) {
    if (!bySymbol.has(f.symbol)) bySymbol.set(f.symbol, []);
    bySymbol.get(f.symbol)!.push(f);
  }

  for (const [symbol, rows] of bySymbol.entries()) {
    const m = multiplierFor(symbol);
    const lots: Lot[] = []; // open inventory lots for this symbol
    let realized = 0;

    for (const f of rows) {
      let remaining = f.qty;

      // Match against opposite-side open lots (FIFO)
      while (remaining > 0 && lots.length && lots[0].side !== f.side) {
        const lot = lots[0];
        const matchQty = Math.min(remaining, lot.qty);

        let pnl = 0;
        let entrySide: "Buy" | "Sell";
        let exitSide: "Buy" | "Sell";

        if (lot.side === 1 && f.side === -1) {
          // Closing long with a Sell
          pnl = (f.price - lot.price) * m * matchQty;
          entrySide = "Buy"; exitSide = "Sell";
        } else if (lot.side === -1 && f.side === 1) {
          // Closing short with a Buy
          pnl = (lot.price - f.price) * m * matchQty;
          entrySide = "Sell"; exitSide = "Buy";
        } else {
          // Should never happen due to the while condition
          break;
        }

        realized += pnl;
        trades.push({
          symbol,
          entryTime: new Date(lot.time).toISOString(),
          entryPrice: +lot.price.toFixed(2),
          entrySide,
          exitTime: new Date(f.time).toISOString(),
          exitPrice: +f.price.toFixed(2),
          exitSide,
          qty: matchQty,
          multiplier: m,
          pnl: +pnl.toFixed(2),
        });

        lot.qty -= matchQty;
        remaining -= matchQty;
        if (lot.qty === 0) lots.shift();
      }

      // Any leftover opens a new lot on current side
      if (remaining > 0) {
        lots.push({ side: f.side, qty: remaining, price: f.price, time: f.time });
      }
    }

    realizedBySymbol.set(symbol, +(realized.toFixed(2)));
  }

  const summary = [...realizedBySymbol.entries()]
    .map(([symbol, realizedPnl]) => ({ symbol, realizedPnl }))
    .sort((a, b) => a.symbol.localeCompare(b.symbol));

  const totalRealized = +(summary.reduce((acc, s) => acc + s.realizedPnl, 0).toFixed(2));

  return { trades, summary, totalRealized };
}

// Map Tradovate CSV headers to our RawFill shape
export function mapTradovateRow(r: Record<string, unknown>): RawFill | null {
  const qty = Number(r["Filled Qty"]);
  const price = Number(r["Avg Fill Price"]);
  if (!Number.isFinite(qty) || !Number.isFinite(price) || qty <= 0) return null;

  return {
    account: r["Account"] as string | undefined,
    contract: String(r["Contract"] || "").trim(),        // e.g., "NQZ5"
    side: String(r["B/S"] || "").trim() as "Buy" | "Sell",
    qty,
    price,
    timestamp: String(r["Fill Time"] || "").trim(),      // "MM/DD/YYYY HH:mm:ss"
  };
}
