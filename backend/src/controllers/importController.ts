import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { parseTradovateCsv, validateTradovateFormat, TradovateTrade } from '../utils/tradovateImport';
import { TradeSide, TradeStatus } from '../types';

const prisma = new PrismaClient();

export async function importTradovateCsv(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const { csvData, accountId } = req.body;

    if (!csvData) {
      res.status(400).json({ error: 'CSV data is required' });
      return;
    }

    // Validate CSV format
    const validation = validateTradovateFormat(csvData);
    if (!validation.isValid) {
      res.status(400).json({ error: validation.message });
      return;
    }

    // If accountId is provided, verify it belongs to the user
    if (accountId) {
      const account = await prisma.account.findFirst({
        where: {
          id: accountId,
          userId
        }
      });

      if (!account) {
        res.status(400).json({ error: 'Account not found or does not belong to user' });
        return;
      }
    }

    // Parse CSV and convert to trades
    const tradovateTrades = parseTradovateCsv(csvData);

    // Convert to database format and create trades
    const createdTrades = [];
    
    for (const tradovateTrade of tradovateTrades) {
      const trade = await prisma.trade.create({
        data: {
          userId,
          accountId: accountId || null,
          symbol: tradovateTrade.symbol,
          strategy: 'Imported',
          side: tradovateTrade.direction === 'Long' ? TradeSide.LONG : TradeSide.SHORT,
          quantity: tradovateTrade.contracts,
          entryPrice: tradovateTrade.entryPrice,
          exitPrice: tradovateTrade.exitPrice,
          entryTime: new Date(`${tradovateTrade.date}T${tradovateTrade.entryTime}`),
          exitTime: new Date(`${tradovateTrade.date}T${tradovateTrade.exitTime}`),
          commission: tradovateTrade.commission,
          fees: 0,
          netPnl: tradovateTrade.netPnl,
          grossPnl: tradovateTrade.pnl,
          status: TradeStatus.CLOSED,
          notes: `Imported from Tradovate - Order ID: ${tradovateTrade.orderId}`
        },
        include: {
          account: {
            select: {
              id: true,
              name: true,
              firm: true
            }
          }
        }
      });

      createdTrades.push(trade);
    }

    res.status(201).json({
      message: `Successfully imported ${createdTrades.length} trades`,
      trades: createdTrades,
      summary: {
        totalTrades: createdTrades.length,
        totalPnl: createdTrades.reduce((sum, trade) => sum + (trade.netPnl || 0), 0),
        symbols: [...new Set(createdTrades.map(trade => trade.symbol))]
      }
    });
  } catch (error) {
    console.error('Import error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function validateCsvFormat(req: Request, res: Response): Promise<void> {
  try {
    const { csvData } = req.body;

    if (!csvData) {
      res.status(400).json({ error: 'CSV data is required' });
      return;
    }

    const validation = validateTradovateFormat(csvData);
    res.json(validation);
  } catch (error) {
    console.error('Validation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
