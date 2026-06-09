import prisma from '../utils/prisma';

export class GamificationService {
  // Awards XP to a user and handles level ups
  static async awardXP(userId: string, amount: number): Promise<void> {
    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) return;

    const newXp = profile.xp + amount;
    // Simple level formula: Level = floor(sqrt(XP / 100)) + 1
    const newLevel = Math.floor(Math.sqrt(newXp / 100)) + 1;

    await prisma.profile.update({
      where: { userId },
      data: {
        xp: newXp,
        level: newLevel
      }
    });
  }

  // Updates streak based on last login / activity
  static async updateStreak(userId: string): Promise<void> {
    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) return;

    const now = new Date();
    const lastLogin = profile.lastLoginAt;
    
    // Difference in days (ignoring time)
    const diffTime = Math.abs(now.setHours(0,0,0,0) - new Date(lastLogin).setHours(0,0,0,0));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let newStreak = profile.streak;
    
    if (diffDays === 1) {
      newStreak += 1; // Consecutive day
      // Award bonus XP for streak
      await this.awardXP(userId, 10 + (newStreak * 5));
    } else if (diffDays > 1) {
      newStreak = 1; // Reset streak
    }

    await prisma.profile.update({
      where: { userId },
      data: {
        streak: newStreak,
        lastLoginAt: new Date()
      }
    });
  }

  // Completes a challenge
  static async completeChallenge(userId: string, challengeId: string): Promise<void> {
    const userChallenge = await prisma.userChallenge.findFirst({
      where: { userId, challengeId },
      include: { challenge: true }
    });

    if (userChallenge && !userChallenge.completed) {
      await prisma.userChallenge.update({
        where: { id: userChallenge.id },
        data: { completed: true, completedAt: new Date() }
      });
      await this.awardXP(userId, userChallenge.challenge.xpReward);
    }
  }

  static async getGamificationProfile(userId: string) {
    const profile = await prisma.profile.findUnique({ where: { userId } });
    const challenges = await prisma.userChallenge.findMany({
      where: { userId },
      include: { challenge: true }
    });
    
    return {
      xp: profile?.xp,
      level: profile?.level,
      streak: profile?.streak,
      challenges
    };
  }
}
