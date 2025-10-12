export enum AccountType {
  FUNDED = 'FUNDED',
  CHALLENGE = 'CHALLENGE',
  DEMO = 'DEMO'
}

export enum AccountStatus {
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
  CLOSED = 'CLOSED'
}

export enum TradeSide {
  LONG = 'LONG',
  SHORT = 'SHORT'
}

export enum TradeStatus {
  OPEN = 'OPEN',
  CLOSED = 'CLOSED',
  PENDING = 'PENDING'
}

export interface User {
  id: number;
  email: string;
  username: string;
  hashedPassword: string;
  fullName?: string;
  isActive: boolean;
  isSuperuser: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Account {
  id: number;
  name: string;
  firm: string;
  accountType: AccountType;
  balance: number;
  currency: string;
  status: AccountStatus;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Trade {
  id: number;
  userId: number;
  accountId?: number;
  symbol: string;
  strategy?: string;
  side: TradeSide;
  quantity: number;
  entryPrice: number;
  exitPrice?: number;
  entryTime: Date;
  exitTime?: Date;
  stopLoss?: number;
  takeProfit?: number;
  commission: number;
  fees: number;
  netPnl?: number;
  grossPnl?: number;
  status: TradeStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserRequest {
  email: string;
  username: string;
  password: string;
  fullName?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface CreateAccountRequest {
  name: string;
  firm: string;
  accountType: AccountType;
  balance: number;
  currency?: string;
}

export interface UpdateAccountRequest {
  name?: string;
  firm?: string;
  accountType?: AccountType;
  balance?: number;
  currency?: string;
  status?: AccountStatus;
}

export interface CreateTradeRequest {
  accountId?: number;
  symbol: string;
  strategy?: string;
  side: TradeSide;
  quantity: number;
  entryPrice: number;
  exitPrice?: number;
  entryTime: Date;
  exitTime?: Date;
  stopLoss?: number;
  takeProfit?: number;
  commission?: number;
  fees?: number;
  notes?: string;
}

export interface UpdateTradeRequest {
  symbol?: string;
  strategy?: string;
  side?: TradeSide;
  quantity?: number;
  entryPrice?: number;
  exitPrice?: number;
  entryTime?: Date;
  exitTime?: Date;
  stopLoss?: number;
  takeProfit?: number;
  commission?: number;
  fees?: number;
  netPnl?: number;
  grossPnl?: number;
  status?: TradeStatus;
  notes?: string;
}

export interface TradeStats {
  totalTrades: number;
  closedTrades: number;
  openTrades: number;
  totalPnl: number;
  winRate: number;
  winningTrades: number;
  losingTrades: number;
  avgWin: number;
  avgLoss: number;
  profitFactor: number;
}

export interface JwtPayload {
  userId: number;
  email: string;
  username: string;
}
