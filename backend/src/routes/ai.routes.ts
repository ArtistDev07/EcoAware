import { Router } from 'express';
import { chat, getChatHistory, getAIRecommendations } from '../controllers/ai.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

router.post('/chat', protect, chat);
router.get('/history', protect, getChatHistory);
router.get('/recommendations', protect, getAIRecommendations);

export default router;
