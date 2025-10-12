import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { CreateAccountRequest, UpdateAccountRequest } from '../types';

const prisma = new PrismaClient();

export async function getAccounts(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;

    const accounts = await prisma.account.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    res.json({ accounts });
  } catch (error) {
    console.error('Get accounts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getAccount(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const accountId = parseInt(req.params.id);

    const account = await prisma.account.findFirst({
      where: {
        id: accountId,
        userId
      }
    });

    if (!account) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    res.json({ account });
  } catch (error) {
    console.error('Get account error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function createAccount(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const accountData: CreateAccountRequest = req.body;

    // Validate required fields
    if (!accountData.name || !accountData.firm || !accountData.accountType) {
      res.status(400).json({ error: 'Name, firm, and account type are required' });
      return;
    }

    const account = await prisma.account.create({
      data: {
        ...accountData,
        userId,
        balance: accountData.balance || 0,
        currency: accountData.currency || 'USD'
      }
    });

    res.status(201).json({
      message: 'Account created successfully',
      account
    });
  } catch (error) {
    console.error('Create account error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function updateAccount(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const accountId = parseInt(req.params.id);
    const updateData: UpdateAccountRequest = req.body;

    // Check if account exists and belongs to user
    const existingAccount = await prisma.account.findFirst({
      where: {
        id: accountId,
        userId
      }
    });

    if (!existingAccount) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    const account = await prisma.account.update({
      where: { id: accountId },
      data: updateData
    });

    res.json({
      message: 'Account updated successfully',
      account
    });
  } catch (error) {
    console.error('Update account error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function deleteAccount(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user.id;
    const accountId = parseInt(req.params.id);

    // Check if account exists and belongs to user
    const existingAccount = await prisma.account.findFirst({
      where: {
        id: accountId,
        userId
      }
    });

    if (!existingAccount) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }

    await prisma.account.delete({
      where: { id: accountId }
    });

    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
