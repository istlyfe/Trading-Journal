import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { CreateTradeRequest, UpdateTradeRequest, TradeStats } from '../types';

const prisma = new PrismaClient();

export async function getTrades(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const accountId = req.query.accountId ? parseInt(req.query.accountId as string) : undefined;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;
    const skip = (page - 1) * limit;

    const where: any = { userId };
    if (accountId) {
      where.accountId = accountId;
    }

    const [trades, total] = await Promise.all([
      prisma.trade.findMany({
        where,
        include: {
          account: {
            select: {
              id: true,
              name: true,
              firm: true
            }
          }
        },
        orderBy: { entryTime: 'desc' },
        skip,
        take: limit
      }),
      prisma.trade.count({ where })
    ]);

    res.json({
      trades,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get trades error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getTrade(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const tradeId = parseInt(req.params.id);

    const trade = await prisma.trade.findFirst({
      where: {
        id: tradeId,
        userId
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

    if (!trade) {
      res.status(404).json({ error: 'Trade not found' });
      return;
    }

    res.json({ trade });
  } catch (error) {
    console.error('Get trade error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function createTrade(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const tradeData: CreateTradeRequest = req.body;

    // Validate required fields
    if (!tradeData.symbol || !tradeData.side || !tradeData.quantity || !tradeData.entryPrice || !tradeData.entryTime) {
      res.status(400).json({ error: 'Symbol, side, quantity, entry price, and entry time are required' });
      return;
    }

    // If accountId is provided, verify it belongs to the user
    if (tradeData.accountId) {
      const account = await prisma.account.findFirst({
        where: {
          id: tradeData.accountId,
          userId
        }
      });

      if (!account) {
        res.status(400).json({ error: 'Account not found or does not belong to user' });
        return;
      }
    }

    const trade = await prisma.trade.create({
      data: {
        ...tradeData,
        userId,
        commission: tradeData.commission || 0,
        fees: tradeData.fees || 0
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

    res.status(201).json({
      message: 'Trade created successfully',
      trade
    });
  } catch (error) {
    console.error('Create trade error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function updateTrade(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const tradeId = parseInt(req.params.id);
    const updateData: UpdateTradeRequest = req.body;

    // Check if trade exists and belongs to user
    const existingTrade = await prisma.trade.findFirst({
      where: {
        id: tradeId,
        userId
      }
    });

    if (!existingTrade) {
      res.status(404).json({ error: 'Trade not found' });
      return;
    }

    const trade = await prisma.trade.update({
      where: { id: tradeId },
      data: updateData,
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

    res.json({
      message: 'Trade updated successfully',
      trade
    });
  } catch (error) {
    console.error('Update trade error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function deleteTrade(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const tradeId = parseInt(req.params.id);

    // Check if trade exists and belongs to user
    const existingTrade = await prisma.trade.findFirst({
      where: {
        id: tradeId,
        userId
      }
    });

    if (!existingTrade) {
      res.status(404).json({ error: 'Trade not found' });
      return;
    }

    await prisma.trade.delete({
      where: { id: tradeId }
    });

    res.json({ message: 'Trade deleted successfully' });
  } catch (error) {
    console.error('Delete trade error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getTradeStats(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const accountId = req.query.accountId ? parseInt(req.query.accountId as string) : undefined;

    const where: any = { userId };
    if (accountId) {
      where.accountId = accountId;
    }

    const [
      totalTrades,
      closedTrades,
      openTrades,
      totalPnl,
      winningTrades,
      losingTrades,
      avgWin,
      avgLoss
    ] = await Promise.all([
      prisma.trade.count({ where }),
      prisma.trade.count({ where: { ...where, status: 'CLOSED' } }),
      prisma.trade.count({ where: { ...where, status: 'OPEN' } }),
      prisma.trade.aggregate({
        where: { ...where, status: 'CLOSED' },
        _sum: { netPnl: true }
      }),
      prisma.trade.count({
        where: {
          ...where,
          status: 'CLOSED',
          netPnl: { gt: 0 }
        }
      }),
      prisma.trade.count({
        where: {
          ...where,
          status: 'CLOSED',
          netPnl: { lt: 0 }
        }
      }),
      prisma.trade.aggregate({
        where: {
          ...where,
          status: 'CLOSED',
          netPnl: { gt: 0 }
        },
        _avg: { netPnl: true }
      }),
      prisma.trade.aggregate({
        where: {
          ...where,
          status: 'CLOSED',
          netPnl: { lt: 0 }
        },
        _avg: { netPnl: true }
      })
    ]);

    const winRate = closedTrades > 0 ? (winningTrades / closedTrades) * 100 : 0;
    const profitFactor = avgLoss._avg.netPnl !== null && avgLoss._avg.netPnl !== 0 
      ? Math.abs(avgWin._avg.netPnl || 0 / avgLoss._avg.netPnl) 
      : 0;

    const stats: TradeStats = {
      totalTrades,
      closedTrades,
      openTrades,
      totalPnl: totalPnl._sum.netPnl || 0,
      winRate: Math.round(winRate * 100) / 100,
      winningTrades,
      losingTrades,
      avgWin: Math.round((avgWin._avg.netPnl || 0) * 100) / 100,
      avgLoss: Math.round((avgLoss._avg.netPnl || 0) * 100) / 100,
      profitFactor: Math.round(profitFactor * 100) / 100
    };

    res.json({ stats });
  } catch (error) {
    console.error('Get trade stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
