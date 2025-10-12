import { Router } from 'express';
import { getTrades, getTrade, createTrade, updateTrade, deleteTrade, getTradeStats } from '../controllers/tradeController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

router.get('/', getTrades);
router.get('/stats', getTradeStats);
router.get('/:id', getTrade);
router.post('/', createTrade);
router.put('/:id', updateTrade);
router.delete('/:id', deleteTrade);

export default router;
