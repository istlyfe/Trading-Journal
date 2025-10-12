export type RawFill = {
  account?: string;
  contract: string;              // e.g., "NQZ5", "GCZ5"
  side: "Buy" | "Sell";          // from CSV "B/S"
  qty: number;                   // from "Filled Qty"
  price: number;                 // from "Avg Fill Price"
  timestamp: string;             // from "Fill Time" (e.g., "10/02/2025 21:00:38")
  // ...any other fields you keep
};

export type RealizedTrade = {
  symbol: string;
  entryTime: string;
  entryPrice: number;
  entrySide: "Buy" | "Sell";
  exitTime: string;
  exitPrice: number;
  exitSide: "Buy" | "Sell";
  qty: number;
  multiplier: number;
  pnl: number;                   // realized P&L for this matched lot
};

export type PnlSummary = {
  symbol: string;
  realizedPnl: number;
};

export type PnlResult = {
  trades: RealizedTrade[];
  summary: PnlSummary[];
  totalRealized: number;
};
