import { Router } from 'express';
import { getGamificationState, pingActivity } from '../controllers/gamification.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

router.get('/state', protect, getGamificationState);
router.post('/ping', protect, pingActivity);

export default router;
