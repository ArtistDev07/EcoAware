import { Router } from 'express';
import { startAssessment, submitCategory, calculateResults, getResults } from '../controllers/assessment.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

router.post('/start', protect, startAssessment);
router.post('/category', protect, submitCategory);
router.post('/calculate', protect, calculateResults);
router.get('/results', protect, getResults);

export default router;
