import { Router } from 'express';
import { getProfile, upsertProfile } from '../controllers/profile.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

router.get('/', protect, getProfile);
router.put('/', protect, upsertProfile);

export default router;
