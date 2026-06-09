import { Router } from 'express';
import { generateReport } from '../controllers/report.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

router.get('/export', protect, generateReport);

export default router;
