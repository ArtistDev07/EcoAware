import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import prisma from '../utils/prisma';
import { z } from 'zod';

const profileSchema = z.object({
  fullName: z.string().min(1),
  ageGroup: z.string().min(1),
  country: z.string().min(1),
  city: z.string().min(1),
  occupation: z.string().min(1),
  householdSize: z.number().min(1),
  transportationPreference: z.string().min(1),
  dietaryPreference: z.string().min(1),
});

export const getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const profile = await prisma.profile.findUnique({
      where: { userId },
    });

    if (!profile) {
      res.status(404).json({ message: 'Profile not found' });
      return;
    }

    res.status(200).json(profile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const upsertProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const parsed = profileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Invalid input', errors: (parsed.error as any).errors || (parsed.error as any).issues || parsed.error });
      return;
    }

    const userId = req.user.id;
    const profileData = parsed.data;

    const profile = await prisma.profile.upsert({
      where: { userId },
      update: profileData,
      create: {
        userId,
        ...profileData,
      },
    });

    res.status(200).json(profile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
