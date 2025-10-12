import { Router } from 'express';
import { importTradovateCsv, validateCsvFormat } from '../controllers/importController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

router.post('/tradovate', importTradovateCsv);
router.post('/validate', validateCsvFormat);

export default router;
