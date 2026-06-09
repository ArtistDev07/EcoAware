import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { GamificationService } from '../services/gamification.service';
import prisma from '../utils/prisma';

export const getGamificationState = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const state = await GamificationService.getGamificationProfile(req.user.id);
    res.status(200).json(state);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch gamification state' });
  }
};

export const pingActivity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await GamificationService.updateStreak(req.user.id);
    // Auto-award some XP for logging in
    await GamificationService.awardXP(req.user.id, 5);
    res.status(200).json({ message: 'Activity registered' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update activity' });
  }
};
